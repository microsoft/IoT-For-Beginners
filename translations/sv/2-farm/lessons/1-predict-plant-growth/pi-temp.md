# Mät temperatur – Raspberry Pi

I den här delen av lektionen lägger du till en temperatursensor till din Raspberry Pi.

## Hårdvara

Sensorn du ska använda är en [DHT11-fukt- och temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), som kombinerar två sensorer i ett paket. Sådana är ganska vanliga, och det finns ett antal kommersiellt tillgängliga sensorer som kombinerar temperatur, luftfuktighet och ibland atmosfäriskt tryck. Temperaturgivarens komponent är en termistor med negativ temperaturkoefficient (NTC) termistor, det vill säga en termistor vars resistans minskar när temperaturen ökar.

Det här är en digital sensor och den har därför en inbyggd ADC som skapar en digital signal med temperatur- och luftfuktighetsdata som mikrokontrollern kan läsa.

### Anslut temperatursensorn

Grove-temperatursensorn kan anslutas till Raspberry Pi.

#### Uppgift

Anslut temperatursensorn

![En Grove-temperatursensor](../../../../../translated_images/sv/grove-dht11.07f8eafceee17004.webp)

1. Sätt i ena änden av en Grove-kabel i uttaget på fukt- och temperatursensorn. Den går bara att sätta i åt ett håll.

1. Anslut den andra änden av Grove-kabeln till det digitala uttaget märkt **D5** på Grove Base-hatten som är ansluten till Pi:n, med Raspberry Pi avstängd. Det här uttaget är det andra från vänster på raden med uttag bredvid GPIO-stiften.

![Grove-temperatursensorn ansluten till uttag A0](../../../../../translated_images/sv/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programmera temperatursensorn

Nu kan enheten programmeras för att använda den anslutna temperatursensorn.

### Uppgift

Programmera enheten.

1. Starta Pi:n och vänta tills den har startat

1. Starta VS Code direkt på Pi:n eller anslut via tillägget Remote SSH.

    > ⚠️ Du kan läsa [instruktionerna för att konfigurera och starta VS Code i lektion 1 vid behov](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Skapa en ny mapp från terminalen i `pi` användarens hemkatalog och kalla den `temperature-sensor`. Skapa en fil i den här mappen och kalla den `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Öppna den här mappen i VS Code

1. För att använda temperatur- och luftfuktighetssensorn måste du installera ytterligare ett Pip-paket. Kör följande kommando i terminalen i VS Code för att installera Pip-paketet på Pi:n:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Lägg till följande kod i `app.py` filen för att importera biblioteken som behövs:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Satsen `from seeed_dht import DHT` importerar `DHT` sensorklassen för att kommunicera med en Grove-temperatursensor från modulen `seeed_dht` .

1. Lägg till följande kod efter koden ovan för att skapa en instans av klassen som hanterar temperatursensorn:

    ```python
    sensor = DHT("11", 5)
    ```

    Det här deklarerar en instans av `DHT` klassen som hanterar **D**igital **F**ukt- och **T**emperatursensor. Den första parametern anger för koden att sensorn som används är en *DHT11* -sensor – biblioteket du använder har stöd för andra varianter av den här sensorn. Den andra parametern anger för koden att sensorn är ansluten till den digitala porten `D5` på Grove-baskortet.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Lägg till en oändlig loop efter koden ovan för att läsa av temperatursensorn och skriva ut värdet i konsolen:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Anropet till `sensor.read()` returnerar en tupel med luftfuktighet och temperatur. Du behöver bara temperaturvärdet, så luftfuktigheten ignoreras. Temperaturvärdet skrivs sedan ut i konsolen.

1. Lägg till en kort paus på tio sekunder i slutet av `loop` eftersom temperaturen inte behöver kontrolleras hela tiden. En paus minskar enhetens strömförbrukning.

    ```python
    time.sleep(10)
    ```

1. Kör följande kommando i terminalen i VS Code för att köra Python-appen:

    ```sh
    python3 app.py
    ```

    Temperaturvärden bör nu visas i konsolen. Värm sensorn med något, till exempel genom att trycka tummen mot den eller använda en fläkt, och se hur värdena ändras:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Du hittar den här koden i mappen [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Programmet för temperatursensorn fungerar!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->