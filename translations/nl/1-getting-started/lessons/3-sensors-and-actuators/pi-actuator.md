# Een nachtlampje bouwen - Raspberry Pi

In dit deel van de les voeg je een led toe aan je Raspberry Pi en gebruik je die om een nachtlampje te maken.

## Hardware

Het nachtlampje heeft nu een actuator nodig.

De actuator is een **led**, een [lichtgevende diode](https://wikipedia.org/wiki/Light-emitting_diode) die licht uitstraalt wanneer er stroom doorheen loopt. Dit is een digitale actuator met 2 toestanden: aan en uit. Door de waarde 1 te verzenden, gaat de led aan; met 0 gaat hij uit. De led is een externe Grove-actuator en moet worden aangesloten op de Grove Base Hat op de Raspberry Pi.

De logica van het nachtlampje in pseudocode is:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### De led aansluiten

De Grove-led wordt geleverd als een module met verschillende leds, zodat je de kleur kunt kiezen.

#### Opdracht - sluit de led aan

Sluit de led aan.

![Een Grove-led](../../../../../translated_images/nl/grove-led.6c853be93f473cf2.webp)

1. Kies je favoriete led en steek de pootjes in de twee gaten van de ledmodule.

    Leds zijn lichtgevende diodes, en diodes zijn elektronische apparaten waar stroom maar in één richting doorheen kan lopen. Dit betekent dat de led op de juiste manier moet worden aangesloten, anders werkt hij niet.

    Een van de pootjes van de led is de positieve pin, het andere is de negatieve pin. De led is niet helemaal rond en is aan één kant iets platter. De iets plattere kant is de negatieve pin. Wanneer je de led op de module aansluit, zorg er dan voor dat de pin aan de afgeronde kant is aangesloten op de aansluiting die is gemarkeerd met **+** aan de buitenkant van de module, en dat de plattere kant is aangesloten op de aansluiting dichter bij het midden van de module.

1. De ledmodule heeft een draaiknop waarmee je de helderheid kunt regelen. Draai deze om te beginnen helemaal omhoog door hem met een kleine kruiskopschroevendraaier zo ver mogelijk linksom te draaien.

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de ledmodule. De stekker past maar op één manier.

1. Sluit, terwijl de Raspberry Pi is uitgeschakeld, het andere uiteinde van de Grove-kabel aan op de digitale aansluiting met de markering **D5** op de Grove Base Hat die op de Pi is aangesloten. Deze aansluiting is de tweede van links, in de rij aansluitingen naast de GPIO-pinnen.

![De Grove-led aangesloten op aansluiting D5](../../../../../translated_images/nl/pi-led.97f1d474981dc35d.webp)

## Het nachtlampje programmeren

Je kunt het nachtlampje nu programmeren met de Grove-lichtsensor en de Grove-led.

### Opdracht - programmeer het nachtlampje

Programmeer het nachtlampje.

1. Zet de Pi aan en wacht tot deze is opgestart

1. Open in VS Code het nachtlampjesproject dat je in het vorige deel van deze opdracht hebt gemaakt. Je kunt dit rechtstreeks op de Pi uitvoeren of verbinding maken via de Remote SSH-extensie.

1. Voeg de volgende code toe aan het `app.py` bestand om een vereiste bibliotheek te importeren. Voeg deze bovenaan toe, onder de andere `import` regels.

    ```python
    from grove.grove_led import GroveLed
    ```

    De `from grove.grove_led import GroveLed` instructie importeert de `GroveLed` uit de Grove Python-bibliotheken. Deze bibliotheek bevat code voor interactie met een Grove-led.

1. Voeg de volgende code toe na de `light_sensor` declaratie om een instantie te maken van de klasse die de led beheert:

    ```python
    led = GroveLed(5)
    ```

    De regel `led = GroveLed(5)` maakt een instantie van de `GroveLed` klasse en verbindt deze met pin **D5** - de digitale Grove-pin waarop de led is aangesloten.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Voeg een controle toe in de `while` lus, vóór de `time.sleep` om de lichtniveaus te controleren en de led aan of uit te zetten:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Deze code controleert de `light` waarde. Als deze lager is dan 300, wordt de `on` methode van de `GroveLed` klasse aangeroepen. Deze stuurt de digitale waarde 1 naar de led, waardoor deze aangaat. Als de lichtwaarde groter dan of gelijk aan 300 is, wordt de `off` methode aangeroepen. Deze stuurt de digitale waarde 0 naar de led, waardoor deze uitgaat.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Voer vanuit de VS Code-terminal het volgende uit om je Python-app te starten:

    ```sh
    python3 app.py
    ```

    De lichtwaarden worden weergegeven in de console.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Bedek de lichtsensor en haal de bedekking er weer af. Merk op dat de led aangaat als het lichtniveau 300 of lager is, en uitgaat als het lichtniveau hoger is dan 300.

    > 💁 Als de led niet aangaat, controleer dan of deze op de juiste manier is aangesloten en of de draaiknop helemaal omhoog staat.

![De led, aangesloten op de Pi, gaat aan en uit wanneer het lichtniveau verandert](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Je vindt deze code in de map [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) folder.

😀 Het programmeren van je nachtlampje is gelukt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->