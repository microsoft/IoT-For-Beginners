# Conecta tu dispositivo IoT a la nube - Wio Terminal

En esta parte de la lección, conectarás tu Wio Terminal a IoT Hub para enviar telemetría y recibir comandos.

## Conecta tu dispositivo a IoT Hub

El siguiente paso es conectar tu dispositivo a IoT Hub.

### Tarea: conectarse a IoT Hub

1. Abre el `soil-moisture-sensor` proyecto en VS Code

1. Abre el `platformio.ini` archivo. Elimina la dependencia de la biblioteca `knolleary/PubSubClient` . Se utilizaba para conectarse al bróker MQTT público y no es necesaria para conectarse a IoT Hub.

1. Agrega las siguientes dependencias de bibliotecas:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    La biblioteca `Seeed Arduino RTC` proporciona código para interactuar con un reloj en tiempo real en Wio Terminal, que se usa para llevar un registro de la hora. Las demás bibliotecas permiten que tu dispositivo IoT se conecte a IoT Hub.

1. Agrega lo siguiente al final del `platformio.ini` archivo:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Esto establece una marca del compilador necesaria al compilar el código de Arduino IoT Hub.

1. Abre el `config.h` archivo de encabezado. Elimina todas las configuraciones de MQTT y agrega la siguiente constante para la cadena de conexión del dispositivo:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Reemplaza `<connection string>` por la cadena de conexión de tu dispositivo que copiaste antes.

1. La conexión a IoT Hub utiliza un token basado en la hora. Esto significa que el dispositivo IoT necesita conocer la hora actual. A diferencia de los sistemas operativos como Windows, macOS o Linux, los microcontroladores no sincronizan automáticamente la hora actual a través de Internet. Esto significa que tendrás que agregar código para obtener la hora actual de un servidor [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Una vez obtenida la hora, se puede almacenar en un reloj en tiempo real de Wio Terminal, lo que permite consultar la hora correcta más adelante, siempre que el dispositivo no pierda la alimentación. Agrega un archivo nuevo llamado `ntp.h` con el siguiente código:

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

    Los detalles de este código quedan fuera del alcance de esta lección. Define una función llamada `initTime` que obtiene la hora actual de un servidor NTP y la utiliza para ajustar el reloj de Wio Terminal.

1. Abre el `main.cpp` archivo y elimina todo el código MQTT, incluido el archivo de encabezado `PubSubClient.h` , la declaración de la variable `PubSubClient` , los métodos `reconnectMQTTClient` y `createMQTTClient` , y cualquier llamada a estas variables y métodos. Este archivo solo debe contener código para conectarse a WiFi, obtener la humedad del suelo y crear un documento JSON con ella.

1. Agrega las siguientes directivas `#include` al principio del `main.cpp` archivo para incluir los archivos de encabezado de las bibliotecas de IoT Hub y para ajustar la hora:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Agrega la siguiente llamada al final de la función `setup` para ajustar la hora actual:

    ```cpp
    initTime();
    ```

1. Agrega la siguiente declaración de variable al principio del archivo, justo debajo de las directivas include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Esto declara un `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, un controlador de una conexión a IoT Hub.

1. Debajo, agrega el siguiente código:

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

    Esto declara una función de devolución de llamada que se ejecutará cuando cambie el estado de la conexión a IoT Hub, por ejemplo, al conectarse o desconectarse. El estado se envía al puerto serie.

1. Debajo, agrega una función para conectarse a IoT Hub:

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

    Este código inicializa el código de la biblioteca de IoT Hub y luego crea una conexión usando la cadena de conexión del archivo de encabezado `config.h` . Esta conexión se basa en MQTT. Si la conexión falla, se indica en el puerto serie; si ves este mensaje en la salida, comprueba la cadena de conexión. Por último, se configura la función de devolución de llamada para el estado de la conexión.

1. Llama a esta función en la función `setup` debajo de la llamada a `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Al igual que con el cliente MQTT, este código se ejecuta en un solo hilo, por lo que necesita tiempo para procesar los mensajes que envía el concentrador y los que se le envían. Agrega lo siguiente al principio de la función `loop` para hacerlo:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Compila y carga este código. Verás la conexión en el monitor serie:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    En la salida puedes ver que se obtiene la hora NTP y, a continuación, que se conecta el cliente del dispositivo. La conexión puede tardar unos segundos, así que es posible que veas la humedad del suelo en la salida mientras el dispositivo se conecta.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Enviar telemetría

Ahora que tu dispositivo está conectado, puedes enviar telemetría a IoT Hub en lugar de al bróker MQTT.

### Tarea: enviar telemetría

1. Agrega la siguiente función encima de la función `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Este código crea un mensaje de IoT Hub a partir de una cadena recibida como parámetro, lo envía al concentrador y luego libera el objeto del mensaje.

1. Llama a este código en la función `loop` , justo después de la línea que envía la telemetría al puerto serie:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Gestionar comandos

Tu dispositivo debe gestionar un comando del código del servidor para controlar el relé. Este se envía como una solicitud de método directo.

## Tarea: gestionar una solicitud de método directo

1. Agrega el siguiente código antes de la función `connectIoTHub` :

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

    Este código define un método de devolución de llamada que la biblioteca de IoT Hub puede invocar cuando recibe una solicitud de método directo. El método solicitado se envía en el parámetro `method_name` . Esta función imprime en el puerto serie el nombre del método invocado y luego enciende o apaga el relé según el nombre del método.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Agrega el siguiente código al final de la función `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Las solicitudes de método directo necesitan una respuesta, que consta de dos partes: una respuesta en forma de texto y un código de retorno. Este código creará un resultado como el siguiente documento JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Luego se copia en el parámetro `response` y el tamaño de esta respuesta se establece en el parámetro `response_size` . A continuación, este código devuelve `IOTHUB_CLIENT_OK` para indicar que el método se gestionó correctamente.

1. Conecta la función de devolución de llamada agregando lo siguiente al final de la función `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. La función `loop` llamará a la función `IoTHubDeviceClient_LL_DoWork` para procesar los eventos enviados por IoT Hub. Esto solo se ejecuta cada 10 segundos debido a `delay`, lo que significa que los métodos directos solo se procesan cada 10 segundos. Para mejorar la eficiencia, el retraso de 10 segundos se puede implementar como varios retrasos más cortos, llamando a `IoTHubDeviceClient_LL_DoWork` cada vez. Para hacerlo, agrega el siguiente código encima de la función `loop` :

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

    Este código ejecutará un bucle repetidamente, llamando a `IoTHubDeviceClient_LL_DoWork` y esperando 100 ms cada vez. Lo hará tantas veces como sea necesario para esperar el tiempo indicado en el parámetro  `delay_time` . Esto significa que el dispositivo esperará como máximo 100 ms para procesar las solicitudes de método directo.

1. En la función `loop` , elimina la llamada a `IoTHubDeviceClient_LL_DoWork`y reemplaza la llamada a `delay(10000)` por lo siguiente para llamar a esta nueva función:

    ```cpp
    work_delay(10000);
    ```

> 💁 Puedes encontrar este código en la carpeta [de código/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 El programa del sensor de humedad del suelo está conectado a IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->