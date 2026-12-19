# Érzékelő hozzáadása – Wio Terminal

A lecke ezen részében a Wio Terminal fényérzékelőjét fogod használni.

## Hardver

A lecke érzékelője egy **fényérzékelő** amely egy [fotodiódát](https://wikipedia.org/wiki/Photodiode) használ a fény elektromos jellé alakításához. Ez egy analóg érzékelő, amely 0 és 1 023 közötti egész értéket küld, jelezve a fény relatív mennyiségét, amely nem feleltethető meg semmilyen szabványos mértékegységnek, például [lux](https://wikipedia.org/wiki/Lux).

A fényérzékelő be van építve a Wio Terminalba, és a hátoldalán lévő átlátszó műanyag ablakon keresztül látható.

![A Wio Terminal hátoldalán található fényérzékelő](../../../../../translated_images/hu/wio-light-sensor.b1f529f3c95f5165.webp)

## A fényérzékelő programozása

Az eszköz most már programozható a beépített fényérzékelő használatára.

### Feladat

Programozd az eszközt.

1. Nyisd meg VS Code-ban az előző feladatrészben létrehozott nightlight projektet

1. Add hozzá a következő sort a `setup` függvény aljához:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Ez a sor konfigurálja az érzékelő hardverével való kommunikációhoz használt pineket.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Töröld a `loop` függvény tartalmát.

1. Add hozzá a következő kódot az üressé vált `loop` függvényhez.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Ez a kód analóg értéket olvas be a `WIO_LIGHT` tűről. Ez 0 és 1 023 közötti értéket olvas be a beépített fényérzékelőről. Ezt az értéket ezután elküldi a soros portra, így a kód futása közben a Soros monitorban olvashatod. `Serial.print` a szöveget a végén új sor nélkül írja ki, így minden sor a következővel kezdődik: `Light value:` és a tényleges fényértékkel végződik.

1. Adj hozzá egy másodperces késleltetést (1 000 ms) a `loop` függvény végén, mivel a fényerősséget nem kell folyamatosan ellenőrizni. A késleltetés csökkenti az eszköz energiafogyasztását.

    ```cpp
    delay(1000);
    ```

1. Csatlakoztasd újra a Wio Terminalt a számítógéphez, és töltsd fel az új kódot az előzőek szerint.

1. Csatlakoztasd a Soros monitort. A fényértékek megjelennek a terminálon. Takard le, majd fedd fel újra a Wio Terminal hátoldalán lévő fényérzékelőt, és az értékek megváltoznak.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> Ezt a kódot a [kód-érzékelő/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) mappában találod.

😀 Sikeresen hozzáadtál egy érzékelőt az éjszakai fény programjához!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->