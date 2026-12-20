# Geozóny

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-14.63980c5150ae3c15.webp)

> Sketchnot od [Nityu Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Toto video poskytuje prehľad geozón a ich používania v Azure Maps. Týmto témam sa budeme venovať v tejto lekcii:

[![Geofencing s Azure Maps v relácii Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Úvod

V posledných 3 lekciách ste pomocou IoT určovali polohu nákladných áut, ktoré prevážajú vašu úrodu z farmy do spracovateľského strediska. Zaznamenali ste údaje GPS, odoslali ich do cloudu na uloženie a zobrazili na mape. Ďalším krokom na zvýšenie efektivity vášho dodávateľského reťazca je dostať upozornenie, keď sa nákladné auto blíži k spracovateľskému stredisku, aby sa posádka potrebná na vyloženie mohla pripraviť s vysokozdvižnými vozíkmi a ďalším vybavením hneď po príchode vozidla. Vďaka tomu ho budú môcť rýchlo vyložiť a vy nebudete platiť za to, že nákladné auto a vodič musia čakať.

V tejto lekcii sa dozviete o geozónach – definovaných geografických oblastiach, napríklad o území vzdialenom do 2 minút jazdy od spracovateľského strediska – a o tom, ako zistiť, či sa súradnice GPS nachádzajú vnútri alebo mimo geozóny, aby ste mohli zistiť, či váš snímač GPS do oblasti dorazil alebo ju opustil.

V tejto lekcii sa budeme venovať týmto témam:

* [Čo sú geozóny](#what-are-geofences)
* [Definovanie geozóny](#defining-a-geofence)
* [Testovanie bodov vzhľadom na geozónu](#testing-points-against-a-geofence)
* [Používanie geozón v bezserverovom kóde](#use-geofences-from-serverless-code)

> 🗑 Toto je posledná lekcia v tomto projekte. Po jej dokončení a vypracovaní zadania nezabudnite odstrániť svoje cloudové služby. Na vypracovanie zadania ich budete potrebovať, preto ho najskôr dokončite.
>
> V prípade potreby si pozrite [príručku na vyčistenie projektu](../../../clean-up.md) s pokynmi, ako na to.

## Čo sú geozóny

Geozóna je virtuálna hranica skutočnej geografickej oblasti. Geozóny môžu byť kruhy definované bodom a polomerom (napríklad kruh s priemerom 100 m okolo budovy)alebo mnohouholník pokrývajúci oblasť, ako je školská zóna, hranice mesta alebo univerzitný či kancelársky areál.

![Príklady geozón: kruhová geozóna okolo firemnej predajne Microsoftu a mnohouholníková geozóna okolo západného areálu Microsoftu](../../../../../translated_images/sk/geofence-examples.172fbc534665769f.webp)

> 💁 Možno ste už geozóny používali bez toho, aby ste o tom vedeli. Ak ste si v aplikácii Pripomienky pre iOS alebo v službe Google Keep nastavili pripomenutie podľa polohy, použili ste geozónu. Tieto aplikácie vytvoria geozónu podľa zadanej polohy a upozornia vás, keď do nej váš telefón vstúpi.

Existuje mnoho dôvodov, prečo potrebujete vedieť, či sa vozidlo nachádza vnútri alebo mimo geozóny:

* Príprava na vyloženie – upozornenie, že vozidlo dorazilo na miesto, umožní posádke pripraviť sa na jeho vyloženie a skrátiť čas, počas ktorého vozidlo čaká. Vodič tak môže počas dňa uskutočniť viac dodávok a menej čakať.
* Dodržiavanie daňových predpisov – niektoré krajiny, napríklad Nový Zéland, vyberajú cestnú daň za dieselové vozidlá podľa ich hmotnosti, ale iba pri jazde po verejných cestách. Pomocou geozón môžete sledovať kilometre najazdené po verejných cestách v porovnaní so súkromnými cestami v areáloch, ako sú farmy alebo ťažobné oblasti.
* Monitorovanie krádeže – ak sa vozidlo má zdržiavať iba v určitej oblasti, napríklad na farme, a opustí geozónu, mohlo byť ukradnuté.
* Dodržiavanie pravidiel na pracovisku – niektoré časti pracoviska, farmy alebo továrne môžu byť pre určité vozidlá zakázané. Napríklad vozidlá prevážajúce umelé hnojivá a pesticídy nesmú jazdiť na polia, kde sa pestujú bioprodukty. Ak vozidlo vstúpi do geozóny, znamená to, že porušuje pravidlá, a vodiča možno upozorniť.

✅ Napadajú vám ďalšie možnosti využitia geozón?

Azure Maps, služba, ktorú ste v predchádzajúcej lekcii použili na vizualizáciu údajov GPS, umožňuje definovať geozóny a potom testovať, či sa bod nachádza vnútri alebo mimo geozóny.

## Definovanie geozóny

Geozóny sa definujú pomocou GeoJSON, rovnako ako body pridané na mapu v predchádzajúcej lekcii. V tomto prípade namiesto `FeatureCollection` s `Point` hodnotami ide o `FeatureCollection` obsahujúci `Polygon`.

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

Každý bod mnohouholníka je definovaný ako dvojica zemepisnej dĺžky a šírky v poli a tieto body sa nachádzajú v poli, ktoré je nastavené ako `coordinates`V `Point` z predchádzajúcej lekcie bolo `coordinates` pole obsahujúce 2 hodnoty, zemepisnú šírku a dĺžku, pre `Polygon` ide o pole polí, ktoré obsahujú 2 hodnoty: zemepisnú dĺžku a šírku.

> 💁 Nezabudnite, že GeoJSON používa `longitude, latitude` pre body, nie `latitude, longitude`

Pole súradníc mnohouholníka má vždy o 1 položku viac, ako je počet jeho bodov. Posledná položka je rovnaká ako prvá, čím sa mnohouholník uzatvára. Napríklad obdĺžnik by mal 5 bodov.

![Obdĺžnik so súradnicami](../../../../../translated_images/sk/polygon-points.302193da381cb415.webp)

Na obrázku vyššie je obdĺžnik. Súradnice mnohouholníka začínajú vľavo hore na hodnote 47,-122, pokračujú doprava na 47,-121, potom nadol na 46,-121, ďalej doprava na 46,-122 a napokon späť nahor do počiatočného bodu 47,-122. Mnohouholník má teda 5 bodov – vľavo hore, vpravo hore, vpravo dole, vľavo dole a potom znova vľavo hore, čím sa uzatvorí.

✅ Skúste vytvoriť mnohouholník GeoJSON okolo svojho domu alebo školy. Použite nástroj, ako je [GeoJSON.io](https://geojson.io/).

### Úloha – definovanie geozóny

Ak chcete používať geozónu v Azure Maps, musíte ju najskôr nahrať do svojho konta Azure Maps. Po nahratí získate jedinečné ID, pomocou ktorého môžete testovať, či sa bod nachádza v geozóne. Ak chcete nahrať geozóny do Azure Maps, musíte použiť webové rozhranie API služby Maps. Webové rozhranie API služby Azure Maps môžete volať pomocou nástroja s názvom [curl](https://curl.se).

> 🎓 Curl je nástroj príkazového riadka na odosielanie požiadaviek na webové koncové body

1. Ak používate Linux, macOS alebo novšiu verziu Windowsu 10, pravdepodobne už máte curl nainštalovaný. Otvorte terminál alebo príkazový riadok a spustite nasledujúci príkaz:

    ```sh
    curl --version
    ```

    Ak sa nezobrazia informácie o verzii curl, budete si ho musieť nainštalovať zo stránky [na stiahnutie curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Vytvorte súbor GeoJSON obsahujúci mnohouholník. Budete ho testovať pomocou svojho snímača GPS, preto vytvorte mnohouholník okolo svojej aktuálnej polohy. Môžete ho vytvoriť ručne úpravou vyššie uvedeného príkladu GeoJSON alebo použiť nástroj, ako je [GeoJSON.io](https://geojson.io/).

    GeoJSON musí obsahovať `FeatureCollection`obsahujúci `Feature` s `geometry` typu `Polygon`.

    Musíte **BEZPODMIENEČNE** pridať aj prvok `properties` na rovnakej úrovni ako prvok `geometry` a musí obsahovať `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Ak použijete [GeoJSON.io](https://geojson.io/), budete musieť túto položku ručne pridať do prázdneho prvku `properties` buď po stiahnutí súboru JSON, alebo v editore JSON v aplikácii.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Uložte tento súbor ako `geofence.json`a v termináli alebo konzole prejdite do umiestnenia, kam ste ho uložili.

1. Spustením nasledujúceho príkazu curl vytvorte geozónu:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    V adrese URL nahraďte `<subscription_key>` kľúčom API svojho konta Azure Maps.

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

    > 🎓 Pri volaní webového koncového bodu môžete požiadavke odovzdať parametre tak, že pridáte `?` a zaň dvojice kľúč – hodnota `key=value`pričom jednotlivé dvojice kľúč – hodnota oddeľte znakom `&`.

1. Azure Maps požiadavku nespracuje okamžite. Musíte preto pomocou adresy URL uvedenej v hlavičke `location` skontrolovať, či sa nahrávanie dokončilo. Odošlite požiadavku GET na túto adresu a zistite stav. Na koniec adresy `location` budete musieť pridať svoj kľúč predplatného pridaním `&subscription-key=<subscription_key>` na koniec a nahradením `<subscription_key>` kľúčom API svojho konta Azure Maps. Spustite nasledujúci príkaz:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Nahraďte `<location>` hodnotou z hlavičky `location` a `<subscription_key>` kľúčom API svojho konta Azure Maps.

1. Skontrolujte hodnotu `status` v odpovedi. Ak nie je `Succeeded`, počkajte minútu a skúste to znova.

1. Keď sa stav zmení na `Succeeded`, pozrite sa na `resourceLocation` v odpovedi. Obsahuje podrobnosti o jedinečnom ID (známom ako UDID) objektu GeoJSON. UDID je hodnota za `metadata/`a nezahŕňa `api-version`. Ak napríklad `resourceLocation` vyzeralo takto:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID by bolo `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Testovanie bodov vzhľadom na geozónu

Po nahratí mnohouholníka do Azure Maps môžete otestovať bod a zistiť, či sa nachádza vnútri alebo mimo geozóny. Urobíte to odoslaním požiadavky na webové rozhranie API, ktorej odovzdáte UDID geozóny a zemepisnú šírku a dĺžku testovaného bodu.

Pri tejto požiadavke môžete odovzdať aj hodnotu s názvom `searchBuffer`. Tá určuje, akú presnosť má rozhranie API služby Maps použiť pri vracaní výsledkov. GPS totiž nie je úplne presné a poloha sa niekedy môže líšiť o niekoľko metrov či viac. Predvolená hodnota vyhľadávacej tolerancie je 50 m, ale môžete nastaviť hodnotu od 0 m do 500 m.

Jednou zo súčastí výsledku vráteného volaním rozhrania API je `distance` vzdialenosť meraná od najbližšieho bodu na okraji geozóny, ktorá je kladná, ak sa bod nachádza mimo geozóny, a záporná, ak sa nachádza vnútri nej. Ak je táto vzdialenosť menšia než vyhľadávacia tolerancia, vráti sa skutočná vzdialenosť v metroch. V opačnom prípade bude hodnota 999 alebo -999. Hodnota 999 znamená, že bod sa nachádza mimo geozóny vo vzdialenosti väčšej, než je vyhľadávacia tolerancia. Hodnota -999 znamená, že sa nachádza vnútri geozóny vo vzdialenosti väčšej, než je vyhľadávacia tolerancia.

![Geozóna s vyhľadávacou toleranciou 50 m okolo](../../../../../translated_images/sk/search-buffer-and-distance.e6a79af3898183c7.webp)

Na obrázku vyššie má geozóna vyhľadávaciu toleranciu 50 m.

* Bod v strede geozóny, hlboko vnútri vyhľadávacej tolerancie, má vzdialenosť **-999**
* Bod nachádzajúci sa hlboko mimo vyhľadávacej tolerancie má vzdialenosť **999**
* Bod vnútri geozóny aj vyhľadávacej tolerancie, vzdialený 6 m od geozóny, má vzdialenosť **6 m**
* Bod mimo geozóny, ale vnútri vyhľadávacej tolerancie, vzdialený 39 m od geozóny, má vzdialenosť **39 m**

Pri rozhodovaní na základe polohy vozidla je dôležité poznať vzdialenosť od okraja geozóny a skombinovať ju s ďalšími informáciami, ako sú iné údaje GPS, rýchlosť a údaje o cestách.

Predstavte si napríklad, že údaje GPS ukazujú, že vozidlo jazdí po ceste, ktorá vedie popri geozóne. Ak je jedna hodnota GPS nepresná a umiestni vozidlo do geozóny, hoci do nej nevedie žiadna cesta, možno ju ignorovať.

![Záznam GPS trasy, na ktorom vozidlo prechádza okolo areálu Microsoftu po ceste 520; údaje GPS sú zaznamenané pozdĺž cesty, okrem jedného bodu v areáli, vo vnútri geofence](../../../../../translated_images/sk/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Na obrázku vyššie je geofence nad časťou areálu Microsoftu. Červená čiara znázorňuje nákladné auto idúce po ceste 520 a kruhy zobrazujú údaje GPS. Väčšina z nich je presná a nachádza sa na ceste 520, jeden nepresný údaj je však vo vnútri geofence. Tento údaj nemôže byť správny – na ceste 520 nie sú žiadne cesty, po ktorých by nákladné auto mohlo náhle odbočiť do areálu a potom sa vrátiť na cestu 520. Kód, ktorý kontroluje túto geofence, musí pred vykonaním akcie na základe výsledkov testu geofence zohľadniť predchádzajúce údaje.

✅ Aké ďalšie údaje by ste potrebovali skontrolovať, aby ste zistili, či možno údaj GPS považovať za správny?

### Úloha – testovanie bodov voči geofence

1. Najprv zostavte URL pre dotaz do webového rozhrania API. Formát je:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Nahraďte `<subscription_key>` kľúčom API svojho účtu Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Pomocou curl odošlite požiadavku GET na túto URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Ak dostanete kód odpovede `BadRequest`, s chybou:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > potom vo vašom GeoJSON chýba sekcia `properties` s položkou `geometryId`. Budete musieť opraviť svoj GeoJSON a potom zopakovať vyššie uvedené kroky, aby ste ho znova nahrali a získali nové UDID.

1. Odpoveď bude obsahovať zoznam `geometries`, po jednom pre každý polygón definovaný v súbore GeoJSON použitom na vytvorenie geofence. Každá geometria obsahuje 3 dôležité polia: `distance`, `nearestLat` a `nearestLon`.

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

    * `nearestLat` a `nearestLon` sú zemepisná šírka a zemepisná dĺžka bodu na okraji geofence, ktorý je najbližšie k testovanej polohe.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Zopakujte tento postup viackrát s polohami vo vnútri aj mimo geofence.

## Používanie geofence v kóde bez servera

Teraz môžete do aplikácie Functions pridať nový spúšťač na testovanie údajov GPS z udalostí IoT Hub voči geofence.

### Skupiny príjemcov

Ako si spomínate z predchádzajúcich lekcií, IoT Hub umožňuje opätovne prehrávať udalosti, ktoré centrum prijalo, ale ešte nespracovalo. Čo sa však stane, ak sa pripojí viacero spúšťačov? Ako bude vedieť, ktorý spúšťač spracoval ktoré udalosti?

Odpoveď je, že to nedokáže! Namiesto toho môžete definovať viacero samostatných pripojení na čítanie udalostí a každé z nich môže spravovať opätovné prehrávanie neprečítaných správ. Nazývajú sa *skupiny príjemcov*. Pri pripájaní ku koncovému bodu môžete určiť, ku ktorej skupine príjemcov sa chcete pripojiť. Každá súčasť vašej aplikácie sa pripojí k inej skupine príjemcov

![Jeden IoT Hub s 3 skupinami príjemcov, ktoré distribuujú rovnaké správy do 3 rôznych aplikácií Functions](../../../../../translated_images/sk/consumer-groups.a3262e26fc27ba20.webp)

Teoreticky sa ku každej skupine príjemcov môže pripojiť až 5 aplikácií a všetky budú dostávať prichádzajúce správy. Odporúča sa, aby ku každej skupine príjemcov pristupovala iba jedna aplikácia, aby sa predišlo duplicitnému spracovaniu správ a aby sa zabezpečilo správne spracovanie všetkých správ vo fronte po reštarte. Ak by ste napríklad spustili aplikáciu Functions lokálne aj v cloude, správy by spracovávali obe aplikácie, čo by viedlo k ukladaniu duplicitných blobov do účtu úložiska.

Ak si pozriete súbor `function.json` pre spúšťač IoT Hub, ktorý ste vytvorili v predchádzajúcej lekcii, v časti väzby spúšťača centra udalostí uvidíte skupinu príjemcov:

```json
"consumerGroup": "$Default"
```

Pri vytvorení IoT Hubu získate predvolene vytvorenú skupinu príjemcov `$Default` . Ak chcete pridať ďalší spúšťač, môžete tak urobiť pomocou novej skupiny príjemcov.

> 💁 V tejto lekcii použijete na testovanie geofence inú funkciu, než akú používate na ukladanie údajov GPS. Ukážeme si tak, ako používať skupiny príjemcov a ako oddeliť kód, aby sa ľahšie čítal a chápal. V produkčnej aplikácii existuje mnoho spôsobov, ako to môžete navrhnúť – obe činnosti môžete umiestniť do jednej funkcie, na kontrolu geofence použiť spúšťač v účte úložiska alebo použiť viacero funkcií. Neexistuje „správny spôsob“; závisí to od zvyšku vašej aplikácie a vašich potrieb.

### Úloha – vytvorenie novej skupiny príjemcov

1. Spustením nasledujúceho príkazu vytvorte pre svoj IoT Hub novú skupinu príjemcov s názvom `geofence` :

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

1. Ak chcete zobraziť všetky skupiny príjemcov pre IoT Hub, spustite nasledujúci príkaz:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub. Zobrazia sa všetky skupiny príjemcov.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Keď ste v predchádzajúcej lekcii spustili monitor udalostí IoT Hub, pripojil sa ku skupine príjemcov `$Default` . Preto nemôžete súčasne spustiť monitor udalostí a spúšťač udalostí. Ak chcete spustiť oboje, môžete pre všetky svoje aplikácie Functions použiť iné skupiny príjemcov a ponechať skupinu `$Default` pre monitor udalostí.

### Úloha – vytvorenie nového spúšťača IoT Hub

1. Pridajte do aplikácie Functions nový spúšťač udalostí IoT Hub `gps-trigger` , ktorú ste vytvorili v predchádzajúcej lekcii. Túto funkciu pomenujte `geofence-trigger`.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie spúšťača udalostí IoT Hub z projektu 2, lekcie 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Nakonfigurujte pripojovací reťazec IoT Hub v súbore `function.json` . Hodnota `local.settings.json` je spoločná pre všetky spúšťače v aplikácii Functions.

1. Aktualizujte hodnotu položky `consumerGroup` v súbore `function.json` tak, aby odkazovala na novú skupinu príjemcov `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. V tomto spúšťači budete musieť použiť kľúč predplatného svojho účtu Azure Maps, preto pridajte do súboru `local.settings.json` novú položku s názvom `MAPS_KEY`.

1. Spustite aplikáciu Functions a overte, či sa pripája a spracúva správy. Spustí sa aj `iot-hub-trigger` z predchádzajúcej lekcie a nahrá bloby do úložiska.

    > Ak chcete predísť duplicitným údajom GPS v úložisku blobov, môžete zastaviť aplikáciu Functions spustenú v cloude. Použite tento príkaz:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Nahraďte `<functions_app_name>` názvom, ktorý ste použili pre svoju aplikáciu Functions.
    >
    > Neskôr ju môžete znova spustiť nasledujúcim príkazom:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Nahraďte `<functions_app_name>` názvom, ktorý ste použili pre svoju aplikáciu Functions.

### Úloha – testovanie geofence zo spúšťača

V tejto lekcii ste predtým pomocou curl zadali dotaz na geofence, aby ste zistili, či sa bod nachádza vo vnútri alebo mimo nej. Podobnú webovú požiadavku môžete vytvoriť aj priamo v spúšťači.

1. Na zadanie dotazu na geofence potrebujete jej UDID. Pridajte do súboru `local.settings.json` novú položku s názvom `GEOFENCE_UDID` a nastavte jej túto hodnotu.

1. Otvorte súbor `__init__.py` z nového spúšťača `geofence-trigger` .

1. Na začiatok súboru pridajte nasledujúci import:

    ```python
    import json
    import os
    import requests
    ```

    Balík `requests` umožňuje zadávať volania webového rozhrania API. Azure Maps nemá súpravu SDK pre Python, takže na jeho používanie v kóde Pythonu musíte zadávať volania webového rozhrania API.

1. Na začiatok metódy `main` pridajte nasledujúce 2 riadky, aby ste získali kľúč predplatného služby Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Do cyklu `for event in events` pridajte nasledujúci kód, ktorý získa zemepisnú šírku a dĺžku z každej udalosti:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Tento kód prevedie JSON z tela udalosti na slovník a potom z neho extrahuje `lat` a `lon` z poľa `gps` .

1. Pri používaní `requests`môžete namiesto zostavovania dlhej URL, ako ste to urobili pomocou curl, použiť iba časť s URL a odovzdať parametre ako slovník. Nasledujúcim kódom definujte URL, na ktorú sa má odoslať požiadavka, a nakonfigurujte parametre:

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

    Položky v slovníku `params` budú zodpovedať dvojiciam kľúč – hodnota, ktoré ste použili pri volaní webového rozhrania API cez curl.

1. Pridajte nasledujúce riadky kódu, ktoré zavolajú webové rozhranie API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Týmto sa zavolá URL s parametrami a získa sa objekt odpovede.

1. Nižšie pridajte nasledujúci kód:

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

    Tento kód predpokladá jednu geometriu a z nej extrahuje vzdialenosť. Potom na základe vzdialenosti zaznamená rôzne správy.

1. Spustite tento kód. V protokole uvidíte, či sa súradnice GPS nachádzajú vo vnútri alebo mimo geofence; ak je bod do 50 m, zobrazí sa aj vzdialenosť. Vyskúšajte tento kód s rôznymi geofence podľa polohy snímača GPS a skúste snímač presúvať (napríklad tak, že ho cez mobilný telefón pripojíte k Wi-Fi, alebo zmeníte súradnice virtuálneho zariadenia IoT) a sledujte, ako sa výsledok mení.

1. Keď budete pripravení, nasaďte tento kód do aplikácie Functions v cloude. Nezabudnite nasadiť aj nové nastavenia aplikácie.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na nahratie nastavení aplikácie z projektu 2, lekcie 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na nasadenie aplikácie Functions z projektu 2, lekcie 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Tento kód nájdete v priečinku [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Výzva

V tejto lekcii ste pridali jednu geofence pomocou súboru GeoJSON s jediným polygónom. Súčasne môžete nahrať viacero polygónov, ak majú rôzne hodnoty `geometryId` v sekcii `properties` .

Skúste nahrať súbor GeoJSON s viacerými polygónmi a upravte kód tak, aby určoval, ku ktorému polygónu sú súradnice GPS najbližšie alebo v ktorom sa nachádzajú.

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Opakovanie a samoštúdium

* Prečítajte si viac o geofence a niektorých spôsoboch ich využitia na stránke [Geofencing na Wikipédii](https://en.wikipedia.org/wiki/Geo-fence).
* Prečítajte si viac o rozhraní API geofencing v Azure Maps v dokumentácii [Microsoft Azure Maps Spatial – Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Prečítajte si viac o skupinách príjemcov v dokumentácii [Funkcie a terminológia v Azure Event Hubs – príjemcovia udalostí na Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Zadanie

[Odosielanie upozornení pomocou Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->