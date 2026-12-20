# Bedien je nachtlicht via internet - Wio Terminal

Het IoT-apparaat moet zo worden geprogrammeerd dat het communiceert met *test.mosquitto.org* via MQTT om telemetriegegevens met de meting van de lichtsensor te verzenden en opdrachten te ontvangen waarmee de led wordt aangestuurd.

In dit deel van de les verbind je je Wio Terminal met een MQTT-broker.

## Installeer de Arduino-bibliotheken voor WiFi en MQTT

Om met de MQTT-broker te communiceren, moet je Arduino-bibliotheken installeren waarmee je de WiFi-chip in de Wio Terminal kunt gebruiken en via MQTT kunt communiceren. Bij het ontwikkelen voor Arduino-apparaten kun je gebruikmaken van een groot aantal bibliotheken met opensourcecode die een breed scala aan mogelijkheden bieden. Seeed publiceert bibliotheken voor de Wio Terminal waarmee deze via WiFi kan communiceren. Andere ontwikkelaars hebben bibliotheken gepubliceerd voor communicatie met MQTT-brokers; deze ga je met je apparaat gebruiken.

Deze bibliotheken worden aangeboden als broncode die automatisch in PlatformIO kan worden geïmporteerd en voor je apparaat kan worden gecompileerd. Zo werken Arduino-bibliotheken op elk apparaat dat het Arduino-framework ondersteunt, mits het apparaat beschikt over eventuele specifieke hardware die de bibliotheek nodig heeft. Sommige bibliotheken, zoals de Seeed WiFi-bibliotheken, zijn alleen geschikt voor bepaalde hardware.

Bibliotheken kunnen globaal worden geïnstalleerd en indien nodig worden gecompileerd, of aan een specifiek project worden toegevoegd. Voor deze opdracht installeer je de bibliotheken in het project.

✅ Je kunt meer lezen over bibliotheekbeheer en hoe je bibliotheken vindt en installeert in de [PlatformIO-bibliotheekdocumentatie](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Taak - installeer de Arduino-bibliotheken voor WiFi en MQTT

Installeer de Arduino-bibliotheken.

1. Open het nachtlichtproject in VS Code.

1. Voeg het volgende toe aan het einde van het `platformio.ini` bestand:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Hiermee worden de Seeed WiFi-bibliotheken geïmporteerd. De `@ <number>` syntaxis verwijst naar een specifiek versienummer van de bibliotheek.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Voeg het volgende toe aan de `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Hiermee wordt [PubSubClient](https://github.com/knolleary/pubsubclient), een Arduino MQTT-client, geïmporteerd

## Verbinding maken met WiFi

De Wio Terminal kan nu met WiFi worden verbonden.

### Taak - verbinding maken met WiFi

Verbind de Wio Terminal met WiFi.

1. Maak een nieuw bestand in de `src` map met de naam `config.h`. Dit kun je doen door de `src` map of het `main.cpp` bestand daarin te selecteren en in de Verkenner op de knop **Nieuw bestand** te klikken. Deze knop verschijnt alleen wanneer je cursor zich boven de Verkenner bevindt.

    ![De knop Nieuw bestand](../../../../../translated_images/nl/vscode-new-file-button.182702340fe6723c.webp)

1. Voeg de volgende code toe aan dit bestand om constanten voor je WiFi-inloggegevens te definiëren:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Vervang `<SSID>` door de SSID van je WiFi. Vervang `<PASSWORD>` door je WiFi-wachtwoord.

1. Open het `main.cpp` bestand

1. Voeg de volgende `#include` preprocessorrichtlijnen bovenaan het bestand toe:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Hiermee worden de headerbestanden voor de bibliotheken die je eerder hebt toegevoegd en het configuratie-headerbestand opgenomen. Deze headerbestanden zijn nodig om PlatformIO te laten weten dat de code uit de bibliotheken moet worden toegevoegd. Als je deze headerbestanden niet expliciet opneemt, wordt bepaalde code niet meegecompileerd en krijg je compilerfouten.

1. Voeg de volgende code toe boven de `setup` functie:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Deze code blijft herhalen zolang het apparaat niet met WiFi is verbonden en probeert verbinding te maken met de SSID en het wachtwoord uit het configuratie-headerbestand.

1. Voeg onderaan de `setup` functie een aanroep van deze functie toe, nadat de pinnen zijn geconfigureerd.

    ```cpp
    connectWiFi();
    ```

1. Upload deze code naar je apparaat om te controleren of de WiFi-verbinding werkt. Je zou dit in de seriële monitor moeten zien.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Verbinding maken met MQTT

Zodra de Wio Terminal met WiFi is verbonden, kan deze verbinding maken met de MQTT-broker.

### Taak - verbinding maken met MQTT

Maak verbinding met de MQTT-broker.

1. Voeg de volgende code toe onderaan het `config.h` bestand om de verbindingsgegevens voor de MQTT-broker te definiëren:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Vervang `<ID>` door een unieke ID die wordt gebruikt als naam van deze apparaatclient en later voor de topics waarop dit apparaat publiceert en waarop het zich abonneert. De *test.mosquitto.org* broker is openbaar en wordt door veel mensen gebruikt, waaronder andere cursisten die deze opdracht uitvoeren. Met een unieke MQTT-clientnaam en topicnamen voorkom je dat je code conflicteert met die van anderen. Je hebt deze ID ook nodig wanneer je later in deze opdracht de servercode maakt.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Open het `main.cpp` bestand en voeg de volgende code toe onder de `connectWiFi` functie en boven de `setup` functie:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Deze code maakt met behulp van de Wio Terminal WiFi-bibliotheken een WiFi-client aan en gebruikt deze om een MQTT-client aan te maken.

1. Voeg onder deze code het volgende toe:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Deze functie controleert de verbinding met de MQTT-broker en maakt opnieuw verbinding als dat nodig is. Zolang er geen verbinding is, blijft de functie herhalen en probeert deze verbinding te maken met de unieke clientnaam uit het configuratie-headerbestand.

    If the connection fails, it retries after 5 seconds.

1. Voeg de volgende code toe onder de `reconnectMQTTClient` functie:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Deze code stelt de MQTT-broker voor de client in en stelt ook de callback in die wordt aangeroepen wanneer een bericht wordt ontvangen. Vervolgens probeert de code verbinding te maken met de broker.

1. Roep de `createMQTTClient` functie aan in de `setup` functie nadat de WiFi-verbinding tot stand is gebracht.

1. Vervang de volledige `loop` functie door het volgende:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Deze code begint met opnieuw verbinding maken met de MQTT-broker. Deze verbindingen kunnen gemakkelijk worden verbroken, dus het is verstandig regelmatig te controleren en zo nodig opnieuw verbinding te maken. Vervolgens roept de code de `loop` methode van de MQTT-client aan om binnenkomende berichten te verwerken op de topic waarop de client is geabonneerd. Deze app werkt met één thread, dus berichten kunnen niet op een achtergrondthread worden ontvangen. Daarom moet er op de hoofdthread tijd worden vrijgemaakt om eventuele berichten te verwerken die via de netwerkverbinding binnenkomen.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Upload de code naar je Wio Terminal en gebruik de seriële monitor om te zien hoe het apparaat verbinding maakt met WiFi en MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Je vindt deze code in de [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) map.

😀 Je hebt je apparaat succesvol verbonden met een MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->