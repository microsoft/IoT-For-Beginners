# Mål temperaturen – Raspberry Pi

I denne del af lektionen tilføjer du en temperatursensor til din Raspberry Pi.

## Hardware

Sensoren, du skal bruge, er en [DHT11-fugtigheds- og temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), der kombinerer 2 sensorer i én pakke. Den er ret udbredt, og der findes en række kommercielt tilgængelige sensorer, som kombinerer temperatur, fugtighed og nogle gange atmosfærisk tryk. Temperaturfølerens komponent er en negativ temperaturkoefficient (NTC) termistor, hvor modstanden falder, når temperaturen stiger.

Dette er en digital sensor, så den har en indbygget ADC, der skaber et digitalt signal med temperatur- og fugtighedsdata, som mikrocontrolleren kan aflæse.

### Tilslut temperatursensoren

Grove-temperatursensoren kan tilsluttes Raspberry Pi.

#### Opgave

Tilslut temperatursensoren

![En Grove-temperatursensor](../../../../../translated_images/da/grove-dht11.07f8eafceee17004.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på fugtigheds- og temperatursensoren. Det kan kun sættes i på én måde.

1. Slut Raspberry Pi til den anden ende af Grove-kablet, mens den er slukket, ved at sætte det i det digitale stik mærket **D5** på Grove Base-hatten, der er sat på Pi'en. Dette stik er det næstlængst til venstre på rækken af stik ved siden af GPIO-benene.

![Grove-temperatursensoren tilsluttet stikket A0](../../../../../translated_images/da/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programmér temperatursensoren

Enheden kan nu programmeres til at bruge den tilsluttede temperatursensor.

### Opgave

Programmér enheden.

1. Tænd for Pi'en, og vent på, at den starter

1. Start VS Code direkte på Pi'en, eller opret forbindelse via udvidelsen Remote SSH.

    > ⚠️ Du kan se [vejledningen til opsætning og start af VS Code i lektion 1, hvis det er nødvendigt](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Opret en ny mappe i terminalen i `pi` brugerens hjemmemappe med navnet `temperature-sensor`. Opret en fil i denne mappe med navnet `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Åbn denne mappe i VS Code

1. For at bruge fugtigheds- og temperatursensoren skal der installeres en ekstra Pip-pakke. Kør følgende kommando i terminalen i VS Code for at installere denne Pip-pakke på Pi'en:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Tilføj følgende kode til `app.py` filen for at importere de nødvendige biblioteker:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Denne `from seeed_dht import DHT` sætning importerer `DHT` sensor-klassen til at kommunikere med en Grove-temperatursensor fra `seeed_dht` modulet.

1. Tilføj følgende kode efter koden ovenfor for at oprette en instans af klassen, der styrer temperatursensoren:

    ```python
    sensor = DHT("11", 5)
    ```

    Dette erklærer en instans af `DHT` klassen, der styrer **D**igital **H**umidity og **T**emperature-sensoren. Den første parameter fortæller koden, at den anvendte sensor er *DHT11* sensoren – det bibliotek, du bruger, understøtter også andre varianter af denne sensor. Den anden parameter fortæller koden, at sensoren er tilsluttet den digitale port `D5` på Grove Base-hatten.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Tilføj en uendelig løkke efter koden ovenfor for at aflæse temperatursensorens værdi og udskrive den i konsollen:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Kaldet til `sensor.read()` returnerer en tuple med fugtighed og temperatur. Du skal kun bruge temperaturværdien, så fugtigheden ignoreres. Temperaturværdien udskrives derefter i konsollen.

1. Tilføj en kort pause på ti sekunder til sidst i `loop` da temperaturniveauerne ikke behøver at blive kontrolleret hele tiden. En pause reducerer enhedens strømforbrug.

    ```python
    time.sleep(10)
    ```

1. Kør følgende i VS Code-terminalen for at starte din Python-app:

    ```sh
    python3 app.py
    ```

    Du bør se temperaturværdier blive vist i konsollen. Brug noget til at varme sensoren op, f.eks. ved at trykke tommelfingeren mod den eller bruge en ventilator, så du kan se værdierne ændre sig:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Du kan finde denne kode i mappen [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Dit program til temperatursensoren fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->