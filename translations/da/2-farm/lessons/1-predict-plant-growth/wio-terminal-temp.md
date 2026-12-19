# Mål temperatur – Wio Terminal

I denne del af lektionen føjer du en temperatursensor til din Wio Terminal og aflæser temperaturværdier fra den.

## Hardware

Wio Terminal skal bruge en temperatursensor.

Den sensor, du skal bruge, er en [DHT11-fugtigheds- og temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), der kombinerer 2 sensorer i én pakke. Den er ret populær, og der findes en række kommercielt tilgængelige sensorer, som kombinerer temperatur, luftfugtighed og nogle gange atmosfærisk tryk. Temperaturfølerkomponenten er en negativ temperaturkoefficient- (NTC) -termistor, hvor modstanden falder, når temperaturen stiger.

Dette er en digital sensor, så den har en indbygget ADC, der opretter et digitalt signal med temperatur- og luftfugtighedsdata, som mikrocontrolleren kan aflæse.

### Tilslut temperatursensoren

Grove-temperatursensoren kan tilsluttes Wio Terminals digitale port.

#### Opgave – tilslut temperatursensoren

Tilslut temperatursensoren.

![En Grove-temperatursensor](../../../../../translated_images/da/grove-dht11.07f8eafceee17004.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på fugtigheds- og temperatursensoren. Det kan kun sættes i på én måde.

1. Mens Wio Terminal er frakoblet computeren eller en anden strømforsyning, skal du tilslutte den anden ende af Grove-kablet til Grove-stikket i højre side af Wio Terminal, når du ser på skærmen. Det er det stik, der er længst væk fra tænd/sluk-knappen.

![Grove-temperatursensoren tilsluttet stikket i højre side](../../../../../translated_images/da/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programmer temperatursensoren

Nu kan Wio Terminal programmeres til at bruge den tilsluttede temperatursensor.

### Opgave – programmer temperatursensoren

Programmer enheden.

1. Opret et helt nyt Wio Terminal-projekt med PlatformIO. Kald dette projekt `temperature-sensor`. Tilføj kode i `setup` -funktionen for at konfigurere den serielle port.

    > ⚠️ Du kan se [vejledningen til oprettelse af et PlatformIO-projekt i projekt 1, lektion 1, hvis du har brug for det](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Tilføj en biblioteksafhængighed for Seeed Grove-biblioteket til fugtigheds- og temperatursensoren i projektets `platformio.ini` fil:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Du kan se [vejledningen til tilføjelse af biblioteker til et PlatformIO-projekt i projekt 1, lektion 4, hvis du har brug for det](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Tilføj følgende `#include` direktiver øverst i filen, under de eksisterende `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Dette importerer de filer, der skal bruges til at kommunikere med sensoren. Headerfilen `DHT.h` indeholder koden til selve sensoren, og ved at tilføje `SPI.h` headerfilen sikres det, at koden, der skal bruges til at kommunikere med sensoren, linkes ind, når appen kompileres.

1. Før`setup` -funktionen skal du erklære DHT-sensoren:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Dette erklærer en instans af `DHT` -klassen, der håndterer **D**igital **H**umidity og **T**emperatursensoren. Den er tilsluttet port `D0`, Grove-stikket i højre side af Wio Terminal. Den anden parameter angiver, hvilken sensor koden bruger, nemlig *DHT11* -sensoren – biblioteket, du bruger, understøtter også andre varianter af denne sensor.

1. I `setup` -funktionen skal du tilføje kode for at konfigurere den serielle forbindelse:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. I slutningen af `setup` -funktionen, efter det sidste `delay`, skal du tilføje et kald for at starte DHT-sensoren:

    ```cpp
    dht.begin();
    ```

1. I `loop` -funktionen skal du tilføje kode, der kalder sensoren og udskriver temperaturen til den serielle port:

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

    Denne kode erklærer et tomt array med 2 flydende kommatal og sender det til kaldet af `readTempAndHumidity` på `DHT` -instansen. Dette kald udfylder arrayet med 2 værdier – luftfugtigheden placeres i arrayets element nummer 0 (husk, at arrays i C++ er nulbaserede, så element nummer 0 er det 'første' element i arrayet), og temperaturen placeres i element nummer 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Byg koden, og upload den til Wio Terminal.

    > ⚠️ Du kan se [vejledningen til oprettelse af et PlatformIO-projekt i projekt 1, lektion 1, hvis du har brug for det](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Når koden er uploadet, kan du overvåge temperaturen ved hjælp af den serielle monitor:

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

> 💁 Du kan finde denne kode i mappen [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Dit program til temperatursensoren virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->