# Geopiirded

![Selle tunni illustreeritud ülevaade](../../../../../translated_images/et/lesson-14.63980c5150ae3c15.webp)

> Illustratsiooni autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsake pildil.

Selles videos antakse ülevaade geopiiretest ja nende kasutamisest Azure Mapsis. Neid teemasid käsitleme selles tunnis:

[![Geopiirded Azure Mapsiga – Microsofti arendajate IoT-saade](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Video vaatamiseks klõpsake ülaloleval pildil

## Loengu-eelne viktoriin

[Loengu-eelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Sissejuhatus

Viimase kolme tunni jooksul olete IoT abil jälginud veokeid, mis viivad teie talust pärit saadusi töötlemiskeskusesse. Olete salvestanud GPS-andmed, saatnud need pilve talletamiseks ja visualiseerinud need kaardil. Tarneahela tõhustamise järgmine samm on saada teavitus, kui veok hakkab töötlemiskeskusesse jõudma, et mahalaadimiseks vajalik meeskond saaks kohe tõstuki ja muu varustusega valmis olla. Nii saavad nad kauba kiiresti maha laadida ning te ei pea maksma veoki ja juhi ootamise eest.

Selles tunnis saate teada geopiiretest – määratletud geograafilistest piirkondadest, näiteks alast, mis jääb töötlemiskeskusest 2-minutilise autosõidu kaugusele – ning sellest, kuidas kontrollida, kas GPS-koordinaadid asuvad geopiirde sees või sellest väljas. Nii saate teada, kas teie GPS-andur on piirkonda jõudnud või sealt lahkunud.

Selles tunnis käsitleme järgmist:

* [Mis on geopiirded](#what-are-geofences)
* [Geopiirde määratlemine](#defining-a-geofence)
* [Punktide kontrollimine geopiirde suhtes](#testing-points-against-a-geofence)
* [Geopiirete kasutamine serverita koodis](#use-geofences-from-serverless-code)

> 🗑 See on selle projekti viimane tund. Pärast selle tunni ja ülesande lõpetamist ärge unustage pilveteenuseid kasutusest eemaldada. Ülesande täitmiseks läheb neid teenuseid vaja, seega lõpetage see kindlasti enne.
>
> Vajaduse korral vaadake juhiseid, kuidas seda teha, juhendist [projekti puhastamine](../../../clean-up.md) .

## Mis on geopiirded

Geopiire on reaalse geograafilise piirkonna virtuaalne piir. Geopiirded võivad olla ringid, mis on määratletud punkti ja raadiusega ((näiteks hoone ümber 100 m laiune ring)), või hulknurgad, mis katavad näiteks koolitsooni, linna piiri või ülikooli- või kontorilinnaku ala.

![Mõned näited geopiiretest: Microsofti ettevõtte poe ümber olev ringikujuline geopiire ja Microsofti läänepoolse linnaku ümber olev hulknurkne geopiire](../../../../../translated_images/et/geofence-examples.172fbc534665769f.webp)

> 💁 Võib-olla olete geopiirdeid juba kasutanud, ise sellest teadmata. Kui olete seadnud asukohapõhise meeldetuletuse iOS-i rakenduses Meeldetuletused või Google Keepis, olete kasutanud geopiiret. Need rakendused seavad antud asukoha põhjal geopiirde ja teavitavad teid, kui telefon selle piirkonda siseneb.

On palju põhjuseid, miks võiksite teada, kas sõiduk asub geopiirde sees või sellest väljas:

* Mahalaadimiseks valmistumine – teavitus sõiduki kohalejõudmise kohta võimaldab meeskonnal mahalaadimiseks valmis olla ja vähendab sõiduki ooteaega. Nii saab juht teha päeva jooksul rohkem tarneid ja vähem oodata.
* Maksunõuete täitmine – mõnes riigis, näiteks Uus-Meremaal, arvestatakse diiselmootoriga sõidukite teemaksu sõiduki massi järgi, kuid ainult avalikel teedel sõites. Geopiirete abil saab jälgida avalikel teedel läbitud vahemaad, eristades seda näiteks taludes või raiealadel erateedel sõidetud vahemaast.
* Varguste jälgimine – kui sõiduk peaks viibima ainult kindlas piirkonnas, näiteks talus, kuid lahkub geopiirdega määratletud alalt, võib see olla varastatud.
* Asukohanõuete täitmine – tööala, talu või tehase mõned osad võivad teatud sõidukitele olla keelatud. Näiteks ei tohiks kunstväetisi ja pestitsiide vedavad sõidukid sõita mahepõllukultuuride kasvualadele. Kui sõiduk siseneb sellisele alale, rikub see nõudeid ja juhile saab saata teavituse.

✅ Kas oskate tuua veel näiteid geopiirete kasutamisest?

Azure Maps – teenus, mida kasutasite eelmises tunnis GPS-andmete visualiseerimiseks – võimaldab määratleda geopiirdeid ning kontrollida, kas punkt asub geopiirde sees või sellest väljas.

## Geopiirde määratlemine

Geopiirded määratletakse GeoJSON-i abil, nagu ka eelmises tunnis kaardile lisatud punktid. Sel juhul ei ole tegemist `FeatureCollection` koosnevate `Point` väärtustega, vaid tegemist on `FeatureCollection` sisaldava `Polygon`.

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

Hulknurga iga punkt määratletakse massiivi pikkus- ja laiuskraadide paarina ning need punktid asuvad massiivis, mis on määratud väärtuseks `coordinates`objektis `Point` oli eelmises tunnis `coordinates` massiiv, mis sisaldas punkti jaoks kahte väärtust: laius- ja pikkuskraadi; `Polygon` korral on see aga massiivide massiiv, mis sisaldab kahte väärtust: pikkus- ja laiuskraadi.

> 💁 Pidage meeles, et GeoJSON kasutab punktide jaoks `longitude, latitude` , mitte `latitude, longitude`

Hulknurga koordinaatide massiivis on alati üks kirje rohkem kui hulknurgal punkte. Viimane kirje on sama mis esimene, sulgedes hulknurga. Näiteks ristküliku puhul oleks punkte viis.

![Koordinaatidega ristkülik](../../../../../translated_images/et/polygon-points.302193da381cb415.webp)

Ülaloleval pildil on ristkülik. Hulknurga koordinaadid algavad üleval vasakus nurgas punktist 47,-122, liiguvad seejärel paremale punkti 47,-121, siis alla punkti 46,-121, seejärel paremale punkti 46, -122 ja lõpuks tagasi üles alguspunkti 47, -122. Nii on hulknurgal viis punkti: üleval vasakul, üleval paremal, all paremal, all vasakul ja sulgemiseks taas üleval vasakul.

✅ Proovige luua GeoJSON-i hulknurk oma kodu või kooli ümber. Kasutage näiteks tööriista [GeoJSON.io](https://geojson.io/).

### Ülesanne – geopiirde määratlemine

Geopiirde kasutamiseks Azure Mapsis tuleb see kõigepealt oma Azure Mapsi kontole üles laadida. Pärast üleslaadimist saate kordumatu ID, mille abil saate kontrollida, kas punkt asub geopiirde sees. Geopiirete Azure Mapsi üleslaadimiseks tuleb kasutada Mapsi veebi-API-t. Azure Mapsi veebi-API-t saab kasutada tööriistaga [curl](https://curl.se).

> 🎓 Curl on käsureatööriist päringute saatmiseks veebiteenuste lõpp-punktidele

1. Kui kasutate Linuxit, macOS-i või Windows 10 uuemat versiooni, on curl tõenäoliselt juba installitud. Kontrollimiseks käivitage terminalis või käsureal järgmine käsk:

    ```sh
    curl --version
    ```

    Kui curl-i versiooniteavet ei kuvata, peate selle installima lehelt [curl-i allalaadimiste leht](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Looge hulknurka sisaldav GeoJSON-fail. Katsetate seda oma GPS-anduriga, seega looge hulknurk oma praeguse asukoha ümber. Võite selle ise luua, muutes ülaltoodud GeoJSON-i näidet, või kasutada näiteks tööriista [GeoJSON.io](https://geojson.io/).

    GeoJSON peab sisaldama elementi `FeatureCollection`, mis sisaldab elementi `Feature` elemendiga `geometry` tüübiga `Polygon`.

    Lisaks **PEATE** lisama ka elemendi `properties` elemendiga samale tasemele ning see peab sisaldama elementi `geometry` elementi. `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Kui kasutate tööriista [GeoJSON.io](https://geojson.io/), peate selle üksuse tühjale elemendile käsitsi lisama `properties` kas pärast JSON-faili allalaadimist või rakenduse JSON-redaktoris.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Salvestage see fail nimega `geofence.json`ja liikuge terminalis või konsoolis kausta, kuhu see salvestati.

1. GeoFence'i loomiseks käivitage järgmine curl-käsk:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Asendage `<subscription_key>` URL-is oma Azure Mapsi konto API-võtmega.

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

    > 🎓 Veebiteenuse lõpp-punktile päringut saates saate päringule parameetreid lisada, lisades `?` millele järgnevad võtme-väärtuse paarid kujul `key=value`; eraldage võtme-väärtuse paarid märgiga `&`.

1. Azure Maps ei töötle seda kohe, seega peate üleslaadimispäringu lõppemist kontrollima, kasutades päises `location` antud URL-i. Olekuteabe vaatamiseks tehke sellele aadressile GET-päring. Lisage tellimisvõti aadressi lõppu, lisades `location` URL-i lõppu `&subscription-key=<subscription_key>` ja asendades `<subscription_key>` oma Azure Mapsi konto API-võtmega. Käivitage järgmine käsk:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Asendage `<location>` päise `location` väärtusega ning `<subscription_key>` oma Azure Mapsi konto API-võtmega.

1. Kontrollige vastuses väärtust `status` . Kui see pole `Succeeded`, oodake minut ja proovige uuesti.

1. Kui olekuks on `Succeeded`, vaadake vastuses olevat väärtust `resourceLocation` . See sisaldab GeoJSON-objekti kordumatu ID üksikasju ((UDID)) . UDID on väärtus pärast `metadata/`ja see ei sisalda `api-version`. Näiteks kui `resourceLocation` oli järgmine:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    siis oleks UDID `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Punktide kontrollimine geopiirde suhtes

Kui hulknurk on Azure Mapsi üles laaditud, saate kontrollida, kas punkt asub geopiirde sees või sellest väljas. Selleks saadate veebi-API-le päringu, milles annate geopiirde UDID ning kontrollitava punkti laius- ja pikkuskraadi.

Selle päringu tegemisel saate edastada ka väärtuse nimega `searchBuffer`. See määrab, kui täpseid tulemusi Mapsi API tagastab. Seda on vaja, sest GPS pole täiesti täpne ja asukohad võivad vahel mitme meetri võrra nihkes olla. Otsingupuhvri vaikeväärtus on 50 m, kuid selle saab määrata vahemikus 0–500 m.

API-päringu tulemuses on üks osa `distance` – kaugus geopiirde serva lähima punktini. Kui punkt asub geopiirdest väljas, on väärtus positiivne, ja kui see asub geopiirde sees, on väärtus negatiivne. Kui see kaugus on otsingupuhvrist väiksem, tagastatakse tegelik kaugus meetrites; vastasel juhul on väärtus 999 või -999. 999 tähendab, et punkt asub geopiirdest kaugemal kui otsingupuhver, ja -999 tähendab, et punkt asub geopiirde sees, otsingupuhvrist kaugemal.

![50 m otsingupuhvriga geopiire ümbruses](../../../../../translated_images/et/search-buffer-and-distance.e6a79af3898183c7.webp)

Ülaloleval pildil on geopiirdel 50 m otsingupuhver.

* Geopiirde keskel ja otsingupuhvri piirist kaugel asuva punkti kaugus on **-999**
* Otsingupuhvri piirist kaugel väljaspool asuva punkti kaugus on **999**
* Geopiirde sees ja otsingupuhvris asuva punkti kaugus geopiirdest on 6 m ning kauguse väärtus on **6 m**
* Geopiirdest väljas, kuid otsingupuhvris asuva punkti kaugus geopiirdest on 39 m ning kauguse väärtus on **39 m**

Oluline on teada kaugust geopiirde servani ning võtta sõiduki asukoha põhjal otsuste tegemisel arvesse ka muud teavet, näiteks teisi GPS-näite, kiirust ja teeandmeid.

Kujutage näiteks ette, et GPS-näitude järgi sõitis sõiduk mööda teed, mis kulgeb geopiirde kõrval. Kui üksainus ebatäpne GPS-näit paigutab sõiduki geopiirde sisse, kuigi sinna ei pääse sõidukiga, võib selle näidu arvestamata jätta.

![GPS-jälg, millel sõiduk möödub mööda maanteed 520 Microsofti ülikoolilinnakust; GPS-näidud on maantee ääres, välja arvatud üks näit geotara sees](../../../../../translated_images/et/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Ülaloleval pildil on osa Microsofti ülikoolilinnakust geotaraga piiratud. Punane joon näitab 520 mööda sõitvat veoautot ning ringid tähistavad GPS-näite. Enamik neist on täpsed ja asuvad maantee 520 ääres, kuid üks ebatäpne näit asub geotara sees. See näit ei saa kuidagi õige olla – veoautol pole võimalik järsku maanteelt 520 ülikoolilinnakusse pöörata ja seejärel tagasi maanteele sõita, sest seal pole teid. Geotara kontrolliv kood peab enne geotara testi tulemuste põhjal tegutsemist arvesse võtma eelnevaid näite.

✅ Milliseid lisaandmeid peaksite kontrollima, et teha kindlaks, kas GPS-näitu saab pidada õigeks?

### Ülesanne – punktide kontrollimine geotara suhtes

1. Alustuseks koostage veebipäringu URL. Vorming on järgmine:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Asendage `<subscription_key>` oma Azure Mapsi konto API-võtmega.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Tehke selle URL-i jaoks curl-i abil GET-päring:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Kui saate vastusekoodi `BadRequest`, veateatega:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > siis puudub teie GeoJSON-is `properties` jaotis koos `geometryId`-ga. Peate oma GeoJSON-i parandama ja seejärel kordama ülaltoodud samme, et see uuesti üles laadida ja uus UDID hankida.

1. Vastus sisaldab loendit `geometries`-dest, ühe iga geomeetria kohta, mis on määratletud geotara loomiseks kasutatud GeoJSON-is. Iga geomeetria puhul on huvipakkuvad kolm välja, `distance`, `nearestLat` ja `nearestLon`.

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

    * `nearestLat` ning `nearestLon` näitavad selle testitava asukoha suhtes lähima geotara servapunkti laius- ja pikkuskraadi.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Korrake seda mitu korda geotara sees ja väljaspool asuvate asukohtadega.

## Geotara kasutamine serverita koodis

Nüüd saate oma Functionsi rakendusse lisada uue päästiku, et kontrollida IoT Hubi GPS-sündmuste andmeid geotara suhtes.

### Tarbimisrühmad

Nagu eelmistest õppetundidest mäletate, võimaldab IoT Hub taasesitada sündmusi, mille keskus on vastu võtnud, kuid mida pole töödeldud. Mis aga juhtuks, kui ühenduks mitu päästikut? Kuidas teaks keskus, millised sündmused on töödeldud?

Vastus on, et ta ei saagi seda teada! Selle asemel saate määratleda mitu eraldi ühendust sündmuste lugemiseks ning igaüks neist saab hallata lugemata sõnumite taasesitamist. Neid nimetatakse *tarbimisrühmadeks*. Lõpp-punktiga ühenduse loomisel saate määrata, millise tarbimisrühmaga soovite ühenduse luua. Teie rakenduse iga komponent loob ühenduse eri tarbimisrühmaga

![Üks IoT Hub, millel on kolm tarbimisrühma, mis edastavad samu sõnumeid kolmele erinevale Functionsi rakendusele](../../../../../translated_images/et/consumer-groups.a3262e26fc27ba20.webp)

Teoreetiliselt saab iga tarbimisrühmaga ühenduda kuni viis rakendust ja kõik need saavad saabumisel sõnumid kätte. Hea tava on lubada igale tarbimisrühmale juurdepääs ainult ühel rakendusel, et vältida sõnumite topelttöötlust ja tagada, et taaskäivitamisel töödeldakse kõik järjekorras olevad sõnumid õigesti. Näiteks kui käivitaksite oma Functionsi rakenduse nii kohalikus keskkonnas kui ka pilves, töötleksid mõlemad sõnumeid ning salvestuskontole tekiksid dubleeritud bloobid.

Kui vaatate üle `function.json` faili varem koostatud IoT Hubi päästiku jaoks, näete sündmusekeskuse päästiku sidumise jaotises tarbimisrühma:

```json
"consumerGroup": "$Default"
```

IoT Hubi loomisel luuakse vaikimisi `$Default` tarbimisrühm. Kui soovite lisada täiendava päästiku, saate selle jaoks luua uue tarbimisrühma.

> 💁 Selles õppetunnis kasutate geotara kontrollimiseks teist funktsiooni kui seda, mida kasutati GPS-andmete salvestamiseks. Nii näitame, kuidas kasutada tarbimisrühmi ning eraldada koodi, et seda oleks lihtsam lugeda ja mõista. Tootmisrakenduse arhitektuuri kujundamiseks on palju võimalusi – mõlemad saab panna ühte funktsiooni, salvestuskonto päästikuga saab käivitada geotara kontrolliva funktsiooni või kasutada mitut funktsiooni. Ühtainsat „õiget viisi” pole; see sõltub ülejäänud rakendusest ja teie vajadustest.

### Ülesanne – uue tarbimisrühma loomine

1. Käivitage järgmine käsk, et luua oma IoT Hubi jaoks uus tarbimisrühm nimega `geofence` :

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Asendage `<hub_name>` oma IoT Hubi nimega.

1. Kõigi IoT Hubi tarbimisrühmade kuvamiseks käivitage järgmine käsk:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Asendage `<hub_name>` oma IoT Hubi nimega. See kuvab kõik tarbimisrühmad.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Kui käivitasite eelmises õppetunnis IoT Hubi sündmuste jälgimise tööriista, ühendus see `$Default` tarbimisrühmaga. Seetõttu ei saa sündmuste jälgimise tööriista ja sündmusepäästikut korraga käivitada. Kui soovite mõlemat kasutada, võite kõigi oma Functionsi rakenduste jaoks kasutada teisi tarbimisrühmi ning jätta `$Default` sündmuste jälgimise tööriista jaoks.

### Ülesanne – uue IoT Hubi päästiku loomine

1. Lisage oma `gps-trigger` Functionsi rakendusse uus IoT Hubi sündmusepäästik, mille lõite eelmises õppetunnis. Pange sellele funktsioonile nimeks `geofence-trigger`.

    > ⚠️ Vajaduse korral vaadake [projekti 2 5. õppetunni juhiseid IoT Hubi sündmusepäästiku loomise kohta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Seadistage IoT Hubi ühendusstring failis `function.json` . `local.settings.json` kehtib kõigi Function Appi päästikute kohta.

1. Muutke väärtust `consumerGroup` failis `function.json` , et see viitaks uuele `geofence` tarbimisrühmale:

    ```json
    "consumerGroup": "geofence"
    ```

1. Selles päästikus peate kasutama oma Azure Mapsi konto tellimusvõtit, seega lisage faili uus kirje nimega `local.settings.json` fail `MAPS_KEY`.

1. Käivitage Functionsi rakendus, et veenduda selle ühenduse loomises ja sõnumite töötlemises. Ka eelmise õppetunni `iot-hub-trigger` käivitub ning laadib salvestusruumi bloobe üles.

    > GPS-näitude dubleerimise vältimiseks bloobi salvestusruumis saate peatada pilves töötava Functionsi rakenduse. Selleks kasutage järgmist käsku:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Asendage `<functions_app_name>` oma Functionsi rakenduse nimega.
    >
    > Saate selle hiljem järgmise käsuga taaskäivitada:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Asendage `<functions_app_name>` oma Functionsi rakenduse nimega.

### Ülesanne – geotara kontrollimine päästikust

Selles õppetunnis kasutasite varem curl-i geotara päringute tegemiseks, et näha, kas punkt asub selle sees või väljaspool. Sarnase veebipäringu saate teha ka oma päästiku seest.

1. Geotara päringu tegemiseks vajate selle UDID-d. Lisage faili uus kirje nimega `local.settings.json` fail `GEOFENCE_UDID` selle väärtusega.

1. Avage `__init__.py` fail uues `geofence-trigger` päästikus.

1. Lisage faili algusesse järgmine importlause:

    ```python
    import json
    import os
    import requests
    ```

    Pakett `requests` võimaldab teha veebipäringuid. Azure Mapsil pole Pythoni SDK-d, seega tuleb selle kasutamiseks Pythoni koodis teha veebipäringuid.

1. Lisage faili algusesse järgmised kaks rida, et hankida Mapsi tellimusvõti: `main` meetodisse:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Lisage `for event in events` tsüklisse järgmine kood, et saada igast sündmusest laius- ja pikkuskraad:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    See kood teisendab sündmuse keha JSON-i sõnastikuks ja eraldab seejärel väljast `lat` ning `lon` välja `gps` .

1. Kasutades `requests`ei pea te erinevalt curl-i näitest pikka URL-i kokku panema. Võite kasutada ainult URL-i osa ning edastada parameetrid sõnastikuna. Lisage järgmine kood kutsutava URL-i määratlemiseks ja parameetrite seadistamiseks:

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

    Sõnastiku `params` kirjed vastavad võtme-väärtuse paaridele, mida kasutasite veebipäringu tegemisel curl-i abil.

1. Lisage veebipäringu tegemiseks järgmised koodiread:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    See kutsub URL-i koos parameetritega ja saab vastuseks vastuseobjekti.

1. Lisage selle alla järgmine kood:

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

    See kood eeldab üht geomeetriat ja eraldab selle üksiku geomeetria kauguse. Seejärel logib see kauguse põhjal erinevad sõnumid.

1. Käivitage see kood. Logiväljundist näete, kas GPS-koordinaadid asuvad geotara sees või väljaspool; kui punkt on sellest kuni 50 m kaugusel, kuvatakse ka kaugus. Katsetage seda koodi eri geotaradega, lähtudes oma GPS-anduri asukohast, ning proovige andurit liigutada (näiteks ühendades selle mobiiltelefoni kaudu Wi-Fi-võrku või kasutades virtuaalses IoT-seadmes muid koordinaate) et näha, kuidas tulemus muutub.

1. Kui olete valmis, juurutage see kood pilves töötavasse Functionsi rakendusse. Ärge unustage juurutada ka uusi rakenduse sätteid.

    > ⚠️ Vajaduse korral vaadake [projekti 2 5. õppetunni juhiseid rakenduse sätete üleslaadimise kohta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Vajaduse korral vaadake [projekti 2 5. õppetunni juhiseid Functionsi rakenduse juurutamise kohta](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Selle koodi leiate kaustast [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Väljakutse

Selles õppetunnis lisasite ühe geotara, kasutades ühe hulknurgaga GeoJSON-faili. Saate korraga üles laadida mitu hulknurka, kui neil on erinevad `geometryId` väärtused jaotises `properties` .

Proovige üles laadida mitme hulknurgaga GeoJSON-fail ja muuta oma koodi nii, et see leiaks, millisele hulknurgale on GPS-koordinaadid kõige lähemal või millise sees need asuvad.

## Loengu järeltest

[Loengu järeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Ülevaade ja iseseisev õppimine

* Lugege geotarade ja nende kasutusjuhtude kohta lisaks [Vikipeedia geotarade lehelt](https://en.wikipedia.org/wiki/Geo-fence).
* Lugege Azure Mapsi geotara API kohta lisaks [Microsoft Azure Mapsi ruumilise API „Get Geofence” dokumentatsioonist](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Lugege tarbimisrühmade kohta lisaks [Microsofti dokumentatsiooni Azure Event Hubsi funktsioonide ja terminoloogia lehelt „Event consumers”](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Ülesanne

[Teavituste saatmine Twilio abil](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->