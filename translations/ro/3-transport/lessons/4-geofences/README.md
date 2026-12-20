# Zone de geofencing

![O schiță care prezintă pe scurt această lecție](../../../../../translated_images/ro/lesson-14.63980c5150ae3c15.webp)

> Schiță de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru a vedea o versiune mai mare.

Acest videoclip prezintă pe scurt zonele de geofencing și modul de utilizare a acestora în Azure Maps, subiecte care vor fi abordate în această lecție:

[![Geofencing cu Azure Maps, din emisiunea Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Faceți clic pe imaginea de mai sus pentru a viziona un videoclip

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introducere

În ultimele 3 lecții, ați folosit IoT pentru a localiza camioanele care transportă produsele de la ferma dvs. la un centru de procesare. Ați capturat date GPS, le-ați trimis în cloud pentru a le stoca și le-ați vizualizat pe o hartă. Următorul pas pentru a crește eficiența lanțului de aprovizionare este să primiți o alertă atunci când un camion este pe cale să ajungă la centrul de procesare, astfel încât echipa care trebuie să descarce marfa să se poată pregăti cu stivuitoare și alte echipamente înainte de sosirea vehiculului. Astfel, poate descărca rapid, iar dvs. nu plătiți un camion și un șofer ca să aștepte.

În această lecție veți afla despre zonele de geofencing — regiuni geografice definite, cum ar fi o zonă aflată la cel mult 2 minute de condus de un centru de procesare — și despre cum să verificați dacă coordonatele GPS se află în interiorul sau în afara unei astfel de zone, pentru a vedea dacă senzorul GPS a ajuns într-o zonă sau a părăsit-o.

În această lecție vom aborda:

* [Ce sunt zonele de geofencing](#what-are-geofences)
* [Definirea unei zone de geofencing](#defining-a-geofence)
* [Testarea punctelor în raport cu o zonă de geofencing](#testing-points-against-a-geofence)
* [Utilizarea zonelor de geofencing din cod fără server](#use-geofences-from-serverless-code)

> 🗑 Aceasta este ultima lecție din acest proiect; după ce terminați lecția și tema, nu uitați să ștergeți serviciile cloud. Veți avea nevoie de servicii pentru a finaliza tema, așa că asigurați-vă că o terminați mai întâi.
>
> Consultați [ghidul pentru curățarea proiectului](../../../clean-up.md) dacă aveți nevoie de instrucțiuni despre cum să faceți acest lucru.

## Ce sunt zonele de geofencing

O zonă de geofencing este un perimetru virtual pentru o regiune geografică reală. Zonele de geofencing pot fi cercuri definite printr-un punct și o rază (de exemplu, un cerc cu diametrul de 100 m în jurul unei clădiri)sau poligoane care acoperă o zonă, cum ar fi perimetrul unei școli, limitele unui oraș sau campusul unei universități ori al unei companii.

![Câteva exemple de zone de geofencing: una circulară în jurul magazinului companiei Microsoft și una poligonală în jurul campusului de vest al Microsoft](../../../../../translated_images/ro/geofence-examples.172fbc534665769f.webp)

> 💁 Este posibil să fi folosit deja zone de geofencing fără să știți. Dacă ați setat un memento bazat pe o locație în aplicația Mementouri pentru iOS sau în Google Keep, ați folosit o zonă de geofencing. Aceste aplicații creează o zonă de geofencing pe baza locației indicate și vă trimit o alertă atunci când telefonul intră în zona respectivă.

Există multe motive pentru care ați putea dori să știți dacă un vehicul se află în interiorul sau în afara unei zone de geofencing:

* Pregătirea pentru descărcare — o notificare că un vehicul a ajuns la locație permite echipei să se pregătească pentru descărcarea vehiculului, reducând timpul de așteptare al acestuia. Astfel, un șofer poate face mai multe livrări într-o zi, cu mai puțin timp de așteptare.
* Respectarea cerințelor fiscale — unele țări, precum Noua Zeelandă, percep taxe rutiere pentru vehiculele diesel în funcție de greutatea vehiculului, doar atunci când acesta circulă pe drumuri publice. Folosirea zonelor de geofencing vă permite să urmăriți distanța parcursă pe drumuri publice, spre deosebire de drumurile private din locații precum fermele sau zonele de exploatare forestieră.
* Monitorizarea furturilor — dacă un vehicul ar trebui să rămână într-o anumită zonă, de exemplu într-o fermă, iar acesta părăsește zona de geofencing, este posibil să fi fost furat.
* Respectarea restricțiilor de localizare — unele zone ale unui șantier, ale unei ferme sau ale unei fabrici pot fi interzise anumitor vehicule, de exemplu pentru a ține vehiculele care transportă îngrășăminte artificiale și pesticide departe de câmpurile pe care se cultivă produse organice. Dacă un vehicul intră într-o astfel de zonă de geofencing, nu mai respectă restricțiile, iar șoferul poate fi notificat.

✅ Vă puteți gândi la alte utilizări ale zonelor de geofencing?

Azure Maps, serviciul folosit în lecția anterioară pentru a vizualiza datele GPS, vă permite să definiți zone de geofencing și apoi să verificați dacă un punct se află în interiorul sau în afara acestora.

## Definirea unei zone de geofencing

Zonele de geofencing sunt definite folosind GeoJSON, la fel ca punctele adăugate pe hartă în lecția anterioară. În acest caz, în loc să fie un `FeatureCollection` de `Point` valori, este un `FeatureCollection` care conține un `Polygon`.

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

Fiecare punct al poligonului este definit printr-o pereche longitudine, latitudine, într-o matrice, iar aceste puncte sunt incluse într-o matrice setată ca `coordinates`. Într-un `Point` din lecția anterioară, `coordinates` era o matrice care conținea 2 valori, latitudine și longitudine, pentru un `Polygon` este o matrice de matrice care conțin 2 valori, longitudine și latitudine.

> 💁 Rețineți că GeoJSON folosește `longitude, latitude` pentru puncte, nu `latitude, longitude`

Matricea de coordonate a poligonului conține întotdeauna cu 1 element mai mult decât numărul de puncte ale poligonului, ultimul element fiind identic cu primul, pentru a închide poligonul. De exemplu, un dreptunghi ar avea 5 puncte.

![Un dreptunghi cu coordonate](../../../../../translated_images/ro/polygon-points.302193da381cb415.webp)

În imaginea de mai sus, există un dreptunghi. Coordonatele poligonului încep în colțul din stânga sus, la 47,-122, apoi se deplasează la dreapta până la 47,-121, apoi în jos până la 46,-121, apoi la dreapta până la 46, -122 și apoi înapoi în sus, până la punctul de pornire, 47, -122. Astfel, poligonul are 5 puncte — stânga sus, dreapta sus, dreapta jos, stânga jos, apoi din nou stânga sus, pentru a-l închide.

✅ Încercați să creați un poligon GeoJSON în jurul locuinței sau școlii dvs. Folosiți un instrument precum [GeoJSON.io](https://geojson.io/).

### Sarcină — definiți o zonă de geofencing

Pentru a folosi o zonă de geofencing în Azure Maps, aceasta trebuie mai întâi încărcată în contul dvs. Azure Maps. După încărcare, veți primi un ID unic pe care îl puteți folosi pentru a testa un punct în raport cu zona de geofencing. Pentru a încărca zone de geofencing în Azure Maps, trebuie să folosiți API-ul web Maps. Puteți apela API-ul web Azure Maps folosind un instrument numit [curl](https://curl.se).

> 🎓 Curl este un instrument în linie de comandă pentru a trimite solicitări către puncte finale web

1. Dacă folosiți Linux, macOS sau o versiune recentă de Windows 10, probabil că aveți deja curl instalat. Rulați următoarea comandă în terminal sau în linia de comandă pentru a verifica:

    ```sh
    curl --version
    ```

    Dacă nu vedeți informații despre versiunea curl, va trebui să îl instalați de pe [pagina de descărcare curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Creați un fișier GeoJSON care conține un poligon. Îl veți testa folosind senzorul GPS, așa că creați un poligon în jurul locației dvs. actuale. Îl puteți crea manual, editând exemplul GeoJSON de mai sus, sau puteți folosi un instrument precum [GeoJSON.io](https://geojson.io/).

    GeoJSON trebuie să conțină un `FeatureCollection`, care conține un `Feature` cu un `geometry` de tipul `Polygon`.

    Trebuie **NEAPĂRAT** să adăugați și un element `properties` la același nivel cu elementul `geometry` , iar acesta trebuie să conțină un `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Dacă folosiți [GeoJSON.io](https://geojson.io/), va trebui să adăugați manual acest element în elementul `properties` gol, fie după descărcarea fișierului JSON, fie în editorul JSON din aplicație.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Salvați acest fișier ca `geofence.json`și navigați în terminal sau în consolă la locația în care l-ați salvat.

1. Rulați următoarea comandă curl pentru a crea zona de geofencing:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Înlocuiți `<subscription_key>` din URL cu cheia API a contului dvs. Azure Maps.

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

    > 🎓 Când apelați un punct final web, puteți transmite parametri apelului adăugând un `?` urmat de perechi cheie-valoare ca `key=value`, separând perechile cheie-valoare prin `&`.

1. Azure Maps nu procesează solicitarea imediat, așa că va trebui să verificați dacă încărcarea s-a încheiat, folosind URL-ul indicat în antetul `location` . Trimiteți o solicitare GET la această adresă pentru a vedea starea. Va trebui să adăugați cheia de abonament la sfârșitul `location` URL-ului, adăugând `&subscription-key=<subscription_key>` la final și înlocuind `<subscription_key>` cu cheia API a contului dvs. Azure Maps. Rulați următoarea comandă:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Înlocuiți `<location>` cu valoarea din antetul `location` , iar `<subscription_key>` cu cheia API a contului dvs. Azure Maps.

1. Verificați valoarea lui `status` în răspuns. Dacă nu este `Succeeded`, așteptați un minut și încercați din nou.

1. După ce starea revine ca `Succeeded`, căutați `resourceLocation` în răspuns. Acesta conține detalii despre ID-ul unic (cunoscut și ca UDID) pentru obiectul GeoJSON. UDID-ul este valoarea de după `metadata/`, fără a include `api-version`. De exemplu, dacă `resourceLocation` era:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Atunci UDID-ul ar fi `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Testarea punctelor în raport cu o zonă de geofencing

După ce poligonul a fost încărcat în Azure Maps, puteți testa un punct pentru a vedea dacă se află în interiorul sau în afara zonei de geofencing. Pentru aceasta, trimiteți o solicitare către API-ul web, indicând UDID-ul zonei de geofencing și latitudinea și longitudinea punctului de testat.

Când faceți această solicitare, puteți transmite și o valoare numită `searchBuffer`. Aceasta îi indică API-ului Maps cât de precise trebuie să fie rezultatele. Motivul este că GPS-ul nu este perfect precis, iar uneori locațiile pot avea o eroare de câțiva metri sau chiar mai mare. Valoarea implicită pentru raza de căutare este 50 m, dar puteți seta valori între 0 m și 500 m.

Când sunt returnate rezultatele apelului API, una dintre valorile incluse este o `distance` măsurată până la cel mai apropiat punct de pe marginea zonei de geofencing; valoarea este pozitivă dacă punctul se află în afara zonei și negativă dacă se află în interiorul acesteia. Dacă această distanță este mai mică decât raza de căutare, se returnează distanța reală în metri; în caz contrar, valoarea este 999 sau -999. 999 înseamnă că punctul se află în afara zonei de geofencing, la o distanță mai mare decât raza de căutare, iar -999 înseamnă că se află în interiorul zonei, la o distanță mai mare decât raza de căutare.

![O zonă de geofencing cu o rază de căutare de 50 m în jurul ei](../../../../../translated_images/ro/search-buffer-and-distance.e6a79af3898183c7.webp)

În imaginea de mai sus, zona de geofencing are o rază de căutare de 50 m.

* Un punct în centrul zonei de geofencing, aflat mult în interiorul razei de căutare, are o distanță de **-999**
* Un punct aflat mult în afara razei de căutare are o distanță de **999**
* Un punct aflat în interiorul zonei de geofencing și în interiorul razei de căutare, la 6 m de marginea zonei, are o distanță de **6 m**
* Un punct aflat în afara zonei de geofencing și în interiorul razei de căutare, la 39 m de marginea zonei, are o distanță de **39 m**

Este important să cunoașteți distanța până la marginea zonei de geofencing și să o combinați cu alte informații, cum ar fi alte citiri GPS, viteza și datele despre drumuri, atunci când luați decizii pe baza locației unui vehicul.

De exemplu, imaginați-vă că citirile GPS arată că un vehicul circulă pe un drum care ajunge să treacă pe lângă o zonă de geofencing. Dacă o singură valoare GPS este inexactă și indică faptul că vehiculul se află în interiorul zonei, deși nu există nicio cale de acces pentru vehicule, atunci aceasta poate fi ignorată.

![O urmă GPS care arată un vehicul trecând pe lângă campusul Microsoft pe autostrada 520, cu citiri GPS de-a lungul drumului, cu excepția uneia aflate în campus, în interiorul unui geofence](../../../../../translated_images/ro/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

În imaginea de mai sus, există un geofence peste o parte a campusului Microsoft. Linia roșie arată un camion care circulă pe autostrada 520, iar cercurile indică citirile GPS. Majoritatea sunt exacte și se află de-a lungul autostrăzii 520, cu o citire inexactă în interiorul geofence-ului. Este imposibil ca acea citire să fie corectă — nu există drumuri pe care camionul să poată ieși brusc de pe autostrada 520 spre campus, apoi să revină pe autostradă. Codul care verifică acest geofence va trebui să ia în considerare citirile anterioare înainte de a acționa pe baza rezultatelor testului geofence-ului.

✅ Ce date suplimentare ar trebui să verifici pentru a vedea dacă o citire GPS poate fi considerată corectă?

### Sarcină – testarea punctelor în raport cu un geofence

1. Începe prin a construi URL-ul pentru interogarea API-ului web. Formatul este:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Înlocuiește `<subscription_key>` cu cheia API pentru contul tău Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Folosește curl pentru a trimite o solicitare GET către acest URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Dacă primești un cod de răspuns `BadRequest`, cu eroarea:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > atunci GeoJSON-ului îi lipsește secțiunea `properties` cu `geometryId`. Va trebui să corectezi GeoJSON-ul, apoi să repeți pașii de mai sus pentru a-l încărca din nou și a obține un UDID nou.

1. Răspunsul va conține o listă de `geometries`, câte unul pentru fiecare poligon definit în GeoJSON-ul folosit pentru a crea geofence-ul. Fiecare geometrie are 3 câmpuri de interes, `distance`, `nearestLat` și `nearestLon`.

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

    * `nearestLat` și `nearestLon` reprezintă latitudinea și longitudinea unui punct de pe marginea geofence-ului, cel mai apropiat de locația testată.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Repetă de mai multe ori cu locații din interiorul și din exteriorul geofence-ului.

## Folosește geofence-uri din cod fără server

Acum poți adăuga un declanșator nou în aplicația Functions pentru a testa datele evenimentelor GPS din IoT Hub în raport cu geofence-ul.

### Grupuri de consumatori

După cum îți amintești din lecțiile anterioare, IoT Hub îți permite să redai din nou evenimentele primite de hub, dar care nu au fost procesate. Dar ce s-ar întâmpla dacă s-ar conecta mai multe declanșatoare? Cum va ști care dintre ele a procesat ce evenimente?

Răspunsul este că nu poate! În schimb, poți defini mai multe conexiuni separate pentru a citi evenimentele, iar fiecare dintre ele poate gestiona redarea mesajelor necitite. Acestea se numesc *grupuri de consumatori*. Când te conectezi la punctul final, poți specifica grupul de consumatori la care vrei să te conectezi. Fiecare componentă a aplicației tale se va conecta la un grup de consumatori diferit

![Un IoT Hub cu 3 grupuri de consumatori care distribuie aceleași mesaje către 3 aplicații Functions diferite](../../../../../translated_images/ro/consumer-groups.a3262e26fc27ba20.webp)

În teorie, până la 5 aplicații se pot conecta la fiecare grup de consumatori și toate vor primi mesaje când acestea sosesc. Este o practică recomandată să permiți unei singure aplicații să acceseze fiecare grup de consumatori, pentru a evita procesarea duplicată a mesajelor și pentru a te asigura că, la repornire, toate mesajele din coadă sunt procesate corect. De exemplu, dacă ai lansat local aplicația Functions în timp ce aceasta rula și în cloud, ambele ar procesa mesajele, ceea ce ar duce la stocarea unor bloburi duplicate în contul de stocare.

Dacă examinezi fișierul `function.json` pentru declanșatorul IoT Hub pe care l-ai creat într-o lecție anterioară, vei vedea grupul de consumatori în secțiunea de legare a declanșatorului event hub:

```json
"consumerGroup": "$Default"
```

Când creezi un IoT Hub, primești grupul de consumatori `$Default` creat implicit. Dacă vrei să adaugi un declanșator suplimentar, îl poți adăuga folosind un grup de consumatori nou.

> 💁 În această lecție, vei folosi o funcție diferită pentru a testa geofence-ul față de cea folosită pentru a stoca datele GPS. Scopul este să arătăm cum se folosesc grupurile de consumatori și cum separarea codului îl face mai ușor de citit și de înțeles. Într-o aplicație de producție, există multe moduri de a-i proiecta arhitectura — plasându-le pe ambele într-o singură funcție, folosind un declanșator din contul de stocare pentru a rula o funcție care verifică geofence-ul sau folosind mai multe funcții. Nu există o „modalitate corectă”; depinde de restul aplicației și de nevoile tale.

### Sarcină – crearea unui grup de consumatori nou

1. Execută următoarea comandă pentru a crea un grup de consumatori nou, numit `geofence` pentru IoT Hub-ul tău:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Înlocuiește `<hub_name>` cu numele folosit pentru IoT Hub-ul tău.

1. Dacă vrei să vezi toate grupurile de consumatori ale unui IoT Hub, execută următoarea comandă:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Înlocuiește `<hub_name>` cu numele folosit pentru IoT Hub-ul tău. Aceasta va lista toate grupurile de consumatori.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Când ai rulat monitorul de evenimente IoT Hub într-o lecție anterioară, acesta s-a conectat la grupul de consumatori `$Default` . De aceea nu poți rula simultan monitorul de evenimente și un declanșator de evenimente. Dacă vrei să le rulezi pe amândouă, poți folosi alte grupuri de consumatori pentru toate aplicațiile tale Functions și să păstrezi `$Default` pentru monitorul de evenimente.

### Sarcină – crearea unui declanșator IoT Hub nou

1. Adaugă un declanșator nou pentru evenimente IoT Hub în aplicația ta `gps-trigger` Functions, creată într-o lecție anterioară. Numește această funcție `geofence-trigger`.

    > ⚠️ Dacă este nevoie, poți consulta [instrucțiunile pentru crearea unui declanșator de evenimente IoT Hub din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Configurează șirul de conexiune IoT Hub în fișierul `function.json` . Valoarea `local.settings.json` este partajată între toate declanșatoarele din aplicația Function.

1. Actualizează valoarea lui `consumerGroup` din fișierul `function.json` pentru a face referire la noul grup de consumatori `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. Va trebui să folosești cheia de abonare pentru contul tău Azure Maps în acest declanșator, așa că adaugă o intrare nouă în fișierul `local.settings.json` numită `MAPS_KEY`.

1. Rulează aplicația Functions pentru a te asigura că se conectează și procesează mesajele. Va rula și `iot-hub-trigger` din lecția anterioară și va încărca bloburi în spațiul de stocare.

    > Pentru a evita citirile GPS duplicate în spațiul de stocare a bloburilor, poți opri aplicația Functions care rulează în cloud. Pentru aceasta, folosește următoarea comandă:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Înlocuiește `<functions_app_name>` cu numele folosit pentru aplicația ta Functions.
    >
    > O poți reporni mai târziu cu următoarea comandă:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Înlocuiește `<functions_app_name>` cu numele folosit pentru aplicația ta Functions.

### Sarcină – testarea geofence-ului din declanșator

La începutul acestei lecții, ai folosit curl pentru a interoga un geofence și a vedea dacă un punct se afla în interiorul sau în exteriorul acestuia. Poți face o solicitare web similară din interiorul declanșatorului.

1. Pentru a interoga geofence-ul, ai nevoie de UDID-ul acestuia. Adaugă o intrare nouă în fișierul `local.settings.json` numită `GEOFENCE_UDID` cu această valoare.

1. Deschide fișierul `__init__.py` din noul declanșator `geofence-trigger` .

1. Adaugă următorul import la începutul fișierului:

    ```python
    import json
    import os
    import requests
    ```

    Pachetul `requests` îți permite să efectuezi apeluri către API-uri web. Azure Maps nu are un SDK Python, așa că trebuie să folosești apeluri către API-uri web pentru a-l utiliza din cod Python.

1. Adaugă următoarele 2 linii la începutul metodei `main` pentru a obține cheia de abonare Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. În interiorul buclei `for event in events` , adaugă următorul cod pentru a obține latitudinea și longitudinea din fiecare eveniment:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Acest cod convertește JSON-ul din corpul evenimentului într-un dicționar, apoi extrage `lat` și `lon` din câmpul `gps` .

1. Când folosești `requests`, în loc să construiești un URL lung, așa cum ai făcut cu curl, poți folosi doar partea de URL și să transmiți parametrii sub forma unui dicționar. Adaugă următorul cod pentru a defini URL-ul apelat și a configura parametrii:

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

    Elementele din dicționarul `params` vor corespunde perechilor cheie-valoare pe care le-ai folosit când ai apelat API-ul web prin curl.

1. Adaugă următoarele linii de cod pentru a apela API-ul web:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Acesta apelează URL-ul cu parametrii și obține un obiect de răspuns.

1. Adaugă următorul cod dedesubt:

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

    Acest cod presupune că există o singură geometrie și extrage distanța de la acea geometrie. Apoi înregistrează mesaje diferite în funcție de distanță.

1. Rulează acest cod. În rezultatul jurnalului vei vedea dacă coordonatele GPS sunt în interiorul sau în exteriorul geofence-ului, precum și distanța dacă punctul se află la cel mult 50 m. Încearcă acest cod cu geofence-uri diferite, în funcție de locația senzorului GPS; încearcă să muți senzorul (de exemplu, conectându-l prin tethering la Wi-Fi de pe un telefon mobil, sau folosind coordonate diferite pe dispozitivul IoT virtual) pentru a observa această schimbare.

1. Când ești gata, implementează acest cod în aplicația Functions din cloud. Nu uita să implementezi noile setări ale aplicației.

    > ⚠️ Dacă este nevoie, poți consulta [instrucțiunile pentru încărcarea setărilor aplicației din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Dacă este nevoie, poți consulta [instrucțiunile pentru implementarea aplicației Functions din proiectul 2, lecția 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Poți găsi acest cod în folderul [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Provocare

În această lecție, ai adăugat un geofence folosind un fișier GeoJSON cu un singur poligon. Poți încărca mai multe poligoane în același timp, atât timp cât au valori `geometryId` diferite în secțiunea `properties` .

Încearcă să încarci un fișier GeoJSON cu mai multe poligoane și să modifici codul pentru a determina în ce poligon se află coordonatele GPS sau de care sunt cel mai apropiate.

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Recapitulare și studiu individual

* Citește mai multe despre geofence-uri și câteva dintre cazurile lor de utilizare pe pagina [Geofencing de pe Wikipedia](https://en.wikipedia.org/wiki/Geo-fence).
* Citește mai multe despre API-ul de geofencing Azure Maps în documentația [Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Citește mai multe despre grupurile de consumatori în documentația [Caracteristici și terminologie din Azure Event Hubs – Consumatorii de evenimente, pe Microsoft Learn](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Temă

[Trimite notificări folosind Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->