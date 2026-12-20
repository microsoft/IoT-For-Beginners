# Nastavení časovače – Wio Terminal

V této části lekce zavoláte svůj serverless kód, aby rozpoznal řeč, a podle výsledků nastavíte časovač na zařízení Wio Terminal.

## Nastavení časovače

Text získaný voláním převodu řeči na text je třeba odeslat do serverless kódu, kde ho zpracuje LUIS a vrátí počet sekund pro časovač. Tento počet sekund lze použít k nastavení časovače.

Mikrokontroléry v Arduinu nativně nepodporují více vláken, takže neexistují standardní třídy časovačů, jaké můžete znát z programování v Pythonu nebo jiných vysokoúrovňových jazycích. Místo toho můžete použít knihovny časovače, které měří uplynulý čas ve funkci `loop` a po vypršení času volají funkce.

### Úloha – odeslání textu do serverless funkce

1. Otevřete `smart-timer` projekt ve VS Code, pokud ještě není otevřený.

1. Otevřete `config.h` soubor hlavičky a přidejte adresu URL své aplikace Function:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL aplikace Function, kterou jste získali v posledním kroku předchozí lekce. Měla by odkazovat na IP adresu místního počítače, na kterém aplikace Function běží.

1. Vytvořte nový soubor ve složce `src` s názvem `language_understanding.h`. Tento soubor bude sloužit k definování třídy, která odešle rozpoznanou řeč do vaší aplikace Function, kde se pomocí LUIS převede na počet sekund.

1. Na začátek tohoto souboru přidejte následující:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Tím se zahrne několik potřebných souborů hlaviček.

1. Definujte třídu s názvem `LanguageUnderstanding`a deklarujte instanci této třídy:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Abyste mohli volat aplikaci Functions, musíte deklarovat klienta Wi-Fi. Do `private` části třídy přidejte následující:

    ```cpp
    WiFiClient _client;
    ```

1. V `public` části deklarujte metodu s názvem `GetTimerDuration` která bude volat aplikaci Functions:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Do metody `GetTimerDuration` přidejte následující kód, který vytvoří JSON k odeslání do aplikace Functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Tím se text předaný metodě `GetTimerDuration` převede na následující JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    kde `<text>` je text předaný funkci.

1. Níže přidejte následující kód, který zavolá aplikaci Functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Tím se do aplikace Functions odešle požadavek POST s tělem JSON a získá se kód odpovědi.

1. Níže přidejte následující kód:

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

    Tento kód kontroluje kód odpovědi. Pokud je 200 (úspěch), načte se z těla odpovědi počet sekund pro časovač. V opačném případě se na sériový monitor vypíše chyba a počet sekund se nastaví na 0.

1. Na konec této metody přidejte následující kód, který ukončí připojení HTTP a vrátí počet sekund:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Do souboru `main.cpp` přidejte tento nový soubor hlavičky:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Na konec funkce `processAudio` zavolejte metodu `GetTimerDuration` pro získání délky časovače:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Tím se text z volání třídy `SpeechToText` převede na počet sekund časovače.

### Úloha – nastavení časovače

Počet sekund lze použít k nastavení časovače.

1. Do souboru `platformio.ini` přidejte následující závislost na knihovně, která umožňuje nastavit časovač:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Do souboru `main.cpp` přidejte direktivu include pro tuto knihovnu:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Nad funkci `processAudio` přidejte následující kód:

    ```cpp
    auto timer = timer_create_default();
    ```

    Tento kód deklaruje časovač s názvem `timer`.

1. Níže přidejte následující kód:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Tato `say` funkce nakonec převede text na řeč, ale zatím pouze vypíše předaný text na sériový monitor.

1. Pod funkci `say` přidejte následující kód:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Jedná se o funkci zpětného volání, která se zavolá po vypršení časovače. Předá se jí zpráva, která se má při vypršení časovače vyslovit. Časovače se mohou opakovat a lze to řídit návratovou hodnotou této funkce zpětného volání – ta vrací `false`, čímž časovači sdělí, aby se znovu nespouštěl.

1. Na konec funkce `processAudio` přidejte následující kód:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Tento kód kontroluje celkový počet sekund a pokud je 0, ukončí volání funkce, takže se nenastaví žádné časovače. Poté převede celkový počet sekund na minuty a sekundy.

1. Pod tento kód přidejte následující část, která vytvoří zprávu oznamující spuštění časovače:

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

1. Pod ni přidejte podobný kód, který vytvoří zprávu oznamující vypršení časovače:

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

1. Poté nechte zaznít zprávu o spuštění časovače:

    ```cpp
    say(begin_message);
    ```

1. Na konci této funkce spusťte časovač:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Tím se spustí časovač. Časovač se nastavuje v milisekundách, takže se celkový počet sekund vynásobí číslem 1 000, aby se převedl na milisekundy. Funkce `timerExpired` se předává jako funkce zpětného volání a `end_message` se předává jako argument, který se této funkci zpětného volání předá. Tato funkce zpětného volání přijímá pouze `void *` argumenty, takže se řetězec odpovídajícím způsobem převede.

1. Nakonec je třeba, aby časovač *odtikával*, a to se provádí ve funkci `loop` funkce. Na konec funkce `loop` přidejte následující kód:

    ```cpp
    timer.tick();
    ```

1. Sestavte tento kód, nahrajte ho do zařízení Wio Terminal a vyzkoušejte ho prostřednictvím sériového monitoru. Jakmile na sériovém monitoru uvidíte `Ready` , stiskněte tlačítko C (to vlevo, nejblíže vypínači)a promluvte. Zachytí se 4 sekundy zvuku, převedou se na text a odešlou do aplikace Function, kde se nastaví časovač. Ujistěte se, že aplikace Functions běží místně.

    Uvidíte, kdy se časovač spustí a kdy skončí.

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

> 💁 Tento kód najdete ve složce [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Program s časovačem funguje správně!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->