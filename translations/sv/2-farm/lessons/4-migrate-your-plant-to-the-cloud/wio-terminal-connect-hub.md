# Anslut din IoT-enhet till molnet – Wio Terminal

I den här delen av lektionen ansluter du din Wio Terminal till din IoT Hub för att skicka telemetri och ta emot kommandon.

## Anslut din enhet till IoT Hub

Nästa steg är att ansluta din enhet till IoT Hub.

### Uppgift – anslut till IoT Hub

1. Öppna `soil-moisture-sensor` projektet i VS Code

1. Öppna `platformio.ini` filen. Ta bort `knolleary/PubSubClient` biblioteksberoendet. Det användes för att ansluta till den offentliga MQTT-brokern och behövs inte för att ansluta till IoT Hub.

1. Lägg till följande biblioteksberoenden:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Biblioteket `Seeed Arduino RTC` innehåller kod för att interagera med en realtidsklocka i Wio Terminal, som används för att hålla reda på tiden. De återstående biblioteken gör att din IoT-enhet kan ansluta till IoT Hub.

1. Lägg till följande längst ned i `platformio.ini` filen:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Detta anger en kompilatorflagga som behövs när Arduino IoT Hub-koden kompileras.

1. Öppna `config.h` header-filen. Ta bort alla MQTT-inställningar och lägg till följande konstant för enhetens anslutningssträng:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Ersätt `<connection string>` med anslutningssträngen för din enhet som du kopierade tidigare.

1. Anslutningen till IoT Hub använder en tidsbaserad token. Det innebär att IoT-enheten måste känna till den aktuella tiden. Till skillnad från operativsystem som Windows, macOS eller Linux synkroniserar mikrokontrollerkort inte automatiskt den aktuella tiden via internet. Därför måste du lägga till kod för att hämta den aktuella tiden från en [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) -server. När tiden har hämtats kan den lagras i en realtidsklocka i Wio Terminal, så att rätt tid kan hämtas senare, förutsatt att enheten inte förlorar strömmen. Lägg till en ny fil med namnet `ntp.h` med följande kod:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Detaljerna i den här koden ligger utanför lektionens omfattning. Den definierar en funktion med namnet `initTime` som hämtar den aktuella tiden från en NTP-server och använder den för att ställa klockan på Wio Terminal.

1. Öppna `main.cpp` filen och ta bort all MQTT-kod, inklusive `PubSubClient.h` header-filen, deklarationen av `PubSubClient` variabeln, `reconnectMQTTClient` och `createMQTTClient` metoderna samt alla anrop till dessa variabler och metoder. Den här filen ska endast innehålla kod för att ansluta till WiFi, hämta markfuktigheten och skapa ett JSON-dokument med den.

1. Lägg till följande `#include` direktiv högst upp i `main.cpp` filen för att inkludera header-filer för IoT Hub-biblioteken och för att ställa in tiden:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Lägg till följande anrop i slutet av `setup` funktionen för att ställa in den aktuella tiden:

    ```cpp
    initTime();
    ```

1. Lägg till följande variabeldeklaration högst upp i filen, precis under include-direktiven:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Detta deklarerar en `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, ett handtag till en anslutning till IoT Hub.

1. Lägg till följande kod nedanför:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Detta deklarerar en återanropsfunktion som anropas när anslutningens status till IoT Hub ändras, till exempel när den ansluter eller kopplas från. Statusen skickas till serieporten.

1. Lägg till en funktion för att ansluta till IoT Hub nedanför:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Den här koden initierar IoT Hub-bibliotekets kod och skapar sedan en anslutning med anslutningssträngen i `config.h` header-filen. Den här anslutningen bygger på MQTT. Om anslutningen misslyckas skickas ett meddelande om det till serieporten – om du ser detta i utdata, kontrollera anslutningssträngen. Till sist konfigureras återanropet för anslutningsstatusen.

1. Anropa den här funktionen i `setup` funktionen, nedanför anropet till `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Precis som med MQTT-klienten körs den här koden i en enda tråd, så den behöver tid för att bearbeta meddelanden som skickas från hubben och till hubben. Lägg till följande högst upp i `loop` funktionen för att göra detta:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Bygg och ladda upp den här koden. Du kommer att se anslutningen i den seriella monitorn:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    I utdata kan du se att NTP-tiden hämtas, följt av att enhetsklienten ansluter. Det kan ta några sekunder att ansluta, så du kan se markfuktigheten i utdata medan enheten ansluter.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Skicka telemetri

Nu när enheten är ansluten kan du skicka telemetri till IoT Hub i stället för till MQTT-brokern.

### Uppgift – skicka telemetri

1. Lägg till följande funktion ovanför `setup` funktionen:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Den här koden skapar ett IoT Hub-meddelande från en sträng som skickas som parameter, skickar det till hubben och rensar sedan upp meddelandeobjektet.

1. Anropa den här koden i `loop` funktionen, precis efter raden där telemetrin skickas till serieporten:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Hantera kommandon

Enheten måste hantera ett kommando från serverkoden för att styra reläet. Detta skickas som en begäran om direktmetod.

## Uppgift – hantera en begäran om direktmetod

1. Lägg till följande kod före `connectIoTHub` funktionen:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Den här koden definierar en återanropsmetod som IoT Hub-biblioteket kan anropa när det tar emot en begäran om direktmetod. Den begärda metoden skickas i parametern `method_name` . Funktionen skriver ut den anropade metoden till serieporten och slår sedan på eller av reläet beroende på metodnamnet.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Lägg till följande kod i slutet av `directMethodCallback` funktionen:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Begäranden om direktmetod behöver ett svar, och svaret består av två delar – ett svar i textform och en returkod. Den här koden skapar ett resultat som följande JSON-dokument:

    ```JSON
    {
        "Result": ""
    }
    ```

    Detta kopieras sedan till parametern `response` , och storleken på svaret anges i parametern `response_size` . Den här koden returnerar sedan `IOTHUB_CLIENT_OK` för att visa att metoden hanterades korrekt.

1. Koppla in återanropet genom att lägga till följande i slutet av `connectIoTHub` funktionen:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funktionen `loop` anropar funktionen `IoTHubDeviceClient_LL_DoWork` för att bearbeta händelser som skickas från IoT Hub. Den anropas bara var tionde sekund på grund av `delay`, vilket innebär att direktmetoder bara bearbetas var tionde sekund. För att göra detta effektivare kan fördröjningen på 10 sekunder delas upp i många kortare fördröjningar, med anrop till `IoTHubDeviceClient_LL_DoWork` varje gång. Lägg till följande kod ovanför `loop` funktionen för att göra detta:

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Den här koden kör en loop upprepade gånger och anropar `IoTHubDeviceClient_LL_DoWork` samt väntar 100 ms varje gång. Detta upprepas så många gånger som behövs för att vänta den tid som anges i parametern  `delay_time` . Det innebär att enheten väntar högst 100 ms innan den bearbetar begäranden om direktmetod.

1. I `loop` funktionen tar du bort anropet till `IoTHubDeviceClient_LL_DoWork`och ersätter anropet `delay(10000)` med följande för att anropa den nya funktionen:

    ```cpp
    work_delay(10000);
    ```

> 💁 Du hittar den här koden i mappen [code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Ditt program för markfuktighetssensorn är anslutet till din IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->