# Mät markfuktighet – virtuell IoT-maskinvara

I den här delen av lektionen lägger du till en kapacitiv markfuktighetssensor till din virtuella IoT-enhet och läser av värden från den.

## Virtuell maskinvara

Den virtuella IoT-enheten använder en simulerad kapacitiv Grove-markfuktighetssensor. Det gör att den här laborationen är densamma som om du använde en Raspberry Pi med en fysisk kapacitiv Grove-markfuktighetssensor.

I en fysisk IoT-enhet skulle markfuktighetssensorn vara en kapacitiv sensor som mäter markfuktigheten genom att känna av jordens kapacitans, en egenskap som förändras när markfuktigheten ändras. När markfuktigheten ökar minskar spänningen.

Det här är en analog sensor och använder därför en simulerad 10-bitars ADC för att rapportera ett värde från 1 till 1 023.

### Lägg till markfuktighetssensorn i CounterFit

Om du vill använda en virtuell markfuktighetssensor måste du lägga till den i CounterFit-appen

#### Uppgift – Lägg till markfuktighetssensorn i CounterFit

Lägg till markfuktighetssensorn i CounterFit-appen.

1. Skapa en ny Python-app på datorn i en mapp som heter `soil-moisture-sensor` med en enda fil som heter `app.py` och en virtuell Python-miljö, och lägg till CounterFit-paketen från pip.

    > ⚠️ Du kan läsa [instruktionerna för att skapa och konfigurera ett CounterFit Python-projekt i lektion 1 om det behövs](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Se till att CounterFits webbapp körs

1. Skapa en markfuktighetssensor:

    1. I rutan *Skapa sensor* i panelen *Sensorer* öppnar du rutan *Sensortyp* och väljer *Markfuktighet*.

    1. Låt *Enheter* vara inställt på *NoUnits*

    1. Se till att *Stift* är inställt på *0*

    1. Välj knappen **Lägg till** för att skapa *markfuktighetssensorn* på stift 0

    ![Markfuktighetssensorns inställningar](../../../../../translated_images/sv/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Markfuktighetssensorn skapas och visas i sensorlistan.

    ![Den skapade markfuktighetssensorn](../../../../../translated_images/sv/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programmera appen för markfuktighetssensorn

Appen för markfuktighetssensorn kan nu programmeras med CounterFit-sensorerna.

### Uppgift – Programmera appen för markfuktighetssensorn

Programmera appen för markfuktighetssensorn.

1. Se till att `soil-moisture-sensor` appen är öppen i VS Code

1. Öppna `app.py` filen

1. Lägg till följande kod högst upp i `app.py` för att ansluta appen till CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lägg till följande kod i `app.py` filen för att importera några nödvändiga bibliotek:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Satsen `import time` importerar `time` modulen som ska användas senare i den här uppgiften.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Lägg till följande kod nedanför för att skapa en instans av klassen `ADC` :

    ```python
    adc = ADC()
    ```

1. Lägg till en oändlig loop som läser från den här ADC:n på stift 0 och skriver resultatet till konsolen. Loopen kan sedan pausa i 10 sekunder mellan avläsningarna.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Ändra värdet på markfuktighetssensorn som appen ska läsa av i CounterFit-appen. Du kan göra det på två sätt:

    * Ange ett tal i rutan *Värde* för markfuktighetssensorn och välj sedan knappen **Ange** . Talet du anger blir värdet som sensorn returnerar.

    * Markera kryssrutan *Slumpmässig* och ange ett *minimi-* och ett *maximivärde* och välj sedan knappen **Ange** . Varje gång sensorn läser av ett värde hämtas ett slumpmässigt tal mellan *minimi-* och *maximivärdet.*.

1. Kör Python-appen. Du ser markfuktighetsmätningarna skrivas ut i konsolen. Ändra inställningen för *Värde* eller *Slumpmässig* för att se hur värdet ändras.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Du hittar den här koden i mappen [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Programmet för markfuktighetssensorn fungerade!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->