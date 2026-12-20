# Geotvoros

![Šios pamokos apžvalga, pateikta eskizais](../../../../../translated_images/lt/lesson-14.63980c5150ae3c15.webp)

> Eskizą sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnę versiją.

Šiame vaizdo įraše apžvelgiamos geotvoros ir jų naudojimas „Azure Maps“ – temos, kurias aptarsime šioje pamokoje:

[![Geotvorų naudojimas su „Azure Maps“ laidoje „Microsoft Developer IoT“](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Spustelėkite aukščiau esantį paveikslėlį, kad peržiūrėtumėte vaizdo įrašą

## Testas prieš paskaitą

[Testas prieš paskaitą](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Įvadas

Per pastarąsias 3 pamokas naudojote daiktų internetą, kad nustatytumėte sunkvežimių, vežančių jūsų ūkyje užaugintą produkciją į perdirbimo centrą, vietą. Užfiksavote GPS duomenis, nusiuntėte juos į debesį saugoti ir vizualizavote žemėlapyje. Kitas žingsnis, padėsiantis padidinti tiekimo grandinės efektyvumą, – gauti įspėjimą, kai sunkvežimis netrukus atvyks į perdirbimo centrą, kad iškrovimo komanda galėtų iš anksto pasiruošti krautuvus ir kitą įrangą. Taip jie galės greitai iškrauti krovinį, o jums nereikės mokėti už sunkvežimio ir vairuotojo laukimą.

Šioje pamokoje sužinosite apie geotvoras – apibrėžtas geografines sritis, pavyzdžiui, teritoriją, esančią per 2 minučių kelio automobiliu nuo perdirbimo centro, ir kaip patikrinti, ar GPS koordinatės yra geotvoros viduje, ar už jos ribų, kad galėtumėte nustatyti, ar jūsų GPS jutiklis atvyko į teritoriją, ar ją paliko.

Šioje pamokoje aptarsime:

* [Kas yra geotvoros](#what-are-geofences)
* [Geotvoros apibrėžimas](#defining-a-geofence)
* [Taškų tikrinimas pagal geotvorą](#testing-points-against-a-geofence)
* [Geotvorų naudojimas serverless kode](#use-geofences-from-serverless-code)

> 🗑 Tai paskutinė šio projekto pamoka, todėl baigę ją ir užduotį nepamirškite išvalyti debesijos paslaugų. Paslaugų reikės užduočiai atlikti, todėl pirmiausia būtinai ją atlikite.
>
> Jei reikia nurodymų, kaip tai padaryti, žr. [projekto išvalymo vadovą](../../../clean-up.md) .

## Kas yra geotvoros

Geotvora yra virtuali realios geografinės srities riba. Geotvoros gali būti apskritimai, apibrėžiami tašku ir spinduliu (pavyzdžiui, 100 m pločio apskritimas aplink pastatą), arba daugiakampiai, apimantys tokią teritoriją kaip mokyklos zona, miesto ribos ar universiteto arba biurų miestelio teritorija.

![Geotvorų pavyzdžiai: apskritimo formos geotvora aplink „Microsoft“ įmonės parduotuvę ir daugiakampio formos geotvora aplink „Microsoft“ vakarinį miestelį](../../../../../translated_images/lt/geofence-examples.172fbc534665769f.webp)

> 💁 Gali būti, kad geotvoras jau naudojote to nežinodami. Jei „iOS“ priminimų programėlėje arba „Google Keep“ nustatėte priminimą pagal vietą, vadinasi, naudojote geotvorą. Šios programėlės pagal nurodytą vietą nustato geotvorą ir praneša, kai telefonas į ją patenka.

Yra daug priežasčių, kodėl norėtumėte žinoti, ar transporto priemonė yra geotvoros viduje, ar už jos ribų:

* Pasiruošimas iškrovimui – pranešimas, kad transporto priemonė atvyko į vietą, leidžia komandai pasiruošti ją iškrauti ir sutrumpina transporto priemonės laukimo laiką. Taip vairuotojas per dieną gali pristatyti daugiau krovinių, mažiau laiko laukdamas.
* Mokesčių laikymasis – kai kurios šalys, pavyzdžiui, Naujoji Zelandija, dyzelinėms transporto priemonėms taiko kelių mokesčius, apskaičiuojamus pagal transporto priemonės svorį važiuojant viešaisiais keliais. Naudodami geotvoras galite stebėti viešaisiais keliais, o ne privačiais keliais, pavyzdžiui, ūkiuose ar miško kirtimo teritorijose, nuvažiuotą atstumą.
* Apsauga nuo vagysčių – jei transporto priemonė turėtų likti tam tikroje teritorijoje, pavyzdžiui, ūkyje, o iš jos išvažiuoja, ji galėjo būti pavogta.
* Vietos reikalavimų laikymasis – kai kurios darbo aikštelės, ūkio ar gamyklos dalys gali būti neprieinamos tam tikroms transporto priemonėms, pavyzdžiui, transporto priemonėms, vežančioms dirbtines trąšas ir pesticidus, gali būti draudžiama įvažiuoti į laukus, kuriuose auginama ekologiška produkcija. Jei transporto priemonė įvažiuoja į geotvorą, ji neatitinka reikalavimų, todėl apie tai galima pranešti vairuotojui.

✅ Ar galite sugalvoti kitų geotvorų naudojimo būdų?

„Azure Maps“ – paslauga, kurią praėjusioje pamokoje naudojote GPS duomenims vizualizuoti, – leidžia apibrėžti geotvoras ir patikrinti, ar taškas yra geotvoros viduje, ar už jos ribų.

## Geotvoros apibrėžimas

Geotvoros apibrėžiamos naudojant GeoJSON, kaip ir taškai, pridėti prie žemėlapio praėjusioje pamokoje. Šiuo atveju vietoj `FeatureCollection` masyvo `Point` reikšmių, naudojamas `FeatureCollection` objektas, kuriame yra `Polygon`.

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

Kiekvienas daugiakampio taškas apibrėžiamas kaip ilgumos ir platumos pora masyve, o šie taškai sudėti į masyvą, kuris nustatomas kaip `coordinates`Jei `Point` praėjusioje pamokoje, `coordinates` buvo masyvas su 2 reikšmėmis – platuma ir ilguma – skirtas `Polygon` tai yra masyvų masyvas, kuriame yra 2 reikšmės: ilguma ir platuma.

> 💁 Atminkite, GeoJSON taškams naudoja `longitude, latitude` , o ne `latitude, longitude`

Daugiakampio koordinačių masyve visada yra 1 elementu daugiau nei daugiakampyje esančių taškų skaičius. Paskutinis elementas sutampa su pirmuoju ir uždaro daugiakampį. Pavyzdžiui, stačiakampis turėtų 5 taškus.

![Stačiakampis su koordinatėmis](../../../../../translated_images/lt/polygon-points.302193da381cb415.webp)

Aukščiau esančiame paveikslėlyje pavaizduotas stačiakampis. Daugiakampio koordinatės prasideda viršutiniame kairiajame kampe ties 47,-122, tada eina į dešinę iki 47,-121, žemyn iki 46,-121, į dešinę iki 46,-122, o tada atgal aukštyn iki pradinio taško 47,-122. Taip gaunami 5 daugiakampio taškai: viršutinis kairysis, viršutinis dešinysis, apatinis dešinysis, apatinis kairysis ir viršutinis kairysis, uždarantis daugiakampį.

✅ Pabandykite sukurti GeoJSON daugiakampį aplink savo namus arba mokyklą. Naudokite tokį įrankį kaip [GeoJSON.io](https://geojson.io/).

### Užduotis – apibrėžti geotvorą

Norint naudoti geotvorą „Azure Maps“, pirmiausia ją reikia įkelti į „Azure Maps“ paskyrą. Įkėlę gausite unikalų ID, kurį galėsite naudoti taškui pagal geotvorą patikrinti. Norėdami įkelti geotvoras į „Azure Maps“, turite naudoti žiniatinklio žemėlapių API. „Azure Maps“ žiniatinklio API galite iškviesti naudodami įrankį, vadinamą [curl](https://curl.se).

> 🎓 „Curl“ yra komandų eilutės įrankis, skirtas užklausoms žiniatinklio galiniams taškams siųsti

1. Jei naudojate „Linux“, „macOS“ arba naujesnę „Windows 10“ versiją, tikriausiai „curl“ jau yra įdiegtas. Norėdami patikrinti, terminale arba komandų eilutėje paleiskite:

    ```sh
    curl --version
    ```

    Jei nematote „curl“ versijos informacijos, turėsite jį įdiegti iš [curl atsisiuntimų puslapio](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Sukurkite GeoJSON failą su daugiakampiu. Jį tikrinsite naudodami GPS jutiklį, todėl sukurkite daugiakampį aplink dabartinę savo vietą. Galite jį sukurti rankiniu būdu, redaguodami anksčiau pateiktą GeoJSON pavyzdį, arba naudoti tokį įrankį kaip [GeoJSON.io](https://geojson.io/).

    GeoJSON faile turi būti `FeatureCollection`, kuriame yra `Feature` su `geometry` tipo `Polygon`.

    Taip pat **PRIVALOTE** pridėti elementą `properties` elemento lygmeniu, kuriame yra `geometry` elementas, ir jame turi būti `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Jei naudojate [GeoJSON.io](https://geojson.io/), šį elementą turėsite rankiniu būdu pridėti prie tuščio `properties` elemento – atsisiuntę JSON failą arba programėlės JSON rengyklėje.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Įrašykite šį failą pavadinimu `geofence.json`ir terminale arba konsolėje pereikite į vietą, kurioje jis įrašytas.

1. Paleiskite šią curl komandą, kad sukurtumėte geotvorą:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    URL adrese pakeiskite `<subscription_key>` į savo „Azure Maps“ paskyros API raktą.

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

    > 🎓 Kai siunčiate užklausą žiniatinklio galiniam taškui, galite perduoti jai parametrus, pridėdami `?` ir po jo rakto bei reikšmės poras, atskirtas `key=value`, `&`.

1. „Azure Maps“ to neapdoroja iš karto, todėl turėsite patikrinti, ar įkėlimo užklausa baigta, naudodami URL, pateiktą `location` antraštėje. Norėdami patikrinti būseną, šiuo adresu pateikite GET užklausą. Prenumeratos raktą turėsite pridėti prie `location` URL adreso pabaigos, pridėdami `&subscription-key=<subscription_key>` pabaigoje ir pakeisdami `<subscription_key>` savo „Azure Maps“ paskyros API raktu. Paleiskite šią komandą:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Pakeiskite `<location>` reikšme iš `location` antraštės, o `<subscription_key>` – savo „Azure Maps“ paskyros API raktu.

1. Patikrinkite atsakymo reikšmę `status` . Jei ji nėra `Succeeded`, palaukite minutę ir bandykite dar kartą.

1. Kai būsena tampa `Succeeded`, patikrinkite atsakymo `resourceLocation` . Jame pateikiama išsami informacija apie unikalų ID (vadinamą UDID) GeoJSON objektui. UDID yra reikšmė po `metadata/`, neįskaitant `api-version`. Pavyzdžiui, jei `resourceLocation` būtų:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    tuomet UDID būtų `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Taškų tikrinimas pagal geotvorą

Įkėlę daugiakampį į „Azure Maps“, galite patikrinti tašką ir nustatyti, ar jis yra geotvoros viduje, ar už jos ribų. Tam reikia pateikti žiniatinklio API užklausą, nurodant geotvoros UDID ir tikrinamo taško platumą bei ilgumą.

Pateikdami šią užklausą taip pat galite perduoti reikšmę, vadinamą `searchBuffer`. Ji nurodo „Maps“ API, kokiu tikslumu pateikti rezultatus. Taip yra todėl, kad GPS nėra visiškai tikslus, o vietos duomenys kartais gali klysti keliais ar net daugiau metrų. Numatytoji paieškos buferio reikšmė yra 50 m, tačiau galite nustatyti reikšmę nuo 0 m iki 500 m.

Kai pateikiami API iškvietimo rezultatai, viena iš jų dalių yra `distance` atstumas iki artimiausio geotvoros ribos taško: jei taškas yra už geotvoros ribų, reikšmė teigiama, o jei jos viduje – neigiama. Jei šis atstumas mažesnis už paieškos buferį, pateikiamas tikrasis atstumas metrais, kitu atveju reikšmė yra 999 arba -999. 999 reiškia, kad taškas yra už geotvoros ribų daugiau nei per paieškos buferio atstumą, o -999 – kad jis yra geotvoros viduje daugiau nei per paieškos buferio atstumą.

![Geotvora su 50 m paieškos buferiu aplink ją](../../../../../translated_images/lt/search-buffer-and-distance.e6a79af3898183c7.webp)

Aukščiau esančiame paveikslėlyje geotvoros paieškos buferis yra 50 m.

* Geotvoros centre esantis taškas, gerokai nutolęs nuo paieškos buferio ribos, yra tokiu atstumu: **-999**
* Taškas, esantis gerokai už paieškos buferio ribų, yra tokiu atstumu: **999**
* Geotvoros viduje ir paieškos buferyje esantis taškas, nutolęs 6 m nuo geotvoros, yra tokiu atstumu: **6 m**
* Už geotvoros ribų, bet paieškos buferyje esantis taškas, nutolęs 39 m nuo geotvoros, yra tokiu atstumu: **39 m**

Priimant sprendimus pagal transporto priemonės vietą, svarbu žinoti atstumą iki geotvoros ribos ir įvertinti jį kartu su kita informacija, pavyzdžiui, kitais GPS rodmenimis, greičiu ir kelio duomenimis.

Pavyzdžiui, įsivaizduokite, kad GPS rodmenys rodo, jog transporto priemonė važiavo keliu, kuris eina palei geotvorą. Jei vienas GPS rodmuo yra netikslus ir rodo, kad transporto priemonė yra geotvoros viduje, nors į ją neįmanoma įvažiuoti, šį rodmenį galima ignoruoti.

![GPS maršrutas, kuriame matyti, kaip transporto priemonė važiuoja pro „Microsoft“ miestelį 520 keliu: GPS rodmenys užfiksuoti palei kelią, išskyrus vieną, kuris pateko į geotvoros vidų](../../../../../translated_images/lt/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Aukščiau pateiktame paveikslėlyje geotvora apima dalį „Microsoft“ miestelio. Raudona linija žymi sunkvežimio maršrutą 520 keliu, o apskritimai – GPS rodmenis. Dauguma jų yra tikslūs ir užfiksuoti palei 520 kelią, tačiau vienas netikslus rodmuo pateko į geotvoros vidų. Šis rodmuo negali būti teisingas – sunkvežimis negali staiga nuvažiuoti nuo 520 kelio į miestelį ir vėl grįžti į 520 kelią, nes ten nėra kelių. Prieš imantis veiksmų pagal geotvoros testo rezultatus, kodas turės atsižvelgti į ankstesnius rodmenis.

✅ Kokius papildomus duomenis reikėtų patikrinti, kad nustatytumėte, ar GPS rodmenį galima laikyti teisingu?

### Užduotis – patikrinti taškus pagal geotvorą

1. Pirmiausia sukurkite žiniatinklio API užklausos URL. Jo formatas:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Pakeiskite `<subscription_key>` savo „Azure Maps“ paskyros API raktu.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Naudodami curl, išsiųskite GET užklausą šiuo URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Jei gaunate atsakymo kodą `BadRequest`, su šia klaida:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > tuomet jūsų GeoJSON trūksta `properties` skyriaus su `geometryId`. Turėsite pataisyti GeoJSON, tada pakartoti anksčiau nurodytus veiksmus, kad vėl jį įkeltumėte ir gautumėte naują UDID.

1. Atsakyme bus pateiktas `geometries`sąrašas – po vieną kiekvienam daugiakampiui, apibrėžtam geotvorai sukurti naudotame GeoJSON. Kiekviena geometrija turi 3 svarbius laukus: `distance`, `nearestLat` ir `nearestLon`.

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

    * `nearestLat` ir `nearestLon` yra arčiausiai tikrinamos vietos esančio taško ant geotvoros krašto platuma ir ilguma.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Pakartokite tai kelis kartus su vietomis geotvoros viduje ir išorėje.

## Geotvorių naudojimas serverless kode

Dabar savo Functions programoje galite pridėti naują aktyviklį, kuris tikrins IoT Hub GPS įvykių duomenis pagal geotvorą.

### Vartotojų grupės

Kaip prisimenate iš ankstesnių pamokų, IoT Hub leidžia pakartotinai atkurti įvykius, kuriuos centras gavo, bet dar neapdorojo. Tačiau kas nutiktų, jei prisijungtų keli aktyvikliai? Kaip jis žinos, kuris aktyviklis apdorojo kuriuos įvykius?

Atsakymas – jis to negali žinoti! Vietoj to galite apibrėžti kelis atskirus ryšius įvykiams skaityti, ir kiekvienas jų gali atskirai tvarkyti neskaitytų pranešimų atkūrimą. Jie vadinami *vartotojų grupėmis*. Prisijungdami prie galinio punkto galite nurodyti, prie kurios vartotojų grupės norite prisijungti. Kiekvienas jūsų programos komponentas prisijungs prie skirtingos vartotojų grupės

![Vienas IoT Hub su 3 vartotojų grupėmis, kurios tuos pačius pranešimus paskirsto 3 skirtingoms Functions programoms](../../../../../translated_images/lt/consumer-groups.a3262e26fc27ba20.webp)

Teoriškai prie kiekvienos vartotojų grupės gali prisijungti iki 5 programų ir visos jos gaus gautus pranešimus. Geriausia praktika – leisti kiekvieną vartotojų grupę pasiekti tik vienai programai, kad pranešimai nebūtų apdorojami pakartotinai ir paleidus programą iš naujo būtų tinkamai apdoroti visi eilėje esantys pranešimai. Pavyzdžiui, jei paleistumėte savo Functions programą vietoje ir kartu vykdytumėte ją debesyje, abi apdorotų pranešimus, todėl saugyklos paskyroje būtų įrašyti besidubliuojantys blob objektai.

Jei peržiūrėsite `function.json` failą, skirtą ankstesnėje pamokoje sukurtam IoT Hub aktyvikliui, įvykių telkinio aktyviklio susiejimo skyriuje matysite vartotojų grupę:

```json
"consumerGroup": "$Default"
```

Sukūrus IoT Hub, pagal numatytuosius nustatymus sukuriama `$Default` vartotojų grupė. Jei norite pridėti papildomą aktyviklį, galite tai padaryti naudodami naują vartotojų grupę.

> 💁 Šioje pamokoje geotvorai tikrinti naudosite kitą funkciją nei ta, kuri naudojama GPS duomenims saugoti. Taip parodoma, kaip naudoti vartotojų grupes ir atskirti kodą, kad jį būtų lengviau skaityti ir suprasti. Gamybinėje programoje tai galima suprojektuoti įvairiai – abi funkcijas įdėti į vieną funkciją, naudoti saugyklos paskyros aktyviklį funkcijai, kuri tikrina geotvorą, paleisti arba naudoti kelias funkcijas. Vieno „teisingo būdo“ nėra – tai priklauso nuo likusios programos dalies ir jūsų poreikių.

### Užduotis – sukurti naują vartotojų grupę

1. Vykdykite šią komandą, kad sukurtumėte naują vartotojų grupę pavadinimu `geofence` savo IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` pavadinimu, kurį suteikėte savo IoT Hub.

1. Jei norite peržiūrėti visas IoT Hub vartotojų grupes, vykdykite šią komandą:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` pavadinimu, kurį suteikėte savo IoT Hub. Bus pateiktas visų vartotojų grupių sąrašas.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Ankstesnėje pamokoje paleidę IoT Hub įvykių stebėjimo įrankį, jis prisijungė prie `$Default` vartotojų grupės. Todėl negalite vienu metu paleisti įvykių stebėjimo įrankio ir įvykių aktyviklio. Jei norite paleisti abu, visoms savo Functions programoms galite naudoti kitas vartotojų grupes, o `$Default` palikti įvykių stebėjimo įrankiui.

### Užduotis – sukurti naują IoT Hub aktyviklį

1. Pridėkite naują IoT Hub įvykių aktyviklį prie `gps-trigger` Functions programos, kurią sukūrėte ankstesnėje pamokoje. Pavadinkite šią funkciją `geofence-trigger`.

    > ⚠️ Jei reikia, galite peržiūrėti [IoT Hub įvykių aktyviklio kūrimo instrukcijas iš 2 projekto 5 pamokos](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Sukonfigūruokite IoT Hub ryšio eilutę faile `function.json` . `local.settings.json` bendra visiems Function App aktyvikliams.

1. Atnaujinkite reikšmę `consumerGroup` faile `function.json` taip, kad būtų naudojama nauja `geofence` vartotojų grupė:

    ```json
    "consumerGroup": "geofence"
    ```

1. Šiame aktyviklyje turėsite naudoti „Azure Maps“ paskyros prenumeratos raktą, todėl į failą įtraukite naują įrašą `local.settings.json` pavadinimu `MAPS_KEY`.

1. Paleiskite Functions programą ir patikrinkite, ar ji prisijungia bei apdoroja pranešimus. Taip pat veiks ankstesnėje pamokoje naudotas `iot-hub-trigger` ir į saugyklą įkels blob objektus.

    > Kad saugykloje nesidubliuotų GPS rodmenys, galite sustabdyti debesyje veikiančią Functions programą. Tam vykdykite šią komandą:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Pakeiskite `<functions_app_name>` pavadinimu, kurį suteikėte savo Functions programai.
    >
    > Vėliau galite ją paleisti iš naujo šia komanda:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Pakeiskite `<functions_app_name>` pavadinimu, kurį suteikėte savo Functions programai.

### Užduotis – išbandyti geotvorą iš aktyviklio

Anksčiau šioje pamokoje naudojote curl geotvorai pateikti užklausą ir patikrinti, ar taškas yra jos viduje, ar išorėje. Panašią žiniatinklio užklausą galite pateikti ir iš savo aktyviklio.

1. Norint pateikti geotvoros užklausą, reikia jos UDID. Į failą įtraukite naują įrašą `local.settings.json` pavadinimu `GEOFENCE_UDID` ir nustatykite šią reikšmę.

1. Atidarykite `__init__.py` failą iš naujo `geofence-trigger` aktyviklio.

1. Failo viršuje pridėkite šią importavimo eilutę:

    ```python
    import json
    import os
    import requests
    ```

    Paketas `requests` leidžia siųsti žiniatinklio API užklausas. „Azure Maps“ neturi Python SDK, todėl norėdami jį naudoti Python kode, turite siųsti žiniatinklio API užklausas.

1. Pridėkite šias 2 eilutes į pradžią `main` metodo, kad gautumėte „Maps“ prenumeratos raktą:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Cikle `for event in events` pridėkite šį kodą, kad iš kiekvieno įvykio gautumėte platumą ir ilgumą:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Šis kodas įvykio turinyje esantį JSON konvertuoja į žodyną, tada iš jo ištraukia `lat` ir `lon` iš lauko `gps` .

1. Naudodami `requests`, užuot kūrę ilgą URL, kaip tai darėte su curl, galite naudoti tik URL dalį ir perduoti parametrus kaip žodyną. Pridėkite šį kodą, kad apibrėžtumėte iškviečiamą URL ir sukonfigūruotumėte parametrus:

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

    Žodyno `params` elementai atitiks rakto ir reikšmės poras, kurias naudojote siųsdami žiniatinklio API užklausą per curl.

1. Pridėkite šias kodo eilutes, kad iškviestumėte žiniatinklio API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Taip iškviečiamas URL su parametrais ir gaunamas atsakymo objektas.

1. Po juo pridėkite šį kodą:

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

    Šiame kode daroma prielaida, kad yra 1 geometrija, ir iš jos išgaunamas atstumas. Tada, atsižvelgiant į atstumą, įrašomi skirtingi pranešimai.

1. Paleiskite šį kodą. Žurnalo išvestyje matysite, ar GPS koordinatės yra geotvoros viduje, ar išorėje; jei taškas yra ne toliau kaip 50 m, bus rodomas ir atstumas. Išbandykite šį kodą su skirtingomis geotvoromis, parinktomis pagal GPS jutiklio vietą, pamėginkite perkelti jutiklį (pavyzdžiui, prijungtą prie mobiliojo telefono per „Wi-Fi“ interneto bendrinimo funkciją, arba pakeisti virtualaus IoT įrenginio koordinates) ir pažiūrėkite, kaip tai keičiasi.

1. Kai būsite pasirengę, įdiekite šį kodą į debesyje veikiančią Functions programą. Nepamirškite įdiegti naujų programos parametrų.

    > ⚠️ Jei reikia, galite peržiūrėti [programos parametrų įkėlimo instrukcijas iš 2 projekto 5 pamokos](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Jei reikia, galite peržiūrėti [Functions programos diegimo instrukcijas iš 2 projekto 5 pamokos](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Šį kodą rasite aplanke [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Iššūkis

Šioje pamokoje pridėjote vieną geotvorą naudodami GeoJSON failą su vienu daugiakampiu. Vienu metu galite įkelti kelis daugiakampius, jei jų `geometryId` reikšmės `properties` skyriuje skiriasi.

Pabandykite įkelti GeoJSON failą su keliais daugiakampiais ir pakoreguoti kodą, kad būtų nustatyta, kuriam daugiakampiui GPS koordinatės yra arčiausiai arba kurio viduje jos yra.

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie geotvoras ir kai kuriuos jų naudojimo atvejus skaitykite [Vikipedijos puslapyje apie geotvoras](https://en.wikipedia.org/wiki/Geo-fence).
* Daugiau apie „Azure Maps“ geotvorų API skaitykite [„Microsoft Azure Maps Spatial“ dokumentacijoje „Get Geofence“](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Daugiau apie vartotojų grupes skaitykite [„Microsoft“ dokumentacijoje „Azure Event Hubs“ funkcijos ir terminija – įvykių vartotojai](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Užduotis

[Siųsti pranešimus naudojant „Twilio“](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->