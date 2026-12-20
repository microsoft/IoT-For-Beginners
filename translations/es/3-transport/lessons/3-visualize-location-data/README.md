# Visualizar datos de ubicación

![Resumen de la lección en forma de apunte visual](../../../../../translated_images/es/lesson-13.a259db1485021be7.webp)

> Apunte visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en un tamaño mayor.

Este video ofrece una descripción general de Azure Maps con IoT, un servicio que se tratará en esta lección.

[![Azure Maps: la plataforma empresarial de ubicación de Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Haz clic en la imagen de arriba para ver el video

## Cuestionario previo a la clase

[Cuestionario previo a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introducción

En la lección anterior aprendiste a obtener datos GPS de tus sensores y guardarlos en la nube en un contenedor de almacenamiento mediante código sin servidor. Ahora descubrirás cómo visualizar esos puntos en un mapa de Azure. Aprenderás a crear un mapa en una página web, conocerás el formato de datos GeoJSON y cómo usarlo para representar todos los puntos GPS capturados en el mapa.

En esta lección veremos:

* [Qué es la visualización de datos](#what-is-data-visualization)
* [Servicios de mapas](#map-services)
* [Crear un recurso de Azure Maps](#create-an-azure-maps-resource)
* [Mostrar un mapa en una página web](#show-a-map-on-a-web-page)
* [El formato GeoJSON](#the-geojson-format)
* [Representar datos GPS en un mapa usando GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Esta lección incluye una pequeña cantidad de HTML y JavaScript. Si quieres aprender más sobre desarrollo web con HTML y JavaScript, consulta [Desarrollo web para principiantes](https://github.com/microsoft/Web-Dev-For-Beginners).

## Qué es la visualización de datos

Como su nombre indica, la visualización de datos consiste en representar los datos de maneras que faciliten su comprensión. Suele asociarse con gráficos y diagramas, pero puede ser cualquier forma de representar los datos visualmente para ayudar a las personas no solo a entenderlos mejor, sino también a tomar decisiones.

Un ejemplo sencillo: en el proyecto de la granja, capturaste datos de humedad del suelo. Una tabla con los datos de humedad del suelo capturados cada hora el 1 de junio de 2021 podría ser como la siguiente:

| Fecha             | Lectura |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Para una persona, puede ser difícil comprender esos datos. Es un muro de números sin ningún significado. Como primer paso para visualizar estos datos, se pueden representar en un gráfico de líneas:

![Gráfico de líneas de los datos anteriores](../../../../../translated_images/es/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Esto se puede mejorar aún más agregando una línea que indique cuándo se encendió el sistema de riego automático, al alcanzar una lectura de humedad del suelo de 450:

![Gráfico de líneas de la humedad del suelo con una línea en 450](../../../../../translated_images/es/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Este gráfico muestra rápidamente no solo cuáles eran los niveles de humedad del suelo, sino también los momentos en que se encendió el sistema de riego.

Los gráficos no son la única herramienta para visualizar datos. Los dispositivos IoT que registran el clima pueden tener aplicaciones web o móviles que visualizan las condiciones meteorológicas usando símbolos, como una nube para los días nublados, una nube con lluvia para los días lluviosos, etc. Hay muchísimas formas de visualizar datos: algunas serias y otras divertidas.

✅ Piensa en las formas en que has visto datos visualizados. ¿Qué métodos han sido los más claros y te han permitido tomar decisiones con mayor rapidez?

Las mejores visualizaciones permiten a las personas tomar decisiones rápidamente. Por ejemplo, es difícil procesar un panel lleno de indicadores que muestran todo tipo de lecturas de maquinaria industrial, pero una luz roja intermitente cuando algo falla permite que una persona tome una decisión. A veces, la mejor visualización es una luz intermitente!

Cuando se trabaja con datos GPS, la visualización más clara puede ser representar los datos en un mapa. Por ejemplo, un mapa que muestre los camiones de reparto puede ayudar a los trabajadores de una planta de procesamiento a saber cuándo llegarán los camiones. Si el mapa muestra algo más que imágenes de los camiones en sus ubicaciones actuales y da una idea de su contenido, los trabajadores de la planta podrán planificarse: si ven que se acerca un camión refrigerado, sabrán que deben preparar espacio en una nevera.

## Servicios de mapas

Trabajar con mapas es una actividad interesante y hay muchas opciones, como Bing Maps, Leaflet, Open Street Maps y Google Maps. En esta lección aprenderás sobre [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) y cómo se pueden usar para mostrar tus datos GPS.

![El logotipo de Azure Maps](../../../../../translated_images/es/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps es «una colección de servicios geoespaciales y SDK que utilizan datos cartográficos actualizados para proporcionar contexto geográfico a aplicaciones web y móviles». Los desarrolladores disponen de herramientas para crear mapas atractivos e interactivos que pueden ofrecer rutas recomendadas según el tráfico, información sobre incidentes de tráfico, navegación en interiores, funciones de búsqueda, información sobre elevación, servicios meteorológicos y mucho más.

✅ Experimenta con algunos [ejemplos de código de mapas](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Puedes mostrar los mapas como un lienzo en blanco, mosaicos, imágenes satelitales, imágenes satelitales con carreteras superpuestas, varios tipos de mapas en escala de grises, mapas con relieve sombreado para mostrar la elevación, mapas con vista nocturna y mapas de alto contraste. Puedes obtener actualizaciones en tiempo real en tus mapas si los integras con [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Puedes controlar el comportamiento y el aspecto de tus mapas habilitando diversos controles para que reaccionen a eventos como pellizcar, arrastrar y hacer clic. Para controlar el aspecto del mapa, puedes agregar capas que incluyan burbujas, líneas, polígonos, mapas de calor y mucho más. El estilo de mapa que implementes depende del SDK que elijas.

Puedes acceder a las API de Azure Maps aprovechando su [API REST](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), su [SDK web](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)o, si estás desarrollando una aplicación móvil, su [SDK para Android](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

En esta lección usarás el SDK web para dibujar un mapa y mostrar la trayectoria de la ubicación GPS de tu sensor.

## Crear un recurso de Azure Maps

El primer paso es crear una cuenta de Azure Maps.

### Tarea: crear un recurso de Azure Maps

1. Ejecuta el siguiente comando desde Terminal o el Símbolo del sistema para crear un recurso de Azure Maps en tu `gps-sensor` grupo de recursos:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Esto creará un recurso de Azure Maps llamado `gps-sensor`. El nivel que se usa es `S1`, un nivel de pago que incluye diversas características, pero también una cantidad generosa de llamadas gratuitas.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Necesitarás una clave de API para el recurso de mapas. Usa el siguiente comando para obtenerla:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Copia el `PrimaryKey` valor.

## Mostrar un mapa en una página web

Ahora puedes dar el siguiente paso, que consiste en mostrar el mapa en una página web. Usaremos un solo `html` archivo para tu pequeña aplicación web; ten en cuenta que, en un entorno de producción o de equipo, es probable que tu aplicación web tenga más componentes!

### Tarea: mostrar un mapa en una página web

1. Crea un archivo llamado index.html en una carpeta de tu equipo local. Agrega marcado HTML para incluir un mapa:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    El mapa se cargará en el `myMap` `div`. Algunos estilos permiten que ocupe todo el ancho y el alto de la página.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Debajo de la etiqueta de apertura `<head>` agrega una hoja de estilos externa para controlar la visualización del mapa y un script externo del SDK web para administrar su comportamiento:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Esta hoja de estilos contiene la configuración del aspecto del mapa, y el archivo de script contiene código para cargarlo. Agregar este código es similar a incluir archivos de encabezado de C++ o importar módulos de Python.

1. Debajo de ese script, agrega un bloque de script para iniciar el mapa.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Reemplaza `<subscription_key>` por la clave de API de tu cuenta de Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/es/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Una mejor forma de trabajar localmente con aplicaciones web es instalar [http-server](https://www.npmjs.com/package/http-server). Necesitarás [node.js](https://nodejs.org/) y [npm](https://www.npmjs.com/) instalados antes de usar esta herramienta. Una vez instaladas estas herramientas, puedes ir a la ubicación de tu `index.html` archivo y escribir `http-server`. La aplicación web se abrirá en un servidor web local [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## El formato GeoJSON

Ahora que tienes lista tu aplicación web y el mapa ya se muestra, debes extraer los datos GPS de tu cuenta de almacenamiento y mostrarlos en una capa de marcadores sobre el mapa. Antes de hacerlo, veamos el formato [GeoJSON](https://wikipedia.org/wiki/GeoJSON) que requiere Azure Maps.

[GeoJSON](https://geojson.org/) es una especificación JSON de estándar abierto con un formato especial diseñado para gestionar datos geográficos. Puedes aprender más probando datos de ejemplo en [geojson.io](https://geojson.io), que también es una herramienta útil para depurar archivos GeoJSON.

Los datos GeoJSON de ejemplo tienen este aspecto:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

Es especialmente interesante la forma en que los datos están anidados como un `Feature` dentro de un `FeatureCollection`. Dentro de ese objeto se encuentran `geometry` con el `coordinates` que indica la latitud y la longitud.

✅ Al crear tu geoJSON, presta atención al orden de `latitude` y `longitude` en el objeto, o los puntos no aparecerán donde corresponde! GeoJSON espera los datos en el orden `lon,lat` para los puntos, no `lat,lon`.

`Geometry` puede tener distintos tipos, como un punto único o un polígono. En este ejemplo es un punto con dos coordenadas especificadas: la longitud y la latitud.

✅ Azure Maps admite GeoJSON estándar y algunas [características mejoradas](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) que incluyen la posibilidad de dibujar círculos y otras geometrías.

## Representar datos GPS en un mapa usando GeoJSON

Ahora ya puedes consumir los datos del almacenamiento que configuraste en la lección anterior. A modo de recordatorio, están guardados como varios archivos en el almacenamiento de blobs, por lo que tendrás que recuperar los archivos y analizarlos para que Azure Maps pueda usar los datos.

### Tarea: configurar el almacenamiento para que se pueda acceder desde una página web

Si haces una llamada a tu almacenamiento para obtener los datos, quizá te sorprenda ver errores en la consola de tu navegador. Esto se debe a que necesitas establecer permisos de [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) en este almacenamiento para permitir que las aplicaciones web externas lean sus datos.

> 🎓 CORS significa «intercambio de recursos de origen cruzado» y, por motivos de seguridad, normalmente debe configurarse explícitamente en Azure. Impide que sitios inesperados puedan acceder a tus datos.

1. Ejecuta el siguiente comando para habilitar CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Reemplaza `<storage_name>` por el nombre de tu cuenta de almacenamiento. Reemplaza `<key1>` por la clave de tu cuenta de almacenamiento.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Tarea: cargar los datos GPS desde el almacenamiento

1. Reemplaza todo el contenido de la `init` función por el siguiente código:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Reemplaza `<storage_name>` por el nombre de tu cuenta de almacenamiento. Reemplaza `<subscription_key>` por la clave de API de tu cuenta de Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Agrega la función `loadJSON` a tu bloque de script, debajo de la función `init` :

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    La rutina de obtención de datos llama a esta función para analizar los datos JSON y convertirlos en coordenadas de longitud y latitud legibles como GeoJSON.
    Una vez analizados, los datos se establecen como parte de un GeoJSON `Feature`. El mapa se inicializará y aparecerán pequeñas burbujas a lo largo de la ruta que trazan tus datos:

1. Carga la página HTML en tu navegador. Se cargará el mapa y, después, todos los datos GPS del almacenamiento, que se trazarán en el mapa.

    ![Un mapa del parque estatal Saint Edward, cerca de Seattle, con círculos que muestran una ruta alrededor del perímetro del parque](../../../../../translated_images/es/map-path.896832e72dc696ff.webp)

> 💁 Puedes encontrar este código en la carpeta [de código](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Desafío

Es útil poder mostrar datos estáticos en un mapa como marcadores. ¿Puedes mejorar esta aplicación web para agregar animación y mostrar la ruta de los marcadores a lo largo del tiempo usando los archivos JSON con marcas de tiempo? Aquí tienes [algunos ejemplos](https://azuremapscodesamples.azurewebsites.net/) de cómo usar la animación en mapas.

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Repaso y estudio autónomo

Azure Maps es especialmente útil para trabajar con dispositivos IoT.

* Investiga algunos de los usos en la [documentación de Azure Maps en Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Profundiza tus conocimientos sobre la creación de mapas y puntos de ruta con el [módulo de aprendizaje autoguiado «Crea tu primera aplicación para encontrar rutas con Azure Maps» en Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Tarea

[Implementa tu aplicación](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->