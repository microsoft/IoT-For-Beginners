# Een nachtlampje bouwen - Wio Terminal

In dit deel van de les voeg je een led toe aan je Wio Terminal en gebruik je die om een nachtlampje te maken.

## Hardware

Het nachtlampje heeft nu een actuator nodig.

De actuator is een **led**, een [lichtgevende diode](https://wikipedia.org/wiki/Light-emitting_diode) die licht geeft wanneer er stroom doorheen loopt. Dit is een digitale actuator met 2 toestanden: aan en uit. Door de waarde 1 te verzenden, gaat de led aan; met 0 gaat hij uit. Dit is een externe Grove-actuator die op de Wio Terminal moet worden aangesloten.

De logica voor het nachtlampje in pseudocode is:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### De led aansluiten

De Grove-led wordt geleverd als een module met een selectie leds, zodat je de kleur kunt kiezen.

#### Opdracht - sluit de led aan

Sluit de led aan.

![Een Grove-led](../../../../../translated_images/nl/grove-led.6c853be93f473cf2.webp)

1. Kies je favoriete led en steek de pootjes in de twee gaatjes op de ledmodule.

    Leds zijn lichtgevende diodes, en diodes zijn elektronische apparaten waar stroom maar in één richting doorheen kan lopen. Dit betekent dat de led op de juiste manier moet worden aangesloten, anders werkt hij niet.

    Een van de pootjes van de led is de positieve aansluiting, het andere is de negatieve aansluiting. De led is niet helemaal rond en is aan één kant iets platter. De iets plattere kant is de negatieve aansluiting. Wanneer je de led op de module aansluit, zorg er dan voor dat de aansluiting aan de afgeronde kant wordt aangesloten op de aansluiting die is gemarkeerd met **+** aan de buitenkant van de module, en dat de plattere kant wordt aangesloten op de aansluiting die dichter bij het midden van de module zit.

1. De ledmodule heeft een draaiknop waarmee je de helderheid kunt regelen. Draai deze om te beginnen helemaal open door hem met een kleine kruiskopschroevendraaier zo ver mogelijk linksom te draaien.

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de ledmodule. De kabel past er maar op één manier in.

1. Zorg ervoor dat de Wio Terminal niet op je computer of een andere voeding is aangesloten en sluit het andere uiteinde van de Grove-kabel aan op de Grove-aansluiting aan de rechterkant van de Wio Terminal, wanneer je naar het scherm kijkt. Dit is de aansluiting die het verst van de aan-uitknop af zit.

    > 💁 De rechter Grove-aansluiting kan worden gebruikt met analoge of digitale sensoren en actuatoren. De linker aansluiting is alleen voor I<sup>2</sup>C en digitale sensoren en actuatoren. I<sup>2</sup>C wordt in een latere les behandeld.

![De Grove-led aangesloten op de rechter aansluiting](../../../../../translated_images/nl/wio-led.265a1897e72d7f21.webp)

## Het nachtlampje programmeren

Je kunt het nachtlampje nu programmeren met de ingebouwde lichtsensor en de Grove-led.

### Opdracht - programmeer het nachtlampje

Programmeer het nachtlampje.

1. Open in VS Code het nachtlampjesproject dat je in het vorige deel van deze opdracht hebt gemaakt

1. Voeg de volgende regel toe onderaan de `setup` functie:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Deze regel configureert de pin die wordt gebruikt om via de Grove-poort met de led te communiceren.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Voeg de volgende code direct vóór de `delay` in de loopfunctie toe:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Deze code controleert de `light` waarde. Als deze lager is dan 300, wordt een `HIGH` waarde naar de `D0` digitale pin gestuurd. Deze `HIGH` is een waarde van 1, waardoor de led aangaat. Als het lichtniveau groter dan of gelijk aan 300 is, wordt een `LOW` waarde van 0 naar de pin gestuurd, waardoor de led uitgaat.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Sluit de Wio Terminal opnieuw aan op je computer en upload de nieuwe code zoals je eerder hebt gedaan.

1. Open de seriële monitor. De lichtwaarden worden weergegeven in de terminal.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Bedek de lichtsensor en haal de bedekking er weer af. Merk op dat de led gaat branden als het lichtniveau 300 of lager is, en uitgaat als het lichtniveau hoger is dan 300.

![De led aangesloten op de Wio gaat aan en uit wanneer het lichtniveau verandert](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Je vindt deze code in de map [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Het is gelukt: je programma voor het nachtlampje werkt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->