# Mäta markfuktighet – Wio Terminal

I den här delen av lektionen lägger du till en kapacitiv markfuktighetssensor till din Wio Terminal och läser av värden från den.

## Maskinvara

Wio Terminal behöver en kapacitiv markfuktighetssensor.

Sensorn du ska använda är en [kapacitiv markfuktighetssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), som mäter markfuktigheten genom att känna av jordens kapacitans, en egenskap som förändras när markfuktigheten förändras. När markfuktigheten ökar minskar spänningen.

Det här är en analog sensor, så den ansluts till analoga stift på Wio Terminal, som använder en inbyggd ADC för att skapa ett värde från 0 till 1 023.

### Ansluta markfuktighetssensorn

Grove-markfuktighetssensorn kan anslutas till Wio Terminals konfigurerbara analoga/digitala port.

#### Uppgift – anslut markfuktighetssensorn

Anslut markfuktighetssensorn.

![En Grove-markfuktighetssensor](../../../../../translated_images/sv/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Anslut ena änden av en Grove-kabel till uttaget på markfuktighetssensorn. Den kan bara sättas i åt ett håll.

1. Koppla bort Wio Terminal från datorn eller någon annan strömkälla och anslut den andra änden av Grove-kabeln till Grove-uttaget på höger sida av Wio Terminal när du tittar på skärmen. Det är uttaget längst bort från strömknappen.

![Grove-markfuktighetssensorn ansluten till uttaget på höger sida](../../../../../translated_images/sv/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Stick ner markfuktighetssensorn i jorden. Den har en ”högsta positionslinje” – en vit linje tvärs över sensorn. Stick ner sensorn ända upp till, men inte förbi, den här linjen.

![Grove-markfuktighetssensorn i jorden](../../../../../translated_images/sv/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Nu kan du ansluta Wio Terminal till datorn.

## Programmera markfuktighetssensorn

Nu kan Wio Terminal programmeras för att använda den anslutna markfuktighetssensorn.

### Uppgift – programmera markfuktighetssensorn

Programmera enheten.

1. Skapa ett helt nytt Wio Terminal-projekt med PlatformIO. Kalla projektet `soil-moisture-sensor`. Lägg till kod i `setup` funktionen för att konfigurera serieporten.

    > ⚠️ Du kan vid behov läsa [instruktionerna för att skapa ett PlatformIO-projekt i projekt 1, lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Det finns inget bibliotek för den här sensorn. I stället kan du läsa av den analoga pinnen med den inbyggda Arduino-funktionen [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) . Börja med att konfigurera den analoga pinnen som ingång så att värden kan läsas från den genom att lägga till följande i `setup` funktionen.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Detta anger `A0` pinnen, den kombinerade analoga/digitala pinnen som en ingång där spänningen kan läsas av.

1. Lägg till följande i `loop` funktionen för att läsa av spänningen från den här pinnen:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Lägg till följande kod under den här koden för att skriva ut värdet till serieporten:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Lägg till sist in en fördröjning på 10 sekunder:

    ```cpp
    delay(10000);
    ```

1. Bygg och ladda upp koden till Wio Terminal.

    > ⚠️ Du kan vid behov läsa [instruktionerna för att skapa ett PlatformIO-projekt i projekt 1, lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. När koden har laddats upp kan du övervaka markfuktigheten med seriemonitorn. Häll lite vatten på jorden eller ta upp sensorn ur jorden och se hur värdet förändras.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    I exempelutdata ovan ser du att spänningen sjunker när vatten tillsätts.

> 💁 Du hittar den här koden i mappen [kod/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Programmet för markfuktighetssensorn fungerade!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->