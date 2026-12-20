# Migra tu planta a la nube

![Resumen de la lección en forma de apunte visual](../../../../../translated_images/es/lesson-8.3f21f3c11159e6a0.webp)

> Apunte visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

Esta lección se impartió como parte de la serie [Proyecto 2 de IoT para principiantes: agricultura digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Conecta tu dispositivo a la nube con Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introducción

En la lección anterior, aprendiste a conectar tu planta a un agente MQTT y a controlar un relé desde código de servidor que se ejecutaba localmente. Esto constituye la base de un sistema automatizado de riego conectado a Internet, como los que se usan tanto para plantas individuales en casa como en explotaciones agrícolas comerciales.

El dispositivo IoT se comunicaba con un agente MQTT público para demostrar los principios, pero esta no es la forma más fiable ni segura de hacerlo. En esta lección aprenderás sobre la nube y las capacidades de IoT que ofrecen los servicios de nube pública. También aprenderás a migrar tu planta del agente MQTT público a uno de estos servicios en la nube.

En esta lección veremos:

* [¿Qué es la nube?](#what-is-the-cloud)
* [Crear una suscripción a la nube](#create-a-cloud-subscription)
* [Servicios de IoT en la nube](#cloud-iot-services)
* [Crear un servicio de IoT en la nube](#create-an-iot-service-in-the-cloud)
* [Comunicarse con IoT Hub](#communicate-with-iot-hub)
* [Conectar tu dispositivo al servicio de IoT](#connect-your-device-to-the-iot-service)

## ¿Qué es la nube?

Antes de la nube, cuando una empresa quería ofrecer servicios a sus empleados (como bases de datos o almacenamiento de archivos), o al público (como sitios web), construía y mantenía un centro de datos. Podía tratarse de una habitación con unos pocos equipos o de un edificio con muchos equipos. La empresa se encargaba de todo, incluidos:

* La compra de equipos
* El mantenimiento del hardware
* La energía y la refrigeración
* Las redes
* La seguridad, tanto del edificio como del software de los equipos
* La instalación y las actualizaciones del software

Esto podía ser muy caro, requería empleados con una amplia gama de habilidades y los cambios necesarios podían tardar mucho en implementarse. Por ejemplo, si una tienda en línea necesitaba prepararse para una temporada festiva con mucho movimiento, tenía que planificar con meses de antelación la compra de más hardware, su configuración e instalación, además de instalar el software necesario para gestionar las ventas. Cuando terminaba la temporada festiva y las ventas volvían a bajar, se quedaba con equipos que ya había pagado, pero que permanecían inactivos hasta la siguiente temporada alta.

✅ ¿Crees que esto permitiría a las empresas actuar con rapidez? Si una tienda de ropa en línea se volviera popular de repente porque una celebridad apareciera con su ropa, ¿podría aumentar su capacidad de computación con suficiente rapidez para atender el aumento repentino de pedidos?

### El ordenador de otra persona

A menudo se hace referencia a la nube, en tono de broma, como «el ordenador de otra persona». La idea inicial era sencilla: en vez de comprar ordenadores, alquilas el ordenador de otra persona. Esa otra persona, un proveedor de servicios de computación en la nube, administraría enormes centros de datos. Se encargaría de comprar e instalar el hardware, gestionar la energía y la refrigeración, las redes, la seguridad del edificio y las actualizaciones de hardware y software: de todo. Como cliente, alquilarías los ordenadores que necesitas, alquilando más cuando aumenta la demanda y reduciendo la cantidad alquilada si esta disminuye. Estos centros de datos en la nube están repartidos por todo el mundo.

![Un centro de datos de Microsoft en la nube](../../../../../translated_images/es/azure-region-existing.73f704604f2aa6cb.webp)
![Ampliación planificada de un centro de datos de Microsoft en la nube](../../../../../translated_images/es/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Estos centros de datos pueden ocupar varios kilómetros cuadrados. Las imágenes de arriba se tomaron hace unos años en un centro de datos de Microsoft en la nube y muestran el tamaño inicial, junto con una ampliación planificada. El área despejada para la ampliación supera los 5 kilómetros cuadrados.

> 💁 Estos centros de datos requieren tanta energía que algunos tienen sus propias centrales eléctricas. Debido a su tamaño y al nivel de inversión de los proveedores de servicios en la nube, suelen ser muy respetuosos con el medio ambiente. Son más eficientes que una gran cantidad de centros de datos pequeños, funcionan principalmente con energía renovable y los proveedores de servicios en la nube se esfuerzan por reducir los residuos y el consumo de agua, y por replantar bosques para compensar los que se talan para construir centros de datos. Puedes leer más sobre cómo trabaja un proveedor de servicios en la nube para mejorar la sostenibilidad en el [sitio sobre sostenibilidad de Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Investiga un poco: lee sobre las principales nubes, como [Azure de Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) o [GCP de Google](https://cloud.google.com). ¿Cuántos centros de datos tienen y dónde están ubicados en el mundo?

El uso de la nube reduce los costos de las empresas y les permite centrarse en lo que mejor saben hacer, dejando los conocimientos especializados sobre computación en la nube en manos del proveedor. Las empresas ya no necesitan alquilar ni comprar espacio en centros de datos, pagar a distintos proveedores por la conectividad y la energía, ni contratar especialistas. En su lugar, pueden pagar una única factura mensual al proveedor de servicios en la nube para que se encargue de todo.

Así, el proveedor de servicios en la nube puede aprovechar las economías de escala para reducir los costos: compra equipos al por mayor a menor precio, invierte en herramientas para reducir el trabajo de mantenimiento e incluso diseña y construye su propio hardware para mejorar su oferta de servicios en la nube.

### Microsoft Azure

Azure es la nube para desarrolladores de Microsoft, y es la que usarás en estas lecciones. El siguiente video ofrece una breve descripción general de Azure:

[![Video de descripción general de Azure](../../../../../translated_images/es/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Crear una suscripción a la nube

Para usar servicios en la nube, tendrás que registrarte para obtener una suscripción con un proveedor de servicios en la nube. En esta lección, te registrarás para obtener una suscripción a Microsoft Azure. Si ya tienes una suscripción a Azure, puedes omitir esta tarea. Los detalles de la suscripción que se describen aquí son correctos en el momento de redactar este contenido, pero pueden cambiar.

> 💁 Si estás accediendo a estas lecciones a través de tu centro educativo, es posible que ya tengas una suscripción a Azure disponible. Consúltalo con tu profesor.

Hay dos tipos de suscripción gratuita a Azure a los que puedes registrarte:

* **Azure for Students** : es una suscripción diseñada para estudiantes mayores de 18 años. No necesitas una tarjeta de crédito para registrarte y usas el correo electrónico de tu centro educativo para validar que eres estudiante. Al registrarte, obtienes US$100 para gastar en recursos en la nube, además de servicios gratuitos, incluida una versión gratuita de un servicio de IoT. Tiene una duración de 12 meses y puedes renovarla cada año que sigas siendo estudiante.

* **Suscripción gratuita a Azure** : es una suscripción para quienes no son estudiantes. Necesitarás una tarjeta de crédito para registrarte, pero no se te cobrará; solo se utiliza para verificar que eres una persona real y no un bot. Obtienes $200 de crédito para usar en cualquier servicio durante los primeros 30 días, además de niveles gratuitos de los servicios de Azure. Una vez que hayas agotado el crédito, no se te cobrará en la tarjeta a menos que cambies a una suscripción de pago por uso.

> 💁 Microsoft ofrece una suscripción Azure for Students Starter para estudiantes menores de 18 años, pero en el momento de redactar este contenido no admite servicios de IoT.

### Tarea: registrarse para obtener una suscripción gratuita a la nube

Si tienes 18 años o más y eres estudiante, puedes registrarte para obtener una suscripción Azure for Students. Tendrás que validarla con una dirección de correo electrónico de tu centro educativo. Puedes hacerlo de una de estas dos maneras:

* Regístrate para obtener el paquete para desarrolladores estudiantes de GitHub en [education.github.com/pack](https://education.github.com/pack). Esto te da acceso a una variedad de herramientas y ofertas, incluidos GitHub y Microsoft Azure. Una vez que te hayas registrado para obtener el paquete para desarrolladores, podrás activar la oferta Azure for Students.

* Regístrate directamente para obtener una cuenta Azure for Students en [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Si no se reconoce la dirección de correo electrónico de tu centro educativo, crea un [issue en este repositorio](https://github.com/Microsoft/IoT-For-Beginners/issues) y veremos si se puede añadir a la lista de direcciones permitidas de Azure for Students.

Si no eres estudiante o no tienes una dirección de correo electrónico válida de tu centro educativo, puedes registrarte para obtener una suscripción Azure Free.

* Regístrate para obtener una suscripción Azure Free en [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Servicios de IoT en la nube

El agente MQTT de prueba público que has estado usando es una herramienta estupenda para aprender, pero tiene varios inconvenientes para su uso en un entorno comercial:

* Fiabilidad: es un servicio gratuito sin garantías y puede dejar de estar disponible en cualquier momento
* Seguridad: es público, por lo que cualquiera podría escuchar tus datos de telemetría o enviar comandos para controlar tu hardware
* Rendimiento: está diseñado para unas pocas pruebas de mensajes, así que no podría gestionar un gran volumen de mensajes
* Detección: no hay forma de saber qué dispositivos están conectados

Los servicios de IoT en la nube resuelven estos problemas. Los mantienen grandes proveedores de servicios en la nube, que invierten mucho en fiabilidad y están disponibles para solucionar cualquier problema que pueda surgir. Incorporan medidas de seguridad para impedir que los hackers lean tus datos o envíen comandos maliciosos. Además, ofrecen un alto rendimiento y pueden gestionar millones de mensajes al día, aprovechando la nube para escalar según sea necesario.

> 💁 Aunque estas ventajas tienen un costo mensual, la mayoría de los proveedores de servicios en la nube ofrecen una versión gratuita de su servicio de IoT, con un límite en la cantidad diaria de mensajes o en el número de dispositivos que se pueden conectar. Esta versión gratuita suele ser más que suficiente para que un desarrollador aprenda a usar el servicio. En esta lección usarás una versión gratuita.

Los dispositivos IoT se conectan a un servicio en la nube mediante un SDK de dispositivo (una biblioteca que proporciona código para trabajar con las funciones del servicio), o directamente a través de un protocolo de comunicación como MQTT o HTTP. El SDK de dispositivo suele ser la opción más sencilla, ya que se encarga de todo por ti, por ejemplo, de saber a qué temas publicar mensajes o a cuáles suscribirse, y de cómo gestionar la seguridad.

![Los dispositivos se conectan a un servicio mediante un SDK de dispositivo. El código del servidor también se conecta al servicio a través de un SDK](../../../../../translated_images/es/iot-service-connectivity.7e873847921a5d6f.webp)

A continuación, tu dispositivo se comunica con otras partes de tu aplicación a través de este servicio, de forma similar a como enviabas datos de telemetría y recibías comandos mediante MQTT. Por lo general, esto se hace con un SDK del servicio o una biblioteca similar. Los mensajes van de tu dispositivo al servicio, donde otros componentes de la aplicación pueden leerlos; luego también se pueden enviar mensajes de vuelta a tu dispositivo.

![Los dispositivos sin una clave secreta válida no pueden conectarse al servicio de IoT](../../../../../translated_images/es/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Estos servicios implementan medidas de seguridad manteniendo información sobre todos los dispositivos que pueden conectarse y enviar datos. Para ello, pueden registrar previamente los dispositivos en el servicio o proporcionarles claves secretas o certificados que puedan usar para registrarse en el servicio la primera vez que se conecten. Los dispositivos desconocidos no pueden conectarse: si lo intentan, el servicio rechaza la conexión e ignora los mensajes que envían.

✅ Investiga un poco: ¿Qué desventajas tiene un servicio de IoT abierto al que cualquier dispositivo o código puede conectarse? ¿Puedes encontrar ejemplos concretos de hackers que se hayan aprovechado de ello?

Otros componentes de tu aplicación pueden conectarse al servicio de IoT, averiguar qué dispositivos están conectados o registrados y comunicarse con ellos directamente, en conjunto o de forma individual.

> 💁 Los servicios de IoT también ofrecen funciones adicionales, y los proveedores de servicios en la nube tienen otros servicios y aplicaciones que se pueden conectar a ellos. Por ejemplo, si quieres almacenar en una base de datos todos los mensajes de telemetría enviados por todos los dispositivos, normalmente bastan unos pocos clics en la herramienta de configuración del proveedor de servicios en la nube para conectar el servicio a una base de datos y transmitirle los datos.

## Crear un servicio de IoT en la nube

Ahora que tienes una suscripción a Azure, puedes registrarte para obtener un servicio de IoT. El servicio de IoT de Microsoft se llama Azure IoT Hub.

![El logotipo de Azure IoT Hub](../../../../../translated_images/es/azure-iot-hub-logo.28a19de76d0a1932.webp)

El siguiente video ofrece una breve descripción general de Azure IoT Hub:

[![Video de descripción general de Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Haz clic en la imagen de arriba para ver un video

✅ Dedica un momento a investigar y leer la descripción general de IoT Hub en la [documentación de Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Los servicios en la nube disponibles en Azure se pueden configurar a través de un portal web o de una interfaz de línea de comandos (CLI). Para esta tarea, usarás la CLI.

### Tarea: instalar la CLI de Azure

Para usar la CLI de Azure, primero debes instalarla en tu PC o Mac.

1. Sigue las instrucciones de la [documentación de la CLI de Azure](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) para instalar la CLI.

1. La CLI de Azure admite varias extensiones que añaden funciones para administrar una amplia variedad de servicios de Azure. Instala la extensión de IoT ejecutando el siguiente comando desde la línea de comandos o el terminal:

    ```sh
    az extension add --name azure-iot
    ```

1. Ejecuta el siguiente comando desde la línea de comandos o el terminal para iniciar sesión en tu suscripción a Azure mediante la CLI de Azure.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Si tienes varias suscripciones de Azure, como una proporcionada por tu escuela y tu propia suscripción de Azure for Students, tendrás que seleccionar la que quieras usar. Ejecuta el siguiente comando para enumerar todas las suscripciones a las que tienes acceso:

    ```sh
    az account list --output table
    ```

    En el resultado, verás el nombre de cada suscripción junto con su `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Para seleccionar la suscripción que quieres usar, ejecuta el siguiente comando:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Reemplaza `<SubscriptionId>` por el Id de la suscripción que quieres usar. Después de ejecutar este comando, vuelve a ejecutar el comando para enumerar tus cuentas. Verás que la columna `IsDefault` aparecerá marcada como `True` para la suscripción que acabas de establecer.

### Tarea: crear un grupo de recursos

Los servicios de Azure, como las instancias de IoT Hub, las máquinas virtuales, las bases de datos o los servicios de IA, se denominan **recursos**. Cada recurso debe estar dentro de un **grupo de recursos**, una agrupación lógica de uno o más recursos.

> 💁 El uso de grupos de recursos te permite administrar varios servicios a la vez. Por ejemplo, cuando hayas terminado todas las lecciones de este proyecto, puedes eliminar el grupo de recursos y se eliminarán automáticamente todos los recursos que contenga.

1. Hay varios centros de datos de Azure repartidos por todo el mundo, divididos en regiones. Cuando creas un recurso o un grupo de recursos de Azure, tienes que especificar dónde quieres crearlo. Ejecuta el siguiente comando para obtener la lista de ubicaciones:

    ```sh
    az account list-locations --output table
    ```

    Verás una lista de ubicaciones. Esta lista será larga.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Anota el valor de la columna `Name` de la región más cercana a ti. Puedes encontrar las regiones en un mapa en la página de [geografías de Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Ejecuta el siguiente comando para crear un grupo de recursos llamado `soil-moisture-sensor`. Los nombres de los grupos de recursos deben ser únicos dentro de tu suscripción.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Reemplaza `<location>` por la ubicación que seleccionaste en el paso anterior.

### Tarea: crear un IoT Hub

Ahora puedes crear un recurso de IoT Hub en tu grupo de recursos.

1. Usa el siguiente comando para crear tu recurso de IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Reemplaza `<hub_name>` por un nombre para tu hub. Este nombre debe ser único globalmente, es decir, ningún otro IoT Hub creado por otra persona puede tener el mismo nombre. Este nombre se usa en una URL que apunta al hub, por lo que debe ser único. Usa algo como `soil-moisture-sensor-` y añade al final un identificador único, como algunas palabras aleatorias o tu nombre.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Se creará el IoT Hub. Esto puede tardar alrededor de un minuto.

## Comunicarse con IoT Hub

En la lección anterior, usaste MQTT y enviaste mensajes de ida y vuelta sobre distintos temas, cada uno con una finalidad diferente. En lugar de enviar mensajes sobre distintos temas, IoT Hub tiene varias formas definidas para que el dispositivo se comunique con el hub o para que el hub se comunique con el dispositivo.

> 💁 Internamente, esta comunicación entre IoT Hub y tu dispositivo puede usar MQTT, HTTPS o AMQP.

* Del dispositivo a la nube (D2C) : son mensajes enviados desde un dispositivo a IoT Hub, como los datos de telemetría. Después, el código de tu aplicación puede leerlos desde IoT Hub.

    > 🎓 Internamente, IoT Hub usa un servicio de Azure llamado [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Cuando escribes código para leer los mensajes enviados al hub, estos suelen llamarse eventos.

* De la nube al dispositivo (C2D) : son mensajes enviados desde el código de la aplicación, a través de IoT Hub, a un dispositivo IoT

* Solicitudes de método directo: son mensajes enviados desde el código de la aplicación, a través de IoT Hub, a un dispositivo IoT para solicitarle que haga algo, como controlar un actuador. Estos mensajes requieren una respuesta para que el código de tu aplicación pueda saber si se procesaron correctamente.

* Gemelos de dispositivo: son documentos JSON que se mantienen sincronizados entre el dispositivo y IoT Hub, y se usan para almacenar configuraciones u otras propiedades notificadas por el dispositivo o que se deben establecer en el dispositivo (denominadas deseadas) por IoT Hub.

IoT Hub puede almacenar mensajes y solicitudes de método directo durante un período configurable (que, de forma predeterminada, es de un día), así que, si un dispositivo o el código de una aplicación pierde la conexión, podrá recuperar los mensajes enviados mientras estaba desconectado una vez que se vuelva a conectar. Los gemelos de dispositivo se conservan permanentemente en IoT Hub, por lo que un dispositivo puede volver a conectarse en cualquier momento y obtener el gemelo de dispositivo más reciente.

✅ Investiga: lee más sobre estos tipos de mensajes en las guías de [comunicación del dispositivo a la nube](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)y de [comunicación de la nube al dispositivo](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) en la documentación de IoT Hub.

## Conectar tu dispositivo al servicio IoT

Una vez creado el hub, tu dispositivo IoT podrá conectarse a él. Solo los dispositivos registrados pueden conectarse a un servicio, por lo que primero tendrás que registrar el dispositivo. Al registrarlo, puedes obtener una cadena de conexión que el dispositivo puede usar para conectarse. Esta cadena es específica del dispositivo y contiene información sobre IoT Hub, el dispositivo y una clave secreta que permitirá que este dispositivo se conecte.

> 🎓 Una cadena de conexión es un término genérico para un fragmento de texto que contiene detalles de conexión. Se utilizan al conectarse a IoT Hub, bases de datos y muchos otros servicios. Por lo general, constan de un identificador del servicio, como una URL, e información de seguridad, como una clave secreta. Se proporcionan a los SDK para conectarse al servicio.

> ⚠️ Las cadenas de conexión deben mantenerse seguras! La seguridad se tratará con más detalle en una lección futura.

### Tarea: registrar tu dispositivo IoT

Puedes registrar el dispositivo IoT en tu IoT Hub mediante la CLI de Azure.

1. Ejecuta el siguiente comando para registrar un dispositivo:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Cuando tu dispositivo IoT se conecta a tu IoT Hub mediante el SDK, debe usar una cadena de conexión que proporcione la URL del hub junto con una clave secreta. Ejecuta el siguiente comando para obtener la cadena de conexión:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub.

1. Guarda la cadena de conexión que aparece en el resultado, ya que la necesitarás más adelante.

### Tarea: conectar tu dispositivo IoT a la nube

Sigue la guía correspondiente para conectar tu dispositivo IoT a la nube:

* [Arduino: Wio Terminal](wio-terminal-connect-hub.md)
* [Computadora de placa única: Raspberry Pi/Dispositivo IoT virtual](single-board-computer-connect-hub.md)

### Tarea: supervisar eventos

Por ahora, no actualizarás el código del servidor. En su lugar, puedes usar la CLI de Azure para supervisar los eventos de tu dispositivo IoT.

1. Asegúrate de que tu dispositivo IoT esté en funcionamiento y enviando valores de telemetría de humedad del suelo

1. Ejecuta el siguiente comando en el símbolo del sistema o terminal para supervisar los mensajes enviados a tu IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    El contenido de `payload` coincidirá con el mensaje enviado por tu dispositivo IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Estos mensajes tienen varias propiedades adjuntas automáticamente, como la marca de tiempo en que se enviaron. Se conocen como *anotaciones*. Para ver todas las anotaciones del mensaje, ejecuta el siguiente comando:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Los valores de hora de las anotaciones están en [hora UNIX](https://wikipedia.org/wiki/Unix_time), que representa el número de segundos transcurridos desde la medianoche del 1 de<sup>de</sup> enero de 1970.

    Exit the event monitor when you are done.

### Tarea: controlar tu dispositivo IoT

También puedes usar la CLI de Azure para llamar a métodos directos en tu dispositivo IoT.

1. Ejecuta el siguiente comando en el símbolo del sistema o terminal para invocar el método `relay_on` en el dispositivo IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Repite el paso anterior, pero establece `--method-name` en `relay_off`. Verás que el relé se apaga y aparecerá el resultado correspondiente de tu dispositivo IoT.

---

## 🚀 Desafío

El nivel gratuito de IoT Hub permite 8.000 mensajes al día. El código que escribiste envía mensajes de telemetría cada 10 segundos. ¿Cuántos mensajes al día supone enviar un mensaje cada 10 segundos?

Piensa con qué frecuencia se deben enviar las mediciones de humedad del suelo. ¿Cómo puedes cambiar tu código para mantenerte dentro del nivel gratuito y comprobarla con la frecuencia necesaria, pero sin hacerlo demasiado a menudo? ¿Y si quisieras añadir un segundo dispositivo?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Repaso y estudio autónomo

El SDK de IoT Hub es de código abierto tanto para Arduino como para Python. En los repositorios de código de GitHub hay varios ejemplos que muestran cómo trabajar con distintas características de IoT Hub.

* Si usas un Wio Terminal, consulta los [ejemplos de Arduino en GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Si usas una Raspberry Pi o un dispositivo virtual, consulta los [ejemplos de Python en GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Tarea

[Aprende sobre los servicios en la nube](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->