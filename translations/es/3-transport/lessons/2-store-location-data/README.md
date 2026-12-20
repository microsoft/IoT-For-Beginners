# Almacenar datos de ubicación

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-12.ca7f53039712a3ec.webp)

> Resumen visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introducción

En la última lección, aprendiste a usar un sensor GPS para capturar datos de ubicación. Para usar estos datos para visualizar la ubicación de un camión cargado de alimentos y su recorrido, es necesario enviarlos a un servicio de IoT en la nube y luego almacenarlos en algún lugar.

En esta lección conocerás las distintas formas de almacenar datos de IoT y aprenderás a almacenar datos de tu servicio de IoT mediante código sin servidor.

En esta lección veremos:

* [Datos estructurados y no estructurados](#structured-and-unstructured-data)
* [Enviar datos GPS a un IoT Hub](#send-gps-data-to-an-iot-hub)
* [Rutas de datos calientes, templadas y frías](#hot-warm-and-cold-paths)
* [Manejar eventos GPS mediante código sin servidor](#handle-gps-events-using-serverless-code)
* [Cuentas de Azure Storage](#azure-storage-accounts)
* [Conectar el código sin servidor al almacenamiento](#connect-your-serverless-code-to-storage)

## Datos estructurados y no estructurados

Los sistemas informáticos trabajan con datos, y estos pueden tener todo tipo de formas y tamaños. Pueden variar desde números individuales hasta grandes cantidades de texto, videos e imágenes, y datos de IoT. Por lo general, los datos se pueden dividir en dos categorías: *estructurados* y datos *no estructurados* .

* **Los datos estructurados** son datos con una estructura bien definida y rígida que no cambia y que, por lo general, se organiza en tablas de datos con relaciones entre ellas. Un ejemplo son los datos personales de una persona, como su nombre, fecha de nacimiento y dirección.

* **Los datos no estructurados** son datos sin una estructura rígida y bien definida, incluidos los datos cuya estructura puede cambiar con frecuencia. Un ejemplo son los documentos, como los textos o las hojas de cálculo.

✅ Investiga un poco: ¿Se te ocurren otros ejemplos de datos estructurados y no estructurados?

> 💁 También existen los datos semiestructurados, que tienen estructura, pero no encajan en tablas de datos fijas.

Por lo general, los datos de IoT se consideran datos no estructurados.

Imagina que agregaras dispositivos IoT a una flota de vehículos de una gran explotación agrícola comercial. Quizás quieras usar distintos dispositivos para cada tipo de vehículo. Por ejemplo:

* Para los vehículos agrícolas, como los tractores, querrías datos GPS para asegurarte de que trabajen en los campos correctos.
* Para los camiones de reparto que transportan alimentos a los almacenes, querrías datos GPS, además de datos de velocidad y aceleración, para asegurarte de que el conductor conduzca de forma segura, así como la identidad del conductor y los datos de inicio y/fin de la conducción para garantizar el cumplimiento de las leyes locales sobre las horas de trabajo.
* Para los camiones refrigerados, también querrías datos de temperatura para asegurarte de que los alimentos no se calienten o enfríen demasiado y se estropeen durante el transporte.

Estos datos pueden cambiar constantemente. Por ejemplo, si el dispositivo IoT está en la cabina de un camión, los datos que envía pueden variar cuando cambia el remolque; por ejemplo, solo enviaría datos de temperatura cuando se use un remolque refrigerado.

✅ ¿Qué otros datos de IoT se podrían capturar? Piensa en los tipos de cargas que pueden transportar los camiones, así como en los datos de mantenimiento.

Estos datos varían de un vehículo a otro, pero todos se envían al mismo servicio de IoT para su procesamiento. El servicio de IoT debe poder procesar estos datos no estructurados y almacenarlos de forma que se puedan buscar o analizar, pero que admita diferentes estructuras de datos.

### Almacenamiento SQL frente a NoSQL

Las bases de datos son servicios que permiten almacenar y consultar datos. Hay dos tipos de bases de datos: SQL y NoSQL.

#### Bases de datos SQL

Las primeras bases de datos fueron los sistemas de gestión de bases de datos relacionales (RDBMS), o bases de datos relacionales. También se conocen como bases de datos SQL, por el lenguaje de consulta estructurado (SQL) que se usa para interactuar con ellas y agregar, eliminar, actualizar o consultar datos. Estas bases de datos constan de un esquema: un conjunto bien definido de tablas de datos, similar a una hoja de cálculo. Cada tabla tiene varias columnas con nombre. Al insertar datos, se agrega una fila a la tabla, con valores en cada columna. Esto mantiene los datos en una estructura muy rígida; aunque puedes dejar columnas vacías, si quieres agregar una columna nueva, debes hacerlo en la base de datos y rellenar los valores de las filas existentes. Estas bases de datos son relacionales, ya que una tabla puede tener una relación con otra.

![Una base de datos relacional en la que el ID de la tabla User se relaciona con la columna del ID de usuario de la tabla purchases, y el ID de la tabla products se relaciona con el ID del producto de la tabla purchases](../../../../../translated_images/es/sql-database.be160f12bfccefd3.webp)

Por ejemplo, si almacenaras los datos personales de los usuarios en una tabla, tendrías algún tipo de ID interno único para cada usuario, que se usaría en una fila de una tabla con el nombre y la dirección del usuario. Si luego quisieras almacenar otros datos sobre ese usuario, como sus compras, en otra tabla, tendrías una columna en la nueva tabla para el ID de ese usuario. Cuando buscas a un usuario, puedes usar su ID para obtener sus datos personales de una tabla y sus compras de otra.

Las bases de datos SQL son ideales para almacenar datos estructurados y cuando quieres asegurarte de que los datos se ajusten a tu esquema.

✅ Si nunca has usado SQL, tómate un momento para leer sobre ello en la [página de SQL en Wikipedia](https://wikipedia.org/wiki/SQL).

Algunas bases de datos SQL conocidas son Microsoft SQL Server, MySQL y PostgreSQL.

✅ Investiga un poco: Lee sobre algunas de estas bases de datos SQL y sus capacidades.

#### Base de datos NoSQL

Las bases de datos NoSQL se llaman así porque no tienen la misma estructura rígida que las bases de datos SQL. También se conocen como bases de datos documentales, ya que pueden almacenar datos no estructurados, como documentos.

> 💁 A pesar de su nombre, algunas bases de datos NoSQL permiten usar SQL para consultar los datos.

![Documentos en carpetas de una base de datos NoSQL](../../../../../translated_images/es/noqsl-database.62d24ccf5b73f60d.webp)

Las bases de datos NoSQL no tienen un esquema predefinido que limite cómo se almacenan los datos. En su lugar, puedes insertar cualquier dato no estructurado, normalmente usando documentos JSON. Estos documentos se pueden organizar en carpetas, de forma similar a los archivos de tu computadora. Cada documento puede tener campos distintos de los demás. Por ejemplo, si almacenases datos de IoT de los vehículos de tu explotación agrícola, algunos podrían tener campos para datos del acelerómetro y de velocidad, y otros, campos para la temperatura del remolque. Si agregaras un nuevo tipo de camión, como uno con básculas integradas para registrar el peso de los productos transportados, tu dispositivo IoT podría agregar ese nuevo campo y almacenarlo sin ningún cambio en la base de datos.

Algunas bases de datos NoSQL conocidas son Azure CosmosDB, MongoDB y CouchDB.

✅ Investiga un poco: Lee sobre algunas de estas bases de datos NoSQL y sus capacidades.

En esta lección, usarás almacenamiento NoSQL para guardar datos de IoT.

## Enviar datos GPS a un IoT Hub

En la última lección, capturaste datos GPS de un sensor GPS conectado a tu dispositivo IoT. Para almacenar estos datos de IoT en la nube, debes enviarlos a un servicio de IoT. Una vez más, usarás Azure IoT Hub, el mismo servicio de IoT en la nube que usaste en el proyecto anterior.

![Envío de telemetría GPS desde un dispositivo IoT a IoT Hub](../../../../../translated_images/es/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Tarea: enviar datos GPS a un IoT Hub

1. Crea un IoT Hub nuevo usando el nivel gratuito.

    > ⚠️ Puedes consultar las [instrucciones para crear un IoT Hub del proyecto 2, lección 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) si lo necesitas.

    Recuerda crear un nuevo grupo de recursos. Asigna al nuevo grupo de recursos el nombre `gps-sensor`, y al nuevo IoT Hub un nombre único basado en `gps-sensor`, por ejemplo `gps-sensor-<your name>`.

    > 💁 Si aún tienes tu IoT Hub del proyecto anterior, puedes volver a usarlo. Recuerda usar el nombre de este IoT Hub y el del grupo de recursos en el que se encuentra al crear otros servicios.

1. Agrega un dispositivo nuevo al IoT Hub. Llámalo `gps-sensor`. Obtén la cadena de conexión del dispositivo.

1. Actualiza el código de tu dispositivo para enviar los datos GPS al nuevo IoT Hub usando la cadena de conexión del dispositivo del paso anterior.

    > ⚠️ Puedes consultar las [instrucciones para conectar tu dispositivo a un IoT del proyecto 2, lección 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) si lo necesitas.

1. Al enviar los datos GPS, hazlo en formato JSON y con la siguiente estructura:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Envía datos GPS cada minuto para no agotar la asignación diaria de mensajes.

Si usas el Wio Terminal, recuerda agregar todas las bibliotecas necesarias y establecer la hora mediante un servidor NTP. Tu código también deberá asegurarse de haber leído todos los datos del puerto serie antes de enviar la ubicación GPS, usando el código existente de la última lección. Usa el siguiente código para crear el documento JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Si usas un dispositivo IoT virtual, recuerda instalar todas las bibliotecas necesarias usando un entorno virtual.

Tanto para Raspberry Pi como para el dispositivo IoT virtual, usa el código existente de la última lección para obtener los valores de latitud y longitud y, después, envíalos en el formato JSON correcto con el siguiente código:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Puedes encontrar este código en la carpeta [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) o [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Ejecuta el código del dispositivo y asegúrate de que los mensajes estén llegando a IoT Hub usando el comando `az iot hub monitor-events` de la CLI.

## Rutas de datos calientes, templadas y frías

Los datos que fluyen desde un dispositivo IoT a la nube no siempre se procesan en tiempo real. Algunos datos requieren procesamiento en tiempo real, otros se pueden procesar poco después y otros, mucho más tarde. El flujo de datos hacia distintos servicios que los procesan en momentos diferentes se denomina rutas calientes, templadas y frías.

### Ruta caliente

La ruta caliente se refiere a los datos que deben procesarse en tiempo real o casi en tiempo real. Se usarían datos de la ruta caliente para las alertas, como recibir una alerta cuando un vehículo se acerca a un depósito o cuando la temperatura de un camión refrigerado es demasiado alta.

Para usar datos de la ruta caliente, tu código respondería a los eventos en cuanto los reciban tus servicios en la nube.

### Ruta templada

La ruta templada se refiere a datos que pueden procesarse poco después de recibirse, por ejemplo, para generar informes o realizar análisis a corto plazo. Se usarían datos de la ruta templada para elaborar informes diarios sobre el kilometraje de los vehículos, usando los datos recopilados el día anterior.

Los datos de la ruta templada se almacenan en cuanto los recibe el servicio en la nube, en algún tipo de almacenamiento al que se pueda acceder rápidamente.

### Ruta fría

La ruta fría se refiere a datos históricos, almacenados a largo plazo para procesarlos cuando sea necesario. Por ejemplo, podrías usar la ruta fría para obtener informes anuales sobre el kilometraje de los vehículos o analizar las rutas para encontrar la más óptima y reducir los costos de combustible.

Los datos de la ruta fría se almacenan en almacenes de datos, bases de datos diseñadas para guardar grandes cantidades de datos que nunca cambiarán y que se pueden consultar de forma rápida y sencilla. Normalmente, tendrías una tarea periódica en tu aplicación en la nube que se ejecutaría a una hora regular cada día, semana o mes para trasladar los datos del almacenamiento de la ruta templada al almacén de datos.

✅ Piensa en los datos que has capturado hasta ahora en estas lecciones. ¿Son datos de la ruta caliente, templada o fría?

## Manejar eventos GPS mediante código sin servidor

Una vez que los datos fluyan hacia tu IoT Hub, puedes escribir código sin servidor para escuchar los eventos publicados en el punto de conexión compatible con Event Hub. Esta es la ruta templada: estos datos se almacenarán y se usarán en la próxima lección para generar informes sobre el recorrido.

![Envío de telemetría GPS desde un dispositivo IoT a IoT Hub y, luego, a Azure Functions mediante un desencadenador de Event Hub](../../../../../translated_images/es/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Tarea: manejar eventos GPS mediante código sin servidor

1. Crea una aplicación de Azure Functions usando la CLI de Azure Functions. Usa el entorno de ejecución de Python y créala en una carpeta llamada `gps-trigger`, y usa el mismo nombre para el nombre del proyecto de Functions App. Asegúrate de crear un entorno virtual para usarlo en este proyecto.

    > ⚠️ Puedes consultar las [instrucciones para crear un proyecto de Azure Functions del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) si lo necesitas.

1. Agrega un desencadenador de eventos de IoT Hub que use el punto de conexión de IoT Hub compatible con Event Hub.

    > ⚠️ Puedes consultar las [instrucciones para crear un desencadenador de eventos de IoT Hub del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) si lo necesitas.

1. Establece la cadena de conexión del punto de conexión compatible con Event Hub en el archivo `local.settings.json` y usa la clave de esa entrada en el archivo `function.json` .

1. Usa la aplicación Azurite como emulador de almacenamiento local.

1. Ejecuta la aplicación de Functions para asegurarte de que recibe eventos de tu dispositivo GPS. Asegúrate de que tu dispositivo IoT también esté en funcionamiento y enviando datos GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Cuentas de Azure Storage

![El logotipo de Azure Storage](../../../../../translated_images/es/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts es un servicio de almacenamiento de uso general que puede almacenar datos de distintas maneras. Puedes almacenar datos como blobs, en colas, en tablas o como archivos, y todo al mismo tiempo.

### Almacenamiento de blobs

La palabra *Blob* significa objetos binarios grandes, pero se ha convertido en el término para cualquier dato no estructurado. Puedes almacenar cualquier dato en el almacenamiento de blobs, desde documentos JSON que contienen datos de IoT hasta archivos de imagen y vídeo. El almacenamiento de blobs utiliza el concepto de *contenedores*, denominados depósitos en los que puedes almacenar datos, de forma similar a las tablas de una base de datos relacional. Estos contenedores pueden tener una o varias carpetas para almacenar blobs, y cada carpeta puede contener otras carpetas, de forma similar a como se almacenan los archivos en el disco duro de tu ordenador.

En esta lección utilizarás el almacenamiento de blobs para guardar datos de IoT.

✅ Investiga: lee sobre [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Almacenamiento de tablas

El almacenamiento de tablas te permite guardar datos semiestructurados. En realidad, el almacenamiento de tablas es una base de datos NoSQL, por lo que no requiere definir de antemano un conjunto de tablas, pero está diseñado para almacenar datos en una o varias tablas, con claves únicas que identifican cada fila.

✅ Investiga: lee sobre [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Almacenamiento en colas

El almacenamiento en colas te permite guardar mensajes de hasta 64 KB en una cola. Puedes añadir mensajes al final de la cola y leerlos desde el principio. Las colas almacenan los mensajes indefinidamente mientras haya espacio de almacenamiento, por lo que permiten guardar mensajes a largo plazo y leerlos cuando sea necesario. Por ejemplo, si quisieras ejecutar un trabajo mensual para procesar datos GPS, podrías añadirlos a una cola cada día durante un mes y, al final del mes, procesar todos los mensajes de la cola.

✅ Investiga: lee sobre [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Almacenamiento de archivos

El almacenamiento de archivos guarda archivos en la nube, y cualquier aplicación o dispositivo puede conectarse mediante protocolos estándar del sector. Puedes escribir archivos en el almacenamiento de archivos y luego montarlo como una unidad en tu PC o Mac.

✅ Investiga: lee sobre [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Conecta tu código sin servidor al almacenamiento

Ahora tu aplicación de funciones debe conectarse al almacenamiento de blobs para guardar los mensajes del IoT Hub. Hay dos maneras de hacerlo:

* Conectar al almacenamiento de blobs desde el código de la función mediante el SDK de Python para el almacenamiento de blobs y escribir los datos como blobs
* Usar un enlace de salida de función para enlazar el valor devuelto por la función al almacenamiento de blobs y guardar el blob automáticamente

En esta lección utilizarás el SDK de Python para ver cómo interactuar con el almacenamiento de blobs.

![Envío de telemetría GPS desde un dispositivo IoT a IoT Hub, luego a Azure Functions mediante un desencadenador de Event Hubs y, finalmente, almacenamiento en blobs](../../../../../translated_images/es/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Los datos se guardarán como un blob JSON con el siguiente formato:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Tarea: conecta tu código sin servidor al almacenamiento

1. Crea una cuenta de Azure Storage. Ponle un nombre como `gps<your name>`.

    > ⚠️ Si es necesario, puedes consultar las [instrucciones para crear una cuenta de almacenamiento del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  si las necesitas.

    Si aún tienes una cuenta de almacenamiento del proyecto anterior, puedes volver a utilizarla.

    > 💁 Más adelante en esta lección podrás usar la misma cuenta de almacenamiento para implementar tu aplicación de Azure Functions.

1. Ejecuta el siguiente comando para obtener la cadena de conexión de la cuenta de almacenamiento:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Sustituye `<storage_name>` por el nombre de la cuenta de almacenamiento que creaste en el paso anterior.

1. Añade una entrada nueva al `local.settings.json` archivo para la cadena de conexión de tu cuenta de almacenamiento, usando el valor del paso anterior. Asígnale el nombre `STORAGE_CONNECTION_STRING`

1. Añade lo siguiente al `requirements.txt` archivo para instalar los paquetes de Pip de Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Instala los paquetes de este archivo en tu entorno virtual.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. En el `__init__.py` archivo de `iot-hub-trigger`, añade las siguientes instrucciones de importación:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    El módulo `json` system se utilizará para leer y escribir JSON, el módulo `os` system se utilizará para leer la cadena de conexión, y el módulo `uuid` system se utilizará para generar un ID único para la lectura GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Antes del método `main` , añade la siguiente función auxiliar:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    El SDK de blobs de Python no tiene un método auxiliar para crear un contenedor si no existe. Este código cargará la cadena de conexión del archivo `local.settings.json` , (o de Application Settings una vez que se implemente en la nube), y luego creará una clase `BlobServiceClient` para interactuar con la cuenta de almacenamiento de blobs. Después recorre todos los contenedores de la cuenta de almacenamiento de blobs y busca uno con el nombre indicado; si lo encuentra, devuelve una clase `ContainerClient` que puede interactuar con el contenedor para crear blobs. Si no lo encuentra, se crea el contenedor y se devuelve el cliente del nuevo contenedor.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. A diferencia del caso de la humedad del suelo, con este código queremos almacenar cada evento, así que añade el siguiente código dentro del bucle `for event in events:` de la función `main` , debajo de la instrucción `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Este código obtiene el ID del dispositivo de los metadatos del evento y luego lo utiliza para crear un nombre de blob. Los blobs pueden almacenarse en carpetas, y el ID del dispositivo se utilizará como nombre de la carpeta, de modo que cada dispositivo tendrá todos sus eventos GPS en una sola carpeta. El nombre del blob es esta carpeta, seguida de un nombre de documento, separados por barras diagonales, como en las rutas de Linux y macOS (y también de Windows, aunque Windows utiliza barras invertidas). El nombre del documento es un ID único generado mediante el módulo de Python `uuid` , con el tipo de archivo `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Añade el siguiente código debajo de esto:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Este código obtiene el cliente del contenedor mediante la clase auxiliar `get_or_create_container` y luego obtiene un objeto de cliente de blob utilizando el nombre del blob. Estos clientes de blob pueden hacer referencia a blobs existentes o, como en este caso, a un blob nuevo.

1. Añade el siguiente código después de esto:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Esto construye el cuerpo del blob que se escribirá en el almacenamiento de blobs. Es un documento JSON que contiene el ID del dispositivo, la hora a la que se envió la telemetría a IoT Hub y las coordenadas GPS de la telemetría.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Añade lo siguiente debajo de este código:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Este código registra que se va a escribir un blob junto con sus detalles y, a continuación, carga el cuerpo del blob como contenido del nuevo blob.

1. Ejecuta la aplicación de Functions. Verás que se escriben blobs para todos los eventos GPS en la salida:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Asegúrate de no estar ejecutando al mismo tiempo el monitor de eventos de IoT Hub.

> 💁 Puedes encontrar este código en la carpeta [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Tarea: verifica los blobs cargados

1. Para ver los blobs creados, puedes usar [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), una herramienta gratuita que permite ver y administrar tus cuentas de almacenamiento, o la CLI.

    1. Para utilizar la CLI, primero necesitarás una clave de cuenta. Ejecuta el siguiente comando para obtenerla:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Sustituye `<storage_name>` por el nombre de la cuenta de almacenamiento.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Sustituye `<storage_name>` por el nombre de la cuenta de almacenamiento y `<key1>` por el valor de `key1` que copiaste en el paso anterior.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Descarga uno de los blobs con el siguiente comando:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Sustituye `<storage_name>` por el nombre de la cuenta de almacenamiento y `<key1>` por el valor de `key1` que copiaste en el paso anterior.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Tarea: implementa tu aplicación de Functions en la nube

Ahora que tu aplicación de Functions funciona, puedes implementarla en la nube.

1. Crea una nueva aplicación de Azure Functions usando la cuenta de almacenamiento que creaste anteriormente. Asígnale un nombre como `gps-sensor-` y añade al final un identificador único, como algunas palabras aleatorias o tu nombre.

    > ⚠️ Si es necesario, puedes consultar las [instrucciones para crear una aplicación de Functions del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) si las necesitas.

1. Carga los valores de `IOT_HUB_CONNECTION_STRING` y `STORAGE_CONNECTION_STRING` en Application Settings

    > ⚠️ Si es necesario, puedes consultar las [instrucciones para cargar Application Settings del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) si las necesitas.

1. Implementa tu aplicación local de Functions en la nube.

    > ⚠️ Si es necesario, puedes consultar las [instrucciones para implementar tu aplicación de Functions del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) si las necesitas.

---

## 🚀 Reto

Los datos GPS no son perfectamente precisos y las ubicaciones detectadas pueden desviarse unos metros, o incluso más, especialmente en túneles y zonas con edificios altos.

Piensa en cómo podría la navegación por satélite superar este problema. ¿Qué datos tiene tu navegador GPS que le permitirían hacer mejores predicciones sobre tu ubicación?

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Repaso y estudio autónomo

* Lee sobre los datos estructurados en la [página de modelos de datos de Wikipedia](https://wikipedia.org/wiki/Data_model)
* Lee sobre los datos semiestructurados en la [página de datos semiestructurados de Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Lee sobre los datos no estructurados en la [página de datos no estructurados de Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Lee más sobre Azure Storage y los distintos tipos de almacenamiento en la [documentación de Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Tarea

[Investiga los enlaces de funciones](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->