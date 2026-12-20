# Legg til en sensor – Wio Terminal

I denne delen av leksjonen skal du bruke lyssensoren på Wio Terminal.

## Maskinvare

Sensoren i denne leksjonen er en **lyssensor** som bruker en [fotodiode](https://wikipedia.org/wiki/Photodiode) til å omdanne lys til et elektrisk signal. Dette er en analog sensor som sender en heltallsverdi fra 0 til 1 023 som angir den relative lysmengden, men som ikke samsvarer med noen standard måleenhet, for eksempel [lux](https://wikipedia.org/wiki/Lux).

Lyssensoren er innebygd i Wio Terminal og er synlig gjennom det gjennomsiktige plastvinduet på baksiden.

![Lyssensoren på baksiden av Wio Terminal](../../../../../translated_images/no/wio-light-sensor.b1f529f3c95f5165.webp)

## Programmer lyssensoren

Enheten kan nå programmeres til å bruke den innebygde lyssensoren.

### Oppgave

Programmer enheten.

1. Åpne nattlysprosjektet i VS Code som du opprettet i forrige del av denne oppgaven

1. Legg til følgende linje nederst i `setup` funksjonen:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Denne linjen konfigurerer pinnene som brukes til å kommunisere med sensorens maskinvare.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Slett innholdet i `loop` funksjonen.

1. Legg til følgende kode i den nå tomme `loop` funksjonen.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Denne koden leser en analog verdi fra `WIO_LIGHT` pinnen. Dette leser en verdi fra 0 til 1 023 fra den innebygde lyssensoren. Verdien sendes deretter til serieporten, slik at du kan lese den i Serial Monitor mens denne koden kjører. `Serial.print` skriver teksten uten linjeskift på slutten, slik at hver linje begynner med `Light value:` og slutter med den faktiske lysverdien.

1. Legg til en kort forsinkelse på ett sekund (1 000 ms) på slutten av `loop` siden lysnivået ikke trenger å kontrolleres kontinuerlig. En forsinkelse reduserer enhetens strømforbruk.

    ```cpp
    delay(1000);
    ```

1. Koble Wio Terminal til datamaskinen igjen, og last opp den nye koden slik du gjorde tidligere.

1. Koble til Serial Monitor. Lysverdiene vises i terminalen. Dekk til og avdekk lyssensoren på baksiden av Wio Terminal, så endres verdiene.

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

> 💁 Du finner denne koden i [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) mappen.

😀 Det var vellykket å legge til en sensor i nattlysprogrammet ditt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->