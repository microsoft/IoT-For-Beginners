# Bygg en nattlampe – Wio Terminal

I denne delen av leksjonen legger du til en LED på Wio Terminal og bruker den til å lage en nattlampe.

## Maskinvare

Nattlampen trenger nå en aktuator.

Aktuatoren er en **LED**, en [lysdiode](https://wikipedia.org/wiki/Light-emitting_diode) som sender ut lys når det går strøm gjennom den. Dette er en digital aktuator med to tilstander: på og av. Hvis du sender verdien 1, slås LED-en på, og med 0 slås den av. Dette er en ekstern Grove-aktuator og må kobles til Wio Terminal.

Logikken for nattlampen i pseudokode er:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Koble til LED-en

Grove-LED-en leveres som en modul med et utvalg LED-er, slik at du kan velge farge.

#### Oppgave – koble til LED-en

Koble til LED-en.

![En Grove-LED](../../../../../translated_images/no/grove-led.6c853be93f473cf2.webp)

1. Velg LED-en du liker best, og sett beina inn i de to hullene på LED-modulen.

    LED-er er lysdioder, og dioder er elektroniske komponenter som bare kan lede strøm i én retning. Derfor må LED-en kobles til riktig vei, ellers fungerer den ikke.

    Det ene beinet på LED-en er den positive polen, det andre er den negative polen. LED-en er ikke helt rund og er litt flatere på den ene siden. Den litt flatere siden er den negative polen. Når du kobler LED-en til modulen, må du passe på at polen på den avrundede siden kobles til kontakten merket **+** + på utsiden av modulen, og at den flatere siden kobles til kontakten nærmere midten av modulen.

1. LED-modulen har en dreieknapp som lar deg justere lysstyrken. Skru den helt opp til å begynne med ved å vri den så langt mot klokken som mulig med en liten stjerneskrutrekker.

1. Sett den ene enden av en Grove-kabel inn i kontakten på LED-modulen. Den kan bare settes inn én vei.

1. Koble den andre enden av Grove-kabelen til Grove-kontakten på høyre side av Wio Terminal, sett fra skjermen, mens Wio Terminal er koblet fra datamaskinen eller en annen strømkilde. Dette er kontakten lengst fra strømknappen.

    > 💁 Den høyre Grove-kontakten kan brukes med analoge eller digitale sensorer og aktuatorer. Den venstre kontakten er bare for I<sup>2</sup>C og digitale sensorer og aktuatorer. I<sup>2</sup>C blir gjennomgått i en senere leksjon.

![Grove-LED-en koblet til kontakten på høyre side](../../../../../translated_images/no/wio-led.265a1897e72d7f21.webp)

## Programmer nattlampen

Nå kan nattlampen programmeres ved hjelp av den innebygde lyssensoren og Grove-LED-en.

### Oppgave – programmer nattlampen

Programmer nattlampen.

1. Åpne nattlampeprosjektet i VS Code som du opprettet i forrige del av denne oppgaven

1. Legg til følgende linje nederst i `setup` funksjonen:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Denne linjen konfigurerer pinnen som brukes til å kommunisere med LED-en via Grove-porten.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Legg til følgende kode rett før `delay` i loop-funksjonen:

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

    Denne koden kontrollerer `light` verdien. Hvis den er mindre enn 300, sender den en `HIGH` verdi til den `D0` digitale pinnen. Dette `HIGH` er verdien 1, som slår på LED-en. Hvis lysnivået er større enn eller lik 300, sendes verdien `LOW` 0 til pinnen, og LED-en slås av.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Koble Wio Terminal til datamaskinen igjen, og last opp den nye koden slik du gjorde tidligere.

1. Koble til Serial Monitor. Lysverdiene vises i terminalen.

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

1. Dekk til og avdekk lyssensoren. Legg merke til at LED-en lyser når lysnivået er 300 eller lavere, og slukkes når lysnivået er større enn 300.

![LED-en koblet til WIO slås på og av når lysnivået endres](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Du finner denne koden i mappen [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Nattlampeprogrammet fungerer som det skal!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->