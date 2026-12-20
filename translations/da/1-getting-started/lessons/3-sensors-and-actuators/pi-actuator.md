# Byg en natlampe – Raspberry Pi

I denne del af lektionen tilføjer du en LED til din Raspberry Pi og bruger den til at lave en natlampe.

## Hardware

Natlampen har nu brug for en aktuator.

Aktuatoren er en **LED**, en [lysdiode](https://wikipedia.org/wiki/Light-emitting_diode) der udsender lys, når der løber strøm igennem den. Dette er en digital aktuator med 2 tilstande: tændt og slukket. Hvis du sender værdien 1, tændes LED'en, og hvis du sender 0, slukkes den. LED'en er en ekstern Grove-aktuator og skal tilsluttes Grove Base-hatten på Raspberry Pi.

Natlampens logik i pseudokode er:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Tilslut LED'en

Grove-LED'en leveres som et modul med et udvalg af LED'er, så du kan vælge farve.

#### Opgave – tilslut LED'en

Tilslut LED'en.

![En Grove-LED](../../../../../translated_images/da/grove-led.6c853be93f473cf2.webp)

1. Vælg din yndlings-LED, og sæt benene ind i de to huller på LED-modulet.

    LED'er er lysdioder, og dioder er elektroniske komponenter, der kun kan lede strøm i én retning. Det betyder, at LED'en skal tilsluttes den rigtige vej, ellers virker den ikke.

    Det ene ben på LED'en er den positive pin, og det andet er den negative pin. LED'en er ikke helt rund og er en smule fladere på den ene side. Den lidt fladere side er den negative pin. Når du tilslutter LED'en til modulet, skal du sørge for, at benet på den afrundede side tilsluttes stikket mærket **+** på ydersiden af modulet, og at den fladere side tilsluttes stikket tættere på midten af modulet.

1. LED-modulet har en drejeknap, som du kan bruge til at styre lysstyrken. Skru helt op til at begynde med ved at dreje den mod uret så langt, den kan komme, med en lille stjerneskruetrækker.

1. Sæt den ene ende af et Grove-kabel i stikket på LED-modulet. Det kan kun sættes i på én måde.

1. Mens Raspberry Pi er slukket, tilslutter du den anden ende af Grove-kablet til det digitale stik mærket **D5** på Grove Base-hatten, der er monteret på Pi'en. Dette stik er det andet fra venstre på rækken af stik ved siden af GPIO-benene.

![Grove-LED'en tilsluttet stik D5](../../../../../translated_images/da/pi-led.97f1d474981dc35d.webp)

## Programmér natlampen

Nu kan natlampen programmeres ved hjælp af Grove-lyssensoren og Grove-LED'en.

### Opgave – programmér natlampen

Programmér natlampen.

1. Tænd for Pi'en, og vent på, at den starter op

1. Åbn natlampeprojektet i VS Code, som du oprettede i den forrige del af denne opgave. Det kan enten være direkte på Pi'en eller via Remote SSH-udvidelsen.

1. Tilføj følgende kode til `app.py` filen for at importere et påkrævet bibliotek. Dette skal tilføjes øverst under de øvrige `import` linjer.

    ```python
    from grove.grove_led import GroveLed
    ```

    Sætningen `from grove.grove_led import GroveLed` importerer `GroveLed` fra Grove Python-bibliotekerne. Dette bibliotek indeholder kode til at kommunikere med en Grove-LED.

1. Tilføj følgende kode efter `light_sensor` deklarationen for at oprette en forekomst af klassen, der styrer LED'en:

    ```python
    led = GroveLed(5)
    ```

    Linjen `led = GroveLed(5)` opretter en forekomst af `GroveLed` klassen, der tilsluttes pin **D5** – den digitale Grove-pin, som LED'en er tilsluttet.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Tilføj en kontrol inde i `while` løkken og før `time.sleep` for at kontrollere lysniveauerne og tænde eller slukke LED'en:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Denne kode kontrollerer værdien `light` . Hvis den er mindre end 300, kalder den metoden `on` i klassen `GroveLed` , som sender den digitale værdi 1 til LED'en og tænder den. Hvis lysværdien er større end eller lig med 300, kalder den metoden `off` , som sender den digitale værdi 0 til LED'en og slukker den.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Kør følgende fra Terminal i VS Code for at starte din Python-app:

    ```sh
    python3 app.py
    ```

    Lysværdierne vises i konsollen.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Dæk lyssensoren til, og afdæk den igen. Bemærk, hvordan LED'en tændes, når lysniveauet er 300 eller lavere, og slukkes, når lysniveauet er større end 300.

    > 💁 Hvis LED'en ikke tændes, skal du kontrollere, at den er tilsluttet den rigtige vej, og at drejeknappen står helt på tændt.

![LED'en, der er tilsluttet Pi'en, tændes og slukkes, efterhånden som lysniveauet ændres](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Du kan finde denne kode i mappen [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Det lykkedes at lave dit natlampeprogram!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->