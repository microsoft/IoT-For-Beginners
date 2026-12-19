# Geokerítések

![Az óra áttekintése vázlatrajzon](../../../../../translated_images/hu/lesson-14.63980c5150ae3c15.webp)

> A vázlatrajz készítője: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez a videó áttekintést nyújt a geokerítésekről és azok Azure Mapsben való használatáról; ezekkel a témákkal foglalkozunk ebben az órában:

[![Geokerítések az Azure Maps használatával – a Microsoft Developer IoT műsorából](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Kattints a fenti képre a videó megtekintéséhez

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Bevezetés

Az elmúlt 3 leckében IoT segítségével követted nyomon azokat a teherautókat, amelyek a terményeidet a gazdaságodból egy feldolgozóközpontba szállítják. GPS-adatokat gyűjtöttél, elküldted őket a felhőbe tárolásra, majd megjelenítetted egy térképen. Az ellátási lánc hatékonyságának növeléséhez a következő lépés az, hogy értesítést kapj, amikor egy teherautó hamarosan megérkezik a feldolgozóközpontba, így a kirakodáshoz szükséges személyzet targoncákkal és egyéb felszereléssel felkészülhet a jármű érkezésére. Így gyorsan kirakodhatják az árut, és nem kell fizetned azért, hogy a teherautó és a sofőr várakozzon.

Ebben a leckében a geokerítésekről tanulsz: ezek meghatározott földrajzi területek, például egy feldolgozóközponttól 2 percnyi autóútra lévő terület. Azt is megtanulod, hogyan ellenőrizd, hogy a GPS-koordináták egy geokerítésen belül vagy kívül vannak-e, így megállapíthatod, hogy a GPS-érzékelőd megérkezett-e egy területre, vagy elhagyta azt.

Ebben a leckében a következőkről lesz szó:

* [Mik azok a geokerítések?](#what-are-geofences)
* [Geokerítés meghatározása](#defining-a-geofence)
* [Pontok ellenőrzése geokerítéshez viszonyítva](#testing-points-against-a-geofence)
* [Geokerítések használata kiszolgáló nélküli kódból](#use-geofences-from-serverless-code)

> 🗑 Ez a projekt utolsó leckéje, ezért a lecke és a feladat elvégzése után ne felejtsd el törölni a felhőszolgáltatásaidat. A feladat elvégzéséhez szükséged lesz ezekre a szolgáltatásokra, ezért előbb mindenképpen végezd el a feladatot.
>
> Ha szükséges, olvasd el [a projekt tisztításáról szóló útmutatót](../../../clean-up.md) a művelet végrehajtására vonatkozó utasításokért.

## Mik azok a geokerítések?

A geokerítés egy valós földrajzi terület virtuális határa. A geokerítések lehetnek egy ponttal és sugárral meghatározott körök (például egy épület körüli, 100 m széles kör)vagy egy területet lefedő sokszögek, például egy iskolai övezet, egy város határa vagy egy egyetemi vagy irodai kampusz.

![Geokerítési példák: kör alakú geokerítés a Microsoft vállalati boltja körül, valamint sokszög alakú geokerítés a Microsoft nyugati kampusza körül](../../../../../translated_images/hu/geofence-examples.172fbc534665769f.webp)

> 💁 Lehet, hogy már használtál geokerítést anélkül, hogy tudtál volna róla. Ha hely alapján állítottál be emlékeztetőt az iOS Emlékeztetők alkalmazásában vagy a Google Keepben, akkor már használtál geokerítést. Ezek az alkalmazások a megadott hely alapján geokerítést hoznak létre, és értesítenek, amikor a telefonod belép a geokerítés területére.

Számos oka lehet annak, hogy tudni szeretnéd, egy jármű egy geokerítésen belül vagy kívül tartózkodik-e:

* Felkészülés a kirakodásra – ha értesítést kapsz arról, hogy egy jármű megérkezett a telephelyre, a személyzet felkészülhet a kirakodásra, így csökken a jármű várakozási ideje. Így a sofőr kevesebb várakozással több kiszállítást teljesíthet egy nap alatt.
* Adózási megfelelőség – egyes országokban, például Új-Zélandon, a dízelüzemű járművek után a közutakon való közlekedés során az adott jármű tömege alapján kell útdíjat fizetni. A geokerítések segítségével nyomon követheted a közutakon megtett távolságot, elkülönítve a magánutakon, például gazdaságokban vagy fakitermelési területeken megtett távolságtól.
* Lopásfigyelés – ha egy járműnek csak egy adott területen, például egy gazdaságban szabad tartózkodnia, és elhagyja a geokerítést, akkor lehet, hogy ellopták.
* Helyszíni előírások betartása – egy munkaterület, gazdaság vagy gyár egyes részei tiltottak lehetnek bizonyos járművek számára. Például a műtrágyát és növényvédő szereket szállító járműveket távol kell tartani az ökológiai terményeket termesztő földektől. Ha egy jármű belép egy geokerítéssel védett területre, akkor nem tartja be az előírásokat, és értesíteni lehet a sofőrt.

✅ Eszedbe jut más felhasználási módja a geokerítéseknek?

Az Azure Maps szolgáltatás, amelyet az előző leckében a GPS-adatok megjelenítésére használtál, lehetővé teszi geokerítések meghatározását, majd annak ellenőrzését, hogy egy pont a geokerítésen belül vagy kívül van-e.

## Geokerítés meghatározása

A geokerítéseket GeoJSON használatával határozzuk meg, ugyanúgy, mint az előző leckében a térképhez hozzáadott pontokat. Ebben az esetben ahelyett, hogy egy `FeatureCollection` típusú `Point` értékekből állna, ez egy `FeatureCollection` objektum, amely egy `Polygon`.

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

A sokszög minden pontját egy tömbben megadott hosszúsági és szélességi fokpár határozza meg, ezek a pontok pedig egy tömbben szerepelnek, amely a következőként van beállítva: `coordinates`Egy `Point` az előző leckéből a `coordinates` egy tömb volt, amely 2 értéket, a szélességi és a hosszúsági fokot tartalmazta egy `Polygon` esetén ez egy tömbökből álló tömb, amely 2 értéket tartalmaz: hosszúsági és szélességi fokot.

> 💁 Ne feledd, hogy a GeoJSON a pontokhoz `longitude, latitude` használ, nem pedig `latitude, longitude`

A sokszög koordinátatömbje mindig eggyel több elemet tartalmaz, mint a sokszög pontjainak száma: az utolsó elem megegyezik az elsővel, így zárja le a sokszöget. Egy téglalap esetén például 5 pont szerepelne.

![Téglalap koordinátákkal](../../../../../translated_images/hu/polygon-points.302193da381cb415.webp)

A fenti képen egy téglalap látható. A sokszög koordinátái a bal felső pontból indulnak (47,-122), majd jobbra haladnak a (47,-121) ponthoz, utána lefelé a (46,-121) ponthoz, majd jobbra a (46,-122) ponthoz, végül vissza a kezdőponthoz (47,-122). Így a sokszögnek 5 pontja van: bal felső, jobb felső, jobb alsó, bal alsó, majd ismét a bal felső pont a sokszög lezárásához.

✅ Próbálj GeoJSON-sokszöget létrehozni az otthonod vagy az iskolád körül. Használj például egy olyan eszközt, mint a [GeoJSON.io](https://geojson.io/).

### Feladat – geokerítés meghatározása

Ahhoz, hogy geokerítést használj az Azure Mapsben, először fel kell töltened az Azure Maps-fiókodba. A feltöltés után kapsz egy egyedi azonosítót, amellyel ellenőrizheted, hogy egy pont a geokerítésen belül van-e. A geokerítések Azure Mapsbe való feltöltéséhez a térképszolgáltatás webes API-ját kell használnod. Az Azure Maps webes API-ját egy [curl](https://curl.se).

> 🎓 A Curl egy parancssori eszköz, amellyel webes végpontokhoz intézhetsz kéréseket

1. Ha Linuxot, macOS-t vagy a Windows 10 egy újabb verzióját használod, valószínűleg már telepítve van a curl. Ellenőrzésként futtasd a következő parancsot a terminálban vagy parancssorban:

    ```sh
    curl --version
    ```

    Ha nem jelennek meg a curl verziójára vonatkozó információk, telepítened kell a [curl letöltési oldaláról](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Hozz létre egy sokszöget tartalmazó GeoJSON-fájlt. Ezt a GPS-érzékelőd segítségével fogod tesztelni, ezért rajzolj sokszöget az aktuális tartózkodási helyed köré. Létrehozhatod kézzel a fenti GeoJSON-példa szerkesztésével, vagy használhatsz egy olyan eszközt, mint a [GeoJSON.io](https://geojson.io/).

    A GeoJSON-nak tartalmaznia kell egy `FeatureCollection`objektumot, amely egy `Feature` típusú `geometry` elemet tartalmaz `Polygon`.

    Feltétlenül **KELL** hozzáadnod egy `properties` elemet is, a `geometry` elemmel azonos szinten; ennek egy `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Ha a [GeoJSON.io](https://geojson.io/)eszközt használod, akkor ezt az elemet kézzel kell hozzáadnod az üres `properties` elemhez, vagy a JSON-fájl letöltése után, vagy az alkalmazás JSON-szerkesztőjében.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Mentsd el ezt a fájlt a következő néven: `geofence.json`, majd navigálj a terminálban vagy konzolban arra a helyre, ahová mentetted.

1. Futtasd a következő curl-parancsot a GeoFence létrehozásához:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Cseréld le a `<subscription_key>` részt az URL-ben az Azure Maps-fiókod API-kulcsára.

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

    > 🎓 Webes végpont meghívásakor paramétereket adhatsz át a hívásnak egy `?` hozzáadásával, amelyet kulcs-érték párok követnek `key=value`; a kulcs-érték párokat `&`.

1. elválasztva. Az Azure Maps nem dolgozza fel azonnal a kérést, ezért ellenőrizned kell, hogy befejeződött-e a feltöltési kérés: ehhez használd a `location` fejlécben megadott URL-t. Küldj GET-kérést erre a címre az állapot ellenőrzéséhez. Az előfizetési kulcsot a `location` URL végéhez kell hozzáadnod a `&subscription-key=<subscription_key>` hozzáfűzésével, és a `<subscription_key>` részt az Azure Maps-fiókod API-kulcsára kell cserélned. Futtasd a következő parancsot:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Cseréld le a `<location>` részt a `location` fejléc értékére, a `<subscription_key>` részt pedig az Azure Maps-fiókod API-kulcsára.

1. Ellenőrizd a válaszban a `status` értékét. Ha nem `Succeeded`értékű, várj egy percet, majd próbáld újra.

1. Ha az állapot `Succeeded`értékkel tér vissza, nézd meg a válasz `resourceLocation` részét. Ez tartalmazza a GeoJSON-objektum egyedi azonosítójára vonatkozó adatokat, amelyet (UDID-nek neveznek) . Az UDID a `metadata/`utáni érték, a `api-version`nélkül. Például, ha a `resourceLocation` értéke ez volt:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    akkor az UDID a következő lenne: `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Pontok ellenőrzése geokerítéshez viszonyítva

Miután feltöltötted a sokszöget az Azure Mapsbe, ellenőrizhetsz egy pontot, hogy a geokerítésen belül vagy kívül van-e. Ehhez webes API-kérést kell küldened, amelyben megadod a geokerítés UDID-jét, valamint az ellenőrizni kívánt pont szélességi és hosszúsági fokát.

A kérés elküldésekor egy úgynevezett `searchBuffer`értéket is átadhatsz. Ez határozza meg, milyen pontossággal adja vissza az eredményeket a Maps API. Erre azért van szükség, mert a GPS nem teljesen pontos, és a helyadatok néha akár több méterrel is eltérhetnek. A keresési puffer alapértelmezett értéke 50 m, de 0 m és 500 m közötti értéket is beállíthatsz.

Az API-hívás eredményének egyik része egy `distance` érték, amelyet a geokerítés széléhez legközelebbi pontig mérnek: pozitív, ha a pont a geokerítésen kívül van, és negatív, ha belül. Ha ez a távolság kisebb a keresési puffernél, akkor a tényleges távolságot kapod meg méterben; ellenkező esetben az érték 999 vagy -999. A 999 azt jelenti, hogy a pont a keresési puffernél messzebb van a geokerítésen kívül, a -999 pedig azt, hogy a keresési puffernél messzebb van a geokerítésen belül.

![Geokerítés 50 m-es keresési pufferrel](../../../../../translated_images/hu/search-buffer-and-distance.e6a79af3898183c7.webp)

A fenti képen a geokerítés körül 50 m-es keresési puffer látható.

* A geokerítés közepén, a keresési pufferen belül jóval elhelyezkedő pont távolságértéke **-999**
* A keresési puffertől jóval távolabb lévő pont távolságértéke **999**
* A geokerítésen belüli, a keresési pufferen belül 6 m-re lévő pont távolságértéke **6 m**
* A geokerítésen kívüli, a keresési pufferen belül 39 m-re lévő pont távolságértéke **39 m**

Fontos ismerni a geokerítés szélétől mért távolságot, és ezt más információkkal – például további GPS-adatokkal, a sebességgel és az úthálózat adataival – együtt figyelembe venni, amikor a jármű helyzete alapján hozunk döntéseket.

Képzeld el például, hogy a GPS-adatok szerint egy jármű egy olyan úton halad, amely a geokerítés mellett fut. Ha egyetlen pontatlan GPS-adat a geokerítésen belülre helyezi a járművet, annak ellenére, hogy nincs oda vezető út, akkor figyelmen kívül lehet hagyni.

![GPS-nyomvonal, amelyen egy jármű a 520-as úton elhalad a Microsoft kampusza mellett; az úton rögzített GPS-adatok közül egy kivételével mind a geokerítésen kívül található](../../../../../translated_images/hu/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

A fenti képen a Microsoft kampuszának egy részét geokerítés veszi körül. A piros vonal egy teherautó útját mutatja a 520-as úton, a körök pedig a GPS-adatokat jelölik. Ezek többsége pontosan, a 520-as út mentén jelenik meg, de egy pontatlan adat a geokerítésen belül található. Ez az adat nem lehet helyes – nincsenek olyan utak, amelyeken a teherautó hirtelen letérhetne a 520-as útról a kampuszra, majd visszatérhetne a 520-as útra. A geokerítést ellenőrző kódnak a geokerítés tesztjének eredménye alapján történő műveletvégzés előtt figyelembe kell vennie a korábbi adatokat.

✅ Milyen további adatokat kellene ellenőrizned annak megállapításához, hogy egy GPS-adat helyesnek tekinthető-e?

### Feladat – pontok tesztelése geokerítéssel

1. Kezdd a webes API-lekérdezés URL-jének összeállításával. A formátum a következő:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Cseréld le a következőre: `<subscription_key>` az Azure Maps-fiókod API-kulcsa.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. A curl használatával küldj GET-kérést erre az URL-re:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Ha a válaszkód `BadRequest`, a hibaüzenet pedig ez:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > akkor a GeoJSON-ból hiányzik a `properties` szakasz a `geometryId`. Javítsd ki a GeoJSON-t, majd ismételd meg a fenti lépéseket az újbóli feltöltéshez és egy új UDID lekéréséhez.

1. A válasz egy `geometries`listát tartalmaz, egyet a geokerítés létrehozásához használt GeoJSON-ban megadott minden egyes sokszöghez. Minden geometriának 3 fontos mezője van: `distance`, `nearestLat` és `nearestLon`.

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

    * `nearestLat` valamint `nearestLon` a tesztelt helyhez legközelebb eső, a geokerítés szélén található pont szélességi és hosszúsági koordinátái.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Ismételd meg ezt többször a geokerítésen belüli és kívüli helyekkel.

## Geokerítések használata kiszolgáló nélküli kódból

Most már hozzáadhatsz egy új eseményindítót a Functions-alkalmazásodhoz, amely a geokerítés alapján ellenőrzi az IoT Hub GPS-eseményadatait.

### Fogyasztói csoportok

Ahogy a korábbi leckékből emlékezhetsz, az IoT Hub lehetővé teszi a központ által már fogadott, de még fel nem dolgozott események újbóli lejátszását. De mi történik, ha több eseményindító csatlakozik? Honnan tudja, hogy mely eseményeket dolgozta fel az egyes eseményindítók?

A válasz az, hogy ezt nem tudja! Ehelyett több külön kapcsolatot is meghatározhatsz az események beolvasásához, és mindegyik kezelheti az olvasatlan üzenetek újbóli lejátszását. Ezeket *fogyasztói csoportoknak*. nevezzük. A végponthoz való csatlakozáskor megadhatod, hogy melyik fogyasztói csoporthoz szeretnél csatlakozni. Az alkalmazás minden összetevője más-más fogyasztói csoporthoz csatlakozik

![Egy IoT Hub, amely 3 fogyasztói csoporton keresztül ugyanazokat az üzeneteket juttatja el 3 különböző Functions-alkalmazásnak](../../../../../translated_images/hu/consumer-groups.a3262e26fc27ba20.webp)

Elméletileg minden fogyasztói csoporthoz legfeljebb 5 alkalmazás csatlakozhat, és az üzenetek érkezésekor mindegyik megkapja őket. Ajánlott, hogy minden fogyasztói csoporthoz csak egyetlen alkalmazás férjen hozzá, így elkerülhető az üzenetek többszöri feldolgozása, és az újraindítás után az összes sorban álló üzenet megfelelően feldolgozható. Ha például a Functions-alkalmazásodat helyben is elindítod, miközben a felhőben is fut, mindkettő feldolgozza az üzeneteket, ami duplikált blobok tárolásához vezet a tárfiókban.

Ha megnézed az `function.json` IoT Hub-eseményindítóhoz tartozó fájlt, amelyet egy korábbi leckében hoztál létre, az eseményközpont eseményindítójának kötési szakaszában látni fogod a fogyasztói csoportot:

```json
"consumerGroup": "$Default"
```

IoT Hub létrehozásakor alapértelmezés szerint létrejön a `$Default` fogyasztói csoport. Ha további eseményindítót szeretnél hozzáadni, egy új fogyasztói csoport használatával teheted meg.

> 💁 Ebben a leckében az IoT Hub-tól kapott GPS-adatok tárolására használtól eltérő függvényt fogsz használni a geokerítés teszteléséhez. Ezzel azt mutatjuk be, hogyan használhatók a fogyasztói csoportok, és hogyan választható szét a kód, hogy könnyebb legyen elolvasni és megérteni. Egy éles alkalmazás felépítésére sokféle lehetőség van – mindkét feladat elvégezhető egy függvényben, a tárfiókon beállítható egy eseményindító, amely egy függvényt futtat a geokerítés ellenőrzéséhez, vagy több függvény is használható. Nincs egyetlen „helyes módszer”; ez az alkalmazás többi részétől és az igényeidtől függ.

### Feladat – új fogyasztói csoport létrehozása

1. Futtasd a következő parancsot egy új fogyasztói csoport létrehozásához, amelynek neve `geofence` az IoT Hubhoz:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Cseréld le a következőre: `<hub_name>` az IoT Hub létrehozásakor megadott név.

1. Ha meg szeretnéd tekinteni egy IoT Hub összes fogyasztói csoportját, futtasd a következő parancsot:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Cseréld le a következőre: `<hub_name>` az IoT Hub létrehozásakor megadott név. Ez felsorolja az összes fogyasztói csoportot.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Amikor egy korábbi leckében futtattad az IoT Hub eseményfigyelőjét, az a `$Default` fogyasztói csoporthoz csatlakozott. Ezért nem futtathatod egyszerre az eseményfigyelőt és egy eseményindítót. Ha mindkettőt futtatni szeretnéd, az összes Functions-alkalmazásodhoz használhatsz más fogyasztói csoportokat, és a `$Default` csoportot hagyd meg az eseményfigyelő számára.

### Feladat – új IoT Hub-eseményindító létrehozása

1. Adj hozzá egy új IoT Hub-eseményindítót ahhoz a `gps-trigger` Functions-alkalmazáshoz, amelyet egy korábbi leckében hoztál létre. A függvény neve legyen `geofence-trigger`.

    > ⚠️ Szükség esetén lásd [a projekt 2. részének 5. leckéjében az IoT Hub-eseményindító létrehozására vonatkozó útmutatót](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Állítsd be az IoT Hub kapcsolati karakterláncát a `function.json` fájlban. A `local.settings.json` értéket a Function App összes eseményindítója használja.

1. Módosítsd a `consumerGroup` értékét a `function.json` fájlban, hogy az új `geofence` fogyasztói csoportra hivatkozzon:

    ```json
    "consumerGroup": "geofence"
    ```

1. Ebben az eseményindítóban az Azure Maps-fiókod előfizetési kulcsát kell használnod, ezért adj hozzá egy új bejegyzést a `local.settings.json` nevű fájlhoz `MAPS_KEY`.

1. Futtasd a Functions-alkalmazást, hogy ellenőrizd a csatlakozást és az üzenetek feldolgozását. A korábbi leckéből származó `iot-hub-trigger` is futni fog, és blobokat tölt fel a tárhelyre.

    > A duplikált GPS-adatok blobtárolóba kerülésének elkerülése érdekében leállíthatod a felhőben futó Functions-alkalmazást. Ehhez használd a következő parancsot:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Cseréld le a következőre: `<functions_app_name>` a Functions-alkalmazás létrehozásakor megadott név.
    >
    > Később a következő paranccsal indíthatod újra:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Cseréld le a következőre: `<functions_app_name>` a Functions-alkalmazás létrehozásakor megadott név.

### Feladat – a geokerítés tesztelése az eseményindítóból

A lecke korábbi részében curl használatával kérdeztél le egy geokerítést, hogy megállapítsd, egy pont azon belül vagy kívül található-e. Hasonló webes kérést az eseményindítón belülről is küldhetsz.

1. A geokerítés lekérdezéséhez szükséged lesz az UDID-jére. Adj hozzá egy új bejegyzést a `local.settings.json` nevű fájlhoz `GEOFENCE_UDID` ezzel az értékkel.

1. Nyisd meg az új `__init__.py` fájlját a `geofence-trigger` eseményindítóból.

1. Add hozzá a következő importálást a fájl elejéhez:

    ```python
    import json
    import os
    import requests
    ```

    A `requests` csomaggal webes API-hívásokat végezhetsz. Az Azure Mapsnek nincs Python SDK-ja, ezért a Python-kódból való használatához webes API-hívásokat kell végezned.

1. Add hozzá a következő 2 sort a `main` metódus elejéhez, hogy lekérd a Maps előfizetési kulcsát:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. A `for event in events` ciklusban add hozzá a következő kódot, hogy minden eseményből kinyerd a szélességi és hosszúsági koordinátákat:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Ez a kód az esemény törzsében lévő JSON-t szótárrá alakítja, majd kinyeri a `lat` és a `lon` értékét a `gps` mezőből.

1. Ha a `requests`használod, ahelyett hogy a curlhez hasonlóan egy hosszú URL-t állítanál össze, elegendő csak az URL-részt megadnod, a paramétereket pedig szótárként átadnod. Add hozzá a következő kódot a meghívandó URL megadásához és a paraméterek beállításához:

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

    A `params` szótár elemei megfelelnek azoknak a kulcs-érték pároknak, amelyeket a webes API curl-lel történő meghívásakor használtál.

1. Add hozzá a következő kódsorokat a webes API meghívásához:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Ez a paraméterekkel együtt meghívja az URL-t, és egy válaszobjektumot ad vissza.

1. Add hozzá az alábbi kódot ez után:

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

    Ez a kód egyetlen geometriát feltételez, és abból az egy geometriából nyeri ki a távolságot. Ezután a távolságtól függően különböző üzeneteket naplóz.

1. Futtasd ezt a kódot. A naplóban látni fogod, hogy a GPS-koordináták a geokerítésen belül vagy kívül vannak-e; ha a pont 50 méteren belül található, a távolság is megjelenik. Próbáld ki a kódot különböző, a GPS-érzékelőd helye alapján kiválasztott geokerítésekkel, és próbáld meg mozgatni az érzékelőt (például egy mobiltelefon Wi-Fi-kapcsolatához kötve, vagy a virtuális IoT-eszközön különböző koordinátákat megadva) hogy lásd a változást.

1. Ha készen állsz, telepítsd ezt a kódot a felhőben futó Functions-alkalmazásodba. Ne felejtsd el telepíteni az új alkalmazásbeállításokat sem.

    > ⚠️ Szükség esetén lásd [a projekt 2. részének 5. leckéjében az alkalmazásbeállítások feltöltésére vonatkozó útmutatót](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Szükség esetén lásd [a projekt 2. részének 5. leckéjében a Functions-alkalmazás telepítésére vonatkozó útmutatót](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Ezt a kódot itt találod: [kód/függvények](../../../../../3-transport/lessons/4-geofences/code/functions) mappa.

---

## 🚀 Kihívás

Ebben a leckében egyetlen sokszöget tartalmazó GeoJSON-fájllal adtál hozzá egy geokerítést. Egyszerre több sokszöget is feltölthetsz, ha eltérő `geometryId` értékeket adsz meg a `properties` szakaszban.

Próbálj meg több sokszöget tartalmazó GeoJSON-fájlt feltölteni, és módosítsd a kódot úgy, hogy megkeresse, melyik sokszöghöz vannak a legközelebb a GPS-koordináták, vagy melyikben helyezkednek el.

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Ismétlés és önálló tanulás

* Olvass többet a geokerítésekről és néhány felhasználási esetükről a [Wikipédia geokerítésekről szóló oldalán](https://en.wikipedia.org/wiki/Geo-fence).
* Olvass többet az Azure Maps geokerítés API-járól az [Azure Maps Spatial – Geokerítés lekérése dokumentációban](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Olvass többet a fogyasztói csoportokról a [Microsoft dokumentációjának „Funkciók és terminológia az Azure Event Hubsban – Eseményfogyasztók” című részében](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Feladat

[Értesítések küldése a Twilio használatával](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->