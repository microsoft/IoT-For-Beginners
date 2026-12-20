# Conecta tu dispositivo a Internet

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-4.7344e074ea68fa54.webp)

> Resumen visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

Esta lección se impartió como parte de la [serie Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lección se impartió en 2 videos: una lección de 1 hora y una sesión de preguntas y respuestas de 1 hora para profundizar en partes de la lección y responder preguntas.

[![Lección 4: Conecta tu dispositivo a Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lección 4: Conecta tu dispositivo a Internet: sesión de preguntas y respuestas](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Haz clic en las imágenes de arriba para ver los videos

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introducción

La **I** de IoT significa **Internet** : la conectividad y los servicios en la nube que habilitan muchas de las funciones de los dispositivos IoT, desde recopilar mediciones de los sensores conectados al dispositivo hasta enviar mensajes para controlar los actuadores. Los dispositivos IoT suelen conectarse a un único servicio IoT en la nube mediante un protocolo de comunicación estándar, y ese servicio se conecta al resto de la aplicación IoT, desde servicios de IA para tomar decisiones inteligentes a partir de los datos hasta aplicaciones web para el control o la generación de informes.

> 🎓 Los datos recopilados de los sensores y enviados a la nube se llaman telemetría.

Los dispositivos IoT pueden recibir mensajes de la nube. A menudo, los mensajes contienen comandos, es decir, instrucciones para realizar una acción, ya sea internamente (como reiniciar o actualizar el firmware)o mediante un actuador (como encender una luz).

En esta lección se presentan algunos de los protocolos de comunicación que los dispositivos IoT pueden usar para conectarse a la nube y los tipos de datos que podrían enviar o recibir. También practicarás con ambos aspectos: añadirás control por Internet a tu luz nocturna y trasladarás la lógica de control del LED a código de «servidor» que se ejecuta localmente.

En esta lección veremos:

* [Protocolos de comunicación](#communication-protocols)
* [Protocolo de transporte de telemetría mediante colas de mensajes (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetría](#telemetry)
* [Comandos](#commands)

## Protocolos de comunicación

Hay varios protocolos de comunicación populares que usan los dispositivos IoT para comunicarse con Internet. Los más populares se basan en la mensajería de publicación//suscripción mediante algún tipo de intermediario. Los dispositivos IoT se conectan al intermediario, publican telemetría y se suscriben a los comandos. Los servicios en la nube también se conectan al intermediario, se suscriben a todos los mensajes de telemetría y publican comandos para dispositivos específicos o grupos de dispositivos.

![Los dispositivos IoT se conectan a un intermediario, publican telemetría y se suscriben a comandos. Los servicios en la nube se conectan al intermediario, se suscriben a toda la telemetría y envían comandos a dispositivos específicos.](../../../../../translated_images/es/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT es el protocolo de comunicación más popular para dispositivos IoT y se trata en esta lección. Otros protocolos incluyen AMQP y HTTP/HTTPS.

## Protocolo de transporte de telemetría mediante colas de mensajes (MQTT)

[MQTT](http://mqtt.org) es un protocolo de mensajería ligero y de estándar abierto que permite enviar mensajes entre dispositivos. Se diseñó en 1999 para supervisar oleoductos y, 15 años más tarde, IBM lo publicó como estándar abierto.

MQTT tiene un único intermediario y varios clientes. Todos los clientes se conectan al intermediario, que dirige los mensajes a los clientes correspondientes. Los mensajes se enrutan mediante temas con nombre, en lugar de enviarse directamente a un cliente individual. Un cliente puede publicar en un tema y todos los clientes suscritos a ese tema recibirán el mensaje.

![Dispositivo IoT que publica telemetría en el /tema de telemetría, y servicio en la nube suscrito a ese tema](../../../../../translated_images/es/mqtt.cbf7f21d9adc3e17.webp)

✅ Investiga un poco. Si tienes muchos dispositivos IoT, ¿cómo puedes asegurarte de que tu intermediario MQTT pueda gestionar todos los mensajes?

### Conecta tu dispositivo IoT a MQTT

El primer paso para añadir control por Internet a tu luz nocturna es conectarla a un intermediario MQTT.

#### Tarea

Conecta tu dispositivo a un intermediario MQTT.

En esta parte de la lección, conectarás tu luz nocturna IoT a Internet para poder controlarla de forma remota. Más adelante en esta lección, tu dispositivo IoT enviará un mensaje de telemetría por MQTT a un intermediario MQTT público con el nivel de luz. Parte de un código de servidor que escribirás recogerá ese mensaje. El código comprobará el nivel de luz y enviará un mensaje de comando al dispositivo para indicarle que encienda o apague el LED.

Un caso de uso real para este tipo de configuración podría ser recopilar datos de varios sensores de luz antes de decidir si se encienden las luces en un lugar con muchas luces, como un estadio. Esto podría evitar que se encendieran las luces si una nube o un pájaro tapara un solo sensor, mientras que los demás sensores detectaran suficiente luz.

✅ ¿Qué otras situaciones requerirían evaluar los datos de varios sensores antes de enviar comandos?

En lugar de ocuparte de las complejidades de configurar un intermediario MQTT como parte de esta tarea, puedes usar un servidor de prueba público que ejecuta [Eclipse Mosquitto](https://www.mosquitto.org), un intermediario MQTT de código abierto. Este intermediario de prueba está disponible públicamente en [test.mosquitto.org](https://test.mosquitto.org)y no requiere crear una cuenta, por lo que es una excelente herramienta para probar clientes y servidores MQTT.

> 💁 Este intermediario de prueba es público y no es seguro. Cualquiera podría escuchar lo que publicas, así que no debes usarlo con datos que deban mantenerse privados

![Diagrama de flujo de la tarea: se leen y comprueban los niveles de luz, y se controla el LED](../../../../../translated_images/es/assignment-1-internet-flow.3256feab5f052fd2.webp)

Sigue el paso correspondiente a continuación para conectar tu dispositivo al intermediario MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-mqtt.md)

### Una mirada más profunda a MQTT

Los temas pueden tener una jerarquía, y los clientes pueden suscribirse a distintos niveles de la jerarquía mediante caracteres comodín. Por ejemplo, puedes enviar mensajes de telemetría de temperatura al `/telemetry/temperature` tema y mensajes de humedad al `/telemetry/humidity` tema y, después, suscribirte desde tu aplicación en la nube al `/telemetry/*` tema para recibir los mensajes de telemetría de temperatura y humedad.

Los mensajes se pueden enviar con una calidad de servicio (QoS), que determina la garantía de recepción del mensaje.

* Como máximo una vez: el mensaje se envía una sola vez y ni el cliente ni el intermediario realizan pasos adicionales para confirmar la entrega (sin confirmación).
* Al menos una vez: el emisor vuelve a enviar el mensaje varias veces hasta recibir una confirmación (entrega confirmada).
* Exactamente una vez: el emisor y el receptor realizan un intercambio de confirmación en dos niveles para garantizar que se reciba una sola copia del mensaje (entrega garantizada).

✅ ¿En qué situaciones se necesitaría un mensaje con entrega garantizada en lugar de uno sin confirmación?

Aunque el nombre significa «Message Queueing» ((las siglas de MQTT)), en realidad no admite colas de mensajes. Esto significa que, si un cliente se desconecta y luego vuelve a conectarse, no recibirá los mensajes enviados durante la desconexión, salvo aquellos que ya hubiera empezado a procesar mediante el proceso QoS. Los mensajes pueden tener activada una marca de retención. Si se activa, el intermediario MQTT almacenará el último mensaje enviado a un tema con esta marca y se lo enviará a cualquier cliente que se suscriba posteriormente al tema. De esta manera, los clientes siempre recibirán el mensaje más reciente.

MQTT también admite una función de mantenimiento de conexión que comprueba si la conexión sigue activa durante los intervalos largos entre mensajes.

> 🦟 [Mosquitto, de la Eclipse Foundation](https://mosquitto.org) ofrece un intermediario MQTT gratuito que puedes ejecutar tú mismo para experimentar con MQTT, además de un intermediario MQTT público que puedes usar para probar tu código, alojado en [test.mosquitto.org](https://test.mosquitto.org).

Las conexiones MQTT pueden ser públicas y abiertas, o estar cifradas y protegidas mediante nombres de usuario y contraseñas o certificados.

> 💁 MQTT se comunica mediante TCP/IP, el mismo protocolo de red subyacente que HTTP, pero en un puerto diferente. También puedes usar MQTT mediante websockets para comunicarte con aplicaciones web que se ejecutan en un navegador, o en situaciones en las que los cortafuegos u otras reglas de red bloqueen las conexiones MQTT estándar.

## Telemetría

La palabra telemetría deriva de raíces griegas que significan medir a distancia. La telemetría consiste en recopilar datos de sensores y enviarlos a la nube.

> 💁 Uno de los primeros dispositivos de telemetría se inventó en Francia en 1874 y enviaba datos meteorológicos y sobre la profundidad de la nieve en tiempo real desde el Mont Blanc hasta París. Usaba cables físicos, ya que en aquella época no existían tecnologías inalámbricas.

Volvamos al ejemplo del termostato inteligente de la lección 1.

![Termostato conectado a Internet que utiliza varios sensores en las habitaciones](../../../../../translated_images/es/telemetry.21e5d8b97649d2eb.webp)

El termostato tiene sensores de temperatura para recopilar telemetría. Lo más probable es que tenga un sensor de temperatura integrado y que pueda conectarse a varios sensores de temperatura externos mediante un protocolo inalámbrico como [Bluetooth de baja energía](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Un ejemplo de los datos de telemetría que enviaría podría ser:

| Nombre | Valor | Descripción |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperatura medida por el sensor de temperatura integrado en el termostato |
| `livingroom_temperature` | 19 °C | Temperatura medida por un sensor de temperatura remoto al que se le ha asignado el nombre `livingroom` para identificar la habitación en la que está |
| `bedroom_temperature` | 21 °C | Temperatura medida por un sensor de temperatura remoto al que se le ha asignado el nombre `bedroom` para identificar la habitación en la que está |

El servicio en la nube puede usar estos datos de telemetría para decidir qué comandos enviar para controlar la calefacción.

### Envía telemetría desde tu dispositivo IoT

El siguiente paso para añadir control por Internet a tu luz nocturna es enviar la telemetría del nivel de luz al intermediario MQTT en un tema de telemetría.

#### Tarea: envía telemetría desde tu dispositivo IoT

Envía telemetría del nivel de luz al intermediario MQTT.

Los datos se envían codificados como JSON, abreviatura de JavaScript Object Notation (notación de objetos de JavaScript), un estándar para codificar datos en texto mediante pares de/clave/valor.

✅ Si no conoces JSON, puedes obtener más información en la [documentación de JSON.org](https://www.json.org/).

Sigue el paso correspondiente a continuación para enviar telemetría desde tu dispositivo al intermediario MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-telemetry.md)

### Recibe telemetría del intermediario MQTT

No tiene sentido enviar telemetría si no hay nadie al otro lado para escucharla. Hace falta algo que escuche la telemetría del nivel de luz para procesar los datos. Este código de «servidor» es el tipo de código que implementarías en un servicio en la nube como parte de una aplicación IoT más amplia, pero aquí lo ejecutarás localmente en tu computadora (o en tu Pi, si programas directamente allí). El código del servidor consiste en una aplicación de Python que escucha mensajes MQTT con niveles de luz. Más adelante en esta lección, harás que responda con un mensaje de comando que indique que encienda o apague el LED.

✅ Investiga un poco: ¿Qué ocurre con los mensajes MQTT si no hay ningún receptor?

#### Instala Python y VS Code

Si no tienes Python y VS Code instalados localmente, tendrás que instalar ambos para programar el servidor. Si usas un dispositivo IoT virtual o trabajas en tu Raspberry Pi, puedes saltarte este paso, ya que deberían estar instalados y configurados.

##### Tarea: instala Python y VS Code

Instala Python y VS Code.

1. Instala Python. Consulta la [página de descargas de Python](https://www.python.org/downloads/) para obtener instrucciones sobre cómo instalar la versión más reciente de Python.

1. Instala Visual Studio Code (VS Code). Este es el editor que usarás para escribir en Python el código de tu dispositivo virtual. Consulta la [documentación de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para obtener instrucciones sobre cómo instalar VS Code.

    > 💁 Si tienes alguna herramienta preferida, puedes usar cualquier IDE o editor de Python para estas lecciones, pero las instrucciones se basarán en el uso de VS Code.

1. Instala la extensión Pylance de VS Code. Esta extensión de VS Code proporciona compatibilidad con el lenguaje Python. Consulta la [documentación de la extensión Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para obtener instrucciones sobre cómo instalar esta extensión en VS Code.

#### Configura un entorno virtual de Python

Una de las potentes funciones de Python es la posibilidad de instalar [paquetes pip](https://pypi.org) : son paquetes de código escritos por otras personas y publicados en Internet. Puedes instalar un paquete pip en tu computadora con un solo comando y luego usarlo en tu código. Usarás pip para instalar un paquete que permite comunicarse mediante MQTT.

De forma predeterminada, cuando instalas un paquete, está disponible en todo el equipo, lo que puede ocasionar problemas con las versiones de los paquetes; por ejemplo, una aplicación puede depender de una versión de un paquete que deja de funcionar al instalar una versión nueva para otra aplicación. Para solucionar este problema, puedes usar un [entorno virtual de Python](https://docs.python.org/3/library/venv.html), que es básicamente una copia de Python en una carpeta específica. Al instalar paquetes de pip, solo se instalan en esa carpeta.

##### Tarea: configurar un entorno virtual de Python

Configura un entorno virtual de Python e instala los paquetes MQTT de pip.

1. Desde la terminal o la línea de comandos, ejecuta lo siguiente en la ubicación que elijas para crear un directorio nuevo y acceder a él:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Ahora ejecuta lo siguiente para crear un entorno virtual en la `.venv` carpeta

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Debes llamar explícitamente a `python3` para crear el entorno virtual, por si tienes Python 2 instalado además de Python 3 (la versión más reciente). Si tienes Python 2 instalado, llamar a `python` usará Python 2 en lugar de Python 3

1. Activa el entorno virtual:

    * En Windows:
        * Si usas el símbolo del sistema, o el símbolo del sistema desde Windows Terminal, ejecuta:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Si usas PowerShell, ejecuta:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * En macOS o Linux, ejecuta:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Estos comandos deben ejecutarse desde la misma ubicación en la que ejecutaste el comando para crear el entorno virtual. Nunca tendrás que acceder a la `.venv` carpeta; siempre debes ejecutar el comando de activación y cualquier comando para instalar paquetes o ejecutar código desde la carpeta en la que creaste el entorno virtual.

1. Una vez activado el entorno virtual, el comando `python` predeterminado ejecutará la versión de Python que se usó para crear el entorno virtual. Ejecuta lo siguiente para obtener la versión:

    ```sh
    python --version
    ```

    El resultado será similar al siguiente:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Usa una versión de Python que todavía tenga soporte. Paho-MQTT 2 requiere Python 3.7 o posterior. Si tu versión de Python es demasiado antigua, instala una versión compatible y vuelve a crear este entorno virtual.

1. Ejecuta los siguientes comandos para instalar el paquete de pip de [Paho-MQTT](https://pypi.org/project/paho-mqtt/), una biblioteca MQTT muy popular.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Este paquete de pip solo se instalará en el entorno virtual y no estará disponible fuera de él.

#### Escribir el código del servidor

Ahora se puede escribir el código del servidor en Python.

##### Tarea: escribir el código del servidor

Escribe el código del servidor.

1. Desde la terminal o la línea de comandos, ejecuta lo siguiente dentro del entorno virtual para crear un archivo de Python llamado `app.py`:

    * En Windows, ejecuta:

        ```cmd
        type nul > app.py
        ```

    * En macOS o Linux, ejecuta:

        ```cmd
        touch app.py
        ```

1. Abre la carpeta actual en VS Code:

    ```sh
    code .
    ```

1. Al iniciarse, VS Code activará el entorno virtual de Python. Esto se indicará en la barra de estado inferior:

    ![VS Code mostrando el entorno virtual seleccionado](../../../../../translated_images/es/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Si la terminal de VS Code ya está abierta cuando se inicia VS Code, el entorno virtual no estará activado en ella. Lo más fácil es cerrar la terminal con el botón **Cerrar la instancia de terminal activa** :

    ![Botón de VS Code para cerrar la instancia de terminal activa](../../../../../translated_images/es/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Abre una nueva terminal de VS Code seleccionando *Terminal -> Nueva terminal, o presionando `` CTRL+` ``. La nueva terminal cargará el entorno virtual, y en ella aparecerá la llamada para activarlo. El nombre del entorno virtual (`.venv`) también aparecerá en el símbolo del sistema:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Abre el archivo `app.py` desde el explorador de VS Code y añade el siguiente código:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Reemplaza `<ID>` en la línea 6 por el ID único que usaste al crear el código de tu dispositivo.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Desde la terminal de VS Code, ejecuta lo siguiente para ejecutar tu aplicación de Python:

    ```sh
    python app.py
    ```

    La aplicación empezará a escuchar los mensajes del dispositivo IoT.

1. Asegúrate de que el dispositivo esté en funcionamiento y enviando mensajes de telemetría. Cambia los niveles de luz que detecta tu dispositivo físico o virtual. Los mensajes recibidos se mostrarán en la terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    El archivo app.py del entorno virtual nightlight debe estar en ejecución para que el archivo app.py del entorno virtual nightlight-server reciba los mensajes enviados.

> 💁 Puedes encontrar este código en la carpeta [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### ¿Con qué frecuencia se debe enviar la telemetría?

Una consideración importante respecto a la telemetría es cada cuánto medir y enviar los datos. La respuesta es: depende. Si mides con frecuencia, puedes responder más rápido a los cambios en las mediciones, pero consumes más energía y ancho de banda, generas más datos y necesitas más recursos en la nube para procesarlos. Debes medir con la frecuencia suficiente, pero sin excederte.

En un termostato, medir cada pocos minutos probablemente sea más que suficiente, ya que la temperatura no cambia tan a menudo. Si solo mides una vez al día, podrías acabar calentando la casa con temperaturas nocturnas en mitad de un día soleado. En cambio, si mides cada segundo, generarás miles de mediciones de temperatura duplicadas e innecesarias que consumirán la velocidad y el ancho de banda de Internet de los usuarios (lo cual supone un problema para las personas con planes de ancho de banda limitado), consumirán más energía, lo que puede ser un problema para dispositivos con batería, como los sensores remotos, y aumentarán el costo de los recursos de computación en la nube del proveedor que se usan para procesar y almacenar los datos.

Si supervisas datos de una máquina en una fábrica cuya avería podría causar daños catastróficos y pérdidas de millones de dólares, quizá sea necesario medir varias veces por segundo. Es mejor desperdiciar ancho de banda que perder telemetría que indique que hay que detener y reparar una máquina antes de que se averíe.

> 💁 En esta situación, podrías considerar usar un dispositivo perimetral para procesar primero la telemetría y reducir la dependencia de Internet.

### Pérdida de conectividad

Las conexiones a Internet pueden ser poco fiables y las interrupciones son habituales. ¿Qué debería hacer un dispositivo IoT en estas circunstancias? ¿Perder los datos o almacenarlos hasta que se restablezca la conexión? De nuevo, la respuesta es: depende.

En el caso de un termostato, probablemente se puedan descartar los datos en cuanto se tome una nueva medición de temperatura. Al sistema de calefacción no le importa que hace 20 minutos la temperatura fuera de 20,5 °C si ahora es de 19 °C; lo que determina si la calefacción debe estar encendida o apagada es la temperatura actual.

En el caso de la maquinaria, quizá quieras conservar los datos, sobre todo si se usan para buscar tendencias. Hay modelos de aprendizaje automático que pueden detectar anomalías en flujos de datos examinando los datos de un período determinado (como la última hora) y detectando datos anómalos. Esto suele usarse para el mantenimiento predictivo, con el fin de buscar indicios de que algo podría averiarse pronto y poder repararlo o sustituirlo antes de que ocurra. Quizá quieras enviar todos los datos de telemetría de una máquina para analizarlos en busca de anomalías; así, cuando el dispositivo IoT pueda volver a conectarse, enviará todos los datos de telemetría generados durante la interrupción de Internet.

Quienes diseñan dispositivos IoT también deben considerar si estos pueden utilizarse durante una interrupción de Internet o una pérdida de señal causada por la ubicación. Un termostato inteligente debería poder tomar algunas decisiones limitadas para controlar la calefacción si no puede enviar telemetría a la nube debido a una interrupción.

[![Este Ferrari quedó inservible porque alguien intentó actualizarlo bajo tierra, donde no hay cobertura celular](../../../../../translated_images/es/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Para que MQTT gestione la pérdida de conectividad, el dispositivo y el código del servidor deberán encargarse de garantizar la entrega de los mensajes, si es necesario. Por ejemplo, se puede exigir que todos los mensajes enviados reciban una respuesta mediante mensajes adicionales en un tema de respuesta y, si no la reciben, ponerlos manualmente en cola para volver a enviarlos más adelante.

## Comandos

Los comandos son mensajes que la nube envía a un dispositivo para indicarle que haga algo. La mayoría de las veces esto implica generar algún tipo de salida mediante un actuador, pero también puede ser una instrucción para el propio dispositivo, como reiniciarse o recopilar telemetría adicional y devolverla como respuesta al comando.

![Un termostato conectado a Internet recibe un comando para encender la calefacción](../../../../../translated_images/es/commands.d6c06bbbb3a02cce.webp)

Un termostato podría recibir de la nube un comando para encender la calefacción. Si el servicio en la nube determina, a partir de los datos de telemetría de todos los sensores, que hay que encender la calefacción, enviará el comando correspondiente.

### Enviar comandos al intermediario MQTT

El siguiente paso para nuestra luz nocturna controlada por Internet consiste en que el código del servidor envíe un comando al dispositivo IoT para controlar la luz según los niveles de luz que detecte.

1. Abre el código del servidor en VS Code

1. Añade la siguiente línea después de la declaración de `client_telemetry_topic` para definir a qué tema se enviarán los comandos:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Añade el siguiente código al final de la función `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Esto envía un mensaje JSON al tema de comandos con el valor de `led_on` establecido en true o false, según si el nivel de luz es inferior a 300. Si es inferior a 300, se envía true para indicar al dispositivo que encienda el LED.

1. Ejecuta el código como antes

1. Cambia los niveles de luz que detecta tu dispositivo físico o virtual. Los mensajes recibidos y los comandos enviados aparecerán en la terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 La telemetría y los comandos se envían, cada uno, en un único tema. Esto significa que la telemetría de varios dispositivos aparecerá en el mismo tema de telemetría y que los comandos para varios dispositivos aparecerán en el mismo tema de comandos. Si quisieras enviar un comando a un dispositivo específico, podrías usar varios temas con nombres que incluyan un ID de dispositivo único, como `/commands/device1`, `/commands/device2`. De este modo, un dispositivo puede escuchar únicamente los mensajes destinados a él.

> 💁 Puedes encontrar este código en la carpeta [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Gestionar comandos en el dispositivo IoT

Ahora que se envían comandos desde el servidor, puedes añadir código al dispositivo IoT para gestionarlos y controlar el LED.

Sigue el paso correspondiente a continuación para escuchar los comandos del intermediario MQTT:

* [Arduino: Wio Terminal](wio-terminal-commands.md)
* [Computadora de placa única: Raspberry Pi/Dispositivo IoT virtual](single-board-computer-commands.md)

Cuando hayas escrito y ejecutado este código, experimenta cambiando los niveles de luz. Observa la salida del servidor y del dispositivo, y mira el LED mientras cambias los niveles de luz.

### Pérdida de conectividad

¿Qué debería hacer un servicio en la nube si necesita enviar un comando a un dispositivo IoT que está desconectado? De nuevo, la respuesta es: depende.

Si el comando más reciente sustituye a uno anterior, probablemente se puedan ignorar los anteriores. Si un servicio en la nube envía un comando para encender la calefacción y luego envía otro para apagarla, se puede ignorar el comando de encendido y no volver a enviarlo.

Si los comandos deben procesarse en secuencia, como mover un brazo robótico hacia arriba y luego cerrar una pinza, será necesario enviarlos en orden una vez restablecida la conexión.

✅ ¿Cómo podría el código del dispositivo o del servidor garantizar que los comandos siempre se envíen y se gestionen en orden mediante MQTT, si fuera necesario?

---

## 🚀 Desafío

El desafío de las tres últimas lecciones consistía en enumerar tantos dispositivos IoT de tu casa, escuela o lugar de trabajo como pudieras, decidir si están basados en microcontroladores, en computadoras de placa única o incluso en una combinación de ambos, y pensar qué sensores y actuadores usan.

Para estos dispositivos, piensa qué mensajes podrían enviar o recibir. ¿Qué datos de telemetría envían? ¿Qué mensajes o comandos podrían recibir? ¿Crees que son seguros?

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Repaso y estudio autónomo

Lee más sobre MQTT en la [página de MQTT en Wikipedia](https://wikipedia.org/wiki/MQTT).

Intenta ejecutar un broker MQTT tú mismo usando [Mosquitto](https://www.mosquitto.org) y conéctate a él desde tu dispositivo IoT y el código del servidor.

> 💁 Consejo: de forma predeterminada, Mosquitto no permite conexiones anónimas (es decir, conexiones sin nombre de usuario ni contraseña), ni permite conexiones desde fuera del equipo en el que se ejecuta.
> Puedes solucionar esto con un [`mosquitto.conf` archivo de configuración](https://www.mosquitto.org/man/mosquitto-conf-5.html) con lo siguiente:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Tarea

[Compara y contrasta MQTT con otros protocolos de comunicación](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->