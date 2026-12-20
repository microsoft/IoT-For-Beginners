# Mäta markfuktighet – Raspberry Pi

I den här delen av lektionen lägger du till en kapacitiv markfuktighetssensor till din Raspberry Pi och läser av värden från den.

## Maskinvara

Raspberry Pi behöver en kapacitiv markfuktighetssensor.

Sensorn du ska använda är en [kapacitiv markfuktighetssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), som mäter markfuktigheten genom att känna av jordens kapacitans, en egenskap som förändras när markfuktigheten ändras. När markfuktigheten ökar minskar spänningen.

Det här är en analog sensor och använder därför en analog pinne samt den 10-bitars ADC:n i Grove Base Hat på Pi för att omvandla spänningen till en digital signal från 1 till 1 023. Signalen skickas sedan via I<sup>2</sup>C genom GPIO-pinnarna på Pi.

### Anslut markfuktighetssensorn

Grove-markfuktighetssensorn kan anslutas till Raspberry Pi.

#### Uppgift – anslut markfuktighetssensorn

Anslut markfuktighetssensorn.

![En Grove-markfuktighetssensor](../../../../../translated_images/sv/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Sätt i ena änden av en Grove-kabel i uttaget på markfuktighetssensorn. Den passar bara åt ett håll.

1. Anslut den andra änden av Grove-kabeln till det analoga uttaget märkt **A0** på Grove Base Hat som är ansluten till Pi, medan Raspberry Pi är avstängd. Uttaget är det näst längst till höger i raden med uttag bredvid GPIO-pinnarna.

![Grove-markfuktighetssensorn ansluten till uttaget A0](../../../../../translated_images/sv/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Stick ner markfuktighetssensorn i jorden. Den har en ”högsta positionslinje” – en vit linje tvärs över sensorn. Stick ner sensorn till linjen, men inte förbi den.

![Grove-markfuktighetssensorn i jorden](../../../../../translated_images/sv/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programmera markfuktighetssensorn

Nu kan Raspberry Pi programmeras för att använda den anslutna markfuktighetssensorn.

### Uppgift – programmera markfuktighetssensorn

Programmera enheten.

1. Starta Pi och vänta tills den har startat

1. Starta VS Code direkt på Pi eller anslut via tillägget Remote SSH.

    > ⚠️ Du kan läsa [anvisningarna för att konfigurera och starta VS Code i Nightlight – lektion 1 om det behövs](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Skapa en ny mapp i `pi` användarens hemkatalog från terminalen och kalla den `soil-moisture-sensor`. Skapa en fil i den här mappen och kalla den `app.py`.

1. Öppna den här mappen i VS Code

1. Lägg till följande kod i filen `app.py` för att importera några nödvändiga bibliotek:

    ```python
    import time
    from grove.adc import ADC
    ```

    Satsen `import time` importerar `time` modulen som kommer att användas senare i den här uppgiften.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Lägg till följande kod nedanför för att skapa en instans av klassen `ADC` :

    ```python
    adc = ADC()
    ```

1. Lägg till en oändlig loop som läser från den här ADC:n på pinne A0 och skriver resultatet till konsolen. Loopen kan sedan vänta i 10 sekunder mellan avläsningarna.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Kör Python-appen. Markfuktighetsmätningarna visas i konsolen. Tillsätt lite vatten i jorden eller ta upp sensorn ur jorden och se hur värdet ändras.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    I exempelutdata ovan ser du hur spänningen sjunker när vatten tillsätts.

> 💁 Du hittar den här koden i mappen [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Programmet för markfuktighetssensorn fungerar som det ska!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->