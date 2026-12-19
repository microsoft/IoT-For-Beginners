# Een timer instellen - Wio Terminal

In dit deel van de les roep je je serverloze code aan om de spraak te begrijpen en stel je op basis van de resultaten een timer in op je Wio Terminal.

## Een timer instellen

De tekst die terugkomt van de spraak-naar-tekst-aanroep moet naar je serverloze code worden gestuurd om door LUIS te worden verwerkt. Zo krijg je het aantal seconden voor de timer terug. Dit aantal seconden kan worden gebruikt om een timer in te stellen.

Microcontrollers ondersteunen niet standaard meerdere threads in Arduino, dus er zijn geen standaard timerklassen zoals je die misschien kent van programmeren in Python of andere programmeertalen op een hoger niveau. In plaats daarvan kun je timerbibliotheken gebruiken die de verstreken tijd meten in de `loop` functie en functies aanroepen wanneer de tijd om is.

### Taak - stuur de tekst naar de serverloze functie

1. Open het `smart-timer` project in VS Code als het nog niet is geopend.

1. Open het `config.h` headerbestand en voeg de URL van je functie-app toe:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Vervang `<URL>` door de URL van je functie-app die je in de laatste stap van de vorige les hebt verkregen. Deze URL verwijst naar het IP-adres van je lokale machine waarop de functie-app wordt uitgevoerd.

1. Maak een nieuw bestand in de `src` map met de naam `language_understanding.h`. Dit bestand wordt gebruikt om een klasse te definiëren die de herkende spraak naar je functie-app stuurt, zodat deze met LUIS wordt omgezet in seconden.

1. Voeg het volgende toe bovenaan dit bestand:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Hiermee worden enkele benodigde headerbestanden opgenomen.

1. Definieer een klasse met de naam `LanguageUnderstanding`, en declareer een instantie van deze klasse:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Om je functie-app aan te roepen, moet je een WiFi-client declareren. Voeg het volgende toe aan de `private` sectie van de klasse:

    ```cpp
    WiFiClient _client;
    ```

1. Declareer in de `public` sectie een methode met de naam `GetTimerDuration` om de functie-app aan te roepen:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Voeg in de `GetTimerDuration` methode de volgende code toe om de JSON op te bouwen die naar de functie-app wordt verzonden:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Hiermee wordt de tekst die aan de `GetTimerDuration` methode is doorgegeven, omgezet in de volgende JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    waarbij `<text>` de tekst is die aan de functie is doorgegeven.

1. Voeg hieronder de volgende code toe om de functie-app aan te roepen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Hiermee wordt een POST-verzoek naar de functie-app gestuurd, met de JSON-tekst als inhoud, waarna de responscode wordt opgehaald.

1. Voeg hieronder de volgende code toe:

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

    Deze code controleert de responscode. Als deze 200 is (geslaagd), wordt het aantal seconden voor de timer opgehaald uit de antwoordtekst. Anders wordt er een foutmelding naar de seriële monitor gestuurd en wordt het aantal seconden op 0 ingesteld.

1. Voeg de volgende code toe aan het einde van deze methode om de HTTP-verbinding te sluiten en het aantal seconden terug te geven:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Neem in het `main.cpp` bestand dit nieuwe headerbestand op:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Roep aan het einde van de `processAudio` functie de `GetTimerDuration` methode aan om de timerduur op te halen:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Hiermee wordt de tekst uit de aanroep naar de `SpeechToText` klasse omgezet in het aantal seconden voor de timer.

### Taak - stel een timer in

Het aantal seconden kan worden gebruikt om een timer in te stellen.

1. Voeg de volgende bibliotheekafhankelijkheid toe aan het `platformio.ini` bestand om een bibliotheek voor het instellen van een timer toe te voegen:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Voeg een include-directive voor deze bibliotheek toe aan het `main.cpp` bestand:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Voeg boven de `processAudio` functie de volgende code toe:

    ```cpp
    auto timer = timer_create_default();
    ```

    Deze code declareert een timer met de naam `timer`.

1. Voeg hieronder de volgende code toe:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Deze `say` functie zal uiteindelijk tekst naar spraak omzetten, maar schrijft voorlopig alleen de doorgegeven tekst naar de seriële monitor.

1. Voeg onder de `say` functie de volgende code toe:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Dit is een callbackfunctie die wordt aangeroepen wanneer een timer afloopt. Er wordt een bericht aan doorgegeven dat moet worden uitgesproken wanneer de timer afloopt. Timers kunnen worden herhaald; dit wordt geregeld door de retourwaarde van deze callback. Deze retourneert `false`, zodat de timer niet opnieuw wordt gestart.

1. Voeg de volgende code toe aan het einde van de `processAudio` functie:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Deze code controleert het totale aantal seconden en retourneert als dit 0 is uit de functieaanroep, zodat er geen timers worden ingesteld. Vervolgens wordt het totale aantal seconden omgezet in minuten en seconden.

1. Voeg onder deze code het volgende toe om een bericht te maken dat aangeeft wanneer de timer start:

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

1. Voeg hieronder vergelijkbare code toe om een bericht te maken dat aangeeft wanneer de timer is afgelopen:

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

1. Laat daarna het bericht horen dat aangeeft dat de timer is gestart:

    ```cpp
    say(begin_message);
    ```

1. Start aan het einde van deze functie de timer:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Hiermee wordt de timer gestart. De timer wordt ingesteld in milliseconden, dus het totale aantal seconden wordt met 1.000 vermenigvuldigd om het om te zetten in milliseconden. De `timerExpired` functie wordt als callback doorgegeven, en de `end_message` wordt als argument doorgegeven aan de callback. Deze callback accepteert alleen `void *` argumenten, dus de tekenreeks wordt op de juiste manier omgezet.

1. Tot slot moet de timer *tikken*, en dit gebeurt in de `loop` functie. Voeg de volgende code toe aan het einde van de `loop` functie:

    ```cpp
    timer.tick();
    ```

1. Bouw deze code, upload hem naar je Wio Terminal en test hem via de seriële monitor. Zodra je `Ready` in de seriële monitor ziet, druk je op de C-knop (die aan de linkerkant zit, het dichtst bij de aan/uit-schakelaar), en spreek je. Er wordt 4 seconden audio opgenomen, omgezet in tekst en vervolgens naar je functie-app gestuurd; daarna wordt een timer ingesteld. Zorg ervoor dat je functie-app lokaal actief is.

    Je ziet wanneer de timer start en wanneer deze afloopt.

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

> 💁 Je vindt deze code in de map [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Je timerprogramma is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->