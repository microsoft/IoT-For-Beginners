# Koble IoT-enheten din til skyen – Wio Terminal

I denne delen av leksjonen kobler du Wio Terminal til IoT Hub for å sende telemetri og motta kommandoer.

## Koble enheten til IoT Hub

Neste trinn er å koble enheten til IoT Hub.

### Oppgave – koble til IoT Hub

1. Åpne `soil-moisture-sensor` prosjektet i VS Code

1. Åpne `platformio.ini` filen. Fjern `knolleary/PubSubClient` biblioteksavhengigheten. Denne ble brukt til å koble til den offentlige MQTT-megleren, og er ikke nødvendig for å koble til IoT Hub.

1. Legg til følgende biblioteksavhengigheter:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Biblioteket `Seeed Arduino RTC` gir kode for å samhandle med en sanntidsklokke i Wio Terminal, som brukes til å holde styr på tiden. De øvrige bibliotekene gjør at IoT-enheten kan koble til IoT Hub.

1. Legg til følgende nederst i `platformio.ini` filen:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Dette angir et kompilatorflagg som er nødvendig når Arduino IoT Hub-koden kompileres.

1. Åpne `config.h` headerfilen. Fjern alle MQTT-innstillingene, og legg til følgende konstant for enhetens tilkoblingsstreng:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Erstatt `<connection string>` med tilkoblingsstrengen for enheten som du kopierte tidligere.

1. Tilkoblingen til IoT Hub bruker et tidsbasert token. Det betyr at IoT-enheten må vite hva klokken er. I motsetning til operativsystemer som Windows, macOS eller Linux synkroniserer ikke mikrokontrollere automatisk tiden over Internett. Derfor må du legge til kode for å hente gjeldende tid fra en [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. Når tiden er hentet, kan den lagres i en sanntidsklokke i Wio Terminal, slik at riktig tid kan hentes senere, forutsatt at enheten ikke mister strømmen. Legg til en ny fil som heter `ntp.h` med følgende kode:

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

    Detaljene i denne koden er utenfor rammen av denne leksjonen. Den definerer en funksjon som heter `initTime` som henter gjeldende tid fra en NTP-server og bruker den til å stille klokken på Wio Terminal.

1. Åpne `main.cpp` filen og fjern all MQTT-kode, inkludert `PubSubClient.h` headerfilen, deklarasjonen av `PubSubClient` variabelen, `reconnectMQTTClient` og `createMQTTClient` metodene, samt alle kall til disse variablene og metodene. Denne filen skal bare inneholde kode for å koble til Wi-Fi, hente jordfuktigheten og opprette et JSON-dokument med den.

1. Legg til følgende `#include` direktiver øverst i `main.cpp` filen for å inkludere headerfiler for IoT Hub-bibliotekene og for å stille inn tiden:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Legg til følgende funksjonskall nederst i `setup` funksjonen for å stille inn gjeldende tid:

    ```cpp
    initTime();
    ```

1. Legg til følgende variabeldeklarasjon øverst i filen, rett under include-direktivene:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Dette deklarerer en `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, et håndtak til en tilkobling til IoT Hub.

1. Legg til følgende kode nedenfor:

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

    Dette definerer en tilbakekallsfunksjon som kalles når tilkoblingen til IoT Hub endrer status, for eksempel når den kobles til eller fra. Statusen sendes til den serielle porten.

1. Legg til en funksjon for å koble til IoT Hub nedenfor:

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

    Denne koden initialiserer IoT Hub-bibliotekskoden og oppretter deretter en tilkobling ved hjelp av tilkoblingsstrengen i `config.h` headerfilen. Denne tilkoblingen bruker MQTT. Hvis tilkoblingen mislykkes, sendes dette til den serielle porten – hvis du ser dette i utdataene, kontrollerer du tilkoblingsstrengen. Til slutt settes tilbakekallingen for tilkoblingsstatus opp.

1. Kall denne funksjonen i `setup` funksjonen, etter kallet til `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Akkurat som med MQTT-klienten kjører denne koden i én enkelt tråd, så den trenger tid til å behandle meldinger som sendes fra huben og til huben. Legg til følgende øverst i `loop` funksjonen for å gjøre dette:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Bygg og last opp denne koden. Du vil se tilkoblingen i den serielle monitoren:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    I utdataene kan du se at NTP-tiden hentes, etterfulgt av at enhetsklienten kobler til. Det kan ta noen sekunder å koble til, så du kan se jordfuktigheten i utdataene mens enheten kobler til.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Send telemetri

Nå som enheten er tilkoblet, kan du sende telemetri til IoT Hub i stedet for MQTT-megleren.

### Oppgave – send telemetri

1. Legg til følgende funksjon over `setup` funksjonen:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Denne koden oppretter en IoT Hub-melding fra en streng som sendes inn som parameter, sender den til huben og rydder deretter opp meldingsobjektet.

1. Kall denne koden i `loop` funksjonen, rett etter linjen der telemetrien sendes til den serielle porten:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Håndter kommandoer

Enheten må håndtere en kommando fra serverkoden for å styre reléet. Denne sendes som en direkte metodeforespørsel.

## Oppgave – håndter en direkte metodeforespørsel

1. Legg til følgende kode før `connectIoTHub` funksjonen:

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

    Denne koden definerer en tilbakekallingsmetode som IoT Hub-biblioteket kan kalle når det mottar en direkte metodeforespørsel. Metoden det spørres om, sendes i parameteren `method_name` . Denne funksjonen skriver ut metoden som kalles, til den serielle porten, og slår deretter reléet av eller på, avhengig av metodenavnet.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Legg til følgende kode nederst i `directMethodCallback` funksjonen:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Direkte metodeforespørsler krever et svar, og svaret består av to deler – et svar som tekst og en returkode. Denne koden oppretter et resultat som følgende JSON-dokument:

    ```JSON
    {
        "Result": ""
    }
    ```

    Dette kopieres deretter til `response` parameteren, og størrelsen på dette svaret angis i `response_size` parameteren. Denne koden returnerer deretter `IOTHUB_CLIENT_OK` for å vise at metoden ble håndtert riktig.

1. Koble til tilbakekallingen ved å legge til følgende nederst i `connectIoTHub` funksjonen:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funksjonen `loop` kaller funksjonen `IoTHubDeviceClient_LL_DoWork` for å behandle hendelser som sendes fra IoT Hub. Denne kalles bare hvert 10. sekund på grunn av `delay`, noe som betyr at direkte metoder bare behandles hvert 10. sekund. For å gjøre dette mer effektivt kan forsinkelsen på 10 sekunder deles opp i mange kortere forsinkelser, og `IoTHubDeviceClient_LL_DoWork` kalles hver gang. Legg til følgende kode over `loop` funksjonen for å gjøre dette:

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

    Denne koden kjører i en løkke og kaller `IoTHubDeviceClient_LL_DoWork` og venter i 100 ms hver gang. Dette gjentas så mange ganger som nødvendig for å vente så lenge som angitt i  `delay_time` parameteren. Det betyr at enheten venter maksimalt 100 ms før den behandler direkte metodeforespørsler.

1. I `loop` funksjonen fjerner du kallet til `IoTHubDeviceClient_LL_DoWork`og erstatter `delay(10000)` kallet med følgende for å kalle denne nye funksjonen:

    ```cpp
    work_delay(10000);
    ```

> 💁 Du finner denne koden i [kode/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) mappen.

😀 Programmet for jordfuktighetssensoren er koblet til IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->