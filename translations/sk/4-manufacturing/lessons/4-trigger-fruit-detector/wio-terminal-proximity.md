# Zisťovanie blízkosti – Wio Terminal

V tejto časti lekcie pridáte do zariadenia Wio Terminal snímač blízkosti a načítate z neho vzdialenosť.

## Hardvér

Zariadenie Wio Terminal potrebuje snímač blízkosti.

Použijete [snímač vzdialenosti Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Tento snímač využíva laserový modul na meranie vzdialenosti. Má rozsah od 10 mm do 2 000 mm (1 cm – 2 m), pričom hodnoty v tomto rozsahu meria pomerne presne. Vzdialenosti nad 1 000 mm však uvádza ako 8 109 mm.

Laserový diaľkomer sa nachádza na zadnej strane snímača, teda na opačnej strane, než je konektor Grove.

Ide o snímač I<sup>2</sup>C.

### Pripojenie snímača Time of Flight

Snímač Grove Time of Flight možno pripojiť k zariadeniu Wio Terminal.

#### Úloha – pripojte snímač Time of Flight

Pripojte snímač Time of Flight.

![Snímač Grove Time of Flight](../../../../../translated_images/sk/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Jeden koniec kábla Grove zasuňte do konektora snímača Time of Flight. Dá sa zasunúť iba jedným smerom.

1. Keď zariadenie Wio Terminal nie je pripojené k počítaču ani k inému zdroju napájania, zapojte druhý koniec kábla Grove do ľavého konektora Grove na zariadení Wio Terminal, keď sa pozeráte na obrazovku. Je to konektor najbližšie k tlačidlu napájania. Ide o kombinovaný digitálny a I<sup>2</sup>C konektor.

![Snímač Grove Time of Flight pripojený k ľavému konektoru](../../../../../translated_images/sk/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Teraz môžete zariadenie Wio Terminal pripojiť k počítaču.

## Programovanie snímača Time of Flight

Zariadenie Wio Terminal teraz možno naprogramovať tak, aby používalo pripojený snímač Time of Flight.

### Úloha – naprogramujte snímač Time of Flight

1. Vytvorte úplne nový projekt Wio Terminal pomocou PlatformIO. Nazvite tento projekt `distance-sensor`. Pridajte kód do `setup` funkcie na nastavenie sériového portu.

1. Pridajte do projektu závislosť od knižnice Seeed Grove pre snímač vzdialenosti Time of Flight v súbore `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. V `main.cpp`, pod existujúce direktívy include pridajte nasledujúci kód, ktorým deklarujete inštanciu triedy `Seeed_vl53l0x` na prácu so snímačom Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Na koniec funkcie `setup` pridajte nasledujúci kód na inicializáciu snímača:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Vo funkcii `loop` načítajte hodnotu zo snímača:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Tento kód inicializuje dátovú štruktúru na načítanie údajov a potom ju odovzdá metóde `PerformSingleRangingMeasurement` , ktorá ju naplní nameranou vzdialenosťou.

1. Pod tento kód zapíšte nameranú vzdialenosť a potom počkajte 1 sekundu:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Zostavte, nahrajte a spustite tento kód. Pomocou sériového monitora budete môcť sledovať namerané vzdialenosti. Umiestnite predmety blízko snímača a uvidíte nameranú vzdialenosť:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Laserový diaľkomer sa nachádza na zadnej strane snímača, preto pri meraní vzdialenosti dbajte na to, aby ste použili správnu stranu.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sk/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Tento kód nájdete v priečinku [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Program snímača blízkosti sa úspešne podaril!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->