# Bygg en nattlampa – virtuell IoT-maskinvara

I den här delen av lektionen lägger du till en ljussensor till din virtuella IoT-enhet.

## Virtuell maskinvara

Nattlampan behöver en sensor, som skapas i CounterFit-appen.

Sensorn är en **ljussensor**. I en fysisk IoT-enhet skulle det vara en [fotodiod](https://wikipedia.org/wiki/Photodiode) som omvandlar ljus till en elektrisk signal. Ljussensorer är analoga sensorer som skickar ett heltalsvärde som anger den relativa mängden ljus, vilket inte motsvarar någon standardiserad måttenhet som [lux](https://wikipedia.org/wiki/Lux).

### Lägg till sensorerna i CounterFit

Om du vill använda en virtuell ljussensor måste du lägga till den i CounterFit-appen

#### Uppgift – lägg till sensorerna i CounterFit

Lägg till ljussensorn i CounterFit-appen.

1. Se till att CounterFit-webbappen körs från föregående del av den här uppgiften. Starta den om den inte gör det.

1. Skapa en ljussensor:

    1. I rutan *Skapa sensor* i fönstret *Sensorer* väljer du i listrutan *Sensortyp* och väljer *Ljus*.

    1. Låt *Enheter* vara inställt på *NoUnits*

    1. Kontrollera att *Stift* är inställt på *0*

    1. Välj knappen **Lägg till** för att skapa ljussensorn på stift 0

    ![Inställningarna för ljussensorn](../../../../../translated_images/sv/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Ljussensorn skapas och visas i sensorlistan.

    ![Den skapade ljussensorn](../../../../../translated_images/sv/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programmera ljussensorn

Enheten kan nu programmeras för att använda den inbyggda ljussensorn.

### Uppgift – programmera ljussensorn

Programmera enheten.

1. Öppna nattlampsprojektet i VS Code som du skapade i föregående del av den här uppgiften. Avsluta och återskapa terminalen för att säkerställa att den körs i den virtuella miljön, om det behövs.

1. Öppna `app.py` filen

1. Lägg till följande kod högst upp i `app.py` filen tillsammans med resten av `import` satserna för att importera några nödvändiga bibliotek:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Satsen `import time` importerar Python `time` modulen som kommer att användas senare i den här uppgiften.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Lägg till följande kod längst ned i filen för att skapa instanser av klasser som hanterar ljussensorn:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Raden `light_sensor = GroveLightSensor(0)` skapar en instans av `GroveLightSensor` klassen som ansluter till stift **0** – CounterFit Grove-stiftet som ljussensorn är ansluten till.

1. Lägg till en oändlig loop efter koden ovan för att läsa av ljussensorvärdet och skriva ut det i konsolen:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Detta läser av den aktuella ljusnivån med egenskapen `light` hos `GroveLightSensor` klassen. Den här egenskapen läser av det analoga värdet från stiftet. Värdet skrivs sedan ut i konsolen.

1. Lägg till en kort paus på en sekund i slutet av `while` loopen, eftersom ljusnivåerna inte behöver kontrolleras kontinuerligt. En paus minskar enhetens strömförbrukning.

    ```python
    time.sleep(1)
    ```

1. Kör följande från VS Code-terminalen för att köra Python-appen:

    ```sh
    python3 app.py
    ```

    Ljusvärden skrivs ut i konsolen. Till en början är värdet 0.

1. Ändra värdet för ljussensorn som läses av appen i CounterFit-appen. Du kan göra det på ett av två sätt:

    * Ange ett tal i rutan *Värde* för ljussensorn och välj sedan knappen **Ange** . Talet du anger blir värdet som sensorn returnerar.

    * Markera kryssrutan *Slumpmässig* och ange ett *Min* och *Max* värde och välj sedan knappen **Ange** . Varje gång sensorn läser av ett värde läser den av ett slumptal mellan *Min* och *Max*.

    Värdena du anger skrivs ut i konsolen. Ändra inställningarna för *Värde* eller *Slumpmässig* för att ändra värdet.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Du hittar den här koden i mappen [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Ditt nattlampsprogram fungerade!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->