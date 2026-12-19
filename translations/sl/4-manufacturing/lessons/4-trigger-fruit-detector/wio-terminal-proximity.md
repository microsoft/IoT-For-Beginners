# Zaznavanje bližine – Wio Terminal

V tem delu lekcije boste napravi Wio Terminal dodali senzor bližine in z njega odčitali razdaljo.

## Strojna oprema

Naprava Wio Terminal potrebuje senzor bližine.

Uporabili boste [senzor razdalje Grove z merjenjem časa preleta](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Ta senzor za zaznavanje razdalje uporablja laserski modul. Njegov doseg je od 10 mm do 2000 mm (1 cm–2 m), vrednosti v tem območju pa sporoča precej natančno; pri razdaljah nad 1000 mm sporoči 8109 mm.

Laserski daljinomer je na zadnji strani senzorja, nasproti priključka Grove.

To je senzor I<sup>2</sup>C.

### Povežite senzor časa preleta

Senzor časa preleta Grove lahko povežete z napravo Wio Terminal.

#### Opravilo – povežite senzor časa preleta

Povežite senzor časa preleta.

![Senzor časa preleta Grove](../../../../../translated_images/sl/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. En konec kabla Grove vstavite v vtičnico senzorja časa preleta. Priključek gre vanjo samo v eni usmeritvi.

1. Ko naprava Wio Terminal ni povezana z računalnikom ali drugim virom napajanja, priključite drugi konec kabla Grove v levo vtičnico Grove na napravi Wio Terminal, gledano proti zaslonu. To je vtičnica, ki je najbližje gumbu za vklop. Gre za kombinirano digitalno in I<sup>2</sup>C-vtičnico.

![Senzor časa preleta Grove, priključen v levo vtičnico](../../../../../translated_images/sl/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Zdaj lahko napravo Wio Terminal povežete z računalnikom.

## Programiranje senzorja časa preleta

Napravo Wio Terminal lahko zdaj sprogramirate za uporabo priključenega senzorja časa preleta.

### Opravilo – programirajte senzor časa preleta

1. Ustvarite povsem nov projekt Wio Terminal z uporabo PlatformIO. Projekt poimenujte `distance-sensor`. V `setup` funkcijo

1. Dodajte odvisnost knjižnice za knjižnico senzorja razdalje Grove z merjenjem časa preleta podjetja Seeed v projektno `platformio.ini` datoteko:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. V `main.cpp`, dodajte naslednje za obstoječimi direktivami include, da deklarirate instanco `Seeed_vl53l0x` razreda za komunikacijo s senzorjem časa preleta:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Na konec funkcije `setup` dodajte naslednje za inicializacijo senzorja:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. V `loop` funkciji preberite vrednost s senzorja:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Ta koda inicializira podatkovno strukturo za sprejem podatkov, nato pa jo posreduje metodi `PerformSingleRangingMeasurement` v kateri bo napolnjena z meritvijo razdalje.

1. Pod tem izpišite izmerjeno razdaljo, nato pa počakajte 1 sekundo:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Sestavite, naložite in zaženite to kodo. Meritve razdalje boste lahko spremljali v serijskem monitorju. Postavite predmete blizu senzorja in prikazala se bo izmerjena razdalja:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Daljinomer je na zadnji strani senzorja, zato pri merjenju razdalje uporabite pravo stran.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sl/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 To kodo najdete v mapi [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Program senzorja bližine je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->