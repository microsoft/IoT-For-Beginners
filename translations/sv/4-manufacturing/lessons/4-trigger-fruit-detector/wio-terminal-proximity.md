# Upptäck närhet – Wio Terminal

I den här delen av lektionen lägger du till en närhetssensor till din Wio Terminal och läser avståndet från den.

## Hårdvara

Wio Terminal behöver en närhetssensor.

Sensorn du ska använda är en [Grove Time of Flight-avståndssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Den här sensorn använder en laserbaserad avståndsmätare för att mäta avstånd. Sensorn har ett mätområde på 10 mm till 2000 mm (1 cm–2 m), och rapporterar värden inom det intervallet ganska exakt. Avstånd över 1000 mm rapporteras som 8109 mm.

Laseravståndsmätaren sitter på sensorns baksida, mittemot Grove-uttaget.

Det här är en I<sup>2</sup>C-sensor.

### Anslut time-of-flight-sensorn

Grove time-of-flight-sensorn kan anslutas till Wio Terminal.

#### Uppgift – anslut time-of-flight-sensorn

Anslut time-of-flight-sensorn.

![En Grove time-of-flight-sensor](../../../../../translated_images/sv/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Anslut ena änden av en Grove-kabel till uttaget på time-of-flight-sensorn. Den passar bara åt ett håll.

1. Koppla bort Wio Terminal från datorn eller annan strömkälla och anslut den andra änden av Grove-kabeln till Grove-uttaget på vänster sida av Wio Terminal när du tittar på skärmen. Det här uttaget är närmast strömbrytaren. Det är ett kombinerat digitalt och I<sup>2</sup>C-uttag.

![Grove time-of-flight-sensorn ansluten till uttaget på vänster sida](../../../../../translated_images/sv/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Nu kan du ansluta Wio Terminal till datorn.

## Programmera time-of-flight-sensorn

Nu kan Wio Terminal programmeras för att använda den anslutna time-of-flight-sensorn.

### Uppgift – programmera time-of-flight-sensorn

1. Skapa ett helt nytt Wio Terminal-projekt med PlatformIO. Kalla projektet `distance-sensor`. Lägg till kod i `setup` -funktionen för att konfigurera serieporten.

1. Lägg till ett biblioteksberoende för Seeed Grove-biblioteket för avståndssensorn i projektets `platformio.ini` fil:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. I `main.cpp`, lägg till följande efter de befintliga include-direktiven för att deklarera en instans av `Seeed_vl53l0x` -klassen som används för att kommunicera med time-of-flight-sensorn:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Lägg till följande längst ner i `setup` -funktionen för att initiera sensorn:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. I `loop` -funktionen läser du av ett värde från sensorn:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Den här koden initierar en datastruktur för att läsa in data i och skickar den sedan till `PerformSingleRangingMeasurement` -metoden, där den fylls med avståndsmätningen.

1. Skriv därefter ut avståndsmätningen och vänta sedan i 1 sekund:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Bygg, ladda upp och kör den här koden. Du kan se avståndsmätningarna med den seriella monitorn. Placera föremål nära sensorn så visas avståndsmätningen:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Avståndsmätaren sitter på sensorns baksida, så se till att använda rätt sida när du mäter avstånd.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sv/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Du hittar den här koden i mappen [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Programmet för närhetssensorn fungerar!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->