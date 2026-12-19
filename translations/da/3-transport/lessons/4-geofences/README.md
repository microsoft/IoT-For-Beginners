# Geofences

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-14.63980c5150ae3c15.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne video giver en oversigt over geofences og om, hvordan du bruger dem i Azure Maps. Det er emner, vi gennemgår i denne lektion:

[![Geofencing med Azure Maps fra Microsoft Developer IoT-showet](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Klik på billedet ovenfor for at se en video

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introduktion

I de sidste 3 lektioner har du brugt IoT til at lokalisere de lastbiler, der transporterer dine afgrøder fra din gård til et forarbejdningsanlæg. Du har indsamlet GPS-data, sendt dem til skyen til lagring og visualiseret dem på et kort. Det næste skridt mod at øge effektiviteten af din forsyningskæde er at få en besked, når en lastbil er ved at ankomme til forarbejdningsanlægget, så det nødvendige personale kan være klar med gaffeltrucks og andet udstyr, så snart køretøjet ankommer. På den måde kan de læsse hurtigt af, og du slipper for at betale for, at en lastbil og chauffør venter.

I denne lektion lærer du om geofences – definerede geografiske områder, f.eks. et område inden for en køretur på 2 km fra et forarbejdningsanlæg – og om, hvordan du tester, om GPS-koordinater befinder sig inden for eller uden for et geofence, så du kan se, om din GPS-sensor er ankommet til eller har forladt et område.

I denne lektion gennemgår vi:

* [Hvad geofences er](#what-are-geofences)
* [Definér et geofence](#defining-a-geofence)
* [Test punkter mod et geofence](#testing-points-against-a-geofence)
* [Brug geofences fra serverløs kode](#use-geofences-from-serverless-code)

> 🗑 Dette er den sidste lektion i dette projekt, så husk at rydde op i dine cloudtjenester, når du har gennemført lektionen og opgaven. Du skal bruge tjenesterne til at gennemføre opgaven, så sørg for at gøre det først.
>
> Se [vejledningen til oprydning i dit projekt](../../../clean-up.md) for at få instruktioner om, hvordan du gør dette, hvis det er nødvendigt.

## Hvad er geofences

Et geofence er en virtuel afgrænsning af et geografisk område i den virkelige verden. Geofences kan være cirkler, der defineres af et punkt og en radius (f.eks. en cirkel på 100 m omkring en bygning), eller en polygon, der dækker et område såsom en skolezone, en bygrænse eller et universitets- eller erhvervscampus.

![Nogle eksempler på geofences: et cirkulært geofence omkring Microsofts virksomhedsbutik og et polygon-geofence omkring Microsofts vestcampus](../../../../../translated_images/da/geofence-examples.172fbc534665769f.webp)

> 💁 Du har måske allerede brugt geofences uden at vide det. Hvis du har indstillet en påmindelse baseret på en placering i appen Påmindelser på iOS eller Google Keep, har du brugt et geofence. Disse apps opretter et geofence ud fra den angivne placering og giver dig besked, når din telefon kommer ind i geofencet.

Der er mange grunde til, at du gerne vil vide, om et køretøj befinder sig inden for eller uden for et geofence:

* Forberedelse til aflæsning – Hvis du får besked om, at et køretøj er ankommet til stedet, kan personalet være klar til at læsse køretøjet af, hvilket reducerer køretøjets ventetid. Det kan gøre det muligt for en chauffør at foretage flere leveringer på en dag med mindre ventetid.
* Overholdelse af skatteregler – Nogle lande, f.eks. New Zealand, opkræver vejafgifter for dieseldrevne køretøjer baseret på køretøjets vægt, men kun når det kører på offentlige veje. Ved hjælp af geofences kan du spore den kørte distance på offentlige veje i modsætning til private veje på steder som gårde eller skovområder.
* Overvågning af tyveri – Hvis et køretøj kun bør være i et bestemt område, f.eks. på en gård, og det forlader geofencet, kan det være blevet stjålet.
* Overholdelse af områdebegrænsninger – Nogle dele af en arbejdsplads, gård eller fabrik kan være forbudt område for bestemte køretøjer. Det kan f.eks. være nødvendigt at holde køretøjer med kunstgødning og pesticider væk fra marker, hvor der dyrkes økologiske afgrøder. Hvis et geofence overskrides, overholder køretøjet ikke reglerne, og chaufføren kan få besked.

✅ Kan du komme i tanke om andre anvendelser af geofences?

Azure Maps, den tjeneste, du brugte i den forrige lektion til at visualisere GPS-data, giver dig mulighed for at definere geofences og derefter teste, om et punkt befinder sig inden for eller uden for geofencet.

## Definér et geofence

Geofences defineres ved hjælp af GeoJSON på samme måde som de punkter, der blev føjet til kortet i den forrige lektion. I dette tilfælde er det i stedet for at være en `FeatureCollection` af `Point` værdier en `FeatureCollection` indeholdende en `Polygon`.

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

Hvert punkt i polygonen defineres som et længdegrads- og breddegradspar i et array, og disse punkter ligger i et array, der angives som `coordinates`I en `Point` fra den forrige lektion var `coordinates` et array med 2 værdier, breddegrad og længdegrad, for en `Polygon` er det et array af arrays med 2 værdier, længdegrad og breddegrad.

> 💁 Husk, at GeoJSON bruger `longitude, latitude` til punkter, ikke `latitude, longitude`

Arrayet med polygonens koordinater har altid 1 element mere end antallet af punkter i polygonen, og det sidste element er det samme som det første, så polygonen lukkes. En firkant har f.eks. 5 punkter.

![En firkant med koordinater](../../../../../translated_images/da/polygon-points.302193da381cb415.webp)

På billedet ovenfor er der en firkant. Polygonens koordinater begynder øverst til venstre ved 47,-122, fortsætter mod højre til 47,-121, derefter ned til 46,-121, så mod højre til 46,-122 og til sidst tilbage op til startpunktet ved 47,-122. Polygonen har dermed 5 punkter – øverst til venstre, øverst til højre, nederst til højre, nederst til venstre og derefter øverst til venstre for at lukke polygonen.

✅ Prøv at oprette en GeoJSON-polygon omkring dit hjem eller din skole. Brug et værktøj som [GeoJSON.io](https://geojson.io/).

### Opgave – definér et geofence

Hvis du vil bruge et geofence i Azure Maps, skal det først overføres til din Azure Maps-konto. Når det er overført, får du et entydigt id, som du kan bruge til at teste et punkt mod geofencet. For at overføre geofences til Azure Maps skal du bruge Maps-web-API'en. Du kan kalde Azure Maps-web-API'en ved hjælp af et værktøj, der hedder [curl](https://curl.se).

> 🎓 Curl er et kommandolinjeværktøj til at sende anmodninger til webendepunkter

1. Hvis du bruger Linux, macOS eller en nyere version af Windows 10, har du sandsynligvis allerede curl installeret. Kør følgende kommando i din terminal eller kommandoprompt for at kontrollere det:

    ```sh
    curl --version
    ```

    Hvis du ikke kan se versionsoplysninger for curl, skal du installere det fra [curl-downloadsiden](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Opret en GeoJSON-fil, der indeholder en polygon. Du skal teste den ved hjælp af din GPS-sensor, så opret en polygon omkring din aktuelle placering. Du kan enten oprette den manuelt ved at redigere GeoJSON-eksemplet ovenfor eller bruge et værktøj som [GeoJSON.io](https://geojson.io/).

    GeoJSON-filen skal indeholde en `FeatureCollection`, der indeholder en `Feature` med en `geometry` af typen `Polygon`.

    Du **SKAL** også tilføje et `properties` element på samme niveau som `geometry` elementet, og det skal indeholde en `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Hvis du bruger [GeoJSON.io](https://geojson.io/), skal du manuelt tilføje dette element til det tomme `properties` element, enten efter at du har downloadet JSON-filen eller i JSON-editoren i appen.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Gem denne fil som `geofence.json`, og gå til den placering, hvor den er gemt, i din terminal eller konsol.

1. Kør følgende curl-kommando for at oprette GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Erstat `<subscription_key>` i URL-adressen med API-nøglen til din Azure Maps-konto.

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

    > 🎓 Når du kalder et webendepunkt, kan du sende parametre med kaldet ved at tilføje en `?` efterfulgt af nøgleværdipar som `key=value`, hvor nøgleværdiparrene adskilles af et `&`.

1. Azure Maps behandler ikke dette med det samme, så du skal kontrollere, om overførselsanmodningen er fuldført, ved hjælp af den URL, der er angivet i `location` headeren. Send en GET-anmodning til denne placering for at se status. Du skal føje din abonnementsnøgle til slutningen af `location` URL-adressen ved at tilføje `&subscription-key=<subscription_key>` til sidst og erstatte `<subscription_key>` med API-nøglen til din Azure Maps-konto. Kør følgende kommando:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Erstat `<location>` med værdien af `location` headeren og `<subscription_key>` med API-nøglen til din Azure Maps-konto.

1. Kontrollér værdien af `status` i svaret. Hvis den ikke er `Succeeded`, skal du vente et minut og prøve igen.

1. Når status er `Succeeded`, skal du se på `resourceLocation` fra svaret. Det indeholder oplysninger om det entydige id (også kaldet et UDID) for GeoJSON-objektet. UDID'et er værdien efter `metadata/`, men uden `api-version`. Hvis `resourceLocation` f.eks. var:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    ville UDID'et være `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Test punkter mod et geofence

Når polygonen er blevet overført til Azure Maps, kan du teste et punkt for at se, om det befinder sig inden for eller uden for geofencet. Det gør du ved at sende en anmodning til en web-API og angive geofencets UDID samt punktets breddegrad og længdegrad.

Når du sender denne anmodning, kan du også angive en værdi, der kaldes `searchBuffer`. Den fortæller Maps-API'en, hvor præcise resultaterne skal være. Det skyldes, at GPS ikke er fuldstændig præcis, og at placeringer nogle gange kan afvige med flere meter. Søgebufferen er som standard 50 m, men du kan angive værdier fra 0 m til 500 m.

Når API-kaldet returnerer resultater, er en af delene i resultatet en `distance` målt til det nærmeste punkt på kanten af geofencet. Værdien er positiv, hvis punktet er uden for geofencet, og negativ, hvis det er inden for geofencet. Hvis denne afstand er mindre end søgebufferen, returneres den faktiske afstand i meter; ellers er værdien 999 eller -999. 999 betyder, at punktet er uden for geofencet med mere end søgebufferen, og -999 betyder, at det er inden for geofencet med mere end søgebufferen.

![Et geofence med en søgebuffer på 50 m omkring sig](../../../../../translated_images/da/search-buffer-and-distance.e6a79af3898183c7.webp)

På billedet ovenfor har geofencet en søgebuffer på 50 m.

* Et punkt midt i geofencet, et godt stykke inden for søgebufferen, har afstanden **-999**
* Et punkt langt uden for søgebufferen har afstanden **999**
* Et punkt inden for geofencet og søgebufferen, 6 m fra geofencet, har afstanden **6 m**
* Et punkt uden for geofencet, men inden for søgebufferen, 39 m fra geofencet, har afstanden **39 m**

Det er vigtigt at kende afstanden til kanten af geofencet og kombinere den med andre oplysninger, f.eks. andre GPS-aflæsninger, hastighed og vejdata, når du træffer beslutninger ud fra et køretøjs placering.

Forestil dig f.eks., at GPS-aflæsninger viser, at et køretøj kører ad en vej, der ender med at løbe langs et geofence. Hvis en enkelt GPS-værdi er unøjagtig og placerer køretøjet inden for geofencet, selvom der ikke er nogen adgang for køretøjer, kan den ignoreres.

![Et GPS-spor, der viser et køretøj, som passerer Microsofts campus på 520, med GPS-målinger langs vejen bortset fra én på campusområdet, inden for en geofence](../../../../../translated_images/da/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

På billedet ovenfor ligger der en geofence over en del af Microsofts campus. Den røde linje viser en lastbil, der kører langs 520, og cirklerne viser GPS-målingerne. De fleste er nøjagtige og ligger langs 520, mens én unøjagtig måling ligger inden for geofencen. Den måling kan umuligt være korrekt – der er ingen veje, som lastbilen pludselig kan dreje fra 520 ad ind på campus og derefter tilbage på 520. Koden, der kontrollerer denne geofence, skal tage højde for de tidligere målinger, før den handler på resultatet af geofence-testen.

✅ Hvilke yderligere data skal du kontrollere for at afgøre, om en GPS-måling kan betragtes som korrekt?

### Opgave – test punkter mod en geofence

1. Begynd med at opbygge URL'en til web-API-forespørgslen. Formatet er:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Erstat `<subscription_key>` med API-nøglen til din Azure Maps-konto.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Brug curl til at sende en GET-anmodning til denne URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Hvis du får svarkoden `BadRequest`, med fejlen:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > mangler din GeoJSON `properties` sektionen med `geometryId`. Du skal rette din GeoJSON og derefter gentage ovenstående trin for at overføre den igen og få en ny UDID.

1. Svaret indeholder en liste over `geometries`, én for hvert polygon, der er defineret i den GeoJSON, som blev brugt til at oprette geofencen. Hver geometri har 3 interessante felter, `distance`, `nearestLat` og `nearestLon`.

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

    * `nearestLat` og `nearestLon` er bredde- og længdegraden for det punkt på kanten af geofencen, der er tættest på den placering, der testes.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Gentag dette flere gange med placeringer inden for og uden for geofencen.

## Brug geofences fra serverløs kode

Du kan nu føje en ny udløser til din Functions-app for at teste IoT Hub GPS-hændelsesdataene mod geofencen.

### Forbrugergrupper

Som du vil huske fra tidligere lektioner, giver IoT Hub dig mulighed for at afspille hændelser igen, som hubben har modtaget, men som ikke er blevet behandlet. Men hvad sker der, hvis flere udløsere opretter forbindelse? Hvordan ved den, hvilke hændelser hver enkelt har behandlet?

Svaret er, at det kan den ikke! I stedet kan du definere flere separate forbindelser til at læse hændelser, og hver af dem kan håndtere genafspilning af ulæste meddelelser. De kaldes *forbrugergrupper*. Når du opretter forbindelse til slutpunktet, kan du angive, hvilken forbrugergruppe du vil oprette forbindelse til. Hver komponent i dit program opretter forbindelse til en anden forbrugergruppe

![Én IoT Hub med 3 forbrugergrupper, der distribuerer de samme meddelelser til 3 forskellige Functions-apps](../../../../../translated_images/da/consumer-groups.a3262e26fc27ba20.webp)

I teorien kan op til 5 programmer oprette forbindelse til hver forbrugergruppe, og de vil alle modtage meddelelser, når de ankommer. Det er bedste praksis kun at lade ét program få adgang til hver forbrugergruppe for at undgå dobbelt behandling af meddelelser og sikre, at alle kølagrede meddelelser behandles korrekt ved genstart. Hvis du for eksempel startede din Functions-app lokalt, mens den også kørte i skyen, ville begge behandle meddelelser, hvilket ville føre til, at der blev gemt dubletter af blobfiler på lagerkontoen.

Hvis du gennemgår `function.json` filen for den IoT Hub-udløser, du oprettede i en tidligere lektion, kan du se forbrugergruppen i sektionen for event hub-udløserens binding:

```json
"consumerGroup": "$Default"
```

Når du opretter en IoT Hub, får du den `$Default` forbrugergruppe, der oprettes som standard. Hvis du vil tilføje en ekstra udløser, kan du gøre det ved at bruge en ny forbrugergruppe.

> 💁 I denne lektion bruger du en anden funktion til at teste geofencen end den, der bruges til at gemme GPS-dataene. Formålet er at vise, hvordan man bruger forbrugergrupper og adskiller koden, så den bliver lettere at læse og forstå. I et produktionsprogram er der mange måder, du kan strukturere dette på – du kan placere begge dele i én funktion, bruge en udløser på lagerkontoen til at køre en funktion, der kontrollerer geofencen, eller bruge flere funktioner. Der er ingen 'rigtig måde'; det afhænger af resten af dit program og dine behov.

### Opgave – opret en ny forbrugergruppe

1. Kør følgende kommando for at oprette en ny forbrugergruppe med navnet `geofence` til din IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

1. Hvis du vil se alle forbrugergrupperne for en IoT Hub, skal du køre følgende kommando:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub. Dette viser alle forbrugergrupperne.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Da du kørte IoT Hub-hændelsesovervågningen i en tidligere lektion, oprettede den forbindelse til forbrugergruppen `$Default` . Derfor kan du ikke køre hændelsesovervågningen og en hændelsesudløser samtidig. Hvis du vil køre begge dele, kan du bruge andre forbrugergrupper til alle dine funktionsapps og beholde `$Default` til hændelsesovervågningen.

### Opgave – opret en ny IoT Hub-udløser

1. Føj en ny IoT Hub-hændelsesudløser til din `gps-trigger` funktionsapp, som du oprettede i en tidligere lektion. Kald denne funktion `geofence-trigger`.

    > ⚠️ Du kan se [vejledningen til oprettelse af en IoT Hub-hændelsesudløser fra projekt 2, lektion 5, hvis det er nødvendigt](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Konfigurer IoT Hub-forbindelsesstrengen i `function.json` filen. Den `local.settings.json` deles mellem alle udløsere i Function-appen.

1. Opdater værdien af `consumerGroup` i `function.json` filen, så den henviser til den nye `geofence` forbrugergruppe:

    ```json
    "consumerGroup": "geofence"
    ```

1. Du skal bruge abonnementsnøglen til din Azure Maps-konto i denne udløser, så tilføj en ny post i `local.settings.json` filen med navnet `MAPS_KEY`.

1. Kør Functions-appen for at sikre, at den opretter forbindelse og behandler meddelelser. Den `iot-hub-trigger` fra den tidligere lektion vil også køre og overføre blobfiler til lageret.

    > For at undgå dublerede GPS-målinger i bloblageret kan du stoppe den Functions-app, der kører i skyen. Brug følgende kommando til dette:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Erstat `<functions_app_name>` med det navn, du brugte til din Functions-app.
    >
    > Du kan genstarte den senere med følgende kommando:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Erstat `<functions_app_name>` med det navn, du brugte til din Functions-app.

### Opgave – test geofencen fra udløseren

Tidligere i denne lektion brugte du curl til at forespørge en geofence for at se, om et punkt befandt sig inden for eller uden for den. Du kan foretage en tilsvarende webanmodning fra din udløser.

1. For at forespørge geofencen skal du bruge dens UDID. Tilføj en ny post i `local.settings.json` filen med navnet `GEOFENCE_UDID` med denne værdi.

1. Åbn `__init__.py` filen fra den nye `geofence-trigger` udløser.

1. Tilføj følgende import øverst i filen:

    ```python
    import json
    import os
    import requests
    ```

    Pakken `requests` giver dig mulighed for at foretage web-API-kald. Azure Maps har ikke et Python-SDK, så du skal foretage web-API-kald for at bruge tjenesten fra Python-kode.

1. Tilføj følgende 2 linjer i begyndelsen af metoden `main` for at hente Maps-abonnementsnøglen:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Inde i `for event in events` løkken skal du tilføje følgende for at hente bredde- og længdegraden fra hver hændelse:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Denne kode konverterer JSON-dataene fra hændelsens brødtekst til en ordbog og udtrækker derefter `lat` og `lon` fra feltet `gps` .

1. Når du bruger `requests`, kan du nøjes med at bruge URL-delen og angive parametrene som en ordbog i stedet for at opbygge en lang URL, som du gjorde med curl. Tilføj følgende kode for at definere den URL, der skal kaldes, og konfigurere parametrene:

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

    Elementerne i `params` ordbogen svarer til de nøgle-værdi-par, du brugte, da du kaldte web-API'et via curl.

1. Tilføj følgende kodelinjer for at kalde web-API'et:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Dette kalder URL'en med parametrene og henter et svarobjekt.

1. Tilføj følgende kode nedenunder:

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

    Denne kode forudsætter, at der er 1 geometri, og udtrækker afstanden fra denne ene geometri. Derefter logger den forskellige meddelelser baseret på afstanden.

1. Kør denne kode. I logoutputtet kan du se, om GPS-koordinaterne er inden for eller uden for geofencen, samt en afstand, hvis punktet er inden for 50 m. Prøv denne kode med forskellige geofences baseret på GPS-sensorens placering, og prøv at flytte sensoren (for eksempel ved at forbinde den til Wi-Fi via en mobiltelefon, eller ved at bruge andre koordinater på den virtuelle IoT-enhed) for at se ændringen.

1. Når du er klar, skal du udrulle denne kode til din Functions-app i skyen. Glem ikke at udrulle de nye programindstillinger.

    > ⚠️ Du kan se [vejledningen til overførsel af programindstillinger fra projekt 2, lektion 5, hvis det er nødvendigt](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Du kan se [vejledningen til udrulning af din Functions-app fra projekt 2, lektion 5, hvis det er nødvendigt](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Du kan finde denne kode i mappen [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Udfordring

I denne lektion tilføjede du én geofence ved hjælp af en GeoJSON-fil med et enkelt polygon. Du kan overføre flere polygoner på samme tid, så længe de har forskellige `geometryId` værdier i sektionen `properties` .

Prøv at overføre en GeoJSON-fil med flere polygoner, og tilpas din kode, så den finder det polygon, som GPS-koordinaterne er tættest på eller befinder sig i.

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Gennemgang og selvstudium

* Læs mere om geofences og nogle af deres anvendelsesmuligheder på [Wikipedias side om geofencing](https://en.wikipedia.org/wiki/Geo-fence).
* Læs mere om Azure Maps' geofencing-API i [dokumentationen til Get Geofence i Microsoft Azure Maps Spatial](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Læs mere om forbrugergrupper i [dokumentationen Funktioner og terminologi i Azure Event Hubs – hændelsesforbrugere på Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Opgave

[Send meddelelser ved hjælp af Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->