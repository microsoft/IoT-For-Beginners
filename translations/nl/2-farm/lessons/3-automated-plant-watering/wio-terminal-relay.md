# Een relais aansturen - Wio Terminal

In dit deel van de les voeg je naast de bodemvochtsensor een relais toe aan je Wio Terminal en stuur je dit aan op basis van het vochtgehalte van de bodem.

## Hardware

De Wio Terminal heeft een relais nodig.

Het relais dat je gaat gebruiken is een [Grove-relais](https://www.seeedstudio.com/Grove-Relay.html), een normaal geopend relais (wat betekent dat het uitgangscircuit open of niet aangesloten is wanneer er geen signaal naar het relais wordt gestuurd) dat uitgangscircuits tot 250 V en 10 A aankan.

Dit is een digitale actuator en wordt daarom aangesloten op digitale pinnen van de Wio Terminal. De gecombineerde analoge/digitale poort is al in gebruik door de bodemvochtsensor, dus sluit je deze aan op de andere poort, een gecombineerde I<sub>2</sub>C- en digitale poort.

### Het relais aansluiten

Het Grove-relais kan worden aangesloten op de digitale poort van de Wio Terminal.

#### Taak

Sluit het relais aan.

![Een Grove-relais](../../../../../translated_images/nl/grove-relay.d426958ca210fbd0.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op het relais. De kabel past er maar op één manier in.

1. Koppel de Wio Terminal los van je computer of een andere voedingsbron en sluit het andere uiteinde van de Grove-kabel aan op de Grove-aansluiting aan de linkerkant van de Wio Terminal, gezien vanaf het scherm. Laat de bodemvochtsensor aangesloten op de rechteraansluiting.

![Het Grove-relais aangesloten op de linkeraansluiting en de bodemvochtsensor op de rechteraansluiting](../../../../../translated_images/nl/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Steek de bodemvochtsensor in de aarde als je dat nog niet in de vorige les hebt gedaan.

## Het relais programmeren

Je kunt de Wio Terminal nu programmeren om het aangesloten relais te gebruiken.

### Taak

Programmeer het apparaat.

1. Open het `soil-moisture-sensor` project van de vorige les in VS Code als het nog niet is geopend. Je gaat dit project uitbreiden.

2. Er is geen bibliotheek voor deze actuator: het is een digitale actuator die wordt aangestuurd met een hoog of laag signaal. Om hem in te schakelen, stuur je een hoog signaal naar pin (3,3 V), en om hem uit te schakelen stuur je een laag signaal (0 V). Je kunt hiervoor de ingebouwde Arduino- [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) functie gebruiken. Voeg om te beginnen het volgende toe onderaan de `setup` functie om de gecombineerde I<sub>2</sub>C//digitale poort in te stellen als uitvoerpin om een spanning naar het relais te sturen:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` is het poortnummer voor de gecombineerde I<sub>2</sub>C//digitale poort.

1. Om te testen of het relais werkt, voeg je het volgende toe aan de `loop` functie, onder de laatste `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    De code schrijft een hoog signaal naar de pin waarop het relais is aangesloten om het in te schakelen, wacht 500 ms (een halve seconde), en schrijft vervolgens een laag signaal om het relais uit te schakelen.

1. Bouw de code en upload deze naar de Wio Terminal.

1. Na het uploaden schakelt het relais elke 10 seconden in en uit, met een vertraging van een halve seconde tussen het in- en uitschakelen. Je hoort het relais klikken wanneer het in- en uitschakelt. Een led op het Grove-bordje brandt wanneer het relais is ingeschakeld en gaat uit wanneer het relais is uitgeschakeld.

    ![Het relais schakelt in en uit](../../../../../images/relay-turn-on-off.gif)

## Het relais aansturen op basis van bodemvocht

Nu het relais werkt, kan het worden aangestuurd op basis van de metingen van het bodemvocht.

### Taak

Stuur het relais aan.

1. Verwijder de drie regels code die je hebt toegevoegd om het relais te testen. Vervang ze door de volgende code:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Deze code controleert het vochtgehalte van de bodem aan de hand van de bodemvochtsensor. Als de waarde hoger is dan 450, schakelt de code het relais in. Als de waarde lager wordt dan 450, schakelt de code het relais uit.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Bouw de code en upload deze naar de Wio Terminal.

1. Houd het apparaat in de gaten via de seriële monitor. Je ziet het relais in- of uitschakelen afhankelijk van het vochtgehalte van de bodem. Probeer het in droge aarde en voeg daarna water toe.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Je vindt deze code in de map [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Het is gelukt: je programma laat de bodemvochtsensor een relais aansturen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->