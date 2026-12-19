# Geofence

![Sketchnote overview of dis lesson](../../../../../translated_images/pcm/lesson-14.63980c5150ae3c15.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Klik di image to see am bigger.

Dis video dey give overview of geofence and how to use dem for Azure Maps, na topics wey dis lesson go cover:

[![Geofencing with Azure Maps from the Microsoft Developer IoT show](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Klik di image wey dey up to watch video

## Quiz before lecture

[Quiz before lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introduction

For di last 3 lessons, una don use IoT to track di trucks wey dey carry una farm produce go processing hub. Una don collect GPS data, send am go cloud make dem store am, and show am for map. Di next step to make una supply chain work better na to get alert when truck dey almost reach di processing hub, so di crew wey go unload fit prepare forklift and other equipment before di vehicle arrive. Dis way, dem fit unload quick, and una no go dey pay truck and driver to wait.

For dis lesson, una go learn about geofence—defined geographic areas, like area wey dey within 2km drive from processing hub—and how to check whether GPS coordinates dey inside or outside geofence, so una fit know whether GPS sensor don reach or comot from area.

For dis lesson, we go cover:

* [Wetin geofence be](#what-are-geofences)
* [Define geofence](#defining-a-geofence)
* [Check points against geofence](#testing-points-against-a-geofence)
* [Use geofence from serverless code](#use-geofences-from-serverless-code)

> 🗑 Na dis be di last lesson for dis project, so after una finish dis lesson and assignment, no forget to clean up una cloud services. Una go need di services to finish di assignment, so make sure say una finish am first.
>
> Check [di guide for cleaning up una project](../../../clean-up.md) if una need instruction on how to do am.

## Wetin geofence be

Geofence na virtual boundary wey mark real-world geographic area. Geofence fit be circle wey dem define with one point and radius (for example, circle wey wide reach 100m around building), or polygon wey cover area like school zone, city boundary, or university or office campus.

![Some examples of geofence, wey show circular geofence around Microsoft company store, and polygon geofence around Microsoft west campus](../../../../../translated_images/pcm/geofence-examples.172fbc534665769f.webp)

> 💁 E fit be say una don use geofence before without knowing. If una don set reminder based on location with iOS reminders app or Google Keep, una don use geofence. These apps go set geofence based on di location wey una give dem, and alert una when una phone enter di geofence.

Plenty reasons dey why una go want know whether vehicle dey inside or outside geofence:

* Prepare to unload - if una get notification say vehicle don reach di site, e go help crew prepare to unload am, and reduce how long vehicle go wait. Dis fit make driver deliver more things for one day with less waiting time.
* Tax compliance - some countries, like New Zealand, dey charge road tax for diesel vehicles based on vehicle weight when dem dey drive on public roads only. Geofence dey help una track distance wey dem drive for public roads, instead of private roads for places like farm or logging areas.
* Watch out for theft - if vehicle suppose stay for one area only, like farm, and e comot from di geofence, person fit don steal am.
* Location compliance - some parts of work site, farm or factory fit dey off-limits to some vehicles, like keeping vehicles wey carry artificial fertilizer and pesticide far from fields wey dem dey grow organic produce. If vehicle enter geofence, e mean say e no dey follow di rules, and dem fit notify di driver.

✅ Una fit think of other ways to use geofence?

Azure Maps, di service una use for di last lesson to show GPS data, dey allow una define geofence, then check whether point dey inside or outside di geofence.

## Define geofence

Dem dey define geofence with GeoJSON, just like di points wey dem add to map for di previous lesson. For dis case, instead of being a `FeatureCollection` wey get `Point` e be `FeatureCollection` wey contain `Polygon`.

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

Dem dey define each point for polygon as longitude and latitude pair inside array, and these points dey inside another array wey dem set as di `coordinates`For one `Point` for di last lesson, di `coordinates` na array wey get 2 values, latitude and longitude, for one `Polygon` na array of arrays wey get 2 values, longitude and latitude.

> 💁 Remember, GeoJSON dey use `longitude, latitude` for points, no be `latitude, longitude`

Array of polygon coordinates always get 1 extra item pass di number of points for polygon, and di last item na di same as di first one, to close di polygon. For example, rectangle go get 5 points.

![Rectangle wey get coordinates](../../../../../translated_images/pcm/polygon-points.302193da381cb415.webp)

For di image wey dey up, rectangle dey. Di polygon coordinates start from top-left for 47,-122, then move right go 47,-121, then go down go 46,-121, then move right go 46, -122, then go back up reach di starting point for 47, -122. Dis one give di polygon 5 points - top-left, top-right, bottom-right, bottom-left, then top-left again to close am.

✅ Try create GeoJSON polygon around una house or school. Una fit use tool like [GeoJSON.io](https://geojson.io/).

### Task - define geofence

To use geofence for Azure Maps, una first need upload am go una Azure Maps account. After una upload am, una go get unique ID wey una fit use to test point against di geofence. To upload geofence go Azure Maps, una need use Maps web API. Una fit call Azure Maps web API with tool wey dem call [curl](https://curl.se).

> 🎓 Curl na command line tool to make requests to web endpoints

1. If una dey use Linux, macOS, or recent version of Windows 10, curl fit don dey installed already. Run dis one from una terminal or command line to check:

    ```sh
    curl --version
    ```

    If una no see version information for curl, una go need install am from [curl downloads page](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Create GeoJSON file wey get polygon inside. Una go test am with una GPS sensor, so create polygon around where una dey now. Una fit create am by editing di GeoJSON example wey dey up, or use tool like [GeoJSON.io](https://geojson.io/).

    Di GeoJSON go need get one `FeatureCollection`, wey get one `Feature` wey get one `geometry` wey be type `Polygon`.

    Una **MUST** add one `properties` element too, for di same level with di `geometry` element, and dis one need get one `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    If una use [GeoJSON.io](https://geojson.io/), una go need manually add dis item to di empty `properties` element, either after una download di JSON file, or inside di JSON editor for di app.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Save dis file as `geofence.json`, then go to di place wey una save am from una terminal or console.

1. Run dis curl command to create di GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Replace `<subscription_key>` for di URL with API key for una Azure Maps account.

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

    > 🎓 When una dey call web endpoint, una fit pass parameters to di call by adding `?` then add key-value pairs as `key=value`, and separate di key-value pairs with `&`.

1. Azure Maps no dey process dis one immediately, so una go need check whether di upload request don finish by using di URL wey dey for di `location` header. Make GET request to dis location to check di status. Una go need add una subscription key to di end of di `location` URL by adding `&subscription-key=<subscription_key>` to di end, and replace `<subscription_key>` with API key for una Azure Maps account. Run dis command:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Replace `<location>` with di value for di `location` header, and `<subscription_key>` with API key for una Azure Maps account.

1. Check di value of `status` for di response. If e no be `Succeeded`, wait one minute, then try again.

1. Once di status return as `Succeeded`, check di `resourceLocation` from di response. E get details about di unique ID (wey dem know as UDID) for di GeoJSON object. UDID na di value wey come after `metadata/`, but no include di `api-version`. For example, if di `resourceLocation` na:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Then UDID go be `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Check points against geofence

Once una don upload di polygon go Azure Maps, una fit test one point to see whether e dey inside or outside di geofence. Una go do dis one by making web API request, passing di UDID for di geofence and di latitude and longitude of di point wey una wan test.

When una make dis request, una fit also pass value wey dem call `searchBuffer`. Dis one dey tell Maps API how accurate e suppose be when e dey return results. Di reason na say GPS no dey perfectly accurate, and sometimes location fit miss by some meters or more. Di default search buffer na 50m, but una fit set am from 0m to 500m.

When API call return results, one part of di result na `distance` wey dem measure reach di nearest point for di edge of di geofence. E get positive value if di point dey outside di geofence, and negative value if e dey inside. If dis distance dey less than di search buffer, dem go return di real distance in meters; otherwise di value go be 999 or -999. 999 mean say di point dey outside di geofence more than di search buffer, while -999 mean say e dey inside di geofence more than di search buffer.

![Geofence wey get 50m search buffer around am](../../../../../translated_images/pcm/search-buffer-and-distance.e6a79af3898183c7.webp)

For di image wey dey up, di geofence get 50m search buffer.

* Point wey dey for middle of di geofence, well inside di search buffer, get distance of **-999**
* Point wey dey well outside di search buffer get distance of **999**
* Point wey dey inside di geofence and inside di search buffer, 6m from di geofence, get distance of **6m**
* Point wey dey outside di geofence and inside di search buffer, 39m from di geofence, get distance of **39m**

E important to know di distance to di edge of di geofence, and combine am with other information like other GPS readings, speed and road data when una dey make decisions based on where vehicle dey.

For example, imagine GPS readings show say vehicle dey drive along road wey end up running beside geofence. If one GPS value no accurate and e show say vehicle dey inside di geofence, even though no road access for vehicles dey there, una fit ignore am.

![GPS trail wey show vehicle dey pass Microsoft campus for 520, GPS readings dey along road except one wey dey inside campus, inside geofence](../../../../../translated_images/pcm/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

For di image wey dey above, geofence dey cover part of Microsoft campus. Di red line show truck dey drive along 520, while circles show di GPS readings. Most of dem correct and dey along 520, but one reading no correct and dey inside di geofence. E no fit correct at all — no road dey make di truck suddenly leave 520 enter campus, then come back to 520. Di code wey dey check dis geofence go need consider di readings wey come before e act based on di geofence test result.

✅ Wetin extra data you go need check to know whether GPS reading fit count as correct?

### Task - test points against geofence

1. Start by building URL for di web API query. Di format na:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Replace `<subscription_key>` with di API key for your Azure Maps account.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Use curl make GET request to dis URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 If you get response code of `BadRequest`, with error wey be:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > den your GeoJSON no get di `properties` section with di `geometryId`. You go need correct your GeoJSON, then repeat di steps wey dey above to upload am again and get new UDID.

1. Di response go contain list of `geometries`, one for each polygon wey dem define for di GeoJSON wey dem use create di geofence. Each geometry get 3 fields wey matter, `distance`, `nearestLat` and `nearestLon`.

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

    * `nearestLat` and `nearestLon` na di latitude and longitude of point for edge of di geofence wey dey closest to di location wey dem dey test.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Repeat dis plenty times with locations wey dey inside and outside di geofence.

## Use geofences from serverless code

Now you fit add new trigger to your Functions app to test di IoT Hub GPS event data against di geofence.

### Consumer groups

As you go remember from previous lessons, IoT Hub go allow you replay events wey di hub don receive but never process. But wetin go happen if plenty triggers connect? How e go know which one don process which events?

Di answer be say e no fit.! Instead, you fit define plenty separate connections to read events, and each one fit manage replay of messages wey dem never read. Dem dey call dis ones *consumer groups*. When you connect to di endpoint, you fit specify which consumer group you wan connect to. Each part of your application go connect to different consumer group

![One IoT Hub with 3 consumer groups wey dey send di same messages to 3 different functions apps](../../../../../translated_images/pcm/consumer-groups.a3262e26fc27ba20.webp)

For theory, up to 5 applications fit connect to each consumer group, and all of dem go receive messages as dem arrive. Good practice na to allow only one application access each consumer group so you no go process duplicate messages, and make sure say when you restart, dem process all messages wey dey queued correctly. For example, if you start your Functions app for your computer and also run am for cloud, both go process messages, so duplicate blobs go dey stored for storage account.

If you check di `function.json` file for di IoT Hub trigger wey you create for earlier lesson, you go see di consumer group for di event hub trigger binding section:

```json
"consumerGroup": "$Default"
```

When you create IoT Hub, you get di `$Default` consumer group wey dem create by default. If you wan add another trigger, you fit add am with new consumer group.

> 💁 For dis lesson, you go use different function to test di geofence from di one wey dem use store di GPS data. Dis one dey show how to use consumer groups and separate di code to make am easier to read and understand. For production application, you fit arrange am plenty ways — put both for one function, use trigger for storage account to run function wey go check di geofence, or use plenty functions. No one way dey correct; e depend on di rest of your application and wetin you need.

### Task - create new consumer group

1. Run dis command to create new consumer group wey dem call `geofence` for your IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Replace `<hub_name>` with di name wey you use for your IoT Hub.

1. If you wan see all di consumer groups for IoT Hub, run dis command:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Replace `<hub_name>` with di name wey you use for your IoT Hub. Dis go list all di consumer groups.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 When you run IoT Hub event monitor for earlier lesson, e connect to di `$Default` consumer group. Na why you no fit run event monitor and event trigger together. If you wan run both, you fit use other consumer groups for all your function apps, and keep `$Default` for di event monitor.

### Task - create new IoT Hub trigger

1. Add new IoT Hub event trigger to your `gps-trigger` function app wey you create for earlier lesson. Call dis function `geofence-trigger`.

    > ⚠️ You fit refer to [di instructions for how to create IoT Hub event trigger from project 2, lesson 5 if you need am](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Set di IoT Hub connection string inside di `function.json` file. Di `local.settings.json` na one thing wey all triggers for di Function App dey share.

1. Change di value of di `consumerGroup` inside di `function.json` file make e point to di new `geofence` consumer group:

    ```json
    "consumerGroup": "geofence"
    ```

1. You go need use subscription key for your Azure Maps account inside dis trigger, so add new entry to di `local.settings.json` file wey dem call `MAPS_KEY`.

1. Run di Functions App make sure say e dey connect and process messages. Di `iot-hub-trigger` from earlier lesson go still run and upload blobs go storage.

    > To avoid duplicate GPS readings for blob storage, you fit stop di Functions App wey you dey run for cloud. To do dis, use dis command:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Replace `<functions_app_name>` with di name wey you use for your Functions App.
    >
    > You fit start am again later with dis command:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Replace `<functions_app_name>` with di name wey you use for your Functions App.

### Task - test di geofence from di trigger

Earlier for dis lesson, you use curl query geofence to check whether point dey inside or outside. You fit make similar web request from inside your trigger.

1. To query di geofence, you need im UDID. Add new entry to di `local.settings.json` file wey dem call `GEOFENCE_UDID` with dis value.

1. Open di `__init__.py` file from di new `geofence-trigger` trigger.

1. Add dis import for di top of di file:

    ```python
    import json
    import os
    import requests
    ```

    Di `requests` package dey allow you make web API calls. Azure Maps no get Python SDK, so you need make web API calls to use am from Python code.

1. Add dis 2 lines for di beginning of di `main` method to get di Maps subscription key:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Inside di `for event in events` loop, add dis one to get latitude and longitude from each event:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Dis code dey change di JSON from event body to dictionary, then e dey extract di `lat` and `lon` from di `gps` field.

1. When you dey use `requests`, instead of building long URL like you do with curl, you fit use only di URL part and pass di parameters as dictionary. Add dis code to define di URL to call and set di parameters:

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

    Di items wey dey inside di `params` dictionary go match di key-value pairs wey you use when you call di web API with curl.

1. Add dis lines of code to call di web API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Dis dey call di URL with di parameters, and e dey get response object back.

1. Add dis code below dis one:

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

    Dis code assume say one geometry dey, then e dey extract di distance from dat one geometry. E then dey log different messages based on di distance.

1. Run dis code. You go see for di logging output whether GPS coordinates dey inside or outside di geofence, plus distance if di point dey within 50m. Try dis code with different geofences based on where your GPS sensor dey. Try move di sensor (for example, connect am to WiFi from mobile phone, or use different coordinates for virtual IoT device) to see how e change.

1. When you ready, deploy dis code to your Functions app for cloud. No forget deploy di new Application Settings.

    > ⚠️ You fit refer to [di instructions for how to upload Application Settings from project 2, lesson 5 if you need am](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ You fit refer to [di instructions for how to deploy your Functions app from project 2, lesson 5 if you need am](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 You fit find dis code for di [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) folder.

---

## 🚀 Challenge

For dis lesson you add one geofence with GeoJSON file wey get one polygon. You fit upload plenty polygons at di same time, as long as dem get different `geometryId` values inside di `properties` section.

Try upload GeoJSON file wey get plenty polygons and adjust your code to find which polygon GPS coordinates dey closest to or inside.

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Review & Self Study

* Read more about geofences and some ways people dey use dem for di [Geofencing page for Wikipedia](https://en.wikipedia.org/wiki/Geo-fence).
* Read more about Azure Maps geofencing API for di [Microsoft Azure Maps Spatial - Get Geofence documentation](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Read more about consumer groups for di [Features and terminology in Azure Event Hubs - Event consumers documentation for Microsoft docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Assignment

[Send notifications with Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->