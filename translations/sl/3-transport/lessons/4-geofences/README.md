# Geografske ograje

![Shematski pregled te lekcije](../../../../../translated_images/sl/lesson-14.63980c5150ae3c15.webp)

> Shematska ilustracija: [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta videoposnetek ponuja pregled geografskih ograj in njihove uporabe v storitvi Azure Maps. Te teme bomo obravnavali v tej lekciji:

[![Geografske ograje z Azure Maps v oddaji Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Uvod

V zadnjih treh lekcijah ste z uporabo interneta stvari spremljali tovornjake, ki prevažajo vaše pridelke s kmetije v predelovalni obrat. Zabeležili ste podatke GPS, jih poslali v oblak, kjer so se shranili, in jih prikazali na zemljevidu. Naslednji korak pri povečanju učinkovitosti dobavne verige je, da prejmete opozorilo, ko se tovornjak približuje predelovalnemu obratu, da se lahko ekipa, ki bo raztovorila tovor, pravočasno pripravi z viličarji in drugo opremo. Tako lahko tovor hitro raztovorijo, vi pa ne plačujete za čakanje tovornjaka in voznika.

V tej lekciji boste spoznali geografske ograje – določena geografska območja, na primer območje, oddaljeno največ 2 minuti vožnje od predelovalnega obrata – in se naučili preveriti, ali so koordinate GPS znotraj ali zunaj geografske ograje, da boste lahko ugotovili, ali je vaš senzor GPS prispel na območje ali ga zapustil.

V tej lekciji bomo obravnavali:

* [Kaj so geografske ograje](#what-are-geofences)
* [Določanje geografske ograje](#defining-a-geofence)
* [Preverjanje točk glede na geografsko ograjo](#testing-points-against-a-geofence)
* [Uporaba geografskih ograj v brezstrežniški kodi](#use-geofences-from-serverless-code)

> 🗑 To je zadnja lekcija v tem projektu, zato po končani lekciji in nalogi ne pozabite počistiti svojih storitev v oblaku. Storitve boste potrebovali za dokončanje naloge, zato jo najprej dokončajte.
>
> Po potrebi si oglejte [vodnik za čiščenje projekta](../../../clean-up.md) z navodili, kako to storiti.

## Kaj so geografske ograje

Geografska ograja je navidezna meja resničnega geografskega območja. Geografske ograje so lahko krogi, določeni s točko in polmerom (na primer krog s premerom 100 m okoli stavbe), ali poligoni, ki pokrivajo območje, kot je šolsko območje, meja mesta ali univerzitetni oziroma poslovni kampus.

![Primeri geografskih ograj: krožna geografska ograja okoli trgovine Microsoft Company Store in poligonska geografska ograja okoli zahodnega kampusa Microsofta](../../../../../translated_images/sl/geofence-examples.172fbc534665769f.webp)

> 💁 Geografske ograje ste morda že uporabljali, ne da bi se tega zavedali. Če ste v aplikaciji Opomniki za iOS ali Google Keep nastavili opomnik na podlagi lokacije, ste uporabili geografsko ograjo. Ti aplikaciji na podlagi navedene lokacije nastavita geografsko ograjo in vas opozorita, ko telefon vstopi vanjo.

Obstaja veliko razlogov, zakaj bi želeli vedeti, ali je vozilo znotraj ali zunaj geografske ograje:

* Priprava na raztovarjanje – obvestilo o prihodu vozila na lokacijo omogoča ekipi, da se pripravi na raztovarjanje in tako skrajša čas čakanja vozila. Voznik lahko tako v enem dnevu opravi več dostav in manj časa čaka.
* Upoštevanje davčnih predpisov – nekatere države, na primer Nova Zelandija, zaračunavajo cestni davek za dizelska vozila glede na maso vozila, vendar samo med vožnjo po javnih cestah. Z geografskimi ograjami lahko spremljate razdaljo, prevoženo po javnih cestah, in jo ločite od razdalje na zasebnih cestah na lokacijah, kot so kmetije ali gozdna območja.
* Spremljanje kraje – če bi moralo vozilo ostati na določenem območju, na primer na kmetiji, pa zapusti geografsko ograjo, je bilo morda ukradeno.
* Upoštevanje omejitev lokacije – nekateri deli delovišča, kmetije ali tovarne so lahko prepovedani za določena vozila; vozila, ki prevažajo umetna gnojila in pesticide, na primer ne smejo na polja z ekološkimi pridelki. Če vozilo vstopi na tako območje, krši omejitve, zato je mogoče obvestiti voznika.

✅ Se lahko domislite še kakšne uporabe geografskih ograj?

Azure Maps, storitev, ki ste jo v prejšnji lekciji uporabili za prikaz podatkov GPS, omogoča določanje geografskih ograj in preverjanje, ali je točka znotraj ali zunaj geografske ograje.

## Določanje geografske ograje

Geografske ograje so določene z GeoJSON, enako kot točke, dodane na zemljevid v prejšnji lekciji. V tem primeru namesto `FeatureCollection` z `Point` vrednostmi dobimo `FeatureCollection` z `Polygon`.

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

Vsaka točka poligona je določena kot par zemljepisne dolžine in širine v polju, te točke pa so v polju, ki je nastavljeno kot `coordinates`. V `Point` iz prejšnje lekcije je bil `coordinates` polje z dvema vrednostma, zemljepisno širino in dolžino, za `Polygon` pa je polje polj, ki vsebujejo po dve vrednosti: zemljepisno dolžino in širino.

> 💁 Ne pozabite, GeoJSON za točke uporablja `longitude, latitude` , ne pa `latitude, longitude`

Polje koordinat poligona ima vedno en element več, kot je točk poligona; zadnji element je enak prvemu, s čimer se poligon sklene. Pravokotnik ima na primer 5 točk.

![Pravokotnik s koordinatami](../../../../../translated_images/sl/polygon-points.302193da381cb415.webp)

Na zgornji sliki je pravokotnik. Koordinate poligona se začnejo zgoraj levo pri 47,-122, nato se premaknejo desno na 47,-121, navzdol na 46,-121, desno na 46,-122 in nazaj navzgor na začetno točko 47,-122. Poligon ima tako 5 točk – zgoraj levo, zgoraj desno, spodaj desno, spodaj levo in nato znova zgoraj levo, da se sklene.

✅ Poskusite ustvariti poligon GeoJSON okoli svojega doma ali šole. Uporabite orodje, kot je [GeoJSON.io](https://geojson.io/).

### Naloga – določite geografsko ograjo

Če želite uporabiti geografsko ograjo v Azure Maps, jo morate najprej naložiti v svoj račun Azure Maps. Po nalaganju boste prejeli enolični ID, s katerim lahko preverite točko glede na geografsko ograjo. Za nalaganje geografskih ograj v Azure Maps morate uporabiti spletni API za zemljevide. Spletni API Azure Maps lahko pokličete z orodjem [curl](https://curl.se).

> 🎓 Curl je orodje ukazne vrstice za pošiljanje zahtev spletnim končnim točkam

1. Če uporabljate Linux, macOS ali novejšo različico sistema Windows 10, je curl verjetno že nameščen. V terminalu ali ukazni vrstici zaženite naslednje, da to preverite:

    ```sh
    curl --version
    ```

    Če se informacije o različici orodja curl ne prikažejo, ga morate namestiti s strani [za prenose orodja curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Ustvarite datoteko GeoJSON s poligonom. Preizkusili ga boste s senzorjem GPS, zato ustvarite poligon okoli svoje trenutne lokacije. Lahko ga ustvarite ročno tako, da uredite zgornji primer GeoJSON, ali pa uporabite orodje, kot je [GeoJSON.io](https://geojson.io/).

    GeoJSON mora vsebovati `FeatureCollection`, ki vsebuje `Feature` z `geometry` vrste `Polygon`.

    Dodati **MORATE** tudi element `properties` na isti ravni kot element `geometry` , ta pa mora vsebovati `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Če uporabite [GeoJSON.io](https://geojson.io/), boste morali ta element ročno dodati v prazen element `properties` – bodisi po prenosu datoteke JSON bodisi v urejevalniku JSON v aplikaciji.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Datoteko shranite kot `geofence.json`, nato pa v terminalu ali konzoli odprite mesto, kamor ste jo shranili.

1. Za ustvarjanje geografske ograje zaženite naslednji ukaz curl:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Zamenjajte `<subscription_key>` v URL-ju s ključem API za svoj račun Azure Maps.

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

    > 🎓 Pri klicu spletne končne točke lahko klicu posredujete parametre tako, da dodate `?` nato pa pare ključ-vrednost kot `key=value`, pri čemer pare ključ-vrednost ločite z `&`.

1. Azure Maps tega ne obdela takoj, zato morate z URL-jem iz glave `location` preveriti, ali je zahteva za prenos končana. Na ta naslov pošljite zahtevo GET in preverite stanje. Na konec naslova `location` morate dodati naročniški ključ tako, da dodate `&subscription-key=<subscription_key>` na konec in zamenjate `<subscription_key>` s ključem API za svoj račun Azure Maps. Zaženite naslednji ukaz:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Zamenjajte `<location>` z vrednostjo iz glave `location` , `<subscription_key>` pa s ključem API za svoj račun Azure Maps.

1. Preverite vrednost `status` v odgovoru. Če ni `Succeeded`, počakajte minuto in poskusite znova.

1. Ko se stanje vrne kot `Succeeded`, preverite `resourceLocation` iz odgovora. Vsebuje podrobnosti o enoličnem ID-ju (znanem kot UDID) za objekt GeoJSON. UDID je vrednost za `metadata/`, brez vključenega `api-version`. Če je bil na primer `resourceLocation` takšen:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    bi bil UDID `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Preverjanje točk glede na geografsko ograjo

Ko je poligon naložen v Azure Maps, lahko preverite, ali je točka znotraj ali zunaj geografske ograje. To storite tako, da pošljete zahtevo spletnemu API-ju ter navedete UDID geografske ograje in zemljepisno širino ter dolžino točke, ki jo želite preveriti.

Pri tej zahtevi lahko posredujete tudi vrednost, imenovano `searchBuffer`. Ta API-ju Maps pove, kako natančni naj bodo vrnjeni rezultati. To je potrebno, ker GPS ni povsem natančen in lahko lokacije včasih odstopajo za več metrov. Privzeta vrednost iskalnega območja je 50 m, lahko pa nastavite vrednost od 0 m do 500 m.

Ko API vrne rezultate, je eden od njihovih delov `distance` izmerjena do najbližje točke na robu geografske ograje; vrednost je pozitivna, če je točka zunaj ograje, in negativna, če je znotraj nje. Če je ta razdalja manjša od iskalnega območja, je dejanska razdalja vrnjena v metrih; sicer je vrednost 999 ali -999. Vrednost 999 pomeni, da je točka zunaj geografske ograje in od nje oddaljena več, kot znaša iskalno območje; vrednost -999 pomeni, da je znotraj ograje in od nje oddaljena več, kot znaša iskalno območje.

![Geografska ograja z iskalnim območjem 50 m okoli nje](../../../../../translated_images/sl/search-buffer-and-distance.e6a79af3898183c7.webp)

Na zgornji sliki je geografska ograja z iskalnim območjem 50 m.

* Točka v središču geografske ograje, daleč znotraj iskalnega območja, ima razdaljo **-999**
* Točka daleč zunaj iskalnega območja ima razdaljo **999**
* Točka znotraj geografske ograje in iskalnega območja, 6 m od geografske ograje, ima razdaljo **6 m**
* Točka zunaj geografske ograje in znotraj iskalnega območja, 39 m od geografske ograje, ima razdaljo **39 m**

Pomembno je poznati razdaljo do roba geografske ograje ter pri odločanju na podlagi lokacije vozila upoštevati tudi druge podatke, kot so druge meritve GPS, hitrost in podatki o cestah.

Predstavljajte si na primer, da meritve GPS kažejo, da se vozilo vozi po cesti, ki poteka tik ob geografski ograji. Če je ena sama meritev GPS nenatančna in pokaže, da je vozilo znotraj geografske ograje, čeprav do tja ni mogoče priti z vozilom, lahko to meritev prezrete.

![Pot GPS, ki prikazuje vozilo, ki pelje mimo Microsoftovega kampusa po cesti 520, z odčitki GPS vzdolž ceste, razen enega na kampusu, znotraj geografske ograje](../../../../../translated_images/sl/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Na zgornji sliki je geografska ograja čez del Microsoftovega kampusa. Rdeča črta prikazuje tovornjak, ki vozi po cesti 520, krogi pa označujejo odčitke GPS. Večina teh je točnih in vzdolž ceste 520, en odčitek pa je netočen in znotraj geografske ograje. Ta odčitek ne more biti pravilen – ni cest, po katerih bi tovornjak nenadoma zavil s ceste 520 na kampus in se nato vrnil na cesto 520. Koda, ki preverja to geografsko ograjo, bo morala pred ukrepanjem na podlagi rezultatov preverjanja upoštevati predhodne odčitke.

✅ Katere dodatne podatke bi morali preveriti, da bi ugotovili, ali je odčitek GPS mogoče šteti za točnega?

### Naloga – preverjanje točk glede na geografsko ograjo

1. Najprej sestavite URL za poizvedbo spletnemu API-ju. Oblika je:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Zamenjajte `<subscription_key>` s ključem API-ja za svoj račun Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. S curl pošljite zahtevo GET na ta URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Če prejmete odzivno kodo `BadRequest`, z napako:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > potem v vašem GeoJSON-u manjka razdelek `properties` z `geometryId`. Popraviti boste morali GeoJSON, nato pa ponoviti zgornje korake, da ga znova naložite in pridobite nov UDID.

1. Odziv bo vseboval seznam `geometries`, po enega za vsak poligon, določen v GeoJSON-u, uporabljenem za ustvarjanje geografske ograje. Vsaka geometrija vsebuje 3 pomembna polja, `distance`, `nearestLat` in `nearestLon`.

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

    * `nearestLat` in `nearestLon` sta zemljepisna širina in dolžina točke na robu geografske ograje, ki je najbližje preverjani lokaciji.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. To večkrat ponovite z lokacijami znotraj in zunaj geografske ograje.

## Uporaba geografskih ograj v kodi brez strežnika

Zdaj lahko v aplikacijo Functions dodate nov sprožilec za preverjanje podatkov dogodkov GPS iz IoT Huba glede na geografsko ograjo.

### Skupine porabnikov

Kot se boste spomnili iz prejšnjih lekcij, vam IoT Hub omogoča ponovno predvajanje dogodkov, ki jih je prejel, vendar še niso bili obdelani. Toda kaj bi se zgodilo, če bi se povezalo več sprožilcev? Kako bo vedel, kateri sprožilec je obdelal katere dogodke?

Odgovor je, da tega ne more vedeti! Namesto tega lahko določite več ločenih povezav za branje dogodkov, vsaka pa lahko upravlja ponovno predvajanje neprebranih sporočil. Te se imenujejo *skupine porabnikov*. Ko se povežete s končno točko, lahko določite, s katero skupino porabnikov se želite povezati. Vsaka komponenta vaše aplikacije se bo povezala z drugo skupino porabnikov

![En IoT Hub s 3 skupinami porabnikov, ki ista sporočila posredujejo 3 različnim aplikacijam Functions](../../../../../translated_images/sl/consumer-groups.a3262e26fc27ba20.webp)

Teoretično se lahko z vsako skupino porabnikov poveže do 5 aplikacij, ki bodo vse prejele sporočila, ko prispejo. Priporočljivo je, da do vsake skupine porabnikov dostopa le ena aplikacija, da se izognete podvojeni obdelavi sporočil in zagotovite pravilno obdelavo vseh sporočil v čakalni vrsti po ponovnem zagonu. Če bi na primer aplikacijo Functions zagnali lokalno in hkrati v oblaku, bi obe obdelovali sporočila, kar bi povzročilo podvojene bloke, shranjene v računu za shranjevanje.

Če pregledate datoteko `function.json` za sprožilec IoT Huba, ki ste ga ustvarili v prejšnji lekciji, boste v razdelku vezave sprožilca event hub videli skupino porabnikov:

```json
"consumerGroup": "$Default"
```

Ko ustvarite IoT Hub, je privzeto ustvarjena `$Default` skupina porabnikov. Če želite dodati dodaten sprožilec, ga lahko dodate z novo skupino porabnikov.

> 💁 V tej lekciji boste za preverjanje geografske ograje uporabili drugo funkcijo kot tisto, ki shranjuje podatke GPS. Tako boste spoznali uporabo skupin porabnikov in ločevanje kode, da jo boste lažje brali in razumeli. V produkcijski aplikaciji jo lahko zasnujete na več načinov – obe opravili lahko postavite v eno funkcijo, uporabite sprožilec v računu za shranjevanje, ki za preverjanje geografske ograje zažene funkcijo, ali pa uporabite več funkcij. Ni »pravilnega načina«; odvisen je od preostalega dela aplikacije in vaših potreb.

### Naloga – ustvarjanje nove skupine porabnikov

1. Zaženite naslednji ukaz, da za svoj IoT Hub ustvarite novo skupino porabnikov z imenom `geofence` :

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

1. Če si želite ogledati vse skupine porabnikov za IoT Hub, zaženite naslednji ukaz:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub. Ukaz bo izpisal vse skupine porabnikov.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Ko ste v prejšnji lekciji zagnali nadzornik dogodkov IoT Huba, se je povezal s skupino porabnikov `$Default` . Zato nadzornika dogodkov in sprožilca dogodkov ne morete zagnati hkrati. Če želite zagnati oba, lahko za vse svoje aplikacije Functions uporabite druge skupine porabnikov, za nadzornik dogodkov pa obdržite `$Default` .

### Naloga – ustvarjanje novega sprožilca IoT Huba

1. V aplikacijo Functions, ki ste jo ustvarili v prejšnji lekciji, dodajte nov sprožilec dogodkov IoT Huba `gps-trigger` . To funkcijo poimenujte `geofence-trigger`.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje sprožilca dogodkov IoT Huba v projektu 2, lekcija 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Konfigurirajte povezovalni niz IoT Huba v datoteki `function.json` . Vrednost `local.settings.json` je v skupni rabi med vsemi sprožilci v aplikaciji Functions.

1. Posodobite vrednost `consumerGroup` v datoteki `function.json` , da kaže na novo `geofence` skupino porabnikov:

    ```json
    "consumerGroup": "geofence"
    ```

1. V tem sprožilcu boste morali uporabiti ključ naročnine za svoj račun Azure Maps, zato v datoteko `local.settings.json` dodajte nov vnos z imenom `MAPS_KEY`.

1. Zaženite aplikacijo Functions in se prepričajte, da se povezuje ter obdeluje sporočila. Zagnala se bo tudi funkcija `iot-hub-trigger` iz prejšnje lekcije, ki bo naložila bloke v shrambo.

    > Da se izognete podvojenim odčitkom GPS v shrambi blokov, lahko ustavite aplikacijo Functions, ki se izvaja v oblaku. To storite z naslednjim ukazom:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Zamenjajte `<functions_app_name>` z imenom, ki ste ga uporabili za svojo aplikacijo Functions.
    >
    > Pozneje jo lahko znova zaženete z naslednjim ukazom:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Zamenjajte `<functions_app_name>` z imenom, ki ste ga uporabili za svojo aplikacijo Functions.

### Naloga – preverjanje geografske ograje iz sprožilca

V tej lekciji ste prej s curl poizvedovali po geografski ograji, da bi ugotovili, ali je točka znotraj ali zunaj nje. Podobno spletno zahtevo lahko izvedete tudi znotraj svojega sprožilca.

1. Za poizvedbo po geografski ograji potrebujete njen UDID. V datoteko `local.settings.json` dodajte nov vnos z imenom `GEOFENCE_UDID` in mu nastavite to vrednost.

1. Odprite datoteko `__init__.py` iz novega sprožilca `geofence-trigger` .

1. Na vrh datoteke dodajte naslednji uvozni stavek:

    ```python
    import json
    import os
    import requests
    ```

    Paket `requests` omogoča izvajanje klicev spletnim API-jem. Azure Maps nima kompleta za razvoj programske opreme za Python, zato morate za njegovo uporabo iz kode Python izvajati klice spletnim API-jem.

1. Na začetek metode `main` dodajte naslednji 2 vrstici, da pridobite ključ naročnine za Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Znotraj zanke `for event in events` dodajte naslednjo kodo, da iz vsakega dogodka pridobite zemljepisno širino in dolžino:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Ta koda pretvori JSON iz telesa dogodka v slovar, nato pa izvleče `lat` in `lon` iz polja `gps` .

1. Pri uporabi `requests`lahko namesto sestavljanja dolgega URL-ja, kot ste to storili s curl, uporabite samo del URL-ja in parametre posredujete kot slovar. Dodajte naslednjo kodo, da določite URL za klic in konfigurirate parametre:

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

    Elementi v slovarju `params` se bodo ujemali s pari ključ-vrednost, ki ste jih uporabili pri klicu spletnega API-ja prek curl.

1. Dodajte naslednje vrstice kode za klic spletnega API-ja:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    To pokliče URL s parametri in vrne odzivni objekt.

1. Pod to kodo dodajte naslednjo kodo:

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

    Ta koda predpostavlja eno geometrijo in iz te geometrije izvleče razdaljo. Nato glede na razdaljo zabeleži različna sporočila.

1. Zaženite to kodo. V izpisu dnevnika boste videli, ali so koordinate GPS znotraj ali zunaj geografske ograje, če pa je točka oddaljena manj kot 50 m, tudi razdaljo. Preizkusite to kodo z različnimi geografskimi ograjami glede na lokacijo svojega tipala GPS; poskusite premakniti tipalo (na primer tako, da ga prek mobilnega telefona povežete z omrežjem Wi-Fi, ali pa uporabite druge koordinate v navidezni napravi IoT) in opazujte spremembe.

1. Ko boste pripravljeni, uvedite to kodo v aplikacijo Functions v oblaku. Ne pozabite uvesti novih nastavitev aplikacije.

    > ⚠️ Po potrebi si lahko ogledate [navodila za nalaganje nastavitev aplikacije v projektu 2, lekcija 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Po potrebi si lahko ogledate [navodila za uvajanje aplikacije Functions v projektu 2, lekcija 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 To kodo najdete v mapi [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Izziv

V tej lekciji ste dodali eno geografsko ograjo z datoteko GeoJSON, ki vsebuje en sam poligon. Hkrati lahko naložite več poligonov, če imajo različne `geometryId` vrednosti v razdelku `properties` .

Poskusite naložiti datoteko GeoJSON z več poligoni in prilagodite kodo, da ugotovite, kateremu poligonu so koordinate GPS najbližje ali znotraj katerega so.

## Preverjanje znanja po predavanju

[Preverjanje znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Ponovitev in samostojno učenje

* Več o geografskih ograjah in nekaterih načinih njihove uporabe preberite na strani [Geofencing na Wikipediji](https://en.wikipedia.org/wiki/Geo-fence).
* Več o API-ju za geografske ograje Azure Maps preberite v dokumentaciji [Microsoft Azure Maps Spatial – Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Več o skupinah porabnikov preberite v dokumentaciji [Funkcije in terminologija v storitvi Azure Event Hubs – porabniki dogodkov na spletnem mestu Microsoft docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Naloga

[Pošiljanje obvestil s Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->