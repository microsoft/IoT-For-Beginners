# Ilarawan ang datos ng lokasyon

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-13.a259db1485021be7.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Nagbibigay ang video na ito ng pangkalahatang-ideya tungkol sa Azure Maps kasama ang IoT, isang serbisyong tatalakayin sa araling ito.

[![Azure Maps - Ang plataporma ng lokasyon para sa negosyo ng Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 I-click ang larawan sa itaas para panoorin ang video

## Pagsusulit bago ang leksiyon

[Pagsusulit bago ang leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Panimula

Sa nakaraang aralin, natutuhan mo kung paano kumuha ng GPS data mula sa iyong mga sensor at i-save ito sa cloud sa isang storage container gamit ang serverless code. Ngayon, matutuklasan mo kung paano ilarawan ang mga puntong ito sa isang Azure map. Matututuhan mo kung paano gumawa ng mapa sa isang web page, ang tungkol sa format ng data na GeoJSON, at kung paano ito gamitin para iguhit sa mapa ang lahat ng nakuhang GPS point.

Sa araling ito, tatalakayin natin ang:

* [Ano ang data visualization](#what-is-data-visualization)
* [Mga serbisyo ng mapa](#map-services)
* [Gumawa ng Azure Maps resource](#create-an-azure-maps-resource)
* [Magpakita ng mapa sa isang web page](#show-a-map-on-a-web-page)
* [Ang format na GeoJSON](#the-geojson-format)
* [Iguhit ang GPS data sa mapa gamit ang GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Kaunting HTML at JavaScript ang gagamitin sa araling ito. Kung gusto mong matuto pa tungkol sa web development gamit ang HTML at JavaScript, tingnan ang [Web development para sa mga nagsisimula](https://github.com/microsoft/Web-Dev-For-Beginners).

## Ano ang data visualization

Gaya ng ipinahihiwatig ng pangalan, ang data visualization ay tungkol sa paglalarawan ng data sa mga paraang mas madaling maunawaan ng mga tao. Karaniwan itong iniuugnay sa mga chart at graph, pero maaari itong maging anumang biswal na representasyon ng data na tumutulong sa mga tao na mas maunawaan ito at makapagpasya.

Bilang simpleng halimbawa, sa proyektong pangbukid, nakakuha ka ng mga sukat ng halumigmig ng lupa. Maaaring ganito ang hitsura ng talahanayan ng datos ng halumigmig ng lupa na nakolekta bawat oras noong ika-1 ng Hunyo 2021:

| Petsa             | Sukat |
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

Maaaring mahirap maunawaan ng tao ang datos na ito. Pader lang ito ng mga numerong walang kahulugan. Bilang unang hakbang sa paglarawan sa datos na ito, maaari itong iguhit sa isang line chart:

![Line chart ng datos sa itaas](../../../../../translated_images/tl/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Mapapahusay pa ito sa pamamagitan ng pagdaragdag ng linya para ipahiwatig kung kailan binuksan ang awtomatikong sistema ng patubig, sa sukat ng halumigmig ng lupa na 450:

![Line chart ng halumigmig ng lupa na may linyang nasa 450](../../../../../translated_images/tl/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Mabilis na ipinapakita ng chart na ito hindi lang kung ano ang antas ng halumigmig ng lupa, kundi pati ang mga puntong binuksan ang sistema ng patubig.

Hindi lang mga chart ang kasangkapan sa paglarawan ng data. Maaaring gumamit ang mga IoT device na sumusubaybay sa lagay ng panahon ng mga web app o mobile app na naglalarawan sa kondisyon ng panahon gamit ang mga simbolo, gaya ng ulap para sa maulap na araw, ulap na may ulan para sa maulang araw, at iba pa. Napakaraming paraan para ilarawan ang data—may mga seryoso at mayroon ding nakakatuwa.

✅ Mag-isip ng mga paraang nakita mong ginamit sa paglalarawan ng data. Aling mga pamamaraan ang pinakamalinaw at nakatulong sa iyong mabilis na makapagpasya?

Nagbibigay-daan ang pinakamahuhusay na biswalisasyon sa mga tao na mabilis na makapagpasya. Halimbawa, mahirap unawain ang pader ng mga panukat na nagpapakita ng iba’t ibang sukat mula sa makinaryang pang-industriya, pero kapag may kumikislap na pulang ilaw kapag may problema, nakapagpapasya agad ang tao. Kung minsan, ang pinakamainam na biswalisasyon ay kumikislap na ilaw!

Kapag GPS data ang ginagamit, maaaring pinakamalinaw na paraan ng paglalarawan ang iguhit ang datos sa isang mapa. Halimbawa, makatutulong sa mga manggagawa sa isang planta ng pagproseso ang mapang nagpapakita ng mga trak ng paghahatid, para malaman nila kung kailan darating ang mga trak. Kung hindi lang larawan ng mga trak sa kasalukuyang lokasyon ng mga ito ang ipinapakita ng mapa, kundi pati ang ideya kung ano ang laman ng mga trak, makakapaghanda nang naaayon ang mga manggagawa sa planta—kung makakita sila ng kalapit na trak na may repridyereytor, malalaman nilang dapat silang maghanda ng espasyo sa repridyereytor.

## Mga serbisyo ng mapa

Kawili-wiling gawain ang paggamit ng mga mapa, at maraming mapagpipilian, gaya ng Bing Maps, Leaflet, Open Street Maps, at Google Maps. Sa araling ito, matututuhan mo ang tungkol sa [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) at kung paano nito maipapakita ang iyong GPS data.

![Logo ng Azure Maps](../../../../../translated_images/tl/azure-maps-logo.35d01dcfbd81fe61.webp)

Ang Azure Maps ay “koleksiyon ng mga serbisyong pangheograpiya at SDK na gumagamit ng napapanahong datos ng mapa para magbigay ng kontekstong heograpiko sa mga web at mobile application.” Binibigyan ang mga developer ng mga kasangkapan para gumawa ng magaganda at interaktibong mapa na kayang magbigay ng mga inirerekomendang ruta batay sa trapiko, impormasyon tungkol sa mga insidente sa trapiko, panloob na nabigasyon, mga kakayahan sa paghahanap, impormasyon tungkol sa taas ng lugar, mga serbisyo ng panahon, at marami pa.

✅ Subukan ang ilan sa mga [halimbawang code para sa mapa](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Maipapakita mo ang mga mapa bilang blangkong canvas, mga tile, satellite image, satellite image na may nakapatong na mga kalsada, iba’t ibang uri ng grayscale map, mga mapang may shaded relief para ipakita ang taas ng lugar, mga mapang tanawin sa gabi, at mga mapang may mataas na contrast. Makakakuha ka ng mga real-time na update sa iyong mga mapa sa pamamagitan ng pagsasama ng mga ito sa [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Makokontrol mo ang kilos at hitsura ng iyong mga mapa sa pamamagitan ng pagpapagana ng iba’t ibang kontrol para makatugon ang mapa sa mga galaw gaya ng pag-pinch, pag-drag, at pag-click. Para makontrol ang hitsura ng iyong mapa, maaari kang magdagdag ng mga layer na may mga bubble, linya, polygon, heat map, at iba pa. Nakadepende sa SDK na pipiliin mo ang istilo ng mapang gagamitin mo.

Maa-access mo ang mga Azure Maps API sa pamamagitan ng paggamit sa [REST API nito](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), sa [Web SDK nito](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), o, kung gumagawa ka ng mobile app, sa [Android SDK nito](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Sa araling ito, gagamitin mo ang web SDK para gumuhit ng mapa at ipakita rito ang dinaraanan ng GPS location ng iyong sensor.

## Gumawa ng Azure Maps resource

Ang unang hakbang mo ay gumawa ng Azure Maps account.

### Gawain - gumawa ng Azure Maps resource

1. Patakbuhin ang sumusunod na command mula sa iyong Terminal o Command Prompt para gumawa ng Azure Maps resource sa iyong `gps-sensor` resource group:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Gagawa ito ng Azure Maps resource na pinangalanang `gps-sensor`. Ang tier na gagamitin ay `S1`, isang bayad na tier na may iba’t ibang feature, ngunit may mapagbigay na dami ng libreng tawag.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Kakailanganin mo ng API key para sa Maps resource. Gamitin ang sumusunod na command para makuha ang key na ito:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Kopyahin ang `PrimaryKey` value.

## Magpakita ng mapa sa isang web page

Ngayon, maaari ka nang sumunod na magpakita ng mapa sa isang web page. Isa lang ang gagamitin nating `html` file para sa maliit mong web app; tandaan na sa production o kapaligirang pang-team, malamang na mas maraming bahagi ang web app mo!

### Gawain - magpakita ng mapa sa isang web page

1. Gumawa ng file na pinangalanang index.html sa isang folder sa lokal mong computer. Magdagdag ng HTML markup para maglaman ng mapa:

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

    Maglo-load ang mapa sa `myMap` `div`. Nagbibigay-daan ang ilang estilo para sakupin nito ang lapad at taas ng pahina.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Sa ilalim ng pambungad na `<head>` tag, magdagdag ng panlabas na style sheet para kontrolin ang pagpapakita ng mapa, at ng panlabas na script mula sa Web SDK para pamahalaan ang kilos nito:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Naglalaman ang style sheet na ito ng mga setting para sa hitsura ng mapa, at naglalaman naman ang script file ng code para i-load ito. Katulad ito ng pagsasama ng mga header file ng C++ o pag-import ng mga module ng Python.

1. Sa ilalim ng script na iyon, magdagdag ng script block para ilunsad ang mapa.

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

    Palitan ang `<subscription_key>` ng API key ng iyong Azure Maps account.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/tl/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Mas mainam na paraan ng pagtatrabaho sa mga web app nang lokal ang pag-install ng [http-server](https://www.npmjs.com/package/http-server). Kakailanganin mo ang [node.js](https://nodejs.org/) at [npm](https://www.npmjs.com/) na naka-install bago gamitin ang tool na ito. Kapag na-install na ang mga tool na iyon, pumunta sa lokasyon ng iyong `index.html` file at i-type ang `http-server`. Magbubukas ang web app sa isang lokal na web server [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Ang format na GeoJSON

Ngayong nakahanda na ang web app mo at ipinapakita na nito ang mapa, kailangan mong kunin ang GPS data mula sa storage account mo at ipakita ito bilang isang layer ng mga marker sa ibabaw ng mapa. Bago natin gawin iyon, tingnan muna natin ang format na [GeoJSON](https://wikipedia.org/wiki/GeoJSON) na kailangan ng Azure Maps.

[Ang GeoJSON](https://geojson.org/) ay isang bukas na pamantayang JSON specification na may espesyal na format para pangasiwaan ang datos na partikular sa heograpiya. Matututuhan mo ang tungkol dito sa pamamagitan ng pagsubok ng sample data gamit ang [geojson.io](https://geojson.io), na kapaki-pakinabang ding tool para mag-debug ng mga GeoJSON file.

Ganito ang hitsura ng sample na GeoJSON data:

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

Partikular na kapansin-pansin ang pagkakasalansan ng datos bilang isang `Feature` sa loob ng isang `FeatureCollection`. Makikita sa loob ng object na iyon ang `geometry` na may `coordinates` na nagpapahiwatig ng latitude at longitude.

✅ Kapag binubuo mo ang iyong geoJSON, bigyang-pansin ang pagkakasunod-sunod ng `latitude` at `longitude` sa object, kung hindi ay hindi lilitaw sa tamang lugar ang iyong mga punto! Inaasahan ng GeoJSON ang pagkakasunod-sunod ng datos na `lon,lat` para sa mga punto, hindi `lat,lon`.

`Geometry` maaaring magkaroon ng iba’t ibang uri, gaya ng iisang punto o polygon. Sa halimbawang ito, isa itong punto na may dalawang tinukoy na coordinate: ang longitude at latitude.

✅ Sinusuportahan ng Azure Maps ang karaniwang GeoJSON pati ang ilang [pinahusay na feature](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) kabilang ang kakayahang gumuhit ng mga bilog at iba pang hugis.

## Iguhit ang GPS data sa mapa gamit ang GeoJSON

Handa ka nang kumuha ng datos mula sa storage na ginawa mo sa nakaraang aralin. Bilang paalala, nakaimbak ito bilang ilang file sa blob storage kaya kakailanganin mong kunin ang mga file at i-parse ang mga ito para magamit ng Azure Maps ang datos.

### Gawain - i-configure ang storage para ma-access mula sa isang web page

Kung tatawag ka sa storage mo para kunin ang data, maaaring magulat ka kapag nakakita ka ng mga error sa console ng browser mo. Dahil kailangan mong magtakda ng mga pahintulot para sa [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) sa storage na ito upang mabasa ng mga panlabas na web app ang data nito.

> 🎓 Ang CORS ay nangangahulugang "Cross-Origin Resource Sharing" at karaniwang kailangang tahasang itakda sa Azure para sa mga kadahilanang pangseguridad. Pinipigilan nito ang mga site na hindi mo inaasahan na ma-access ang iyong data.

1. Patakbuhin ang sumusunod na command para paganahin ang CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Palitan ang `<storage_name>` ng pangalan ng iyong storage account. Palitan ang `<key1>` ng account key para sa iyong storage account.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Gawain - i-load ang GPS data mula sa storage

1. Palitan ang buong nilalaman ng `init` function ng sumusunod na code:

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

    Palitan ang `<storage_name>` ng pangalan ng iyong storage account. Palitan ang `<subscription_key>` ng API key para sa iyong Azure Maps account.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Idagdag ang `loadJSON` function sa script block mo, sa ibaba ng `init` function:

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

    Tinatawag ang function na ito ng fetch routine upang suriin ang JSON data at i-convert ito para mabasa bilang mga coordinate ng longitude at latitude sa geoJSON.
    Kapag na-parse na, itatakda ang data bilang bahagi ng isang geoJSON `Feature`. I-i-initialize ang mapa at lilitaw ang maliliit na bilog sa paligid ng rutang iginuguhit ng iyong data:

1. I-load ang HTML page sa iyong browser. Ilo-load nito ang mapa, pagkatapos ay kukunin ang lahat ng GPS data mula sa storage at iguguhit ito sa mapa.

    ![Mapa ng Saint Edward State Park malapit sa Seattle, na may mga bilog na nagpapakita ng rutang paikot sa gilid ng parke](../../../../../translated_images/tl/map-path.896832e72dc696ff.webp)

> 💁 Makikita mo ang code na ito sa [code](../../../../../3-transport/lessons/3-visualize-location-data/code) folder.

---

## 🚀 Hamon

Maganda na naipapakita ang static na data sa mapa bilang mga marker. Mapapahusay mo ba ang web app na ito para magdagdag ng animation at ipakita ang galaw ng mga marker sa paglipas ng panahon, gamit ang mga JSON file na may timestamp? Narito ang [ilang halimbawa](https://azuremapscodesamples.azurewebsites.net/) ng paggamit ng animation sa mga mapa.

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Pagbabalik-aral at Pag-aaral sa Sarili

Partikular na kapaki-pakinabang ang Azure Maps sa paggawa gamit ang mga IoT device.

* Magsaliksik tungkol sa ilan sa mga gamit nito sa [dokumentasyon ng Azure Maps sa Microsoft docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Palalimin ang kaalaman mo sa paggawa ng mapa at mga waypoint gamit ang [module ng pag-aaral sa sarili na gumawa ng iyong unang app para maghanap ng ruta gamit ang Azure Maps sa Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Takdang-Aralin

[I-deploy ang iyong app](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->