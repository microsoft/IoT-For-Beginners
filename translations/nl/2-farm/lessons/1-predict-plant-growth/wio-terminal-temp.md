# Temperatuur meten - Wio Terminal

In dit deel van de les voeg je een temperatuursensor toe aan je Wio Terminal en lees je temperatuurwaarden uit.

## Hardware

De Wio Terminal heeft een temperatuursensor nodig.

De sensor die je gaat gebruiken is een [DHT11-luchtvochtigheids- en temperatuursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), waarin 2 sensoren zijn gecombineerd in één behuizing. Dit type is vrij populair; er zijn diverse commercieel verkrijgbare sensoren die temperatuur, luchtvochtigheid en soms luchtdruk meten. Het onderdeel dat de temperatuur meet, is een negatieve-temperatuurcoëfficiënt- (NTC-) thermistor: een thermistor waarvan de weerstand afneemt naarmate de temperatuur stijgt.

Dit is een digitale sensor en heeft dus een ingebouwde ADC die een digitaal signaal met temperatuur- en luchtvochtigheidsgegevens genereert, dat de microcontroller kan uitlezen.

### De temperatuursensor aansluiten

De Grove-temperatuursensor kan worden aangesloten op de digitale poort van de Wio Terminal.

#### Opdracht - sluit de temperatuursensor aan

Sluit de temperatuursensor aan.

![Een Grove-temperatuursensor](../../../../../translated_images/nl/grove-dht11.07f8eafceee17004.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de luchtvochtigheids- en temperatuursensor. De stekker past er maar op één manier in.

1. Zorg dat de Wio Terminal niet op je computer of een andere voeding is aangesloten. Sluit vervolgens het andere uiteinde van de Grove-kabel aan op de Grove-aansluiting aan de rechterkant van de Wio Terminal, gezien vanaf het scherm. Dit is de aansluiting die het verst van de aan-uitknop af zit.

![De Grove-temperatuursensor aangesloten op de rechteraansluiting](../../../../../translated_images/nl/wio-temperature-sensor.2934928f38c7f79a.webp)

## De temperatuursensor programmeren

Je kunt de Wio Terminal nu programmeren om de aangesloten temperatuursensor te gebruiken.

### Opdracht: programmeer de temperatuursensor

Programmeer het apparaat.

1. Maak met PlatformIO een volledig nieuw Wio Terminal-project. Noem dit project `temperature-sensor`. Voeg code toe aan de `setup` functie om de seriële poort te configureren.

    > ⚠️ Raadpleeg zo nodig [de instructies voor het maken van een PlatformIO-project in project 1, les 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Voeg een bibliotheekafhankelijkheid toe voor de Seeed Grove Humidity and Temperature-sensorbibliotheek aan het `platformio.ini` bestand:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Raadpleeg zo nodig [de instructies voor het toevoegen van bibliotheken aan een PlatformIO-project in project 1, les 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Voeg de volgende `#include` directieven bovenaan het bestand toe, onder de bestaande `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Hiermee worden bestanden geïmporteerd die nodig zijn om met de sensor te communiceren. Het `DHT.h` headerbestand bevat de code voor de sensor zelf, en door het `SPI.h` headerbestand toe te voegen, wordt de code die nodig is om met de sensor te communiceren gekoppeld wanneer de app wordt gecompileerd.

1. Declareer vóór de`setup` functie de DHT-sensor:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Hiermee wordt een instantie gedeclareerd van de `DHT` klasse die de **D**igital **H**umidity- en **T**emperature-sensor beheert. Deze is aangesloten op poort `D0`, de Grove-aansluiting aan de rechterkant van de Wio Terminal. De tweede parameter geeft aan welke sensor de code gebruikt: de *DHT11-* sensor. De bibliotheek die je gebruikt, ondersteunt ook andere varianten van deze sensor.

1. Voeg in de `setup` functie code toe om de seriële verbinding in te stellen:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Voeg aan het einde van de `setup` functie, na de laatste `delay`, een aanroep toe om de DHT-sensor te starten:

    ```cpp
    dht.begin();
    ```

1. Voeg in de `loop` functie code toe om de sensor uit te lezen en de temperatuur naar de seriële poort af te drukken:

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

    Deze code declareert een lege array met 2 floats en geeft deze mee aan de aanroep van `readTempAndHumidity` op de `DHT` instantie. Deze aanroep vult de array met 2 waarden: de luchtvochtigheid komt in het element op index 0 van de array (bedenk dat arrays in C++ een index vanaf 0 gebruiken, dus het element op index 0 is het 'eerste' element van de array), en de temperatuur komt in het element op index 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Bouw de code en upload deze naar de Wio Terminal.

    > ⚠️ Raadpleeg zo nodig [de instructies voor het maken van een PlatformIO-project in project 1, les 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Na het uploaden kun je de temperatuur bekijken met de seriële monitor:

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

> 💁 Je vindt deze code in de map [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Het programma voor je temperatuursensor werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->