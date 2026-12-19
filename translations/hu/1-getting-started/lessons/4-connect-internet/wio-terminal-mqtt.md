# Az éjjeli fény vezérlése az interneten keresztül – Wio Terminal

Az IoT-eszközt úgy kell programozni, hogy kommunikáljon a *test.mosquitto.org* szerverrel: MQTT-n keresztül küldje el a fényérzékelő által mért telemetriai értékeket, és parancsokat fogadjon a LED vezérléséhez.

A lecke ezen részében a Wio Terminalt egy MQTT-brókerhez csatlakoztatod.

## A WiFi- és MQTT Arduino-könyvtárak telepítése

Az MQTT-brókerrel való kommunikációhoz telepítened kell néhány Arduino-könyvtárat, amelyekkel használhatod a Wio Terminal WiFi-chipjét, és kommunikálhatsz az MQTT-vel. Arduino-eszközök fejlesztésekor számos olyan könyvtár közül választhatsz, amelyek nyílt forráskódú kódot tartalmaznak, és sokféle funkciót valósítanak meg. A Seeed olyan könyvtárakat tesz közzé a Wio Terminalhoz, amelyek lehetővé teszik a WiFi-n keresztüli kommunikációt. Más fejlesztők MQTT-brókerekkel való kommunikációra szolgáló könyvtárakat tettek közzé; ezeket fogod használni az eszközöddel.

Ezek a könyvtárak forráskódként érhetők el, amely automatikusan importálható a PlatformIO-ba, és lefordítható az eszközödhöz. Így az Arduino-könyvtárak minden olyan eszközön működnek, amely támogatja az Arduino keretrendszert, feltéve, hogy az eszköz rendelkezik a könyvtárhoz szükséges speciális hardverrel. Egyes könyvtárak, például a Seeed WiFi-könyvtárai, bizonyos hardverekre korlátozódnak.

A könyvtárak globálisan is telepíthetők, és szükség esetén lefordíthatók, vagy telepíthetők egy adott projekthez. Ehhez a feladathoz a könyvtárakat a projektbe fogod telepíteni.

✅ A könyvtárkezelésről, valamint a könyvtárak kereséséről és telepítéséről bővebben a következő oldalon olvashatsz: [PlatformIO-könyvtárak dokumentációja](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Feladat – a WiFi- és MQTT Arduino-könyvtárak telepítése

Telepítsd az Arduino-könyvtárakat.

1. Nyisd meg a nightlight projektet a VS Code-ban.

1. Add hozzá a következő sort a fájl végéhez: `platformio.ini` fájl:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Ez importálja a Seeed WiFi-könyvtárakat. A `@ <number>` szintaxis a könyvtár egy adott verziószámára hivatkozik.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Add hozzá a következő sort a `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Ez importálja a következőt: [PubSubClient](https://github.com/knolleary/pubsubclient), egy Arduino MQTT-klienst

## Csatlakozás a WiFi-hez

A Wio Terminal most már csatlakoztatható a WiFi-hálózathoz.

### Feladat – csatlakozás a WiFi-hez

Csatlakoztasd a Wio Terminalt a WiFi-hálózathoz.

1. Hozz létre egy új fájlt a `src` mappában, ennek neve legyen `config.h`. Ezt úgy teheted meg, hogy kijelölöd a `src` mappát vagy a benne lévő `main.cpp` fájlt, majd kiválasztod a **Új fájl** gombot a fájlkezelőben. Ez a gomb csak akkor jelenik meg, ha a kurzor a fájlkezelő fölött van.

    ![Az új fájl gomb](../../../../../translated_images/hu/vscode-new-file-button.182702340fe6723c.webp)

1. Add hozzá a következő kódot a fájlhoz a WiFi-hitelesítési adatok konstansainak megadásához:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Cseréld le a következőt: `<SSID>` a WiFi-hálózatod SSID-jére. Cseréld le a következőt: `<PASSWORD>` a WiFi-jelszavadra.

1. Nyisd meg a `main.cpp` fájlt

1. Add hozzá a következő `#include` direktívákat a fájl elejéhez:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Ez beemeli a korábban hozzáadott könyvtárak fejlécfájljait, valamint a konfigurációs fejlécfájlt. Ezekre a fejlécfájlokra azért van szükség, hogy jelezd a PlatformIO-nak, mely könyvtárak kódját kell beemelnie. Ha nem adod meg kifejezetten ezeket a fejlécfájlokat, egyes kódok nem fordulnak le, és fordítási hibákat kapsz.

1. Add hozzá a következő kódot a `setup` függvény elé:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Ez a kód addig ismétlődik, amíg az eszköz nem csatlakozik a WiFi-hálózathoz, és a konfigurációs fejlécfájlban megadott SSID és jelszó használatával próbál csatlakozni.

1. Hívd meg ezt a függvényt a `setup` függvény végén, a pinek konfigurálása után.

    ```cpp
    connectWiFi();
    ```

1. Töltsd fel ezt a kódot az eszközödre, és ellenőrizd, hogy működik-e a WiFi-kapcsolat. Ezt kell látnod a soros monitoron.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Csatlakozás az MQTT-hez

Miután a Wio Terminal csatlakozott a WiFi-hálózathoz, csatlakozhat az MQTT-brókerhez.

### Feladat – csatlakozás az MQTT-hez

Csatlakozz az MQTT-brókerhez.

1. Add hozzá a következő kódot a fájl végéhez az MQTT-bróker kapcsolatának adatainak megadásához: `config.h` fájlhoz az MQTT-bróker kapcsolatának adatainak megadásához:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Cseréld le a következőt: `<ID>` egy egyedi azonosítóra, amelyet az eszköz kliensneveként, később pedig az eszköz által közzétett és figyelt témakörök nevében fogsz használni. A *test.mosquitto.org* bróker nyilvános, és sokan használják, köztük más diákok is, akik ezt a feladatot végzik. Az egyedi MQTT-kliensnév és témakörnevek biztosítják, hogy a kódod ne ütközzön másokéval. Erre az azonosítóra akkor is szükséged lesz, amikor a feladat későbbi részében létrehozod a szerverkódot.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Nyisd meg a `main.cpp` fájlt, és add hozzá a következő kódot a `connectWiFi` függvény után és a `setup` függvény elé:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Ez a kód WiFi-klienst hoz létre a Wio Terminal WiFi-könyvtáraival, majd ezt használja egy MQTT-kliens létrehozásához.

1. A kód alá add hozzá a következőket:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Ez a függvény ellenőrzi az MQTT-brókerhez való csatlakozást, és újracsatlakozik, ha a kapcsolat megszakadt. Folyamatosan ismétlődik, amíg nincs kapcsolat, és a konfigurációs fejlécfájlban megadott egyedi kliensnév használatával próbál csatlakozni.

    If the connection fails, it retries after 5 seconds.

1. Add hozzá a következő kódot a `reconnectMQTTClient` függvény alá:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Ez a kód beállítja az MQTT-brókert a kliens számára, valamint megadja az üzenetek fogadásakor meghívandó visszahívási függvényt. Ezután megpróbál csatlakozni a brókerhez.

1. Hívd meg a `createMQTTClient` függvényt a `setup` függvényben, miután létrejött a WiFi-kapcsolat.

1. Cseréld le a teljes `loop` függvényt a következőre:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Ez a kód először újracsatlakozik az MQTT-brókerhez. Ezek a kapcsolatok könnyen megszakadhatnak, ezért érdemes rendszeresen ellenőrizni őket, és szükség esetén újracsatlakozni. Ezután meghívja az MQTT-kliens `loop` metódusát, amely feldolgozza a feliratkozott témakörön érkező üzeneteket. Ez az alkalmazás egyszálú, ezért az üzenetek nem fogadhatók háttérszálon; a főszálon tehát időt kell biztosítani a hálózati kapcsolaton várakozó üzenetek feldolgozására.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Töltsd fel a kódot a Wio Terminalra, és a soros monitoron ellenőrizd, hogy az eszköz csatlakozik-e a WiFi-hálózathoz és az MQTT-brókerhez.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Ezt a kódot a következő mappában találod: [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) mappában.

😀 Sikeresen csatlakoztattad az eszközödet egy MQTT-brókerhez.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->