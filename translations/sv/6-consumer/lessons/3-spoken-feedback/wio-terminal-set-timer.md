# Ställ in en timer – Wio Terminal

I den här delen av lektionen anropar du din serverlösa kod för att tolka talet och ställa in en timer på din Wio Terminal utifrån resultatet.

## Ställ in en timer

Texten som returneras från tal-till-text-anropet måste skickas till din serverlösa kod för att bearbetas av LUIS, som returnerar antalet sekunder för timern. Antalet sekunder kan användas för att ställa in en timer.

Mikrokontroller har inte inbyggt stöd för flera trådar i Arduino, så det finns inga standardklasser för timers som de du kanske hittar när du kodar i Python eller andra högnivåspråk. I stället kan du använda timerbibliotek som fungerar genom att mäta förfluten tid i `loop` -funktionen och anropa funktioner när tiden är ute.

### Uppgift – skicka texten till den serverlösa funktionen

1. Öppna `smart-timer` -projektet i VS Code om det inte redan är öppet.

1. Öppna `config.h` -headerfilen och lägg till URL:en till din funktionsapp:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Ersätt `<URL>` med URL:en till din funktionsapp som du fick i det sista steget i föregående lektion. Den ska peka på IP-adressen för den lokala dator där funktionsappen körs.

1. Skapa en ny fil i mappen `src` som heter `language_understanding.h`. Den används för att definiera en klass som skickar det igenkända talet till din funktionsapp, där det omvandlas till sekunder med hjälp av LUIS.

1. Lägg till följande högst upp i filen:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Detta inkluderar några nödvändiga headerfiler.

1. Definiera en klass som heter `LanguageUnderstanding`och deklarera en instans av den här klassen:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. För att anropa din funktionsapp måste du deklarera en WiFi-klient. Lägg till följande i klassens `private` avsnitt:

    ```cpp
    WiFiClient _client;
    ```

1. I klassens `public` avsnitt deklarerar du en metod som heter `GetTimerDuration` för att anropa funktionsappen:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. I metoden `GetTimerDuration` lägger du till följande kod för att skapa JSON som ska skickas till funktionsappen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Detta omvandlar texten som skickas till metoden `GetTimerDuration` till följande JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    där `<text>` är texten som skickas till funktionen.

1. Lägg till följande kod nedanför för att anropa funktionsappen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Detta gör en POST-begäran till funktionsappen, skickar JSON-innehållet och hämtar svarskoden.

1. Lägg till följande kod nedanför:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Den här koden kontrollerar svarskoden. Om den är 200 (lyckat), hämtas antalet sekunder för timern från svarsinnehållet. Annars skickas ett felmeddelande till den seriella monitorn och antalet sekunder sätts till 0.

1. Lägg till följande kod i slutet av den här metoden för att stänga HTTP-anslutningen och returnera antalet sekunder:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. I filen `main.cpp` inkluderar du den här nya headerfilen:

    ```cpp
    #include "speech_to_text.h"
    ```

1. I slutet av funktionen `processAudio` anropar du metoden `GetTimerDuration` för att hämta timerns varaktighet:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Detta omvandlar texten från anropet till klassen `SpeechToText` till antalet sekunder för timern.

### Uppgift – ställ in en timer

Antalet sekunder kan användas för att ställa in en timer.

1. Lägg till följande biblioteksberoende i filen `platformio.ini` för att lägga till ett bibliotek för att ställa in en timer:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Lägg till ett include-direktiv för det här biblioteket i filen `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Ovanför funktionen `processAudio` lägger du till följande kod:

    ```cpp
    auto timer = timer_create_default();
    ```

    Den här koden deklarerar en timer som heter `timer`.

1. Lägg till följande kod nedanför:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Den här `say` funktionen kommer så småningom att omvandla text till tal, men än så länge skriver den bara den angivna texten till den seriella monitorn.

1. Nedanför funktionen `say` lägger du till följande kod:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Det här är en återanropsfunktion som anropas när en timer löper ut. Den får ett meddelande som ska sägas när timern löper ut. Timers kan upprepas, och detta styrs av återanropsfunktionens returvärde – den här returnerar `false`, vilket talar om för timern att inte köras igen.

1. Lägg till följande kod i slutet av funktionen `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Den här koden kontrollerar det totala antalet sekunder och returnerar från funktionsanropet om värdet är 0, så att inga timers ställs in. Därefter omvandlar den det totala antalet sekunder till minuter och sekunder.

1. Lägg till följande nedanför den här koden för att skapa ett meddelande som talar om när timern startar:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Lägg till liknande kod nedanför för att skapa ett meddelande som talar om när timern har löpt ut:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Säg därefter meddelandet om att timern har startat:

    ```cpp
    say(begin_message);
    ```

1. Starta timern i slutet av den här funktionen:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Detta startar timern. Timern ställs in i millisekunder, så det totala antalet sekunder multipliceras med 1 000 för att omvandlas till millisekunder. Funktionen `timerExpired` skickas med som återanrop, och `end_message` skickas med som argument till återanropet. Återanropet tar bara `void *` argument, så strängen omvandlas på lämpligt sätt.

1. Slutligen måste timern *ticka*, och detta görs i funktionen `loop` Lägg till följande kod i slutet av funktionen `loop` :

    ```cpp
    timer.tick();
    ```

1. Bygg koden, ladda upp den till din Wio Terminal och testa den med den seriella monitorn. När du ser `Ready` i den seriella monitorn trycker du på C-knappen (den på vänster sida, närmast strömbrytaren)och pratar. Fyra sekunders ljud spelas in och omvandlas till text, som sedan skickas till din funktionsapp, varefter en timer ställs in. Se till att funktionsappen körs lokalt.

    Du ser när timern startar och när den tar slut.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Du hittar den här koden i mappen [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Ditt timerprogram fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->