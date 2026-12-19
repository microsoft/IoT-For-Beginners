# Byg en natlampe – Wio Terminal

I denne del af lektionen tilføjer du en LED til din Wio Terminal og bruger den til at lave en natlampe.

## Hardware

Natlampen har nu brug for en aktuator.

Aktuatoren er en **LED**, en [lysdiode](https://wikipedia.org/wiki/Light-emitting_diode) der udsender lys, når der løber strøm gennem den. Dette er en digital aktuator med 2 tilstande: tændt og slukket. Hvis du sender værdien 1, tændes LED'en, og hvis du sender 0, slukkes den. Dette er en ekstern Grove-aktuator, som skal tilsluttes Wio Terminal.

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

    LED'er er lysdioder, og dioder er elektroniske komponenter, som kun kan lede strøm i én retning. Det betyder, at LED'en skal tilsluttes med den rigtige retning, ellers virker den ikke.

    Det ene af LED'ens ben er den positive pin, og det andet er den negative pin. LED'en er ikke helt rund og er en smule fladere på den ene side. Den lidt fladere side er den negative pin. Når du tilslutter LED'en til modulet, skal du sørge for, at benet ved den afrundede side er tilsluttet stikket mærket **+** på ydersiden af modulet, og at den fladere side er tilsluttet stikket tættere på midten af modulet.

1. LED-modulet har en drejeknap, som du kan bruge til at styre lysstyrken. Skru helt op til at begynde med ved at dreje knappen mod uret så langt, som den kan komme, med en lille stjerneskruetrækker.

1. Sæt den ene ende af et Grove-kabel i stikket på LED-modulet. Det kan kun sættes i på én måde.

1. Mens Wio Terminal ikke er tilsluttet din computer eller en anden strømforsyning, skal du tilslutte den anden ende af Grove-kablet til Grove-stikket på højre side af Wio Terminal, når du ser på skærmen. Det er stikket længst væk fra tænd/sluk-knappen.

    > 💁 Det højre Grove-stik kan bruges med analoge eller digitale sensorer og aktuatorer. Det venstre stik er kun til I<sup>2</sup>C og digitale sensorer og aktuatorer. I<sup>2</sup>C gennemgås i en senere lektion.

![Grove-LED'en tilsluttet stikket på højre side](../../../../../translated_images/da/wio-led.265a1897e72d7f21.webp)

## Programmer natlampen

Nu kan natlampen programmeres ved hjælp af den indbyggede lyssensor og Grove-LED'en.

### Opgave – programmer natlampen

Programmer natlampen.

1. Åbn natlampeprojektet i VS Code, som du oprettede i den forrige del af denne opgave

1. Tilføj følgende linje nederst i `setup` funktionen:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Denne linje konfigurerer den pin, der bruges til at kommunikere med LED'en via Grove-porten.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Tilføj følgende kode umiddelbart før `delay` i loop-funktionen:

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

    Denne kode kontrollerer `light` værdien. Hvis den er mindre end 300, sendes en `HIGH` værdi til den `D0` digitale pin. Denne `HIGH` er værdien 1, som tænder LED'en. Hvis lysniveauet er større end eller lig med 300, sendes en `LOW` værdi på 0 til pinnen, så LED'en slukkes.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Tilslut Wio Terminal til computeren igen, og upload den nye kode som før.

1. Tilslut Serial Monitor. Lysværdierne vises i terminalen.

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

1. Dæk lyssensoren til, og fjern afdækningen. Bemærk, hvordan LED'en tændes, hvis lysniveauet er 300 eller lavere, og slukkes, når lysniveauet er større end 300.

![LED'en tilsluttet Wio Terminal tænder og slukker, når lysniveauet ændres](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Du kan finde denne kode i mappen [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Dit natlampeprogram virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->