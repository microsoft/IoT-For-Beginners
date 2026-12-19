# Verbinden Sie Ihr IoT-Gerät mit der Cloud – Wio Terminal

In diesem Teil der Lektion verbinden Sie Ihr Wio Terminal mit Ihrem IoT Hub, um Telemetriedaten zu senden und Befehle zu empfangen.

## Gerät mit IoT Hub verbinden

Der nächste Schritt besteht darin, Ihr Gerät mit IoT Hub zu verbinden.

### Aufgabe – Mit IoT Hub verbinden

1. Öffnen Sie das `soil-moisture-sensor` Projekt in VS Code

1. Öffnen Sie die `platformio.ini` Datei. Entfernen Sie die `knolleary/PubSubClient` Bibliotheksabhängigkeit. Sie wurde verwendet, um eine Verbindung zum öffentlichen MQTT-Broker herzustellen, und wird für die Verbindung mit IoT Hub nicht benötigt.

1. Fügen Sie die folgenden Bibliotheksabhängigkeiten hinzu:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Die `Seeed Arduino RTC` Bibliothek stellt Code für die Interaktion mit einer Echtzeituhr im Wio Terminal bereit, die zur Zeiterfassung verwendet wird. Die übrigen Bibliotheken ermöglichen Ihrem IoT-Gerät die Verbindung mit IoT Hub.

1. Fügen Sie Folgendes am Ende der `platformio.ini` Datei hinzu:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Dadurch wird ein Compiler-Flag gesetzt, das beim Kompilieren des Arduino-IoT-Hub-Codes benötigt wird.

1. Öffnen Sie die `config.h` Headerdatei. Entfernen Sie alle MQTT-Einstellungen und fügen Sie die folgende Konstante für die Geräteverbindungszeichenfolge hinzu:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Ersetzen Sie `<connection string>` durch die zuvor kopierte Verbindungszeichenfolge für Ihr Gerät.

1. Für die Verbindung mit IoT Hub wird ein zeitbasiertes Token verwendet. Das bedeutet, dass das IoT-Gerät die aktuelle Uhrzeit kennen muss. Anders als Betriebssysteme wie Windows, macOS oder Linux synchronisieren Mikrocontroller die aktuelle Uhrzeit nicht automatisch über das Internet. Daher müssen Sie Code hinzufügen, um die aktuelle Uhrzeit von einem [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) Server abzurufen. Nachdem die Uhrzeit abgerufen wurde, kann sie in einer Echtzeituhr im Wio Terminal gespeichert werden, sodass die korrekte Uhrzeit zu einem späteren Zeitpunkt abgefragt werden kann, sofern das Gerät nicht ausgeschaltet wird. Fügen Sie eine neue Datei mit dem Namen `ntp.h` hinzu, die folgenden Code enthält:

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

    Die Details dieses Codes gehen über den Umfang dieser Lektion hinaus. Er definiert eine Funktion namens `initTime` die die aktuelle Uhrzeit von einem NTP-Server abruft und damit die Uhr im Wio Terminal einstellt.

1. Öffnen Sie die `main.cpp` Datei und entfernen Sie den gesamten MQTT-Code, einschließlich der `PubSubClient.h` Headerdatei, der Deklaration der `PubSubClient` Variablen, der `reconnectMQTTClient` und `createMQTTClient` Methoden sowie aller Aufrufe dieser Variablen und Methoden. Diese Datei sollte nur Code enthalten, der eine Verbindung mit WLAN herstellt, die Bodenfeuchtigkeit ermittelt und daraus ein JSON-Dokument erstellt.

1. Fügen Sie die folgenden `#include` Direktiven am Anfang der `main.cpp` Datei hinzu, um Headerdateien für die IoT-Hub-Bibliotheken und zum Einstellen der Uhrzeit einzubinden:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Fügen Sie den folgenden Aufruf am Ende der `setup` Funktion hinzu, um die aktuelle Uhrzeit einzustellen:

    ```cpp
    initTime();
    ```

1. Fügen Sie die folgende Variablendeklaration am Anfang der Datei direkt unter den Include-Direktiven hinzu:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Dadurch wird ein `IOTHUB_DEVICE_CLIENT_LL_HANDLE`deklariert, ein Handle für eine Verbindung mit IoT Hub.

1. Fügen Sie darunter den folgenden Code hinzu:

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

    Dadurch wird eine Callback-Funktion deklariert, die aufgerufen wird, wenn sich der Status der Verbindung mit IoT Hub ändert, beispielsweise beim Verbinden oder Trennen. Der Status wird an den seriellen Port gesendet.

1. Fügen Sie darunter eine Funktion hinzu, um eine Verbindung mit IoT Hub herzustellen:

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

    Dieser Code initialisiert den IoT-Hub-Bibliothekscode und stellt anschließend mithilfe der Verbindungszeichenfolge in der `config.h` Headerdatei eine Verbindung her. Diese Verbindung basiert auf MQTT. Schlägt die Verbindung fehl, wird dies an den seriellen Port gesendet. Wenn Sie diese Meldung in der Ausgabe sehen, überprüfen Sie die Verbindungszeichenfolge. Schließlich wird der Callback für den Verbindungsstatus eingerichtet.

1. Rufen Sie diese Funktion in der `setup` Funktion unterhalb des Aufrufs von `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Wie beim MQTT-Client wird dieser Code in einem einzelnen Thread ausgeführt. Daher muss ihm Zeit gegeben werden, Nachrichten zu verarbeiten, die vom Hub gesendet oder an den Hub gesendet werden. Fügen Sie dazu Folgendes am Anfang der `loop` Funktion hinzu:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Erstellen Sie diesen Code und laden Sie ihn hoch. Im seriellen Monitor wird die Verbindung angezeigt:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    In der Ausgabe sehen Sie, wie zuerst die NTP-Uhrzeit abgerufen wird und anschließend der Geräteclient eine Verbindung herstellt. Die Verbindung kann einige Sekunden dauern. Während das Gerät eine Verbindung herstellt, wird daher möglicherweise die Bodenfeuchtigkeit in der Ausgabe angezeigt.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Telemetriedaten senden

Nachdem Ihr Gerät nun verbunden ist, können Sie Telemetriedaten an IoT Hub statt an den MQTT-Broker senden.

### Aufgabe – Telemetriedaten senden

1. Fügen Sie die folgende Funktion oberhalb der `setup` Funktion hinzu:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Dieser Code erstellt aus einer als Parameter übergebenen Zeichenfolge eine IoT-Hub-Nachricht, sendet sie an den Hub und bereinigt anschließend das Nachrichtenobjekt.

1. Rufen Sie diesen Code in der `loop` Funktion direkt nach der Zeile auf, in der die Telemetriedaten an den seriellen Port gesendet werden:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Befehle verarbeiten

Ihr Gerät muss einen Befehl vom Servercode verarbeiten, um das Relais zu steuern. Dieser wird als direkte Methodenanforderung gesendet.

## Aufgabe – Direkte Methodenanforderung verarbeiten

1. Fügen Sie den folgenden Code vor der `connectIoTHub` Funktion hinzu:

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

    Dieser Code definiert eine Callback-Methode, die von der IoT-Hub-Bibliothek aufgerufen werden kann, wenn sie eine direkte Methodenanforderung empfängt. Die angeforderte Methode wird im Parameter `method_name` übergeben. Diese Funktion gibt den aufgerufenen Methodennamen an den seriellen Port aus und schaltet dann je nach Methodenname das Relais ein oder aus.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Fügen Sie den folgenden Code am Ende der `directMethodCallback` Funktion hinzu:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Direkte Methodenanforderungen benötigen eine Antwort, die aus zwei Teilen besteht: einer Textantwort und einem Rückgabecode. Dieser Code erstellt das folgende JSON-Dokument als Ergebnis:

    ```JSON
    {
        "Result": ""
    }
    ```

    Dieses wird dann in den Parameter `response` kopiert, und die Größe dieser Antwort wird im Parameter `response_size` festgelegt. Anschließend gibt dieser Code `IOTHUB_CLIENT_OK` zurück, um anzuzeigen, dass die Methode korrekt verarbeitet wurde.

1. Binden Sie den Callback ein, indem Sie Folgendes am Ende der `connectIoTHub` Funktion hinzufügen:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Die `loop` Funktion ruft die `IoTHubDeviceClient_LL_DoWork` Funktion auf, um von IoT Hub gesendete Ereignisse zu verarbeiten. Aufgrund der `delay`, wird sie nur alle 10 Sekunden aufgerufen. Das bedeutet, dass direkte Methoden nur alle 10 Sekunden verarbeitet werden. Um dies effizienter zu gestalten, kann die Verzögerung von 10 Sekunden in viele kürzere Verzögerungen aufgeteilt werden, wobei jedes Mal `IoTHubDeviceClient_LL_DoWork` aufgerufen wird. Fügen Sie dazu den folgenden Code oberhalb der `loop` Funktion hinzu:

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

    Dieser Code durchläuft wiederholt eine Schleife, ruft `IoTHubDeviceClient_LL_DoWork` auf und wartet jedes Mal 100 ms. Dies wird so oft wiederholt, bis die im Parameter  `delay_time` angegebene Zeitspanne abgelaufen ist. Dadurch wartet das Gerät höchstens 100 ms, bevor es direkte Methodenanforderungen verarbeitet.

1. Entfernen Sie in der `loop` Funktion den Aufruf von `IoTHubDeviceClient_LL_DoWork`und ersetzen Sie den Aufruf von `delay(10000)` durch Folgendes, um diese neue Funktion aufzurufen:

    ```cpp
    work_delay(10000);
    ```

> 💁 Sie finden diesen Code im [Code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) Ordner.

😀 Ihr Programm für den Bodenfeuchtigkeitssensor ist mit Ihrem IoT Hub verbunden!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->