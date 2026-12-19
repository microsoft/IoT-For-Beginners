# Styr din natlampe over internettet – Wio Terminal

IoT-enheden skal programmeres til at kommunikere med *test.mosquitto.org* ved hjælp af MQTT til at sende telemetriværdier med lysmålerens aflæsning og modtage kommandoer til styring af LED'en.

I denne del af lektionen forbinder du din Wio Terminal til en MQTT-broker.

## Installer Arduino-bibliotekerne til Wi-Fi og MQTT

For at kommunikere med MQTT-brokeren skal du installere nogle Arduino-biblioteker, så du kan bruge Wi-Fi-chippen i Wio Terminal og kommunikere via MQTT. Når du udvikler til Arduino-enheder, kan du bruge et stort udvalg af biblioteker, der indeholder open source-kode og implementerer en lang række funktioner. Seeed udgiver biblioteker til Wio Terminal, som gør det muligt for den at kommunikere via Wi-Fi. Andre udviklere har udgivet biblioteker til kommunikation med MQTT-brokere, og du skal bruge disse med din enhed.

Disse biblioteker leveres som kildekode, der automatisk kan importeres til PlatformIO og kompileres til din enhed. På den måde fungerer Arduino-biblioteker på alle enheder, der understøtter Arduino-frameworket, forudsat at enheden har den specifikke hardware, som biblioteket eventuelt kræver. Nogle biblioteker, såsom Seeeds Wi-Fi-biblioteker, er specifikke for bestemt hardware.

Biblioteker kan installeres globalt og kompileres efter behov eller installeres i et bestemt projekt. Til denne opgave installeres bibliotekerne i projektet.

✅ Du kan læse mere om håndtering af biblioteker, og hvordan du finder og installerer biblioteker, i [PlatformIO-dokumentationen om biblioteker](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Opgave – installer Arduino-bibliotekerne til Wi-Fi og MQTT

Installer Arduino-bibliotekerne.

1. Åbn natlampeprojektet i VS Code.

1. Tilføj følgende til slutningen af `platformio.ini` filen:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Dette importerer Seeeds Wi-Fi-biblioteker. Syntaksen `@ <number>` henviser til et bestemt versionsnummer for biblioteket.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Tilføj følgende til `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Dette importerer [PubSubClient](https://github.com/knolleary/pubsubclient), en MQTT-klient til Arduino

## Opret forbindelse til Wi-Fi

Nu kan Wio Terminal forbindes til Wi-Fi.

### Opgave – opret forbindelse til Wi-Fi

Forbind Wio Terminal til Wi-Fi.

1. Opret en ny fil i `src` mappen med navnet `config.h`. Det kan du gøre ved at vælge `src` mappen eller `main.cpp` filen i den og vælge knappen **Ny fil** i stifinderen. Denne knap vises kun, når markøren er over stifinderen.

    ![Knappen til oprettelse af en ny fil](../../../../../translated_images/da/vscode-new-file-button.182702340fe6723c.webp)

1. Føj følgende kode til denne fil for at definere konstanter for dine Wi-Fi-loginoplysninger:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Erstat `<SSID>` med SSID'et for dit Wi-Fi. Erstat `<PASSWORD>` med din Wi-Fi-adgangskode.

1. Åbn `main.cpp` filen

1. Tilføj følgende `#include` direktiver øverst i filen:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Dette inkluderer headerfiler til de biblioteker, du tilføjede tidligere, samt konfigurationsheaderfilen. Disse headerfiler er nødvendige for at fortælle PlatformIO, at koden fra bibliotekerne skal inkluderes. Hvis du ikke inkluderer disse headerfiler eksplicit, bliver noget af koden ikke kompileret, og du får kompileringsfejl.

1. Tilføj følgende kode før `setup` funktionen:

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

    Denne kode kører i en løkke, så længe enheden ikke er forbundet til Wi-Fi, og forsøger at oprette forbindelse ved hjælp af SSID'et og adgangskoden fra konfigurationsheaderfilen.

1. Tilføj et kald til denne funktion nederst i `setup` funktionen, efter at benene er konfigureret.

    ```cpp
    connectWiFi();
    ```

1. Upload denne kode til din enhed for at kontrollere, at Wi-Fi-forbindelsen fungerer. Du bør kunne se dette i den serielle skærm.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Opret forbindelse til MQTT

Når Wio Terminal er forbundet til Wi-Fi, kan den oprette forbindelse til MQTT-brokeren.

### Opgave – opret forbindelse til MQTT

Opret forbindelse til MQTT-brokeren.

1. Tilføj følgende kode nederst i `config.h` filen for at definere forbindelsesoplysningerne til MQTT-brokeren:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Erstat `<ID>` med et unikt ID, der bruges som navn på denne enhedsklient og senere til de emner, som enheden publicerer og abonnerer på. Brokerens *test.mosquitto.org* er offentlig og bruges af mange mennesker, herunder andre elever, der arbejder med denne opgave. Et unikt MQTT-klientnavn og unikke emnenavne sikrer, at din kode ikke kommer i konflikt med andres. Du får også brug for dette ID, når du senere i opgaven opretter serverkoden.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Åbn `main.cpp` filen, og tilføj følgende kode under `connectWiFi` funktionen og over `setup` funktionen:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Denne kode opretter en Wi-Fi-klient ved hjælp af Wio Terminals Wi-Fi-biblioteker og bruger den til at oprette en MQTT-klient.

1. Tilføj følgende under denne kode:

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

    Denne funktion tester forbindelsen til MQTT-brokeren og genopretter forbindelsen, hvis den er afbrudt. Den kører hele tiden, mens der ikke er forbindelse, og forsøger at oprette forbindelse ved hjælp af det unikke klientnavn, der er defineret i konfigurationsheaderfilen.

    If the connection fails, it retries after 5 seconds.

1. Tilføj følgende kode under `reconnectMQTTClient` funktionen:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Denne kode angiver MQTT-brokeren for klienten og konfigurerer callback-funktionen, der kaldes, når en meddelelse modtages. Derefter forsøger den at oprette forbindelse til brokeren.

1. Kald `createMQTTClient` funktionen i `setup` funktionen, efter at Wi-Fi-forbindelsen er oprettet.

1. Erstat hele `loop` funktionen med følgende:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Denne kode begynder med at genoprette forbindelsen til MQTT-brokeren. Forbindelserne kan let blive afbrudt, så det er en god idé jævnligt at kontrollere forbindelsen og genoprette den om nødvendigt. Derefter kalder den `loop` metoden på MQTT-klienten for at behandle de meddelelser, der modtages på det emne, klienten abonnerer på. Denne app har kun én tråd, så meddelelser kan ikke modtages i en baggrundstråd. Derfor skal der afsættes tid i hovedtråden til at behandle de meddelelser, der venter på netværksforbindelsen.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Upload koden til din Wio Terminal, og brug den serielle skærm til at se enheden oprette forbindelse til Wi-Fi og MQTT.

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

> 💁 Du kan finde denne kode i mappen [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Du har oprettet forbindelse mellem din enhed og en MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->