# Bodemvocht meten - Raspberry Pi

In dit deel van de les voeg je een capacitieve bodemvochtsensor toe aan je Raspberry Pi en lees je de waarden ervan uit.

## Hardware

De Raspberry Pi heeft een capacitieve bodemvochtsensor nodig.

De sensor die je gaat gebruiken is een [capacitieve bodemvochtsensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), die het bodemvocht meet door de capaciteit van de bodem te detecteren. Deze eigenschap verandert wanneer het bodemvocht verandert. Naarmate het bodemvocht toeneemt, daalt de spanning.

Dit is een analoge sensor en gebruikt dus een analoge pin en de 10-bits ADC in de Grove Base Hat op de Pi om de spanning om te zetten in een digitaal signaal van 1-1.023. Dit wordt vervolgens via I<sup>2</sup>C via de GPIO-pinnen op de Pi verzonden.

### De bodemvochtsensor aansluiten

De Grove-bodemvochtsensor kan op de Raspberry Pi worden aangesloten.

#### Taak - de bodemvochtsensor aansluiten

Sluit de bodemvochtsensor aan.

![Een Grove-bodemvochtsensor](../../../../../translated_images/nl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de bodemvochtsensor. De kabel past er maar op één manier in.

1. Sluit, terwijl de Raspberry Pi is uitgeschakeld, het andere uiteinde van de Grove-kabel aan op de analoge aansluiting met de markering **A0** op de Grove Base Hat die op de Pi is bevestigd. Deze aansluiting is de op één na meest rechtse in de rij aansluitingen naast de GPIO-pinnen.

![De Grove-bodemvochtsensor aangesloten op de A0-aansluiting](../../../../../translated_images/nl/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Steek de bodemvochtsensor in de aarde. De sensor heeft een 'maximale insteeklijn': een witte lijn over de sensor. Steek de sensor erin tot aan, maar niet voorbij, deze lijn.

![De Grove-bodemvochtsensor in de aarde](../../../../../translated_images/nl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## De bodemvochtsensor programmeren

Je kunt de Raspberry Pi nu programmeren om de aangesloten bodemvochtsensor te gebruiken.

### Taak - de bodemvochtsensor programmeren

Programmeer het apparaat.

1. Zet de Pi aan en wacht tot deze is opgestart

1. Start VS Code rechtstreeks op de Pi of maak verbinding via de Remote SSH-extensie.

    > ⚠️ Raadpleeg zo nodig [de instructies voor het instellen en starten van VS Code in nightlight - les 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Maak vanuit de terminal een nieuwe map in de `pi` thuismap van de gebruiker met de naam `soil-moisture-sensor`. Maak in deze map een bestand met de naam `app.py`.

1. Open deze map in VS Code

1. Voeg de volgende code toe aan het `app.py` bestand om enkele vereiste bibliotheken te importeren:

    ```python
    import time
    from grove.adc import ADC
    ```

    De `import time` instructie importeert de `time` module die later in deze opdracht wordt gebruikt.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Voeg hieronder de volgende code toe om een instantie van de `ADC` klasse te maken:

    ```python
    adc = ADC()
    ```

1. Voeg een oneindige lus toe die gegevens uitleest van deze ADC op pin A0 en het resultaat naar de console schrijft. De lus kan vervolgens 10 seconden wachten tussen de metingen.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Voer de Python-app uit. Je ziet de metingen van het bodemvocht in de console verschijnen. Voeg water toe aan de aarde of haal de sensor uit de aarde en kijk hoe de waarde verandert.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    In de bovenstaande voorbeelduitvoer zie je dat de spanning daalt wanneer er water wordt toegevoegd.

> 💁 Je vindt deze code in de [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) map.

😀 Het programma voor je bodemvochtsensor werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->