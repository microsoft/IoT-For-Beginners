# Tilføj en sensor - Wio Terminal

I denne del af lektionen skal du bruge lyssensoren på din Wio Terminal.

## Hardware

Sensoren i denne lektion er en **lyssensor** der bruger en [fotodiode](https://wikipedia.org/wiki/Photodiode) til at omdanne lys til et elektrisk signal. Dette er en analog sensor, der sender en heltalsværdi fra 0 til 1.023, som angiver den relative lysmængde, og som ikke svarer til nogen standardmåleenhed som f.eks. [lux](https://wikipedia.org/wiki/Lux).

Lyssensoren er indbygget i Wio Terminal og kan ses gennem det gennemsigtige plastvindue på bagsiden.

![Lyssensoren på bagsiden af Wio Terminal](../../../../../translated_images/da/wio-light-sensor.b1f529f3c95f5165.webp)

## Programmér lyssensoren

Enheden kan nu programmeres til at bruge den indbyggede lyssensor.

### Opgave

Programmér enheden.

1. Åbn nightlight-projektet i VS Code, som du oprettede i den foregående del af denne opgave

1. Tilføj følgende linje nederst i `setup` -funktionen:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Denne linje konfigurerer de ben, der bruges til at kommunikere med sensorens hardware.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Slet indholdet af `loop` -funktionen.

1. Tilføj følgende kode til den nu tomme `loop` -funktion.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Denne kode læser en analog værdi fra `WIO_LIGHT` benet. Den læser en værdi fra 0 til 1.023 fra den indbyggede lyssensor. Værdien sendes derefter til den serielle port, så du kan læse den i Serial Monitor, mens denne kode kører. `Serial.print` skriver teksten uden et linjeskift til sidst, så hver linje begynder med `Light value:` og slutter med den faktiske lysværdi.

1. Tilføj en lille forsinkelse på ét sekund (1.000 ms) til sidst i `loop` da lysniveauet ikke behøver at blive kontrolleret konstant. En forsinkelse reducerer enhedens strømforbrug.

    ```cpp
    delay(1000);
    ```

1. Tilslut Wio Terminal til computeren igen, og upload den nye kode som før.

1. Tilslut Serial Monitor. Lysværdier vises i terminalen. Dæk lyssensoren på bagsiden af Wio Terminal til, og afdæk den igen, så ændres værdierne.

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

> Du kan finde denne kode i [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) -mappen.

😀 Det lykkedes at tilføje en sensor til dit natlampeprogram!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->