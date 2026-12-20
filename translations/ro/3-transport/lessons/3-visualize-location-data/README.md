# Vizualizarea datelor de localizare

![Prezentare generală a lecției, sub formă de schiță vizuală](../../../../../translated_images/ro/lesson-13.a259db1485021be7.webp)

> Schiță vizuală de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru a o vedea la dimensiune mai mare.

Acest videoclip oferă o prezentare generală a Azure Maps cu IoT, un serviciu despre care vom discuta în această lecție.

[![Azure Maps – platforma Microsoft Azure pentru servicii de localizare la nivel de întreprindere](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Faceți clic pe imaginea de mai sus pentru a viziona videoclipul

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introducere

În lecția anterioară, ați învățat cum să preluați date GPS de la senzori și să le salvați în cloud, într-un container de stocare, folosind cod fără server. Acum veți descoperi cum să vizualizați acele puncte pe o hartă Azure. Veți învăța să creați o hartă pe o pagină web, să aflați despre formatul de date GeoJSON și cum să îl folosiți pentru a reprezenta pe hartă toate punctele GPS capturate.

În această lecție vom aborda:

* [Ce este vizualizarea datelor](#what-is-data-visualization)
* [Servicii de hărți](#map-services)
* [Crearea unei resurse Azure Maps](#create-an-azure-maps-resource)
* [Afișarea unei hărți pe o pagină web](#show-a-map-on-a-web-page)
* [Formatul GeoJSON](#the-geojson-format)
* [Reprezentarea datelor GPS pe o hartă folosind GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 În această lecție veți folosi puțin HTML și JavaScript. Dacă doriți să aflați mai multe despre dezvoltarea web folosind HTML și JavaScript, consultați [Dezvoltare web pentru începători](https://github.com/microsoft/Web-Dev-For-Beginners).

## Ce este vizualizarea datelor

Vizualizarea datelor, după cum sugerează și numele, înseamnă reprezentarea datelor în moduri care le fac mai ușor de înțeles pentru oameni. De obicei, este asociată cu diagrame și grafice, dar poate fi orice reprezentare vizuală a datelor care îi ajută pe oameni nu doar să le înțeleagă mai bine, ci și să ia decizii.

Să luăm un exemplu simplu: în proiectul despre fermă, ați capturat valorile umidității solului. Un tabel cu date despre umiditatea solului, înregistrate din oră în oră la 1 iunie 2021, ar putea arăta astfel:

| Data             | Valoare |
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

Pentru oameni, poate fi dificil să înțeleagă aceste date. Sunt doar o mulțime de numere lipsite de sens. Ca prim pas în vizualizarea acestor date, le putem reprezenta într-un grafic liniar:

![Grafic liniar al datelor de mai sus](../../../../../translated_images/ro/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Îl putem îmbunătăți și mai mult adăugând o linie care să indice momentul în care a fost pornit sistemul automat de irigare, la o valoare a umidității solului de 450:

![Grafic liniar al umidității solului, cu o linie la valoarea 450](../../../../../translated_images/ro/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Acest grafic arată rapid nu doar care au fost nivelurile de umiditate ale solului, ci și punctele în care a fost pornit sistemul de irigare.

Graficele nu sunt singurul instrument de vizualizare a datelor. Dispozitivele IoT care monitorizează vremea pot avea aplicații web sau mobile care vizualizează condițiile meteorologice folosind simboluri, cum ar fi un nor pentru zilele înnorate, un nor cu ploaie pentru zilele ploioase și așa mai departe. Există foarte multe moduri de a vizualiza datele, unele serioase, altele distractive.

✅ Gândiți-vă la modurile în care ați văzut datele vizualizate. Care metode au fost cele mai clare și v-au ajutat să luați decizii cel mai repede?

Cele mai bune vizualizări îi ajută pe oameni să ia decizii rapid. De exemplu, este greu să interpretezi un panou cu o mulțime de indicatoare care afișează tot felul de valori de la utilaje industriale, dar un indicator luminos roșu intermitent, care se aprinde când apare o problemă, îi permite unei persoane să ia o decizie. Uneori, cea mai bună vizualizare este un indicator luminos intermitent!

Când lucrați cu date GPS, cel mai clar mod de a le vizualiza poate fi reprezentarea lor pe o hartă. De exemplu, o hartă cu camioanele de livrare îi poate ajuta pe angajații unei fabrici să vadă când vor ajunge camioanele. Dacă harta arată mai mult decât simple imagini ale camioanelor în locațiile lor actuale și oferă informații despre încărcătura acestora, angajații fabricii se pot pregăti în consecință: dacă văd că se apropie un camion frigorific, știu că trebuie să pregătească spațiu într-un frigider.

## Servicii de hărți

Lucrul cu hărți este interesant și există multe opțiuni, precum Bing Maps, Leaflet, Open Street Maps și Google Maps. În această lecție, veți afla despre [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) și despre cum vă poate afișa datele GPS.

![Sigla Azure Maps](../../../../../translated_images/ro/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps este „o colecție de servicii geospațiale și SDK-uri care folosesc date cartografice actualizate pentru a oferi context geografic aplicațiilor web și mobile”. Dezvoltatorii au la dispoziție instrumente pentru a crea hărți frumoase și interactive, care pot, de exemplu, să ofere rute recomandate în funcție de trafic, informații despre incidentele rutiere, navigare în interiorul clădirilor, funcții de căutare, informații despre altitudine, servicii meteorologice și multe altele.

✅ Experimentați cu câteva [exemple de cod pentru hărți](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Puteți afișa hărțile ca o suprafață goală, sub formă de dale, imagini din satelit, imagini din satelit cu drumurile suprapuse, diverse tipuri de hărți în tonuri de gri, hărți cu relief umbrit pentru a indica altitudinea, hărți cu vizualizare nocturnă și hărți cu contrast ridicat. Puteți primi actualizări în timp real pe hărți integrându-le cu [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Puteți controla comportamentul și aspectul hărților activând diverse controale, astfel încât harta să reacționeze la gesturi precum ciupirea, tragerea și clicul. Pentru a controla aspectul hărții, puteți adăuga straturi cu bule, linii, poligoane, hărți termice și multe altele. Stilul de hartă pe care îl implementați depinde de SDK-ul ales.

Puteți accesa API-urile Azure Maps folosind [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)sau, dacă dezvoltați o aplicație mobilă, [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

În această lecție, veți folosi SDK-ul web pentru a desena o hartă și a afișa traseul locațiilor GPS ale senzorului.

## Crearea unei resurse Azure Maps

Primul pas este să creați un cont Azure Maps.

### Sarcină – crearea unei resurse Azure Maps

1. Rulați următoarea comandă din Terminal sau din Linia de comandă pentru a crea o resursă Azure Maps în `gps-sensor` grupul de resurse:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Aceasta va crea o resursă Azure Maps numită `gps-sensor`. Se folosește nivelul `S1`, un nivel cu plată care include o gamă de funcționalități, dar și un număr generos de apeluri gratuite.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Veți avea nevoie de o cheie API pentru resursa de hărți. Folosiți următoarea comandă pentru a obține cheia:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Copiați valoarea `PrimaryKey` .

## Afișarea unei hărți pe o pagină web

Acum puteți trece la pasul următor, care constă în afișarea hărții pe o pagină web. Vom folosi un singur `html` fișier pentru mica aplicație web; rețineți că, într-un mediu de producție sau de echipă, aplicația web va avea, cel mai probabil, mai multe componente!

### Sarcină – afișarea unei hărți pe o pagină web

1. Creați un fișier numit index.html într-un folder de pe computerul local. Adăugați marcaj HTML pentru a afișa o hartă:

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

    Harta se va încărca în `myMap` `div`. Câteva stiluri îi permit să ocupe întreaga lățime și înălțime a paginii.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Sub eticheta de deschidere `<head>` , adăugați o foaie de stiluri externe pentru a controla afișarea hărții și un script extern din Web SDK pentru a-i gestiona comportamentul:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Această foaie de stiluri conține setările pentru aspectul hărții, iar fișierul script conține codul necesar pentru încărcarea acesteia. Adăugarea acestui cod este similară includerii fișierelor antet C++ sau importării modulelor Python.

1. Sub acel script, adăugați un bloc de script pentru a inițializa harta.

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

    Înlocuiți `<subscription_key>` cu cheia API pentru contul dvs. Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/ro/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 O modalitate mai bună de a lucra local cu aplicații web este să instalați [http-server](https://www.npmjs.com/package/http-server). Veți avea nevoie de [node.js](https://nodejs.org/) și de [npm](https://www.npmjs.com/) instalate înainte de a folosi acest instrument. După instalarea acestor instrumente, puteți naviga la locația fișierului `index.html` și să tastați `http-server`. Aplicația web se va deschide pe un server web local [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Formatul GeoJSON

Acum că ați configurat aplicația web și harta este afișată, trebuie să extrageți datele GPS din contul de stocare și să le afișați într-un strat de marcatori deasupra hărții. Înainte de a face acest lucru, să vedem formatul [GeoJSON](https://wikipedia.org/wiki/GeoJSON) necesar pentru Azure Maps.

[GeoJSON](https://geojson.org/) este o specificație JSON cu standard deschis și cu o formatare specială, concepută pentru a gestiona date specifice geografice. Puteți afla mai multe testând datele exemplu folosind [geojson.io](https://geojson.io), un instrument util și pentru depanarea fișierelor GeoJSON.

Datele exemplu GeoJSON arată astfel:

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

Un aspect deosebit de interesant este modul în care datele sunt imbricate ca `Feature` în interiorul unui `FeatureCollection`În acel obiect se pot găsi `geometry` cu `coordinates` care indică latitudinea și longitudinea.

✅ Când construiți GeoJSON-ul, acordați atenție ordinii valorilor `latitude` și `longitude` din obiect; altfel, punctele nu vor apărea în locurile potrivite! GeoJSON așteaptă coordonatele punctelor în ordinea `lon,lat` , nu în ordinea `lat,lon`.

`Geometry` poate avea tipuri diferite, cum ar fi un singur punct sau un poligon. În acest exemplu, este un punct cu două coordonate specificate: longitudinea și latitudinea.

✅ Azure Maps acceptă GeoJSON standard, precum și câteva [funcționalități extinse](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) inclusiv posibilitatea de a desena cercuri și alte forme geometrice.

## Reprezentarea datelor GPS pe o hartă folosind GeoJSON

Acum sunteți gata să preluați datele din spațiul de stocare configurat în lecția anterioară. Rețineți că datele sunt stocate într-o serie de fișiere în stocarea de tip blob, așa că va trebui să preluați fișierele și să le analizați pentru ca Azure Maps să poată folosi datele.

### Sarcină – configurarea accesului la spațiul de stocare dintr-o pagină web

Dacă efectuați un apel către spațiul de stocare pentru a prelua datele, s-ar putea să fiți surprins să vedeți erori în consola browserului. Acest lucru se întâmplă deoarece trebuie să setați permisiunile pentru [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) în acest spațiu de stocare, pentru a permite aplicațiilor web externe să îi citească datele.

> 🎓 CORS înseamnă „Cross-Origin Resource Sharing” (partajarea resurselor între origini diferite) și, de obicei, trebuie configurat explicit în Azure din motive de securitate. Împiedică site-urile la care nu vă așteptați să vă acceseze datele.

1. Rulați următoarea comandă pentru a activa CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Înlocuiți `<storage_name>` cu numele contului dvs. de stocare. Înlocuiți `<key1>` cu cheia contului pentru contul dvs. de stocare.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Sarcină - încărcați datele GPS din spațiul de stocare

1. Înlocuiți întregul conținut al funcției `init` cu următorul cod:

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

    Înlocuiți `<storage_name>` cu numele contului dvs. de stocare. Înlocuiți `<subscription_key>` cu cheia API pentru contul dvs. Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Adăugați funcția `loadJSON` în blocul scriptului, sub funcția `init` :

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

    Această funcție este apelată de rutina de preluare pentru a parcurge datele JSON și a le converti astfel încât să poată fi citite ca coordonate de longitudine și latitudine în format geoJSON.
    După analizare, datele sunt setate ca parte a unui obiect geoJSON `Feature`. Harta va fi inițializată și vor apărea bule mici de-a lungul traseului reprezentat de datele dvs.:

1. Încărcați pagina HTML în browser. Se va încărca harta, apoi toate datele GPS din spațiul de stocare, care vor fi reprezentate pe hartă.

    ![O hartă a parcului de stat Saint Edward, lângă Seattle, cu cercuri care arată un traseu de-a lungul marginii parcului](../../../../../translated_images/ro/map-path.896832e72dc696ff.webp)

> 💁 Puteți găsi acest cod în folderul [cod](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Provocare

Este util să putem afișa date statice pe o hartă ca marcaje. Puteți îmbunătăți această aplicație web pentru a adăuga animație și a afișa traseul marcajelor în timp, folosind fișierele json cu marcaj temporal? Iată [câteva exemple](https://azuremapscodesamples.azurewebsites.net/) de utilizare a animației în hărți.

## Chestionar de după lecție

[Chestionar de după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Recapitulare și studiu individual

Azure Maps este deosebit de util pentru lucrul cu dispozitive IoT.

* Cercetați câteva dintre utilizările din [documentația Azure Maps de pe Microsoft docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Aprofundați-vă cunoștințele despre realizarea hărților și punctele de reper cu ajutorul [modulului de învățare ghidată „Creați prima aplicație de găsire a traseelor cu Azure Maps” de pe Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Temă

[Implementați aplicația](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->