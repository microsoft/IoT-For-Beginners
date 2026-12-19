# Een relais aansturen - Virtuele IoT-hardware

In dit deel van de les voeg je naast de bodemvochtigheidssensor een relais toe aan je virtuele IoT-apparaat en stuur je het aan op basis van het bodemvochtigheidsniveau.

## Virtuele hardware

Het virtuele IoT-apparaat gebruikt een gesimuleerd Grove-relais. Zo blijft dit practicum hetzelfde als wanneer je een Raspberry Pi met een fysiek Grove-relais gebruikt.

Bij een fysiek IoT-apparaat zou het relais normaal geopend zijn (wat betekent dat het uitgangscircuit open is, of niet aangesloten, wanneer er geen signaal naar het relais wordt gestuurd). Een relais zoals dit kan uitgangscircuits tot 250 V en 10 A aansturen.

### Het relais toevoegen aan CounterFit

Als je een virtueel relais wilt gebruiken, moet je het toevoegen aan de CounterFit-app

#### Taak

Voeg het relais toe aan de CounterFit-app.

1. Open het `soil-moisture-sensor` project uit de vorige les in VS Code als het nog niet is geopend. Je gaat dit project uitbreiden.

1. Controleer of de CounterFit-webapp actief is

1. Maak een relais aan:

    1. In het *Actuator maken* vak in het deelvenster *Actuatoren* open je de keuzelijst *Actuatortype* en selecteer je *Relais*.

    1. Stel de *Pin* in op *5*

    1. Selecteer de knop **Toevoegen** om het relais op pin 5 aan te maken

    ![De instellingen van het relais](../../../../../translated_images/nl/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Het relais wordt aangemaakt en verschijnt in de lijst met actuatoren.

    ![Het aangemaakte relais](../../../../../translated_images/nl/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Het relais programmeren

De app voor de bodemvochtigheidssensor kan nu worden geprogrammeerd om het virtuele relais te gebruiken.

### Taak

Programmeer het virtuele apparaat.

1. Open het `soil-moisture-sensor` project uit de vorige les in VS Code als het nog niet is geopend. Je gaat dit project uitbreiden.

1. Voeg de volgende code toe aan het `app.py` bestand, onder de bestaande imports:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Deze instructie importeert de `GroveRelay` uit de Grove Python-shimbibliotheken om met het virtuele Grove-relais te communiceren.

1. Voeg de volgende code toe onder de declaratie van de `ADC` klasse om een instantie van de `GroveRelay` klasse aan te maken:

    ```python
    relay = GroveRelay(5)
    ```

    Hiermee wordt een relais aangemaakt met pin **5**, de pin waarop je het relais hebt aangesloten.

1. Voeg de volgende code toe aan de `while True:` lus om te testen of het relais werkt:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    De code schakelt het relais in, wacht 0,5 seconden en schakelt het relais vervolgens uit.

1. Voer de Python-app uit. Het relais wordt elke 10 seconden in- en uitgeschakeld, met een vertraging van een halve seconde tussen het in- en uitschakelen. In de CounterFit-app zie je het virtuele relais sluiten en openen terwijl het relais in- en uitgeschakeld wordt.

    ![Het virtuele relais wordt in- en uitgeschakeld](../../../../../images/virtual-relay-turn-on-off.gif)

## Het relais aansturen op basis van bodemvochtigheid

Nu het relais werkt, kan het worden aangestuurd op basis van de metingen van de bodemvochtigheid.

### Taak

Stuur het relais aan.

1. Verwijder de 3 regels code die je hebt toegevoegd om het relais te testen. Vervang ze door de volgende code:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Deze code controleert het bodemvochtigheidsniveau met de bodemvochtigheidssensor. Als het hoger is dan 450, schakelt de code het relais in. Als het onder 450 komt, schakelt de code het relais uit.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Voer de Python-app uit. Je ziet het relais in- of uitschakelen, afhankelijk van het bodemvochtigheidsniveau. Wijzig de *Waarde* of de instelling *Willekeurig* van de bodemvochtigheidssensor om te zien hoe de waarde verandert.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Je vindt deze code in de map [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Het is gelukt: je programma laat de virtuele bodemvochtigheidssensor een relais aansturen.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->