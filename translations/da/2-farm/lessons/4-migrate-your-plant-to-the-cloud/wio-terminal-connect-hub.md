# Tilslut din IoT-enhed til skyen – Wio Terminal

I denne del af lektionen forbinder du din Wio Terminal med din IoT Hub for at sende telemetri og modtage kommandoer.

## Forbind din enhed med IoT Hub

Næste trin er at forbinde din enhed med IoT Hub.

### Opgave – forbind til IoT Hub

1. Åbn `soil-moisture-sensor` projektet i VS Code

1. Åbn `platformio.ini` filen. Fjern `knolleary/PubSubClient` biblioteksafhængigheden. Den blev brugt til at oprette forbindelse til den offentlige MQTT-mægler og er ikke nødvendig for at forbinde til IoT Hub.

1. Tilføj følgende biblioteksafhængigheder:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Biblioteket `Seeed Arduino RTC` indeholder kode til at interagere med et realtidsur i Wio Terminal, som bruges til at holde styr på tiden. De øvrige biblioteker gør det muligt for din IoT-enhed at oprette forbindelse til IoT Hub.

1. Tilføj følgende nederst i `platformio.ini` filen:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Dette angiver et compilerflag, der er nødvendigt, når Arduino IoT Hub-koden kompileres.

1. Åbn `config.h` headerfilen. Fjern alle MQTT-indstillingerne, og tilføj følgende konstant til enhedens forbindelsesstreng:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Erstat `<connection string>` med forbindelsesstrengen til din enhed, som du kopierede tidligere.

1. Forbindelsen til IoT Hub bruger et tidsbaseret token. Det betyder, at IoT-enheden skal kende det aktuelle klokkeslæt. I modsætning til operativsystemer som Windows, macOS eller Linux synkroniserer mikrokontrollere ikke automatisk det aktuelle klokkeslæt via internettet. Derfor skal du tilføje kode, der henter det aktuelle klokkeslæt fra en [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. Når klokkeslættet er hentet, kan det gemmes i et realtidsur i Wio Terminal, så det korrekte klokkeslæt kan hentes senere, forudsat at enheden ikke mister strømmen. Tilføj en ny fil med navnet `ntp.h` med følgende kode:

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

    Detaljerne i denne kode ligger uden for lektionens rammer. Den definerer en funktion ved navn `initTime` som henter det aktuelle klokkeslæt fra en NTP-server og bruger det til at indstille uret i Wio Terminal.

1. Åbn `main.cpp` filen, og fjern al MQTT-kode, herunder `PubSubClient.h` headerfilen, erklæringen af `PubSubClient` variablen, `reconnectMQTTClient` og `createMQTTClient` metoderne samt alle kald til disse variabler og metoder. Denne fil bør kun indeholde kode til at oprette forbindelse til WiFi, hente jordfugtigheden og oprette et JSON-dokument med den.

1. Tilføj følgende `#include` direktiver øverst i `main.cpp` filen for at inkludere headerfiler til IoT Hub-bibliotekerne og til at indstille klokkeslættet:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Tilføj følgende kald nederst i `setup` funktionen for at indstille det aktuelle klokkeslæt:

    ```cpp
    initTime();
    ```

1. Tilføj følgende variabeldeklaration øverst i filen, lige under include-direktiverne:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Dette erklærer en `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, et håndtag til en forbindelse til IoT Hub.

1. Tilføj følgende kode nedenunder:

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

    Dette erklærer en callback-funktion, der kaldes, når forbindelsen til IoT Hub ændrer status, f.eks. når den opretter eller afbryder forbindelsen. Statussen sendes til den serielle port.

1. Tilføj nedenunder en funktion til at oprette forbindelse til IoT Hub:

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

    Denne kode initialiserer IoT Hub-bibliotekets kode og opretter derefter en forbindelse ved hjælp af forbindelsesstrengen i `config.h` headerfilen. Denne forbindelse er baseret på MQTT. Hvis forbindelsen mislykkes, sendes det til den serielle port – hvis du ser dette i outputtet, skal du kontrollere forbindelsesstrengen. Til sidst konfigureres callback-funktionen for forbindelsesstatus.

1. Kald denne funktion i `setup` funktionen under kaldet til `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Ligesom med MQTT-klienten kører denne kode i en enkelt tråd, så den skal have tid til at behandle meddelelser, der sendes fra og til hubben. Tilføj følgende øverst i `loop` funktionen for at gøre dette:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Byg og upload denne kode. Du vil se forbindelsen i den serielle monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    I outputtet kan du se, at NTP-klokkeslættet hentes, efterfulgt af at enhedsklienten opretter forbindelse. Det kan tage nogle sekunder at oprette forbindelse, så du kan muligvis se jordfugtigheden i outputtet, mens enheden opretter forbindelse.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Send telemetri

Nu hvor din enhed er tilsluttet, kan du sende telemetri til IoT Hub i stedet for MQTT-mægleren.

### Opgave – send telemetri

1. Tilføj følgende funktion over `setup` funktionen:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Denne kode opretter en IoT Hub-meddelelse ud fra en streng, der sendes som parameter, sender den til hubben og rydder derefter op i meddelelsesobjektet.

1. Kald denne kode i `loop` funktionen, lige efter linjen, hvor telemetrien sendes til den serielle port:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Håndter kommandoer

Din enhed skal håndtere en kommando fra serverkoden til styring af relæet. Den sendes som en anmodning om direkte metodekald.

## Opgave – håndter en anmodning om direkte metodekald

1. Tilføj følgende kode før `connectIoTHub` funktionen:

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

    Denne kode definerer en callback-metode, som IoT Hub-biblioteket kan kalde, når det modtager en anmodning om direkte metodekald. Den anmodede metode sendes i `method_name` parameteren. Funktionen udskriver den kaldte metode til den serielle port og tænder eller slukker derefter relæet afhængigt af metodenavnet.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Tilføj følgende kode nederst i `directMethodCallback` funktionen:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Anmodninger om direkte metodekald kræver et svar, og svaret består af to dele – et svar som tekst og en returkode. Denne kode opretter et resultat som følgende JSON-dokument:

    ```JSON
    {
        "Result": ""
    }
    ```

    Dette kopieres derefter til `response` parameteren, og størrelsen på dette svar angives i `response_size` parameteren. Denne kode returnerer derefter `IOTHUB_CLIENT_OK` for at vise, at metoden blev håndteret korrekt.

1. Tilslut callback-funktionen ved at tilføje følgende nederst i `connectIoTHub` funktionen:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funktionen `loop` vil kalde funktionen `IoTHubDeviceClient_LL_DoWork` for at behandle hændelser, der sendes af IoT Hub. Den kaldes kun hvert 10. sekund på grund af `delay`, hvilket betyder, at direkte metoder kun behandles hvert 10. sekund. For at gøre dette mere effektivt kan forsinkelsen på 10 sekunder implementeres som mange kortere forsinkelser, hvor der kaldes `IoTHubDeviceClient_LL_DoWork` hver gang. Tilføj følgende kode over `loop` funktionen for at gøre dette:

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

    Denne kode kører gentagne gange i en løkke og kalder `IoTHubDeviceClient_LL_DoWork` og venter 100 ms hver gang. Dette gentages så mange gange, som det er nødvendigt for at vente det tidsrum, der er angivet i  `delay_time` parameteren. Det betyder, at enheden højst venter 100 ms på at behandle anmodninger om direkte metodekald.

1. I `loop` funktionen skal du fjerne kaldet til `IoTHubDeviceClient_LL_DoWork`, og erstatte kaldet til `delay(10000)` med følgende for at kalde denne nye funktion:

    ```cpp
    work_delay(10000);
    ```

> 💁 Du kan finde denne kode i [koden/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) mappen.

😀 Dit program til jordfugtighedssensoren er forbundet med din IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->