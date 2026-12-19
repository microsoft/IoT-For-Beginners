# Hőmérséklet mérése – Wio Terminal

A lecke ezen részében hőmérséklet-érzékelőt adsz a Wio Terminalhoz, és hőmérsékleti értékeket olvasol le róla.

## Hardver

A Wio Terminalhoz hőmérséklet-érzékelőre van szükség.

Az érzékelő, amelyet használni fogsz, egy [DHT11 páratartalom- és hőmérséklet-érzékelő](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), amely két érzékelőt egyesít egyetlen egységben. Ez meglehetősen népszerű típus; számos kereskedelmi forgalomban kapható érzékelő egyesíti a hőmérséklet, a páratartalom, esetenként pedig a légköri nyomás mérését. A hőmérséklet-érzékelő alkatrésze egy negatív hőmérsékleti együtthatójú (NTC) termisztor, vagyis olyan termisztor, amelynek ellenállása csökken a hőmérséklet emelkedésével.

Ez egy digitális érzékelő, így beépített ADC-vel rendelkezik, amely digitális jelet állít elő a hőmérséklet- és páratartalom-adatokból, amelyeket a mikrokontroller le tud olvasni.

### A hőmérséklet-érzékelő csatlakoztatása

A Grove hőmérséklet-érzékelő a Wio Terminal digitális portjára csatlakoztatható.

#### Feladat – csatlakoztasd a hőmérséklet-érzékelőt

Csatlakoztasd a hőmérséklet-érzékelőt.

![Egy Grove hőmérséklet-érzékelő](../../../../../translated_images/hu/grove-dht11.07f8eafceee17004.webp)

1. Dugd a Grove-kábel egyik végét a páratartalom- és hőmérséklet-érzékelő aljzatába. Csak egyféleképpen illeszthető be.

1. Miután leválasztottad a Wio Terminált a számítógépről vagy más áramforrásról, csatlakoztasd a Grove-kábel másik végét a Wio Terminal jobb oldalán lévő Grove-aljzatba, ha a kijelző felé nézel. Ez az aljzat van a legtávolabb a bekapcsológombtól.

![A Grove hőmérséklet-érzékelő a jobb oldali aljzathoz csatlakoztatva](../../../../../translated_images/hu/wio-temperature-sensor.2934928f38c7f79a.webp)

## A hőmérséklet-érzékelő programozása

A Wio Terminal most már beprogramozható a csatlakoztatott hőmérséklet-érzékelő használatára.

### Feladat: programozd be a hőmérséklet-érzékelőt

Programozd be az eszközt.

1. Hozz létre egy vadonatúj Wio Terminal-projektet a PlatformIO használatával. Nevezd el ezt a projektet `temperature-sensor`. Adj kódot a `setup` függvényhez a soros port beállításához.

    > ⚠️ Szükség esetén lásd [az 1. projekt 1. leckéjében található útmutatót a PlatformIO-projekt létrehozásához](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Adj hozzá egy könyvtárfüggőséget a Seeed Grove páratartalom- és hőmérséklet-érzékelő könyvtárához a projekt `platformio.ini` fájljához:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Szükség esetén lásd [az 1. projekt 4. leckéjében található útmutatót a könyvtárak PlatformIO-projekthez adásához](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Add hozzá a következő `#include` direktívákat a fájl tetejéhez, a már meglévő alá `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Ez importálja az érzékelővel való kommunikációhoz szükséges fájlokat. A `DHT.h` fejlécfájl tartalmazza magának az érzékelőnek a kódját, a `SPI.h` fejléc pedig biztosítja, hogy az érzékelő kezeléséhez szükséges kód az alkalmazás fordításakor csatolva legyen.

1. A`setup` függvény elé deklaráld a DHT érzékelőt:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Ez deklarál egy példányt a `DHT` osztályból, amely a **D**igitális **P**áratartalom- és **H**őmérséklet-érzékelőt kezeli. Ez a `D0`portra, vagyis a Wio Terminal jobb oldalán lévő Grove-aljzatra van csatlakoztatva. A második paraméterrel adod meg a használt érzékelő típusát: ez a *DHT11* érzékelő – az általad használt könyvtár az érzékelő más változatait is támogatja.

1. A `setup` függvényben adj hozzá kódot a soros kapcsolat beállításához:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. A `setup` függvény végén, az utolsó `delay`után adj hozzá egy hívást a DHT érzékelő elindításához:

    ```cpp
    dht.begin();
    ```

1. A `loop` függvényben adj hozzá kódot az érzékelő meghívásához és a hőmérséklet soros portra történő kiírásához:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Ez a kód deklarál egy üres, két lebegőpontos számot tartalmazó tömböt, majd átadja azt a következő meghívásnak: `readTempAndHumidity` a `DHT` példányon. Ez a hívás két értékkel tölti fel a tömböt: a páratartalom a tömb 0. elemébe kerül (ne feledd, hogy a C++-ban a tömbök indexelése 0-tól kezdődik, ezért a 0. elem a tömb „első” eleme), a hőmérséklet pedig az 1. elembe kerül.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Fordítsd le, majd töltsd fel a kódot a Wio Terminalra.

    > ⚠️ Szükség esetén lásd [az 1. projekt 1. leckéjében található útmutatót a PlatformIO-projekt létrehozásához](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. A feltöltés után a soros monitorral figyelheted a hőmérsékletet:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Ezt a kódot itt találod: [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) mappában.

😀 Sikeresen elkészült a hőmérséklet-érzékelő programod!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->