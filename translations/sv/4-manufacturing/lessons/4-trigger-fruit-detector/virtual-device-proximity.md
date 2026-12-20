# Detektera närhet – virtuell IoT-maskinvara

I den här delen av lektionen lägger du till en närhetssensor till din virtuella IoT-enhet och läser avståndet från den.

## Maskinvara

Den virtuella IoT-enheten använder en simulerad avståndssensor.

I en fysisk IoT-enhet skulle du använda en sensor med en lasermodul för avståndsmätning för att detektera avstånd.

### Lägg till avståndssensorn i CounterFit

Om du vill använda en virtuell avståndssensor måste du lägga till en i CounterFit-appen

#### Uppgift – lägg till avståndssensorn i CounterFit

Lägg till avståndssensorn i CounterFit-appen.

1. Öppna `fruit-quality-detector` koden i VS Code och se till att den virtuella miljön är aktiverad.

1. Installera ytterligare ett Pip-paket för att installera en CounterFit-shim som kan kommunicera med avståndssensorer genom att simulera [rpi-vl53l0x Pip-paketet](https://pypi.org/project/rpi-vl53l0x/), ett Python-paket som samverkar med [en VL53L0X-avståndssensor med time-of-flight-mätning](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Se till att du installerar detta från en terminal där den virtuella miljön är aktiverad.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Se till att CounterFit-webbappen körs

1. Skapa en avståndssensor:

    1. I rutan *Skapa sensor* i rutan *Sensorer* panelen öppnar du listrutan *Sensortyp* rutan och väljer *Avstånd*.

    1. Låt *Enheter* vara `Millimeter`

    1. Den här sensorn är en I<sup>2</sup>C-sensor, så ange adressen till `0x29`. Om du använde en fysisk VL53L0X-sensor skulle adressen vara hårdkodad till detta värde.

    1. Välj **Lägg till** knappen för att skapa avståndssensorn

    ![Avståndssensorns inställningar](../../../../../translated_images/sv/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Avståndssensorn skapas och visas i sensorlistan.

    ![Den skapade avståndssensorn](../../../../../translated_images/sv/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programmera avståndssensorn

Den virtuella IoT-enheten kan nu programmeras för att använda den simulerade avståndssensorn.

### Uppgift – programmera time-of-flight-sensorn

1. Skapa en ny fil i `fruit-quality-detector` projektet med namnet `distance-sensor.py`.

    > 💁 Ett enkelt sätt att simulera flera IoT-enheter är att ha var och en i en separat Python-fil och sedan köra dem samtidigt.

1. Starta en anslutning till CounterFit med följande kod:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lägg till följande kod nedanför detta:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Detta importerar sensorbibliotekets shim för VL53L0X-time-of-flight-sensorn.

1. Lägg till följande kod nedanför detta för att komma åt sensorn:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Den här koden deklarerar en avståndssensor och startar sedan sensorn.

1. Lägg slutligen till en oändlig loop för att läsa av avstånd:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Den här koden väntar tills ett värde är klart att läsas från sensorn och skriver sedan ut det i konsolen.

1. Kör den här koden.

    > 💁 Glöm inte att den här filen heter `distance-sensor.py`! Se till att köra detta med Python, inte `app.py`.

1. Du ser avståndsmätningar visas i konsolen. Ändra värdet i CounterFit för att se hur värdet ändras, eller använd slumpmässiga värden.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Du hittar den här koden i mappen [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Programmet för närhetssensorn fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->