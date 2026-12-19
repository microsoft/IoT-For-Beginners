# Bygg et nattlys – Raspberry Pi

I denne delen av leksjonen skal du legge til en lyssensor på Raspberry Pi-en din.

## Maskinvare

Sensoren i denne leksjonen er en **lyssensor** som bruker en [fotodiode](https://wikipedia.org/wiki/Photodiode) til å konvertere lys til et elektrisk signal. Dette er en analog sensor som sender en heltallsverdi fra 0 til 1 000 for å angi en relativ lysmengde, som ikke tilsvarer noen standard måleenhet, for eksempel [lux](https://wikipedia.org/wiki/Lux).

Lyssensoren er en ekstern Grove-sensor og må kobles til Grove Base Hat på Raspberry Pi-en.

### Koble til lyssensoren

Grove-lyssensoren som brukes til å registrere lysnivået, må kobles til Raspberry Pi-en.

#### Oppgave – koble til lyssensoren

Koble til lyssensoren

![En Grove-lyssensor](../../../../../translated_images/no/grove-light-sensor.b8127b7c434e632d.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på lyssensormodulen. Den kan bare settes inn én vei.

1. Når Raspberry Pi-en er slått av, kobler du den andre enden av Grove-kabelen til den analoge kontakten merket **A0** på Grove Base Hat-en som er koblet til Pi-en. Denne kontakten er den nest fra høyre, på raden med kontakter ved siden av GPIO-pinnene.

![Grove-lyssensoren koblet til kontakten A0](../../../../../translated_images/no/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programmer lyssensoren

Enheten kan nå programmeres til å bruke Grove-lyssensoren.

### Oppgave – programmer lyssensoren

Programmer enheten.

1. Slå på Pi-en og vent til den starter

1. Åpne nattlysprosjektet i VS Code som du opprettet i forrige del av denne oppgaven. Du kan enten kjøre det direkte på Pi-en eller koble til ved hjelp av utvidelsen Remote SSH.

1. Åpne `app.py` filen og fjern all kode fra den

1. Legg til følgende kode i `app.py` filen for å importere noen nødvendige biblioteker:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Setningen `import time` importerer `time` modulen som skal brukes senere i denne oppgaven.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Legg til følgende kode etter koden ovenfor for å opprette en forekomst av klassen som styrer lyssensoren:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Linjen `light_sensor = GroveLightSensor(0)` oppretter en forekomst av `GroveLightSensor` klassen koblet til pinne **A0** – den analoge Grove-pinnen som lyssensoren er koblet til.

1. Legg til en uendelig løkke etter koden ovenfor for å lese av verdien fra lyssensoren og skrive den ut i konsollen:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Dette leser det gjeldende lysnivået på en skala fra 0 til 1 023 ved hjelp av egenskapen `light` i `GroveLightSensor` klassen. Denne egenskapen leser den analoge verdien fra pinnen. Verdien skrives deretter ut i konsollen.

1. Legg til en kort pause på ett sekund på slutten av `loop` siden lysnivået ikke trenger å kontrolleres kontinuerlig. En pause reduserer enhetens strømforbruk.

    ```python
    time.sleep(1)
    ```

1. Kjør følgende kommando fra terminalen i VS Code for å kjøre Python-appen:

    ```sh
    python3 app.py
    ```

    Lysverdiene vises i konsollen. Dekk til og avdekk lyssensoren, så vil verdiene endres:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Du finner denne koden i mappen [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Det var vellykket å legge til en sensor i nattlysprogrammet ditt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->