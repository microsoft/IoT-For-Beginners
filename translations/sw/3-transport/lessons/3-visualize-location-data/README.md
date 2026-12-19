# Taswira ya data ya eneo

![Muhtasari wa somo hili kwa mchoro](../../../../../translated_images/sw/lesson-13.a259db1485021be7.webp)

> Mchoro wa muhtasari umetengenezwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Video hii inatoa muhtasari wa Azure Maps pamoja na IoT, huduma itakayozungumziwa katika somo hili.

[![Azure Maps - Jukwaa la Mahali la Biashara la Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Bofya picha iliyo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Utangulizi

Katika somo lililopita ulijifunza jinsi ya kupata data ya GPS kutoka kwenye vihisi vyako na kuihifadhi kwenye wingu katika kontena la hifadhi kwa kutumia msimbo usiohitaji seva. Sasa utajifunza jinsi ya kuonyesha pointi hizo kwenye ramani ya Azure. Utajifunza jinsi ya kuunda ramani kwenye ukurasa wa wavuti, kuhusu umbizo la data la GeoJSON na jinsi ya kulitumia kupanga pointi zote za GPS zilizonaswa kwenye ramani yako.

Katika somo hili tutashughulikia:

* [Taswira ya data ni nini](#what-is-data-visualization)
* [Huduma za ramani](#map-services)
* [Unda rasilimali ya Azure Maps](#create-an-azure-maps-resource)
* [Onyesha ramani kwenye ukurasa wa wavuti](#show-a-map-on-a-web-page)
* [Umbizo la GeoJSON](#the-geojson-format)
* [Panga data ya GPS kwenye ramani kwa kutumia GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Somo hili litahusisha kiasi kidogo cha HTML na JavaScript. Ikiwa ungependa kujifunza zaidi kuhusu uundaji wa wavuti kwa kutumia HTML na JavaScript, angalia [Uundaji wa wavuti kwa wanaoanza](https://github.com/microsoft/Web-Dev-For-Beginners).

## Taswira ya data ni nini

Taswira ya data, kama jina linavyodokeza, ni kuonyesha data kwa njia zinazorahisisha wanadamu kuielewa. Kwa kawaida huhusishwa na chati na grafu, lakini ni njia yoyote ya kuwakilisha data kwa picha ili kuwasaidia wanadamu kuielewa vyema na kufanya maamuzi.

Kwa mfano rahisi, katika mradi wa shamba ulirekodi vipimo vya unyevunyevu wa udongo. Jedwali la data ya unyevunyevu wa udongo iliyorekodiwa kila saa tarehe 1 Juni 2021 linaweza kuwa kama lifuatalo:

| Tarehe             | Kipimo |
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

Kama binadamu, inaweza kuwa vigumu kuelewa data hiyo. Ni safu ya nambari zisizo na maana yoyote. Hatua ya kwanza ya kuonyesha data hii inaweza kuwa kuipanga kwenye chati ya mstari:

![Chati ya mstari ya data iliyo hapo juu](../../../../../translated_images/sw/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Hili linaweza kuboreshwa zaidi kwa kuongeza mstari unaoonyesha wakati mfumo wa umwagiliaji wa kiotomatiki ulipowashwa, wakati kipimo cha unyevunyevu wa udongo kilikuwa 450:

![Chati ya mstari ya unyevunyevu wa udongo yenye mstari kwenye 450](../../../../../translated_images/sw/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Chati hii inaonyesha haraka viwango vya unyevunyevu wa udongo vilivyokuwepo na sehemu ambazo mfumo wa umwagiliaji uliwashwa.

Chati si kifaa pekee cha kuonyesha data. Vifaa vya IoT vinavyofuatilia hali ya hewa vinaweza kuwa na programu za wavuti au simu zinazoonyesha hali ya hewa kwa kutumia alama, kama vile alama ya wingu kwa siku zenye mawingu, wingu la mvua kwa siku za mvua na kadhalika. Kuna njia nyingi sana za kuonyesha data; baadhi ni za dhati na nyingine ni za kufurahisha.

✅ Fikiria njia ambazo umewahi kuona data ikionyeshwa. Ni mbinu zipi zilikuwa wazi zaidi na zilikusaidia kufanya maamuzi kwa haraka zaidi?

Taswira bora zaidi huwasaidia wanadamu kufanya maamuzi haraka. Kwa mfano, safu ya vipimo inayoonyesha kila aina ya usomaji kutoka kwa mashine za viwandani ni ngumu kuchanganua, lakini taa nyekundu inayowaka kitu kinapoharibika humwezesha mtu kufanya uamuzi. Wakati mwingine taswira bora zaidi ni taa inayowaka!

Unapofanya kazi na data ya GPS, njia iliyo wazi zaidi ya kuionyesha inaweza kuwa kuiweka kwenye ramani. Kwa mfano, ramani inayoonyesha malori ya kusafirisha bidhaa inaweza kuwasaidia wafanyakazi kwenye kiwanda cha uchakataji kuona malori yatakapowasili. Ikiwa ramani hii haionyeshi tu picha za malori katika maeneo yalipo sasa, bali pia inatoa wazo la vilivyomo ndani ya lori, wafanyakazi kiwandani wanaweza kupanga ipasavyo—wakiona lori la friji liko karibu, watajua kuwa wanapaswa kuandaa nafasi kwenye friji.

## Huduma za ramani

Kufanya kazi na ramani ni zoezi la kuvutia, na kuna huduma nyingi za kuchagua kama Bing Maps, Leaflet, Open Street Maps na Google Maps. Katika somo hili, utajifunza kuhusu [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) na jinsi inavyoweza kuonyesha data yako ya GPS.

![Nembo ya Azure Maps](../../../../../translated_images/sw/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps ni “mkusanyiko wa huduma za kijiografia na SDK zinazotumia data mpya ya ramani kutoa muktadha wa kijiografia kwa programu za wavuti na simu.” Wasanidi programu hupewa zana za kuunda ramani nzuri na shirikishi zinazoweza kufanya mambo kama vile kutoa njia zinazopendekezwa za magari, kutoa taarifa kuhusu matukio ya barabarani, urambazaji wa ndani ya majengo, uwezo wa kutafuta, taarifa za mwinuko, huduma za hali ya hewa na mengineyo.

✅ Jaribu baadhi ya [mifano ya msimbo wa ramani](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Unaweza kuonyesha ramani kama sehemu tupu, vigae, picha za setilaiti, picha za setilaiti zenye barabara zilizowekwa juu yake, aina mbalimbali za ramani za rangi za kijivu, ramani zenye vivuli vinavyoonyesha mwinuko, ramani za mwonekano wa usiku na ramani zenye utofauti mkubwa wa rangi. Unaweza kupata masasisho ya wakati halisi kwenye ramani zako kwa kuziunganisha na [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Unaweza kudhibiti tabia na mwonekano wa ramani zako kwa kuwezesha vidhibiti mbalimbali vinavyoiruhusu ramani kuitikia matukio kama vile kubana, kuburuta na kubofya. Ili kudhibiti mwonekano wa ramani yako, unaweza kuongeza tabaka zinazojumuisha viputo, mistari, poligoni, ramani za joto na mengineyo. Mtindo wa ramani utakaochagua kutekeleza hutegemea SDK utakayochagua.

Unaweza kufikia API za Azure Maps kwa kutumia [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)yake, au ikiwa unatengeneza programu ya simu, [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Katika somo hili, utatumia Web SDK kuchora ramani na kuonyesha njia ya eneo la GPS la kihisi chako.

## Unda rasilimali ya Azure Maps

Hatua yako ya kwanza ni kuunda akaunti ya Azure Maps.

### Kazi - unda rasilimali ya Azure Maps

1. Tekeleza amri ifuatayo kutoka kwenye Kituo chako au Kidokezo cha Amri ili kuunda rasilimali ya Azure Maps katika `gps-sensor` kikundi chako cha rasilimali:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Hii itaunda rasilimali ya Azure Maps inayoitwa `gps-sensor`. Daraja linalotumika ni `S1`, ambalo ni daraja la kulipia linalojumuisha vipengele mbalimbali, lakini pia idadi kubwa ya miito ya huduma bila malipo.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Utahitaji ufunguo wa API kwa rasilimali ya ramani. Tumia amri ifuatayo kupata ufunguo huu:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Nakili thamani ya `PrimaryKey` .

## Onyesha ramani kwenye ukurasa wa wavuti

Sasa unaweza kuchukua hatua inayofuata, ambayo ni kuonyesha ramani yako kwenye ukurasa wa wavuti. Tutatumia `html` faili moja tu kwa programu yako ndogo ya wavuti; kumbuka kuwa katika mazingira ya uzalishaji au ya timu, programu yako ya wavuti huenda ikawa na sehemu nyingi zaidi!

### Kazi - onyesha ramani kwenye ukurasa wa wavuti

1. Unda faili inayoitwa index.html kwenye folda fulani kwenye kompyuta yako ya ndani. Ongeza alama za HTML za kuweka ramani:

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

    Ramani itapakiwa ndani ya `myMap` `div`. Mitindo michache huiruhusu kujaza upana na urefu wa ukurasa.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Chini ya `<head>` tagu ya kufungua, ongeza laha ya mtindo ya nje ili kudhibiti mwonekano wa ramani, na hati ya nje kutoka kwa Web SDK ili kudhibiti tabia yake:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Laha hii ya mtindo ina mipangilio ya mwonekano wa ramani, na faili ya hati ina msimbo wa kupakia ramani. Kuongeza msimbo huu ni sawa na kujumuisha faili za kichwa za C++ au kuingiza moduli za Python.

1. Chini ya hati hiyo, ongeza kizuizi cha hati ili kuwasha ramani.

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

    Badilisha `<subscription_key>` kwa ufunguo wa API wa akaunti yako ya Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/sw/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Njia bora zaidi ya kufanya kazi na programu za wavuti kwenye kompyuta yako ni kusakinisha [http-server](https://www.npmjs.com/package/http-server). Utahitaji [node.js](https://nodejs.org/) na [npm](https://www.npmjs.com/) visakinishe kabla ya kutumia zana hii. Baada ya kusakinisha zana hizo, unaweza kwenda kwenye eneo la `index.html` faili yako na kuandika `http-server`. Programu ya wavuti itafunguka kwenye seva ya wavuti ya ndani [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Umbizo la GeoJSON

Sasa kwa kuwa programu yako ya wavuti iko tayari na ramani inaonyeshwa, unahitaji kutoa data ya GPS kutoka kwenye akaunti yako ya hifadhi na kuionyesha kama tabaka la alama juu ya ramani. Kabla ya kufanya hivyo, hebu tuangalie umbizo la [GeoJSON](https://wikipedia.org/wiki/GeoJSON) linalohitajika na Azure Maps.

[GeoJSON](https://geojson.org/) ni vipimo vya JSON vilivyo wazi vyenye umbizo maalum lililoundwa kushughulikia data mahususi ya kijiografia. Unaweza kujifunza kuzihusu kwa kujaribu data za mfano kwa kutumia [geojson.io](https://geojson.io), ambacho pia ni zana muhimu ya kutatua hitilafu kwenye faili za GeoJSON.

Data ya mfano ya GeoJSON inaonekana hivi:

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

Jambo la kuvutia hasa ni jinsi data ilivyopangiliwa ndani ya `Feature` ndani ya `FeatureCollection`. Ndani ya kitu hicho unaweza kupata `geometry` pamoja na `coordinates` inayoonyesha latitudo na longitudo.

✅ Unapotengeneza GeoJSON yako, zingatia mpangilio wa `latitude` na `longitude` katika kitu hicho, la sivyo pointi zako hazitaonekana mahali panapofaa! GeoJSON inatarajia data ya pointi kwa mpangilio wa `lon,lat` , si `lat,lon`.

`Geometry` inaweza kuwa na aina tofauti, kama vile pointi moja au poligoni. Katika mfano huu, ni pointi yenye koordinati mbili zilizobainishwa: longitudo na latitudo.

✅ Azure Maps inasaidia GeoJSON ya kawaida pamoja na baadhi ya [vipengele vilivyoboreshwa](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) ikiwemo uwezo wa kuchora duara na maumbo mengine ya kijiometri.

## Panga data ya GPS kwenye ramani kwa kutumia GeoJSON

Sasa uko tayari kutumia data kutoka kwenye hifadhi uliyojenga katika somo lililopita. Kwa kukukumbusha, data hiyo imehifadhiwa kama faili kadhaa kwenye hifadhi ya blob, kwa hiyo utahitaji kupata faili hizo na kuzichanganua ili Azure Maps iweze kutumia data hiyo.

### Kazi - sanidi hifadhi ili iweze kufikiwa kutoka kwenye ukurasa wa wavuti

Ukiita hifadhi yako ili kupata data, unaweza kushangaa kuona hitilafu zikitokea kwenye dashibodi ya kivinjari chako. Hiyo ni kwa sababu unahitaji kuweka ruhusa za [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) kwenye hifadhi hii ili kuruhusu programu za wavuti za nje kusoma data yake.

> 🎓 CORS ni kifupi cha “Cross-Origin Resource Sharing” (ushiriki wa rasilimali kati ya asili tofauti), na kwa kawaida inahitaji kusanidiwa waziwazi katika Azure kwa sababu za usalama. Huzuia tovuti ambazo huzitarajii kufikia data yako.

1. Tekeleza amri ifuatayo ili kuwezesha CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Badilisha `<storage_name>` kwa jina la akaunti yako ya hifadhi. Badilisha `<key1>` kwa ufunguo wa akaunti yako ya hifadhi.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Jukumu - pakia data ya GPS kutoka kwenye hifadhi

1. Badilisha maudhui yote ya `init` kazi kwa kutumia msimbo ufuatao:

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

    Badilisha `<storage_name>` kwa jina la akaunti yako ya hifadhi. Badilisha `<subscription_key>` kwa ufunguo wa API wa akaunti yako ya Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Ongeza kazi ya `loadJSON` kwenye kizuizi chako cha hati, chini ya kazi ya `init` :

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

    Kazi hii huitwa na utaratibu wa fetch ili kuchanganua data ya JSON na kuibadilisha iweze kusomwa kama viwianishi vya longitudo na latitudo katika geoJSON.
    Baada ya kuchanganuliwa, data huwekwa kama sehemu ya geoJSON `Feature`. Ramani itaanzishwa na viputo vidogo vitaonekana kando ya njia inayochorwa na data yako:

1. Fungua ukurasa wa HTML kwenye kivinjari chako. Utapakia ramani, kisha upakie data yote ya GPS kutoka kwenye hifadhi na kuichora kwenye ramani.

    ![Ramani ya Hifadhi ya Jimbo la Saint Edward karibu na Seattle, yenye miduara inayoonyesha njia kuzunguka ukingo wa hifadhi](../../../../../translated_images/sw/map-path.896832e72dc696ff.webp)

> 💁 Unaweza kupata msimbo huu kwenye folda ya [msimbo](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Changamoto

Ni vizuri kuweza kuonyesha data tuli kwenye ramani kama alama. Je, unaweza kuboresha programu hii ya wavuti ili kuongeza uhuishaji na kuonyesha njia ya alama kadiri muda unavyopita, kwa kutumia faili za json zilizo na mihuri ya muda? Hii hapa ni [baadhi ya mifano](https://azuremapscodesamples.azurewebsites.net/) ya kutumia uhuishaji kwenye ramani.

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Mapitio na Kujisomea

Azure Maps ni muhimu hasa kwa kufanya kazi na vifaa vya IoT.

* Chunguza baadhi ya matumizi katika [hati za Azure Maps kwenye Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Panua maarifa yako kuhusu uundaji wa ramani na vituo vya njia kwa kutumia [moduli ya kujisomea ya kuunda programu yako ya kwanza ya kutafuta njia kwa kutumia Azure Maps kwenye Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Kazi ya nyumbani

[Sambaza programu yako](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->