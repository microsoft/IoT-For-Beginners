# Registrer nærhed – Wio Terminal

I denne del af lektionen tilføjer du en nærhedssensor til din Wio Terminal og aflæser afstanden fra den.

## Hardware

Wio Terminal skal bruge en nærhedssensor.

Den sensor, du skal bruge, er en [Grove Time of Flight-afstandssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Denne sensor bruger et laserafstandsmålingsmodul til at registrere afstand. Sensoren har en rækkevidde på 10 mm til 2000 mm (1 cm – 2 m), og rapporterer værdier i dette interval ret præcist. Afstande over 1000 mm rapporteres som 8109 mm.

Laserafstandsmåleren sidder på bagsiden af sensoren, på den modsatte side af Grove-stikket.

Dette er en I<sup>2</sup>C-sensor.

### Tilslut time-of-flight-sensoren

Grove-time-of-flight-sensoren kan tilsluttes Wio Terminal.

#### Opgave – tilslut time-of-flight-sensoren

Tilslut time-of-flight-sensoren.

![En Grove-time-of-flight-sensor](../../../../../translated_images/da/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på time-of-flight-sensoren. Det kan kun sættes i på én måde.

1. Når Wio Terminal er koblet fra computeren eller en anden strømkilde, skal du tilslutte den anden ende af Grove-kablet til Grove-stikket på venstre side af Wio Terminal, når du ser på skærmen. Det er stikket, der er tættest på tænd/sluk-knappen. Dette er et kombineret digitalt og I<sup>2</sup>C-stik.

![Grove-time-of-flight-sensoren tilsluttet det venstre stik](../../../../../translated_images/da/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Du kan nu tilslutte Wio Terminal til computeren.

## Programmer time-of-flight-sensoren

Wio Terminal kan nu programmeres til at bruge den tilsluttede time-of-flight-sensor.

### Opgave – programmer time-of-flight-sensoren

1. Opret et helt nyt Wio Terminal-projekt med PlatformIO. Kald projektet `distance-sensor`. Tilføj kode i `setup` -funktionen for at konfigurere den serielle port.

1. Tilføj en biblioteksafhængighed for Seeed Grove-biblioteket til afstandssensoren i projektets `platformio.ini` fil:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. I `main.cpp`, skal du tilføje følgende under de eksisterende include-direktiver for at erklære en instans af `Seeed_vl53l0x` -klassen, der skal bruges til at kommunikere med time-of-flight-sensoren:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Tilføj følgende nederst i `setup` -funktionen for at initialisere sensoren:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. I `loop` -funktionen skal du aflæse en værdi fra sensoren:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Denne kode initialiserer en datastruktur til at læse data ind i og sender den derefter til `PerformSingleRangingMeasurement` -metoden, hvor den udfyldes med afstandsmålingen.

1. Skriv derefter afstandsmålingen ud, og vent så i 1 sekund:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Byg, upload og kør denne kode. Du kan se afstandsmålingerne i den serielle monitor. Placer genstande tæt på sensoren, så kan du se afstandsmålingen:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Afstandsmåleren sidder på bagsiden af sensoren, så sørg for at bruge den rigtige side, når du måler afstanden.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/da/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Du kan finde denne kode i mappen [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Programmet til din nærhedssensor virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->