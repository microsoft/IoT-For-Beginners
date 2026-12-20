# Styr nattlampan via internet – Wio Terminal

IoT-enheten måste programmeras för att kommunicera med *test.mosquitto.org* med hjälp av MQTT för att skicka telemetrivärden med avläsningen från ljussensorn och ta emot kommandon för att styra lysdioden.

I den här delen av lektionen ansluter du din Wio Terminal till en MQTT-broker.

## Installera Arduino-biblioteken för WiFi och MQTT

För att kommunicera med MQTT-brokern måste du installera några Arduino-bibliotek som använder WiFi-chippet i Wio Terminal och möjliggör MQTT-kommunikation. När du utvecklar för Arduino-enheter kan du använda ett stort antal bibliotek som innehåller öppen källkod och erbjuder en mängd olika funktioner. Seeed publicerar bibliotek för Wio Terminal som gör att den kan kommunicera via WiFi. Andra utvecklare har publicerat bibliotek för kommunikation med MQTT-brokers, och du kommer att använda dessa med din enhet.

Dessa bibliotek tillhandahålls som källkod som automatiskt kan importeras till PlatformIO och kompileras för din enhet. På så sätt fungerar Arduino-bibliotek på alla enheter som stöder Arduino-ramverket, förutsatt att enheten har den specifika maskinvara som biblioteket eventuellt kräver. Vissa bibliotek, som Seeeds WiFi-bibliotek, är avsedda för viss maskinvara.

Bibliotek kan installeras globalt och kompileras vid behov, eller installeras i ett specifikt projekt. För den här uppgiften installeras biblioteken i projektet.

✅ Du kan läsa mer om bibliotekshantering och hur du hittar och installerar bibliotek i [PlatformIOs biblioteksdokumentation](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Uppgift – installera Arduino-biblioteken för WiFi och MQTT

Installera Arduino-biblioteken.

1. Öppna nattlampsprojektet i VS Code.

1. Lägg till följande i slutet av `platformio.ini` filen:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Detta importerar Seeeds WiFi-bibliotek. Syntaxen `@ <number>` hänvisar till ett specifikt versionsnummer för biblioteket.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Lägg till följande i `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Detta importerar [PubSubClient](https://github.com/knolleary/pubsubclient), en Arduino-klient för MQTT

## Anslut till WiFi

Nu kan Wio Terminal anslutas till WiFi.

### Uppgift – anslut till WiFi

Anslut Wio Terminal till WiFi.

1. Skapa en ny fil i `src` mappen som heter `config.h`. Detta kan du göra genom att markera `src` mappen eller `main.cpp` filen i den och välja knappen **Ny fil** i utforskaren. Den här knappen visas bara när markören är över utforskaren.

    ![Knappen för ny fil](../../../../../translated_images/sv/vscode-new-file-button.182702340fe6723c.webp)

1. Lägg till följande kod i den här filen för att definiera konstanter för dina WiFi-uppgifter:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Ersätt `<SSID>` med SSID:t för ditt WiFi. Ersätt `<PASSWORD>` med ditt WiFi-lösenord.

1. Öppna `main.cpp` filen

1. Lägg till följande `#include` direktiv högst upp i filen:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Detta inkluderar headerfiler för biblioteken som du lade till tidigare samt config-headerfilen. De här headerfilerna behövs för att tala om för PlatformIO att koden från biblioteken ska tas med. Om du inte inkluderar dessa headerfiler uttryckligen kommer en del kod inte att kompileras, vilket leder till kompileringsfel.

1. Lägg till följande kod ovanför `setup` funktionen:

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

    Den här koden körs i en loop så länge enheten inte är ansluten till WiFi och försöker ansluta med SSID:t och lösenordet från config-headerfilen.

1. Lägg till ett anrop till den här funktionen längst ned i `setup` funktionen, efter att stiften har konfigurerats.

    ```cpp
    connectWiFi();
    ```

1. Ladda upp den här koden till enheten för att kontrollera att WiFi-anslutningen fungerar. Du bör se detta i den seriella monitorn.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Anslut till MQTT

När Wio Terminal har anslutits till WiFi kan den ansluta till MQTT-brokern.

### Uppgift – anslut till MQTT

Anslut till MQTT-brokern.

1. Lägg till följande kod längst ned i `config.h` filen för att definiera anslutningsuppgifterna för MQTT-brokern:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Ersätt `<ID>` med ett unikt ID som används som namn på klienten för den här enheten och senare för ämnena som enheten publicerar på och prenumererar på. Brokern *test.mosquitto.org* är offentlig och används av många människor, däribland andra elever som arbetar med den här uppgiften. Med ett unikt MQTT-klientnamn och unika ämnesnamn undviker du att koden krockar med någon annans. Du behöver också det här ID:t när du senare i uppgiften skapar serverkoden.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Öppna `main.cpp` filen och lägg till följande kod nedanför `connectWiFi` funktionen och ovanför `setup` funktionen:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Den här koden skapar en WiFi-klient med hjälp av Wio Terminals WiFi-bibliotek och använder den för att skapa en MQTT-klient.

1. Lägg till följande kod nedanför:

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

    Den här funktionen testar anslutningen till MQTT-brokern och återansluter om den har brutits. Den körs i en loop så länge enheten inte är ansluten och försöker ansluta med det unika klientnamn som definierats i config-headerfilen.

    If the connection fails, it retries after 5 seconds.

1. Lägg till följande kod nedanför `reconnectMQTTClient` funktionen:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Den här koden anger MQTT-brokern för klienten och konfigurerar återanropsfunktionen som körs när ett meddelande tas emot. Därefter försöker den ansluta till brokern.

1. Anropa `createMQTTClient` funktionen i `setup` funktionen efter att WiFi har anslutits.

1. Ersätt hela `loop` funktionen med följande:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Den här koden börjar med att återansluta till MQTT-brokern. Sådana anslutningar kan lätt brytas, så det är bra att regelbundet kontrollera anslutningen och återansluta vid behov. Därefter anropar den `loop` metoden på MQTT-klienten för att behandla meddelanden som kommer in på det ämne som klienten prenumererar på. Appen är enkeltrådad, vilket innebär att meddelanden inte kan tas emot i en bakgrundstråd. Därför måste tid avsättas i huvudtråden för att behandla eventuella meddelanden som väntar på nätverksanslutningen.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Ladda upp koden till din Wio Terminal och använd den seriella monitorn för att se hur enheten ansluter till WiFi och MQTT.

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

> 💁 Du hittar den här koden i mappen [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Du har anslutit enheten till en MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->