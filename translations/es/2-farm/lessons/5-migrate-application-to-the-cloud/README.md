# Migra la lógica de tu aplicación a la nube

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-9.dfe99c8e891f48e1.webp)

> Apuntes visuales de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en un tamaño más grande.


Esta lección se impartió como parte de la serie [Proyecto 2 de IoT para principiantes: agricultura digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Controla tu dispositivo IoT con código sin servidor](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introducción

En la última lección, aprendiste a conectar la monitorización de la humedad del suelo de tus plantas y el control de relés a un servicio de IoT basado en la nube. El siguiente paso es trasladar a la nube el código del servidor que controla la temporización del relé. En esta lección aprenderás a hacerlo mediante funciones sin servidor.

En esta lección veremos:

* [¿Qué significa sin servidor?](#what-is-serverless)
* [Crear una aplicación sin servidor](#create-a-serverless-application)
* [Crear un desencadenador de eventos de IoT Hub](#create-an-iot-hub-event-trigger)
* [Enviar solicitudes de métodos directos desde código sin servidor](#send-direct-method-requests-from-serverless-code)
* [Implementar el código sin servidor en la nube](#deploy-your-serverless-code-to-the-cloud)

## ¿Qué significa sin servidor?

La computación sin servidor consiste en crear pequeños bloques de código que se ejecutan en la nube en respuesta a distintos tipos de eventos. Cuando se produce el evento, se ejecuta tu código y se le pasan datos sobre dicho evento. Estos eventos pueden provenir de muchas fuentes distintas, como solicitudes web, mensajes colocados en una cola, cambios en los datos de una base de datos o mensajes enviados a un servicio de IoT por dispositivos IoT.

![Eventos enviados desde un servicio de IoT a un servicio sin servidor y procesados todos a la vez por varias funciones en ejecución](../../../../../translated_images/es/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Si ya has usado desencadenadores de bases de datos, puedes pensar en esto como algo equivalente: código que se activa por un evento, como la inserción de una fila.

![Cuando se envían muchos eventos a la vez, el servicio sin servidor amplía su capacidad para ejecutarlos todos simultáneamente](../../../../../translated_images/es/serverless-scaling.f8c769adf0413fd1.webp)

Tu código solo se ejecuta cuando se produce el evento; el resto del tiempo no hay nada que lo mantenga activo. Se produce el evento, se carga y se ejecuta tu código. Esto hace que la computación sin servidor sea muy escalable: si se producen muchos eventos a la vez, el proveedor de la nube puede ejecutar tu función tantas veces como haga falta, de forma simultánea y en los servidores que tenga disponibles. La desventaja es que, si necesitas compartir información entre eventos, tendrás que guardarla en algún lugar, como una base de datos, en vez de almacenarla en la memoria.

Tu código se escribe como una función que recibe los detalles del evento como parámetro. Puedes utilizar una amplia variedad de lenguajes de programación para escribir estas funciones sin servidor.

> 🎓 A la computación sin servidor también se la conoce como funciones como servicio (FaaS) porque cada desencadenador de evento se implementa como una función en el código.

A pesar de su nombre, la computación sin servidor sí utiliza servidores. Se llama así porque, como desarrollador, no tienes que preocuparte por los servidores necesarios para ejecutar tu código; solo te importa que el código se ejecute en respuesta a un evento. El proveedor de la nube cuenta con un entorno de ejecución sin servidor *entorno de ejecución* que administra la asignación de servidores, redes, almacenamiento, CPU, memoria y todo lo demás que se necesita para ejecutar tu código. Con este modelo no puedes pagar por servidor, ya que no hay ningún servidor. En cambio, pagas por el tiempo que se ejecuta tu código y por la cantidad de memoria utilizada.

> 💰 La computación sin servidor es una de las formas más económicas de ejecutar código en la nube. Por ejemplo, en el momento de escribir esto, un proveedor de la nube permite que todas tus funciones sin servidor se ejecuten un total combinado de 1 000 000 de veces al mes antes de empezar a cobrarte; a partir de ahí cobra US$0.20 por cada 1 000 000 de ejecuciones. Cuando tu código no se está ejecutando, no pagas.

Como desarrollador de IoT, el modelo sin servidor es ideal. Puedes escribir una función que se invoque en respuesta a los mensajes enviados desde cualquier dispositivo IoT conectado a tu servicio de IoT alojado en la nube. Tu código procesará todos los mensajes enviados, pero solo se ejecutará cuando sea necesario.

✅ Repasa el código que escribiste para el servidor, que escucha mensajes a través de MQTT. ¿Cómo podría ejecutarse en la nube mediante computación sin servidor? ¿Cómo crees que habría que modificar el código para admitir la computación sin servidor?

> 💁 El modelo sin servidor se está extendiendo a otros servicios en la nube, además de la ejecución de código. Por ejemplo, hay bases de datos sin servidor en la nube que utilizan un modelo de precios sin servidor, en el que pagas por cada solicitud que se realiza a la base de datos, como una consulta o una inserción. Por lo general, el precio depende de la cantidad de trabajo necesario para atender la solicitud. Por ejemplo, una consulta que selecciona una sola fila mediante una clave principal cuesta menos que una operación compleja que combina muchas tablas y devuelve miles de filas.

## Crear una aplicación sin servidor

El servicio de computación sin servidor de Microsoft se llama Azure Functions.

![El logotipo de Azure Functions](../../../../../translated_images/es/azure-functions-logo.1cfc8e3204c9c44a.webp)

El breve video a continuación ofrece un resumen de Azure Functions

[![Video de resumen de Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Haz clic en la imagen de arriba para ver un video

✅ Tómate un momento para investigar y leer el resumen de Azure Functions en la [documentación de Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Para escribir Azure Functions, primero debes crear una aplicación de Azure Functions en el lenguaje que prefieras. De forma predeterminada, Azure Functions admite Python, JavaScript, TypeScript y C#, F#, Java y Powershell. En esta lección aprenderás a escribir una aplicación de Azure Functions en Python.

> 💁 Azure Functions también admite controladores personalizados, así que puedes escribir tus funciones en cualquier lenguaje que admita solicitudes HTTP, incluidos lenguajes antiguos como COBOL.

Las aplicaciones de Functions constan de uno o varios *desencadenadores* : funciones que responden a eventos. Puedes tener varios desencadenadores en una misma aplicación de Functions, todos ellos con una configuración común. Por ejemplo, en el archivo de configuración de tu aplicación de Functions puedes incluir los datos de conexión de tu IoT Hub, y todas las funciones de la aplicación pueden utilizarlos para conectarse y escuchar eventos.

### Tarea: instalar las herramientas de Azure Functions

> En el momento de escribir esto, las herramientas de código de Azure Functions no funcionan del todo bien con proyectos de Python en Apple Silicon. En su lugar, tendrás que utilizar un Mac con procesador Intel, un PC con Windows o un PC con Linux.

Una gran ventaja de Azure Functions es que puedes ejecutarlas localmente. El mismo entorno de ejecución que se utiliza en la nube puede ejecutarse en tu ordenador, lo que te permite escribir código que responda a mensajes de IoT y ejecutarlo localmente. Incluso puedes depurar el código mientras se procesan los eventos. Cuando estés conforme con el código, podrás implementarlo en la nube.

Las herramientas de Azure Functions están disponibles como una CLI, conocida como Azure Functions Core Tools.

1. Instala las herramientas principales de Azure Functions siguiendo las instrucciones de la [documentación de Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Instala la extensión de Azure Functions para VS Code. Esta extensión permite crear, depurar e implementar funciones de Azure. Consulta la [documentación de la extensión de Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) para obtener instrucciones sobre cómo instalar esta extensión en VS Code.

Al implementar tu aplicación de Azure Functions en la nube, necesita usar una pequeña cantidad de almacenamiento en la nube para guardar elementos como los archivos de la aplicación y los archivos de registro. Cuando ejecutas tu aplicación de Functions localmente, también tienes que conectarte al almacenamiento en la nube, pero puedes usar un emulador de almacenamiento llamado [Azurite](https://github.com/Azure/Azurite). Se ejecuta localmente, pero funciona como el almacenamiento en la nube.

> 🎓 En Azure, el almacenamiento que utiliza Azure Functions es una cuenta de Azure Storage. Estas cuentas pueden almacenar archivos, blobs, datos en tablas o datos en colas. Puedes compartir una cuenta de almacenamiento entre varias aplicaciones, como una aplicación de Functions y una aplicación web.

1. Azurite es una aplicación de Node.js, así que tendrás que instalar Node.js. Encontrarás las instrucciones para descargarlo e instalarlo en el [sitio web de Node.js](https://nodejs.org/). Si utilizas un Mac, también puedes instalarlo desde [Homebrew](https://formulae.brew.sh/formula/node).

1. Instala Azurite con el siguiente comando (`npm` es una herramienta que se instala al instalar Node.js):

    ```sh
    npm install -g azurite
    ```

1. Crea una carpeta llamada `azurite` para que Azurite la utilice para almacenar datos:

    ```sh
    mkdir azurite
    ```

1. Ejecuta Azurite y pásale esta nueva carpeta:

    ```sh
    azurite --location azurite
    ```

    Se iniciará el emulador de almacenamiento Azurite y estará listo para que se conecte el entorno de ejecución local de Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Tarea: crear un proyecto de Azure Functions

La CLI de Azure Functions se puede utilizar para crear una nueva aplicación de Functions.

1. Crea una carpeta para tu aplicación de Functions y accede a ella. Llámala `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Crea un entorno virtual de Python dentro de esta carpeta:

    ```sh
    python3 -m venv .venv
    ```

1. Activa el entorno virtual:

    * En Windows:
        * Si utilizas el Símbolo del sistema o el Símbolo del sistema desde Windows Terminal, ejecuta:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Si utilizas PowerShell, ejecuta:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * En macOS o Linux, ejecuta:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Debes ejecutar estos comandos desde la misma ubicación en la que ejecutaste el comando para crear el entorno virtual. Nunca tendrás que acceder a la carpeta `.venv` ; siempre debes ejecutar el comando de activación y cualquier comando para instalar paquetes o ejecutar código desde la carpeta en la que creaste el entorno virtual.

1. Ejecuta el siguiente comando para crear una aplicación de Functions en esta carpeta:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Esto creará tres archivos dentro de la carpeta actual:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. El archivo `local.settings.json` contiene una configuración para la cuenta de almacenamiento que utilizará la aplicación de Functions. De forma predeterminada, esta configuración está vacía, así que debes establecer un valor. Para conectarte al emulador de almacenamiento local Azurite, establece el siguiente valor:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Instala los paquetes Pip necesarios mediante el archivo de requisitos:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Los paquetes Pip necesarios deben estar en este archivo para que, al implementar la aplicación de Functions en la nube, el entorno de ejecución pueda asegurarse de que se instalen los paquetes correctos.

1. Para comprobar que todo funciona correctamente, puedes iniciar el entorno de ejecución de Functions. Ejecuta el siguiente comando:

    ```sh
    func start
    ```

    Verás que se inicia el entorno de ejecución y que informa que no ha encontrado ningún desencadenador de funciones (desencadenadores).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Si aparece una notificación del firewall, concede acceso, ya que la `func` aplicación necesita poder leer y escribir en la red.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Puedes ignorar estos mensajes siempre que la aplicación de Functions se inicie correctamente y muestre las funciones en ejecución. Como se menciona en [esta pregunta de Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) se puede ignorar.

1. Detén la aplicación de Functions pulsando `ctrl+c`.

1. Abre la carpeta actual en VS Code, ya sea abriendo VS Code y luego esta carpeta, o ejecutando lo siguiente:

    ```sh
    code .
    ```

    VS Code detectará tu proyecto de Functions y mostrará una notificación que dice:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![La notificación](../../../../../translated_images/es/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Asegúrate de que el entorno virtual de Python esté activo en el terminal de VS Code. Si es necesario, termínalo y reinícialo.

## Crear un desencadenador de eventos de IoT Hub

La aplicación de Functions es el armazón de tu código sin servidor. Para responder a los eventos de IoT Hub, puedes agregar un desencadenador de IoT Hub a esta aplicación. Este desencadenador debe conectarse al flujo de mensajes que se envían a IoT Hub y responder a ellos. Para obtener este flujo de mensajes, el desencadenador debe conectarse al *punto de conexión compatible con Event Hubs*.

IoT Hub se basa en otro servicio de Azure llamado Azure Event Hubs. Event Hubs es un servicio que permite enviar y recibir mensajes; IoT Hub amplía esta funcionalidad para agregar características para dispositivos IoT. La forma de conectarse para leer mensajes de IoT Hub es la misma que se usaría con Event Hubs.

✅ Investiga un poco: Lee la descripción general de Event Hubs en la documentación de [Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). ¿Cómo se comparan sus características básicas con las de IoT Hub?

Para que un dispositivo IoT se conecte a IoT Hub, debe usar una clave secreta que garantice que solo puedan conectarse los dispositivos autorizados. Lo mismo se aplica al conectarse para leer mensajes: tu código necesitará una cadena de conexión que contenga una clave secreta, además de los detalles de IoT Hub.

> 💁 La cadena de conexión predeterminada que obtienes tiene permisos de **iothubowner** , que otorgan permisos completos en IoT Hub a cualquier código que la use. Lo ideal es conectarse con el nivel mínimo de permisos necesario. Esto se tratará en la próxima lección.

Una vez que el desencadenador se haya conectado, se llamará al código de la función por cada mensaje enviado a IoT Hub, independientemente del dispositivo que lo haya enviado. El mensaje se pasará al desencadenador como parámetro.

### Tarea: obtener la cadena de conexión del punto de conexión compatible con Event Hubs

1. Desde el terminal de VS Code, ejecuta el siguiente comando para obtener la cadena de conexión del punto de conexión compatible con Event Hubs de IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub.

1. En VS Code, abre el archivo `local.settings.json` . Agrega el siguiente valor adicional dentro de la `Values` sección:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Reemplaza `<connection string>` por el valor del paso anterior. Tendrás que agregar una coma después de la línea anterior para que el JSON sea válido.

### Tarea: crear un desencadenador de eventos

Ya puedes crear el desencadenador de eventos.

1. Desde el terminal de VS Code, ejecuta el siguiente comando dentro de la carpeta `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Esto crea una nueva función llamada `iot-hub-trigger`. El desencadenador se conectará al punto de conexión compatible con Event Hubs en IoT Hub, así que puedes usar un desencadenador de Event Hubs. No existe un desencadenador específico de IoT Hub.

Esto creará una carpeta dentro de la carpeta `soil-moisture-trigger` llamada `iot-hub-trigger` que contiene esta función. Esta carpeta tendrá los siguientes archivos:

* `__init__.py` - este es el archivo de código Python que contiene el desencadenador y usa la convención estándar de nombres de archivos de Python para convertir esta carpeta en un módulo de Python.

    Este archivo contendrá el siguiente código:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    El elemento principal del desencadenador es la función `main` . Es esta función la que se llama con los eventos de IoT Hub. Esta función tiene un parámetro llamado `event` que contiene un `EventHubEvent`. Cada vez que se envía un mensaje a IoT Hub, se llama a esta función y se le pasa ese mensaje como `event`, junto con propiedades que son iguales a las anotaciones que viste en la lección anterior.

    The core of this function logs the event.

* `function.json` - contiene la configuración del desencadenador. La configuración principal está en una sección llamada `bindings`. Un enlace es el término que se usa para una conexión entre Azure Functions y otros servicios de Azure. Esta función tiene un enlace de entrada a un centro de eventos: se conecta a un centro de eventos y recibe datos.

    > 💁 También puedes tener enlaces de salida para enviar el resultado de una función a otro servicio. Por ejemplo, podrías agregar un enlace de salida a una base de datos y devolver el evento de IoT Hub desde la función; se insertaría automáticamente en la base de datos.

    ✅ Investiga un poco: Lee sobre los enlaces en la documentación de conceptos de [desencadenadores y enlaces de Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    La sección `bindings` incluye la configuración del enlace. Los valores que interesan son:

  * `"type": "eventHubTrigger"` - esto indica a la función que debe escuchar los eventos de un centro de eventos
  * `"name": "events"` - este es el nombre del parámetro que se usará para los eventos del centro de eventos. Coincide con el nombre del parámetro de la `main` función del código Python.
  * `"direction": "in"` - este es un enlace de entrada: los datos del centro de eventos llegan a la función
  * `"connection": ""` - esto define el nombre de la configuración de la que se leerá la cadena de conexión. Cuando se ejecuta localmente, esta configuración se leerá del archivo `local.settings.json` .

    > 💁 La cadena de conexión no se puede almacenar en el archivo `function.json` ; debe leerse de la configuración. Esto evita que expongas accidentalmente la cadena de conexión.

1. Debido a [un error en la plantilla de Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), el `function.json` tiene un valor incorrecto para el campo `cardinality` Actualiza este campo de `many` a `one`:

    ```json
    "cardinality": "one",
    ```

1. Actualiza el valor de `"connection"` en el archivo `function.json` para que apunte al nuevo valor que agregaste al archivo `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Recuerda: debe apuntar a la configuración, no contener la cadena de conexión real.

1. La cadena de conexión contiene el valor `eventHubName` , así que debes borrar el valor correspondiente en el archivo `function.json` . Actualízalo para que sea una cadena vacía:

    ```json
    "eventHubName": "",
    ```

### Tarea: ejecutar el desencadenador de eventos

1. Asegúrate de no estar ejecutando el monitor de eventos de IoT Hub. Si se está ejecutando al mismo tiempo que la aplicación de Functions, esta no podrá conectarse ni consumir eventos.

    > 💁 Varias aplicaciones pueden conectarse a los puntos de conexión de IoT Hub usando distintos *grupos de consumidores*. . Esto se tratará en una lección posterior.

1. Para ejecutar la aplicación de Functions, ejecuta el siguiente comando desde el terminal de VS Code:

    ```sh
    func start
    ```

    La aplicación de Functions se iniciará y detectará la función `iot-hub-trigger` . Luego procesará todos los eventos que se hayan enviado a IoT Hub durante el último día.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Cada llamada a la función estará delimitada por un bloque `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` en el resultado, para que puedas ver cuántos mensajes se procesaron en cada llamada a la función.

1. Asegúrate de que el dispositivo IoT esté en funcionamiento. Verás que aparecen nuevos mensajes de humedad del suelo en la aplicación de Functions.

1. Detén y reinicia la aplicación de Functions. Verás que no vuelve a procesar mensajes anteriores, sino que solo procesa los nuevos.

> 💁 VS Code también permite depurar tus Functions. Puedes establecer puntos de interrupción haciendo clic en el margen junto al inicio de cada línea de código, o colocando el cursor en una línea de código y seleccionando *Ejecutar -> Alternar punto de interrupción*, o presionando `F9`. Puedes iniciar el depurador seleccionando *Ejecutar -> Iniciar depuración*, presionando `F5`o seleccionando el panel *Ejecutar y depurar* y haciendo clic en el botón **Iniciar depuración** . Así podrás ver los detalles de los eventos que se están procesando.

#### Solución de problemas

* Si recibes el siguiente error:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Comprueba que Azurite esté en ejecución y que hayas establecido el valor `AzureWebJobsStorage` en el archivo `local.settings.json` como `UseDevelopmentStorage=true`.

* Si recibes el siguiente error:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Comprueba que hayas establecido el valor `cardinality` en el archivo `function.json` como `one`.

* Si recibes el siguiente error:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Comprueba que hayas establecido el valor `eventHubName` en el archivo `function.json` como una cadena vacía.

## Enviar solicitudes de métodos directos desde código sin servidor

Hasta ahora, la aplicación de Functions ha estado escuchando mensajes de IoT Hub mediante el punto de conexión compatible con Event Hubs. Ahora necesitas enviar comandos al dispositivo IoT. Para ello, se usa una conexión diferente a IoT Hub mediante *Registry Manager*. Registry Manager es una herramienta que permite ver qué dispositivos están registrados en IoT Hub y comunicarse con ellos enviando mensajes de la nube al dispositivo, solicitudes de métodos directos o actualizaciones del dispositivo gemelo. También puedes usarla para registrar, actualizar o eliminar dispositivos IoT de IoT Hub.

Para conectarte a Registry Manager, necesitas una cadena de conexión.

### Tarea: obtener la cadena de conexión de Registry Manager

1. Para obtener la cadena de conexión, ejecuta el siguiente comando:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. En VS Code, abre el archivo `local.settings.json` . Agrega el siguiente valor adicional dentro de la `Values` sección:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Reemplaza `<connection string>` por el valor del paso anterior. Tendrás que agregar una coma después de la línea anterior para que el JSON sea válido.

### Tarea: enviar una solicitud de método directo a un dispositivo

1. El SDK de Registry Manager está disponible mediante un paquete de Pip. Agrega la siguiente línea al archivo `requirements.txt` para agregar la dependencia de este paquete:

    ```sh
    azure-iot-hub
    ```

1. Asegúrate de que el entorno virtual esté activado en el terminal de VS Code y ejecuta el siguiente comando para instalar los paquetes de Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Agrega las siguientes importaciones al archivo `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Esto importa algunas bibliotecas del sistema, así como las bibliotecas para interactuar con Registry Manager y enviar solicitudes de métodos directos.

1. Elimina el código que está dentro del método `main` , pero conserva el método.

1. En el método `main` , agrega el siguiente código:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Este código extrae el cuerpo del evento, que contiene el mensaje JSON enviado por el dispositivo IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Debajo de esto, agrega el siguiente código:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Este código obtiene la humedad del suelo del mensaje. Luego la comprueba y, según su valor, crea una clase auxiliar para la solicitud de método directo para `relay_on` o `relay_off` el método directo. La solicitud del método no necesita una carga útil, así que se envía un documento JSON vacío.

1. Debajo de esto, agrega el siguiente código:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Este código carga `REGISTRY_MANAGER_CONNECTION_STRING` desde el archivo `local.settings.json` . Los valores de este archivo están disponibles como variables de entorno y se pueden leer mediante la función `os.environ` , que devuelve un diccionario con todas las variables de entorno.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Debajo de esto, agrega el siguiente código:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Este código indica al administrador del registro que envíe la solicitud de método directo al dispositivo que envió la telemetría.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Ejecuta la aplicación de Functions y asegúrate de que tu dispositivo IoT esté enviando datos. Verás cómo se procesan los mensajes y se envían las solicitudes de método directo. Mueve el sensor de humedad del suelo para sacarlo y volverlo a introducir en la tierra para observar cómo cambian los valores y cómo se enciende y se apaga el relé.

> 💁 Puedes encontrar este código en la carpeta [código/funciones](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Implementa tu código sin servidor en la nube

Tu código ya funciona localmente, así que el siguiente paso es implementar la aplicación de Functions en la nube.

### Tarea: crear los recursos en la nube

Tu aplicación de Functions debe implementarse en un recurso de aplicación de Functions de Azure, dentro del grupo de recursos que creaste para tu IoT Hub. También tendrás que crear una cuenta de almacenamiento en Azure para reemplazar la que estás emulando localmente.

1. Ejecuta el siguiente comando para crear una cuenta de almacenamiento:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Reemplaza `<storage_name>` por un nombre para tu cuenta de almacenamiento. Este debe ser único a nivel global, ya que forma parte de la URL que se usa para acceder a la cuenta de almacenamiento. Solo puedes usar letras minúsculas y números en este nombre, ningún otro carácter, y debe tener un máximo de 24 caracteres. Usa algo como `sms` y agrega al final un identificador único, como unas palabras aleatorias o tu nombre.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Ejecuta el siguiente comando para crear una aplicación de Functions:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Reemplaza `<location>` por la ubicación que usaste al crear el grupo de recursos en la lección anterior.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Tarea: cargar la configuración de la aplicación

Cuando desarrollaste tu aplicación de Functions, guardaste algunas opciones de configuración en el `local.settings.json` archivo para las cadenas de conexión de tu IoT Hub. Deben escribirse en la configuración de la aplicación de tu aplicación de Functions en Azure para que tu código pueda usarlas.

> 🎓 El `local.settings.json` archivo es solo para la configuración del desarrollo local y no debe incluirse en el control de código fuente, como GitHub. Cuando se implementa en la nube, se usa la configuración de la aplicación. La configuración de la aplicación consiste en pares clave/valor alojados en la nube, que se leen desde variables de entorno, ya sea en el código o en el entorno de ejecución, al conectar el código a IoT Hub.

1. Ejecuta el siguiente comando para establecer la configuración `IOT_HUB_CONNECTION_STRING` en la configuración de la aplicación de la aplicación de Functions:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Reemplaza `<functions_app_name>` por el nombre que usaste para tu aplicación de Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Repite el paso anterior, pero establece el valor de `REGISTRY_MANAGER_CONNECTION_STRING` con el valor correspondiente de tu `local.settings.json` archivo.

Al ejecutar estos comandos, también se mostrará una lista de todas las opciones de configuración de la aplicación para la aplicación de Functions. Puedes usarla para comprobar que los valores estén configurados correctamente.

> 💁 Verás que ya hay un valor establecido para `AzureWebJobsStorage`. En tu `local.settings.json` archivo, esto se estableció con un valor para usar el emulador de almacenamiento local. Al crear la aplicación de Functions, pasaste la cuenta de almacenamiento como parámetro y este valor se establece automáticamente en esta opción de configuración.

### Tarea: implementar tu aplicación de Functions en la nube

Ahora que la aplicación de Functions está lista, puedes implementar tu código.

1. Ejecuta el siguiente comando desde la terminal de VS Code para publicar tu aplicación de Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Reemplaza `<functions_app_name>` por el nombre que usaste para tu aplicación de Functions.

El código se empaquetará y se enviará a la aplicación de Functions, donde se implementará y se iniciará. Verás bastante información en la consola, que terminará con la confirmación de la implementación y una lista de las funciones implementadas. En este caso, la lista solo contendrá el desencadenador.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Asegúrate de que tu dispositivo IoT esté funcionando. Cambia los niveles de humedad ajustando la humedad del suelo o moviendo el sensor para sacarlo y volverlo a introducir en la tierra. Verás cómo se enciende y se apaga el relé a medida que cambia la humedad del suelo.

---

## 🚀 Desafío

En la lección anterior, controlaste la temporización del relé cancelando la suscripción a los mensajes MQTT mientras el relé estaba encendido y durante un breve intervalo después de apagarlo. Aquí no puedes usar este método: no puedes cancelar la suscripción al desencadenador de IoT Hub.

Piensa en diferentes maneras de gestionar esto en tu aplicación de Functions.

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Repaso y estudio autónomo

* Lee sobre la informática sin servidor en la página de [informática sin servidor de Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Lee sobre el uso de la informática sin servidor en Azure, incluidos algunos ejemplos más, en la publicación del blog [Usa la informática sin servidor para tus necesidades de IoT, de Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Obtén más información sobre Azure Functions en el [canal de YouTube de Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Tarea

[Agregar control manual del relé](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->