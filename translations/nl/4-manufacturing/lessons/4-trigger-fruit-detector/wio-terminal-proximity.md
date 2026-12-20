# Nabijheid detecteren - Wio Terminal

In dit deel van de les voeg je een nabijheidssensor toe aan je Wio Terminal en lees je de afstand ervan uit.

## Hardware

De Wio Terminal heeft een nabijheidssensor nodig.

De sensor die je gaat gebruiken, is een [Grove Time of Flight-afstandssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Deze sensor gebruikt een lasermodule om afstanden te meten. Het bereik van de sensor is 10 mm tot 2000 mm (1 cm - 2 m), en binnen dat bereik geeft hij vrij nauwkeurige waarden. Voor afstanden boven 1000 mm geeft hij 8109 mm aan.

De laserafstandsmeter bevindt zich aan de achterkant van de sensor, tegenover de kant met de Grove-aansluiting.

Dit is een I<sup>2</sup>C-sensor.

### De time-of-flight-sensor aansluiten

De Grove time-of-flight-sensor kan op de Wio Terminal worden aangesloten.

#### Taak - de time-of-flight-sensor aansluiten

Sluit de time-of-flight-sensor aan.

![Een Grove time-of-flight-sensor](../../../../../translated_images/nl/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Steek één uiteinde van een Grove-kabel in de aansluiting op de time-of-flight-sensor. De kabel past er maar op één manier in.

1. Koppel de Wio Terminal los van je computer of een andere voedingsbron en sluit het andere uiteinde van de Grove-kabel aan op de linkeraansluiting aan de zijkant van de Wio Terminal, wanneer je naar het scherm kijkt. Dit is de aansluiting die het dichtst bij de aan/uitknop zit. Dit is een gecombineerde digitale en I<sup>2</sup>C-aansluiting.

![De Grove time-of-flight-sensor aangesloten op de linker aansluiting](../../../../../translated_images/nl/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Je kunt de Wio Terminal nu op je computer aansluiten.

## De time-of-flight-sensor programmeren

Je kunt de Wio Terminal nu programmeren om de aangesloten time-of-flight-sensor te gebruiken.

### Taak - de time-of-flight-sensor programmeren

1. Maak met PlatformIO een volledig nieuw Wio Terminal-project. Noem dit project `distance-sensor`. Voeg code toe aan de `setup` functie om de seriële poort te configureren.

1. Voeg een bibliotheekafhankelijkheid toe voor de Seeed Grove time-of-flight-afstandssensorbibliotheek aan het `platformio.ini` bestand van het project:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Voeg in `main.cpp`het volgende toe onder de bestaande include-instructies om een instantie van de `Seeed_vl53l0x` klasse te declareren waarmee je met de time-of-flight-sensor kunt werken:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Voeg het volgende toe aan het einde van de `setup` functie om de sensor te initialiseren:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Lees in de `loop` functie een waarde van de sensor uit:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Deze code initialiseert een gegevensstructuur om gegevens in te lezen en geeft die vervolgens door aan de `PerformSingleRangingMeasurement` methode, waarin de afstandsmeting wordt ingevuld.

1. Schrijf hieronder de afstandsmeting uit en wacht vervolgens 1 seconde:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Bouw deze code, upload hem en voer hem uit. Je kunt de afstandsmetingen bekijken met de seriële monitor. Plaats voorwerpen dicht bij de sensor om de afstandsmeting te zien:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    De laserafstandsmeter bevindt zich aan de achterkant van de sensor, dus zorg ervoor dat je de juiste kant gebruikt om de afstand te meten.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/nl/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Je vindt deze code in de map [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Je programma voor de nabijheidssensor werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->