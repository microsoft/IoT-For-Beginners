# Asukohaandmete visualiseerimine

![Selle õppetunni visuaalne ülevaade](../../../../../translated_images/et/lesson-13.a259db1485021be7.webp)

> Visuaalse märkme autor: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pildil.

See video annab ülevaate Azure Mapsist ja IoT-st – teenusest, mida selles õppetunnis käsitletakse.

[![Azure Maps – Microsoft Azure’i ettevõtetele mõeldud asukohaplatvorm](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Video vaatamiseks klõpsake ülaloleval pildil

## Õppetunni eelne viktoriin

[Õppetunni eelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Sissejuhatus

Eelmises õppetunnis õppisite, kuidas saada anduritelt GPS-andmeid ja salvestada need pilveserverita koodi abil salvestuskonteinerisse. Nüüd saate teada, kuidas neid punkte Azure’i kaardil visualiseerida. Õpite looma veebilehele kaarti, tutvute GeoJSON-i andmevorminguga ja saate teada, kuidas selle abil kõik kogutud GPS-punktid kaardile kanda.

Selles õppetunnis käsitleme järgmist:

* [Mis on andmete visualiseerimine](#what-is-data-visualization)
* [Kaarditeenused](#map-services)
* [Azure Mapsi ressursi loomine](#create-an-azure-maps-resource)
* [Kaardi kuvamine veebilehel](#show-a-map-on-a-web-page)
* [GeoJSON-vorming](#the-geojson-format)
* [GPS-andmete kaardile kandmine GeoJSON-i abil](#plot-gps-data-on-a-map-using-geojson)

> 💁 Selles õppetunnis läheb vaja vähesel määral HTML-i ja JavaScripti. Kui soovite HTML-i ja JavaScripti abil veebiarenduse kohta rohkem teada saada, vaadake kursust [Veebiarendus algajatele](https://github.com/microsoft/Web-Dev-For-Beginners).

## Mis on andmete visualiseerimine

Andmete visualiseerimine tähendab, nagu nimigi ütleb, andmete esitamist viisil, mis muudab nende mõistmise inimestele lihtsamaks. Tavaliselt seostatakse seda diagrammide ja graafikutega, kuid see hõlmab kõiki andmete piltlikult esitamise viise, mis aitavad inimestel andmeid paremini mõista ja nende põhjal otsuseid teha.

Lihtsa näitena: farmiprojektis salvestasite mulla niiskusnäite. 1. juunil 2021 iga tunni järel kogutud mulla niiskusandmete tabel võiks välja näha näiteks selline:

| Kuupäev             | Näit |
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

Inimesel võib olla keeruline neid andmeid mõista. See on tähenduseta arvude rägastik. Esimese sammuna saab andmeid visualiseerida joondiagrammina:

![Ülaltoodud andmete joondiagramm](../../../../../translated_images/et/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Seda saab veelgi täiendada joonega, mis näitab, millal automaatne kastmissüsteem 450-se mulla niiskusnäidu juures sisse lülitus:

![Mulla niiskuse joondiagramm joonega 450 juures](../../../../../translated_images/et/chart-soil-moisture-relay.fbb391236d34a64d.webp)

See diagramm näitab kiiresti nii mulla niiskustaset kui ka punkte, milles kastmissüsteem sisse lülitus.

Diagrammid pole ainsad andmete visualiseerimise vahendid. Ilma jälgivad IoT-seadmed võivad kasutada veebi- või mobiilirakendusi, mis esitavad ilmastikuolusid sümbolite abil, näiteks pilves ilma puhul pilve ja vihmase ilma puhul vihmapilvega. Andmete visualiseerimiseks on tohutult palju võimalusi – mõned on tõsised, mõned lõbusad.

✅ Mõelge, kuidas olete näinud andmeid visualiseerituna. Millised viisid on olnud kõige selgemad ja aidanud teil kõige kiiremini otsuseid teha?

Parimad visualiseeringud aitavad inimestel kiiresti otsuseid teha. Näiteks on keeruline töödelda tervet seina tööstusmasinate näitude mõõdikuid, kuid tõrke korral vilkuv punane tuli aitab inimesel otsuse langetada. Mõnikord on parim visualiseering vilkuv tuli!

GPS-andmetega töötades võib kõige selgem viis nende visualiseerimiseks olla andmete kaardile kandmine. Näiteks võib tarneautosid näitav kaart aidata töötlemistehase töötajatel näha, millal autod kohale jõuavad. Kui kaardil ei kuvata ainult autode asukohti, vaid antakse ka aimu nende sisust, saavad tehase töötajad vastavalt valmistuda: kui läheduses on külmutusauto, teavad nad külmikus ruumi teha.

## Kaarditeenused

Kaartidega töötamine on huvitav ettevõtmine ja valida on palju võimalusi, näiteks Bing Maps, Leaflet, Open Street Maps ja Google Maps. Selles õppetunnis saate teada, kuidas kasutada [Azure Mapsi](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) ja kuvada selle abil oma GPS-andmeid.

![Azure Mapsi logo](../../../../../translated_images/et/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps on „georuumiliste teenuste ja SDK-de kogum, mis kasutab värskeid kaardiandmeid, et pakkuda veebi- ja mobiilirakendustele geograafilist konteksti”. Arendajatele pakutakse tööriistu kaunite interaktiivsete kaartide loomiseks, millega saab näiteks soovitada liiklusmarsruute, anda teavet liiklusjuhtumite kohta, pakkuda siseruumides navigeerimist ja otsinguvõimalusi ning kuvada kõrgusandmeid, ilmateenuseid ja muud.

✅ Katsetage mõningaid [kaardistamise koodinäiteid](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Kaarte saab kuvada tühja lõuendi, plaatide, satelliidipiltide, teede pealejoonistusega satelliidipiltide, eri tüüpi halltoonides kaartide, kõrgust kujutava varjutatud reljeefiga kaartide, öövaatekaartide ja suure kontrastsusega kaartidena. Saate kaartidel reaalajas uuendusi kuvada, kui integreerite need teenusega [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Saate kaartide käitumist ja välimust juhtida, lubades eri juhtelemente, mis panevad kaardi reageerima näiteks näpistamisele, lohistamisele ja klõpsamisele. Kaardi välimuse juhtimiseks saate lisada kihte, mis sisaldavad mulle, jooni, hulknurki, soojuskaarte ja muud. Kaardi stiil sõltub valitud SDK-st.

Azure Mapsi API-dele pääsete juurde, kasutades selle [REST API-t](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), selle [Web SDK-d](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)või mobiilirakenduse loomisel selle [Android SDK-d](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Selles õppetunnis kasutate veebi SDK-d kaardi joonistamiseks ja anduri GPS-asukohtade teekonna kuvamiseks.

## Azure Mapsi ressursi loomine

Esimene samm on Azure Mapsi konto loomine.

### Ülesanne – Azure Mapsi ressursi loomine

1. Käivitage terminalis või käsuviibas järgmine käsk, et luua Azure Mapsi ressurss oma `gps-sensor` ressursirühmas:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    See loob Azure Mapsi ressursi nimega `gps-sensor`. Kasutatav hinnatase on `S1`, mis on tasuline hinnatase, mis hõlmab mitmesuguseid funktsioone, kuid pakub ka heldelt tasuta päringuid.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Kaardirressursi jaoks on vaja API-võtit. Kasutage selle hankimiseks järgmist käsku:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Kopeerige `PrimaryKey` väärtus.

## Kaardi kuvamine veebilehel

Nüüd saate astuda järgmise sammu ja kuvada kaardi veebilehel. Kasutame ainult ühte `html` faili teie väikese veebirakenduse jaoks; pidage meeles, et tootmiskeskkonnas või meeskonnatöös koosneb veebirakendus tõenäoliselt rohkematest osadest!

### Ülesanne – kaardi kuvamine veebilehel

1. Looge oma arvutis mõnda kausta fail nimega index.html. Lisage kaardi jaoks HTML-märgistus:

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

    Kaart laaditakse elementi `myMap` `div`. Mõne stiiliga saab selle panna katma kogu lehe laiuse ja kõrguse.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Lisage avava `<head>` sildi alla väline laaditabel kaardi kuvamise juhtimiseks ja Web SDK väline skript selle käitumise haldamiseks:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    See laaditabel sisaldab kaardi välimuse sätteid ja skriptifail sisaldab kaardi laadimiseks vajalikku koodi. Selle koodi lisamine sarnaneb C++ päisefailide lisamise või Pythoni moodulite importimisega.

1. Lisage selle skripti alla kaardi käivitamiseks skriptiplokk.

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

    Asendage `<subscription_key>` oma Azure Mapsi konto API-võtmega.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/et/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Veebirakendustega kohapeal töötamiseks on parem paigaldada [http-server](https://www.npmjs.com/package/http-server). Vaja läheb [node.js](https://nodejs.org/) ja [npm-i](https://www.npmjs.com/) peate olema need tööriistad installinud, enne kui saate liikuda oma `index.html` faili asukohta ja sisestada käsu `http-server`. Veebirakendus avaneb kohalikus veebiserveris [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON-vorming

Nüüd, kui veebirakendus on valmis ja kaart kuvatakse, peate hankima salvestuskontolt GPS-andmed ning kuvama need kaardi peal markerite kihina. Enne seda vaatame [GeoJSON-i](https://wikipedia.org/wiki/GeoJSON) vormingut, mida Azure Maps nõuab.

[GeoJSON](https://geojson.org/) on avatud standardil põhinev JSON-i spetsifikatsioon, mille erivorming on mõeldud geograafiliste andmete käsitlemiseks. Saate sellega tutvuda, katsetades näidisandmeid veebisaidil [geojson.io](https://geojson.io), mis on ka kasulik tööriist GeoJSON-failide silumiseks.

GeoJSON-i näidisandmed näevad välja sellised:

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

Eriti huvitav on see, kuidas andmed on pesastatud kui `Feature` objektis `FeatureCollection`Sellest objektist leiab `geometry` koos `coordinates` mis näitab laius- ja pikkuskraadi.

✅ GeoJSON-i koostamisel pöörake tähelepanu objektis väärtuste järjekorrale: `latitude` ja `longitude` vastasel juhul ei ilmu teie punktid õigesse kohta! GeoJSON eeldab punktide puhul andmete järjekorda `lon,lat` mitte `lat,lon`.

`Geometry` võib olla eri tüüpi, näiteks üks punkt või hulknurk. Selles näites on tegemist punktiga, mille kaks koordinaati on pikkus- ja laiuskraad.

✅ Azure Maps toetab standardset GeoJSON-i ja ka mõningaid [täiustatud funktsioone](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , sealhulgas ringide ja muude geomeetriliste kujundite joonistamist.

## GPS-andmete kaardile kandmine GeoJSON-i abil

Nüüd saate kasutada eelmises õppetunnis loodud salvestusruumi andmeid. Meeldetuletuseks: need on salvestatud plobsalvestuses mitme failina, seega peate failid alla laadima ja läbi töötlema, et Azure Maps saaks andmeid kasutada.

### Ülesanne – salvestusruumi seadistamine veebilehelt juurdepääsetavaks

Kui teete andmete toomiseks salvestusruumi päringu, võite üllatusega märgata, et brauseri konsoolis kuvatakse tõrkeid. Selle põhjuseks on see, et peate määrama õigused [CORS-i](https://developer.mozilla.org/docs/Web/HTTP/CORS) jaoks selles salvestusruumis, et välised veebirakendused saaksid selle andmeid lugeda.

> 🎓 CORS on lühend väljendist „Cross-Origin Resource Sharing” (ressursside jagamine eri päritoluga allikate vahel) ning turvalisuse huvides tuleb see Azure’is tavaliselt selgesõnaliselt seadistada. See takistab ootamatutel veebisaitidel teie andmetele juurde pääsemast.

1. CORS-i lubamiseks käivitage järgmine käsk:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Asendage `<storage_name>` oma salvestuskonto nimega. Asendage `<key1>` oma salvestuskonto võtmega.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Ülesanne – GPS-andmete laadimine salvestusruumist

1. Asendage kogu `init` funktsiooni sisu järgmise koodiga:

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

    Asendage `<storage_name>` oma salvestuskonto nimega. Asendage `<subscription_key>` oma Azure Mapsi konto API-võtmega.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Lisage `loadJSON` funktsioon oma skriptiplokki, allapoole `init` funktsiooni:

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

    Toomisrutiin kutsub selle funktsiooni välja, et JSON-andmeid parsida ja teisendada need GeoJSON-vormingus loetavateks pikkus- ja laiuskraadide koordinaatideks.
    Pärast parsimist määratakse andmed GeoJSON-i `Feature`osana. Kaart lähtestatakse ja andmetega tähistatud teekonna ümber ilmuvad väikesed ringid:

1. Laadige HTML-leht brauseris. See laadib kaardi, seejärel kõik GPS-andmed salvestusruumist ning kuvab need kaardil.

    ![Seattle’i lähedal asuva Saint Edwardi looduspargi kaart, millel on ringidega tähistatud rada ümber pargi serva](../../../../../translated_images/et/map-path.896832e72dc696ff.webp)

> 💁 Selle koodi leiate [koodi](../../../../../3-transport/lessons/3-visualize-location-data/code) kaustast.

---

## 🚀 Väljakutse

Staatilisi andmeid on tore kaardil markeritena kuvada. Kas saate seda veebirakendust täiendada, lisades animatsiooni ja kuvades markerite liikumisteekonna aja jooksul, kasutades ajatemplitega JSON-faile? Siin on [mõned näited](https://azuremapscodesamples.azurewebsites.net/) animatsiooni kasutamise kohta kaartidel.

## Loengujärgne test

[Loengujärgne test](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Kordamine ja iseseisev õpe

Azure Maps on eriti kasulik IoT-seadmetega töötamisel.

* Uurige mõnda kasutusvõimalust [Microsoft Docsi Azure Mapsi dokumentatsioonis](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Täiendage oma teadmisi kaartide koostamise ja teekonnapunktide kohta, läbides [Microsoft Learni iseseisva õppe mooduli „Azure Mapsi abil esimese marsruudi leidmise rakenduse loomine”](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Kodutöö

[Rakenduse juurutamine](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->