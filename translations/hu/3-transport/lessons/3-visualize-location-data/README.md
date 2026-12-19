# Helyadatok vizualizálása

![Az óra áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-13.a259db1485021be7.webp)

> Sketchnote készítője: [Nitya Narasimhan](https://github.com/nitya). A nagyobb méretű változat megtekintéséhez kattintson a képre.

Ez a videó áttekintést nyújt az IoT-vel használt Azure Mapsről, amely szolgáltatással ebben az órában foglalkozunk.

[![Azure Maps – a Microsoft Azure vállalati helymeghatározó platformja](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Kattintson a fenti képre a videó megtekintéséhez

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Bevezetés

Az előző órán megtanultad, hogyan juttathatod el az érzékelőidtől származó GPS-adatokat a felhőbe, és hogyan mentheted őket egy tárolóba kiszolgáló nélküli kód használatával. Most megtudod, hogyan jelenítheted meg ezeket a pontokat egy Azure-térképen. Megtanulod, hogyan hozhatsz létre térképet egy weboldalon, megismered a GeoJSON-adatformátumot, és azt is, hogyan használhatod az összegyűjtött GPS-pontok térképen való ábrázolásához.

Ebben az órában a következő témákkal foglalkozunk:

* [Mi az adatvizualizáció?](#what-is-data-visualization)
* [Térképszolgáltatások](#map-services)
* [Azure Maps-erőforrás létrehozása](#create-an-azure-maps-resource)
* [Térkép megjelenítése egy weboldalon](#show-a-map-on-a-web-page)
* [A GeoJSON-formátum](#the-geojson-format)
* [GPS-adatok ábrázolása térképen GeoJSON használatával](#plot-gps-data-on-a-map-using-geojson)

> 💁 Ebben az órában egy kevés HTML-t és JavaScriptet is használunk. Ha többet szeretnél megtudni a HTML-t és JavaScriptet használó webfejlesztésről, nézd meg a következőt: [Webfejlesztés kezdőknek](https://github.com/microsoft/Web-Dev-For-Beginners).

## Mi az adatvizualizáció?

Az adatvizualizáció – ahogy a neve is sugallja – az adatok olyan módon történő megjelenítését jelenti, amely megkönnyíti az emberek számára azok megértését. Általában diagramokhoz és grafikonokhoz kapcsolódik, de minden olyan képi ábrázolás ide tartozik, amely nemcsak az adatok jobb megértését segíti, hanem a döntéshozatalt is támogatja.

Vegyünk egy egyszerű példát: a farmprojektben talajnedvesség-adatokat gyűjtöttél. A 2021. június 1-jén óránként rögzített talajnedvesség-adatok táblázata például így nézhet ki:

| Dátum             | Mért érték |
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

Emberként nehéz lehet megérteni ezeket az adatokat. Számok sora, amelyek önmagukban nem sokat mondanak. Az adatok vizualizálásának első lépéseként ábrázolhatjuk őket egy vonaldiagramon:

![A fenti adatok vonaldiagramja](../../../../../translated_images/hu/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Ezt továbbfejleszthetjük egy olyan vonal hozzáadásával, amely jelzi, mikor kapcsolt be az automatikus öntözőrendszer 450-es talajnedvesség-értéknél:

![A talajnedvesség vonaldiagramja, 450-es értéknél húzott vonallal](../../../../../translated_images/hu/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Ez a diagram gyorsan megmutatja nemcsak a talaj nedvességtartalmának értékeit, hanem azt is, hogy mikor kapcsolt be az öntözőrendszer.

Nem csak diagramokkal lehet adatokat vizualizálni. Az időjárást figyelő IoT-eszközök webes vagy mobilalkalmazásai például jelképekkel jeleníthetik meg az időjárási viszonyokat: felhővel a felhős napokat, esőfelhővel az esős napokat, és így tovább. Az adatok vizualizálására rengeteg módszer létezik, némelyik komoly, mások szórakoztatóak.

✅ Gondold át, milyen adatvizualizációkat láttál már. Mely módszerek voltak a legérthetőbbek, és melyek segítettek a leggyorsabban döntést hozni?

A legjobb vizualizációk segítenek az embereknek gyorsan döntéseket hozni. Például egy ipari gépek mindenféle értékeit mutató mérőműszerfalat nehéz áttekinteni, egy hiba esetén felvillanó piros fény viszont lehetővé teszi, hogy az ember döntést hozzon. Néha a villogó fény a legjobb vizualizáció!

GPS-adatok esetén az adatok térképen történő ábrázolása lehet a legérthetőbb megjelenítési mód. Egy kézbesítő teherautókat ábrázoló térkép például segíthet a feldolgozóüzem dolgozóinak látni, mikor érkeznek meg a teherautók. Ha a térkép nemcsak a teherautók aktuális helyét mutatja, hanem azt is, hogy mit szállítanak, az üzem dolgozói ennek megfelelően tervezhetnek: ha látják, hogy egy hűtött teherautó van a közelben, előkészíthetik a helyet a hűtőben.

## Térképszolgáltatások

A térképekkel való munka érdekes feladat, és számos megoldás közül választhatsz, például a Bing Maps, a Leaflet, az Open Street Maps és a Google Maps közül. Ebben az órában megismered az [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) szolgáltatást, valamint azt, hogyan jelenítheti meg a GPS-adataidat.

![Az Azure Maps emblémája](../../../../../translated_images/hu/azure-maps-logo.35d01dcfbd81fe61.webp)

Az Azure Maps „térinformatikai szolgáltatások és SDK-k gyűjteménye, amely naprakész térképadatokkal biztosít földrajzi kontextust webes és mobilalkalmazások számára”. A fejlesztők olyan eszközöket kapnak, amelyekkel gyönyörű, interaktív térképeket készíthetnek. Ezek például ajánlott útvonalakat jeleníthetnek meg a forgalom figyelembevételével, tájékoztatást adhatnak a forgalmi eseményekről, beltéri navigációt, keresési lehetőségeket, magassági adatokat és időjárási szolgáltatásokat biztosíthatnak, és még sok minden másra is használhatók.

✅ Próbálj ki néhány [térképes kódmintát](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

A térképeket megjelenítheted üres vászonként, csempékként, műholdképként, utakra illesztett műholdképként, különféle szürkeárnyalatos térképként, domborzatárnyékolással a magasság szemléltetésére, éjszakai térképként, valamint nagy kontrasztú térképként. A térképeket az [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)szolgáltatással integrálva valós idejű frissítéseket kaphatsz. A térképek viselkedését és megjelenését különböző vezérlőkkel szabályozhatod, amelyek lehetővé teszik, hogy a térkép reagáljon például a csippentésre, húzásra és kattintásra. A térkép megjelenésének szabályozásához rétegeket adhatsz hozzá, például buborékokat, vonalakat, sokszögeket és hőtérképeket. A megvalósítandó térképstílus az SDK kiválasztásától függ.

Az Azure Maps API-kat a következők segítségével érheted el: [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), továbbá a [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)segítségével, vagy – ha mobilalkalmazást fejlesztesz – az [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

segítségével. Ebben az órában a webes SDK-val rajzolsz térképet, és megjeleníted rajta az érzékelőd GPS-helyzetének útvonalát.

## Azure Maps-erőforrás létrehozása

Első lépésként hozz létre egy Azure Maps-fiókot.

### Feladat – Azure Maps-erőforrás létrehozása

1. Futtasd a következő parancsot a terminálban vagy a parancssorban egy Azure Maps-erőforrás létrehozásához a következőben: `gps-sensor` erőforráscsoport:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Ezzel létrejön egy Azure Maps-erőforrás, amelynek neve `gps-sensor`. A használt tarifacsomag: `S1`, amely fizetős csomag, számos funkciót tartalmaz, és nagy mennyiségű ingyenes hívást biztosít.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Szükséged lesz egy API-kulcsra a térképerőforráshoz. A kulcs lekéréséhez használd a következő parancsot:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Másold ki a `PrimaryKey` értéket.

## Térkép megjelenítése egy weboldalon

Most megteheted a következő lépést, és megjelenítheted a térképet egy weboldalon. Mindössze egyetlen `html` fájlt használunk a kis webalkalmazáshoz; ne feledd, hogy éles vagy csapatkörnyezetben a webalkalmazásod valószínűleg több összetevőből fog állni!

### Feladat – térkép megjelenítése egy weboldalon

1. Hozz létre egy index.html nevű fájlt egy tetszőleges mappában a helyi számítógépeden. Adj hozzá HTML-jelölést a térkép megjelenítéséhez:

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

    A térkép a következőben fog betöltődni: `myMap` `div`. Néhány stílusbeállítás lehetővé teszi, hogy az oldal teljes szélességét és magasságát kitöltse.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. A nyitó `<head>` címke alá illessz be egy külső stíluslapot a térkép megjelenítésének szabályozásához, valamint egy külső szkriptet a Web SDK-ból a viselkedésének kezeléséhez:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Ez a stíluslap tartalmazza a térkép megjelenésének beállításait, a szkriptfájl pedig a térkép betöltéséhez szükséges kódot. Ennek a kódnak a hozzáadása hasonló a C++ fejlécfájlok beillesztéséhez vagy a Python-modulok importálásához.

1. A szkript után adj hozzá egy szkriptblokkot a térkép elindításához.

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

    Cseréld le ezt: `<subscription_key>` az Azure Maps-fiókod API-kulcsára.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/hu/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 A webalkalmazások helyi futtatásának jobb módja, ha telepíted a következőt: [http-server](https://www.npmjs.com/package/http-server). Ehhez a következőkre lesz szükséged: [node.js](https://nodejs.org/) és [npm](https://www.npmjs.com/) telepítve kell legyenek az eszköz használata előtt. Ha már telepítetted őket, navigálj a következő helyére: `index.html` fájl, majd írd be a következőt: `http-server`. A webalkalmazás egy helyi webszerveren fog megnyílni [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## A GeoJSON-formátum

Most, hogy elkészült a webalkalmazásod, és megjelenik benne a térkép, ki kell nyerned a GPS-adatokat a tárfiókodból, és jelölőrétegként meg kell jelenítened őket a térképen. Mielőtt ezt megtennénk, nézzük meg a [GeoJSON](https://wikipedia.org/wiki/GeoJSON) formátumot, amelyet az Azure Maps igényel.

[A GeoJSON](https://geojson.org/) egy nyílt szabványú JSON-specifikáció, amelynek speciális formázása a földrajzi adatok kezelésére szolgál. A formátumról úgy tanulhatsz, hogy mintadatokat próbálsz ki a [geojson.io](https://geojson.io)oldalon, amely a GeoJSON-fájlok hibakereséséhez is hasznos eszköz.

A GeoJSON-mintaadatok például így néznek ki:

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

Különösen érdekes, hogy az adatok hogyan vannak beágyazva egy `Feature` objektumon belül. `FeatureCollection`Ebben az objektumban találhatók a `geometry` adatok, a `coordinates` pedig a földrajzi szélességet és hosszúságot jelöli.

✅ A GeoJSON létrehozásakor figyelj a `latitude` és a `longitude` objektumbeli sorrendjére, különben a pontok nem a megfelelő helyen jelennek meg! A GeoJSON a pontok esetében az adatokat a következő sorrendben várja: `lon,lat` nem pedig `lat,lon`.

`Geometry` különböző típusú lehet, például egyetlen pont vagy sokszög. Ebben a példában egy pontról van szó, amelynek két koordinátája a hosszúság és a szélesség.

✅ Az Azure Maps támogatja a szabványos GeoJSON-t, valamint néhány [továbbfejlesztett funkciót](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) is, például körök és más geometriai alakzatok rajzolását.

## GPS-adatok ábrázolása térképen GeoJSON használatával

Most már lekérheted az előző órában létrehozott tárhelyről az adatokat. Emlékeztetőül: az adatok blobtárolóban, több fájlban vannak elmentve, ezért le kell kérned a fájlokat, majd fel kell dolgoznod őket, hogy az Azure Maps használni tudja az adatokat.

### Feladat – a tárhely weboldalról való elérésének beállítása

Ha hívást intézel a tárhelyedhez az adatok lekéréséhez, meglepődve tapasztalhatod, hogy hibák jelennek meg a böngésződ konzoljában. Ennek az az oka, hogy engedélyeket kell beállítanod a [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) ehhez a tárhelyhez, hogy a külső webalkalmazások olvashassák az adatait.

> 🎓 A CORS a „Cross-Origin Resource Sharing” rövidítése, és biztonsági okokból általában külön kell beállítani az Azure-ban. Megakadályozza, hogy olyan webhelyek férjenek hozzá az adataidhoz, amelyeknek nem szabadna.

1. A CORS engedélyezéséhez futtasd a következő parancsot:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Cseréld le `<storage_name>` a tárfiókod nevére. Cseréld le `<key1>` a tárfiókod kulcsára.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Feladat – GPS-adatok betöltése a tárhelyről

1. Cseréld le a `init` függvény teljes tartalmát a következő kódra:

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

    Cseréld le `<storage_name>` a tárfiókod nevére. Cseréld le `<subscription_key>` az Azure Maps-fiókod API-kulcsára.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Add hozzá a `loadJSON` függvényt a szkriptblokkhoz, a `init` függvény alá:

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

    Ezt a függvényt a fetch rutin hívja meg, hogy feldolgozza a JSON-adatokat, és GeoJSON formátumban olvasható hosszúsági és szélességi koordinátákká alakítsa őket.
    A feldolgozás után az adatok egy geoJSON `Feature`. részeként lesznek beállítva. A térkép inicializálódik, és kis buborékok jelennek meg az adatok által ábrázolt útvonal mentén:

1. Töltsd be a HTML-oldalt a böngésződben. Betölti a térképet, majd betölti az összes GPS-adatot a tárhelyről, és megjeleníti őket a térképen.

    ![A Seattle közelében található Saint Edward State Park térképe, amelyen körök jelölik a park szélén húzódó útvonalat](../../../../../translated_images/hu/map-path.896832e72dc696ff.webp)

> 💁 Ezt a kódot a [kód](../../../../../3-transport/lessons/3-visualize-location-data/code) mappában találod.

---

## 🚀 Kihívás

Hasznos, ha statikus adatokat tudunk jelölőként megjeleníteni egy térképen. Ki tudod egészíteni ezt a webalkalmazást animációval, hogy az időbélyeggel ellátott JSON-fájlok segítségével megjelenítsd a jelölők útvonalát az idő múlásával? Íme [néhány példa](https://azuremapscodesamples.azurewebsites.net/) a térképeken történő animáció használatára.

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Áttekintés és önálló tanulás

Az Azure Maps különösen hasznos IoT-eszközökkel való munkához.

* Nézz utána, mire használható az [Azure Maps a Microsoft Docs dokumentációjában](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Bővítsd a térképkészítéssel és az útvonalpontokkal kapcsolatos ismereteidet a [Azure Maps használatával történő első útvonaltervező alkalmazás létrehozásáról szóló, önállóan elvégezhető Microsoft Learn-modullal](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Feladat

[Telepítsd az alkalmazásodat](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->