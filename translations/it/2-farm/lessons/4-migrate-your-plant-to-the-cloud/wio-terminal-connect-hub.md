# Connettere il dispositivo IoT al cloud - Wio Terminal

In questa parte della lezione collegherai Wio Terminal all'hub IoT, per inviare dati di telemetria e ricevere comandi.

## Connettere il dispositivo all'hub IoT

Il passo successivo consiste nel connettere il dispositivo all'hub IoT.

### Attività: connettersi all'hub IoT

1. Apri il `soil-moisture-sensor` progetto in VS Code

1. Apri il `platformio.ini` file. Rimuovi la `knolleary/PubSubClient` dipendenza dalla libreria. Questa serviva per connettersi al broker MQTT pubblico e non è necessaria per connettersi all'hub IoT.

1. Aggiungi le seguenti dipendenze della libreria:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    La `Seeed Arduino RTC` libreria fornisce il codice per interagire con un orologio in tempo reale su Wio Terminal, usato per tenere traccia dell'ora. Le librerie rimanenti consentono al dispositivo IoT di connettersi all'hub IoT.

1. Aggiungi quanto segue in fondo al `platformio.ini` file:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Imposta un flag del compilatore necessario per compilare il codice Arduino IoT Hub.

1. Apri il `config.h` file header. Rimuovi tutte le impostazioni MQTT e aggiungi la seguente costante per la stringa di connessione del dispositivo:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Sostituisci `<connection string>` con la stringa di connessione del dispositivo che hai copiato in precedenza.

1. La connessione all'hub IoT usa un token basato sull'ora. Ciò significa che il dispositivo IoT deve conoscere l'ora corrente. A differenza di sistemi operativi come Windows, macOS o Linux, i microcontrollori non sincronizzano automaticamente l'ora corrente tramite Internet. Dovrai quindi aggiungere del codice per ottenere l'ora corrente da un [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. Dopo aver recuperato l'ora, questa può essere memorizzata nell'orologio in tempo reale di Wio Terminal, in modo da poter richiedere l'ora corretta in un secondo momento, supponendo che il dispositivo non perda alimentazione. Aggiungi un nuovo file chiamato `ntp.h` con il codice seguente:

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

    I dettagli di questo codice esulano dall'ambito di questa lezione. Definisce una funzione chiamata `initTime` che recupera l'ora corrente da un server NTP e la usa per impostare l'orologio su Wio Terminal.

1. Apri il `main.cpp` file e rimuovi tutto il codice MQTT, compresi il `PubSubClient.h` file header, la dichiarazione della variabile `PubSubClient` , la `reconnectMQTTClient` e i `createMQTTClient` metodi, nonché tutte le chiamate a queste variabili e metodi. Questo file deve contenere solo il codice per connettersi al Wi-Fi, ottenere l'umidità del terreno e creare un documento JSON che la contenga.

1. Aggiungi le seguenti `#include` direttive all'inizio del `main.cpp` file per includere i file header delle librerie IoT Hub e per impostare l'ora:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Aggiungi la seguente chiamata alla fine della `setup` funzione per impostare l'ora corrente:

    ```cpp
    initTime();
    ```

1. Aggiungi la seguente dichiarazione di variabile all'inizio del file, subito dopo le direttive include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Dichiara un `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, un handle per una connessione all'hub IoT.

1. Subito sotto, aggiungi il seguente codice:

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

    Dichiara una funzione di callback che verrà chiamata quando lo stato della connessione all'hub IoT cambia, ad esempio durante la connessione o la disconnessione. Lo stato viene inviato alla porta seriale.

1. Subito sotto, aggiungi una funzione per connettersi all'hub IoT:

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

    Questo codice inizializza il codice della libreria IoT Hub, quindi crea una connessione usando la stringa di connessione nel `config.h` file header. La connessione si basa su MQTT. Se la connessione non riesce, l'errore viene inviato alla porta seriale: se lo vedi nell'output, controlla la stringa di connessione. Infine, viene configurato il callback per lo stato della connessione.

1. Chiama questa funzione nella `setup` funzione, sotto la chiamata a `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Come per il client MQTT, questo codice viene eseguito in un singolo thread, quindi ha bisogno di tempo per elaborare i messaggi inviati dall'hub e quelli inviati all'hub. Aggiungi quanto segue all'inizio della `loop` funzione per farlo:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Compila e carica questo codice. Vedrai la connessione nel monitor seriale:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Nell'output puoi vedere che viene recuperata l'ora NTP, seguito dalla connessione del client del dispositivo. La connessione può richiedere alcuni secondi, quindi durante la connessione del dispositivo potresti vedere nell'output l'umidità del terreno.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Inviare dati di telemetria

Ora che il dispositivo è connesso, puoi inviare dati di telemetria all'hub IoT invece che al broker MQTT.

### Attività: inviare dati di telemetria

1. Aggiungi la seguente funzione sopra la `setup` funzione:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Questo codice crea un messaggio IoT Hub da una stringa passata come parametro, lo invia all'hub e infine libera l'oggetto messaggio.

1. Chiama questo codice nella `loop` funzione, subito dopo la riga in cui i dati di telemetria vengono inviati alla porta seriale:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Gestire i comandi

Il dispositivo deve gestire un comando inviato dal codice del server per controllare il relè. Il comando viene inviato come richiesta di metodo diretto.

## Attività: gestire una richiesta di metodo diretto

1. Aggiungi il seguente codice prima della `connectIoTHub` funzione:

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

    Questo codice definisce un metodo di callback che la libreria IoT Hub può chiamare quando riceve una richiesta di metodo diretto. Il metodo richiesto viene passato nel parametro `method_name` Questo codice stampa il metodo chiamato sulla porta seriale, quindi attiva o disattiva il relè a seconda del nome del metodo.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Aggiungi il seguente codice alla fine della `directMethodCallback` funzione:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Le richieste di metodo diretto richiedono una risposta, composta da due parti: una risposta testuale e un codice di ritorno. Questo codice crea un risultato nel formato del seguente documento JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Il risultato viene quindi copiato nel parametro `response` e la dimensione di questa risposta viene impostata nel parametro `response_size` Questo codice restituisce quindi `IOTHUB_CLIENT_OK` per indicare che il metodo è stato gestito correttamente.

1. Collega il callback aggiungendo quanto segue alla fine della `connectIoTHub` funzione:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. La funzione `loop` chiamerà la funzione `IoTHubDeviceClient_LL_DoWork` per elaborare gli eventi inviati dall'hub IoT. Viene chiamata solo ogni 10 secondi a causa di `delay`, il che significa che i metodi diretti vengono elaborati solo ogni 10 secondi. Per rendere il processo più efficiente, il ritardo di 10 secondi può essere suddiviso in numerosi ritardi più brevi, chiamando `IoTHubDeviceClient_LL_DoWork` ogni volta. Per farlo, aggiungi il seguente codice sopra la `loop` funzione:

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

    Questo codice esegue un ciclo ripetutamente, chiamando `IoTHubDeviceClient_LL_DoWork` e attendendo 100 ms a ogni iterazione. Ripeterà l'operazione tutte le volte necessarie per attendere il tempo specificato nel parametro  `delay_time` Ciò significa che il dispositivo attende al massimo 100 ms prima di elaborare le richieste di metodo diretto.

1. Nella funzione `loop` rimuovi la chiamata a `IoTHubDeviceClient_LL_DoWork`e sostituisci la chiamata a `delay(10000)` con quanto segue, per chiamare questa nuova funzione:

    ```cpp
    work_delay(10000);
    ```

> 💁 Puoi trovare questo codice nella cartella [del codice/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Il programma del sensore di umidità del terreno è connesso all'hub IoT!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->