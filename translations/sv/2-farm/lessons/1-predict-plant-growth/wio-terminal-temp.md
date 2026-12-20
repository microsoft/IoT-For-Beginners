# Mäta temperatur – Wio Terminal

I den här delen av lektionen lägger du till en temperatursensor till din Wio Terminal och läser av temperaturvärden från den.

## Hårdvara

Wio Terminal behöver en temperatursensor.

Sensorn du ska använda är en [DHT11-fuktighets- och temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), som kombinerar två sensorer i ett enda paket. Den är ganska vanlig, och det finns ett antal kommersiellt tillgängliga sensorer som kombinerar temperatur, luftfuktighet och ibland atmosfärstryck. Temperaturgivarens komponent är en negativ temperaturkoefficient (NTC) termistor, en termistor vars resistans minskar när temperaturen ökar.

Det här är en digital sensor, så den har en inbyggd ADC som skapar en digital signal med temperatur- och luftfuktighetsdata som mikrokontrollern kan läsa.

### Anslut temperatursensorn

Grove-temperatursensorn kan anslutas till Wio Terminals digitala port.

#### Uppgift – anslut temperatursensorn

Anslut temperatursensorn.

![En Grove-temperatursensor](../../../../../translated_images/sv/grove-dht11.07f8eafceee17004.webp)

1. Sätt i ena änden av en Grove-kabel i uttaget på fuktighets- och temperatursensorn. Den går bara att sätta i åt ett håll.

1. Se till att Wio Terminal är frånkopplad från datorn eller någon annan strömkälla och anslut den andra änden av Grove-kabeln till Grove-uttaget på höger sida av Wio Terminal, sett när du tittar på skärmen. Det är uttaget längst bort från strömknappen.

![Grove-temperatursensorn ansluten till uttaget på höger sida](../../../../../translated_images/sv/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programmera temperatursensorn

Nu kan Wio Terminal programmeras för att använda den anslutna temperatursensorn.

### Uppgift: programmera temperatursensorn

Programmera enheten.

1. Skapa ett helt nytt Wio Terminal-projekt med PlatformIO. Kalla projektet `temperature-sensor`. Lägg till kod i `setup` funktionen för att konfigurera serieporten.

    > ⚠️ Du kan vid behov läsa [instruktionerna för att skapa ett PlatformIO-projekt i projekt 1, lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Lägg till ett biblioteksberoende för Seeed Grove-biblioteket för fuktighets- och temperatursensorn i projektets `platformio.ini` fil:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Du kan vid behov läsa [instruktionerna för att lägga till bibliotek i ett PlatformIO-projekt i projekt 1, lektion 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Lägg till följande `#include` direktiv högst upp i filen, under de befintliga `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Detta importerar filer som behövs för att kommunicera med sensorn. Filen `DHT.h` är headerfilen som innehåller koden för själva sensorn, och genom att lägga till `SPI.h` headerfilen säkerställer du att koden som behövs för att kommunicera med sensorn länkas in när appen kompileras.

1. Före`setup` funktionen deklarerar du DHT-sensorn:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Detta deklarerar en instans av klassen `DHT` som hanterar sensorn **D**igital **H**umidity and **T**emperature sensor. Den är ansluten till port `D0`, Grove-uttaget på höger sida av Wio Terminal. Den andra parametern anger för koden att sensorn som används är *DHT11* sensor – biblioteket du använder har stöd för andra varianter av den här sensorn också.

1. I `setup` funktionen lägger du till kod för att konfigurera serieanslutningen:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. I slutet av `setup` funktionen, efter det sista `delay`, lägger du till ett anrop för att starta DHT-sensorn:

    ```cpp
    dht.begin();
    ```

1. I `loop` funktionen lägger du till kod som anropar sensorn och skriver ut temperaturen till serieporten:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Den här koden deklarerar en tom array med två flyttal och skickar den till anropet av `readTempAndHumidity` på `DHT` instansen. Anropet fyller arrayen med två värden – luftfuktigheten placeras i arrayens 0:e element (kom ihåg att arrayer i C++ är nollindexerade, så det 0:e elementet är det ”första” elementet i arrayen), och temperaturen placeras i det 1:a elementet.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Bygg och ladda upp koden till Wio Terminal.

    > ⚠️ Du kan vid behov läsa [instruktionerna för att skapa ett PlatformIO-projekt i projekt 1, lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. När uppladdningen är klar kan du övervaka temperaturen med seriemonitorn:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Du hittar den här koden i mappen [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Ditt program för temperatursensorn fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->