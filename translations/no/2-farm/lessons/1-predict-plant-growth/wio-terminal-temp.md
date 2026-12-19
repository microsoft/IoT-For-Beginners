# Mål temperatur – Wio Terminal

I denne delen av leksjonen legger du til en temperatursensor på Wio Terminal og leser temperaturverdier fra den.

## Maskinvare

Wio Terminal trenger en temperatursensor.

Sensoren du skal bruke, er en [DHT11-fuktighets- og temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), som kombinerer to sensorer i én pakke. Denne typen er ganske vanlig, og det finnes en rekke kommersielt tilgjengelige sensorer som kombinerer temperatur, fuktighet og noen ganger atmosfærisk trykk. Temperaturkomponenten er en termistor med negativ temperaturkoeffisient (NTC) – en termistor der motstanden synker når temperaturen stiger.

Dette er en digital sensor, så den har en innebygd ADC som lager et digitalt signal med temperatur- og fuktighetsdata som mikrokontrolleren kan lese.

### Koble til temperatursensoren

Grove-temperatursensoren kan kobles til den digitale porten på Wio Terminal.

#### Oppgave – koble til temperatursensoren

Koble til temperatursensoren.

![En Grove-temperatursensor](../../../../../translated_images/no/grove-dht11.07f8eafceee17004.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på fuktighets- og temperatursensoren. Den kan bare settes inn én vei.

1. Mens Wio Terminal er koblet fra datamaskinen eller en annen strømkilde, kobler du den andre enden av Grove-kabelen til Grove-kontakten på høyre side av Wio Terminal når du ser på skjermen. Dette er kontakten som er lengst unna strømknappen.

![Grove-temperatursensoren koblet til kontakten på høyre side](../../../../../translated_images/no/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programmer temperatursensoren

Nå kan Wio Terminal programmeres til å bruke den tilkoblede temperatursensoren.

### Oppgave – programmer temperatursensoren

Programmer enheten.

1. Opprett et helt nytt Wio Terminal-prosjekt med PlatformIO. Kall prosjektet `temperature-sensor`. Legg til kode i `setup` -funksjonen for å konfigurere serieporten.

    > ⚠️ Du kan se på [instruksjonene for å opprette et PlatformIO-prosjekt i prosjekt 1, leksjon 1 hvis du trenger det](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Legg til en biblioteksavhengighet for Seeed Grove Humidity and Temperature-sensorbiblioteket i prosjektets `platformio.ini` fil:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Du kan se på [instruksjonene for å legge til biblioteker i et PlatformIO-prosjekt i prosjekt 1, leksjon 4 hvis du trenger det](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Legg til følgende `#include` direktiver øverst i filen, under de eksisterende `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Dette importerer filer som trengs for å kommunisere med sensoren. Topptekstfilen `DHT.h` inneholder selve sensorkoden, og når du legger til `SPI.h` topptekstfilen, blir koden som trengs for å kommunisere med sensoren, koblet inn når appen kompileres.

1. Før`setup` -funksjonen deklarerer du DHT-sensoren:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Dette deklarerer en forekomst av `DHT` -klassen som håndterer **D**igital **H**umidity and **T**emperature-sensoren. Den er koblet til port `D0`, Grove-kontakten på høyre side av Wio Terminal. Den andre parameteren angir hvilken sensor koden bruker, nemlig *DHT11* -sensoren. Biblioteket du bruker, støtter også andre varianter av denne sensoren.

1. I `setup` -funksjonen legger du til kode for å sette opp serieforbindelsen:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. På slutten av `setup` -funksjonen, etter den siste `delay`, legger du til et kall for å starte DHT-sensoren:

    ```cpp
    dht.begin();
    ```

1. I `loop` -funksjonen legger du til kode som kaller på sensoren og skriver ut temperaturen til serieporten:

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

    Denne koden deklarerer en tom tabell med to flyttall og sender den til kallet til `readTempAndHumidity` på `DHT` -forekomsten. Kallet fyller tabellen med to verdier – fuktigheten legges i element 0 i tabellen (husk at tabeller i C++ er nullbaserte, så element 0 er det «første» elementet i tabellen), og temperaturen legges i element 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Bygg koden og last den opp til Wio Terminal.

    > ⚠️ Du kan se på [instruksjonene for å opprette et PlatformIO-prosjekt i prosjekt 1, leksjon 1 hvis du trenger det](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Når opplastingen er fullført, kan du følge med på temperaturen ved hjelp av seriemonitoren:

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

> 💁 Du finner denne koden i mappen [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Temperatursensorprogrammet fungerte!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->