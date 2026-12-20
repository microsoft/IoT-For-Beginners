# Sijaintitietojen visualisointi

![Yleiskatsaus tämän oppitunnin sisältöön sketchnote-kuvana](../../../../../translated_images/fi/lesson-13.a259db1485021be7.webp)

> Sketchnoten tekijä [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

Tällä videolla esitellään Azure Maps ja IoT -palvelu, jota käsitellään tällä oppitunnilla.

[![Azure Maps – Microsoft Azuren yritystason sijaintialusta](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Katso video napsauttamalla yllä olevaa kuvaa

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Johdanto

Edellisellä oppitunnilla opit hakemaan antureistasi GPS-tietoja ja tallentamaan ne pilveen tallennussäilöön palvelimettoman koodin avulla. Nyt opit visualisoimaan nämä sijainnit Azure-kartalla. Opit luomaan kartan verkkosivulle, tutustut GeoJSON-tietomuotoon ja siihen, miten sen avulla voit piirtää kaikki kerätyt GPS-pisteet kartallesi.

Tällä oppitunnilla käsittelemme seuraavia aiheita:

* [Mitä datan visualisointi tarkoittaa](#what-is-data-visualization)
* [Karttapalvelut](#map-services)
* [Azure Maps -resurssin luominen](#create-an-azure-maps-resource)
* [Kartan näyttäminen verkkosivulla](#show-a-map-on-a-web-page)
* [GeoJSON-muoto](#the-geojson-format)
* [GPS-tietojen piirtäminen kartalle GeoJSON-muodon avulla](#plot-gps-data-on-a-map-using-geojson)

> 💁 Tällä oppitunnilla käytetään hieman HTML:ää ja JavaScriptiä. Jos haluat oppia lisää verkkokehityksestä HTML:n ja JavaScriptin avulla, tutustu seuraavaan: [Verkkokehitystä aloittelijoille](https://github.com/microsoft/Web-Dev-For-Beginners).

## Mitä datan visualisointi tarkoittaa

Datan visualisoinnissa nimensä mukaisesti esitetään dataa tavoilla, jotka helpottavat ihmisten ymmärrystä. Siihen yhdistetään yleensä kaaviot ja diagrammit, mutta se voi olla mikä tahansa kuvallinen esitys, joka auttaa ihmisiä paitsi ymmärtämään dataa paremmin myös tekemään päätöksiä.

Yksinkertainen esimerkki: aiemmassa maatilaprojektissa tallensit maaperän kosteuslukemia. Taulukko 1. kesäkuuta 2021 tunnin välein kerätyistä maaperän kosteustiedoista voisi näyttää esimerkiksi tältä:

| Päivämäärä             | Lukema |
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

Ihmisen voi olla vaikea hahmottaa näitä tietoja. Numerot muodostavat merkityksettömältä vaikuttavan seinämän. Ensimmäiseksi tiedot voidaan visualisoida piirtämällä ne viivakaavioon:

![Viivakaavio yllä olevista tiedoista](../../../../../translated_images/fi/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Kaaviota voidaan parantaa lisäämällä siihen viiva, joka osoittaa, milloin automaattinen kastelujärjestelmä käynnistyi maaperän kosteuslukeman ollessa 450:

![Maaperän kosteuden viivakaavio, johon on lisätty viiva kohdalle 450](../../../../../translated_images/fi/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Tästä kaaviosta näkee nopeasti maaperän kosteustasojen lisäksi myös ne kohdat, joissa kastelujärjestelmä käynnistyi.

Kaaviot eivät ole ainoa tapa visualisoida tietoja. Säätä seuraavilla IoT-laitteilla voi olla verkko- tai mobiilisovelluksia, jotka visualisoivat sääolosuhteita symboleilla, kuten pilvellä pilvisinä päivinä ja sadepilvellä sateisina päivinä. Tietojen visualisointiin on valtavasti tapoja: monet niistä ovat vakavia, jotkin hauskoja.

✅ Mieti, millä tavoin olet nähnyt tietoja visualisoitavan. Mitkä menetelmät ovat olleet selkeimpiä ja auttaneet sinua tekemään päätöksiä nopeimmin?

Parhaat visualisoinnit auttavat ihmisiä tekemään päätöksiä nopeasti. Esimerkiksi teollisuuskoneiden kaikenlaisia lukemia näyttävien mittarien seinämää on vaikea tulkita, mutta vilkkuva punainen valo vikatilanteessa auttaa ihmistä tekemään päätöksen. Joskus paras visualisointi on vilkkuva valo!

GPS-tietojen kohdalla selkein visualisointitapa voi olla niiden piirtäminen kartalle. Esimerkiksi jakeluautot näyttävä kartta auttaa käsittelylaitoksen työntekijöitä näkemään, milloin autot saapuvat. Jos kartassa näkyy muutakin kuin autojen sijainti, esimerkiksi niiden kuormat, työntekijät voivat suunnitella toimintansa sen mukaan. Jos he näkevät lähellä kylmäkuljetusauton, he tietävät valmistella sille tilaa kylmähuoneessa.

## Karttapalvelut

Karttojen parissa työskentely on kiinnostavaa, ja tarjolla on monia vaihtoehtoja, kuten Bing Maps, Leaflet, Open Street Maps ja Google Maps. Tällä oppitunnilla tutustut palveluun [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) ja siihen, miten sen avulla voidaan näyttää GPS-tietoja.

![Azure Maps -logo](../../../../../translated_images/fi/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps on ”kokoelma paikkatietopalveluja ja SDK-paketteja, jotka käyttävät ajantasaisia karttatietoja ja tarjoavat maantieteellistä kontekstia verkko- ja mobiilisovelluksille”. Kehittäjille tarjotaan työkaluja kauniiden ja vuorovaikutteisten karttojen luomiseen. Niillä voidaan esimerkiksi ehdottaa reittejä liikennetilanteen perusteella, antaa tietoja liikenneonnettomuuksista, tarjota sisätilanavigointia, hakutoimintoja, korkeustietoja ja sääpalveluja sekä paljon muuta.

✅ Kokeile joitakin [karttakoodiesimerkkejä](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Kartat voidaan näyttää tyhjänä pohjana, ruutukarttana, satelliittikuvina, satelliittikuvina, joiden päällä näkyvät tiet, erilaisina harmaasävytyylisinä karttoina, korkeuseroja korostavina varjostettuina karttoina, yökuvakarttoina tai erittäin kontrastisina karttoina. Voit saada karttoihisi reaaliaikaisia päivityksiä integroimalla ne seuraavaan palveluun: [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Voit hallita karttojesi toimintaa ja ulkoasua ottamalla käyttöön erilaisia säätimiä, joiden avulla kartta reagoi esimerkiksi nipistys-, raahaus- ja napsautustapahtumiin. Voit muokata kartan ulkoasua lisäämällä tasoja, kuten kuplia, viivoja, monikulmioita ja lämpökarttoja. Käyttämäsi karttatyyli riippuu SDK-valinnastasi.

Voit käyttää Azure Mapsin ohjelmointirajapintoja hyödyntämällä sen [REST-rajapintaa](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), sen [Web SDK:ta](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), tai jos kehität mobiilisovellusta, sen [Android SDK:ta](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Tällä oppitunnilla piirrät kartan ja näytät anturisi GPS-sijainnin reitin verkko-SDK:n avulla.

## Azure Maps -resurssin luominen

Ensimmäiseksi luodaan Azure Maps -tili.

### Tehtävä – Azure Maps -resurssin luominen

1. Suorita seuraava komento päätteessäsi tai komentokehotteessa luodaksesi Azure Maps -resurssin `gps-sensor` resurssiryhmääsi:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Tämä luo Azure Maps -resurssin nimeltä `gps-sensor`. Käytössä oleva palvelutaso on `S1`, joka on maksullinen taso ja sisältää useita ominaisuuksia sekä runsaasti maksuttomia kutsuja.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Tarvitset karttaresurssin API-avaimen. Hae tämä avain seuraavalla komennolla:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Kopioi talteen `PrimaryKey` arvo.

## Kartan näyttäminen verkkosivulla

Seuraavaksi voit näyttää kartan verkkosivulla. Käytämme vain yhtä `html` tiedostoa pientä verkkosovellustasi varten. Muista, että tuotantoympäristössä tai tiimityössä verkkosovelluksessasi on todennäköisesti enemmän osia.!

### Tehtävä – kartan näyttäminen verkkosivulla

1. Luo paikalliselle tietokoneellesi johonkin kansioon index.html-niminen tiedosto. Lisää siihen HTML-merkintä, joka sisältää kartan:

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

    Kartta ladataan kohteeseen `myMap` `div`. Muutamalla tyylimäärityksellä se saadaan kattamaan sivun leveys ja korkeus.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Avaavan `<head>` tunnisteen alle lisää ulkoinen tyylitiedosto kartan ulkoasun hallintaan ja Web SDK:n ulkoinen komentosarjatiedosto sen toiminnan ohjaamiseen:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Tämä tyylitiedosto sisältää kartan ulkoasuasetukset, ja komentosarjatiedosto sisältää kartan lataamiseen tarvittavan koodin. Tämän koodin lisääminen vastaa C++-otsikkotiedostojen sisällyttämistä tai Python-moduulien tuomista.

1. Lisää komentosarjan alle komentosarjalohko, joka käynnistää kartan.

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

    Korvaa `<subscription_key>` Azure Maps -tilisi API-avaimella.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/fi/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Verkkosovellusten paikalliseen kehittämiseen on kätevämpikin tapa: asenna [http-server](https://www.npmjs.com/package/http-server). Tarvitset [node.js](https://nodejs.org/) ja [npm](https://www.npmjs.com/) asennettuina ennen tämän työkalun käyttöä. Kun nämä työkalut on asennettu, voit siirtyä kansioon, jossa `index.html` tiedostosi sijaitsee, ja kirjoittaa komennon `http-server`. Verkkosovellus avautuu paikallisella verkkopalvelimella [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON-muoto

Nyt kun verkkosovelluksesi on valmis ja kartta näkyy, sinun on haettava GPS-tiedot tallennustilistäsi ja näytettävä ne kartan päällä merkkeinä. Ennen sitä tutustutaan seuraavaksi tarvittavaan [GeoJSON](https://wikipedia.org/wiki/GeoJSON) muotoon, jota Azure Maps edellyttää.

[GeoJSON](https://geojson.org/) on avoin JSON-standardi, jossa on erityinen muotoilu maantieteellisten tietojen käsittelyä varten. Voit tutustua siihen kokeilemalla esimerkkitietoja palvelussa [geojson.io](https://geojson.io), joka on myös kätevä työkalu GeoJSON-tiedostojen virheiden etsimiseen.

Esimerkkimuotoiset GeoJSON-tiedot näyttävät tältä:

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

Erityisen kiinnostavaa on tietojen sisäkkäinen rakenne: tiedot ovat `Feature` sisällä `FeatureCollection`. Tästä objektista löytyy `geometry` ja `coordinates` osoittavat leveys- ja pituusasteen.

✅ Kun rakennat geoJSON-tietoja, kiinnitä huomiota objektissa käytettyyn järjestykseen `latitude` ja `longitude` , tai pisteet eivät näy oikeissa paikoissa! GeoJSON edellyttää, että pisteiden tiedot annetaan järjestyksessä `lon,lat` pisteissä, ei `lat,lon`.

`Geometry` voi olla eri tyyppejä, esimerkiksi yksittäinen piste tai monikulmio. Tässä esimerkissä kyseessä on piste, jonka kaksi koordinaattia ovat pituusaste ja leveysaste.

✅ Azure Maps tukee GeoJSON-standardia sekä joitakin [laajennettuja ominaisuuksia](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , kuten ympyröiden ja muiden geometristen muotojen piirtämistä.

## GPS-tietojen piirtäminen kartalle GeoJSON-muodon avulla

Nyt voit käyttää edellisellä oppitunnilla tallennustilaan tallentamiasi tietoja. Muistutuksena: tiedot on tallennettu blob-tallennustilaan useina tiedostoina, joten sinun on noudettava ja jäsennettävä tiedostot, jotta Azure Maps voi käyttää tietoja.

### Tehtävä – tallennustilan määrittäminen verkkosivulta käytettäväksi

Jos teet tallennustilaasi kutsun tietojen hakemiseksi, saatat yllättyä selaimen konsolissa näkyvistä virheistä. Tämä johtuu siitä, että sinun on määritettävä käyttöoikeudet [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) tässä tallennustilassa, jotta ulkoiset verkkosovellukset voivat lukea sen tietoja.

> 🎓 CORS on lyhenne sanoista ”Cross-Origin Resource Sharing”, ja se on yleensä määritettävä Azureen erikseen turvallisuussyistä. Se estää sivustoja, joiden ei ole tarkoitus päästä tietoihisi, käyttämästä niitä.

1. Suorita seuraava komento ottaaksesi CORSin käyttöön:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Korvaa `<storage_name>` tallennustilisi nimellä. Korvaa `<key1>` tallennustilisi tiliavaimella.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Tehtävä – GPS-tietojen lataaminen tallennustilasta

1. Korvaa koko `init` funktion sisältö seuraavalla koodilla:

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

    Korvaa `<storage_name>` tallennustilisi nimellä. Korvaa `<subscription_key>` Azure Maps -tilisi API-avaimella.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Lisää `loadJSON` funktio komentosarjalohkoosi, `init` funktion alapuolelle:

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

    Tämä funktio käsittelee JSON-tietoja fetch-rutiinin kutsumana ja muuntaa ne geoJSON-muotoon, jossa koordinaatit tulkitaan pituus- ja leveyspiireiksi.
    Kun tiedot on jäsennetty, ne asetetaan osaksi geoJSON `Feature`. Kartta alustetaan, ja tietojen kuvaaman reitin ympärille ilmestyy pieniä kuplia:

1. Lataa HTML-sivu selaimessasi. Se lataa kartan, hakee sitten kaikki GPS-tiedot tallennustilasta ja piirtää ne kartalle.

    ![Kartta Saint Edward State Parkista lähellä Seattlea. Ympyrät näyttävät reitin puiston reunaa pitkin](../../../../../translated_images/fi/map-path.896832e72dc696ff.webp)

> 💁 Löydät tämän koodin [koodi](../../../../../3-transport/lessons/3-visualize-location-data/code) kansiosta.

---

## 🚀 Haaste

Staattisten tietojen näyttäminen kartalla merkkeinä on kätevää. Voitko kehittää tätä verkkosovellusta lisäämällä animaation, joka näyttää merkkien reitin ajan kuluessa aikaleimallisia json-tiedostoja käyttäen? Tässä on [muutamia esimerkkejä](https://azuremapscodesamples.azurewebsites.net/) animaation käyttämisestä kartoissa.

## Luennon jälkeinen tietovisa

[Luennon jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Kertaus ja itsenäinen opiskelu

Azure Maps on erityisen hyödyllinen IoT-laitteiden kanssa työskenneltäessä.

* Tutustu joihinkin käyttötapoihin [Microsoft Learnin Azure Maps -dokumentaatiossa](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Syvennä karttojen luomista ja reittipisteitä koskevaa osaamistasi [Microsoft Learnin itseopiskelumoduulissa, jossa luot ensimmäisen reitinhakusovelluksesi Azure Mapsilla](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Tehtävä

[Ota sovelluksesi käyttöön](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->