# Bodemvochtigheid meten - Wio Terminal

In dit deel van de les voeg je een capacitieve bodemvochtigheidssensor toe aan je Wio Terminal en lees je de waarden ervan uit.

## Hardware

Voor de Wio Terminal heb je een capacitieve bodemvochtigheidssensor nodig.

De sensor die je gaat gebruiken is een [Capacitieve bodemvochtigheidssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), die de bodemvochtigheid meet door de capaciteit van de grond te detecteren. Dit is een eigenschap die verandert wanneer de bodemvochtigheid verandert. Naarmate de bodemvochtigheid toeneemt, neemt de spanning af.

Dit is een analoge sensor. Je sluit hem dus aan op analoge pinnen van de Wio Terminal, waar een ingebouwde ADC een waarde van 0-1.023 genereert.

### De bodemvochtigheidssensor aansluiten

De Grove-bodemvochtigheidssensor kan worden aangesloten op de configureerbare analoge/digitale poort van de Wio Terminal.

#### Taak - de bodemvochtigheidssensor aansluiten

Sluit de bodemvochtigheidssensor aan.

![Een Grove-bodemvochtigheidssensor](../../../../../translated_images/nl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de bodemvochtigheidssensor. De stekker past er maar op één manier in.

1. Koppel de Wio Terminal los van je computer of een andere voedingsbron en sluit het andere uiteinde van de Grove-kabel aan op de Grove-aansluiting aan de rechterkant van de Wio Terminal, wanneer je naar het scherm kijkt. Dit is de aansluiting die het verst van de aan-uitknop verwijderd is.

![De Grove-bodemvochtigheidssensor aangesloten op de rechteraansluiting](../../../../../translated_images/nl/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Steek de bodemvochtigheidssensor in de grond. De sensor heeft een 'maximale insteeklijn': een witte streep over de sensor. Steek de sensor in de grond tot aan deze lijn, maar niet verder.

![De Grove-bodemvochtigheidssensor in de grond](../../../../../translated_images/nl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Je kunt de Wio Terminal nu op je computer aansluiten.

## De bodemvochtigheidssensor programmeren

Je kunt de Wio Terminal nu programmeren om de aangesloten bodemvochtigheidssensor te gebruiken.

### Taak - de bodemvochtigheidssensor programmeren

Programmeer het apparaat.

1. Maak met PlatformIO een nieuw Wio Terminal-project. Noem dit project `soil-moisture-sensor`. Voeg code toe aan de `setup` functie om de seriële poort te configureren.

    > ⚠️ Raadpleeg indien nodig [de instructies voor het maken van een PlatformIO-project in project 1, les 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Er is geen bibliotheek voor deze sensor. In plaats daarvan kun je de ingebouwde Arduino- [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) functie gebruiken. Configureer eerst de analoge pin als invoer, zodat je er waarden van kunt uitlezen. Voeg daarvoor het volgende toe aan de `setup` functie.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Hiermee stel je de `A0` pin in, de gecombineerde analoge/digitale pin, als invoerpin waarvan de spanning kan worden uitgelezen.

1. Voeg het volgende toe aan de `loop` functie om de spanning van deze pin uit te lezen:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Voeg onder deze code de volgende code toe om de waarde naar de seriële poort af te drukken:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Voeg tot slot een vertraging van 10 seconden toe:

    ```cpp
    delay(10000);
    ```

1. Bouw de code en upload deze naar de Wio Terminal.

    > ⚠️ Raadpleeg indien nodig [de instructies voor het maken van een PlatformIO-project in project 1, les 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Na het uploaden kun je de bodemvochtigheid volgen met de seriële monitor. Voeg wat water toe aan de grond of haal de sensor uit de grond en kijk hoe de waarde verandert.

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

    In de bovenstaande voorbeelduitvoer zie je dat de spanning daalt wanneer er water wordt toegevoegd.

> 💁 Je vindt deze code in de map [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Het programma voor je bodemvochtigheidssensor werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->