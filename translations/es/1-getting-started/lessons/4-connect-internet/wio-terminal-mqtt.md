# Controla tu luz nocturna por Internet - Wio Terminal

El dispositivo IoT debe programarse para comunicarse con *test.mosquitto.org* mediante MQTT para enviar valores de telemetría con la lectura del sensor de luz y recibir comandos para controlar el LED.

En esta parte de la lección, conectarás tu Wio Terminal a un agente MQTT.

## Instalar las bibliotecas Arduino de WiFi y MQTT

Para comunicarte con el agente MQTT, debes instalar algunas bibliotecas Arduino para usar el chip WiFi del Wio Terminal y comunicarte mediante MQTT. Al desarrollar para dispositivos Arduino, puedes usar una amplia variedad de bibliotecas que contienen código de código abierto e implementan una gran variedad de funciones. Seeed publica bibliotecas para el Wio Terminal que le permiten comunicarse por WiFi. Otros desarrolladores han publicado bibliotecas para comunicarse con agentes MQTT, y las usarás con tu dispositivo.

Estas bibliotecas se proporcionan como código fuente que puede importarse automáticamente a PlatformIO y compilarse para tu dispositivo. De esta manera, las bibliotecas Arduino funcionarán en cualquier dispositivo compatible con el framework Arduino, siempre que el dispositivo cuente con el hardware específico que requiera la biblioteca. Algunas bibliotecas, como las bibliotecas WiFi de Seeed, son específicas para cierto hardware.

Las bibliotecas se pueden instalar globalmente y compilar cuando sea necesario, o instalar en un proyecto específico. Para esta tarea, las bibliotecas se instalarán en el proyecto.

✅ Puedes obtener más información sobre la administración de bibliotecas y cómo encontrarlas e instalarlas en la [documentación de bibliotecas de PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Tarea: instalar las bibliotecas Arduino de WiFi y MQTT

Instala las bibliotecas Arduino.

1. Abre el proyecto de la luz nocturna en VS Code.

1. Añade lo siguiente al final del `platformio.ini` archivo:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Esto importa las bibliotecas WiFi de Seeed. La `@ <number>` sintaxis hace referencia a un número de versión específico de la biblioteca.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Añade lo siguiente al `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Esto importa [PubSubClient](https://github.com/knolleary/pubsubclient), un cliente MQTT para Arduino

## Conectarse a WiFi

Ahora se puede conectar el Wio Terminal a WiFi.

### Tarea: conectarse a WiFi

Conecta el Wio Terminal a WiFi.

1. Crea un archivo nuevo en la `src` carpeta llamado `config.h`. Puedes hacerlo seleccionando la `src` carpeta o el `main.cpp` archivo que contiene y seleccionando el botón **Nuevo archivo** en el explorador. Este botón solo aparece cuando el cursor está sobre el explorador.

    ![El botón Nuevo archivo](../../../../../translated_images/es/vscode-new-file-button.182702340fe6723c.webp)

1. Añade el siguiente código a este archivo para definir constantes con tus credenciales de WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Sustituye `<SSID>` por el SSID de tu red WiFi. Sustituye `<PASSWORD>` por tu contraseña de WiFi.

1. Abre el `main.cpp` archivo

1. Añade las siguientes `#include` directivas al principio del archivo:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Esto incluye los archivos de encabezado de las bibliotecas que añadiste antes, además del archivo de encabezado de configuración. Estos archivos de encabezado son necesarios para indicarle a PlatformIO que incorpore el código de las bibliotecas. Si no incluyes explícitamente estos archivos de encabezado, parte del código no se compilará y se producirán errores del compilador.

1. Añade el siguiente código encima de la `setup` función:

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

    Este código itera mientras el dispositivo no esté conectado a WiFi e intenta conectarse usando el SSID y la contraseña del archivo de encabezado de configuración.

1. Añade una llamada a esta función al final de la `setup` función, después de configurar los pines.

    ```cpp
    connectWiFi();
    ```

1. Carga este código en tu dispositivo para comprobar que la conexión WiFi funciona. Deberías ver esto en el monitor serie.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Conectarse a MQTT

Una vez que el Wio Terminal esté conectado a WiFi, podrá conectarse al agente MQTT.

### Tarea: conectarse a MQTT

Conéctate al agente MQTT.

1. Añade el siguiente código al final del `config.h` archivo para definir los datos de conexión del agente MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Sustituye `<ID>` por un ID único que se usará como nombre del cliente de este dispositivo y, más adelante, para los temas a los que este dispositivo publica y se suscribe. El agente *test.mosquitto.org* es público y lo utilizan muchas personas, incluidos otros estudiantes que realizan esta tarea. Tener un nombre de cliente MQTT y nombres de temas únicos garantiza que tu código no entre en conflicto con el de otras personas. También necesitarás este ID al crear el código del servidor más adelante en esta tarea.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Abre el `main.cpp` archivo y añade el siguiente código debajo de la `connectWiFi` función y encima de la `setup` función:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Este código crea un cliente WiFi usando las bibliotecas WiFi del Wio Terminal y lo utiliza para crear un cliente MQTT.

1. Debajo de este código, añade lo siguiente:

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

    Esta función comprueba la conexión con el agente MQTT y se vuelve a conectar si no está conectado. Mientras no haya conexión, itera continuamente e intenta conectarse usando el nombre de cliente único definido en el archivo de encabezado de configuración.

    If the connection fails, it retries after 5 seconds.

1. Añade el siguiente código debajo de la `reconnectMQTTClient` función:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Este código configura el agente MQTT para el cliente y también establece la función de devolución de llamada que se ejecuta al recibir un mensaje. Después, intenta conectarse al agente.

1. Llama a la `createMQTTClient` función dentro de la `setup` función, después de que se haya conectado a WiFi.

1. Sustituye toda la `loop` función por lo siguiente:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Este código comienza volviéndose a conectar al agente MQTT. Estas conexiones pueden interrumpirse fácilmente, por lo que conviene comprobarlas con regularidad y volver a conectarse si es necesario. Luego, llama al `loop` método del cliente MQTT para procesar los mensajes entrantes sobre el tema al que está suscrito. Esta aplicación es de un solo hilo, por lo que no se pueden recibir mensajes en un hilo en segundo plano; por lo tanto, es necesario dedicar tiempo del hilo principal a procesar los mensajes que estén esperando en la conexión de red.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Carga el código en tu Wio Terminal y usa el monitor serie para ver cómo el dispositivo se conecta a WiFi y MQTT.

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

> 💁 Puedes encontrar este código en la carpeta [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Has conectado correctamente tu dispositivo a un agente MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->