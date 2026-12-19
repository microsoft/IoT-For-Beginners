# Registrer nærhet – Wio Terminal

I denne delen av leksjonen legger du til en nærhetssensor i Wio Terminal og leser avstanden fra den.

## Maskinvare

Wio Terminal trenger en nærhetssensor.

Sensoren du skal bruke, er en [Grove Time of Flight-avstandssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Denne sensoren bruker en laseravstandsmåler til å registrere avstand. Sensoren har en rekkevidde på 10 mm til 2000 mm (1 cm–2 m), og rapporterer verdier i dette området ganske nøyaktig. Avstander over 1000 mm rapporteres som 8109 mm.

Laseravstandsmåleren sitter på baksiden av sensoren, på motsatt side av Grove-kontakten.

Dette er en I<sup>2</sup>C-sensor.

### Koble til Time of Flight-sensoren

Grove Time of Flight-sensoren kan kobles til Wio Terminal.

#### Oppgave – koble til Time of Flight-sensoren

Koble til Time of Flight-sensoren.

![En Grove Time of Flight-sensor](../../../../../translated_images/no/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på Time of Flight-sensoren. Den kan bare settes inn én vei.

1. Koble den andre enden av Grove-kabelen til Grove-kontakten på venstre side av Wio Terminal, slik du ser den når du ser på skjermen. Wio Terminal må være koblet fra datamaskinen eller en annen strømkilde. Dette er kontakten nærmest av/på-knappen. Det er en kombinert digital- og I<sup>2</sup>C-kontakt.

![Grove Time of Flight-sensoren koblet til kontakten på venstre side](../../../../../translated_images/no/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Nå kan du koble Wio Terminal til datamaskinen.

## Programmer Time of Flight-sensoren

Nå kan Wio Terminal programmeres til å bruke den tilkoblede Time of Flight-sensoren.

### Oppgave – programmer Time of Flight-sensoren

1. Opprett et helt nytt Wio Terminal-prosjekt med PlatformIO. Kall prosjektet `distance-sensor`. Legg til kode i `setup` -funksjonen for å konfigurere seriellporten.

1. Legg til en bibliotekavhengighet for Seeed Grove Time of Flight-avstandssensorbiblioteket i prosjektets `platformio.ini` fil:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. I `main.cpp`, legg til følgende under de eksisterende include-direktivene for å deklarere en instans av `Seeed_vl53l0x` -klassen for å samhandle med Time of Flight-sensoren:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Legg til følgende nederst i `setup` -funksjonen for å initialisere sensoren:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. I `loop` -funksjonen leser du en verdi fra sensoren:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Denne koden initialiserer en datastruktur som dataene skal leses inn i, og sender den deretter til `PerformSingleRangingMeasurement` -metoden, der den fylles med avstandsmålingen.

1. Skriv deretter ut avstandsmålingen, og vent så i ett sekund:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Bygg, last opp og kjør denne koden. Du kan se avstandsmålingene i seriemonitoren. Plasser gjenstander nær sensoren, så ser du avstandsmålingen:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Avstandsmåleren sitter på baksiden av sensoren, så pass på at du bruker riktig side når du måler avstanden.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/no/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Du finner denne koden i mappen [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Programmet for nærhetssensoren fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->