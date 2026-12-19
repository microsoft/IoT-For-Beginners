# Indstil en timer – Wio Terminal

I denne del af lektionen kalder du din serverløse kode for at fortolke talen og indstille en timer på din Wio Terminal ud fra resultatet.

## Indstil en timer

Teksten, der returneres fra tale-til-tekst-kaldet, skal sendes til din serverløse kode, så den kan behandles af LUIS, som returnerer antallet af sekunder for timeren. Dette antal sekunder kan bruges til at indstille en timer.

Mikrocontrollere understøtter ikke flere tråde indbygget i Arduino, så der findes ingen standardtimerklasser som dem, du måske kender fra programmering i Python eller andre højniveausprog. I stedet kan du bruge timerbiblioteker, der fungerer ved at måle den forløbne tid i `loop` funktionen og kalde funktioner, når tiden er gået.

### Opgave – send teksten til den serverløse funktion

1. Åbn `smart-timer` projektet i VS Code, hvis det ikke allerede er åbent.

1. Åbn `config.h` headerfilen, og tilføj URL'en til din funktionsapp:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Erstat `<URL>` med URL'en til din funktionsapp, som du fik i det sidste trin i den foregående lektion. Den skal pege på IP-adressen for den lokale maskine, hvor funktionsappen kører.

1. Opret en ny fil i mappen `src` med navnet `language_understanding.h`. Den bruges til at definere en klasse, der sender den genkendte tale til din funktionsapp, så den ved hjælp af LUIS kan konverteres til sekunder.

1. Tilføj følgende øverst i denne fil:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Dette inkluderer nogle nødvendige headerfiler.

1. Definer en klasse med navnet `LanguageUnderstanding`, og erklær en instans af denne klasse:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. For at kalde din funktionsapp skal du erklære en WiFi-klient. Tilføj følgende i klassens `private` afsnit:

    ```cpp
    WiFiClient _client;
    ```

1. I klassens `public` afsnit skal du erklære en metode med navnet `GetTimerDuration` til at kalde funktionsappen:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. I `GetTimerDuration` metoden skal du tilføje følgende kode for at opbygge den JSON, der skal sendes til funktionsappen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Dette konverterer den tekst, der sendes til `GetTimerDuration` metoden, til følgende JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    hvor `<text>` er den tekst, der sendes til funktionen.

1. Tilføj nedenstående kode for at kalde funktionsappen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Dette foretager en POST-anmodning til funktionsappen, sender JSON-indholdet og henter svarkoden.

1. Tilføj følgende kode nedenfor:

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

    Denne kode kontrollerer svarkoden. Hvis den er 200 ( (succes)), hentes antallet af sekunder for timeren fra svarindholdet. Ellers sendes en fejl til den serielle monitor, og antallet af sekunder sættes til 0.

1. Tilføj følgende kode i slutningen af denne metode for at lukke HTTP-forbindelsen og returnere antallet af sekunder:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. I `main.cpp` filen skal du inkludere denne nye headerfil:

    ```cpp
    #include "speech_to_text.h"
    ```

1. I slutningen af `processAudio` funktionen skal du kalde `GetTimerDuration` metoden for at hente timerens varighed:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Dette konverterer teksten fra kaldet til `SpeechToText` klassen til antallet af sekunder for timeren.

### Opgave – indstil en timer

Antallet af sekunder kan bruges til at indstille en timer.

1. Tilføj følgende biblioteksafhængighed i `platformio.ini` filen for at tilføje et bibliotek til indstilling af en timer:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Tilføj et include-direktiv for dette bibliotek i `main.cpp` filen:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Over `processAudio` funktionen skal du tilføje følgende kode:

    ```cpp
    auto timer = timer_create_default();
    ```

    Denne kode erklærer en timer med navnet `timer`.

1. Tilføj følgende kode nedenfor:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Denne `say` funktion konverterer senere tekst til tale, men indtil videre skriver den blot den tekst, der sendes til den, til den serielle monitor.

1. Under `say` funktionen skal du tilføje følgende kode:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Dette er en callback-funktion, der kaldes, når en timer udløber. Den får en besked, der skal siges, når timeren udløber. Timere kan gentages, og dette kan styres af returværdien fra denne callback – den returnerer `false`, så timeren ikke kører igen.

1. Tilføj følgende kode i slutningen af `processAudio` funktionen:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Denne kode kontrollerer det samlede antal sekunder og returnerer fra funktionskaldet, hvis det er 0, så der ikke indstilles nogen timere. Derefter konverterer den det samlede antal sekunder til minutter og sekunder.

1. Tilføj nedenstående kode for at oprette en besked, der fortæller, hvornår timeren startes:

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

1. Tilføj derefter lignende kode for at oprette en besked, der fortæller, hvornår timeren er udløbet:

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

1. Sig derefter beskeden om, at timeren er startet:

    ```cpp
    say(begin_message);
    ```

1. Start timeren i slutningen af denne funktion:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Dette udløser timeren. Timeren indstilles i millisekunder, så det samlede antal sekunder ganges med 1.000 for at konvertere det til millisekunder. Funktionen `timerExpired` sendes som callback, og `end_message` sendes som et argument til callback-funktionen. Denne callback tager kun `void *` argumenter, så strengen konverteres på passende vis.

1. Til sidst skal timeren *tikke*, og dette gøres i `loop` funktionen. Tilføj følgende kode i slutningen af `loop` funktionen:

    ```cpp
    timer.tick();
    ```

1. Byg denne kode, upload den til din Wio Terminal, og test den via den serielle monitor. Når du ser `Ready` i den serielle monitor, skal du trykke på C-knappen (den til venstre, nærmest tænd/sluk-knappen), og tale. Der optages 4 sekunders lyd, som konverteres til tekst og derefter sendes til din funktionsapp, hvorefter en timer indstilles. Sørg for, at din funktionsapp kører lokalt.

    Du kan se, hvornår timeren starter, og hvornår den slutter.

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

> 💁 Du kan finde denne kode i mappen [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Dit timerprogram fungerede!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->