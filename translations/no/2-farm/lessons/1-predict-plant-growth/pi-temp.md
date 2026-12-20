# Mål temperatur – Raspberry Pi

I denne delen av leksjonen legger du til en temperatursensor på Raspberry Pi-en din.

## Maskinvare

Sensoren du skal bruke, er en [DHT11-fuktighets- og temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), som kombinerer to sensorer i én pakke. Denne typen er ganske populær, og det finnes en rekke kommersielt tilgjengelige sensorer som kombinerer temperatur, fuktighet og noen ganger atmosfærisk trykk. Temperaturfølerkomponenten er en negativ temperaturkoeffisient (NTC) termistor, en termistor der motstanden synker når temperaturen øker.

Dette er en digital sensor, så den har en innebygd ADC som lager et digitalt signal med temperatur- og fuktighetsdata som mikrokontrolleren kan lese.

### Koble til temperatursensoren

Grove-temperatursensoren kan kobles til Raspberry Pi.

#### Oppgave

Koble til temperatursensoren

![En Grove-temperatursensor](../../../../../translated_images/no/grove-dht11.07f8eafceee17004.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på fuktighets- og temperatursensoren. Den kan bare settes inn én vei.

1. Mens Raspberry Pi er slått av, kobler du den andre enden av Grove-kabelen til den digitale kontakten merket **D5** på Grove Base HAT-en som er koblet til Pi-en. Denne kontakten er den nest fra venstre, på raden med kontakter ved siden av GPIO-pinnene.

![Grove-temperatursensoren koblet til kontakt A0](../../../../../translated_images/no/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programmer temperatursensoren

Nå kan enheten programmeres til å bruke den tilkoblede temperatursensoren.

### Oppgave

Programmer enheten.

1. Slå på Pi-en og vent til den starter opp

1. Start VS Code, enten direkte på Pi-en eller ved å koble til via utvidelsen Remote SSH.

    > ⚠️ Du kan se på [instruksjonene for å konfigurere og starte VS Code i leksjon 1 hvis du trenger det](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Opprett en ny mappe fra terminalen i `pi` brukerens hjemmekatalog, og kall den `temperature-sensor`. Opprett en fil i denne mappen som heter `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Åpne denne mappen i VS Code

1. For å bruke temperatur- og fuktighetssensoren må du installere en ekstra Pip-pakke. Kjør følgende kommando fra terminalen i VS Code for å installere denne Pip-pakken på Pi-en:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Legg til følgende kode i `app.py` filen for å importere de nødvendige bibliotekene:

    ```python
    import time
    from seeed_dht import DHT
    ```

    setningen `from seeed_dht import DHT` importerer `DHT` sensor-klassen for å kommunisere med en Grove-temperatursensor fra `seeed_dht` modulen.

1. Legg til følgende kode etter koden ovenfor for å opprette en instans av klassen som styrer temperatursensoren:

    ```python
    sensor = DHT("11", 5)
    ```

    Dette oppretter en instans av `DHT` klassen som styrer **D**igital **F**uktighets- og **T**emperatursensoren. Den første parameteren angir hvilken sensor koden bruker, nemlig *DHT11* sensoren – biblioteket du bruker, støtter også andre varianter av denne sensoren. Den andre parameteren angir at sensoren er koblet til den digitale porten `D5` på Grove Base HAT-en.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Legg til en uendelig løkke etter koden ovenfor for å lese av temperatursensoren og skrive verdien ut til konsollen:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Kallet til `sensor.read()` returnerer en tuppel med fuktighet og temperatur. Du trenger bare temperaturverdien, så fuktigheten ignoreres. Deretter skrives temperaturverdien ut til konsollen.

1. Legg til en kort pause på ti sekunder på slutten av `loop` siden temperaturnivået ikke trenger å kontrolleres kontinuerlig. En pause reduserer enhetens strømforbruk.

    ```python
    time.sleep(10)
    ```

1. Kjør følgende fra terminalen i VS Code for å starte Python-appen:

    ```sh
    python3 app.py
    ```

    Du skal se temperaturverdier bli skrevet ut i konsollen. Bruk noe til å varme opp sensoren, for eksempel ved å trykke tommelen mot den eller bruke en vifte, for å se at verdiene endrer seg:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Du finner denne koden i mappen [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Programmet for temperatursensoren fungerer!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->