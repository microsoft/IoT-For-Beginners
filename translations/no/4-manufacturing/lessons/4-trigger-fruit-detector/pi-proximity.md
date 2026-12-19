# Oppdag nærhet – Raspberry Pi

I denne delen av leksjonen legger du til en nærhetssensor på Raspberry Pi-en din og leser avstanden fra den.

## Maskinvare

Raspberry Pi trenger en nærhetssensor.

Sensoren du skal bruke, er en [Grove Time of Flight-avstandssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Denne sensoren bruker en lasermodul til å måle avstand. Sensoren har en rekkevidde på 10 mm til 2000 mm (1 cm–2 m), og rapporterer verdier innenfor dette området ganske nøyaktig. Avstander over 1000 mm rapporteres som 8109 mm.

Laseravstandsmåleren sitter på baksiden av sensoren, på motsatt side av Grove-kontakten.

Dette er en I<sup>2</sup>C-sensor.

### Koble til time-of-flight-sensoren

Grove time-of-flight-sensoren kan kobles til Raspberry Pi.

#### Oppgave – koble til time-of-flight-sensoren

Koble til time-of-flight-sensoren.

![En Grove time-of-flight-sensor](../../../../../translated_images/no/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på time-of-flight-sensoren. Den passer bare én vei.

1. Koble den andre enden av Grove-kabelen til en av I<sup>2</sup>C-kontaktene merket **I<sup>2</sup>C** på Grove Base HAT-en som er festet til Pi-en. Disse kontaktene sitter på den nederste raden, i motsatt ende av GPIO-pinnene og ved siden av sporet for kamerakabelen.

![Grove time-of-flight-sensoren koblet til I²C-kontakten](../../../../../translated_images/no/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programmer time-of-flight-sensoren

Nå kan Raspberry Pi programmeres til å bruke den tilkoblede time-of-flight-sensoren.

### Oppgave – programmer time-of-flight-sensoren

Programmer enheten.

1. Slå på Pi-en og vent til den starter opp.

1. Åpne `fruit-quality-detector` koden i VS Code, enten direkte på Pi-en eller ved å koble til via Remote SSH-utvidelsen.

1. Installer Pip-pakken rpi-vl53l0x, en Python-pakke som kommuniserer med en VL53L0X-time-of-flight-avstandssensor. Installer den med denne pip-kommandoen

    ```sh
    pip install rpi-vl53l0x
    ```

1. Opprett en ny fil i dette prosjektet med navnet `distance-sensor.py`.

    > 💁 En enkel måte å simulere flere IoT-enheter på er å bruke en egen Python-fil for hver enhet og deretter kjøre dem samtidig.

1. Legg til følgende kode i denne filen:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Dette importerer Grove I<sup>2</sup>C-bussbiblioteket og et sensorbibliotek for maskinvaren til kjernesensoren som er innebygd i Grove time-of-flight-sensoren.

1. Legg til følgende kode nedenfor for å få tilgang til sensoren:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Denne koden deklarerer en avstandssensor som bruker Grove I<sup>2</sup>C-bussen, og starter deretter sensoren.

1. Til slutt legger du til en uendelig løkke for å lese avstander:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Denne koden venter på at en verdi skal være klar til å leses fra sensoren, og skriver den deretter ut til konsollen.

1. Kjør denne koden.

    > 💁 Ikke glem at denne filen heter `distance-sensor.py`! Pass på at du kjører dette med Python, ikke `app.py`.

1. Du vil se avstandsmålinger i konsollen. Plasser gjenstander nær sensoren, så ser du avstandsmålingen:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Avstandsmåleren sitter på baksiden av sensoren, så pass på at du bruker riktig side når du måler avstanden.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/no/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Du finner denne koden i mappen [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Programmet for nærhetssensoren fungerer som det skal!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->