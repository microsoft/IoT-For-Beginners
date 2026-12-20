# Időzítő beállítása – Wio Terminal

A lecke ezen részében meghívod a kiszolgáló nélküli kódodat a beszéd felismeréséhez, majd az eredmény alapján időzítőt állítasz be a Wio Terminal eszközödön.

## Időzítő beállítása

A beszéd szöveggé alakítására szolgáló hívásból visszakapott szöveget el kell küldeni a kiszolgáló nélküli kódodnak, hogy a LUIS feldolgozza, és visszaküldje az időzítőhöz szükséges másodpercek számát. Ez a szám használható az időzítő beállítására.

Az Arduino-alapú mikrokontrollerek natív módon nem támogatják a több szálat, ezért nincsenek szabványos időzítőosztályok, mint amilyeneket Pythonban vagy más magasabb szintű nyelvekben való programozáskor találhatsz. Ehelyett olyan időzítőkönyvtárakat használhatsz, amelyek az eltelt idő mérésével működnek a `loop` függvényben, és meghívják a függvényeket, amikor lejár az idő.

### Feladat – a szöveg elküldése a kiszolgáló nélküli függvénynek

1. Nyisd meg a `smart-timer` projektet a VS Code-ban, ha még nincs megnyitva.

1. Nyisd meg a `config.h` fejlécfájlt, és add meg benne a függvényalkalmazás URL-címét:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Cseréld le a `<URL>` szöveget a függvényalkalmazás URL-címére, amelyet az előző lecke utolsó lépésében szereztél meg, és amely a függvényalkalmazást futtató helyi géped IP-címére mutat.

1. Hozz létre egy új fájlt a `src` mappában, ennek neve legyen `language_understanding.h`. Ezzel határozhatod meg azt az osztályt, amely a felismert beszédet elküldi a függvényalkalmazásnak, hogy a LUIS segítségével másodpercekké alakítsa.

1. Add hozzá a következőt a fájl elejéhez:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Ez tartalmazza a szükséges fejlécfájlokat.

1. Definiálj egy `LanguageUnderstanding`nevű osztályt, és deklarálj egy példányt ebből az osztályból:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. A függvényalkalmazás meghívásához deklarálnod kell egy WiFi-klienst. Add hozzá a következőt az osztály `private` részéhez:

    ```cpp
    WiFiClient _client;
    ```

1. A `public` részben deklarálj egy `GetTimerDuration` nevű metódust a függvényalkalmazás meghívásához:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. A `GetTimerDuration` metódusban add hozzá a következő kódot a függvényalkalmazásnak küldendő JSON felépítéséhez:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ez a kód a `GetTimerDuration` metódusnak átadott szöveget a következő JSON-ná alakítja:

    ```json
    {
        "text" : "<text>"
    }
    ```

    ahol a `<text>` a függvénynek átadott szöveg.

1. Ez alá add hozzá a következő kódot a függvényalkalmazás meghívásához:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Ez POST-kérést küld a függvényalkalmazásnak, átadja a JSON-törzset, majd lekéri a válaszkódot.

1. Ez alá add hozzá a következő kódot:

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

    Ez a kód ellenőrzi a válaszkódot. Ha az 200 ((sikeres)), akkor a válasz törzséből kiolvassa az időzítéshez szükséges másodpercek számát. Ellenkező esetben hibaüzenetet küld a soros monitorra, és a másodpercek számát 0-ra állítja.

1. A metódus végére add hozzá a következő kódot a HTTP-kapcsolat lezárásához és a másodpercek számának visszaadásához:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. A `main.cpp` fájlban vedd fel ezt az új fejlécet:

    ```cpp
    #include "speech_to_text.h"
    ```

1. A `processAudio` függvény végén hívd meg a `GetTimerDuration` metódust az időzítő időtartamának lekéréséhez:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Ez a függvényhívásból származó szöveget a `SpeechToText` osztály segítségével az időzítőhöz szükséges másodpercek számává alakítja.

### Feladat – időzítő beállítása

A másodpercek száma felhasználható egy időzítő beállítására.

1. Add hozzá a következő könyvtárfüggőséget a `platformio.ini` fájlhoz, hogy felvegyél egy időzítő beállítására szolgáló könyvtárat:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Add hozzá a könyvtárhoz tartozó include direktívát a `main.cpp` fájlhoz:

    ```cpp
    #include <arduino-timer.h>
    ```

1. A `processAudio` függvény elé add hozzá a következő kódot:

    ```cpp
    auto timer = timer_create_default();
    ```

    Ez a kód deklarál egy `timer`.

1. nevű időzítőt.

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Ez a `say` függvény később a szöveget beszéddé alakítja majd, egyelőre azonban csak kiírja az átadott szöveget a soros monitorra.

1. A `say` függvény alá add hozzá a következő kódot:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Ez egy visszahívási függvény, amelyet az időzítő lejártakor hívunk meg. A függvény egy üzenetet kap, amelyet az időzítő lejártakor kell közölni. Az időzítők ismétlődhetnek, ezt pedig a visszahívási függvény visszatérési értékével lehet szabályozni – ez a függvény `false`értéket ad vissza, jelezve, hogy az időzítő ne induljon el újra.

1. A `processAudio` függvény végére add hozzá a következő kódot:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Ez a kód ellenőrzi az összes másodperc számát, és ha az 0, visszatér a függvényből, így nem állít be időzítőt. Ezután az összes másodpercet percekre és másodpercekre bontja.

1. Ez alá a kód alá add hozzá a következőt az időzítő elindulását jelző üzenet létrehozásához:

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

1. Ez alá hasonló kódot adj hozzá az időzítő lejártát jelző üzenet létrehozásához:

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

1. Ezután írd ki az időzítő elindulását jelző üzenetet:

    ```cpp
    say(begin_message);
    ```

1. A függvény végén indítsd el az időzítőt:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Ez indítja el az időzítőt. Az időzítő ezredmásodpercben van beállítva, ezért az összes másodperc számát 1000-rel szorozzuk meg, hogy ezredmásodpercekre váltsuk át. A `timerExpired` függvényt visszahívásként adjuk meg, a `end_message` pedig a visszahívásnak átadandó argumentum. Ez a visszahívás csak `void *` argumentumot fogad, ezért a karakterlánc ennek megfelelően alakul át.

1. Végül az időzítőnek *lépnie*, kell, ezt pedig a `loop` függvény végzi. Add hozzá a következő kódot a `loop` függvény végéhez:

    ```cpp
    timer.tick();
    ```

1. Fordítsd le ezt a kódot, töltsd fel a Wio Terminal eszközödre, és teszteld a soros monitoron keresztül. Amikor megjelenik a `Ready` a soros monitoron, nyomd meg a C gombot (a bal oldali gombot, amelyik a legközelebb van a főkapcsolóhoz), majd beszélj. A rendszer 4 másodpercnyi hangot rögzít, szöveggé alakítja, majd elküldi a függvényalkalmazásnak, és beállít egy időzítőt. Győződj meg róla, hogy a függvényalkalmazás helyben fut.

    Látni fogod, mikor indul el és mikor jár le az időzítő.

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

> 💁 Ezt a kódot itt találod: [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) mappa.

😀 Sikeresen elkészítetted az időzítőprogramot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->