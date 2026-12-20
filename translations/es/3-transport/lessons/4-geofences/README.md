# Geocercas

![Resumen visual de esta lección en forma de apunte ilustrado](../../../../../translated_images/es/lesson-14.63980c5150ae3c15.webp)

> Apunte ilustrado de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en un tamaño más grande.

En este video se ofrece una descripción general de las geocercas y de cómo usarlas en Azure Maps, temas que se tratarán en esta lección:

[![Geocercas con Azure Maps, del programa Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Haz clic en la imagen de arriba para ver un video

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introducción

En las últimas 3 lecciones, has usado IoT para localizar los camiones que transportan tus productos desde tu granja hasta un centro de procesamiento. Has capturado datos GPS, los has enviado a la nube para almacenarlos y los has visualizado en un mapa. El siguiente paso para aumentar la eficiencia de tu cadena de suministro es recibir una alerta cuando un camión esté a punto de llegar al centro de procesamiento, para que el personal necesario para descargarlo pueda estar preparado con carretillas elevadoras y otros equipos en cuanto llegue el vehículo. Así podrán descargarlo rápidamente y no tendrás que pagar para que un camión y su conductor esperen.

En esta lección aprenderás sobre las geocercas: regiones geoespaciales delimitadas, como un área situada a 2 minutos en coche de un centro de procesamiento, y sobre cómo comprobar si las coordenadas GPS están dentro o fuera de una geocerca, para saber si tu sensor GPS ha llegado a un área o ha salido de ella.

En esta lección veremos:

* [Qué son las geocercas](#what-are-geofences)
* [Definir una geocerca](#defining-a-geofence)
* [Comprobar puntos con respecto a una geocerca](#testing-points-against-a-geofence)
* [Usar geocercas con código sin servidor](#use-geofences-from-serverless-code)

> 🗑 Esta es la última lección de este proyecto, así que, después de completarla y terminar la tarea, no olvides limpiar tus servicios en la nube. Necesitarás los servicios para completar la tarea, así que asegúrate de terminarla primero.
>
> Consulta [la guía para limpiar tu proyecto](../../../clean-up.md) si necesitas instrucciones para hacerlo.

## Qué son las geocercas

Una geocerca es un perímetro virtual que delimita una región geográfica del mundo real. Las geocercas pueden ser círculos definidos por un punto y un radio (por ejemplo, un círculo de 100 m de ancho alrededor de un edificio), o un polígono que cubre un área, como una zona escolar, los límites de una ciudad o el campus de una universidad o una oficina.

![Algunos ejemplos de geocercas: una geocerca circular alrededor de la tienda de la empresa Microsoft y una geocerca poligonal alrededor del campus oeste de Microsoft](../../../../../translated_images/es/geofence-examples.172fbc534665769f.webp)

> 💁 Es posible que ya hayas usado geocercas sin saberlo. Si has configurado un recordatorio basado en una ubicación con la app Recordatorios de iOS o con Google Keep, has usado una geocerca. Estas apps crean una geocerca a partir de la ubicación indicada y te avisan cuando tu teléfono entra en ella.

Hay muchos motivos por los que querrías saber si un vehículo está dentro o fuera de una geocerca:

* Preparación para la descarga: recibir una notificación de que un vehículo ha llegado al lugar permite que el personal se prepare para descargarlo, lo que reduce el tiempo de espera del vehículo. Así, un conductor puede hacer más entregas en un día y pasar menos tiempo esperando.
* Cumplimiento tributario: algunos países, como Nueva Zelanda, cobran impuestos viales a los vehículos diésel según el peso del vehículo, pero solo cuando circulan por vías públicas. El uso de geocercas permite llevar un registro de los kilómetros recorridos por vías públicas en lugar de por caminos privados de lugares como granjas o zonas de tala.
* Supervisión de robos: si un vehículo debe permanecer en una zona determinada, como una granja, y sale de la geocerca, es posible que lo hayan robado.
* Cumplimiento de las normas de ubicación: algunas zonas de una obra, granja o fábrica pueden estar prohibidas para ciertos vehículos. Por ejemplo, se puede mantener alejados de los campos de cultivo orgánico a los vehículos que transportan fertilizantes artificiales y pesticidas. Si un vehículo entra en una geocerca, estará incumpliendo las normas y se podrá avisar al conductor.

✅ ¿Se te ocurren otros usos para las geocercas?

Azure Maps, el servicio que usaste en la lección anterior para visualizar datos GPS, permite definir geocercas y, después, comprobar si un punto está dentro o fuera de ellas.

## Definir una geocerca

Las geocercas se definen con GeoJSON, igual que los puntos que se añadieron al mapa en la lección anterior. En este caso, en lugar de ser un `FeatureCollection` de `Point` valores, es un `FeatureCollection` que contiene un `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Cada punto del polígono se define como un par de longitud y latitud en una matriz, y estos puntos se incluyen en una matriz que se establece como el `coordinates`. En un `Point` de la lección anterior, el `coordinates` era una matriz que contenía 2 valores, latitud y longitud, para un `Polygon` es una matriz de matrices que contienen 2 valores: longitud y latitud.

> 💁 Recuerda que GeoJSON usa `longitude, latitude` para los puntos, no `latitude, longitude`

La matriz de coordenadas del polígono siempre tiene 1 elemento más que el número de puntos del polígono; el último elemento es igual al primero, para cerrar el polígono. Por ejemplo, un rectángulo tendría 5 puntos.

![Un rectángulo con coordenadas](../../../../../translated_images/es/polygon-points.302193da381cb415.webp)

En la imagen de arriba, hay un rectángulo. Las coordenadas del polígono comienzan en la esquina superior izquierda, en 47,-122; luego se desplazan a la derecha hasta 47,-121, después bajan hasta 46,-121, luego se desplazan a la derecha hasta 46, -122 y, por último, vuelven al punto inicial, 47, -122. Así, el polígono tiene 5 puntos: superior izquierdo, superior derecho, inferior derecho, inferior izquierdo y, para cerrarlo, superior izquierdo.

✅ Prueba a crear un polígono GeoJSON alrededor de tu casa o escuela. Usa una herramienta como [GeoJSON.io](https://geojson.io/).

### Tarea: definir una geocerca

Para usar una geocerca en Azure Maps, primero hay que cargarla en tu cuenta de Azure Maps. Una vez cargada, obtendrás un identificador único que podrás usar para comprobar un punto con respecto a la geocerca. Para cargar geocercas en Azure Maps, debes usar la API web de Maps. Puedes llamar a la API web de Azure Maps con una herramienta llamada [curl](https://curl.se).

> 🎓 Curl es una herramienta de línea de comandos para realizar solicitudes a puntos de conexión web

1. Si usas Linux, macOS o una versión reciente de Windows 10, probablemente ya tengas curl instalado. Ejecuta lo siguiente desde el terminal o la línea de comandos para comprobarlo:

    ```sh
    curl --version
    ```

    Si no ves información sobre la versión de curl, tendrás que instalarlo desde la [página de descargas de curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Crea un archivo GeoJSON que contenga un polígono. Lo probarás con el sensor GPS, así que crea un polígono alrededor de tu ubicación actual. Puedes crearlo manualmente editando el ejemplo de GeoJSON anterior o usar una herramienta como [GeoJSON.io](https://geojson.io/).

    El GeoJSON deberá contener un `FeatureCollection`, que contenga un `Feature` con un `geometry` de tipo `Polygon`.

    También **DEBES** añadir un elemento `properties` al mismo nivel que el elemento `geometry` y este debe contener un `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Si usas [GeoJSON.io](https://geojson.io/), tendrás que añadir manualmente este elemento al elemento `properties` vacío, ya sea después de descargar el archivo JSON o en el editor JSON de la aplicación.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Guarda este archivo como `geofence.json`, y ve a la ubicación donde lo hayas guardado desde el terminal o la consola.

1. Ejecuta el siguiente comando curl para crear la geocerca:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Reemplaza `<subscription_key>` en la URL por la clave de API de tu cuenta de Azure Maps.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Al llamar a un punto de conexión web, puedes pasar parámetros a la llamada añadiendo un `?` seguido de pares clave-valor, como `key=value`, separando los pares clave-valor con un `&`.

1. Azure Maps no procesa esto inmediatamente, así que tendrás que comprobar si la solicitud de carga ha finalizado usando la URL indicada en el `location` encabezado. Envía una solicitud GET a esta ubicación para consultar el estado. Tendrás que añadir la clave de suscripción al final de la `location` URL añadiendo `&subscription-key=<subscription_key>` al final y reemplazando `<subscription_key>` por la clave de API de tu cuenta de Azure Maps. Ejecuta el siguiente comando:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Reemplaza `<location>` por el valor del encabezado `location` y `<subscription_key>` por la clave de API de tu cuenta de Azure Maps.

1. Comprueba el valor de `status` en la respuesta. Si no es `Succeeded`, espera un minuto y vuelve a intentarlo.

1. Cuando el estado sea `Succeeded`, consulta el `resourceLocation` de la respuesta. Contiene los detalles del identificador único (conocido como UDID) del objeto GeoJSON. El UDID es el valor que aparece después de `metadata/`y no incluye el `api-version`. Por ejemplo, si el `resourceLocation` fuera:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Entonces, el UDID sería `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Comprobar puntos con respecto a una geocerca

Una vez cargado el polígono en Azure Maps, puedes comprobar si un punto está dentro o fuera de la geocerca. Para ello, realiza una solicitud a la API web e incluye el UDID de la geocerca y la latitud y longitud del punto que quieres comprobar.

Al realizar esta solicitud, también puedes pasar un valor llamado `searchBuffer`. Esto le indica a la API de Maps qué grado de precisión debe usar al devolver los resultados. Esto se debe a que el GPS no es perfectamente preciso y, a veces, las ubicaciones pueden desviarse varios metros o más. El búfer de búsqueda predeterminado es de 50 m, pero puedes establecer valores de 0 m a 500 m.

Cuando se devuelven los resultados de la llamada a la API, una de las partes del resultado es una `distance` medida hasta el punto más cercano del borde de la geocerca, con un valor positivo si el punto está fuera de la geocerca y negativo si está dentro. Si esta distancia es inferior al búfer de búsqueda, se devuelve la distancia real en metros; de lo contrario, el valor es 999 o -999. 999 significa que el punto está fuera de la geocerca a una distancia superior al búfer de búsqueda; -999 significa que está dentro a una distancia superior al búfer de búsqueda.

![Una geocerca con un búfer de búsqueda de 50 m alrededor](../../../../../translated_images/es/search-buffer-and-distance.e6a79af3898183c7.webp)

En la imagen de arriba, la geocerca tiene un búfer de búsqueda de 50 m.

* Un punto en el centro de la geocerca, bien dentro del búfer de búsqueda, tiene una distancia de **-999**
* Un punto bastante fuera del búfer de búsqueda tiene una distancia de **999**
* Un punto dentro de la geocerca y del búfer de búsqueda, a 6 m de la geocerca, tiene una distancia de **6 m**
* Un punto fuera de la geocerca, pero dentro del búfer de búsqueda, a 39 m de la geocerca, tiene una distancia de **39 m**

Es importante conocer la distancia hasta el borde de la geocerca y combinarla con otra información, como otras lecturas GPS, la velocidad y los datos de las carreteras, al tomar decisiones basadas en la ubicación de un vehículo.

Por ejemplo, imagina que las lecturas GPS indican que un vehículo circula por una carretera que pasa junto a una geocerca. Si una lectura GPS aislada es imprecisa y sitúa el vehículo dentro de la geocerca, aunque no haya acceso para vehículos, se puede ignorar.

![Una ruta GPS que muestra un vehículo pasando por el campus de Microsoft en la autopista 520, con lecturas GPS a lo largo de la carretera, excepto una en el campus, dentro de una geovalla](../../../../../translated_images/es/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

En la imagen anterior, hay una geovalla sobre una parte del campus de Microsoft. La línea roja muestra un camión que circula por la autopista 520, y los círculos indican las lecturas GPS. La mayoría son precisas y están a lo largo de la autopista 520, pero hay una lectura imprecisa dentro de la geovalla. No hay forma de que esa lectura sea correcta: no hay carreteras por las que el camión pudiera desviarse de repente de la autopista 520 hacia el campus y luego regresar a la autopista 520. El código que comprueba esta geovalla deberá tener en cuenta las lecturas anteriores antes de actuar según los resultados de la prueba de geovalla.

✅ ¿Qué datos adicionales necesitarías comprobar para determinar si una lectura GPS podría considerarse correcta?

### Tarea: probar puntos con una geovalla

1. Empieza creando la URL para la consulta de la API web. El formato es:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Reemplaza `<subscription_key>` por la clave de API de tu cuenta de Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Usa curl para hacer una solicitud GET a esta URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Si recibes un código de respuesta de `BadRequest`, con el error:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > entonces a tu GeoJSON le falta la sección `properties` con el `geometryId`. Tendrás que corregir tu GeoJSON y, después, repetir los pasos anteriores para volver a cargarlo y obtener un nuevo UDID.

1. La respuesta contendrá una lista de `geometries`, una por cada polígono definido en el GeoJSON utilizado para crear la geovalla. Cada geometría tiene 3 campos de interés, `distance`, `nearestLat` y `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` y `nearestLon` son la latitud y la longitud de un punto en el borde de la geovalla que está más cerca de la ubicación que se está comprobando.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Repite esto varias veces con ubicaciones dentro y fuera de la geovalla.

## Usar geovallas desde código sin servidor

Ahora puedes añadir un nuevo desencadenador a tu aplicación de Functions para comprobar los datos de eventos GPS de IoT Hub con la geovalla.

### Grupos de consumidores

Como recordarás de lecciones anteriores, IoT Hub permite reproducir eventos que el centro ha recibido, pero que no se han procesado. Pero ¿qué ocurriría si se conectaran varios desencadenadores? ¿Cómo sabría cuáles eventos ha procesado cada uno?

La respuesta es que no puede! En su lugar, puedes definir varias conexiones independientes para leer eventos, y cada una puede administrar la reproducción de los mensajes no leídos. Estos se llaman *grupos de consumidores*. Al conectarte al punto de conexión, puedes especificar a qué grupo de consumidores quieres conectarte. Cada componente de tu aplicación se conectará a un grupo de consumidores distinto

![Un IoT Hub con 3 grupos de consumidores que distribuyen los mismos mensajes a 3 aplicaciones de Functions distintas](../../../../../translated_images/es/consumer-groups.a3262e26fc27ba20.webp)

En teoría, hasta 5 aplicaciones pueden conectarse a cada grupo de consumidores y todas recibirán los mensajes cuando lleguen. Se recomienda que solo una aplicación acceda a cada grupo de consumidores para evitar el procesamiento duplicado de mensajes y garantizar que, al reiniciarse, todos los mensajes en cola se procesen correctamente. Por ejemplo, si iniciaras tu aplicación de Functions localmente y también la ejecutaras en la nube, ambas procesarían los mensajes, lo que provocaría que se almacenaran blobs duplicados en la cuenta de almacenamiento.

Si revisas el archivo `function.json` del desencadenador de IoT Hub que creaste en una lección anterior, verás el grupo de consumidores en la sección de enlace del desencadenador del centro de eventos:

```json
"consumerGroup": "$Default"
```

Cuando creas un IoT Hub, se crea de forma predeterminada el grupo de consumidores `$Default` . Si quieres añadir otro desencadenador, puedes hacerlo mediante un nuevo grupo de consumidores.

> 💁 En esta lección usarás una función distinta a la que se usa para almacenar los datos GPS a fin de probar la geovalla. Esto sirve para mostrar cómo usar grupos de consumidores y separar el código para que sea más fácil de leer y entender. En una aplicación de producción, hay muchas formas de diseñar la arquitectura: poner ambos elementos en una función, usar un desencadenador en la cuenta de almacenamiento para ejecutar una función que compruebe la geovalla o usar varias funciones. No hay una forma «correcta»: depende del resto de tu aplicación y de tus necesidades.

### Tarea: crear un nuevo grupo de consumidores

1. Ejecuta el siguiente comando para crear un nuevo grupo de consumidores llamado `geofence` para tu IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub.

1. Si quieres ver todos los grupos de consumidores de un IoT Hub, ejecuta el siguiente comando:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Reemplaza `<hub_name>` por el nombre que usaste para tu IoT Hub. Esto mostrará todos los grupos de consumidores.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Cuando ejecutaste el monitor de eventos de IoT Hub en una lección anterior, se conectó al grupo de consumidores `$Default` . Por eso no puedes ejecutar el monitor de eventos y un desencadenador de eventos al mismo tiempo. Si quieres ejecutar ambos, puedes usar otros grupos de consumidores para todas tus aplicaciones de Functions y dejar `$Default` para el monitor de eventos.

### Tarea: crear un nuevo desencadenador de IoT Hub

1. Añade un nuevo desencadenador de eventos de IoT Hub a tu aplicación de Functions `gps-trigger` que creaste en una lección anterior. Llama a esta función `geofence-trigger`.

    > ⚠️ Si es necesario, puedes consultar [las instrucciones para crear un desencadenador de eventos de IoT Hub del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Configura la cadena de conexión de IoT Hub en el archivo `function.json` . El `local.settings.json` se comparte entre todos los desencadenadores de la aplicación de Functions.

1. Actualiza el valor de `consumerGroup` en el archivo `function.json` para que haga referencia al nuevo grupo de consumidores `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. En este desencadenador tendrás que usar la clave de suscripción de tu cuenta de Azure Maps, así que añade una nueva entrada al archivo `local.settings.json` llamada `MAPS_KEY`.

1. Ejecuta la aplicación de Functions para asegurarte de que se conecta y procesa los mensajes. El `iot-hub-trigger` de la lección anterior también se ejecutará y cargará blobs en el almacenamiento.

    > Para evitar lecturas GPS duplicadas en el almacenamiento de blobs, puedes detener la aplicación de Functions que tienes ejecutándose en la nube. Para hacerlo, usa el siguiente comando:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Reemplaza `<functions_app_name>` por el nombre que usaste para tu aplicación de Functions.
    >
    > Más adelante puedes reiniciarla con el siguiente comando:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Reemplaza `<functions_app_name>` por el nombre que usaste para tu aplicación de Functions.

### Tarea: probar la geovalla desde el desencadenador

A principios de esta lección usaste curl para consultar una geovalla y ver si un punto se encontraba dentro o fuera. Puedes hacer una solicitud web similar desde tu desencadenador.

1. Para consultar la geovalla, necesitas su UDID. Añade una nueva entrada al archivo `local.settings.json` llamada `GEOFENCE_UDID` con este valor.

1. Abre el archivo `__init__.py` del nuevo desencadenador `geofence-trigger` .

1. Añade la siguiente importación al principio del archivo:

    ```python
    import json
    import os
    import requests
    ```

    El paquete `requests` te permite realizar llamadas a API web. Azure Maps no tiene un SDK de Python, por lo que debes hacer llamadas a API web para usarlo desde código Python.

1. Añade las siguientes 2 líneas al principio del método `main` para obtener la clave de suscripción de Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Dentro del bucle `for event in events` , añade lo siguiente para obtener la latitud y la longitud de cada evento:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Este código convierte el JSON del cuerpo del evento en un diccionario y, a continuación, extrae la `lat` y la `lon` del campo `gps` .

1. Al usar `requests`, en lugar de crear una URL larga como hiciste con curl, puedes usar solo la parte de la URL y pasar los parámetros como un diccionario. Añade el siguiente código para definir la URL a la que llamar y configurar los parámetros:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Los elementos del diccionario `params` coincidirán con los pares clave-valor que usaste al llamar a la API web mediante curl.

1. Añade las siguientes líneas de código para llamar a la API web:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Esto llama a la URL con los parámetros y obtiene un objeto de respuesta.

1. Añade el siguiente código debajo:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Este código supone que hay 1 geometría y extrae la distancia de esa única geometría. Después, registra distintos mensajes según la distancia.

1. Ejecuta este código. En la salida del registro verás si las coordenadas GPS están dentro o fuera de la geovalla, y se indicará la distancia si el punto está a menos de 50 m. Prueba este código con distintas geovallas según la ubicación de tu sensor GPS; intenta mover el sensor (por ejemplo, conectado a la red WiFi de un teléfono móvil, o usa distintas coordenadas en el dispositivo IoT virtual) para ver cómo cambia.

1. Cuando tengas todo listo, implementa este código en tu aplicación de Functions en la nube. No olvides implementar la nueva configuración de la aplicación.

    > ⚠️ Si es necesario, puedes consultar [las instrucciones para cargar la configuración de la aplicación del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Si es necesario, puedes consultar [las instrucciones para implementar tu aplicación de Functions del proyecto 2, lección 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Puedes encontrar este código en la carpeta [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Desafío

En esta lección añadiste una geovalla mediante un archivo GeoJSON con un solo polígono. Puedes cargar varios polígonos a la vez, siempre que tengan `geometryId` valores distintos en la sección `properties` .

Prueba a cargar un archivo GeoJSON con varios polígonos y modifica el código para determinar a qué polígono están más cerca las coordenadas GPS o en cuál se encuentran.

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Repaso y estudio autodidacta

* Lee más sobre las geovallas y algunos de sus casos de uso en la [página de geocercas de Wikipedia](https://en.wikipedia.org/wiki/Geo-fence).
* Lee más sobre la API de geovallas de Azure Maps en la [documentación de Azure Maps Spatial de Microsoft: Obtener geovalla](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Lee más sobre los grupos de consumidores en la [documentación de Microsoft sobre características y terminología de Azure Event Hubs: consumidores de eventos](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Tarea

[Enviar notificaciones con Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->