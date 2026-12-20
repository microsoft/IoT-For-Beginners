# Mät temperaturen – virtuell IoT-maskinvara

I den här delen av lektionen lägger du till en temperatursensor till din virtuella IoT-enhet.

## Virtuell maskinvara

Den virtuella IoT-enheten använder en simulerad digital Grove-fuktighets- och temperatursensor. Det gör att den här laborationen är densamma som om du använde en Raspberry Pi med en fysisk Grove DHT11-sensor.

Sensorn kombinerar en **temperatursensor** med en **fuktighetssensor**, men i den här laborationen är du bara intresserad av temperaturkomponenten. I en fysisk IoT-enhet skulle temperatursensorn vara en [termistor](https://wikipedia.org/wiki/Thermistor) som mäter temperaturen genom att känna av hur motståndet ändras när temperaturen förändras. Temperatursensorer är vanligtvis digitala sensorer som internt omvandlar det uppmätta motståndet till en temperatur i grader Celsius (eller Kelvin eller Fahrenheit).

### Lägg till sensorerna i CounterFit

För att använda en virtuell fuktighets- och temperatursensor behöver du lägga till de två sensorerna i CounterFit-appen

#### Uppgift – lägg till sensorerna i CounterFit

Lägg till fuktighets- och temperatursensorerna i CounterFit-appen.

1. Skapa en ny Python-app på datorn i en mapp som heter `temperature-sensor` med en enda fil som heter `app.py` och en virtuell Python-miljö, och lägg till CounterFit-paketen från pip.

    > ⚠️ Du kan vid behov läsa [instruktionerna för att skapa och konfigurera ett CounterFit Python-projekt i lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installera ytterligare ett Pip-paket för att installera en CounterFit-shim för DHT11-sensorn. Se till att du installerar det från en terminal där den virtuella miljön är aktiverad.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Kontrollera att CounterFit-webbappen körs

1. Skapa en fuktighetssensor:

    1. I rutan *Skapa sensor* i fönstret *Sensorer* öppnar du listrutan *Sensortyp* och väljer *Luftfuktighet*.

    1. Låt *Enheter* vara inställt på *Procent*

    1. Kontrollera att *Stift* är inställt på *5*

    1. Välj knappen **Lägg till** för att skapa fuktighetssensorn på stift 5

    ![Inställningarna för fuktighetssensorn](../../../../../translated_images/sv/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Fuktighetssensorn skapas och visas i sensorlistan.

    ![Den skapade fuktighetssensorn](../../../../../translated_images/sv/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Skapa en temperatursensor:

    1. I rutan *Skapa sensor* i fönstret *Sensorer* öppnar du listrutan *Sensortyp* och väljer *Temperatur*.

    1. Låt *Enheter* vara inställt på *Celsius*

    1. Kontrollera att *Stift* är inställt på *6*

    1. Välj knappen **Lägg till** för att skapa temperatursensorn på stift 6

    ![Inställningarna för temperatursensorn](../../../../../translated_images/sv/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Temperatursensorn skapas och visas i sensorlistan.

    ![Den skapade temperatursensorn](../../../../../translated_images/sv/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programmera temperatursensorappen

Nu kan du programmera temperatursensorappen med CounterFit-sensorerna.

### Uppgift – programmera temperatursensorappen

Programmera temperatursensorappen.

1. Kontrollera att `temperature-sensor` appen är öppen i VS Code

1. Öppna filen `app.py` fil

1. Lägg till följande kod högst upp i `app.py` för att ansluta appen till CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lägg till följande kod i `app.py` filen för att importera de bibliotek som behövs:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Instruktionen `from seeed_dht import DHT` importerar `DHT` sensorklassen för att interagera med en virtuell Grove-temperatursensor med hjälp av en shim från `counterfit_shims_seeed_python_dht` modulen.

1. Lägg till följande kod efter koden ovan för att skapa en instans av klassen som hanterar den virtuella fuktighets- och temperatursensorn:

    ```python
    sensor = DHT("11", 5)
    ```

    Det här deklarerar en instans av klassen `DHT` som hanterar den virtuella **D**igital **L**uftfuktighets- och **T**emperatursensor. Den första parametern anger för koden att sensorn som används är en virtuell *DHT11* sensor. Den andra parametern anger för koden att sensorn är ansluten till port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Lägg till en oändlig loop efter koden ovan för att läsa av temperatursensorns värde och skriva ut det i konsolen:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Anropet till `sensor.read()` returnerar en tupel med luftfuktighet och temperatur. Du behöver bara temperaturvärdet, så luftfuktigheten ignoreras. Temperaturvärdet skrivs sedan ut i konsolen.

1. Lägg till en kort paus på tio sekunder i slutet av `loop` eftersom temperaturnivåerna inte behöver kontrolleras hela tiden. En paus minskar enhetens strömförbrukning.

    ```python
    time.sleep(10)
    ```

1. Kör följande från VS Code-terminalen med en aktiverad virtuell miljö för att starta Python-appen:

    ```sh
    python app.py
    ```

1. Ändra värdet på temperatursensorn i CounterFit-appen som appen ska läsa av. Du kan göra det på ett av två sätt:

    * Ange ett tal i rutan *Värde* för temperatursensorn och välj sedan knappen **Ange** . Talet du anger blir värdet som sensorn returnerar.

    * Markera kryssrutan *Slumpmässigt* och ange ett *minimi-* och *maximivärde* och välj sedan knappen **Ange** . Varje gång sensorn läser av ett värde returnerar den ett slumpmässigt tal mellan *minimi-* och *maximivärdet*.

    Du bör se värdena du ställt in visas i konsolen. Ändra *värdet* eller inställningarna för *Slumpmässigt* för att se värdet ändras.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Du hittar den här koden i mappen [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Programmet för temperatursensorn fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->