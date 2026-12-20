# Bygg en nattlampa – Raspberry Pi

I den här delen av lektionen lägger du till en ljussensor till din Raspberry Pi.

## Maskinvara

Sensorn i den här lektionen är en **ljussensor** som använder en [fotodiod](https://wikipedia.org/wiki/Photodiode) för att omvandla ljus till en elektrisk signal. Det här är en analog sensor som skickar ett heltalsvärde från 0 till 1 000 för att ange den relativa ljusmängden. Värdet motsvarar inte någon standardiserad måttenhet som [lux](https://wikipedia.org/wiki/Lux).

Ljussensorn är en extern Grove-sensor och måste anslutas till Grove Base-hatten på Raspberry Pi.

### Anslut ljussensorn

Grove-ljussensorn som används för att mäta ljusnivåerna måste anslutas till Raspberry Pi.

#### Uppgift – anslut ljussensorn

Anslut ljussensorn

![En Grove-ljussensor](../../../../../translated_images/sv/grove-light-sensor.b8127b7c434e632d.webp)

1. Sätt i ena änden av en Grove-kabel i uttaget på ljussensormodulen. Den går bara att sätta i åt ett håll.

1. Anslut den andra änden av Grove-kabeln till det analoga uttaget märkt **A0** på Grove Base-hatten som är ansluten till Pi:n, medan Raspberry Pi:n är avstängd. Uttaget är det näst längst till höger i raden med uttag bredvid GPIO-stiften.

![Grove-ljussensorn ansluten till uttag A0](../../../../../translated_images/sv/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programmera ljussensorn

Nu kan enheten programmeras med hjälp av Grove-ljussensorn.

### Uppgift – programmera ljussensorn

Programmera enheten.

1. Starta Pi:n och vänta tills den har startat

1. Öppna nattlampsprojektet i VS Code som du skapade i den föregående delen av den här uppgiften. Projektet kan köras direkt på Pi:n eller anslutas via tillägget Remote SSH.

1. Öppna `app.py` filen och ta bort all kod från den

1. Lägg till följande kod i `app.py` filen för att importera några bibliotek som behövs:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Satsen `import time` importerar `time` modulen som ska användas senare i den här uppgiften.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Lägg till följande kod efter koden ovan för att skapa en instans av klassen som styr ljussensorn:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Raden `light_sensor = GroveLightSensor(0)` skapar en instans av klassen `GroveLightSensor` som ansluter till stift **A0** – den analoga Grove-pinnen som ljussensorn är ansluten till.

1. Lägg till en oändlig loop efter koden ovan för att läsa av ljussensorns värde och skriva ut det i konsolen:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Det här läser av den aktuella ljusnivån på en skala från 0 till 1 023 med hjälp av egenskapen `light` i klassen `GroveLightSensor` . Den här egenskapen läser av det analoga värdet från stiftet. Värdet skrivs sedan ut i konsolen.

1. Lägg till en kort paus på en sekund i slutet av `loop` eftersom ljusnivåerna inte behöver kontrolleras kontinuerligt. En paus minskar enhetens strömförbrukning.

    ```python
    time.sleep(1)
    ```

1. Kör följande kommando i terminalen i VS Code för att starta Python-appen:

    ```sh
    python3 app.py
    ```

    Ljussensorvärden skrivs ut i konsolen. Täck över och frilägg ljussensorn så ändras värdena:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Du hittar den här koden i mappen [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Du har lyckats lägga till en sensor i nattlampsprogrammet!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->