# Lägg till en sensor – Wio Terminal

I den här delen av lektionen kommer du att använda ljussensorn på din Wio Terminal.

## Maskinvara

Sensorn för den här lektionen är en **ljussensor** som använder en [fotodiod](https://wikipedia.org/wiki/Photodiode) för att omvandla ljus till en elektrisk signal. Det här är en analog sensor som skickar ett heltalsvärde från 0 till 1 023 som anger en relativ ljusmängd, men värdet motsvarar ingen standardiserad måttenhet som [lux](https://wikipedia.org/wiki/Lux).

Ljussensorn är inbyggd i Wio Terminal och syns genom det genomskinliga plastfönstret på baksidan.

![Ljussensorn på baksidan av Wio Terminal](../../../../../translated_images/sv/wio-light-sensor.b1f529f3c95f5165.webp)

## Programmera ljussensorn

Enheten kan nu programmeras för att använda den inbyggda ljussensorn.

### Uppgift

Programmera enheten.

1. Öppna nattljusprojektet i VS Code som du skapade i den föregående delen av den här uppgiften

1. Lägg till följande rad längst ned i `setup` funktionen:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Den här raden konfigurerar stiften som används för att kommunicera med sensorns maskinvara.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Ta bort innehållet i `loop` funktionen.

1. Lägg till följande kod i den nu tomma `loop` funktionen.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Den här koden läser ett analogt värde från `WIO_LIGHT` stiftet. Den läser ett värde från 0 till 1 023 från den inbyggda ljussensorn. Värdet skickas sedan till serieporten, så att du kan läsa det i Serial Monitor medan den här koden körs. `Serial.print` skriver texten utan en radbrytning i slutet, så varje rad börjar med `Light value:` och slutar med det faktiska ljusvärdet.

1. Lägg till en kort fördröjning på en sekund (1 000 ms) i slutet av `loop` eftersom ljusnivåerna inte behöver kontrolleras kontinuerligt. En fördröjning minskar enhetens strömförbrukning.

    ```cpp
    delay(1000);
    ```

1. Anslut Wio Terminal till datorn igen och ladda upp den nya koden på samma sätt som tidigare.

1. Anslut Serial Monitor. Ljusvärden visas i terminalen. Täck över och frilägg ljussensorn på baksidan av Wio Terminal så ändras värdena.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Du hittar den här koden i mappen [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Det gick bra att lägga till en sensor i nattljusprogrammet!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->