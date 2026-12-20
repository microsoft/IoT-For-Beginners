# Hőmérséklet közzététele – Wio Terminal

A lecke ezen részében MQTT-n keresztül közzéteszed a Wio Terminal által mért hőmérsékleti értékeket, hogy később felhasználhasd őket a GDD kiszámításához.

## A hőmérséklet közzététele

Miután leolvastad a hőmérsékletet, MQTT-n keresztül közzéteheted egy „szerver” kód számára, amely beolvassa az értékeket, és eltárolja őket a GDD kiszámításához. A mikrokontrollerek alapértelmezés szerint nem olvassák le az időt az internetről, és nem követik azt valós idejű órával; ehhez be kell programozni az eszközt, feltéve, hogy rendelkezik a szükséges hardverrel.

A lecke egyszerűsítése érdekében az időt nem küldjük el az érzékelő adataival. Ehelyett a szerverkód később, az üzenetek fogadásakor hozzáadhatja.

### Feladat

Programozd be az eszközt a hőmérsékleti adatok közzétételére.

1. Nyisd meg a `temperature-sensor` Wio Terminal-projektet

1. Ismételd meg a 4. leckében az MQTT-kapcsolathoz és a telemetria küldéséhez végrehajtott lépéseket. Ugyanazt a nyilvános Mosquitto-üzenetközvetítőt fogod használni.

    A lépések a következők:

    - Add hozzá a Seeed WiFi- és MQTT-könyvtárakat a `.ini` fájlhoz
    - Add hozzá a konfigurációs fájlt és a WiFi-kapcsolódáshoz szükséges kódot
    - Add hozzá az MQTT-üzenetközvetítőhöz való kapcsolódáshoz szükséges kódot
    - Add hozzá a telemetria közzétételéhez szükséges kódot

    > ⚠️ Ha szükséges, tekintsd meg a [az MQTT-hez való csatlakozásra vonatkozó útmutatót](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) és a [telemetria küldésére vonatkozó útmutatót](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) a 4. leckéből.

1. Győződj meg róla, hogy a `CLIENT_NAME` a(z) `config.h` fejlécfájlban ehhez a projekthez van igazítva:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. A telemetriához fényérték helyett a DHT-érzékelőről leolvasott hőmérsékleti értéket küldd el a JSON-dokumentum egy `temperature` nevű tulajdonságában, ehhez módosítsd a `loop` függvényt a `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. A hőmérsékleti értéket nem kell túl gyakran leolvasni – rövid idő alatt nem sokat változik, ezért állítsd a `delay` értékét a(z) `loop` függvényben 10 percre:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 A `delay` függvény az időt ezredmásodpercben várja, ezért az érték könnyebb olvashatósága érdekében egy számítás eredményeként van megadva. Egy másodperc 1000 ms, egy perc 60 s, így 10 × (60 s egy percben) × (1000 ms egy másodpercben) 10 perces késleltetést ad.

1. Töltsd fel ezt a Wio Terminalra, majd a soros monitoron ellenőrizd, hogy milyen hőmérsékletet küld az eszköz az MQTT-üzenetközvetítőnek.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Ezt a kódot a következő mappában találod: [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) mappában.

😀 Sikeresen közzétetted az eszközödről a hőmérsékletet telemetriaként.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->