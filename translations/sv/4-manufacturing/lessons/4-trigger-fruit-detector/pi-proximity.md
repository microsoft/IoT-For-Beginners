# Detektera närhet – Raspberry Pi

I den här delen av lektionen lägger du till en närhetssensor till Raspberry Pi och läser av avståndet från den.

## Maskinvara

Raspberry Pi behöver en närhetssensor.

Sensorn du ska använda är en [Grove Time of Flight-avståndssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Sensorn använder en laseravståndsmätarmodul för att mäta avstånd. Den har ett mätområde på 10 mm till 2 000 mm (1 cm–2 m), och rapporterar värden inom det intervallet ganska exakt, med avstånd över 1 000 mm rapporterade som 8109 mm.

Laseravståndsmätaren sitter på sensorns baksida, på motsatt sida från Grove-uttaget.

Det här är en I<sup>2</sup>C-sensor.

### Anslut time-of-flight-sensorn

Grove time-of-flight-sensorn kan anslutas till Raspberry Pi.

#### Uppgift – anslut time-of-flight-sensorn

Anslut time-of-flight-sensorn.

![En Grove time-of-flight-sensor](../../../../../translated_images/sv/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Sätt i ena änden av en Grove-kabel i uttaget på time-of-flight-sensorn. Den går bara att sätta i åt ett håll.

1. Med Raspberry Pi avstängd ansluter du den andra änden av Grove-kabeln till ett av I<sup>2</sup>C-uttagen märkta **I<sup>2</sup>C** på Grove Base-hat-kortet som är monterat på Pi:n. Dessa uttag sitter på den nedersta raden, i motsatt ände från GPI-stiften och bredvid platsen för kamerakabeln.

![Grove time-of-flight-sensorn ansluten till I²C-uttaget](../../../../../translated_images/sv/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programmera time-of-flight-sensorn

Raspberry Pi kan nu programmeras för att använda den anslutna time-of-flight-sensorn.

### Uppgift – programmera time-of-flight-sensorn

Programmera enheten.

1. Starta Pi:n och vänta tills den har startat.

1. Öppna filen `fruit-quality-detector` i VS Code, antingen direkt på Pi:n eller genom att ansluta via Remote SSH-tillägget.

1. Installera Pip-paketet rpi-vl53l0x, ett Python-paket som samverkar med en VL53L0X time-of-flight-avståndssensor. Installera det med det här pip-kommandot:

    ```sh
    pip install rpi-vl53l0x
    ```

1. Skapa en ny fil i det här projektet med namnet `distance-sensor.py`.

    > 💁 Ett enkelt sätt att simulera flera IoT-enheter är att göra det i olika Python-filer och sedan köra dem samtidigt.

1. Lägg till följande kod i den här filen:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Detta importerar Grove I<sup>2</sup>C-bussbiblioteket och ett sensorbibliotek för kärnhårdvaran i Grove time-of-flight-sensorn.

1. Lägg till följande kod nedanför för att komma åt sensorn:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Den här koden deklarerar en avståndssensor med Grove I<sup>2</sup>C-bussen och startar sedan sensorn.

1. Lägg slutligen till en oändlig loop för att läsa avstånd:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Den här koden väntar på att ett värde ska vara klart att läsas från sensorn och skriver sedan ut det i konsolen.

1. Kör den här koden.

    > 💁 Glöm inte att den här filen heter `distance-sensor.py`! Se till att köra den med Python, inte `app.py`.

1. Du kommer att se avståndsmätningar visas i konsolen. Placera föremål nära sensorn så visas avståndsmätningen:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Avståndsmätaren sitter på sensorns baksida, så se till att använda rätt sida när du mäter avstånd.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sv/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Du hittar den här koden i mappen [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) -mappen.

😀 Ditt program för närhetssensorn fungerade utmärkt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->