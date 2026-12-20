# Geografske ograde

![Sketchnote pregled ove lekcije](../../../../../translated_images/hr/lesson-14.63980c5150ae3c15.webp)

> Sketchnote izradio [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ovaj video daje pregled geografskih ograda i načina njihove upotrebe u Azure Mapsu, tema koje će biti obrađene u ovoj lekciji:

[![Geografske ograde uz Azure Maps u emisiji Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Kliknite sliku iznad da biste pogledali videozapis

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Uvod

U posljednje 3 lekcije upotrebljavali ste IoT za praćenje kamiona koji prevoze vaše proizvode s farme do pogona za preradu. Zabilježili ste GPS podatke, poslali ih u oblak radi pohrane i prikazali ih na karti. Sljedeći korak prema većoj učinkovitosti vašeg opskrbnog lanca jest primati upozorenje kada se kamion približava pogonu za preradu, kako bi ekipa koja treba istovariti robu mogla pripremiti viličare i drugu opremu prije dolaska vozila. Tako će moći brzo istovariti robu, a vi nećete plaćati čekanje kamiona i vozača.

U ovoj ćete lekciji naučiti o geografskim ogradama – definiranim geoprostornim područjima, kao što je područje unutar 2 minute vožnje od pogona za preradu – te o tome kako provjeriti nalaze li se GPS koordinate unutar ili izvan geografske ograde, kako biste mogli utvrditi je li vaš GPS senzor stigao na neko područje ili ga napustio.

U ovoj ćemo lekciji obraditi:

* [Što su geografske ograde](#what-are-geofences)
* [Definiranje geografske ograde](#defining-a-geofence)
* [Provjera točaka u odnosu na geografsku ogradu](#testing-points-against-a-geofence)
* [Upotreba geografskih ograda iz koda bez poslužitelja](#use-geofences-from-serverless-code)

> 🗑 Ovo je posljednja lekcija u ovom projektu, stoga nakon što završite ovu lekciju i zadatak nemojte zaboraviti ukloniti svoje usluge u oblaku. Te će vam usluge trebati za dovršetak zadatka, zato ga svakako najprije dovršite.
>
> Po potrebi pogledajte [vodič za čišćenje projekta](../../../clean-up.md) s uputama kako to učiniti.

## Što su geografske ograde

Geografska ograda virtualna je granica stvarnog geografskog područja. Geografske ograde mogu biti krugovi definirani točkom i polumjerom (primjerice krug širine 100 m oko zgrade), ili poligoni koji obuhvaćaju područje kao što je školska zona, granice grada ili sveučilišni odnosno poslovni kampus.

![Primjeri geografskih ograda: kružna ograda oko Microsoftove poslovnice i poligonalna ograda oko Microsoftova zapadnog kampusa](../../../../../translated_images/hr/geofence-examples.172fbc534665769f.webp)

> 💁 Možda ste već upotrebljavali geografske ograde, a da to niste znali. Ako ste postavili podsjetnik na temelju lokacije u aplikaciji Podsjetnici za iOS ili Google Keepu, upotrijebili ste geografsku ogradu. Te aplikacije postavljaju geografsku ogradu na temelju zadane lokacije i upozoravaju vas kada vaš telefon uđe u nju.

Mnogo je razloga zbog kojih biste željeli znati nalazi li se vozilo unutar ili izvan geografske ograde:

* Priprema za istovar – obavijest o dolasku vozila na lokaciju omogućuje ekipi da se pripremi za istovar, čime se smanjuje vrijeme čekanja vozila. Tako vozač može obaviti više dostava u danu uz kraće čekanje.
* Usklađenost s poreznim propisima – neke zemlje, primjerice Novi Zeland, naplaćuju cestovne poreze za dizelska vozila na temelju mase vozila, ali samo tijekom vožnje javnim cestama. Geografske ograde omogućuju praćenje prijeđene udaljenosti na javnim cestama, za razliku od privatnih cesta na lokacijama kao što su farme ili šumska područja.
* Praćenje krađe – ako bi se vozilo trebalo zadržavati samo na određenom području, primjerice na farmi, a napusti geografsku ogradu, možda je ukradeno.
* Usklađenost s pravilima lokacije – neki dijelovi gradilišta, farme ili tvornice mogu biti zabranjeni za određena vozila, primjerice vozila koja prevoze umjetna gnojiva i pesticide treba držati podalje od polja na kojima se uzgajaju organski proizvodi. Ako vozilo uđe u takvo područje, nije u skladu s pravilima i vozača se može obavijestiti.

✅ Možete li smisliti druge primjene geografskih ograda?

Azure Maps, usluga koju ste u prošloj lekciji upotrebljavali za vizualizaciju GPS podataka, omogućuje definiranje geografskih ograda, a zatim provjeru nalazi li se točka unutar ili izvan geografske ograde.

## Definiranje geografske ograde

Geografske ograde definiraju se pomoću GeoJSON-a, jednako kao i točke dodane na kartu u prethodnoj lekciji. U ovom se slučaju, umjesto da je riječ o `FeatureCollection` koordinatama `Point` vrijednosti, radi o `FeatureCollection` koja sadrži `Polygon`.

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

Svaka točka poligona definirana je parom vrijednosti zemljopisne dužine i širine u polju, a te se točke nalaze u polju koje je postavljeno kao `coordinates`. U `Point` iz prošle lekcije, `coordinates` je bilo polje koje je sadržavalo 2 vrijednosti, zemljopisnu širinu i dužinu, dok je za `Polygon` riječ o polju polja koja sadrže 2 vrijednosti, zemljopisnu dužinu i širinu.

> 💁 Zapamtite, GeoJSON upotrebljava `longitude, latitude` za točke, a ne `latitude, longitude`

Polje koordinata poligona uvijek sadrži 1 unos više od broja točaka poligona, pri čemu je posljednji unos jednak prvom, čime se poligon zatvara. Primjerice, pravokutnik bi imao 5 točaka.

![Pravokutnik s koordinatama](../../../../../translated_images/hr/polygon-points.302193da381cb415.webp)

Na gornjoj slici nalazi se pravokutnik. Koordinate poligona počinju u gornjem lijevom kutu na 47,-122, zatim se pomiču udesno na 47,-121, pa dolje na 46,-121, zatim udesno na 46, -122, a potom natrag gore do početne točke 47, -122. Poligon tako ima 5 točaka – gornju lijevu, gornju desnu, donju desnu, donju lijevu pa ponovno gornju lijevu, čime se zatvara.

✅ Pokušajte izraditi GeoJSON poligon oko svojeg doma ili škole. Upotrijebite alat kao što je [GeoJSON.io](https://geojson.io/).

### Zadatak – definiranje geografske ograde

Da biste upotrebljavali geografsku ogradu u Azure Mapsu, najprije je morate prenijeti na svoj račun za Azure Maps. Nakon prijenosa dobit ćete jedinstveni ID pomoću kojeg možete provjeravati točke u odnosu na geografsku ogradu. Za prijenos geografskih ograda u Azure Maps morate upotrijebiti Maps web API. Azure Maps web API možete pozvati alatom pod nazivom [curl](https://curl.se).

> 🎓 Curl je alat naredbenog retka za slanje zahtjeva web-krajnjim točkama

1. Ako upotrebljavate Linux, macOS ili noviju verziju sustava Windows 10, curl je vjerojatno već instaliran. Pokrenite sljedeću naredbu u terminalu ili naredbenom retku da biste to provjerili:

    ```sh
    curl --version
    ```

    Ako se ne prikažu informacije o verziji za curl, morat ćete ga instalirati sa stranice [za preuzimanje alata curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Izradite GeoJSON datoteku koja sadrži poligon. Testirat ćete ga pomoću GPS senzora, stoga izradite poligon oko svoje trenutačne lokacije. Možete ga izraditi ručno uređivanjem gornjeg primjera GeoJSON-a ili upotrijebiti alat kao što je [GeoJSON.io](https://geojson.io/).

    GeoJSON mora sadržavati `FeatureCollection`, koji sadrži `Feature` s `geometry` vrste `Polygon`.

    Također **OBAVEZNO** dodajte element `properties` na istoj razini kao element `geometry` , a on mora sadržavati `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Ako upotrijebite [GeoJSON.io](https://geojson.io/), tu ćete stavku morati ručno dodati u prazan element `properties` , nakon preuzimanja JSON datoteke ili u JSON uređivaču aplikacije.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Spremite ovu datoteku pod nazivom `geofence.json`, a zatim u terminalu ili konzoli prijeđite do mjesta na kojem je spremljena.

1. Pokrenite sljedeću naredbu curl da biste izradili GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    U URL-u zamijenite `<subscription_key>` API ključem za svoj račun za Azure Maps.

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

    > 🎓 Prilikom pozivanja web-krajnje točke pozivu možete proslijediti parametre tako da dodate `?` nakon čega slijede parovi ključ-vrijednost u obliku `key=value`, a parove ključ-vrijednost razdvojite znakom `&`.

1. Azure Maps ne obrađuje to odmah, stoga ćete morati provjeriti je li zahtjev za prijenos dovršen pomoću URL-a navedenog u zaglavlju `location` . Pošaljite GET zahtjev na tu lokaciju da biste provjerili status. Na kraj adrese morat ćete dodati ključ pretplate `location` dodavanjem `&subscription-key=<subscription_key>` na kraj, uz zamjenu `<subscription_key>` API ključem za svoj račun za Azure Maps. Pokrenite sljedeću naredbu:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Zamijenite `<location>` vrijednošću zaglavlja `location` , a `<subscription_key>` API ključem za svoj račun za Azure Maps.

1. Provjerite vrijednost polja `status` u odgovoru. Ako nije `Succeeded`, pričekajte minutu pa pokušajte ponovno.

1. Kada se status vrati kao `Succeeded`, pogledajte `resourceLocation` iz odgovora. Sadrži pojedinosti o jedinstvenom ID-u (poznatom kao UDID) za GeoJSON objekt. UDID je vrijednost nakon `metadata/`, bez uključivanja `api-version`. Primjerice, ako je `resourceLocation` bio:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID bi bio `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Provjera točaka u odnosu na geografsku ogradu

Nakon što prenesete poligon u Azure Maps, možete provjeriti nalazi li se neka točka unutar ili izvan geografske ograde. To učinite slanjem zahtjeva web-API-ju uz UDID geografske ograde te zemljopisnu širinu i dužinu točke koju želite provjeriti.

Prilikom slanja tog zahtjeva možete proslijediti i vrijednost pod nazivom `searchBuffer`. Ona API-ju Maps govori koliko precizno treba vratiti rezultate. Razlog je to što GPS nije savršeno precizan, pa lokacije ponekad mogu odstupati nekoliko metara, a i više. Zadana vrijednost međuspremnika pretraživanja iznosi 50 m, no možete postaviti vrijednosti od 0 m do 500 m.

Kada API poziv vrati rezultate, jedan je od njihovih dijelova `distance` izmjerena udaljenost do najbliže točke na rubu geografske ograde, s pozitivnom vrijednošću ako je točka izvan geografske ograde, a negativnom ako je unutar nje. Ako je ta udaljenost manja od međuspremnika pretraživanja, vraća se stvarna udaljenost u metrima; u suprotnom je vrijednost 999 ili -999. Vrijednost 999 znači da je točka izvan geografske ograde za više od širine međuspremnika pretraživanja, a -999 znači da je unutar geografske ograde za više od širine međuspremnika pretraživanja.

![Geografska ograda s međuspremnikom pretraživanja od 50 m oko nje](../../../../../translated_images/hr/search-buffer-and-distance.e6a79af3898183c7.webp)

Na gornjoj slici geografska ograda ima međuspremnik pretraživanja od 50 m.

* Točka u središtu geografske ograde, daleko unutar međuspremnika pretraživanja, ima udaljenost **-999**
* Točka daleko izvan međuspremnika pretraživanja ima udaljenost **999**
* Točka unutar geografske ograde i unutar međuspremnika pretraživanja, udaljena 6 m od geografske ograde, ima udaljenost **6 m**
* Točka izvan geografske ograde, ali unutar međuspremnika pretraživanja, udaljena 39 m od geografske ograde, ima udaljenost **39 m**

Važno je znati udaljenost do ruba geografske ograde i kombinirati te podatke s drugim informacijama, kao što su druga GPS očitanja, brzina i podaci o cestama, prilikom donošenja odluka na temelju lokacije vozila.

Primjerice, zamislite GPS očitanja koja pokazuju da se vozilo kretalo cestom koja prolazi uz geografsku ogradu. Ako jedno GPS očitanje nije precizno i smjesti vozilo unutar geografske ograde, unatoč tome što ondje nema pristupa za vozila, taj se podatak može zanemariti.

![GPS trag koji prikazuje vozilo kako prolazi pokraj Microsoftova kampusa autocestom 520, s GPS očitanjima duž ceste, osim jednog na kampusu, unutar geografske ograde](../../../../../translated_images/hr/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Na gornjoj slici nalazi se geografska ograda preko dijela Microsoftova kampusa. Crvena linija prikazuje kamion koji vozi autocestom 520, a kružići označavaju GPS očitanja. Većina je točna i nalazi se uz autocestu 520, dok je jedno netočno očitanje unutar geografske ograde. To očitanje ne može biti točno — nema cesta kojima bi kamion mogao iznenada skrenuti s autoceste 520 na kampus, a zatim se vratiti na autocestu 520. Kod koji provjerava ovu geografsku ogradu morat će uzeti u obzir prethodna očitanja prije nego što postupi na temelju rezultata provjere geografske ograde.

✅ Koje biste dodatne podatke trebali provjeriti da biste utvrdili može li se GPS očitanje smatrati točnim?

### Zadatak – testiranje točaka u odnosu na geografsku ogradu

1. Započnite sastavljanjem URL-a za upit web API-ju. Format je:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Zamijenite `<subscription_key>` API ključem za svoj račun Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Pomoću curl-a pošaljite GET zahtjev na ovaj URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Ako dobijete kod odgovora `BadRequest`, s pogreškom:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > onda u vašem GeoJSON-u nedostaje odjeljak `properties` s `geometryId`. Morat ćete popraviti GeoJSON, a zatim ponoviti gore navedene korake da biste ga ponovno prenijeli i dobili novi UDID.

1. Odgovor će sadržavati popis `geometries`, po jedan za svaki poligon definiran u GeoJSON-u upotrijebljenom za izradu geografske ograde. Svaka geometrija ima 3 važna polja: `distance`, `nearestLat` i `nearestLon`.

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

    * `nearestLat` i `nearestLon` su geografska širina i dužina točke na rubu geografske ograde koja je najbliža lokaciji koja se testira.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Ponovite ovo nekoliko puta s lokacijama unutar i izvan geografske ograde.

## Upotreba geografskih ograda iz koda bez poslužitelja

Sada možete dodati novi okidač u svoju aplikaciju Functions kako biste testirali GPS podatke događaja iz IoT Huba u odnosu na geografsku ogradu.

### Grupe potrošača

Kao što ćete se sjećati iz prethodnih lekcija, IoT Hub omogućuje ponovno reproduciranje događaja koje je hub primio, ali još nisu obrađeni. No što bi se dogodilo kad bi se povezalo više okidača? Kako bi znao koji je okidač obradio koje događaje?

Odgovor je da to ne može.! Umjesto toga možete definirati više zasebnih veza za čitanje događaja, a svaka od njih može upravljati ponovnom reprodukcijom nepročitanih poruka. One se nazivaju *grupe potrošača*. Kad se povežete s krajnjom točkom, možete odrediti s kojom se grupom potrošača želite povezati. Svaka komponenta vaše aplikacije povezivat će se s drugom grupom potrošača

![Jedan IoT Hub s 3 grupe potrošača koje iste poruke prosljeđuju trima različitim aplikacijama Functions](../../../../../translated_images/hr/consumer-groups.a3262e26fc27ba20.webp)

U teoriji se s jednom grupom potrošača može povezati do 5 aplikacija i sve će primati poruke kad stignu. Najbolja je praksa da svakoj grupi potrošača pristupa samo jedna aplikacija kako bi se izbjegla dvostruka obrada poruka i osiguralo da se pri ponovnom pokretanju ispravno obrade sve poruke u redu čekanja. Na primjer, ako ste aplikaciju Functions pokrenuli lokalno, a istodobno je pokretali i u oblaku, obje bi obrađivale poruke, što bi dovelo do pohrane dupliciranih blobova u računu za pohranu.

Ako pregledate `function.json` datoteku za okidač IoT Huba koji ste izradili u ranijoj lekciji, vidjet ćete grupu potrošača u odjeljku povezivanja okidača centra događaja:

```json
"consumerGroup": "$Default"
```

Kad izradite IoT Hub, automatski se stvara `$Default` grupa potrošača. Ako želite dodati još jedan okidač, možete to učiniti pomoću nove grupe potrošača.

> 💁 U ovoj ćete lekciji upotrijebiti drugu funkciju za testiranje geografske ograde od one koja se upotrebljava za pohranu GPS podataka. Time ćemo pokazati kako upotrebljavati grupe potrošača te kako razdvojiti kod da bi ga bilo lakše čitati i razumjeti. U produkcijskoj aplikaciji postoji mnogo načina na koje biste mogli osmisliti arhitekturu — smjestiti oboje u jednu funkciju, upotrijebiti okidač na računu za pohranu koji pokreće funkciju za provjeru geografske ograde ili upotrijebiti više funkcija. Ne postoji „ispravan način”; sve ovisi o ostatku vaše aplikacije i vašim potrebama.

### Zadatak – izrada nove grupe potrošača

1. Pokrenite sljedeću naredbu da biste izradili novu grupu potrošača pod nazivom `geofence` za svoj IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj IoT Hub.

1. Ako želite vidjeti sve grupe potrošača za IoT Hub, pokrenite sljedeću naredbu:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj IoT Hub. Prikazat će se popis svih grupa potrošača.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Kad ste u ranijoj lekciji pokrenuli monitor događaja IoT Huba, on se povezao s grupom potrošača `$Default` . Zato ne možete istodobno pokrenuti monitor događaja i okidač događaja. Ako želite pokrenuti oboje, možete za sve svoje aplikacije funkcija upotrijebiti druge grupe potrošača, a grupu `$Default` ostaviti za monitor događaja.

### Zadatak – izrada novog okidača IoT Huba

1. Dodajte novi okidač događaja IoT Huba u svoju aplikaciju funkcija `gps-trigger` koju ste izradili u ranijoj lekciji. Nazovite ovu funkciju `geofence-trigger`.

    > ⚠️ Po potrebi pogledajte [upute za izradu okidača događaja IoT Huba iz projekta 2, lekcije 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Konfigurirajte niz za povezivanje s IoT Hubom u datoteci `function.json` . Vrijednost `local.settings.json` zajednička je svim okidačima u aplikaciji Function App.

1. Ažurirajte vrijednost stavke `consumerGroup` u datoteci `function.json` tako da upućuje na novu grupu potrošača `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. U ovom ćete okidaču morati upotrijebiti ključ pretplate za svoj račun Azure Maps, stoga dodajte novi unos u datoteku `local.settings.json` pod nazivom `MAPS_KEY`.

1. Pokrenite aplikaciju Functions kako biste provjerili povezuje li se i obrađuje li poruke. Pokrenut će se i stavka `iot-hub-trigger` iz ranije lekcije te prenijeti blobove u pohranu.

    > Da biste izbjegli duplicirana GPS očitanja u pohrani blobova, možete zaustaviti aplikaciju Functions koja se izvodi u oblaku. Da biste to učinili, upotrijebite sljedeću naredbu:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Zamijenite `<functions_app_name>` nazivom koji ste upotrijebili za svoju aplikaciju Functions.
    >
    > Kasnije je možete ponovno pokrenuti sljedećom naredbom:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Zamijenite `<functions_app_name>` nazivom koji ste upotrijebili za svoju aplikaciju Functions.

### Zadatak – testiranje geografske ograde iz okidača

Ranije ste u ovoj lekciji upotrijebili curl za slanje upita o geografskoj ogradi kako biste provjerili nalazi li se točka unutar ili izvan nje. Sličan web-zahtjev možete poslati i iz svojeg okidača.

1. Za slanje upita o geografskoj ogradi potreban vam je njezin UDID. Dodajte novi unos u datoteku `local.settings.json` pod nazivom `GEOFENCE_UDID` i postavite ga na ovu vrijednost.

1. Otvorite datoteku `__init__.py` iz novog okidača `geofence-trigger` .

1. Na vrh datoteke dodajte sljedeći import:

    ```python
    import json
    import os
    import requests
    ```

    Paket `requests` omogućuje slanje poziva web API-ju. Azure Maps nema SDK za Python pa za upotrebu u kodu Pythona morate slati pozive web API-ju.

1. Na početak metode `main` dodajte sljedeća 2 retka da biste dobili ključ pretplate za Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Unutar petlje `for event in events` dodajte sljedeće da biste iz svakog događaja dohvatili geografsku širinu i dužinu:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Ovaj kod pretvara JSON iz tijela događaja u rječnik, a zatim izdvaja vrijednosti `lat` i `lon` iz polja `gps` .

1. Kad upotrebljavate `requests`, umjesto da sastavite dugačak URL kao što ste učinili s curl-om, možete upotrijebiti samo dio s URL-om, a parametre proslijediti kao rječnik. Dodajte sljedeći kod da biste definirali URL koji ćete pozvati i konfigurirali parametre:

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

    Stavke u rječniku `params` odgovarat će parovima ključ-vrijednost koje ste upotrijebili pri pozivanju web API-ja putem curl-a.

1. Dodajte sljedeće retke koda da biste pozvali web API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Ovim se URL poziva s parametrima i dobiva se objekt odgovora.

1. U nastavku dodajte sljedeći kod:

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

    Ovaj kod pretpostavlja da postoji 1 geometrija i izdvaja udaljenost od te geometrije. Zatim bilježi različite poruke ovisno o udaljenosti.

1. Pokrenite ovaj kod. U izlazu zapisnika vidjet ćete nalaze li se GPS koordinate unutar ili izvan geografske ograde, kao i udaljenost ako je točka unutar 50 m. Isprobajte ovaj kod s različitim geografskim ogradama na temelju lokacije vašeg GPS senzora i pokušajte pomicati senzor (na primjer, povezivanjem putem Wi-Fi mreže mobilnog telefona ili upotrebom različitih koordinata na virtualnom IoT uređaju) kako biste vidjeli promjenu.

1. Kad budete spremni, implementirajte ovaj kod u svoju aplikaciju Functions u oblaku. Nemojte zaboraviti implementirati nove postavke aplikacije.

    > ⚠️ Po potrebi pogledajte [upute za prijenos postavki aplikacije iz projekta 2, lekcije 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Po potrebi pogledajte [upute za implementaciju aplikacije Functions iz projekta 2, lekcije 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Ovaj kod možete pronaći u mapi [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Izazov

U ovoj ste lekciji dodali jednu geografsku ogradu pomoću GeoJSON datoteke s jednim poligonom. Možete istodobno prenijeti više poligona, sve dok imaju različite vrijednosti `geometryId` u odjeljku `properties` .

Pokušajte prenijeti GeoJSON datoteku s više poligona i prilagoditi kod tako da pronađe poligon kojem su GPS koordinate najbliže ili unutar kojeg se nalaze.

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Ponavljanje i samostalno učenje

* Pročitajte više o geografskim ogradama i nekim slučajevima njihove primjene na stranici [Geografsko ograđivanje na Wikipediji](https://en.wikipedia.org/wiki/Geo-fence).
* Pročitajte više o API-ju za geografske ograde Azure Maps u dokumentaciji [Microsoft Azure Maps Spatial – dohvaćanje geografske ograde](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Pročitajte više o grupama potrošača u dokumentaciji [Značajke i terminologija u Azure Event Hubs – potrošači događaja na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Zadatak

[Slanje obavijesti pomoću Twilija](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->