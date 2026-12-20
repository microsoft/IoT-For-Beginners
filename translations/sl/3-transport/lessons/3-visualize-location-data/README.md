# Vizualizacija lokacijskih podatkov

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-13.a259db1485021be7.webp)

> Sketchnot je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta videoposnetek ponuja pregled storitve Azure Maps z IoT, ki jo bomo obravnavali v tej lekciji.

[![Azure Maps – Microsoftova lokacijska platforma za podjetja v oblaku Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Uvod

V prejšnji lekciji ste se naučili, kako podatke GPS s senzorjev s strežniško kodo shraniti v vsebnik v oblaku. Zdaj boste spoznali, kako te točke prikazati na zemljevidu Azure. Naučili se boste ustvariti zemljevid na spletni strani, spoznali obliko zapisa GeoJSON in izvedeli, kako jo uporabiti za prikaz vseh zbranih točk GPS na zemljevidu.

V tej lekciji bomo obravnavali:

* [Kaj je vizualizacija podatkov](#what-is-data-visualization)
* [Kartografske storitve](#map-services)
* [Ustvarjanje vira Azure Maps](#create-an-azure-maps-resource)
* [Prikaz zemljevida na spletni strani](#show-a-map-on-a-web-page)
* [Oblika zapisa GeoJSON](#the-geojson-format)
* [Prikaz podatkov GPS na zemljevidu z uporabo GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Ta lekcija bo vključevala manjšo količino HTML-ja in JavaScripta. Če želite izvedeti več o spletnem razvoju z uporabo HTML-ja in JavaScripta, si oglejte [Spletni razvoj za začetnike](https://github.com/microsoft/Web-Dev-For-Beginners).

## Kaj je vizualizacija podatkov

Vizualizacija podatkov, kot pove že ime, pomeni prikazovanje podatkov na načine, ki jih ljudje lažje razumejo. Običajno jo povezujemo z diagrami in grafi, vendar gre za vsak slikovni prikaz podatkov, ki ljudem pomaga podatke bolje razumeti in se na njihovi podlagi odločati.

Preprost primer: v projektu o kmetiji ste zajemali podatke o vlažnosti tal. Tabela podatkov o vlažnosti tal, zajetih vsako uro 1. junija 2021, bi lahko bila videti takole:

| Datum             | Meritev |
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

Človek te podatke težko razume. Gre za kup številk brez kakršnega koli pomena. Prvi korak pri vizualizaciji teh podatkov je lahko njihov prikaz v črtnem grafikonu:

![Črtni grafikon zgornjih podatkov](../../../../../translated_images/sl/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Grafikon lahko še izboljšamo tako, da dodamo črto, ki označuje, kdaj se je samodejni namakalni sistem vklopil pri meritvi vlažnosti tal 450:

![Črtni grafikon vlažnosti tal s črto pri vrednosti 450](../../../../../translated_images/sl/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Ta grafikon hitro pokaže ne le ravni vlažnosti tal, temveč tudi točke, pri katerih se je namakalni sistem vklopil.

Grafikoni niso edino orodje za vizualizacijo podatkov. Naprave IoT, ki spremljajo vreme, imajo lahko spletne ali mobilne aplikacije za prikaz vremenskih razmer s simboli, na primer oblakom za oblačne dni, deževnim oblakom za deževne dni in tako naprej. Podatke je mogoče vizualizirati na ogromno načinov; nekateri so resni, drugi zabavni.

✅ Razmislite, na katere načine ste že videli vizualizirane podatke. Kateri načini so bili najjasnejši in so vam omogočili najhitrejše sprejemanje odločitev?

Najboljše vizualizacije ljudem omogočajo hitro sprejemanje odločitev. Težko je na primer razbrati stanje iz cele vrste merilnikov, ki prikazujejo najrazličnejše odčitke industrijskih strojev, medtem ko utripajoča rdeča lučka ob okvari človeku omogoča hitro odločitev. Včasih je najboljša vizualizacija utripajoča lučka!

Pri delu s podatki GPS je lahko najjasnejši prikaz podatkov na zemljevidu. Zemljevid, na katerem so na primer prikazani dostavni tovornjaki, lahko zaposlenim v predelovalnem obratu pomaga ugotoviti, kdaj bodo tovornjaki prispeli. Če zemljevid ne prikazuje le tovornjakov na njihovih trenutnih lokacijah, temveč tudi vsebino tovornjakov, lahko zaposleni v obratu ustrezno načrtujejo – če vidijo, da je hladilni tovornjak v bližini, vedo, da morajo pripraviti prostor v hladilnici.

## Kartografske storitve

Delo z zemljevidi je zanimivo, na voljo pa jih je veliko, na primer Bing Maps, Leaflet, Open Street Maps in Google Maps. V tej lekciji boste spoznali [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) in izvedeli, kako lahko prikazujejo vaše podatke GPS.

![Logotip Azure Maps](../../../../../translated_images/sl/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps je »zbirka geoprostorskih storitev in SDK-jev, ki uporabljajo posodobljene kartografske podatke za zagotavljanje geografskega konteksta spletnim in mobilnim aplikacijam«. Razvijalcem so na voljo orodja za ustvarjanje privlačnih interaktivnih zemljevidov, ki lahko na primer predlagajo prometne poti, prikazujejo informacije o prometnih nesrečah, omogočajo notranjo navigacijo in iskanje ter ponujajo podatke o nadmorski višini, vremenske storitve in še več.

✅ Preizkusite nekaj [primerov kode za zemljevide](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Zemljevide lahko prikažete kot prazno platno, ploščice, satelitske posnetke, satelitske posnetke s prekritimi cestami, različne vrste sivinskih zemljevidov, zemljevide s senčenim reliefom za prikaz nadmorske višine, zemljevide z nočnim prikazom in zemljevide z visokim kontrastom. Zemljevide lahko posodabljate v realnem času, če jih povežete z [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Vedenje in videz zemljevidov lahko nadzorujete tako, da omogočite različne kontrolnike, ki se odzivajo na dogodke, kot so ščipanje, vlečenje in klikanje. Videz zemljevida lahko prilagodite z dodajanjem slojev z mehurčki, črtami, mnogokotniki, toplotnimi zemljevidi in še več. Izbira sloga zemljevida je odvisna od izbranega SDK-ja.

Do API-jev Azure Maps lahko dostopate prek [REST API-ja](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), prek [Web SDK-ja](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ali, če razvijate mobilno aplikacijo, prek [Android SDK-ja](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

V tej lekciji boste uporabili spletni SDK za risanje zemljevida in prikaz poti, ki jo je opravil senzor glede na lokacijo GPS.

## Ustvarjanje vira Azure Maps

Najprej ustvarite račun Azure Maps.

### Naloga – ustvarite vir Azure Maps

1. V terminalu ali ukaznem pozivu zaženite naslednji ukaz, da ustvarite vir Azure Maps v svoji `gps-sensor` skupini virov:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    S tem boste ustvarili vir Azure Maps z imenom `gps-sensor`. Uporabljena raven je `S1`, ki je plačljiva raven z naborom funkcij in velikodušnim številom brezplačnih klicev.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Za vir zemljevidov potrebujete ključ API. Pridobite ga z naslednjim ukazom:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Kopirajte `PrimaryKey` vrednost.

## Prikaz zemljevida na spletni strani

Zdaj lahko naredite naslednji korak in prikažete zemljevid na spletni strani. Uporabili bomo samo eno `html` datoteko za vašo majhno spletno aplikacijo; ne pozabite pa, da ima spletna aplikacija v produkcijskem ali skupinskem okolju najverjetneje več sestavnih delov!

### Naloga – prikažite zemljevid na spletni strani

1. Ustvarite datoteko index.html v mapi nekje v lokalnem računalniku. Dodajte oznake HTML za prikaz zemljevida:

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

    Zemljevid se bo naložil v element `myMap` `div`. Nekaj slogov omogoča, da se razteza čez celotno širino in višino strani.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Pod začetno oznako `<head>` dodajte zunanjo slogovno datoteko za nadzor prikaza zemljevida in zunanji skript iz Web SDK-ja za upravljanje njegovega delovanja:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Ta slogovna datoteka vsebuje nastavitve videza zemljevida, skriptna datoteka pa kodo za nalaganje zemljevida. Dodajanje te kode je podobno vključevanju datotek glave C++ ali uvažanju modulov Python.

1. Pod ta skript dodajte blok skripta za zagon zemljevida.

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

    Zamenjajte `<subscription_key>` s ključem API za svoj račun Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/sl/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Boljši način za lokalno delo s spletnimi aplikacijami je namestitev [http-server](https://www.npmjs.com/package/http-server). Potrebovali boste [node.js](https://nodejs.org/) in [npm](https://www.npmjs.com/) nameščena, preden boste lahko uporabili to orodje. Ko so ta orodja nameščena, se lahko pomaknete do lokacije svoje datoteke `index.html` in vnesete `http-server`. Spletna aplikacija se bo odprla na lokalnem spletnem strežniku [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Oblika zapisa GeoJSON

Zdaj, ko je spletna aplikacija pripravljena in prikazuje zemljevid, morate iz računa za shranjevanje pridobiti podatke GPS in jih prikazati kot sloj oznak na zemljevidu. Preden to storimo, si oglejmo obliko zapisa [GeoJSON](https://wikipedia.org/wiki/GeoJSON) , ki jo zahteva Azure Maps.

[GeoJSON](https://geojson.org/) je odprta standardna specifikacija JSON s posebnim oblikovanjem za obravnavo geografskih podatkov. Spoznate jo lahko tako, da preizkusite vzorčne podatke na spletnem mestu [geojson.io](https://geojson.io), ki je uporabno tudi za razhroščevanje datotek GeoJSON.

Vzorčni podatki GeoJSON so videti takole:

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

Posebej zanimiv je način gnezdenja podatkov kot objekta `Feature` znotraj objekta `FeatureCollection`. V tem objektu so `geometry` z `coordinates` ki označujejo zemljepisno širino in dolžino.

✅ Pri sestavljanju geoJSON bodite pozorni na vrstni red `latitude` in `longitude` v objektu, sicer se točke ne bodo prikazale na pravem mestu! GeoJSON pričakuje, da so podatki za točke podani v vrstnem redu `lon,lat` in ne v vrstnem redu `lat,lon`.

`Geometry` ima lahko različne tipe, kot sta posamezna točka ali mnogokotnik. V tem primeru gre za točko z dvema določenima koordinatama: zemljepisno dolžino in zemljepisno širino.

✅ Azure Maps podpira standardni GeoJSON in nekatere [razširjene funkcije](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , vključno z možnostjo risanja krogov in drugih geometrijskih likov.

## Prikaz podatkov GPS na zemljevidu z uporabo GeoJSON

Zdaj ste pripravljeni na uporabo podatkov iz shrambe, ki ste jo ustvarili v prejšnji lekciji. Za osvežitev spomina: podatki so shranjeni v več datotekah v shrambi blobov, zato boste morali datoteke pridobiti in jih razčleniti, da jih bo Azure Maps lahko uporabil.

### Naloga – konfigurirajte shrambo za dostop s spletne strani

Če pokličete svojo shrambo, da pridobite podatke, boste morda presenečeni, ko boste v konzoli brskalnika opazili napake. To je zato, ker morate nastaviti dovoljenja za [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) v tej shrambi, da zunanjim spletnim aplikacijam omogočite branje njenih podatkov.

> 🎓 CORS je kratica za »Cross-Origin Resource Sharing« (deljenje virov med različnimi izvori) in ga je v Azure običajno treba izrecno nastaviti iz varnostnih razlogov. Tako preprečite, da bi spletna mesta, ki jim ne zaupate, dostopala do vaših podatkov.

1. Zaženite naslednji ukaz, da omogočite CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Zamenjajte `<storage_name>` z imenom računa za shranjevanje. Zamenjajte `<key1>` s ključem računa za shranjevanje.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Naloga – nalaganje podatkov GPS iz shrambe

1. Zamenjajte celotno vsebino funkcije `init` z naslednjo kodo:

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

    Zamenjajte `<storage_name>` z imenom računa za shranjevanje. Zamenjajte `<subscription_key>` s ključem API za račun Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Dodajte `loadJSON` funkcijo v blok skripta, pod funkcijo `init` :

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

    To funkcijo priklicuje rutina fetch, da razčleni podatke JSON in jih pretvori v obliko geoJSON z zemljepisno dolžino in širino.
    Ko so podatki razčlenjeni, se nastavijo kot del geoJSON `Feature`. Zemljevid se bo inicializiral in ob poti, ki jo prikazujejo vaši podatki, se bodo pojavili majhni mehurčki:

1. Odprite stran HTML v brskalniku. Naložil se bo zemljevid, nato pa se bodo iz shrambe naložili vsi podatki GPS in prikazali na zemljevidu.

    ![Zemljevid državnega parka Saint Edward blizu Seattla, s krogi, ki prikazujejo pot ob robu parka](../../../../../translated_images/sl/map-path.896832e72dc696ff.webp)

> 💁 To kodo najdete v mapi [s kodo](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Izziv

Prikaz statičnih podatkov na zemljevidu kot oznak je koristen. Ali lahko izboljšate to spletno aplikacijo tako, da dodate animacijo in prikažete pot oznak skozi čas z uporabo datotek JSON s časovnimi žigi? Tukaj je [nekaj primerov](https://azuremapscodesamples.azurewebsites.net/) uporabe animacij na zemljevidih.

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Pregled in samostojno učenje

Azure Maps je še posebej uporaben za delo z napravami IoT.

* Raziščite nekaj načinov uporabe v [dokumentaciji za Azure Maps na Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Poglobite svoje znanje o izdelavi zemljevidov in točkah poti z modulom [Ustvarite svojo prvo aplikacijo za iskanje poti z Azure Maps – modul za samostojno učenje na Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Naloga

[Namestite svojo aplikacijo](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->