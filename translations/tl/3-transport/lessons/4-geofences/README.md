# Mga Geofence

![Isang sketchnote na pangkalahatang-ideya ng araling ito](../../../../../translated_images/tl/lesson-14.63980c5150ae3c15.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Nagbibigay ang video na ito ng pangkalahatang-ideya tungkol sa mga geofence at kung paano gamitin ang mga ito sa Azure Maps. Tatalakayin ang mga paksang ito sa araling ito:

[![Geofencing gamit ang Azure Maps mula sa Microsoft Developer IoT show](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 I-click ang larawan sa itaas para manood ng video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Panimula

Sa nakaraang 3 aralin, ginamit mo ang IoT para subaybayan ang mga trak na nagdadala ng ani mula sa iyong sakahan papunta sa pasilidad ng pagproseso. Kumuha ka ng GPS data, ipinadala ito sa cloud para itago, at ipinakita ito sa isang mapa. Ang susunod na hakbang para mapahusay ang kahusayan ng iyong supply chain ay makatanggap ng alerto kapag malapit nang dumating ang isang trak sa pasilidad ng pagproseso, para makapaghanda ang mga tauhang magbababa ng kargamento gamit ang mga forklift at iba pang kagamitan sa oras na dumating ang sasakyan. Sa ganitong paraan, mabilis nilang maibababa ang kargamento, at hindi ka magbabayad para sa trak at drayber na maghintay.

Sa araling ito, matututuhan mo ang tungkol sa mga geofence—mga tinukoy na heyograpikong rehiyon, gaya ng lugar na 2 minutong biyahe mula sa pasilidad ng pagproseso—at kung paano tingnan kung nasa loob o labas ng geofence ang mga coordinate ng GPS. Sa gayon, malalaman mo kung nakarating na o nakaalis na sa isang lugar ang iyong GPS sensor.

Tatalakayin natin sa araling ito ang:

* [Ano ang mga geofence](#what-are-geofences)
* [Pagtukoy ng geofence](#defining-a-geofence)
* [Pagsubok ng mga punto batay sa isang geofence](#testing-points-against-a-geofence)
* [Paggamit ng mga geofence mula sa serverless code](#use-geofences-from-serverless-code)

> 🗑 Ito ang huling aralin sa proyektong ito. Kaya pagkatapos mong tapusin ang araling ito at ang takdang-aralin, huwag kalimutang linisin ang iyong mga cloud service. Kakailanganin mo ang mga service para makumpleto ang takdang-aralin, kaya tiyaking tapusin muna iyon.
>
> Sumangguni sa [gabay sa paglilinis ng iyong proyekto](../../../clean-up.md) kung kailangan mo ng mga tagubilin kung paano ito gawin.

## Ano ang mga Geofence

Ang geofence ay isang birtuwal na hangganan sa paligid ng isang heyograpikong rehiyon sa totoong mundo. Maaaring mga bilog ang mga geofence na tinutukoy ng isang punto at radius (halimbawa, bilog na 100m ang lapad sa paligid ng isang gusali), o mga polygon na sumasaklaw sa isang lugar gaya ng sonang pangpaaralan, hangganan ng lungsod, o kampus ng unibersidad o opisina.

![Ilang halimbawa ng geofence: isang pabilog na geofence sa paligid ng tindahan ng Microsoft at isang polygon na geofence sa paligid ng kanlurang kampus ng Microsoft](../../../../../translated_images/tl/geofence-examples.172fbc534665769f.webp)

> 💁 Maaaring nakagamit ka na ng mga geofence nang hindi mo nalalaman. Kung nagtakda ka ng paalala batay sa lokasyon gamit ang app na Reminders sa iOS o ang Google Keep, nakagamit ka na ng geofence. Nagtatakda ang mga app na ito ng geofence batay sa ibinigay na lokasyon at nag-aalerto sa iyo kapag pumasok ang iyong telepono sa geofence.

Maraming dahilan kung bakit gugustuhin mong malaman kung nasa loob o labas ng isang geofence ang sasakyan:

* Paghahanda sa pagbababa ng kargamento—kapag nakatanggap ng abiso na dumating na sa lugar ang sasakyan, makapaghahanda ang mga tauhan na magbaba ng kargamento at mababawasan ang oras ng paghihintay ng sasakyan. Dahil dito, mas marami pang maihahatid ng drayber sa loob ng isang araw at mas kaunti ang oras na masasayang sa paghihintay.
* Pagsunod sa mga kinakailangan sa buwis—may mga bansang gaya ng New Zealand na naniningil ng buwis sa kalsada para sa mga sasakyang diesel batay sa bigat ng sasakyan kapag bumibiyahe lamang ito sa mga pampublikong kalsada. Sa paggamit ng mga geofence, masusubaybayan mo ang distansyang tinakbo sa mga pampublikong kalsada sa halip na sa mga pribadong kalsada sa mga lugar gaya ng mga sakahan o pook-panggugubat.
* Pagsubaybay sa pagnanakaw—kung sa isang partikular na lugar lamang dapat manatili ang sasakyan, gaya ng sa isang sakahan, at umalis ito sa geofence, maaaring ninakaw ito.
* Pagsunod sa mga tuntunin sa lokasyon—maaaring hindi maaaring puntahan ng ilang sasakyan ang ilang bahagi ng lugar ng trabaho, sakahan o pabrika. Halimbawa, dapat ilayo sa mga bukiring tinataniman ng organikong ani ang mga sasakyang nagdadala ng artipisyal na pataba at pestisidyo. Kapag pumasok ang sasakyan sa isang geofence, nangangahulugan itong hindi ito sumusunod sa mga tuntunin at maaaring abisuhan ang drayber.

✅ May naiisip ka pa bang ibang gamit para sa mga geofence?

Sa Azure Maps, ang serbisyong ginamit mo sa nakaraang aralin para ipakita ang GPS data, maaari kang tumukoy ng mga geofence at pagkatapos ay tingnan kung nasa loob o labas ng mga ito ang isang punto.

## Pagtukoy ng geofence

Tinutukoy ang mga geofence gamit ang GeoJSON, gaya rin ng mga puntong idinagdag sa mapa sa nakaraang aralin. Sa kasong ito, sa halip na maging isang `FeatureCollection` ng `Point` na mga value, isa itong `FeatureCollection` na naglalaman ng `Polygon`.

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

Tinutukoy ang bawat punto sa polygon bilang pares ng longitude at latitude sa isang array. Nasa isa pang array ang mga puntong ito, na itinakda bilang `coordinates`Sa isang `Point` sa nakaraang aralin, ang `coordinates` ay isang array na naglalaman ng 2 value, latitude at longitude, para sa isang `Polygon` ito naman ay isang array ng mga array na naglalaman ng 2 value, longitude at latitude.

> 💁 Tandaan, ginagamit ng GeoJSON ang `longitude, latitude` para sa mga punto, hindi ang `latitude, longitude`

Laging may 1 entry na mas marami ang array ng mga coordinate ng polygon kaysa sa bilang ng mga punto sa polygon. Kapareho ng unang entry ang huling entry para maisara ang polygon. Halimbawa, magkakaroon ng 5 punto ang isang parihaba.

![Isang parihaba na may mga coordinate](../../../../../translated_images/tl/polygon-points.302193da381cb415.webp)

Sa larawan sa itaas, may parihaba. Nagsisimula ang mga coordinate ng polygon sa kaliwang sulok sa itaas sa 47,-122, pagkatapos ay pakanan papunta sa 47,-121, pababa sa 46,-121, pakanan sa 46, -122, at pabalik pataas sa panimulang punto na 47, -122. Kaya may 5 punto ang polygon—kaliwang sulok sa itaas, kanang sulok sa itaas, kanang sulok sa ibaba, kaliwang sulok sa ibaba, at pabalik sa kaliwang sulok sa itaas para maisara ito.

✅ Subukang gumawa ng GeoJSON polygon sa paligid ng iyong bahay o paaralan. Gumamit ng tool gaya ng [GeoJSON.io](https://geojson.io/).

### Gawain—pagtukoy ng geofence

Para gumamit ng geofence sa Azure Maps, kailangan mo muna itong i-upload sa iyong Azure Maps account. Pagka-upload nito, makakakuha ka ng natatanging ID na magagamit mo para subukan ang isang punto batay sa geofence. Para mag-upload ng mga geofence sa Azure Maps, kailangan mong gumamit ng Maps web API. Maaari mong tawagan ang Azure Maps web API gamit ang tool na tinatawag na [curl](https://curl.se).

> 🎓 Ang Curl ay isang tool sa command line para magpadala ng mga kahilingan sa mga web endpoint

1. Kung Linux, macOS, o kamakailang bersyon ng Windows 10 ang ginagamit mo, malamang na naka-install na ang curl. Patakbuhin ang sumusunod sa iyong terminal o command line para tingnan:

    ```sh
    curl --version
    ```

    Kung wala kang makitang impormasyon ng bersyon para sa curl, kakailanganin mo itong i-install mula sa [pahina ng mga download ng curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Gumawa ng GeoJSON file na naglalaman ng polygon. Gagamitin mo ang iyong GPS sensor para subukan ito, kaya gumawa ng polygon sa paligid ng kasalukuyan mong lokasyon. Maaari kang gumawa nito nang manu-mano sa pamamagitan ng pag-edit sa halimbawa ng GeoJSON sa itaas, o gumamit ng tool gaya ng [GeoJSON.io](https://geojson.io/).

    Kailangang maglaman ang GeoJSON ng isang `FeatureCollection`na naglalaman ng isang `Feature` na may `geometry` na uri na `Polygon`.

    Kailangan mo ring **TIYAK NA** magdagdag ng isang `properties` elemento sa kaparehong antas ng `geometry` elemento, at dapat itong maglaman ng isang `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Kung gagamit ka ng [GeoJSON.io](https://geojson.io/), kakailanganin mong manu-manong idagdag ang item na ito sa bakanteng `properties` elemento, pagkatapos i-download ang JSON file o sa JSON editor ng app.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. I-save ang file na ito bilang `geofence.json`, at pumunta sa lokasyon kung saan ito naka-save gamit ang iyong terminal o console.

1. Patakbuhin ang sumusunod na curl command para gumawa ng GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Palitan ang `<subscription_key>` sa URL ng API key para sa iyong Azure Maps account.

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

    > 🎓 Kapag tumatawag sa isang web endpoint, maaari kang magpasa ng mga parameter sa kahilingan sa pamamagitan ng pagdaragdag ng `?` na sinusundan ng mga pares ng key at value bilang `key=value`, at paghiwalayin ang mga pares ng key at value gamit ang `&`.

1. Hindi agad pinoproseso ng Azure Maps ang kahilingang ito, kaya kailangan mong tingnan kung tapos na ang pag-upload sa pamamagitan ng paggamit sa URL na nasa `location` header. Magpadala ng GET request sa lokasyong ito para makita ang status. Kakailanganin mong idagdag ang iyong subscription key sa dulo ng `location` URL sa pamamagitan ng pagdaragdag ng `&subscription-key=<subscription_key>` sa hulihan, at palitan ang `<subscription_key>` ng API key para sa iyong Azure Maps account. Patakbuhin ang sumusunod na command:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Palitan ang `<location>` ng value ng `location` header, at ang `<subscription_key>` ng API key para sa iyong Azure Maps account.

1. Tingnan ang value ng `status` sa tugon. Kung hindi ito `Succeeded`, maghintay nang isang minuto at subukan ulit.

1. Kapag bumalik ang status bilang `Succeeded`, tingnan ang `resourceLocation` mula sa tugon. Naglalaman ito ng mga detalye tungkol sa natatanging ID (na tinatawag na UDID) para sa GeoJSON object. Ang UDID ay ang value pagkatapos ng `metadata/`, at hindi kasama ang `api-version`. Halimbawa, kung ganito ang `resourceLocation` :

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Kung gayon, magiging ganito ang UDID: `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Pagsubok ng mga punto batay sa isang geofence

Kapag na-upload na ang polygon sa Azure Maps, maaari mong subukan ang isang punto para malaman kung nasa loob o labas ito ng geofence. Gawin ito sa pamamagitan ng pagpapadala ng kahilingan sa web API na naglalaman ng UDID ng geofence at latitude at longitude ng puntong susubukan.

Kapag ipinadala mo ang kahilingang ito, maaari ka ring magpasa ng value na tinatawag na `searchBuffer`. Sinasabi nito sa Maps API kung gaano katumpak dapat ang mga resultang ibinabalik nito. Kailangan ito dahil hindi ganap na tumpak ang GPS, at maaaring magkamali nang ilang metro o higit pa sa pagtukoy ng mga lokasyon. 50m ang default na search buffer, ngunit maaari kang magtakda ng value mula 0m hanggang 500m.

Kapag ibinalik na ang mga resulta mula sa API call, kabilang sa mga bahagi ng resulta ang `distance` na sinusukat mula sa pinakamalapit na punto sa gilid ng geofence. Positibo ang value kung nasa labas ng geofence ang punto at negatibo naman kung nasa loob ito. Kung mas mababa sa search buffer ang distansyang ito, ibinabalik ang aktuwal na distansya sa metro; kung hindi, 999 o -999 ang value. Nangangahulugan ang 999 na nasa labas ng geofence ang punto nang lampas sa search buffer, at nangangahulugan naman ang -999 na nasa loob ito nang lampas sa search buffer.

![Isang geofence na may search buffer na 50m sa paligid nito](../../../../../translated_images/tl/search-buffer-and-distance.e6a79af3898183c7.webp)

Sa larawan sa itaas, may search buffer na 50m ang geofence.

* Ang puntong nasa gitna ng geofence at malayo sa loob ng search buffer ay may distansyang **-999**
* Ang puntong malayo sa labas ng search buffer ay may distansyang **999**
* Ang puntong nasa loob ng geofence at ng search buffer, 6m mula sa geofence, ay may distansyang **6m**
* Ang puntong nasa labas ng geofence ngunit nasa loob ng search buffer, 39m mula sa geofence, ay may distansyang **39m**

Mahalagang malaman ang distansya sa gilid ng geofence, at pagsamahin ito sa iba pang impormasyon gaya ng iba pang GPS reading, bilis at data ng kalsada kapag nagpapasya batay sa lokasyon ng sasakyan.

Halimbawa, isipin mong ipinapakita ng mga GPS reading na bumibiyahe ang isang sasakyan sa kalsadang dumaraan sa tabi ng isang geofence. Kung hindi tumpak ang isang GPS value at inilalagay nito ang sasakyan sa loob ng geofence kahit walang daanan para sa sasakyan, maaari itong balewalain.

![Isang GPS trail na nagpapakita ng sasakyang dumaraan sa Microsoft campus sa 520, na may mga GPS reading sa kahabaan ng kalsada maliban sa isang nasa campus, sa loob ng geofence](../../../../../translated_images/tl/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Sa larawan sa itaas, may geofence sa isang bahagi ng Microsoft campus. Ipinapakita ng pulang linya ang isang trak na nagmamaneho sa kahabaan ng 520, at ipinapakita naman ng mga bilog ang mga GPS reading. Karamihan sa mga ito ay tumpak at nasa kahabaan ng 520, pero may isang hindi tumpak na reading sa loob ng geofence. Hindi posibleng tama ang reading na iyon—walang kalsadang puwedeng daanan ng trak para bigla itong lumihis mula sa 520 papunta sa campus at pagkatapos ay bumalik sa 520. Kailangang isaalang-alang ng code na sumusuri sa geofence na ito ang mga naunang reading bago kumilos batay sa mga resulta ng pagsubok sa geofence.

✅ Anong karagdagang data ang kailangan mong tingnan para matukoy kung maituturing na tama ang isang GPS reading?

### Gawain - subukan ang mga punto laban sa isang geofence

1. Magsimula sa pagbuo ng URL para sa query sa web API. Ganito ang format:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Palitan ang `<subscription_key>` ng API key para sa iyong Azure Maps account.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Gamitin ang curl para magpadala ng GET request sa URL na ito:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Kung makakuha ka ng response code na `BadRequest`, na may error na:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > kung gayon, wala sa iyong GeoJSON ang seksyong `properties` na may `geometryId`. Kakailanganin mong ayusin ang iyong GeoJSON, at pagkatapos ay ulitin ang mga hakbang sa itaas para muling i-upload ito at makakuha ng bagong UDID.

1. Maglalaman ang tugon ng listahan ng `geometries`, isa para sa bawat polygon na tinukoy sa GeoJSON na ginamit sa paggawa ng geofence. May 3 field na dapat pagtuunan ng pansin sa bawat geometry: `distance`, `nearestLat` at `nearestLon`.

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

    * `nearestLat` at `nearestLon` ang latitude at longitude ng puntong pinakamalapit sa lokasyong sinusubukan, sa gilid ng geofence.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Ulitin ito nang maraming beses gamit ang mga lokasyong nasa loob at labas ng geofence.

## Gumamit ng mga geofence mula sa serverless code

Maaari ka nang magdagdag ng bagong trigger sa iyong Functions app para subukan ang data ng GPS event mula sa IoT Hub laban sa geofence.

### Mga consumer group

Gaya ng matatandaan mo mula sa mga nakaraang aralin, puwedeng i-replay ng IoT Hub ang mga event na natanggap na nito pero hindi pa napoproseso. Pero ano ang mangyayari kung maraming trigger ang kumonekta? Paano nito malalaman kung aling mga event ang naproseso na ng bawat isa?

Ang sagot ay hindi nito kaya! Sa halip, maaari kang tumukoy ng maraming magkakahiwalay na koneksyon para magbasa ng mga event, at maaaring pamahalaan ng bawat isa ang pag-replay ng mga hindi pa nababasang mensahe. Ang tawag sa mga ito ay *mga consumer group*. Kapag kumonekta ka sa endpoint, maaari mong tukuyin kung saang consumer group mo gustong kumonekta. Kokonekta ang bawat bahagi ng iyong application sa magkakaibang consumer group

![Isang IoT Hub na may 3 consumer group na namamahagi ng parehong mga mensahe sa 3 magkakaibang Functions app](../../../../../translated_images/tl/consumer-groups.a3262e26fc27ba20.webp)

Sa teorya, puwedeng kumonekta ang hanggang 5 application sa bawat consumer group, at makakatanggap silang lahat ng mga mensahe kapag dumating ang mga ito. Pinakamainam na iisa lang ang application na gumamit sa bawat consumer group para maiwasan ang pagproseso ng mga dobleng mensahe at matiyak na mapoproseso nang tama ang lahat ng nakapilang mensahe kapag nag-restart. Halimbawa, kung patakbuhin mo ang iyong Functions app nang lokal habang tumatakbo rin ito sa cloud, pareho silang magpoproseso ng mga mensahe, kaya magkakaroon ng mga dobleng blob na maiimbak sa storage account.

Kung susuriin mo ang `function.json` file para sa IoT Hub trigger na ginawa mo sa naunang aralin, makikita mo ang consumer group sa seksyon ng event hub trigger binding:

```json
"consumerGroup": "$Default"
```

Kapag gumawa ka ng IoT Hub, awtomatikong gagawin ang `$Default` consumer group. Kung gusto mong magdagdag ng panibagong trigger, magagawa mo ito gamit ang bagong consumer group.

> 💁 Sa araling ito, gagamit ka ng ibang function para subukan ang geofence kumpara sa function na ginamit sa pag-iimbak ng GPS data. Ipinapakita nito kung paano gumamit ng mga consumer group at paghiwa-hiwalayin ang code para mas madali itong basahin at unawain. Sa isang production application, maraming paraan para isaayos ang arkitektura nito—ilagay ang dalawa sa iisang function, gumamit ng trigger sa storage account para magpatakbo ng function na susuri sa geofence, o gumamit ng maraming function. Walang iisang 'tamang paraan'; nakadepende ito sa iba pang bahagi ng iyong application at sa mga pangangailangan mo.

### Gawain - gumawa ng bagong consumer group

1. Patakbuhin ang sumusunod na command para gumawa ng bagong consumer group na tinatawag na `geofence` para sa iyong IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

1. Kung gusto mong makita ang lahat ng consumer group para sa isang IoT Hub, patakbuhin ang sumusunod na command:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub. Ililista nito ang lahat ng consumer group.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Noong pinatakbo mo ang IoT Hub event monitor sa naunang aralin, kumonekta ito sa `$Default` consumer group. Kaya hindi mo maaaring patakbuhin nang sabay ang event monitor at isang event trigger. Kung gusto mong patakbuhin ang dalawa, maaari kang gumamit ng iba pang consumer group para sa lahat ng iyong function app, at panatilihin ang `$Default` para sa event monitor.

### Gawain - gumawa ng bagong IoT Hub trigger

1. Magdagdag ng bagong IoT Hub event trigger sa iyong `gps-trigger` function app na ginawa mo sa naunang aralin. Pangalanan ang function na ito bilang `geofence-trigger`.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa paggawa ng IoT Hub event trigger mula sa project 2, lesson 5 kung kailangan](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. I-configure ang connection string ng IoT Hub sa `function.json` file. Ibinabahagi ng lahat ng trigger sa Function App ang `local.settings.json` .

1. I-update ang value ng `consumerGroup` sa `function.json` file para tumukoy ito sa bagong `geofence` consumer group:

    ```json
    "consumerGroup": "geofence"
    ```

1. Kakailanganin mong gamitin ang subscription key para sa iyong Azure Maps account sa trigger na ito, kaya magdagdag ng bagong entry sa `local.settings.json` file na tinatawag na `MAPS_KEY`.

1. Patakbuhin ang Functions App para matiyak na kumokonekta ito at nagpoproseso ng mga mensahe. Tatakbo rin ang `iot-hub-trigger` mula sa naunang aralin at mag-a-upload ng mga blob sa storage.

    > Para maiwasan ang mga dobleng GPS reading sa blob storage, maaari mong ihinto ang Functions App na pinapatakbo mo sa cloud. Para gawin ito, gamitin ang sumusunod na command:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Palitan ang `<functions_app_name>` ng pangalang ginamit mo para sa iyong Functions App.
    >
    > Maaari mo itong patakbuhin muli sa ibang pagkakataon gamit ang sumusunod na command:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Palitan ang `<functions_app_name>` ng pangalang ginamit mo para sa iyong Functions App.

### Gawain - subukan ang geofence mula sa trigger

Sa unang bahagi ng araling ito, ginamit mo ang curl para mag-query ng geofence at tingnan kung nasa loob o labas nito ang isang punto. Maaari kang magpadala ng katulad na web request mula sa loob ng iyong trigger.

1. Para mag-query sa geofence, kailangan mo ang UDID nito. Magdagdag ng bagong entry sa `local.settings.json` file na tinatawag na `GEOFENCE_UDID` na may ganitong value.

1. Buksan ang `__init__.py` file mula sa bagong `geofence-trigger` trigger.

1. Idagdag ang sumusunod na import sa itaas ng file:

    ```python
    import json
    import os
    import requests
    ```

    Pinapahintulutan ka ng package na `requests` gumawa ng mga tawag sa web API. Walang Python SDK ang Azure Maps, kaya kailangan mong gumawa ng mga tawag sa web API para magamit ito mula sa Python code.

1. Idagdag ang sumusunod na 2 linya sa simula ng `main` method para makuha ang Maps subscription key:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Sa loob ng `for event in events` loop, idagdag ang sumusunod para makuha ang latitude at longitude mula sa bawat event:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Kino-convert ng code na ito ang JSON mula sa body ng event bilang dictionary, at pagkatapos ay kinukuha nito ang `lat` at `lon` mula sa field na `gps` .

1. Kapag ginagamit ang `requests`, sa halip na bumuo ng mahabang URL gaya ng ginawa mo sa curl, URL lang ang gagamitin mo at ipapasa ang mga parameter bilang dictionary. Idagdag ang sumusunod na code para tukuyin ang URL na tatawagan at i-configure ang mga parameter:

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

    Tutugma ang mga item sa `params` dictionary sa mga pares ng key at value na ginamit mo noong tumawag ka sa web API gamit ang curl.

1. Idagdag ang mga sumusunod na linya ng code para tawagan ang web API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Tinatawag nito ang URL kasama ang mga parameter at kumukuha ng response object.

1. Idagdag ang sumusunod na code sa ilalim nito:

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

    Ipinapalagay ng code na ito na iisa ang geometry, at kinukuha nito ang distansya mula sa geometry na iyon. Pagkatapos, nagla-log ito ng magkakaibang mensahe batay sa distansya.

1. Patakbuhin ang code na ito. Makikita mo sa output ng log kung nasa loob o labas ng geofence ang mga coordinate ng GPS, at makikita rin ang distansya kung nasa loob ng 50m ang punto. Subukan ang code na ito gamit ang iba't ibang geofence batay sa lokasyon ng iyong GPS sensor. Subukang ilipat ang sensor (halimbawa, ikonekta ito sa WiFi mula sa isang mobile phone, o gumamit ng iba't ibang coordinate sa virtual IoT device) para makita ang pagbabagong ito.

1. Kapag handa ka na, i-deploy ang code na ito sa iyong Functions app sa cloud. Huwag kalimutang i-deploy ang mga bagong Application Settings.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pag-upload ng Application Settings mula sa project 2, lesson 5 kung kailangan](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pag-deploy ng iyong Functions app mula sa project 2, lesson 5 kung kailangan](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Makikita mo ang code na ito sa folder na [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Hamon

Sa araling ito, nagdagdag ka ng isang geofence gamit ang GeoJSON file na may iisang polygon. Maaari kang mag-upload ng maraming polygon nang sabay-sabay, basta magkakaiba ang mga `geometryId` value sa seksyong `properties` .

Subukang mag-upload ng GeoJSON file na may maraming polygon at baguhin ang code mo para malaman kung aling polygon ang pinakamalapit sa mga coordinate ng GPS o kung nasaang polygon ang mga ito.

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa pa tungkol sa mga geofence at ilan sa mga gamit ng mga ito sa [pahina ng Geofencing sa Wikipedia](https://en.wikipedia.org/wiki/Geo-fence).
* Magbasa pa tungkol sa geofencing API ng Azure Maps sa dokumentasyon ng [Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Magbasa pa tungkol sa mga consumer group sa dokumentasyong [Mga feature at terminolohiya sa Azure Event Hubs - Mga consumer ng event sa Microsoft docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Takdang-aralin

[Magpadala ng mga notification gamit ang Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->