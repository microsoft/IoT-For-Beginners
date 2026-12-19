# Bygg en nattlampe – Raspberry Pi

I denne delen av leksjonen skal du legge til en LED på Raspberry Pi-en din og bruke den til å lage en nattlampe.

## Maskinvare

Nattlampen trenger nå en aktuator.

Aktuatoren er en **LED**, en [lysdiode](https://wikipedia.org/wiki/Light-emitting_diode) som avgir lys når det går strøm gjennom den. Dette er en digital aktuator med to tilstander: på og av. Hvis du sender verdien 1, slås LED-en på, og 0 slår den av. LED-en er en ekstern Grove-aktuator og må kobles til Grove Base-hatten på Raspberry Pi-en.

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

    LED-er er lysdioder, og dioder er elektroniske komponenter som bare kan lede strøm én vei. Det betyr at LED-en må kobles riktig vei, ellers fungerer den ikke.

    Det ene beinet på LED-en er den positive pinnen, og det andre er den negative pinnen. LED-en er ikke helt rund, men er litt flatere på den ene siden. Den litt flatere siden er den negative pinnen. Når du kobler LED-en til modulen, må du passe på at pinnen på den avrundede siden kobles til kontakten som er merket **+** på utsiden av modulen, og at den flatere siden kobles til kontakten nærmere midten av modulen.

1. LED-modulen har en dreieknapp som lar deg kontrollere lysstyrken. Skru den helt opp til å begynne med ved å dreie den mot klokken så langt den går, med en liten stjerneskrutrekker.

1. Sett den ene enden av en Grove-kabel inn i kontakten på LED-modulen. Den kan bare settes inn én vei.

1. Mens Raspberry Pi er slått av, kobler du den andre enden av Grove-kabelen til den digitale kontakten merket **D5** på Grove Base-hatten som er festet til Pi-en. Denne kontakten er den nest fra venstre, på raden med kontakter ved siden av GPIO-pinnene.

![Grove-LED-en koblet til kontakt D5](../../../../../translated_images/no/pi-led.97f1d474981dc35d.webp)

## Programmer nattlampen

Nattlampen kan nå programmeres ved hjelp av Grove-lyssensoren og Grove-LED-en.

### Oppgave – programmer nattlampen

Programmer nattlampen.

1. Slå på Pi-en, og vent til den har startet opp

1. Åpne nattlampeprosjektet i VS Code som du opprettet i forrige del av denne oppgaven. Du kan enten kjøre VS Code direkte på Pi-en eller koble til ved hjelp av utvidelsen Remote SSH.

1. Legg til følgende kode i `app.py` filen for å importere et nødvendig bibliotek. Dette bør legges til øverst, under de andre `import` linjene.

    ```python
    from grove.grove_led import GroveLed
    ```

    Setningen `from grove.grove_led import GroveLed` importerer `GroveLed` fra Grove Python-bibliotekene. Dette biblioteket inneholder kode for å samhandle med en Grove-LED.

1. Legg til følgende kode etter `light_sensor` deklarasjonen for å opprette en instans av klassen som styrer LED-en:

    ```python
    led = GroveLed(5)
    ```

    Linjen `led = GroveLed(5)` oppretter en instans av `GroveLed` klassen som kobler til pinne **D5** – den digitale Grove-pinnen som LED-en er koblet til.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Legg til en kontroll inne i `while` løkken, og før `time.sleep` for å kontrollere lysnivåene og slå LED-en av eller på:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Denne koden kontrollerer `light` verdien. Hvis den er mindre enn 300, kaller den `on` metoden til `GroveLed` klassen, som sender den digitale verdien 1 til LED-en og slår den på. Hvis lysverdien er større enn eller lik 300, kaller den `off` metoden, som sender den digitale verdien 0 til LED-en og slår den av.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Kjør følgende fra VS Code-terminalen for å kjøre Python-appen:

    ```sh
    python3 app.py
    ```

    Lysverdier vises i konsollen.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Dekk til og avdekk lyssensoren. Legg merke til hvordan LED-en lyser når lysnivået er 300 eller lavere, og slås av når lysnivået er høyere enn 300.

    > 💁 Hvis LED-en ikke slås på, må du kontrollere at den er koblet riktig vei, og at dreieknappen er stilt helt på.

![LED-en som er koblet til Pi-en, slås av og på etter hvert som lysnivået endres](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Du finner denne koden i [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) mappen.

😀 Nattlampeprogrammet ditt fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->