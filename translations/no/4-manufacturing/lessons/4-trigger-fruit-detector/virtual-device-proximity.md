# Oppdag nærhet – Virtual IoT Hardware

I denne delen av leksjonen legger du til en nærhetssensor på den virtuelle IoT-enheten din og leser avstanden fra den.

## Maskinvare

Den virtuelle IoT-enheten bruker en simulert avstandssensor.

På en fysisk IoT-enhet ville du brukt en sensor med en laseravstandsmodul for å måle avstand.

### Legg til avstandssensoren i CounterFit

For å bruke en virtuell avstandssensor må du legge til en i CounterFit-appen

#### Oppgave – legg til avstandssensoren i CounterFit

Legg til avstandssensoren i CounterFit-appen.

1. Åpne `fruit-quality-detector` -koden i VS Code, og sørg for at det virtuelle miljøet er aktivert.

1. Installer en ekstra Pip-pakke for å installere en CounterFit-shim som kan snakke med avstandssensorer ved å simulere [Pip-pakken rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), en Python-pakke som samhandler med [en VL53L0X-avstandssensor som bruker time-of-flight](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Sørg for at du installerer denne fra en terminal der det virtuelle miljøet er aktivert.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Sørg for at CounterFit-nettappen kjører

1. Opprett en avstandssensor:

    1. I *Opprett sensor* -boksen i *Sensorer* -panelet åpner du rullegardinmenyen for *Sensortype* -boksen og velger *Avstand*.

    1. La *Enheter* stå som `Millimeter`

    1. Denne sensoren er en I<sup>2</sup>C-sensor, så angi adressen til `0x29`. Hvis du brukte en fysisk VL53L0X-sensor, ville denne adressen vært fastkodet.

    1. Velg **Legg til** -knappen for å opprette avstandssensoren

    ![Innstillingene for avstandssensoren](../../../../../translated_images/no/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Avstandssensoren opprettes og vises i sensorlisten.

    ![Den opprettede avstandssensoren](../../../../../translated_images/no/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programmer avstandssensoren

Den virtuelle IoT-enheten kan nå programmeres til å bruke den simulerte avstandssensoren.

### Oppgave – programmer time-of-flight-sensoren

1. Opprett en ny fil i `fruit-quality-detector` -prosjektet med navnet `distance-sensor.py`.

    > 💁 En enkel måte å simulere flere IoT-enheter på er å bruke en egen Python-fil for hver enhet og deretter kjøre dem samtidig.

1. Start en tilkobling til CounterFit med følgende kode:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Legg til følgende kode under dette:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Dette importerer sensorbibliotekets shim for VL53L0X-time-of-flight-sensoren.

1. Legg til følgende kode under dette for å få tilgang til sensoren:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Denne koden deklarerer en avstandssensor og starter den deretter.

1. Til slutt legger du til en uendelig løkke for å lese avstander:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Denne koden venter til en verdi er klar til å leses fra sensoren, og skriver den deretter ut i konsollen.

1. Kjør denne koden.

    > 💁 Ikke glem at denne filen heter `distance-sensor.py`! Sørg for å kjøre dette med Python, ikke `app.py`.

1. Du vil se avstandsmålinger vises i konsollen. Endre verdien i CounterFit for å se at denne verdien endres, eller bruk tilfeldige verdier.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Du finner denne koden i mappen [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) folder.

😀 Programmet for nærhetssensoren fungerte som det skulle!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->