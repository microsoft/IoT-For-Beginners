# Uzio wa kijiografia

![Muhtasari wa somo hili kwa michoro ya sketchnote](../../../../../translated_images/sw/lesson-14.63980c5150ae3c15.webp)

> Michoro ya sketchnote imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili uione katika ukubwa mkubwa.

Video hii inatoa muhtasari wa uzio wa kijiografia na jinsi ya kuutumia katika Azure Maps. Mada hizi zitashughulikiwa katika somo hili:

[![Matumizi ya uzio wa kijiografia katika Azure Maps kutoka kwenye kipindi cha Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Bofya picha iliyo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Utangulizi

Katika masomo 3 yaliyopita, umetumia IoT kufuatilia malori yanayobeba mazao yako kutoka shambani hadi kwenye kituo cha usindikaji. Umenasa data ya GPS, ukaituma kwenye wingu ili ihifadhiwe, kisha ukaionyesha kwenye ramani. Hatua inayofuata ya kuongeza ufanisi wa mnyororo wako wa ugavi ni kupata arifa lori linapokaribia kufika kwenye kituo cha usindikaji, ili wafanyakazi wanaohitajika kupakua wawe tayari kutumia magari ya kunyanyua mizigo na vifaa vingine mara tu gari linapowasili. Kwa njia hii, wanaweza kupakua haraka, na hutalipia lori na dereva kusubiri.

Katika somo hili utajifunza kuhusu uzio wa kijiografia — maeneo yaliyobainishwa kwenye uso wa dunia, kama vile eneo lililo ndani ya umbali wa dakika 2 kwa gari kutoka kwenye kituo cha usindikaji — na jinsi ya kupima ikiwa viwianishi vya GPS viko ndani au nje ya uzio wa kijiografia, ili uweze kuona ikiwa kihisi chako cha GPS kimefika au kimetoka katika eneo fulani.

Katika somo hili tutashughulikia:

* [Uzio wa kijiografia ni nini](#what-are-geofences)
* [Kufafanua uzio wa kijiografia](#defining-a-geofence)
* [Kupima pointi dhidi ya uzio wa kijiografia](#testing-points-against-a-geofence)
* [Kutumia uzio wa kijiografia kutoka kwenye msimbo usiohitaji seva](#use-geofences-from-serverless-code)

> 🗑 Hili ndilo somo la mwisho katika mradi huu, kwa hivyo baada ya kukamilisha somo hili na kazi ya mazoezi, usisahau kufuta huduma zako za wingu. Utahitaji huduma hizo ili kukamilisha kazi ya mazoezi, kwa hivyo hakikisha umeikamilisha kwanza.
>
> Rejelea [mwongozo wa kusafisha mradi wako](../../../clean-up.md) ikiwa unahitaji maelekezo ya jinsi ya kufanya hivyo.

## Uzio wa kijiografia ni nini

Uzio wa kijiografia ni mpaka pepe unaozunguka eneo halisi la kijiografia. Uzio wa kijiografia unaweza kuwa duara linalofafanuliwa kwa pointi na eneo la kipenyo (kwa mfano, duara lenye upana wa mita 100 kuzunguka jengo), au poligoni inayofunika eneo kama vile eneo la shule, mipaka ya jiji, au kampasi ya chuo kikuu au ofisi.

![Baadhi ya mifano ya uzio wa kijiografia inayoonyesha uzio wa duara kuzunguka duka la kampuni ya Microsoft, na uzio wa poligoni kuzunguka kampasi ya magharibi ya Microsoft](../../../../../translated_images/sw/geofence-examples.172fbc534665769f.webp)

> 💁 Huenda tayari umetumia uzio wa kijiografia bila kujua. Ikiwa umeweka kikumbusho kinachotegemea eneo kwa kutumia programu ya vikumbusho ya iOS au Google Keep, basi umetumia uzio wa kijiografia. Programu hizi huweka uzio wa kijiografia kulingana na eneo lililotolewa na kukuarifu simu yako inapoingia kwenye uzio huo.

Kuna sababu nyingi za kutaka kujua ikiwa gari liko ndani au nje ya uzio wa kijiografia:

* Maandalizi ya kupakua — kupata arifa kwamba gari limewasili kwenye eneo huruhusu wafanyakazi kujiandaa kulipakua, hivyo kupunguza muda wa kusubiri wa gari. Hili linaweza kumwezesha dereva kufanya usafirishaji zaidi kwa siku kwa kusubiri kwa muda mfupi.
* Uzingatiaji wa kodi — baadhi ya nchi, kama vile New Zealand, hutoza kodi ya barabara kwa magari ya dizeli kulingana na uzito wa gari yanapotumia barabara za umma pekee. Kutumia uzio wa kijiografia hukuwezesha kufuatilia umbali uliosafiriwa kwenye barabara za umma badala ya barabara za binafsi katika maeneo kama mashamba au maeneo ya ukataji miti.
* Kufuatilia wizi — ikiwa gari linapaswa kubaki katika eneo fulani tu, kama vile shambani, na likatoka kwenye uzio wa kijiografia, huenda limeibwa.
* Uzingatiaji wa maeneo — baadhi ya sehemu za eneo la kazi, shamba au kiwanda huenda zisiwe ruhusa kwa magari fulani, kama vile kuzuia magari yanayobeba mbolea za viwandani na dawa za kuulia wadudu kufika kwenye mashamba yanayozalisha mazao ya kilimo hai. Gari likiingia kwenye uzio wa kijiografia, basi halizingatii masharti na dereva anaweza kuarifiwa.

✅ Je, unaweza kufikiria matumizi mengine ya uzio wa kijiografia?

Azure Maps, huduma uliyotumia katika somo lililopita kuonyesha data ya GPS, hukuruhusu kufafanua uzio wa kijiografia, kisha kupima ikiwa pointi iko ndani au nje ya uzio huo.

## Kufafanua uzio wa kijiografia

Uzio wa kijiografia hufafanuliwa kwa kutumia GeoJSON, sawa na pointi zilizoongezwa kwenye ramani katika somo lililopita. Katika hali hii, badala ya kuwa `FeatureCollection` ya `Point` thamani, ni `FeatureCollection` iliyo na `Polygon`.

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

Kila pointi kwenye poligoni hufafanuliwa kama jozi ya longitudo na latitudo katika safu, na pointi hizi zimo katika safu ambayo imewekwa kama `coordinates`Katika `Point` ya somo lililopita, `coordinates` ilikuwa safu yenye thamani 2, latitudo na longitudo, kwa `Polygon` ni safu za safu zenye thamani 2, longitudo na latitudo.

> 💁 Kumbuka, GeoJSON hutumia `longitude, latitude` kwa pointi, si `latitude, longitude`

Safu ya viwianishi vya poligoni huwa na kipengee 1 zaidi ya idadi ya pointi kwenye poligoni; kipengee cha mwisho huwa sawa na cha kwanza na hivyo kufunga poligoni. Kwa mfano, mstatili ungekuwa na pointi 5.

![Mstatili wenye viwianishi](../../../../../translated_images/sw/polygon-points.302193da381cb415.webp)

Katika picha iliyo hapo juu, kuna mstatili. Viwianishi vya poligoni huanzia juu kushoto kwenye 47,-122, kisha huenda kulia hadi 47,-121, halafu chini hadi 46,-121, kisha kushoto hadi 46,-122, na hatimaye hurudi juu kwenye sehemu ya kuanzia ya 47,-122. Hii huipa poligoni pointi 5 — juu kushoto, juu kulia, chini kulia, chini kushoto, kisha juu kushoto ili kuifunga.

✅ Jaribu kuunda poligoni ya GeoJSON kuzunguka nyumba yako au shule yako. Tumia zana kama vile [GeoJSON.io](https://geojson.io/).

### Kazi — kufafanua uzio wa kijiografia

Ili kutumia uzio wa kijiografia katika Azure Maps, kwanza unahitaji kuupakia kwenye akaunti yako ya Azure Maps. Baada ya kuupakia, utapata kitambulisho cha kipekee unachoweza kutumia kupima pointi dhidi ya uzio huo. Ili kupakia uzio wa kijiografia kwenye Azure Maps, unahitaji kutumia API ya wavuti ya ramani. Unaweza kupiga API ya wavuti ya Azure Maps kwa kutumia zana inayoitwa [curl](https://curl.se).

> 🎓 Curl ni zana ya mstari wa amri ya kutuma maombi kwenye ncha za wavuti

1. Ikiwa unatumia Linux, macOS, au toleo la hivi majuzi la Windows 10, huenda tayari una curl iliyosakinishwa. Tekeleza amri ifuatayo kwenye terminal au mstari wa amri ili kuangalia:

    ```sh
    curl --version
    ```

    Usipoona maelezo ya toleo la curl, utahitaji kuisakinisha kutoka kwenye [ukurasa wa upakuaji wa curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Unda faili ya GeoJSON iliyo na poligoni. Utapima poligoni hii kwa kutumia kihisi chako cha GPS, kwa hivyo unda poligoni kuzunguka eneo ulipo sasa. Unaweza kuiunda mwenyewe kwa kuhariri mfano wa GeoJSON uliotolewa hapo juu, au kutumia zana kama vile [GeoJSON.io](https://geojson.io/).

    GeoJSON itahitaji kuwa na `FeatureCollection`, iliyo na `Feature` yenye `geometry` ya aina ya `Polygon`.

    Pia **LAZIMA** uongeze kipengele cha `properties` katika kiwango sawa na kipengele cha `geometry` , na hiki lazima kiwe na `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Ukitumia [GeoJSON.io](https://geojson.io/), basi utahitaji kuongeza kipengee hiki wewe mwenyewe kwenye kipengele tupu cha `properties` , baada ya kupakua faili ya JSON au kwenye kihariri cha JSON ndani ya programu.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Hifadhi faili hii kwa jina la `geofence.json`, kisha nenda kwenye eneo ilikohifadhiwa kwenye terminal au koni yako.

1. Tekeleza amri ifuatayo ya curl ili kuunda GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Badilisha `<subscription_key>` kwenye URL na ufunguo wa API wa akaunti yako ya Azure Maps.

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

    > 🎓 Unapopiga ncha ya wavuti, unaweza kupitisha vigezo kwenye ombi kwa kuongeza `?` ikifuatiwa na jozi za ufunguo na thamani kama `key=value`, ukitenganisha jozi za ufunguo na thamani kwa kutumia `&`.

1. Azure Maps haichakatii ombi hili mara moja, kwa hivyo utahitaji kuangalia ikiwa ombi la upakiaji limekamilika kwa kutumia URL iliyotolewa kwenye kichwa cha `location` . Tuma ombi la GET kwenye eneo hili ili kuona hali. Utahitaji kuongeza ufunguo wako wa usajili mwishoni mwa `location` URL kwa kuongeza `&subscription-key=<subscription_key>` mwishoni, na kubadilisha `<subscription_key>` na ufunguo wa API wa akaunti yako ya Azure Maps. Tekeleza amri ifuatayo:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Badilisha `<location>` na thamani ya kichwa cha `location` , na `<subscription_key>` na ufunguo wa API wa akaunti yako ya Azure Maps.

1. Angalia thamani ya `status` kwenye jibu. Ikiwa si `Succeeded`, subiri dakika moja kisha ujaribu tena.

1. Hali ikirudi kuwa `Succeeded`, angalia `resourceLocation` kutoka kwenye jibu. Hii ina maelezo kuhusu kitambulisho cha kipekee (kinachojulikana kama UDID) cha kipengee cha GeoJSON. UDID ni thamani inayofuata baada ya `metadata/`, bila kujumuisha `api-version`. Kwa mfano, ikiwa `resourceLocation` ingekuwa:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Basi UDID ingekuwa `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Kupima pointi dhidi ya uzio wa kijiografia

Baada ya poligoni kupakiwa kwenye Azure Maps, unaweza kupima pointi ili kuona ikiwa iko ndani au nje ya uzio wa kijiografia. Unafanya hivi kwa kutuma ombi la API ya wavuti, ukipitisha UDID ya uzio huo, pamoja na latitudo na longitudo ya pointi unayotaka kupima.

Unapotuma ombi hili, unaweza pia kupitisha thamani inayoitwa `searchBuffer`. Hii huambia API ya Maps kiwango cha usahihi kinachopaswa kutumika inaporudisha matokeo. Sababu ni kwamba GPS si sahihi kabisa, na wakati mwingine maeneo yanaweza kukosewa kwa umbali wa mita kadhaa au zaidi. Thamani chaguomsingi ya bafa ya utafutaji ni mita 50, lakini unaweza kuweka thamani kati ya mita 0 na mita 500.

Matokeo yanaporejeshwa kutoka kwenye ombi la API, sehemu mojawapo ya matokeo ni `distance` iliyopimwa hadi kwenye sehemu iliyo karibu zaidi kwenye ukingo wa uzio wa kijiografia; thamani huwa chanya ikiwa pointi iko nje ya uzio na hasi ikiwa iko ndani ya uzio. Ikiwa umbali huu ni mdogo kuliko bafa ya utafutaji, umbali halisi hurejeshwa kwa mita; vinginevyo thamani huwa 999 au -999. 999 humaanisha kwamba pointi iko nje ya uzio kwa umbali unaozidi bafa ya utafutaji, na -999 humaanisha kwamba iko ndani ya uzio kwa umbali unaozidi bafa ya utafutaji.

![Uzio wa kijiografia wenye bafa ya utafutaji ya mita 50 kuuzunguka](../../../../../translated_images/sw/search-buffer-and-distance.e6a79af3898183c7.webp)

Katika picha iliyo hapo juu, uzio wa kijiografia una bafa ya utafutaji ya mita 50.

* Pointi iliyo katikati ya uzio wa kijiografia, mbali kabisa ndani ya bafa ya utafutaji, ina umbali wa **-999**
* Pointi iliyo nje kabisa ya bafa ya utafutaji ina umbali wa **999**
* Pointi iliyo ndani ya uzio wa kijiografia na ndani ya bafa ya utafutaji, mita 6 kutoka kwenye uzio, ina umbali wa **mita 6**
* Pointi iliyo nje ya uzio wa kijiografia na ndani ya bafa ya utafutaji, mita 39 kutoka kwenye uzio, ina umbali wa **mita 39**

Ni muhimu kujua umbali hadi ukingo wa uzio wa kijiografia na kuulinganisha na taarifa nyingine kama vile vipimo vingine vya GPS, kasi na data ya barabara unapofanya maamuzi kulingana na eneo la gari.

Kwa mfano, fikiria vipimo vya GPS vinavyoonyesha gari likiendesha kwenye barabara inayopita kando ya uzio wa kijiografia. Ikiwa thamani moja ya GPS si sahihi na inaonyesha gari liko ndani ya uzio huo, licha ya kutokuwa na njia ya magari kufika hapo, basi thamani hiyo inaweza kupuuzwa.

![Njia ya GPS inayoonyesha gari likipita kampasi ya Microsoft kwenye barabara ya 520, huku vipimo vya GPS vikiwa kando ya barabara isipokuwa kimoja kilicho kwenye kampasi, ndani ya geofence](../../../../../translated_images/sw/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Katika picha iliyo hapo juu, kuna geofence juu ya sehemu ya kampasi ya Microsoft. Mstari mwekundu unaonyesha lori likiendesha kwenye barabara ya 520, huku miduara ikionyesha vipimo vya GPS. Vipimo vingi ni sahihi na viko kando ya barabara ya 520, huku kimoja kisicho sahihi kikiwa ndani ya geofence. Haiwezekani kipimo hicho kuwa sahihi - hakuna barabara ambazo lori lingeweza kutumia kugeuka ghafla kutoka barabara ya 520 na kuingia kampasini, kisha kurudi kwenye barabara ya 520. Msimbo unaokagua geofence hii utahitaji kuzingatia vipimo vilivyotangulia kabla ya kuchukua hatua kulingana na matokeo ya jaribio la geofence.

✅ Ungehitaji kuangalia data gani ya ziada ili kujua kama kipimo cha GPS kinaweza kuchukuliwa kuwa sahihi?

### Kazi - jaribu pointi dhidi ya geofence

1. Anza kwa kuunda URL ya swali la web API. Muundo ni:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Badilisha `<subscription_key>` kwa ufunguo wa API wa akaunti yako ya Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Tumia curl kutuma ombi la GET kwa URL hii:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Ukipata msimbo wa jibu wa `BadRequest`, pamoja na hitilafu ya:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > basi GeoJSON yako haina sehemu ya `properties` yenye `geometryId`. Utahitaji kurekebisha GeoJSON yako, kisha urudie hatua zilizo hapo juu ili kuipakia tena na kupata UDID mpya.

1. Jibu litakuwa na orodha ya `geometries`, moja kwa kila poligoni iliyofafanuliwa kwenye GeoJSON iliyotumika kuunda geofence. Kila jiometri ina sehemu 3 zinazovutia, `distance`, `nearestLat` na `nearestLon`.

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

    * `nearestLat` na `nearestLon` ni latitudo na longitudo za pointi iliyo kwenye ukingo wa geofence na iliyo karibu zaidi na eneo linalojaribiwa.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Rudia hili mara kadhaa kwa maeneo yaliyo ndani na nje ya geofence.

## Tumia geofence kutoka kwenye msimbo usiohitaji seva

Sasa unaweza kuongeza kichochezi kipya kwenye programu yako ya Functions ili kupima data ya tukio la GPS ya IoT Hub dhidi ya geofence.

### Vikundi vya watumiaji

Kama utakavyokumbuka kutoka kwenye masomo yaliyotangulia, IoT Hub hukuruhusu kucheza tena matukio yaliyopokelewa na kitovu lakini hayajachakatwa. Lakini nini hutokea ikiwa vichochezi vingi vitaunganishwa? Itajuaje ni kipi kimechakata matukio gani?

Jibu ni kwamba haiwezi! Badala yake, unaweza kufafanua miunganisho kadhaa tofauti ya kusoma matukio, na kila moja inaweza kudhibiti uchezaji tena wa ujumbe ambao haujasomwa. Hivi huitwa *vikundi vya watumiaji*. Unapounganisha kwenye endpoint, unaweza kubainisha ni kikundi kipi cha watumiaji unachotaka kuunganishwa nacho. Kila kipengele cha programu yako kitaunganishwa kwenye kikundi tofauti cha watumiaji

![IoT Hub moja yenye vikundi 3 vya watumiaji vinavyosambaza ujumbe uleule kwa programu 3 tofauti za Functions](../../../../../translated_images/sw/consumer-groups.a3262e26fc27ba20.webp)

Kinadharia, hadi programu 5 zinaweza kuunganishwa kwenye kila kikundi cha watumiaji, na zote zitapokea ujumbe unapowasili. Ni desturi bora kuwa na programu moja tu inayofikia kila kikundi cha watumiaji ili kuepuka kuchakata ujumbe mara mbili, na kuhakikisha kwamba ujumbe wote uliowekwa kwenye foleni unachakatwa ipasavyo unapoanzisha upya. Kwa mfano, kama ungeanzisha programu yako ya Functions kwenye kompyuta yako pamoja na kuiendesha kwenye wingu, zote zingechakata ujumbe na kusababisha blob kuhifadhiwa mara mbili kwenye akaunti ya hifadhi.

Ukikagua faili ya `function.json` ya kichochezi cha IoT Hub ulichounda katika somo lililotangulia, utaona kikundi cha watumiaji katika sehemu ya uunganishaji wa kichochezi cha event hub:

```json
"consumerGroup": "$Default"
```

Unapounda IoT Hub, unapata kikundi cha watumiaji cha `$Default` kilichoundwa kwa chaguomsingi. Ukitaka kuongeza kichochezi kingine, unaweza kufanya hivyo kwa kutumia kikundi kipya cha watumiaji.

> 💁 Katika somo hili, utatumia kitendakazi tofauti kupima geofence na kile kilichotumika kuhifadhi data ya GPS. Hii ni kuonyesha jinsi ya kutumia vikundi vya watumiaji na kutenganisha msimbo ili kurahisisha kuusoma na kuuelewa. Katika programu ya uzalishaji, kuna njia nyingi za kupanga usanifu wake - kuweka vyote kwenye kitendakazi kimoja, kutumia kichochezi kwenye akaunti ya hifadhi kuendesha kitendakazi cha kukagua geofence, au kutumia vitendakazi vingi. Hakuna 'njia sahihi' moja; inategemea programu yako nyingine na mahitaji yako.

### Kazi - unda kikundi kipya cha watumiaji

1. Tekeleza amri ifuatayo ili kuunda kikundi kipya cha watumiaji kinachoitwa `geofence` kwa IoT Hub yako:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

1. Ukitaka kuona vikundi vyote vya watumiaji vya IoT Hub, tekeleza amri ifuatayo:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako. Hii itaorodhesha vikundi vyote vya watumiaji.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Ulipoendesha kifuatiliaji cha matukio cha IoT Hub katika somo lililotangulia, kiliunganishwa kwenye kikundi cha watumiaji cha `$Default` Hii ndiyo sababu huwezi kuendesha kifuatiliaji cha matukio na kichochezi cha tukio kwa wakati mmoja. Ukitaka kuendesha vyote viwili, unaweza kutumia vikundi vingine vya watumiaji kwa programu zako zote za Functions, na uache `$Default` kwa ajili ya kifuatiliaji cha matukio.

### Kazi - unda kichochezi kipya cha IoT Hub

1. Ongeza kichochezi kipya cha tukio la IoT Hub kwenye programu yako ya `gps-trigger` Functions uliyounda katika somo lililotangulia. Kiite kitendakazi hiki `geofence-trigger`.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda kichochezi cha tukio la IoT Hub kutoka mradi wa 2, somo la 5 ikihitajika](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Sanidi mfuatano wa muunganisho wa IoT Hub katika faili ya `function.json` . `local.settings.json` hushirikiwa na vichochezi vyote katika Function App.

1. Sasisha thamani ya `consumerGroup` katika faili ya `function.json` ili irejelee kikundi kipya cha `geofence` watumiaji:

    ```json
    "consumerGroup": "geofence"
    ```

1. Utahitaji kutumia ufunguo wa usajili wa akaunti yako ya Azure Maps katika kichochezi hiki, kwa hiyo ongeza ingizo jipya kwenye faili ya `local.settings.json` linaloitwa `MAPS_KEY`.

1. Endesha Functions App ili kuhakikisha kuwa inaunganishwa na kuchakata ujumbe. Pia `iot-hub-trigger` ya somo lililotangulia itaendeshwa na kupakia blob kwenye hifadhi.

    > Ili kuepuka vipimo vya GPS kurudiwa kwenye hifadhi ya blob, unaweza kusimamisha Functions App unayoendesha kwenye wingu. Ili kufanya hivyo, tumia amri ifuatayo:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Badilisha `<functions_app_name>` kwa jina ulilotumia kwa Functions App yako.
    >
    > Unaweza kuiwasha tena baadaye kwa amri ifuatayo:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Badilisha `<functions_app_name>` kwa jina ulilotumia kwa Functions App yako.

### Kazi - jaribu geofence kutoka kwenye kichochezi

Mapema katika somo hili ulitumia curl kutuma swali kwa geofence ili kuona kama pointi ilikuwa ndani au nje. Unaweza kutuma ombi sawa la wavuti kutoka ndani ya kichochezi chako.

1. Ili kutuma swali kwa geofence, unahitaji UDID yake. Ongeza ingizo jipya kwenye faili ya `local.settings.json` linaloitwa `GEOFENCE_UDID` lenye thamani hii.

1. Fungua faili ya `__init__.py` kutoka kwenye kichochezi kipya cha `geofence-trigger` .

1. Ongeza import ifuatayo juu ya faili:

    ```python
    import json
    import os
    import requests
    ```

    Kifurushi cha `requests` hukuwezesha kutuma maombi ya web API. Azure Maps haina Python SDK, kwa hiyo unahitaji kutuma maombi ya web API ili kuitumia kwenye msimbo wa Python.

1. Ongeza mistari 2 ifuatayo mwanzoni mwa mbinu ya `main` ili kupata ufunguo wa usajili wa Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Ndani ya kitanzi cha `for event in events` , ongeza yafuatayo ili kupata latitudo na longitudo kutoka kwenye kila tukio:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Msimbo huu hubadilisha JSON kutoka kwenye sehemu ya mwili wa tukio kuwa kamusi, kisha kutoa `lat` na `lon` kutoka kwenye sehemu ya `gps` .

1. Unapotumia `requests`, badala ya kutengeneza URL ndefu kama ulivyofanya kwa curl, unaweza kutumia sehemu ya URL pekee na kupitisha vigezo kama kamusi. Ongeza msimbo ufuatao ili kufafanua URL ya kuitisha na kusanidi vigezo:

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

    Vipengee vilivyo kwenye kamusi ya `params` vitalingana na jozi za thamani za funguo ulizotumia ulipotuma ombi la web API kwa curl.

1. Ongeza mistari ifuatayo ya msimbo ili kutuma ombi kwa web API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Hii hutuma ombi kwenye URL pamoja na vigezo, na kurejesha kipengee cha jibu.

1. Ongeza msimbo ufuatao chini ya hapa:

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

    Msimbo huu unadhania kuna jiometri 1, na kutoa umbali kutoka kwenye jiometri hiyo moja. Kisha huandika ujumbe tofauti kulingana na umbali.

1. Endesha msimbo huu. Kwenye matokeo ya kumbukumbu utaona kama viwianishi vya GPS viko ndani au nje ya geofence, pamoja na umbali ikiwa pointi iko ndani ya mita 50. Jaribu msimbo huu kwa geofence tofauti kulingana na eneo la kihisi chako cha GPS, jaribu kusogeza kihisi (kwa mfano, kukiunganisha kupitia WiFi ya simu ya mkononi, au kutumia viwianishi tofauti kwenye kifaa pepe cha IoT) ili kuona mabadiliko haya.

1. Ukiwa tayari, peleka msimbo huu kwenye programu yako ya Functions iliyo kwenye wingu. Usisahau kupeleka Application Settings mpya.

    > ⚠️ Unaweza kurejelea [maelekezo ya kupakia Application Settings kutoka mradi wa 2, somo la 5 ikihitajika](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Unaweza kurejelea [maelekezo ya kupeleka programu yako ya Functions kutoka mradi wa 2, somo la 5 ikihitajika](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Changamoto

Katika somo hili umeongeza geofence moja kwa kutumia faili ya GeoJSON yenye poligoni moja. Unaweza kupakia poligoni nyingi kwa wakati mmoja, mradi tu ziwe na thamani tofauti za `geometryId` katika sehemu ya `properties` .

Jaribu kupakia faili ya GeoJSON yenye poligoni nyingi na kurekebisha msimbo wako ili kubaini poligoni ambayo viwianishi vya GPS viko karibu nayo zaidi au vilimo.

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Mapitio na kujisomea

* Soma zaidi kuhusu geofence na baadhi ya matumizi yake kwenye [ukurasa wa Geofencing kwenye Wikipedia](https://en.wikipedia.org/wiki/Geo-fence).
* Soma zaidi kuhusu API ya geofencing ya Azure Maps kwenye [nyaraka za Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Soma zaidi kuhusu vikundi vya watumiaji kwenye [nyaraka za Features and terminology in Azure Event Hubs - Event consumers kwenye Microsoft docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Kazi ya nyumbani

[Tuma arifa kwa kutumia Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->