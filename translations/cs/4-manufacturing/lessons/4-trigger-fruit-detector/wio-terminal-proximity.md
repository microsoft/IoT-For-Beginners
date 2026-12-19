# Detekce blízkosti – Wio Terminal

V této části lekce přidáte k zařízení Wio Terminal snímač blízkosti a budete z něj odečítat vzdálenost.

## Hardware

Wio Terminal potřebuje snímač blízkosti.

Snímač, který použijete, je [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Tento snímač využívá laserový modul pro měření vzdálenosti. Jeho rozsah je 10 mm až 2000 mm (1 cm–2 m), a hodnoty v tomto rozsahu měří poměrně přesně. Vzdálenosti nad 1000 mm hlásí jako 8109 mm.

Laserový dálkoměr je na zadní straně snímače, tedy na opačné straně než konektor Grove.

Jedná se o snímač<sup>2</sup>I²C.

### Připojení snímače Time of Flight

Snímač Grove Time of Flight lze připojit k zařízení Wio Terminal.

#### Úkol – připojení snímače Time of Flight

Připojte snímač Time of Flight.

![Snímač Grove Time of Flight](../../../../../translated_images/cs/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Zasuňte jeden konec kabelu Grove do konektoru na snímači Time of Flight. Lze jej zasunout pouze jedním směrem.

1. Když je zařízení Wio Terminal odpojené od počítače nebo jiného zdroje napájení, připojte druhý konec kabelu Grove do levého konektoru Grove na zařízení Wio Terminal, pokud se díváte na obrazovku. Jde o konektor nejblíže tlačítku napájení. Jedná se o kombinovaný digitální konektor<sup>2</sup>I²C.

![Snímač Grove Time of Flight připojený k levému konektoru](../../../../../translated_images/cs/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Nyní můžete zařízení Wio Terminal připojit k počítači.

## Programování snímače Time of Flight

Zařízení Wio Terminal lze nyní naprogramovat tak, aby používalo připojený snímač Time of Flight.

### Úkol – naprogramování snímače Time of Flight

1. Vytvořte zcela nový projekt Wio Terminal pomocí PlatformIO. Pojmenujte tento projekt `distance-sensor`. Přidejte kód do `setup` funkce, která nakonfiguruje sériový port.

1. Přidejte do projektového `platformio.ini` souboru závislost na knihovně Seeed Grove time of flight distance sensor:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. V souboru `main.cpp`přidejte pod stávající direktivy include následující kód, kterým deklarujete instanci třídy `Seeed_vl53l0x` pro práci se snímačem Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Na konec funkce `setup` přidejte následující kód pro inicializaci snímače:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Ve funkci `loop` načtěte hodnotu ze snímače:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Tento kód inicializuje datovou strukturu pro načtení dat a poté ji předá metodě `PerformSingleRangingMeasurement` , která ji naplní naměřenou vzdáleností.

1. Pod tento kód vypište naměřenou vzdálenost a poté počkejte 1 sekundu:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Sestavte, nahrajte a spusťte tento kód. Naměřené vzdálenosti uvidíte v sériovém monitoru. Umístěte předměty poblíž snímače a zobrazí se naměřená vzdálenost:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Laserový dálkoměr je na zadní straně snímače, proto při měření vzdálenosti použijte správnou stranu.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/cs/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Tento kód najdete ve složce [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Program snímače blízkosti se úspěšně podařilo vytvořit!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->