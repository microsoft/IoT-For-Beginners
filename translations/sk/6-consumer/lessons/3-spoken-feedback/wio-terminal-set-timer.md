# Nastavenie časovača – Wio Terminal

V tejto časti lekcie zavoláte svoj bezserverový kód, aby ste rozpoznali reč a na základe výsledkov nastavili časovač na zariadení Wio Terminal.

## Nastavenie časovača

Text vrátený volaním prevodu reči na text treba odoslať do bezserverového kódu, aby ho spracoval LUIS a vrátil počet sekúnd pre časovač. Tento počet sekúnd možno použiť na nastavenie časovača.

Mikrokontroléry nemajú v Arduino natívnu podporu viacerých vlákien, takže neexistujú štandardné triedy časovačov, aké by ste mohli poznať z programovania v Pythone alebo iných vyšších programovacích jazykoch. Namiesto toho môžete použiť knižnice časovačov, ktoré fungujú tak, že merajú uplynutý čas vo funkcii `loop` a volajú funkcie po uplynutí času.

### Úloha – odoslanie textu do bezserverovej funkcie

1. Otvorte `smart-timer` projekt vo VS Code, ak ešte nie je otvorený.

1. Otvorte `config.h` súbor hlavičky a pridajte URL adresu aplikácie funkcií:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL aplikácie funkcií, ktorú ste získali v predchádzajúcom kroku predchádzajúcej lekcie, a nasmerujte ju na IP adresu miestneho počítača, na ktorom je spustená aplikácia funkcií.

1. Vytvorte nový súbor v priečinku `src` s názvom `language_understanding.h`. Použije sa na definovanie triedy, ktorá odošle rozpoznanú reč do aplikácie funkcií, kde sa pomocou LUIS prevedie na počet sekúnd.

1. Pridajte na začiatok tohto súboru nasledujúci kód:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Zahŕňa niektoré potrebné súbory hlavičiek.

1. Definujte triedu s názvom `LanguageUnderstanding`a deklarujte inštanciu tejto triedy:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Ak chcete zavolať aplikáciu funkcií, musíte deklarovať klienta WiFi. Do `private` sekcie triedy pridajte nasledujúci kód:

    ```cpp
    WiFiClient _client;
    ```

1. V `public` sekcii deklarujte metódu s názvom `GetTimerDuration` na zavolanie aplikácie funkcií:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. V `GetTimerDuration` metóde pridajte nasledujúci kód na zostavenie JSON-u, ktorý sa odošle aplikácii funkcií:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Tým sa text odovzdaný metóde `GetTimerDuration` skonvertuje na nasledujúci JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    kde `<text>` je text odovzdaný funkcii.

1. Nižšie pridajte nasledujúci kód na vykonanie volania aplikácie funkcií:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Tým sa odošle požiadavka POST do aplikácie funkcií spolu s telom JSON a získa sa kód odpovede.

1. Nižšie pridajte nasledujúci kód:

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

    Tento kód kontroluje kód odpovede. Ak je 200 ((úspech)), počet sekúnd časovača sa načíta z tela odpovede. V opačnom prípade sa na sériový monitor odošle chyba a počet sekúnd sa nastaví na 0.

1. Na koniec tejto metódy pridajte nasledujúci kód, aby ste ukončili pripojenie HTTP a vrátili počet sekúnd:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. V súbore `main.cpp` zahrňte túto novú hlavičku:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Na konci funkcie `processAudio` zavolajte metódu `GetTimerDuration` na získanie dĺžky trvania časovača:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Tým sa text z volania triedy `SpeechToText` skonvertuje na počet sekúnd časovača.

### Úloha – nastavenie časovača

Počet sekúnd možno použiť na nastavenie časovača.

1. Pridajte do súboru `platformio.ini` nasledujúcu závislosť knižnice, čím pridáte knižnicu na nastavenie časovača:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Do súboru `main.cpp` pridajte direktívu include pre túto knižnicu:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Nad funkciu `processAudio` pridajte nasledujúci kód:

    ```cpp
    auto timer = timer_create_default();
    ```

    Tento kód deklaruje časovač s názvom `timer`.

1. Nižšie pridajte nasledujúci kód:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Táto `say` funkcia nakoniec prevedie text na reč, ale zatiaľ iba vypíše odovzdaný text na sériový monitor.

1. Pod funkciu `say` pridajte nasledujúci kód:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Ide o funkciu spätného volania, ktorá sa zavolá po uplynutí časovača. Dostane správu, ktorá sa má vysloviť po uplynutí časovača. Časovače sa môžu opakovať a možno to riadiť návratovou hodnotou tejto funkcie spätného volania – táto funkcia vracia `false`, aby oznámila časovaču, že sa už nemá znovu spustiť.

1. Na koniec funkcie `processAudio` pridajte nasledujúci kód:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Tento kód kontroluje celkový počet sekúnd a ak je 0, ukončí vykonávanie funkcie, takže sa nenastaví žiadny časovač. Potom prevedie celkový počet sekúnd na minúty a sekundy.

1. Pod tento kód pridajte nasledujúci kód na vytvorenie správy oznamujúcej spustenie časovača:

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

1. Pod to pridajte podobný kód na vytvorenie správy oznamujúcej uplynutie časovača:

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

1. Potom vyslovte správu o spustení časovača:

    ```cpp
    say(begin_message);
    ```

1. Na konci tejto funkcie spustite časovač:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Tým sa aktivuje časovač. Časovač sa nastavuje v milisekundách, takže celkový počet sekúnd sa vynásobí číslom 1 000, aby sa previedol na milisekundy. Funkcii `timerExpired` sa odovzdáva funkcia ako spätné volanie a `end_message` sa odovzdáva ako argument, ktorý sa má odovzdať funkcii spätného volania. Táto funkcia spätného volania prijíma iba `void *` argumenty, takže reťazec sa príslušne skonvertuje.

1. Nakoniec musí časovač *pravidelne tikať*, a to sa vykonáva vo funkcii `loop` Na koniec funkcie `loop` pridajte nasledujúci kód:

    ```cpp
    timer.tick();
    ```

1. Zostavte tento kód, nahrajte ho do zariadenia Wio Terminal a otestujte ho cez sériový monitor. Keď sa na sériovom monitore zobrazí `Ready` stlačte tlačidlo C ((to vľavo, najbližšie k vypínaču napájania)), a hovorte. Zachytia sa 4 sekundy zvuku, prevedú sa na text a potom sa odošlú do aplikácie funkcií, čím sa nastaví časovač. Uistite sa, že aplikácia funkcií je spustená lokálne.

    Uvidíte, kedy sa časovač spustí a kedy sa skončí.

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

> 💁 Tento kód nájdete v priečinku [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) priečinku.

😀 Program časovača úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->