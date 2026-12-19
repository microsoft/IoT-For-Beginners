# Show location data

![Sketch-note wey give overview of dis lesson](../../../../../translated_images/pcm/lesson-13.a259db1485021be7.webp)

> Sketch-note na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dis video dey give overview of Azure Maps with IoT, wey be service wey we go cover for dis lesson.

[![Azure Maps - The Microsoft Azure Enterprise Location Platform](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Click di image wey dey up to watch di video

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introduction

For di last lesson, you learn how to collect GPS data from your sensors and save am to cloud for storage container using serverless code. Now you go learn how to show dose points for Azure map. You go learn how to create map for web page, learn about di GeoJSON data format and how to use am plot all di GPS points wey you collect for your map.

For dis lesson we go cover:

* [Wetin data visualization mean](#what-is-data-visualization)
* [Map services](#map-services)
* [Create Azure Maps resource](#create-an-azure-maps-resource)
* [Show map for web page](#show-a-map-on-a-web-page)
* [Di GeoJSON format](#the-geojson-format)
* [Plot GPS data for Map using GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Dis lesson go involve small HTML and JavaScript. If you wan learn more about web development using HTML and JavaScript, check out [Web development for beginners](https://github.com/microsoft/Web-Dev-For-Beginners).

## Wetin data visualization mean

Data visualization, as di name show, na to show data in ways wey go make am easier for people to understand. E dey usually connect with charts and graphs, but na any way to show data with pictures wey fit help people no only understand di data better, but also make decisions.

Make we use simple example - for di farm project before, you collect soil moisture readings. Table wey show soil moisture data wey dem collect every hour on 1st June 2021 fit look like dis:

| Date             | Reading |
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

As person, e fit hard to understand dis data. Na plenty numbers wey no get meaning. As first step to show dis data, we fit plot am for line chart:

![Line chart of di data wey dey up](../../../../../translated_images/pcm/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

We fit make am better by adding line to show when di automatic watering system turn on as soil moisture reading reach 450:

![Line chart of soil moisture with line for 450](../../../../../translated_images/pcm/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Dis chart quick show not only wetin di soil moisture levels be, but also di points wey di watering system turn on.

Charts no be di only way to show data. IoT devices wey dey track weather fit get web apps or mobile apps wey dey show weather conditions with symbols, like cloud symbol for cloudy days, rain cloud for rainy days, and so on. Plenty different ways dey to show data; some serious, and some fun.

✅ Think about ways wey you don see people show data. Which methods dey clearest and don help you make decisions quickest?

Di best ways to show data dey help people make decisions quickly. For example, e hard to understand wall full of gauges wey dey show all kinds of readings from industrial machines, but red light wey dey flash when something go wrong dey help person make decision. Sometimes, di best way to show am na with light wey dey flash!

When you dey work with GPS data, di clearest way to show am fit be to plot di data for map. For example, map wey show delivery trucks fit help workers for processing plant see when trucks go arrive. If di map no only show pictures of trucks for where dem dey now, but also give idea of wetin dey inside each truck, workers for di plant fit plan well - if dem see refrigerated truck wey dey near, dem go know say dem suppose prepare space for fridge.

## Map services

Working with maps na interesting work, and plenty options dey, like Bing Maps, Leaflet, Open Street Maps, and Google Maps. For dis lesson, you go learn about [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) and how e fit show your GPS data.

![Azure Maps logo](../../../../../translated_images/pcm/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps na “collection of geospatial services and SDKs wey dey use fresh mapping data to provide geographic context for web and mobile applications.” Developers get tools to create fine, interactive maps wey fit do things like suggest traffic routes, give information about traffic incidents, indoor navigation, search features, elevation information, weather services, and more.

✅ Try some [mapping code samples](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

You fit show maps as empty canvas, tiles, satellite images, satellite images with roads on top, different kinds of grayscale maps, maps with shaded relief to show elevation, night-view maps, and high-contrast map. You fit get real-time updates for your maps by connecting dem with [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). You fit control how your maps dey work and look by turning on different controls wey go make di map respond to things like pinch, drag, and click. To control how your map look, you fit add layers wey get bubbles, lines, polygons, heat maps, and more. Di map style wey you choose go depend on your SDK.

You fit use Azure Maps APIs through its [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), its [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), or, if you dey build mobile app, its [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

For dis lesson, you go use di web SDK draw map and show di path of your sensor’s GPS location.

## Create Azure Maps resource

Your first step na to create Azure Maps account.

### Task - create Azure Maps resource

1. Run dis command from your Terminal or Command Prompt to create Azure Maps resource for your `gps-sensor` resource group:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Dis one go create Azure Maps resource wey dem call `gps-sensor`. Di tier wey dem dey use na `S1`, na paid tier wey get plenty features, but e also include plenty calls wey you fit make free.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. You go need API key for di maps resource. Use dis command to get di key:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Copy di `PrimaryKey` value.

## Show map for web page

Now you fit take di next step, wey be to show your map for web page. We go use just one `html` file for your small web app; remember say for production or team environment, your web app most likely go get more moving parts!

### Task - show map for web page

1. Create file wey dem call index.html for any folder for your local computer. Add HTML markup wey go hold a map:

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

    Di map go load inside di `myMap` `div`. Some styles go make am cover di page width and height.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Under di opening `<head>` tag, add external style sheet to control how di map dey show, and external script from di Web SDK to control how e dey work:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Dis style sheet get di settings for how di map go look, and di script file get code wey go load di map. Adding dis code dey similar to including C++ header files or importing Python modules.

1. Under dat script, add script block to start di map.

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

    Replace `<subscription_key>` with di API key for your Azure Maps account.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/pcm/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Better way to work with web apps locally na to install [http-server](https://www.npmjs.com/package/http-server). You go need [node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed before you use dis tool. Once you don install dose tools, you fit go to di place wey your `index.html` file dey and type `http-server`. Di web app go open for local webserver [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Di GeoJSON format

Now wey your web app dey ready and di map dey show, you need to collect GPS data from your storage account and show am as marker layer on top di map. Before we do dat, make we look di [GeoJSON](https://wikipedia.org/wiki/GeoJSON) format wey Azure Maps need.

[GeoJSON](https://geojson.org/) na open standard JSON specification with special formatting wey dem design to handle geographic-specific data. You fit learn about am by testing sample data with [geojson.io](https://geojson.io), wey also be useful tool to debug GeoJSON files.

Sample GeoJSON data dey look like dis:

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

Wetin dey especially interesting na how di data dey nested as a `Feature` inside a `FeatureCollection`. Inside dat object you fit find `geometry` with di `coordinates` showing latitude and longitude.

✅ When you dey build your geoJSON, pay attention to di order of `latitude` and `longitude` inside di object, or your points no go show for di correct places! GeoJSON expect point data to follow dis order `lon,lat` for points, no be `lat,lon`.

`Geometry` fit get different types, like one point or polygon. For dis example, na point with two coordinates wey dem specify: longitude and latitude.

✅ Azure Maps dey support standard GeoJSON plus some [extra features](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) including di ability to draw circles and other shapes.

## Plot GPS data for Map using GeoJSON

Now you don ready to use data from di storage wey you build for di previous lesson. As reminder, dem store am as several files for blob storage, so you go need to collect di files and parse dem so Azure Maps fit use di data.

### Task - set up storage make web page fit access am

If yu call your storage make e fetch data, e fit surprise yu wen yu see errors for your browser console. Na so because yu need set permission for [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) for dis storage make external web apps fit read im data.

> 🎓 CORS mean "Cross-Origin Resource Sharing" and most times, yu need set am by yourself for Azure for security. E dey stop sites wey yu no expect from accessing your data.

1. Run dis command to enable CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Replace `<storage_name>` with the name of your storage account. Replace `<key1>` with the account key for your storage account.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Task - load GPS data from storage

1. Replace all the content inside the `init` function with dis code:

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

    Replace `<storage_name>` with the name of your storage account. Replace `<subscription_key>` with the API key for your Azure Maps account.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Add the `loadJSON` function to your script block, under the `init` function:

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

    Na this function the fetch routine dey call to go through the JSON data and convert am so e fit read the longitude and latitude coordinates as geoJSON.
    After e don parse am, dem set the data as part of one geoJSON `Feature`. The map go start, and small bubbles go show along the path wey your data dey plot:

1. Open the HTML page for your browser. E go load the map, then load all the GPS data from storage and plot am for the map.

    ![Map of Saint Edward State Park near Seattle, with circles wey dey show one path around the edge of the park](../../../../../translated_images/pcm/map-path.896832e72dc696ff.webp)

> 💁 You fit find this code inside the [code](../../../../../3-transport/lessons/3-visualize-location-data/code) folder.

---

## 🚀 Challenge

E good say person fit show static data for map as markers. You fit improve this web app make e add animation and show how the markers dey move over time, using the timestamped json files? Here get [some samples](https://azuremapscodesamples.azurewebsites.net/) wey show how to use animation inside maps.

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Review and Self Study

Azure Maps dey especially useful for working with IoT devices.

* Research some of the ways dem dey use am for the [Azure Maps documentation for Microsoft docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Improve wetin you sabi about making maps and waypoints with the [create your first route finding app with Azure Maps self-guided learning module for Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Assignment

[Deploy your app](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->