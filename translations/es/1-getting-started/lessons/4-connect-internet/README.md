# Conecta tu dispositivo a Internet

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-4.7344e074ea68fa54.webp)

> Resumen visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla ampliada.

Esta lección se impartió como parte de la serie [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lección se impartió en 2 videos: una lección de 1 hora y una sesión de consulta de 1 hora que profundizó en partes de la lección y respondió preguntas.

[![Lección 4: Conecta tu dispositivo a Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lección 4: Conecta tu dispositivo a Internet - Sesión de consulta](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Haz clic en las imágenes de arriba para ver los videos

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introducción

La **I** en IoT significa **Internet** : la conectividad y los servicios en la nube que habilitan muchas de las funciones de los dispositivos IoT, desde recopilar mediciones de los sensores conectados al dispositivo hasta enviar mensajes para controlar los actuadores. Los dispositivos IoT suelen conectarse a un único servicio de IoT en la nube mediante un protocolo de comunicación estándar, y ese servicio se conecta al resto de la aplicación IoT, desde servicios de IA para tomar decisiones inteligentes sobre tus datos hasta aplicaciones web para el control o la elaboración de informes.

> 🎓 Los datos recopilados por sensores y enviados a la nube se llaman telemetría.

Los dispositivos IoT pueden recibir mensajes de la nube. A menudo, los mensajes contienen comandos, es decir, instrucciones para realizar una acción, ya sea internamente (como reiniciar o actualizar el firmware), o mediante un actuador (como encender una luz).

En esta lección se presentan algunos de los protocolos de comunicación que los dispositivos IoT pueden usar para conectarse a la nube, así como los tipos de datos que pueden enviar o recibir. También los pondrás en práctica: añadirás control por Internet a tu luz nocturna y trasladarás la lógica de control del LED a código de «servidor» que se ejecuta localmente.

En esta lección veremos:

* [Protocolos de comunicación](#communication-protocols)
* [Protocolo de transporte de telemetría con cola de mensajes (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetría](#telemetry)
* [Comandos](#commands)

## Protocolos de comunicación

Hay varios protocolos de comunicación populares que los dispositivos IoT usan para comunicarse con Internet. Los más populares se basan en la mensajería de publicación/y suscripción mediante algún tipo de intermediario. Los dispositivos IoT se conectan al intermediario, publican telemetría y se suscriben a comandos. Los servicios en la nube también se conectan al intermediario, se suscriben a todos los mensajes de telemetría y publican comandos dirigidos a dispositivos específicos o a grupos de dispositivos.

![Los dispositivos IoT se conectan a un intermediario, publican telemetría y se suscriben a comandos. Los servicios en la nube se conectan al intermediario, se suscriben a toda la telemetría y envían comandos a dispositivos específicos.](../../../../../translated_images/es/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT es el protocolo de comunicación más popular para dispositivos IoT y se aborda en esta lección. Otros protocolos incluyen AMQP y HTTP/HTTPS.

## Protocolo de transporte de telemetría con cola de mensajes (MQTT)

[MQTT](http://mqtt.org) es un protocolo de mensajería ligero y de estándar abierto que puede enviar mensajes entre dispositivos. Se diseñó en 1999 para supervisar oleoductos y, 15 años después, IBM lo publicó como estándar abierto.

MQTT tiene un único intermediario y varios clientes. Todos los clientes se conectan al intermediario, que enruta los mensajes a los clientes correspondientes. Los mensajes se enrutan mediante temas con nombre, en lugar de enviarse directamente a un cliente específico. Un cliente puede publicar en un tema y todos los clientes suscritos a ese tema recibirán el mensaje.

![Dispositivo IoT que publica telemetría en el /tema de telemetría, y el servicio en la nube que se suscribe a ese tema](../../../../../translated_images/es/mqtt.cbf7f21d9adc3e17.webp)

✅ Investiga un poco. Si tienes muchos dispositivos IoT, ¿cómo puedes asegurarte de que tu intermediario MQTT pueda gestionar todos los mensajes?

### Conecta tu dispositivo IoT a MQTT

El primer paso para añadir control por Internet a tu luz nocturna es conectarla a un intermediario MQTT.

#### Tarea

Conecta tu dispositivo a un intermediario MQTT.

En esta parte de la lección, conectarás tu luz nocturna IoT a Internet para poder controlarla de forma remota. Más adelante, tu dispositivo IoT enviará un mensaje de telemetría por MQTT a un intermediario MQTT público con el nivel de luz. Un código de servidor que escribirás recibirá ese mensaje, comprobará el nivel de luz y enviará un mensaje de comando al dispositivo para indicarle que encienda o apague el LED.

Un caso de uso real para este tipo de configuración podría ser recopilar datos de varios sensores de luz antes de decidir encender las luces en un lugar con muchas luces, como un estadio. Esto podría evitar que se encendieran las luces si una nube o un pájaro tapara un solo sensor, mientras los demás sensores detectan suficiente luz.

✅ ¿Qué otras situaciones requerirían evaluar datos de varios sensores antes de enviar comandos?

En lugar de lidiar con las complejidades de configurar un intermediario MQTT como parte de esta tarea, puedes usar un servidor de pruebas público que ejecuta [Eclipse Mosquitto](https://www.mosquitto.org), un intermediario MQTT de código abierto. Este intermediario de pruebas está disponible públicamente en [test.mosquitto.org](https://test.mosquitto.org)y no requiere crear una cuenta, por lo que es una excelente herramienta para probar clientes y servidores MQTT.

> 💁 Este intermediario de pruebas es público e inseguro. Cualquiera podría estar escuchando lo que publicas, así que no deberías usarlo con datos que deban mantenerse privados

![Diagrama de flujo de la tarea que muestra la lectura y comprobación de los niveles de luz y el control del LED](../../../../../translated_images/es/assignment-1-internet-flow.3256feab5f052fd2.webp)

Sigue el paso correspondiente a continuación para conectar tu dispositivo al intermediario MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-mqtt.md)

### Una mirada más detallada a MQTT

Los temas pueden tener una jerarquía, y los clientes pueden suscribirse a distintos niveles de esta jerarquía mediante comodines. Por ejemplo, puedes enviar mensajes de telemetría de temperatura al `/telemetry/temperature` tema y mensajes de humedad al tema `/telemetry/humidity` y, luego, suscribirte desde tu aplicación en la nube al tema `/telemetry/*` para recibir tanto los mensajes de telemetría de temperatura como los de humedad.

Los mensajes pueden enviarse con un nivel de calidad de servicio (QoS), que determina la garantía de recepción del mensaje.

* Como máximo una vez: el mensaje se envía una sola vez y ni el cliente ni el intermediario realizan pasos adicionales para confirmar la entrega (sin confirmación).
* Como mínimo una vez: el emisor vuelve a enviar el mensaje varias veces hasta recibir la confirmación (entrega confirmada).
* Exactamente una vez: el emisor y el receptor realizan un intercambio de confirmación en dos niveles para garantizar que se reciba una sola copia del mensaje (entrega garantizada).

✅ ¿En qué situaciones podría necesitarse un mensaje con entrega garantizada en lugar de uno sin confirmación?

Aunque el nombre sea Message Queueing (las iniciales de MQTT), en realidad no admite colas de mensajes. Esto significa que si un cliente se desconecta y luego vuelve a conectarse, no recibirá los mensajes enviados durante la desconexión, excepto aquellos que ya hubiera empezado a procesar mediante el proceso de QoS. Los mensajes pueden tener activada una marca de retención. Si se activa, el intermediario MQTT almacenará el último mensaje enviado en un tema con esta marca y lo enviará a cualquier cliente que se suscriba al tema más adelante. De este modo, los clientes siempre recibirán el mensaje más reciente.

MQTT también admite una función de mantenimiento de conexión que comprueba si la conexión sigue activa durante intervalos prolongados entre mensajes.

> 🦟 [Mosquitto de Eclipse Foundation](https://mosquitto.org) ofrece un intermediario MQTT gratuito que puedes ejecutar por tu cuenta para experimentar con MQTT, además de un intermediario MQTT público para probar tu código, alojado en [test.mosquitto.org](https://test.mosquitto.org).

Las conexiones MQTT pueden ser públicas y abiertas, o estar cifradas y protegidas mediante nombres de usuario y contraseñas o certificados.

> 💁 MQTT se comunica mediante TCP/IP, el mismo protocolo de red subyacente que HTTP, pero en un puerto distinto. También puedes usar MQTT mediante websockets para comunicarte con aplicaciones web que se ejecutan en un navegador, o en situaciones en las que los cortafuegos u otras reglas de red bloqueen las conexiones MQTT estándar.

## Telemetría

La palabra telemetría deriva de raíces griegas que significan medir a distancia. La telemetría consiste en recopilar datos de sensores y enviarlos a la nube.

> 💁 Uno de los primeros dispositivos de telemetría se inventó en Francia en 1874 y enviaba datos meteorológicos y sobre la profundidad de la nieve en tiempo real desde el Mont Blanc hasta París. Usaba cables físicos, ya que en esa época no existían tecnologías inalámbricas.

Volvamos al ejemplo del termostato inteligente de la lección 1.

![Un termostato conectado a Internet que usa varios sensores de habitación](../../../../../translated_images/es/telemetry.21e5d8b97649d2eb.webp)

El termostato tiene sensores de temperatura para recopilar telemetría. Lo más probable es que tenga un sensor de temperatura incorporado y que pueda conectarse a varios sensores de temperatura externos mediante un protocolo inalámbrico como [Bluetooth de baja energía](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Un ejemplo de los datos de telemetría que enviaría sería:

| Nombre | Valor | Descripción |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | La temperatura medida por el sensor de temperatura incorporado en el termostato |
| `livingroom_temperature` | 19 °C | La temperatura medida por un sensor de temperatura remoto cuyo nombre se ha establecido `livingroom` para identificar la habitación en la que se encuentra |
| `bedroom_temperature` | 21 °C | La temperatura medida por un sensor de temperatura remoto cuyo nombre se ha establecido `bedroom` para identificar la habitación en la que se encuentra |

El servicio en la nube puede usar estos datos de telemetría para decidir qué comandos enviar para controlar la calefacción.

### Envía telemetría desde tu dispositivo IoT

El siguiente paso para añadir control por Internet a tu luz nocturna es enviar la telemetría del nivel de luz al intermediario MQTT, en un tema de telemetría.

#### Tarea: enviar telemetría desde tu dispositivo IoT

Envía la telemetría del nivel de luz al intermediario MQTT.

Los datos se envían codificados en JSON, abreviatura de JavaScript Object Notation (notación de objetos de JavaScript), un estándar para codificar datos en texto mediante pares de/clave y valor.

✅ Si aún no conoces JSON, puedes obtener más información en la [documentación de JSON.org](https://www.json.org/).

Sigue el paso correspondiente a continuación para enviar telemetría desde tu dispositivo al intermediario MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-telemetry.md)

### Recibe telemetría del intermediario MQTT

No tiene sentido enviar telemetría si no hay nada al otro lado que la reciba. Se necesita algo que escuche la telemetría del nivel de luz para procesar los datos. Este código de «servidor» es el tipo de código que implementarías en un servicio en la nube como parte de una aplicación IoT más amplia, pero aquí lo ejecutarás localmente en tu computadora (o en tu Pi, si vas a programar directamente allí). El código del servidor consta de una aplicación Python que escucha por MQTT los mensajes de telemetría con los niveles de luz. Más adelante en esta lección, harás que responda con un mensaje de comando que indique si se debe encender o apagar el LED.

✅ Investiga un poco: ¿Qué ocurre con los mensajes MQTT si no hay ningún receptor?

#### Instala Python y VS Code

Si no tienes Python y VS Code instalados localmente, tendrás que instalar ambos para programar el servidor. Si usas un dispositivo IoT virtual o trabajas en tu Raspberry Pi, puedes omitir este paso porque ya deberías tenerlos instalados y configurados.

##### Tarea: instalar Python y VS Code

Instala Python y VS Code.

1. Instala Python. Consulta la [página de descargas de Python](https://www.python.org/downloads/) para ver las instrucciones para instalar la versión más reciente de Python.

1. Instala Visual Studio Code (VS Code). Este es el editor que usarás para escribir en Python el código de tu dispositivo virtual. Consulta la [documentación de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para ver las instrucciones para instalar VS Code.

    > 💁 Puedes usar cualquier IDE o editor de Python que prefieras para estas lecciones, pero las instrucciones se basarán en el uso de VS Code.

1. Instala la extensión Pylance de VS Code. Esta extensión para VS Code proporciona compatibilidad con el lenguaje Python. Consulta la [documentación de la extensión Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para ver las instrucciones para instalar esta extensión en VS Code.

#### Configura un entorno virtual de Python

Una de las funciones más potentes de Python es la posibilidad de instalar [paquetes pip](https://pypi.org) : son paquetes de código escritos por otras personas y publicados en Internet. Puedes instalar un paquete pip en tu computadora con un solo comando y luego usarlo en tu código. Usarás pip para instalar un paquete que permite comunicarse mediante MQTT.

De forma predeterminada, cuando instalas un paquete, está disponible en todo el equipo, lo que puede causar problemas con las versiones de los paquetes; por ejemplo, una aplicación puede depender de una versión de un paquete que deja de funcionar cuando instalas una versión nueva para otra aplicación. Para solucionar este problema, puedes usar un [entorno virtual de Python](https://docs.python.org/3/library/venv.html), básicamente una copia de Python en una carpeta específica. Los paquetes de pip que instales se instalarán únicamente en esa carpeta.

##### Tarea: configurar un entorno virtual de Python

Configura un entorno virtual de Python e instala los paquetes MQTT de pip.

1. Desde el terminal o la línea de comandos, ejecuta lo siguiente en la ubicación que prefieras para crear un directorio nuevo y acceder a él:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Ahora ejecuta lo siguiente para crear un entorno virtual en la `.venv` carpeta

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Debes invocar explícitamente `python3` para crear el entorno virtual, por si tienes instalado Python 2 además de Python 3 (la versión más reciente). Si tienes Python 2 instalado, llamar a `python` usará Python 2 en lugar de Python 3

1. Activa el entorno virtual:

    * En Windows:
        * Si usas el Símbolo del sistema, o el Símbolo del sistema desde Windows Terminal, ejecuta:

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

1. Ejecuta los siguientes comandos para instalar el paquete de pip [Paho-MQTT](https://pypi.org/project/paho-mqtt/), una popular biblioteca MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Este paquete de pip solo se instalará en el entorno virtual y no estará disponible fuera de él.

#### Escribe el código del servidor

Ahora ya puedes escribir el código del servidor en Python.

##### Tarea: escribir el código del servidor

Escribe el código del servidor.

1. Desde el terminal o la línea de comandos, ejecuta lo siguiente dentro del entorno virtual para crear un archivo Python llamado `app.py`:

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

1. Al iniciarse VS Code, se activará el entorno virtual de Python. Esto se indicará en la barra de estado inferior:

    ![VS Code muestra el entorno virtual seleccionado](../../../../../translated_images/es/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Si el terminal de VS Code ya está abierto cuando se inicia VS Code, el entorno virtual no estará activado en él. Lo más fácil es cerrar el terminal con el botón **Cerrar la instancia de terminal activa** :

    ![Botón de VS Code para cerrar la instancia de terminal activa](../../../../../translated_images/es/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Abre un terminal nuevo de VS Code seleccionando *Terminal -> Nuevo terminal, o pulsando `` CTRL+` ``. El terminal nuevo cargará el entorno virtual, y la llamada para activarlo aparecerá en el terminal. El nombre del entorno virtual (`.venv`) también aparecerá en el símbolo del sistema:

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

    Sustituye `<ID>` de la línea 6 por el ID único que usaste al crear el código del dispositivo.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Desde el terminal de VS Code, ejecuta lo siguiente para iniciar tu aplicación Python:

    ```sh
    python app.py
    ```

    La aplicación empezará a escuchar los mensajes del dispositivo IoT.

1. Asegúrate de que el dispositivo esté funcionando y enviando mensajes de telemetría. Ajusta los niveles de luz que detecta tu dispositivo físico o virtual. Los mensajes recibidos se imprimirán en el terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    El archivo app.py del entorno virtual nightlight debe estar en ejecución para que el archivo app.py del entorno virtual nightlight-server reciba los mensajes que se envían.

> 💁 Puedes encontrar este código en la carpeta [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### ¿Con qué frecuencia se debe enviar la telemetría?

Una consideración importante al usar telemetría es con qué frecuencia se deben medir y enviar los datos. La respuesta es: depende. Si mides a menudo, podrás responder más rápido a los cambios en las mediciones, pero consumirás más energía, usarás más ancho de banda, generarás más datos y necesitarás más recursos en la nube para procesarlos. Debes medir con la frecuencia suficiente, pero no demasiado a menudo.

En un termostato, medir cada pocos minutos probablemente sea más que suficiente, ya que la temperatura no cambia con tanta frecuencia. Si mides solo una vez al día, podrías acabar calentando la casa con la temperatura nocturna en mitad de un día soleado; en cambio, si mides cada segundo, tendrás miles de mediciones de temperatura innecesariamente duplicadas que consumirán la velocidad y el ancho de banda de Internet de los usuarios (un problema para las personas con planes de ancho de banda limitado), consumirán más energía —lo que puede ser un problema para dispositivos alimentados por batería, como los sensores remotos— y aumentarán el coste de los recursos de computación en la nube del proveedor para procesar y almacenar los datos.

Si supervisas los datos de una máquina en una fábrica cuya avería podría causar daños catastróficos y millones de dólares en ingresos perdidos, podría ser necesario medir varias veces por segundo. Es mejor desperdiciar ancho de banda que pasar por alto una señal de telemetría que indique que hay que detener y reparar una máquina antes de que se averíe.

> 💁 En esta situación, podrías considerar usar un dispositivo perimetral para procesar primero la telemetría y reducir la dependencia de Internet.

### Pérdida de conectividad

Las conexiones a Internet pueden ser poco fiables y las interrupciones son frecuentes. ¿Qué debería hacer un dispositivo IoT en esas circunstancias? ¿Perder los datos o almacenarlos hasta que se restablezca la conexión? De nuevo, la respuesta es: depende.

En el caso de un termostato, probablemente se puedan descartar los datos en cuanto se haya tomado una nueva medición de la temperatura. Al sistema de calefacción no le importa que hace 20 minutos la temperatura fuera de 20,5 °C si ahora es de 19 °C; lo que determina si la calefacción debe estar encendida o apagada es la temperatura actual.

En el caso de la maquinaria, quizá quieras conservar los datos, sobre todo si se usan para buscar tendencias. Hay modelos de aprendizaje automático que pueden detectar anomalías en flujos de datos examinando los datos de un período definido (como la última hora) y detectando datos anómalos. Esto se usa a menudo para el mantenimiento predictivo, buscando indicios de que algo podría averiarse pronto para poder repararlo o sustituirlo antes de que ocurra. Quizá quieras que se envíe cada dato de telemetría de una máquina para poder procesarlo y detectar anomalías. Así, cuando el dispositivo IoT vuelva a conectarse, enviará toda la telemetría generada durante la interrupción de Internet.

Los diseñadores de dispositivos IoT también deberían considerar si el dispositivo puede utilizarse durante una interrupción de Internet o una pérdida de señal causada por su ubicación. Un termostato inteligente debería poder tomar algunas decisiones limitadas para controlar la calefacción si no puede enviar telemetría a la nube debido a una interrupción.

[![Este Ferrari quedó inutilizado porque alguien intentó actualizarlo bajo tierra, donde no hay cobertura móvil](../../../../../translated_images/es/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Para que MQTT gestione una pérdida de conectividad, el dispositivo y el código del servidor deberán encargarse de garantizar la entrega de los mensajes, si es necesario; por ejemplo, exigiendo que se responda a todos los mensajes enviados con mensajes adicionales en un tema de respuesta y, si no se recibe respuesta, poniéndolos en cola manualmente para volver a enviarlos más tarde.

## Comandos

Los comandos son mensajes que la nube envía a un dispositivo para indicarle que haga algo. La mayoría de las veces esto implica producir algún tipo de salida mediante un actuador, pero también puede ser una instrucción para el propio dispositivo, como reiniciarse o recopilar telemetría adicional y devolverla como respuesta al comando.

![Un termostato conectado a Internet que recibe un comando para encender la calefacción](../../../../../translated_images/es/commands.d6c06bbbb3a02cce.webp)

Un termostato podría recibir de la nube un comando para encender la calefacción. Si el servicio en la nube determina, a partir de los datos de telemetría de todos los sensores, que la calefacción debe estar encendida, envía el comando correspondiente.

### Enviar comandos al agente MQTT

El siguiente paso para nuestra luz nocturna controlada por Internet es que el código del servidor envíe un comando al dispositivo IoT para controlar la luz según los niveles de luz que detecte.

1. Abre el código del servidor en VS Code

1. Añade la siguiente línea después de la declaración de `client_telemetry_topic` para definir a qué tema enviar los comandos:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Añade el siguiente código al final de la función `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Esto envía un mensaje JSON al tema de comandos con el valor de `led_on` establecido en true o false, según si el nivel de luz es inferior a 300 o no. Si es inferior a 300, se envía true para indicarle al dispositivo que encienda el LED.

1. Ejecuta el código como antes

1. Ajusta los niveles de luz que detecta tu dispositivo físico o virtual. Los mensajes recibidos y los comandos enviados aparecerán en el terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 La telemetría y los comandos se envían, cada uno, en un único tema. Esto significa que la telemetría de varios dispositivos aparecerá en el mismo tema de telemetría y que los comandos para varios dispositivos aparecerán en el mismo tema de comandos. Si quisieras enviar un comando a un dispositivo específico, podrías usar varios temas con nombres que incluyan un ID de dispositivo único, como `/commands/device1`, `/commands/device2`. De ese modo, un dispositivo puede escuchar únicamente los mensajes destinados a él.

> 💁 Puedes encontrar este código en la carpeta [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Gestionar comandos en el dispositivo IoT

Ahora que el servidor envía comandos, puedes añadir código al dispositivo IoT para gestionarlos y controlar el LED.

Sigue el paso correspondiente a continuación para escuchar los comandos del agente MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Ordenador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-commands.md)

Cuando hayas escrito y ejecutado este código, prueba a cambiar los niveles de luz. Observa la salida del servidor y del dispositivo, y mira el LED mientras cambias los niveles de luz.

### Pérdida de conectividad

¿Qué debería hacer un servicio en la nube si necesita enviar un comando a un dispositivo IoT que está desconectado? De nuevo, la respuesta es: depende.

Si el comando más reciente sustituye a uno anterior, probablemente se puedan ignorar los anteriores. Si un servicio en la nube envía un comando para encender la calefacción y luego envía otro para apagarla, puede ignorarse el comando de encendido y no volver a enviarse.

Si los comandos deben procesarse en secuencia, por ejemplo, subir el brazo robótico y luego cerrar la pinza, deberán enviarse en orden una vez restablecida la conectividad.

✅ Si es necesario, ¿cómo podrían el dispositivo o el código del servidor garantizar que los comandos siempre se envíen y gestionen en orden a través de MQTT?

---

## 🚀 Desafío

El desafío de las tres últimas lecciones consistía en enumerar tantos dispositivos IoT como pudieras encontrar en tu casa, escuela o lugar de trabajo, decidir si están basados en microcontroladores, ordenadores de placa única o incluso una combinación de ambos, y pensar qué sensores y actuadores utilizan.

Para estos dispositivos, piensa qué mensajes podrían enviar o recibir. ¿Qué telemetría envían? ¿Qué mensajes o comandos podrían recibir? ¿Crees que son seguros?

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Repaso y autoestudio

Lee más sobre MQTT en la [página de MQTT de Wikipedia](https://wikipedia.org/wiki/MQTT).

Prueba a ejecutar tu propio broker MQTT usando [Mosquitto](https://www.mosquitto.org) y conectarte a él desde el código de tu dispositivo IoT y del servidor.

> 💁 Consejo: de forma predeterminada, Mosquitto no permite conexiones anónimas (es decir, conexiones sin nombre de usuario ni contraseña), y no permite conexiones desde fuera del equipo en el que se está ejecutando.
> Puedes solucionarlo con un [`mosquitto.conf` archivo de configuración](https://www.mosquitto.org/man/mosquitto-conf-5.html) con lo siguiente:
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