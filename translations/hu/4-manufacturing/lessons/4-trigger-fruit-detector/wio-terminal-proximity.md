# Közelség érzékelése – Wio Terminal

A lecke ezen részében közelségérzékelőt adsz a Wio Terminalhoz, és távolságot olvasol le róla.

## Hardver

A Wio Terminalhoz közelségérzékelőre van szükség.

Az érzékelő, amelyet használni fogsz, a [Grove Time of Flight távolságérzékelő](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Ez az érzékelő lézeres távolságmérő modullal méri a távolságot. A mérési tartománya 10 mm és 2000 mm között van (1 cm – 2 m), és ezen a tartományon belül meglehetősen pontos értékeket ad. Az 1000 mm-nél nagyobb távolságokat 8109 mm-ként jelzi.

A lézeres távolságmérő az érzékelő hátoldalán, a Grove-aljzattal ellentétes oldalon található.

Ez egy I<sup>2</sup>C-érzékelő.

### A time of flight érzékelő csatlakoztatása

A Grove time of flight érzékelő csatlakoztatható a Wio Terminalhoz.

#### Feladat – a time of flight érzékelő csatlakoztatása

Csatlakoztasd a time of flight érzékelőt.

![Egy Grove time of flight érzékelő](../../../../../translated_images/hu/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Dugd be egy Grove-kábel egyik végét a time of flight érzékelő aljzatába. Csak egyféleképpen illeszkedik.

1. Miután leválasztottad a Wio Terminalt a számítógépről vagy más tápforrásról, csatlakoztasd a Grove-kábel másik végét a Wio Terminal bal oldali Grove-aljzatához, amikor a képernyő felől nézed. Ez az aljzat van a legközelebb a bekapcsológombhoz. Ez egy kombinált digitális és I<sup>2</sup>C-aljzat.

![A bal oldali aljzathoz csatlakoztatott Grove time of flight érzékelő](../../../../../translated_images/hu/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Most már csatlakoztathatod a Wio Terminalt a számítógéphez.

## A time of flight érzékelő programozása

Most már beprogramozhatod a Wio Terminalt a csatlakoztatott time of flight érzékelő használatára.

### Feladat – a time of flight érzékelő programozása

1. Hozz létre egy teljesen új Wio Terminal-projektet a PlatformIO használatával. Nevezd el ezt a projektet `distance-sensor`. A `setup` függvényben adj hozzá kódot a soros port konfigurálásához.

1. Add hozzá a projekthez a Seeed Grove time of flight távolságérzékelő könyvtárának függőségét a `platformio.ini` fájlhoz:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. A `main.cpp`fájlban, a meglévő include direktívák után add hozzá az alábbi kódot, hogy létrehozz egy példányt a `Seeed_vl53l0x` osztályból, amellyel kezelheted a time of flight érzékelőt:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Add hozzá az alábbi kódot a `setup` függvény végéhez az érzékelő inicializálásához:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. A `loop` függvényben olvass be egy értéket az érzékelőről:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Ez a kód inicializál egy adatstruktúrát az adatok beolvasásához, majd átadja azt a `PerformSingleRangingMeasurement` metódusnak, amely feltölti a távolságméréssel.

1. Ezután írd ki a távolságmérést, majd várakozz 1 másodpercig:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Fordítsd le, töltsd fel és futtasd ezt a kódot. A soros monitoron megjelennek a távolságmérések. Helyezz tárgyakat az érzékelő közelébe, és látni fogod a mért távolságot:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    A távolságmérő az érzékelő hátoldalán található, ezért ügyelj arra, hogy a távolság mérésekor a megfelelő oldalát használd.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/hu/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Ezt a kódot a [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) mappában találod.

😀 Sikeresen elkészítetted a közelségérzékelő programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->