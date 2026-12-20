# Avkoda GPS-data – Wio Terminal

I den här delen av lektionen avkodar du NMEA-meddelandena som Wio Terminal läser från GPS-sensorn och hämtar latitud och longitud.

## Avkoda GPS-data

När råa NMEA-data har lästs från serieporten kan de avkodas med hjälp av ett NMEA-bibliotek med öppen källkod.

### Uppgift – avkoda GPS-data

Programmera enheten så att den avkodar GPS-data.

1. Öppna `gps-sensor` app-projektet om det inte redan är öppet

1. Lägg till ett biblioteksberoende för biblioteket [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) i projektets `platformio.ini` fil. Det här biblioteket innehåller kod för att avkoda NMEA-data.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. I `main.cpp`, lägg till ett include-direktiv för TinyGPSPlus-biblioteket:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Under deklarationen av `Serial3`, deklarera ett TinyGPSPlus-objekt som bearbetar NMEA-meningarna:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Ändra innehållet i `printGPSData` funktionen till följande:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Den här koden läser nästa tecken från UART-serieporten in i `gps` NMEA-avkodaren. Efter varje tecken kontrollerar den om avkodaren har läst en giltig mening och kontrollerar sedan om den har läst en giltig position. Om positionen är giltig skickar den den till seriemonitorn, tillsammans med antalet satelliter som bidrog till positionsbestämningen.

1. Bygg och ladda upp koden till Wio Terminal.

1. När koden har laddats upp kan du övervaka GPS-positionsdata med hjälp av seriemonitorn.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Du hittar den här koden i [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) mappen.

😀 Programmet för GPS-sensorn med dataavkodning fungerade som det skulle!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->