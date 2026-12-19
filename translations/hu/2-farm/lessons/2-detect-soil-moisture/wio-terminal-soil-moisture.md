# Talajnedvesség mérése – Wio Terminal

A lecke ezen részében egy kapacitív talajnedvesség-érzékelőt csatlakoztatsz a Wio Terminalhoz, és leolvasod róla az értékeket.

## Hardver

A Wio Terminalhoz egy kapacitív talajnedvesség-érzékelőre van szükség.

A használandó érzékelő egy [kapacitív talajnedvesség-érzékelő](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), amely a talaj kapacitásának érzékelésével méri a talaj nedvességét; ez a tulajdonság a talaj nedvességének változásával együtt változik. A talaj nedvességének növekedésével a feszültség csökken.

Ez egy analóg érzékelő, ezért a Wio Terminal analóg érintkezőihez csatlakozik, és egy beépített ADC alakítja az értékét 0–1023 közötti számmá.

### A talajnedvesség-érzékelő csatlakoztatása

A Grove talajnedvesség-érzékelő a Wio Terminal konfigurálható analóg/digitális portjához csatlakoztatható.

#### Feladat – csatlakoztasd a talajnedvesség-érzékelőt

Csatlakoztasd a talajnedvesség-érzékelőt.

![Egy Grove talajnedvesség-érzékelő](../../../../../translated_images/hu/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Dugd be egy Grove-kábel egyik végét a talajnedvesség-érzékelő aljzatába. Csak egyféleképpen illeszthető be.

1. Miután leválasztottad a Wio Terminalt a számítógépről vagy más áramforrásról, csatlakoztasd a Grove-kábel másik végét a Wio Terminal jobb oldalán található Grove-aljzatba, amikor a képernyőre nézel. Ez az aljzat van a legtávolabb a bekapcsológombtól.

![A jobb oldali aljzathoz csatlakoztatott Grove talajnedvesség-érzékelő](../../../../../translated_images/hu/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Szúrd a talajnedvesség-érzékelőt a talajba. Van rajta egy „legmagasabb pozíciót jelző vonal” – egy fehér vonal az érzékelőn. Eddig a vonalig szúrd be, azon túl ne.

![A talajba szúrt Grove talajnedvesség-érzékelő](../../../../../translated_images/hu/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Most csatlakoztathatod a Wio Terminalt a számítógépedhez.

## A talajnedvesség-érzékelő programozása

Most már programozhatod a Wio Terminalt a csatlakoztatott talajnedvesség-érzékelő használatára.

### Feladat – programozd a talajnedvesség-érzékelőt

Programozd az eszközt.

1. Hozz létre egy teljesen új Wio Terminal-projektet a PlatformIO használatával. Nevezd el `soil-moisture-sensor`. A `setup` függvénybe írj kódot a soros port konfigurálásához.

    > ⚠️ Ha szükséges, nézd meg [a PlatformIO-projekt létrehozására vonatkozó utasításokat az 1. projekt 1. leckéjében](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Ehhez az érzékelőhöz nincs könyvtár; helyette az analóg érintkezőről olvashatsz a beépített Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) függvény használatával. Először állítsd be az analóg érintkezőt bemenetként, hogy értékeket lehessen róla beolvasni. Ehhez add hozzá a következő kódot a `setup` függvényhez.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Ez a kód a `A0` érintkezőt, az egyesített analóg/digitális érintkezőt bemeneti érintkezőként állítja be, ahonnan a feszültség leolvasható.

1. Add hozzá a következő kódot a `loop` függvényhez, hogy leolvasd az érintkező feszültségét:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. A kód alá add hozzá a következő kódot, amely kiírja az értéket a soros portra:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Végül adj hozzá egy 10 másodperces késleltetést a végére:

    ```cpp
    delay(10000);
    ```

1. Fordítsd le és töltsd fel a kódot a Wio Terminalra.

    > ⚠️ Ha szükséges, nézd meg [a PlatformIO-projekt létrehozására vonatkozó utasításokat az 1. projekt 1. leckéjében](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. A feltöltés után a soros monitor segítségével figyelheted a talaj nedvességét. Önts vizet a talajra, vagy vedd ki belőle az érzékelőt, és figyeld meg, hogyan változik az érték.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    A fenti példakimeneten látható, hogy a víz hozzáadásával csökken a feszültség.

> 💁 Ezt a kódot itt találod: [kód/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) mappa.

😀 Sikeresen elkészítetted a talajnedvesség-érzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->