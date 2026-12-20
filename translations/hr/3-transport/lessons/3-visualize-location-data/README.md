# Vizualizacija podataka o lokaciji

![Ilustrirani pregled ove lekcije](../../../../../translated_images/hr/lesson-13.a259db1485021be7.webp)

> Ilustraciju izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ovaj video daje pregled usluge Azure Maps s IoT-om, koja će biti obrađena u ovoj lekciji.

[![Azure Maps – Microsoftova platforma za lokacijske usluge za poduzeća](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Kliknite sliku iznad da biste pogledali videozapis

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Uvod

U prethodnoj ste lekciji naučili kako dohvatiti GPS podatke sa senzora i pohraniti ih u spremnik u oblaku pomoću koda bez poslužitelja. Sada ćete otkriti kako vizualizirati te točke na karti Azure. Naučit ćete kako izraditi kartu na web-stranici, upoznati se s formatom podataka GeoJSON i saznati kako ga upotrijebiti za iscrtavanje svih prikupljenih GPS točaka na karti.

U ovoj ćemo lekciji obraditi:

* [Što je vizualizacija podataka](#what-is-data-visualization)
* [Kartografske usluge](#map-services)
* [Stvaranje resursa Azure Maps](#create-an-azure-maps-resource)
* [Prikaz karte na web-stranici](#show-a-map-on-a-web-page)
* [Format GeoJSON](#the-geojson-format)
* [Iscrtavanje GPS podataka na karti pomoću formata GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 U ovoj će lekciji biti potrebno malo HTML-a i JavaScripta. Ako želite saznati više o web-razvoju pomoću HTML-a i JavaScripta, pogledajte tečaj [Web-razvoj za početnike](https://github.com/microsoft/Web-Dev-For-Beginners).

## Što je vizualizacija podataka

Vizualizacija podataka, kao što i samo ime govori, podrazumijeva prikaz podataka na načine koji ljudima olakšavaju njihovo razumijevanje. Obično se povezuje s grafikonima i dijagramima, ali obuhvaća svaki slikovni prikaz podataka koji ljudima pomaže ne samo da ih bolje razumiju nego i da donose odluke.

Uzmimo jednostavan primjer: u projektu s poljoprivrednim gospodarstvom zabilježili ste postavke vlažnosti tla. Tablica s podacima o vlažnosti tla prikupljenima svakog sata 1. lipnja 2021. mogla bi izgledati ovako:

| Datum             | Očitanje |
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

Ljudima može biti teško razumjeti te podatke. To je hrpa brojeva bez ikakvog značenja. Kao prvi korak u vizualizaciji tih podataka možemo ih prikazati na linijskom grafikonu:

![Linijski grafikon prethodnih podataka](../../../../../translated_images/hr/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Ovaj se prikaz može dodatno poboljšati dodavanjem crte koja označava kada se automatski sustav za zalijevanje uključio pri očitanju vlažnosti tla od 450:

![Linijski grafikon vlažnosti tla s crtom na vrijednosti 450](../../../../../translated_images/hr/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Ovaj grafikon odmah pokazuje ne samo kolika je bila vlažnost tla nego i točke u kojima se uključio sustav za zalijevanje.

Grafikoni nisu jedini alat za vizualizaciju podataka. IoT uređaji koji prate vremenske prilike mogu imati web-aplikacije ili mobilne aplikacije koje prikazuju vremenske uvjete pomoću simbola, primjerice simbola oblaka za oblačne dane, kišnog oblaka za kišne dane i tako dalje. Podatke je moguće vizualizirati na bezbroj načina, neki su ozbiljni, a neki zabavni.

✅ Razmislite o načinima na koje ste vidjeli vizualizirane podatke. Koje su metode bile najjasnije i omogućile vam najbrže donošenje odluka?

Najbolje vizualizacije omogućuju ljudima brzo donošenje odluka. Primjerice, teško je obraditi sve pokazivače na ploči koji prikazuju različita očitanja industrijskih strojeva, no trepćuće crveno svjetlo koje se upali kada nešto pođe po zlu omogućuje čovjeku da donese odluku. Ponekad je trepćuće svjetlo najbolji način vizualizacije!

Pri radu s GPS podacima najjasniji prikaz može biti njihovo iscrtavanje na karti. Primjerice, karta s dostavnim kamionima može radnicima u pogonu za preradu pokazati kada će kamioni stići. Ako karta prikazuje više od samih slika kamiona na njihovim trenutačnim lokacijama i daje i predodžbu o sadržaju kamiona, radnici u pogonu mogu se pripremiti u skladu s tim – ako vide da je kamion hladnjača u blizini, znaju da trebaju osloboditi prostor u hladnjaku.

## Kartografske usluge

Rad s kartama zanimljiv je zadatak, a na raspolaganju je velik izbor usluga kao što su Bing Maps, Leaflet, Open Street Maps i Google Maps. U ovoj ćete lekciji upoznati [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) i način na koji može prikazati vaše GPS podatke.

![Logotip usluge Azure Maps](../../../../../translated_images/hr/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps je „zbirka geoprostornih usluga i SDK-ova koji upotrebljavaju aktualne kartografske podatke za pružanje geografskog konteksta web-aplikacijama i mobilnim aplikacijama”. Razvojni inženjeri dobivaju alate za izradu lijepih interaktivnih karata koje mogu, primjerice, ponuditi preporučene rute u prometu, pružiti informacije o prometnim incidentima, unutarnju navigaciju, mogućnosti pretraživanja, podatke o nadmorskoj visini i vremenske usluge.

✅ Isprobajte neke [primjere koda za karte](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Karte možete prikazivati kao prazno platno, pločice, satelitske snimke, satelitske snimke s ucrtanim cestama, različite vrste karata u sivim tonovima, karte s reljefnim sjenčanjem za prikaz nadmorske visine, karte s noćnim prikazom i karte visokog kontrasta. Ažuriranja karata u stvarnom vremenu možete dobivati njihovom integracijom s uslugom [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Ponašanje i izgled karata možete kontrolirati omogućivanjem različitih kontrola koje karti omogućuju reagiranje na događaje kao što su štipanje, povlačenje i klik. Da biste upravljali izgledom karte, možete dodati slojeve s kružićima, crtama, poligonima, toplinskim kartama i drugim elementima. Odabir stila karte ovisi o SDK-u koji odaberete.

Azure Maps API-jima možete pristupiti pomoću [REST API-ja](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK-a](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ili, ako izrađujete mobilnu aplikaciju, pomoću [Android SDK-a](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

U ovoj ćete lekciji upotrijebiti web SDK za iscrtavanje karte i prikaz putanje GPS lokacije senzora.

## Stvaranje resursa Azure Maps

Prvi je korak stvaranje računa za Azure Maps.

### Zadatak – stvaranje resursa Azure Maps

1. Pokrenite sljedeću naredbu u terminalu ili naredbenom retku da biste stvorili resurs Azure Maps u svojoj `gps-sensor` grupi resursa:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Time će se stvoriti resurs Azure Maps pod nazivom `gps-sensor`. Upotrijebljena je razina `S1`, plaćena razina koja obuhvaća niz značajki, ali uključuje i velik broj besplatnih poziva.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Trebat će vam API ključ za resurs karata. Upotrijebite sljedeću naredbu da biste dohvatili taj ključ:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Kopirajte `PrimaryKey` vrijednost.

## Prikaz karte na web-stranici

Sada možete prijeći na sljedeći korak, a to je prikaz karte na web-stranici. Upotrijebit ćemo samo jednu `html` datoteku za vašu malu web-aplikaciju; imajte na umu da će vaša web-aplikacija u produkcijskom ili timskom okruženju vjerojatno imati više komponenti!

### Zadatak – prikaz karte na web-stranici

1. Na računalu stvorite datoteku pod nazivom index.html. Dodajte HTML oznake za prikaz karte:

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

    Karta će se učitati u elementu `myMap` `div`. Nekoliko stilova omogućuje joj da zauzme širinu i visinu stranice.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Ispod početne oznake `<head>` dodajte vanjsku tablicu stilova za upravljanje prikazom karte i vanjsku skriptu iz web SDK-a za upravljanje njezinim ponašanjem:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Ova tablica stilova sadrži postavke izgleda karte, a datoteka skripte sadrži kod za učitavanje karte. Dodavanje ovog koda slično je uključivanju datoteka zaglavlja C++-a ili uvozu modula Pythona.

1. Ispod te skripte dodajte blok skripte za pokretanje karte.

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

    Zamijenite `<subscription_key>` API ključem za svoj račun za Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/hr/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Bolji način lokalnog rada s web-aplikacijama jest instalirati [http-server](https://www.npmjs.com/package/http-server). Trebat će vam [node.js](https://nodejs.org/) i [npm](https://www.npmjs.com/) instalirani prije upotrebe tog alata. Nakon instaliranja tih alata možete otvoriti lokaciju svoje `index.html` datoteke i upisati `http-server`. Web-aplikacija otvorit će se na lokalnom web-poslužitelju [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Format GeoJSON

Sada kada ste pripremili web-aplikaciju i prikazali kartu, trebate izdvojiti GPS podatke iz računa za pohranu i prikazati ih na sloju oznaka iznad karte. Prije nego što to učinimo, pogledajmo format [GeoJSON](https://wikipedia.org/wiki/GeoJSON) koji je potreban za Azure Maps.

[GeoJSON](https://geojson.org/) otvorena je standardna specifikacija JSON-a s posebnim oblikovanjem namijenjenim obradi geografskih podataka. Možete se upoznati s njom testiranjem oglednih podataka na stranici [geojson.io](https://geojson.io), koja je također koristan alat za otklanjanje pogrešaka u datotekama GeoJSON.

Ogledni podaci GeoJSON izgledaju ovako:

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

Posebno je zanimljiv način na koji su podaci ugniježđeni kao `Feature` unutar `FeatureCollection`. Unutar tog objekta nalaze se `geometry` s `coordinates` koji označavaju geografsku širinu i dužinu.

✅ Pri izradi GeoJSON-a obratite pozornost na redoslijed `latitude` i `longitude` u objektu jer se u suprotnom vaše točke neće prikazati na pravom mjestu! GeoJSON za točke očekuje podatke ovim redoslijedom: `lon,lat` a ne ovim: `lat,lon`.

`Geometry` može imati različite vrste geometrije, kao što su jedna točka ili poligon. U ovom je primjeru riječ o točki s navedenim dvjema koordinatama: dužinom i širinom.

✅ Azure Maps podržava standardni GeoJSON, ali i neke [dodatne značajke](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) uključujući mogućnost iscrtavanja krugova i drugih geometrijskih oblika.

## Iscrtavanje GPS podataka na karti pomoću formata GeoJSON

Sada ste spremni dohvatiti podatke iz pohrane koju ste postavili u prethodnoj lekciji. Podsjetimo, podaci su pohranjeni u više datoteka u spremištu blobova, pa ćete morati dohvatiti datoteke i raščlaniti ih kako bi Azure Maps mogao upotrijebiti podatke.

### Zadatak – konfiguriranje pohrane za pristup s web-stranice

Ako uputite poziv svojoj pohrani da biste dohvatili podatke, možda ćete se iznenaditi kad u konzoli preglednika vidite pogreške. To je zato što morate postaviti dopuštenja za [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) u toj pohrani kako biste vanjskim web-aplikacijama omogućili čitanje njezinih podataka.

> 🎓 CORS je kratica za „dijeljenje resursa s različitih izvora” (Cross-Origin Resource Sharing) i obično ga je potrebno izričito postaviti u Azureu iz sigurnosnih razloga. Time se sprječava pristup vašim podacima sa stranica kojima to ne želite omogućiti.

1. Pokrenite sljedeću naredbu da biste omogućili CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Zamijenite `<storage_name>` nazivom svojeg računa za pohranu. Zamijenite `<key1>` ključem računa za pohranu.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Zadatak – učitajte GPS podatke iz pohrane

1. Zamijenite cijeli sadržaj funkcije `init` sljedećim kodom:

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

    Zamijenite `<storage_name>` nazivom svojeg računa za pohranu. Zamijenite `<subscription_key>` API ključem svojeg računa za Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Dodajte funkciju `loadJSON` u blok skripte, ispod funkcije `init` :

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

    Ovu funkciju poziva rutina fetch da bi obradila JSON podatke i pretvorila ih u koordinate zemljopisne dužine i širine u obliku geoJSON.
    Nakon raščlambe podaci se postavljaju kao dio geoJSON `Feature`. Karta će se inicijalizirati, a male će se mjehuriće pojaviti duž putanje koju prikazuju vaši podaci:

1. Učitajte HTML stranicu u pregledniku. Učitat će se karta, zatim svi GPS podaci iz pohrane, koji će se ucrtati na kartu.

    ![Karta državnog parka Saint Edward u blizini Seattlea s kružićima koji prikazuju putanju oko ruba parka](../../../../../translated_images/hr/map-path.896832e72dc696ff.webp)

> 💁 Ovaj kod možete pronaći u mapi [koda](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Izazov

Lijepo je moći prikazati statične podatke na karti kao oznake. Možete li poboljšati ovu web-aplikaciju dodavanjem animacije i prikazom putanje oznaka tijekom vremena pomoću JSON datoteka s vremenskim oznakama? Evo [nekoliko primjera](https://azuremapscodesamples.azurewebsites.net/) upotrebe animacije na kartama.

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Ponavljanje i samostalno učenje

Azure Maps osobito je koristan za rad s IoT uređajima.

* Istražite neke od primjena u [dokumentaciji za Azure Maps na Microsoft Learn](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Produbite svoje znanje o izradi karata i međutočkama uz [modul za samostalno učenje na Microsoft Learn: izradite svoju prvu aplikaciju za pronalaženje ruta pomoću Azure Maps](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Zadatak

[Implementirajte svoju aplikaciju](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->