# Verbind je IoT-apparaat met de cloud - Wio Terminal

In dit deel van de les verbind je je Wio Terminal met je IoT Hub, zodat je telemetrie kunt verzenden en opdrachten kunt ontvangen.

## Verbind je apparaat met IoT Hub

De volgende stap is je apparaat verbinden met IoT Hub.

### Taak - verbinding maken met IoT Hub

1. Open het `soil-moisture-sensor` project in VS Code

1. Open het `platformio.ini` bestand. Verwijder de `knolleary/PubSubClient` bibliotheekafhankelijkheid. Deze werd gebruikt om verbinding te maken met de openbare MQTT-broker en is niet nodig om verbinding te maken met IoT Hub.

1. Voeg de volgende bibliotheekafhankelijkheden toe:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    De `Seeed Arduino RTC` bibliotheek bevat code om met een realtimeklok in de Wio Terminal te werken, waarmee de tijd wordt bijgehouden. Met de overige bibliotheken kan je IoT-apparaat verbinding maken met IoT Hub.

1. Voeg het volgende toe aan het einde van het `platformio.ini` bestand:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Hiermee wordt een compilerflag ingesteld die nodig is om de Arduino IoT Hub-code te compileren.

1. Open het `config.h` headerbestand. Verwijder alle MQTT-instellingen en voeg de volgende constante voor de verbindingsreeks van het apparaat toe:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Vervang `<connection string>` door de verbindingsreeks voor je apparaat die je eerder hebt gekopieerd.

1. Voor de verbinding met IoT Hub wordt een tijdgebonden token gebruikt. Dit betekent dat het IoT-apparaat de huidige tijd moet weten. In tegenstelling tot besturingssystemen zoals Windows, macOS of Linux synchroniseren microcontrollers de huidige tijd niet automatisch via internet. Daarom moet je code toevoegen om de huidige tijd op te halen van een [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. Nadat de tijd is opgehaald, kan deze worden opgeslagen in een realtimeklok in de Wio Terminal, zodat de juiste tijd later kan worden opgevraagd, ervan uitgaande dat het apparaat niet zonder stroom komt te zitten. Voeg een nieuw bestand toe met de naam `ntp.h` met de volgende code:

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

    De details van deze code vallen buiten het bestek van deze les. De code definieert een functie met de naam `initTime` die de huidige tijd ophaalt van een NTP-server en deze gebruikt om de klok op de Wio Terminal in te stellen.

1. Open het `main.cpp` bestand en verwijder alle MQTT-code, inclusief het `PubSubClient.h` headerbestand, de declaratie van de `PubSubClient` variabele, de `reconnectMQTTClient` en `createMQTTClient` methoden en alle aanroepen van deze variabelen en methoden. Dit bestand mag alleen code bevatten om verbinding te maken met wifi, het bodemvocht te meten en er een JSON-document mee te maken.

1. Voeg de volgende `#include` richtlijnen toe bovenaan het `main.cpp` bestand om headerbestanden voor de IoT Hub-bibliotheken en voor het instellen van de tijd op te nemen:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Voeg de volgende aanroep toe aan het einde van de `setup` functie om de huidige tijd in te stellen:

    ```cpp
    initTime();
    ```

1. Voeg de volgende variabeledeclaratie bovenaan het bestand toe, direct onder de include-richtlijnen:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Hiermee wordt een `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, een handle naar een verbinding met de IoT Hub, gedeclareerd.

1. Voeg hieronder de volgende code toe:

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

    Hiermee wordt een callbackfunctie gedeclareerd die wordt aangeroepen wanneer de verbindingsstatus met de IoT Hub verandert, bijvoorbeeld bij het verbinden of verbreken van de verbinding. De status wordt naar de seriële poort verzonden.

1. Voeg hieronder een functie toe om verbinding te maken met IoT Hub:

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

    Deze code initialiseert de IoT Hub-bibliotheek en maakt vervolgens een verbinding met behulp van de verbindingsreeks in het `config.h` headerbestand. Deze verbinding is gebaseerd op MQTT. Als de verbinding mislukt, wordt dit naar de seriële poort verzonden. Zie je dit in de uitvoer, controleer dan de verbindingsreeks. Ten slotte wordt de callback voor de verbindingsstatus ingesteld.

1. Roep deze functie aan in de `setup` functie, onder de aanroep van `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Net als bij de MQTT-client wordt deze code op één thread uitgevoerd. Er moet dus tijd zijn om berichten te verwerken die door de hub worden verzonden en naar de hub worden verzonden. Voeg het volgende toe bovenaan de `loop` functie om dit te doen:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Bouw deze code en upload hem. Je ziet de verbinding in de seriële monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    In de uitvoer zie je dat de NTP-tijd wordt opgehaald, waarna de apparaatclient verbinding maakt. Het verbinden kan enkele seconden duren, dus terwijl het apparaat verbinding maakt, zie je mogelijk het bodemvocht in de uitvoer.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Telemetrie verzenden

Nu je apparaat is verbonden, kun je telemetrie naar de IoT Hub verzenden in plaats van naar de MQTT-broker.

### Taak - telemetrie verzenden

1. Voeg de volgende functie toe boven de `setup` functie:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Deze code maakt een IoT Hub-bericht van een tekenreeks die als parameter wordt doorgegeven, verzendt het naar de hub en ruimt vervolgens het berichtobject op.

1. Roep deze code aan in de `loop` functie, direct na de regel die de telemetrie naar de seriële poort verzendt:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Opdrachten afhandelen

Je apparaat moet een opdracht van de servercode afhandelen om het relais te bedienen. Deze wordt verzonden als een direct method request.

## Taak - een direct method request afhandelen

1. Voeg de volgende code toe vóór de `connectIoTHub` functie:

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

    Deze code definieert een callbackmethode die de IoT Hub-bibliotheek kan aanroepen wanneer deze een direct method request ontvangt. De aangevraagde methode wordt doorgegeven in de `method_name` parameter. Deze functie drukt de aangeroepen methode af naar de seriële poort en schakelt vervolgens het relais in of uit, afhankelijk van de naam van de methode.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Voeg de volgende code toe aan het einde van de `directMethodCallback` functie:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Direct method requests vereisen een antwoord. Het antwoord bestaat uit twee delen: een antwoord als tekst en een retourcode. Met deze code wordt een resultaat gemaakt als het volgende JSON-document:

    ```JSON
    {
        "Result": ""
    }
    ```

    Dit wordt vervolgens gekopieerd naar de `response` parameter en de grootte van dit antwoord wordt ingesteld in de `response_size` parameter. Deze code retourneert vervolgens `IOTHUB_CLIENT_OK` om aan te geven dat de methode correct is afgehandeld.

1. Koppel de callback door het volgende toe te voegen aan het einde van de `connectIoTHub` functie:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. De `loop` functie roept de `IoTHubDeviceClient_LL_DoWork` functie aan om gebeurtenissen te verwerken die door IoT Hub zijn verzonden. Vanwege de `delay`wordt deze functie slechts elke 10 seconden aangeroepen. Dit betekent dat direct methods slechts elke 10 seconden worden verwerkt. Om dit efficiënter te maken, kan de vertraging van 10 seconden worden opgesplitst in veel kortere vertragingen, waarbij telkens `IoTHubDeviceClient_LL_DoWork` wordt aangeroepen. Voeg hiervoor de volgende code toe boven de `loop` functie:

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

    Deze code herhaalt een lus en roept telkens `IoTHubDeviceClient_LL_DoWork` aan, met daarna een vertraging van 100 ms. Dit gebeurt zo vaak als nodig is om de tijdsduur in de  `delay_time` parameter te bereiken. Dit betekent dat het apparaat maximaal 100 ms wacht voordat het direct method requests verwerkt.

1. Verwijder in de `loop` functie de aanroep van `IoTHubDeviceClient_LL_DoWork`en vervang de aanroep van `delay(10000)` door de volgende code om deze nieuwe functie aan te roepen:

    ```cpp
    work_delay(10000);
    ```

> 💁 Je vindt deze code in de [codemap/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) map.

😀 Je programma voor de bodemvochtsensor is verbonden met je IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->