# Een relais aansturen - Raspberry Pi

In dit deel van de les voeg je naast de bodemvochtigheidssensor een relais toe aan je Raspberry Pi en stuur je dit aan op basis van het bodemvochtigheidsniveau.

## Hardware

De Raspberry Pi heeft een relais nodig.

Het relais dat je gaat gebruiken is een [Grove-relais](https://www.seeedstudio.com/Grove-Relay.html), een normaal open relais (wat betekent dat het uitgangscircuit open is, ofwel niet is aangesloten, wanneer er geen signaal naar het relais wordt gestuurd) dat uitgangscircuits tot 250 V en 10 A aankan.

Dit is een digitale actuator en wordt dus aangesloten op een digitale pin van de Grove Base Hat.

### Het relais aansluiten

Het Grove-relais kan worden aangesloten op de Raspberry Pi.

#### Taak

Sluit het relais aan.

![Een Grove-relais](../../../../../translated_images/nl/grove-relay.d426958ca210fbd0.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op het relais. De kabel past er maar op één manier in.

1. Zorg dat de Raspberry Pi is uitgeschakeld en sluit het andere uiteinde van de Grove-kabel aan op de digitale aansluiting met het label **D5** op de Grove Base Hat die op de Pi is aangesloten. Deze aansluiting is de tweede vanaf links, op de rij aansluitingen naast de GPIO-pinnen. Laat de bodemvochtigheidssensor aangesloten op de **A0** aansluiting.

![Het Grove-relais aangesloten op de D5-aansluiting en de bodemvochtigheidssensor aangesloten op de A0-aansluiting](../../../../../translated_images/nl/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Steek de bodemvochtigheidssensor in de aarde, als je dat in de vorige les nog niet hebt gedaan.

## Het relais programmeren

Je kunt de Raspberry Pi nu programmeren om het aangesloten relais te gebruiken.

### Taak

Programmeer het apparaat.

1. Schakel de Pi in en wacht tot deze is opgestart

1. Open het `soil-moisture-sensor` project uit de vorige les in VS Code als het nog niet is geopend. Je gaat dit project uitbreiden.

1. Voeg de volgende code toe aan het `app.py` bestand, onder de bestaande imports:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Deze instructie importeert de `GroveRelay` uit de Grove Python-bibliotheken om met het Grove-relais te communiceren.

1. Voeg de volgende code toe onder de declaratie van de `ADC` klasse om een `GroveRelay` instantie te maken:

    ```python
    relay = GroveRelay(5)
    ```

    Hiermee maak je een relais aan met pin **D5**, de digitale pin waarop je het relais hebt aangesloten.

1. Voeg de volgende code toe aan de `while True:` lus om te testen of het relais werkt:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    De code schakelt het relais in, wacht 0,5 seconden en schakelt het vervolgens weer uit.

1. Voer de Python-app uit. Het relais wordt elke 10 seconden in- en uitgeschakeld, met een vertraging van een halve seconde tussen het in- en uitschakelen. Je hoort het relais aan- en vervolgens uitklikken. Een led op het Grove-bordje brandt wanneer het relais is ingeschakeld en gaat uit wanneer het relais is uitgeschakeld.

    ![Het relais schakelt in en uit](../../../../../images/relay-turn-on-off.gif)

## Het relais aansturen met bodemvochtigheid

Nu het relais werkt, kan het worden aangestuurd op basis van metingen van de bodemvochtigheid.

### Taak

Stuur het relais aan.

1. Verwijder de drie coderegels die je hebt toegevoegd om het relais te testen. Vervang ze door de volgende code:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Deze code controleert het bodemvochtigheidsniveau met de bodemvochtigheidssensor. Als de waarde hoger is dan 450, schakelt de code het relais in. Het relais wordt uitgeschakeld zodra de waarde onder 450 zakt.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Voer de Python-app uit. Je ziet het relais in- of uitschakelen, afhankelijk van het bodemvochtigheidsniveau. Test dit in droge aarde en voeg daarna water toe.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Je vindt deze code in de map [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Het programma waarin je bodemvochtigheidssensor een relais aanstuurt, is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->