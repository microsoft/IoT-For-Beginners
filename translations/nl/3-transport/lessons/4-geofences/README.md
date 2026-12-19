# Geofences

![Een schetsmatig overzicht van deze les](../../../../../translated_images/nl/lesson-14.63980c5150ae3c15.webp)

> Schets van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze video geeft een overzicht van geofences en hoe je ze gebruikt in Azure Maps. Dit zijn de onderwerpen die in deze les aan bod komen:

[![Geofencing met Azure Maps in de Microsoft Developer IoT-show](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Klik op de afbeelding hierboven om een video te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Inleiding

In de afgelopen 3 lessen heb je IoT gebruikt om de vrachtwagens te lokaliseren die je producten van je boerderij naar een verwerkingscentrum vervoeren. Je hebt GPS-gegevens verzameld, naar de cloud gestuurd om ze op te slaan en op een kaart weergegeven. De volgende stap om je toeleveringsketen efficiënter te maken, is een melding ontvangen wanneer een vrachtwagen bijna bij het verwerkingscentrum aankomt. Zo kan de ploeg die moet lossen klaarstaan met heftrucks en andere apparatuur zodra het voertuig aankomt. Op die manier kunnen ze snel lossen en hoef je niet te betalen voor een vrachtwagen en chauffeur die moeten wachten.

In deze les leer je over geofences: gedefinieerde geografische gebieden, zoals een gebied op maximaal 2 minuten rijden van een verwerkingscentrum, en hoe je kunt testen of GPS-coördinaten binnen of buiten een geofence liggen. Zo kun je zien of je GPS-sensor een gebied heeft bereikt of verlaten.

In deze les behandelen we:

* [Wat zijn geofences?](#what-are-geofences)
* [Een geofence definiëren](#defining-a-geofence)
* [Punten toetsen aan een geofence](#testing-points-against-a-geofence)
* [Geofences gebruiken vanuit serverloze code](#use-geofences-from-serverless-code)

> 🗑 Dit is de laatste les in dit project. Vergeet dus niet om na het voltooien van deze les en de opdracht je cloudservices op te ruimen. Je hebt de services nodig om de opdracht te voltooien, dus zorg ervoor dat je dat eerst doet.
>
> Raadpleeg [de handleiding voor het opruimen van je project](../../../clean-up.md) als je hiervoor instructies nodig hebt.

## Wat zijn geofences?

Een geofence is een virtuele grens rond een geografisch gebied in de echte wereld. Geofences kunnen cirkels zijn, gedefinieerd door een punt en een straal (bijvoorbeeld een cirkel van 100 m rond een gebouw), of een veelhoek die een gebied afbakent, zoals een schoolzone, stadsgrens of universiteits- of bedrijfscampus.

![Voorbeelden van geofences: een cirkelvormige geofence rond de Microsoft-bedrijfswinkel en een veelhoekige geofence rond de westelijke campus van Microsoft](../../../../../translated_images/nl/geofence-examples.172fbc534665769f.webp)

> 💁 Misschien heb je al eens geofences gebruikt zonder dat je het wist. Als je een herinnering hebt ingesteld op basis van een locatie in de Herinneringen-app van iOS of Google Keep, heb je een geofence gebruikt. Deze apps stellen op basis van de opgegeven locatie een geofence in en waarschuwen je wanneer je telefoon de geofence binnenkomt.

Er zijn veel redenen waarom je wilt weten of een voertuig zich binnen of buiten een geofence bevindt:

* Voorbereidingen voor het lossen — met een melding dat een voertuig op locatie is aangekomen, kan een ploeg klaarstaan om het voertuig te lossen, waardoor de wachttijd van het voertuig korter wordt. Zo kan een chauffeur op een dag meer leveringen uitvoeren en minder tijd wachten.
* Belastingnaleving — sommige landen, zoals Nieuw-Zeeland, heffen wegenbelasting voor dieselvoertuigen op basis van het gewicht van het voertuig, maar alleen wanneer het op openbare wegen rijdt. Met geofences kun je de afstand bijhouden die op openbare wegen is gereden, in tegenstelling tot privéwegen op terreinen zoals boerderijen of houtkapgebieden.
* Diefstal opsporen — als een voertuig alleen in een bepaald gebied mag blijven, bijvoorbeeld op een boerderij, en de geofence verlaat, is het mogelijk gestolen.
* Naleving van locatiebeperkingen — bepaalde delen van een werkterrein, boerderij of fabriek kunnen verboden zijn voor sommige voertuigen. Zo kun je voertuigen met kunstmest en pesticiden weghouden van velden waar biologische producten worden geteeld. Als een geofence wordt betreden, voldoet het voertuig niet aan de regels en kan de chauffeur hiervan op de hoogte worden gesteld.

✅ Kun je andere toepassingen voor geofences bedenken?

Met Azure Maps, de service die je in de vorige les hebt gebruikt om GPS-gegevens weer te geven, kun je geofences definiëren en vervolgens testen of een punt zich binnen of buiten de geofence bevindt.

## Een geofence definiëren

Geofences worden gedefinieerd met GeoJSON, net als de punten die in de vorige les aan de kaart zijn toegevoegd. In dit geval is het, in plaats van een `FeatureCollection` met `Point` een `FeatureCollection` met daarin een `Polygon`.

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

Elk punt van de veelhoek wordt gedefinieerd als een paar lengtegraad- en breedtegraadwaarden in een array. Deze punten staan in een array die is ingesteld als de `coordinates`In een `Point` uit de vorige les was de `coordinates` een array met 2 waarden, breedtegraad en lengtegraad, voor een `Polygon` is het een array van arrays met 2 waarden: lengtegraad en breedtegraad.

> 💁 Onthoud dat GeoJSON `longitude, latitude` voor punten gebruikt, niet `latitude, longitude`

De array met de coördinaten van de veelhoek bevat altijd 1 item meer dan het aantal punten van de veelhoek. Het laatste item is hetzelfde als het eerste en sluit de veelhoek. Een rechthoek heeft bijvoorbeeld 5 punten.

![Een rechthoek met coördinaten](../../../../../translated_images/nl/polygon-points.302193da381cb415.webp)

In de afbeelding hierboven staat een rechthoek. De coördinaten van de veelhoek beginnen linksboven bij 47,-122, gaan vervolgens naar rechts naar 47,-121, dan omlaag naar 46,-121, vervolgens naar rechts naar 46,-122 en dan terug omhoog naar het beginpunt op 47,-122. De veelhoek heeft dus 5 punten: linksboven, rechtsboven, rechtsonder, linksonder en weer linksboven om de vorm te sluiten.

✅ Probeer een GeoJSON-veelhoek rond je huis of school te maken. Gebruik een hulpmiddel zoals [GeoJSON.io](https://geojson.io/).

### Opdracht — een geofence definiëren

Om een geofence in Azure Maps te gebruiken, moet je deze eerst uploaden naar je Azure Maps-account. Na het uploaden krijg je een unieke ID die je kunt gebruiken om een punt aan de geofence te toetsen. Voor het uploaden van geofences naar Azure Maps moet je de web-API van Maps gebruiken. Je kunt de web-API van Azure Maps aanroepen met een hulpprogramma met de naam [curl](https://curl.se).

> 🎓 Curl is een opdrachtregelprogramma waarmee je verzoeken naar web-eindpunten kunt sturen

1. Als je Linux, macOS of een recente versie van Windows 10 gebruikt, is curl waarschijnlijk al geïnstalleerd. Voer de volgende opdracht uit in je terminal of opdrachtprompt om dit te controleren:

    ```sh
    curl --version
    ```

    Als je geen versiegegevens voor curl ziet, moet je het installeren vanaf de [curl-downloadpagina](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Maak een GeoJSON-bestand met een veelhoek. Je gaat deze testen met je GPS-sensor, dus maak een veelhoek rond je huidige locatie. Je kunt er zelf een maken door het GeoJSON-voorbeeld hierboven te bewerken, of een hulpmiddel gebruiken zoals [GeoJSON.io](https://geojson.io/).

    De GeoJSON moet een `FeatureCollection`bevatten, met daarin een `Feature` met een `geometry` van het type `Polygon`.

    Je **MOET** ook een `properties` element toevoegen op hetzelfde niveau als het `geometry` element, en dit moet een `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Als je [GeoJSON.io](https://geojson.io/)gebruikt, moet je dit item handmatig toevoegen aan het lege `properties` element, nadat je het JSON-bestand hebt gedownload of in de JSON-editor van de app.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Sla dit bestand op als `geofence.json`en navigeer in je terminal of console naar de locatie waar het is opgeslagen.

1. Voer de volgende curl-opdracht uit om de GeoFence te maken:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Vervang `<subscription_key>` in de URL door de API-sleutel van je Azure Maps-account.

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

    > 🎓 Wanneer je een web-eindpunt aanroept, kun je parameters aan de aanroep meegeven door een `?` te gebruiken, gevolgd door sleutel-waardeparen als `key=value`, waarbij je de sleutel-waardeparen scheidt met een `&`.

1. Azure Maps verwerkt dit niet direct. Daarom moet je controleren of het uploadverzoek is voltooid met de URL in de `location` header. Stuur een GET-verzoek naar deze locatie om de status te bekijken. Je moet je abonnementssleutel toevoegen aan het einde van de `location` URL door `&subscription-key=<subscription_key>` aan het einde toe te voegen en `<subscription_key>` te vervangen door de API-sleutel van je Azure Maps-account. Voer de volgende opdracht uit:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Vervang `<location>` door de waarde van de `location` header en `<subscription_key>` door de API-sleutel van je Azure Maps-account.

1. Controleer de waarde van `status` in het antwoord. Als deze niet `Succeeded`is, wacht dan een minuut en probeer het opnieuw.

1. Zodra de status `Succeeded`is, bekijk je de `resourceLocation` uit het antwoord. Hierin staan details over de unieke ID (ook wel UDID genoemd) voor het GeoJSON-object. De UDID is de waarde na `metadata/`, zonder de `api-version`. Bijvoorbeeld, als de `resourceLocation` was:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    dan is de UDID `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Punten toetsen aan een geofence

Nadat de veelhoek is geüpload naar Azure Maps, kun je een punt testen om te zien of het zich binnen of buiten de geofence bevindt. Dit doe je door een web-API-verzoek te sturen met de UDID van de geofence en de breedtegraad en lengtegraad van het te testen punt.

Wanneer je dit verzoek doet, kun je ook een waarde meegeven met de naam `searchBuffer`. Hiermee geef je de Maps-API aan hoe nauwkeurig de resultaten moeten zijn. GPS is namelijk niet perfect nauwkeurig en locaties kunnen soms meters, of zelfs meer, afwijken. De standaardwaarde voor de zoekbuffer is 50 m, maar je kunt waarden instellen van 0 m tot 500 m.

Wanneer de resultaten van de API-aanroep worden teruggestuurd, is een van de onderdelen van het resultaat een `distance` gemeten tot het dichtstbijzijnde punt aan de rand van de geofence. De waarde is positief als het punt buiten de geofence ligt en negatief als het punt binnen de geofence ligt. Als deze afstand kleiner is dan de zoekbuffer, wordt de werkelijke afstand in meters geretourneerd. Anders is de waarde 999 of -999. 999 betekent dat het punt zich verder buiten de geofence bevindt dan de zoekbuffer; -999 betekent dat het zich verder binnen de geofence bevindt dan de zoekbuffer.

![Een geofence met een zoekbuffer van 50 m eromheen](../../../../../translated_images/nl/search-buffer-and-distance.e6a79af3898183c7.webp)

In de afbeelding hierboven heeft de geofence een zoekbuffer van 50 m.

* Een punt midden in de geofence, ruim binnen de zoekbuffer, heeft een afstand van **-999**
* Een punt ruim buiten de zoekbuffer heeft een afstand van **999**
* Een punt binnen de geofence en binnen de zoekbuffer, op 6 m van de geofence, heeft een afstand van **6 m**
* Een punt buiten de geofence en binnen de zoekbuffer, op 39 m van de geofence, heeft een afstand van **39 m**

Het is belangrijk om de afstand tot de rand van de geofence te kennen en deze te combineren met andere informatie, zoals andere GPS-metingen, snelheid en weggegevens, wanneer je beslissingen neemt op basis van de locatie van een voertuig.

Stel bijvoorbeeld dat GPS-metingen aangeven dat een voertuig over een weg rijdt die langs een geofence loopt. Als één GPS-waarde onnauwkeurig is en het voertuig binnen de geofence plaatst, terwijl er geen toegang voor voertuigen is, kan die meting worden genegeerd.

![Een GPS-spoor waarop een voertuig over de 520 langs de Microsoft-campus rijdt, met GPS-metingen langs de weg, behalve één meting op de campus, binnen een geofence](../../../../../translated_images/nl/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

In de bovenstaande afbeelding staat een geofence over een deel van de Microsoft-campus. De rode lijn toont een vrachtwagen die over de 520 rijdt, met cirkels die de GPS-metingen aangeven. De meeste zijn nauwkeurig en liggen langs de 520, met één onnauwkeurige meting binnen de geofence. Die meting kan onmogelijk kloppen: er zijn geen wegen waarlangs de vrachtwagen plotseling van de 520 de campus op kan rijden en daarna weer terug naar de 520. De code die deze geofence controleert, moet rekening houden met de eerdere metingen voordat er actie wordt ondernomen op basis van de resultaten van de geofence-test.

✅ Welke aanvullende gegevens zou je moeten controleren om te zien of een GPS-meting als correct kan worden beschouwd?

### Opdracht - punten testen tegen een geofence

1. Begin met het samenstellen van de URL voor de query van de web-API. De indeling is:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Vervang `<subscription_key>` door de API-sleutel voor je Azure Maps-account.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Gebruik curl om een GET-aanvraag naar deze URL te doen:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Als je een antwoordcode `BadRequest`krijgt, met de foutmelding:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > dan ontbreekt in je GeoJSON de sectie `properties` met de `geometryId`. Je moet je GeoJSON corrigeren en vervolgens de bovenstaande stappen herhalen om het bestand opnieuw te uploaden en een nieuwe UDID te krijgen.

1. Het antwoord bevat een lijst met `geometries`, één voor elke polygoon die is gedefinieerd in de GeoJSON die is gebruikt om de geofence te maken. Elke geometrie heeft 3 velden die van belang zijn, `distance`, `nearestLat` en `nearestLon`.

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

    * `nearestLat` en `nearestLon` zijn de breedtegraad en lengtegraad van een punt op de rand van de geofence dat het dichtst bij de geteste locatie ligt.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Herhaal dit meerdere keren met locaties binnen en buiten de geofence.

## Geofences gebruiken vanuit serverloze code

Je kunt nu een nieuwe trigger toevoegen aan je Functions-app om de GPS-gebeurtenisgegevens van IoT Hub te testen tegen de geofence.

### Consumentengroepen

Zoals je je uit eerdere lessen zult herinneren, kun je met IoT Hub gebeurtenissen opnieuw afspelen die door de hub zijn ontvangen maar nog niet zijn verwerkt. Maar wat gebeurt er als meerdere triggers verbinding maken? Hoe weet de hub welke gebeurtenissen door welke trigger zijn verwerkt?

Het antwoord is: dat kan niet! In plaats daarvan kun je meerdere afzonderlijke verbindingen definiëren om gebeurtenissen uit te lezen, waarbij elke verbinding het opnieuw afspelen van ongelezen berichten kan beheren. Deze worden *consumentengroepen*. genoemd. Wanneer je verbinding maakt met het eindpunt, kun je opgeven met welke consumentengroep je verbinding wilt maken. Elk onderdeel van je toepassing maakt verbinding met een andere consumentengroep

![Eén IoT Hub met 3 consumentengroepen die dezelfde berichten verdelen over 3 verschillende Functions-apps](../../../../../translated_images/nl/consumer-groups.a3262e26fc27ba20.webp)

In theorie kunnen maximaal 5 toepassingen verbinding maken met elke consumentengroep, en ontvangen ze allemaal berichten zodra die binnenkomen. Het is een best practice om slechts één toepassing toegang te geven tot elke consumentengroep. Zo voorkom je dat berichten dubbel worden verwerkt en zorg je ervoor dat bij het opnieuw opstarten alle berichten in de wachtrij correct worden verwerkt. Als je bijvoorbeeld je Functions-app lokaal start en deze ook in de cloud uitvoert, verwerken beide berichten, waardoor er dubbele blobs in het opslagaccount worden opgeslagen.

Als je het bestand `function.json` voor de IoT Hub-trigger bekijkt die je in een eerdere les hebt gemaakt, zie je de consumentengroep in het gedeelte met de event hub-triggerbinding:

```json
"consumerGroup": "$Default"
```

Wanneer je een IoT Hub maakt, wordt de `$Default` consumentengroep standaard aangemaakt. Als je een extra trigger wilt toevoegen, kun je dat doen met een nieuwe consumentengroep.

> 💁 In deze les gebruik je een andere functie om de geofence te testen dan de functie die wordt gebruikt om de GPS-gegevens op te slaan. Zo laten we zien hoe je consumentengroepen gebruikt en de code kunt opsplitsen om deze gemakkelijker leesbaar en begrijpelijk te maken. In een productieomgeving zijn er veel manieren waarop je dit kunt architectureren: beide onderdelen in één functie plaatsen, een trigger op het opslagaccount gebruiken om een functie uit te voeren die de geofence controleert, of meerdere functies gebruiken. Er is geen 'juiste manier'; het hangt af van de rest van je toepassing en je behoeften.

### Opdracht - een nieuwe consumentengroep maken

1. Voer de volgende opdracht uit om een nieuwe consumentengroep met de naam `geofence` te maken voor je IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

1. Als je alle consumentengroepen voor een IoT Hub wilt weergeven, voer je de volgende opdracht uit:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt. Hiermee worden alle consumentengroepen weergegeven.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Toen je in een eerdere les de IoT Hub-gebeurtenismonitor uitvoerde, maakte deze verbinding met de `$Default` consumentengroep. Daarom kun je de gebeurtenismonitor en een gebeurtenistrigger niet tegelijk uitvoeren. Als je beide wilt uitvoeren, kun je andere consumentengroepen gebruiken voor al je functie-apps en `$Default` reserveren voor de gebeurtenismonitor.

### Opdracht - een nieuwe IoT Hub-trigger maken

1. Voeg een nieuwe IoT Hub-gebeurtenistrigger toe aan je `gps-trigger` Functions-app die je in een eerdere les hebt gemaakt. Noem deze functie `geofence-trigger`.

    > ⚠️ Je kunt de instructies raadplegen voor [het maken van een IoT Hub-gebeurtenistrigger uit project 2, les 5, indien nodig](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Configureer de IoT Hub-verbindingsreeks in het bestand `function.json` . De `local.settings.json` wordt gedeeld door alle triggers in de Function-app.

1. Werk de waarde van `consumerGroup` in het bestand `function.json` bij zodat deze verwijst naar de nieuwe `geofence` consumentengroep:

    ```json
    "consumerGroup": "geofence"
    ```

1. Je moet in deze trigger de abonnementssleutel voor je Azure Maps-account gebruiken. Voeg daarom een nieuwe vermelding toe aan het bestand `local.settings.json` met de naam `MAPS_KEY`.

1. Voer de Functions-app uit om te controleren of deze verbinding maakt en berichten verwerkt. De `iot-hub-trigger` uit de eerdere les wordt ook uitgevoerd en uploadt blobs naar de opslag.

    > Om dubbele GPS-metingen in de blobopslag te voorkomen, kun je de Functions-app stoppen die in de cloud wordt uitgevoerd. Voer hiervoor de volgende opdracht uit:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Vervang `<functions_app_name>` door de naam die je voor je Functions-app hebt gebruikt.
    >
    > Je kunt deze later opnieuw starten met de volgende opdracht:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Vervang `<functions_app_name>` door de naam die je voor je Functions-app hebt gebruikt.

### Opdracht - de geofence testen vanuit de trigger

Eerder in deze les heb je curl gebruikt om een geofence op te vragen en te zien of een punt binnen of buiten de geofence lag. Je kunt vanuit je trigger een vergelijkbare webaanvraag doen.

1. Om de geofence op te vragen, heb je de UDID nodig. Voeg een nieuwe vermelding toe aan het bestand `local.settings.json` met de naam `GEOFENCE_UDID` en stel deze waarde in.

1. Open het bestand `__init__.py` van de nieuwe `geofence-trigger` trigger.

1. Voeg de volgende import toe bovenaan het bestand:

    ```python
    import json
    import os
    import requests
    ```

    Het `requests` pakket maakt het mogelijk om web-API-aanroepen te doen. Azure Maps heeft geen Python-SDK; je moet web-API-aanroepen doen om het vanuit Python-code te gebruiken.

1. Voeg de volgende 2 regels toe aan het begin van de methode `main` om de Maps-abonnementssleutel op te halen:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Voeg binnen de lus `for event in events` de volgende code toe om de breedtegraad en lengtegraad uit elke gebeurtenis op te halen:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Deze code converteert de JSON uit de hoofdtekst van de gebeurtenis naar een dictionary en haalt vervolgens de `lat` en `lon` uit het veld `gps` .

1. Wanneer je `requests`gebruikt, kun je in plaats van een lange URL samen te stellen zoals je met curl deed, alleen het URL-gedeelte gebruiken en de parameters als een dictionary doorgeven. Voeg de volgende code toe om de aan te roepen URL te definiëren en de parameters in te stellen:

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

    De items in de `params` dictionary komen overeen met de sleutel-waardeparen die je gebruikte toen je de web-API via curl aanriep.

1. Voeg de volgende coderegels toe om de web-API aan te roepen:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Hiermee wordt de URL met de parameters aangeroepen en een antwoordobject opgehaald.

1. Voeg hieronder de volgende code toe:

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

    Deze code gaat uit van 1 geometrie en haalt de afstand uit die ene geometrie. Vervolgens worden er verschillende berichten geregistreerd op basis van de afstand.

1. Voer deze code uit. In de loguitvoer zie je of de GPS-coördinaten zich binnen of buiten de geofence bevinden, met een afstand als het punt binnen 50 m ligt. Probeer deze code met verschillende geofences op basis van de locatie van je GPS-sensor. Probeer de sensor te verplaatsen (bijvoorbeeld via tethering met wifi vanaf een mobiele telefoon, of gebruik andere coördinaten op het virtuele IoT-apparaat) om te zien hoe dit verandert.

1. Wanneer je klaar bent, implementeer je deze code in je Functions-app in de cloud. Vergeet niet de nieuwe toepassingsinstellingen te implementeren.

    > ⚠️ Je kunt de instructies raadplegen voor [het uploaden van toepassingsinstellingen uit project 2, les 5, indien nodig](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Je kunt de instructies raadplegen voor [het implementeren van je Functions-app uit project 2, les 5, indien nodig](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Je vindt deze code in de map [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Uitdaging

In deze les heb je één geofence toegevoegd met een GeoJSON-bestand met één polygoon. Je kunt meerdere polygonen tegelijk uploaden, zolang ze verschillende `geometryId` waarden hebben in de sectie `properties` .

Probeer een GeoJSON-bestand met meerdere polygonen te uploaden en pas je code aan om te bepalen welke polygoon het dichtst bij de GPS-coördinaten ligt of deze bevat.

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Herhaling en zelfstudie

* Lees meer over geofences en enkele toepassingsmogelijkheden op de [Wikipedia-pagina over geofencing](https://en.wikipedia.org/wiki/Geo-fence).
* Lees meer over de geofencing-API van Azure Maps in de [documentatie Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Lees meer over consumentengroepen in de [documentatie Functies en terminologie in Azure Event Hubs - Event consumers op Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Opdracht

[Meldingen verzenden met Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->