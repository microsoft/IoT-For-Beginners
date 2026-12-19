# Sett en timer – Wio Terminal

I denne delen av leksjonen kaller du den serverløse koden for å forstå talen og stiller inn en timer på Wio Terminal basert på resultatene.

## Still inn en timer

Teksten som kommer tilbake fra tale-til-tekst-kallet, må sendes til den serverløse koden din for å behandles av LUIS, som returnerer antallet sekunder for timeren. Dette antallet sekunder kan brukes til å stille inn en timer.

Mikrokontrollere har ikke innebygd støtte for flere tråder i Arduino, så det finnes ingen standard timerklasser slik du kanskje kjenner fra programmering i Python eller andre høynivåspråk. I stedet kan du bruke timerbiblioteker som fungerer ved å måle tiden som har gått i `loop` funksjonen og kalle funksjoner når tiden er ute.

### Oppgave – send teksten til den serverløse funksjonen

1. Åpne `smart-timer` -prosjektet i VS Code hvis det ikke allerede er åpent.

1. Åpne `config.h` headerfilen og legg til URL-en til funksjonsappen din:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Erstatt `<URL>` med URL-en til funksjonsappen din som du hentet i forrige trinn i forrige leksjon. URL-en skal peke til IP-adressen til den lokale maskinen som kjører funksjonsappen.

1. Opprett en ny fil i `src` mappen med navnet `language_understanding.h`. Denne skal brukes til å definere en klasse som sender den gjenkjente talen til funksjonsappen din, slik at den kan konverteres til sekunder ved hjelp av LUIS.

1. Legg til følgende øverst i denne filen:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Dette inkluderer noen nødvendige headerfiler.

1. Definer en klasse kalt `LanguageUnderstanding`og deklarer en instans av denne klassen:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. For å kalle funksjonsappen din må du deklarere en Wi-Fi-klient. Legg til følgende i `private` delen av klassen:

    ```cpp
    WiFiClient _client;
    ```

1. I `public` -delen deklarerer du en metode kalt `GetTimerDuration` for å kalle funksjonsappen:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. I `GetTimerDuration` -metoden legger du til følgende kode for å bygge JSON-en som skal sendes til funksjonsappen:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Dette konverterer teksten som sendes til `GetTimerDuration` -metoden, til følgende JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    der `<text>` er teksten som sendes til funksjonen.

1. Legg til følgende kode nedenfor for å kalle funksjonsappen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Dette sender en POST-forespørsel til funksjonsappen, med JSON-teksten i forespørselens innhold, og henter svarkoden.

1. Legg til følgende kode nedenfor:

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

    Denne koden kontrollerer svarkoden. Hvis den er 200 ((suksess)), hentes antallet sekunder for timeren fra svarinnholdet. Ellers sendes en feil til seriemonitoren, og antallet sekunder settes til 0.

1. Legg til følgende kode på slutten av denne metoden for å lukke HTTP-forbindelsen og returnere antallet sekunder:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. I `main.cpp` -filen inkluderer du denne nye headerfilen:

    ```cpp
    #include "speech_to_text.h"
    ```

1. På slutten av `processAudio` -funksjonen kaller du `GetTimerDuration` -metoden for å hente timerens varighet:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Dette konverterer teksten fra kallet til `SpeechToText` -klassen til antallet sekunder for timeren.

### Oppgave – still inn en timer

Antallet sekunder kan brukes til å stille inn en timer.

1. Legg til følgende biblioteksavhengighet i `platformio.ini` -filen for å legge til et bibliotek som stiller inn en timer:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Legg til en include-direktiv for dette biblioteket i `main.cpp` -filen:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Over `processAudio` -funksjonen legger du til følgende kode:

    ```cpp
    auto timer = timer_create_default();
    ```

    Denne koden deklarerer en timer kalt `timer`.

1. Legg til følgende kode nedenfor:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Denne `say` -funksjonen skal etter hvert konvertere tekst til tale, men foreløpig skriver den bare teksten som sendes inn, til seriemonitoren.

1. Under `say` -funksjonen legger du til følgende kode:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Dette er en tilbakekallingsfunksjon som kalles når en timer utløper. Den får en melding som skal sies når timeren utløper. Timere kan gjentas, og dette kan styres med returverdien fra denne tilbakekallingsfunksjonen – her returneres `false`for å fortelle timeren at den ikke skal kjøre igjen.

1. Legg til følgende kode på slutten av `processAudio` -funksjonen:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Denne koden kontrollerer det totale antallet sekunder. Hvis det er 0, avsluttes funksjonen slik at ingen timere stilles inn. Deretter konverteres det totale antallet sekunder til minutter og sekunder.

1. Legg til følgende nedenfor denne koden for å opprette en melding som forteller at timeren har startet:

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

1. Legg til lignende kode nedenfor for å opprette en melding som forteller at timeren har utløpt:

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

1. Etter dette sier du meldingen om at timeren har startet:

    ```cpp
    say(begin_message);
    ```

1. Start timeren på slutten av denne funksjonen:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Dette starter timeren. Timeren stilles inn i millisekunder, så det totale antallet sekunder multipliseres med 1 000 for å konverteres til millisekunder. Funksjonen `timerExpired` sendes inn som tilbakekallingsfunksjon, og `end_message` sendes inn som et argument som skal sendes videre til tilbakekallingsfunksjonen. Denne tilbakekallingsfunksjonen tar bare `void *` argumenter, så strengen konverteres til riktig format.

1. Til slutt må timeren *tikke*, og dette gjøres i `loop` -funksjonen. Legg til følgende kode på slutten av `loop` -funksjonen:

    ```cpp
    timer.tick();
    ```

1. Bygg denne koden, last den opp til Wio Terminal og test den med seriemonitoren. Når du ser `Ready` i seriemonitoren, trykker du på C-knappen (den til venstre, nærmest strømbryteren), og snakker. 4 sekunder med lyd tas opp, konverteres til tekst og sendes deretter til funksjonsappen din, og en timer stilles inn. Sørg for at funksjonsappen kjører lokalt.

    Du ser når timeren starter og når den utløper.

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

> 💁 Du finner denne koden i mappen [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Timerprogrammet fungerte som det skulle!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->