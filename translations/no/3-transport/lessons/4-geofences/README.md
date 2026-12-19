# Geogjerder

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-14.63980c5150ae3c15.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne videoen gir en oversikt over geogjerder og hvordan du bruker dem i Azure Maps, temaer som tas opp i denne leksjonen:

[![Geogjerder med Azure Maps fra Microsoft Developer IoT-showet](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Klikk på bildet ovenfor for å se en video

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introduksjon

I de siste tre leksjonene har du brukt IoT til å finne lastebilene som frakter produktene dine fra gården din til et foredlingsanlegg. Du har registrert GPS-data, sendt dem til skyen for lagring og vist dem på et kart. Det neste trinnet for å gjøre forsyningskjeden mer effektiv er å få et varsel når en lastebil snart ankommer foredlingsanlegget, slik at mannskapet som skal losse den, kan være klart med gaffeltrucker og annet utstyr så snart kjøretøyet kommer fram. På denne måten kan de losse raskt, og du slipper å betale for at en lastebil og sjåfør må vente.

I denne leksjonen lærer du om geogjerder – definerte geografiske områder, for eksempel et område som ligger innenfor to minutters kjøreavstand fra et foredlingsanlegg – og hvordan du kan teste om GPS-koordinater befinner seg innenfor eller utenfor et geogjerde. Da kan du se om GPS-sensoren din har ankommet eller forlatt et område.

I denne leksjonen går vi gjennom:

* [Hva geogjerder er](#what-are-geofences)
* [Definere et geogjerde](#defining-a-geofence)
* [Teste punkter mot et geogjerde](#testing-points-against-a-geofence)
* [Bruke geogjerder fra serverløs kode](#use-geofences-from-serverless-code)

> 🗑 Dette er den siste leksjonen i dette prosjektet. Når du har fullført leksjonen og oppgaven, må du derfor huske å rydde opp i skytjenestene dine. Du trenger tjenestene for å fullføre oppgaven, så pass på å gjøre det først.
>
> Se [veiledningen for å rydde opp i prosjektet](../../../clean-up.md) hvis du trenger instruksjoner om hvordan du gjør dette.

## Hva er geogjerder

Et geogjerde er en virtuell grense rundt et geografisk område i den virkelige verden. Geogjerder kan være sirkler definert av et punkt og en radius (for eksempel en sirkel på 100 m rundt en bygning), eller et polygon som dekker et område, for eksempel en skolesone, bygrense eller et universitets- eller bedriftsområde.

![Noen eksempler på geogjerder: et sirkelformet geogjerde rundt Microsofts bedriftsbutikk og et polygonformet geogjerde rundt Microsofts vestlige campus](../../../../../translated_images/no/geofence-examples.172fbc534665769f.webp)

> 💁 Du har kanskje allerede brukt geogjerder uten å vite det. Hvis du har angitt en påminnelse basert på et sted i Påminnelser-appen i iOS eller Google Keep, har du brukt et geogjerde. Disse appene oppretter et geogjerde basert på stedet du oppgir, og varsler deg når telefonen går inn i geogjerdet.

Det finnes mange grunner til at du kan ønske å vite om et kjøretøy befinner seg innenfor eller utenfor et geogjerde:

* Forberedelser til lossing – Et varsel om at et kjøretøy har ankommet området, gjør at mannskapet kan være klart til å losse det, noe som reduserer ventetiden for kjøretøyet. Dermed kan en sjåfør levere flere varer på én dag med mindre ventetid.
* Overholdelse av skatteregler – Enkelte land, som New Zealand, krever veiskatt for dieselkjøretøy basert på kjøretøyets vekt, men bare når det kjører på offentlige veier. Med geogjerder kan du spore hvor langt kjøretøyet har kjørt på offentlige veier, i motsetning til private veier på steder som gårder eller hogstområder.
* Overvåking av tyveri – Hvis et kjøretøy bare skal oppholde seg i et bestemt område, for eksempel på en gård, og det forlater geogjerdet, kan det ha blitt stjålet.
* Overholdelse av regler for områder – Enkelte deler av en arbeidsplass, gård eller fabrikk kan være forbudt område for bestemte kjøretøy. For eksempel kan kjøretøy som frakter kunstgjødsel og plantevernmidler, måtte holdes unna åkre der det dyrkes økologiske produkter. Hvis et kjøretøy kjører inn i et slikt geogjerde, bryter det reglene, og sjåføren kan varsles.

✅ Kommer du på andre bruksområder for geogjerder?

Azure Maps, tjenesten du brukte i forrige leksjon til å visualisere GPS-data, lar deg definere geogjerder og deretter teste om et punkt befinner seg innenfor eller utenfor geogjerdet.

## Definere et geogjerde

Geogjerder defineres ved hjelp av GeoJSON, på samme måte som punktene som ble lagt til på kartet i forrige leksjon. I dette tilfellet er det i stedet for å være en `FeatureCollection` med `Point` verdier, en `FeatureCollection` som inneholder en `Polygon`.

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

Hvert punkt i polygonet defineres som et par med lengdegrad og breddegrad i en matrise, og disse punktene ligger i en matrise som er satt som `coordinates`I en `Point` i forrige leksjon var `coordinates` en matrise som inneholdt 2 verdier, breddegrad og lengdegrad, for en `Polygon` er det en matrise av matriser som inneholder 2 verdier, lengdegrad og breddegrad.

> 💁 Husk at GeoJSON bruker `longitude, latitude` for punkter, ikke `latitude, longitude`

Koordinatmatrisen for polygonet har alltid ett element mer enn antallet punkter i polygonet. Det siste elementet er det samme som det første og lukker polygonet. For eksempel ville et rektangel ha 5 punkter.

![Et rektangel med koordinater](../../../../../translated_images/no/polygon-points.302193da381cb415.webp)

På bildet ovenfor er det et rektangel. Polygonkoordinatene begynner øverst til venstre ved 47,-122, går så til høyre til 47,-121, deretter ned til 46,-121, så til høyre til 46,-122 og til slutt opp igjen til startpunktet 47,-122. Dermed har polygonet 5 punkter – øverst til venstre, øverst til høyre, nederst til høyre, nederst til venstre og til slutt øverst til venstre for å lukke formen.

✅ Prøv å lage et GeoJSON-polygon rundt hjemmet eller skolen din. Bruk et verktøy som [GeoJSON.io](https://geojson.io/).

### Oppgave – definer et geogjerde

For å bruke et geogjerde i Azure Maps må det først lastes opp til Azure Maps-kontoen din. Når det er lastet opp, får du en unik ID som du kan bruke til å teste et punkt mot geogjerdet. For å laste opp geogjerder til Azure Maps må du bruke Maps-nett-API-et. Du kan kalle Azure Maps-nett-API-et ved hjelp av et verktøy som heter [curl](https://curl.se).

> 🎓 Curl er et kommandolinjeverktøy for å sende forespørsler til nettendepunkter

1. Hvis du bruker Linux, macOS eller en nyere versjon av Windows 10, har du sannsynligvis allerede curl installert. Kjør følgende kommando fra terminalen eller kommandolinjen for å kontrollere:

    ```sh
    curl --version
    ```

    Hvis du ikke ser versjonsinformasjon for curl, må du installere det fra [curl-nedlastingssiden](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Opprett en GeoJSON-fil som inneholder et polygon. Du skal teste dette med GPS-sensoren din, så lag et polygon rundt stedet du befinner deg på nå. Du kan enten opprette et manuelt ved å redigere GeoJSON-eksemplet ovenfor, eller bruke et verktøy som [GeoJSON.io](https://geojson.io/).

    GeoJSON-filen må inneholde en `FeatureCollection`, som inneholder en `Feature` med en `geometry` av typen `Polygon`.

    Du **MÅ** også legge til et `properties` element på samme nivå som `geometry` elementet, og dette må inneholde en `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Hvis du bruker [GeoJSON.io](https://geojson.io/), må du legge til dette elementet manuelt i det tomme `properties` elementet, enten etter at du har lastet ned JSON-filen, eller i JSON-redigeringsverktøyet i appen.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Lagre denne filen som `geofence.json`, og gå til stedet der den er lagret, i terminalen eller konsollen.

1. Kjør følgende curl-kommando for å opprette geogjerdet:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Erstatt `<subscription_key>` i URL-en med API-nøkkelen for Azure Maps-kontoen din.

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

    > 🎓 Når du kaller et nettendepunkt, kan du sende parametere med forespørselen ved å legge til en `?` etterfulgt av nøkkel-verdi-par som `key=value`, der nøkkel-verdi-parene skilles med en `&`.

1. Azure Maps behandler ikke dette umiddelbart, så du må kontrollere om opplastingsforespørselen er fullført ved å bruke URL-en som er oppgitt i `location` -headeren. Send en GET-forespørsel til denne adressen for å se statusen. Du må legge til abonnementsnøkkelen på slutten av `location` URL-en ved å legge til `&subscription-key=<subscription_key>` til slutt og erstatte `<subscription_key>` med API-nøkkelen for Azure Maps-kontoen din. Kjør følgende kommando:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Erstatt `<location>` med verdien fra `location` -headeren, og `<subscription_key>` med API-nøkkelen for Azure Maps-kontoen din.

1. Kontroller verdien til `status` i svaret. Hvis den ikke er `Succeeded`, vent et minutt og prøv igjen.

1. Når statusen viser `Succeeded`, ser du på `resourceLocation` fra svaret. Denne inneholder informasjon om den unike ID-en (som kalles en UDID) for GeoJSON-objektet. UDID-en er verdien etter `metadata/`, og inkluderer ikke `api-version`. Hvis for eksempel `resourceLocation` var:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    ville UDID-en være `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Teste punkter mot et geogjerde

Når polygonet er lastet opp til Azure Maps, kan du teste et punkt for å se om det befinner seg innenfor eller utenfor geogjerdet. Dette gjør du ved å sende en forespørsel til nett-API-et med geogjerdets UDID og breddegraden og lengdegraden til punktet du vil teste.

Når du sender denne forespørselen, kan du også sende en verdi som kalles `searchBuffer`. Denne angir hvor nøyaktige resultater Maps API skal returnere. Dette er fordi GPS ikke er helt nøyaktig, og posisjoner noen ganger kan avvike med flere meter. Standardverdien for søkebufferen er 50 m, men du kan angi verdier fra 0 m til 500 m.

Når API-kallet returnerer resultater, er en av delene av resultatet en `distance` målt til det nærmeste punktet på kanten av geogjerdet. Verdien er positiv hvis punktet er utenfor geogjerdet, og negativ hvis det er innenfor. Hvis avstanden er mindre enn søkebufferen, returneres den faktiske avstanden i meter. Ellers er verdien 999 eller -999. 999 betyr at punktet er utenfor geogjerdet med mer enn søkebufferen, og -999 betyr at det er innenfor geogjerdet med mer enn søkebufferen.

![Et geogjerde med en søkebuffer på 50 m rundt seg](../../../../../translated_images/no/search-buffer-and-distance.e6a79af3898183c7.webp)

På bildet ovenfor har geogjerdet en søkebuffer på 50 m.

* Et punkt midt i geogjerdet, godt innenfor søkebufferen, har en avstand på **-999**
* Et punkt godt utenfor søkebufferen har en avstand på **999**
* Et punkt innenfor geogjerdet og søkebufferen, 6 m fra geogjerdet, har en avstand på **6 m**
* Et punkt utenfor geogjerdet, men innenfor søkebufferen, 39 m fra geogjerdet, har en avstand på **39 m**

Det er viktig å kjenne avstanden til kanten av geogjerdet og kombinere denne med annen informasjon, for eksempel andre GPS-målinger, hastighet og veidata, når du tar avgjørelser basert på hvor et kjøretøy befinner seg.

Tenk deg for eksempel at GPS-målinger viser at et kjøretøy kjører langs en vei som ender opp med å gå ved siden av et geogjerde. Hvis én enkelt GPS-verdi er unøyaktig og plasserer kjøretøyet innenfor geogjerdet, selv om det ikke finnes noen kjøreadkomst dit, kan den målingen ignoreres.

![Et GPS-spor som viser et kjøretøy som passerer Microsoft-campus på 520, med GPS-målinger langs veien, bortsett fra én på campusområdet, innenfor et geogjerde](../../../../../translated_images/no/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

På bildet ovenfor ser du et geogjerde over en del av Microsoft-campus. Den røde linjen viser en lastebil som kjører langs 520, med sirkler som viser GPS-målingene. De fleste er nøyaktige og ligger langs 520, men én unøyaktig måling er innenfor geogjerdet. Det er umulig at denne målingen kan stemme – det finnes ingen veier som gjør at lastebilen plutselig kan svinge av fra 520 og inn på campus, for så å kjøre tilbake til 520. Koden som sjekker dette geogjerdet, må ta hensyn til de foregående målingene før den handler ut fra resultatene av geogjerdetesten.

✅ Hvilke andre data må du kontrollere for å se om en GPS-måling kan regnes som korrekt?

### Oppgave – test punkter mot et geogjerde

1. Begynn med å bygge URL-en for spørringen til web-API-et. Formatet er:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Erstatt `<subscription_key>` med API-nøkkelen for Azure Maps-kontoen din.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Bruk curl til å sende en GET-forespørsel til denne URL-en:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Hvis du får svarkoden `BadRequest`, med feilen:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > mangler GeoJSON-filen `properties` -delen med `geometryId`. Du må rette GeoJSON-filen og deretter gjenta trinnene ovenfor for å laste den opp på nytt og få en ny UDID.

1. Svaret inneholder en liste over `geometries`, én for hvert polygon som er definert i GeoJSON-filen som ble brukt til å opprette geogjerdet. Hver geometri har 3 interessante felt, `distance`, `nearestLat` og `nearestLon`.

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

    * `nearestLat` og `nearestLon` er breddegraden og lengdegraden til et punkt på kanten av geogjerdet som ligger nærmest stedet som testes.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Gjenta dette flere ganger med steder både innenfor og utenfor geogjerdet.

## Bruk geogjerder fra serverløs kode

Nå kan du legge til en ny utløser i Functions-appen for å teste GPS-hendelsesdataene fra IoT Hub mot geogjerdet.

### Forbrukergrupper

Som du kanskje husker fra tidligere leksjoner, lar IoT Hub deg spille av hendelser på nytt hvis de er mottatt av huben, men ikke behandlet. Men hva skjer hvis flere utløsere kobler seg til? Hvordan vet den hvilken utløser som har behandlet hvilke hendelser?

Svaret er at det kan den ikke! I stedet kan du definere flere separate tilkoblinger for å lese hendelser, og hver tilkobling kan håndtere avspilling av uleste meldinger. Disse kalles *forbrukergrupper*. Når du kobler til endepunktet, kan du angi hvilken forbrukergruppe du vil koble til. Hver komponent i programmet kobler til en egen forbrukergruppe

![Én IoT Hub med 3 forbrukergrupper som distribuerer de samme meldingene til 3 ulike Functions-apper](../../../../../translated_images/no/consumer-groups.a3262e26fc27ba20.webp)

I teorien kan opptil 5 apper koble til hver forbrukergruppe, og alle mottar meldinger når de kommer inn. Det er anbefalt å la bare én app ha tilgang til hver forbrukergruppe for å unngå at meldinger behandles flere ganger og for å sikre at alle meldinger i køen behandles riktig ved omstart. Hvis du for eksempel startet Functions-appen lokalt samtidig som den kjørte i skyen, ville begge behandle meldingene, noe som ville føre til at dupliserte blobber ble lagret på lagringskontoen.

Hvis du undersøker `function.json` -filen for IoT Hub-utløseren du opprettet i en tidligere leksjon, ser du forbrukergruppen i delen for tilknytning av Event Hub-utløseren:

```json
"consumerGroup": "$Default"
```

Når du oppretter en IoT Hub, får du `$Default` forbrukergruppen opprettet som standard. Hvis du vil legge til en ekstra utløser, kan du gjøre det ved å bruke en ny forbrukergruppe.

> 💁 I denne leksjonen bruker du en annen funksjon til å teste geogjerdet enn den som brukes til å lagre GPS-dataene. Dette viser hvordan du bruker forbrukergrupper og skiller koden for å gjøre den enklere å lese og forstå. I et produksjonsprogram finnes det mange måter å utforme dette på – for eksempel kan du plassere begge deler i én funksjon, bruke en utløser på lagringskontoen til å kjøre en funksjon som sjekker geogjerdet, eller bruke flere funksjoner. Det finnes ingen «riktig måte»; det avhenger av resten av programmet og behovene dine.

### Oppgave – opprett en ny forbrukergruppe

1. Kjør følgende kommando for å opprette en ny forbrukergruppe kalt `geofence` for IoT Hub-en din:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub-en din.

1. Hvis du vil se alle forbrukergruppene for en IoT Hub, kjører du følgende kommando:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub-en din. Dette viser alle forbrukergruppene.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Da du kjørte hendelsesovervåkeren for IoT Hub i en tidligere leksjon, koblet den til forbrukergruppen `$Default` . Derfor kan du ikke kjøre hendelsesovervåkeren og en hendelsesutløser samtidig. Hvis du vil kjøre begge, kan du bruke andre forbrukergrupper for alle Functions-appene dine og beholde `$Default` for hendelsesovervåkeren.

### Oppgave – opprett en ny IoT Hub-utløser

1. Legg til en ny IoT Hub-hendelsesutløser i `gps-trigger` Functions-appen du opprettet i en tidligere leksjon. Kall denne funksjonen `geofence-trigger`.

    > ⚠️ Du kan se [instruksjonene for å opprette en IoT Hub-hendelsesutløser fra prosjekt 2, leksjon 5, hvis du trenger det](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Konfigurer tilkoblingsstrengen for IoT Hub i `function.json` -filen. Verdien `local.settings.json` deles mellom alle utløserne i Function-appen.

1. Oppdater verdien for `consumerGroup` i `function.json` -filen slik at den viser til den nye `geofence` forbrukergruppen:

    ```json
    "consumerGroup": "geofence"
    ```

1. Du må bruke abonnementsnøkkelen for Azure Maps-kontoen din i denne utløseren, så legg til en ny oppføring i `local.settings.json` -filen kalt `MAPS_KEY`.

1. Kjør Functions-appen for å kontrollere at den kobler til og behandler meldinger. Funksjonen `iot-hub-trigger` fra den tidligere leksjonen vil også kjøre og laste opp blobber til lagringen.

    > For å unngå dupliserte GPS-målinger i bloblagringen kan du stoppe Functions-appen som kjører i skyen. Bruk følgende kommando:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Erstatt `<functions_app_name>` med navnet du brukte for Functions-appen.
    >
    > Du kan starte den på nytt senere med følgende kommando:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Erstatt `<functions_app_name>` med navnet du brukte for Functions-appen.

### Oppgave – test geogjerdet fra utløseren

Tidligere i denne leksjonen brukte du curl til å spørre et geogjerde for å finne ut om et punkt lå innenfor eller utenfor. Du kan sende en lignende webforespørsel fra utløseren.

1. For å spørre geogjerdet trenger du UDID-en. Legg til en ny oppføring i `local.settings.json` -filen kalt `GEOFENCE_UDID` med denne verdien.

1. Åpne `__init__.py` -filen fra den nye `geofence-trigger` utløseren.

1. Legg til følgende import øverst i filen:

    ```python
    import json
    import os
    import requests
    ```

    Pakken `requests` gjør det mulig å foreta web-API-kall. Azure Maps har ikke et Python-SDK, så du må foreta web-API-kall for å bruke tjenesten fra Python-kode.

1. Legg til følgende 2 linjer i starten av `main` -metoden for å hente abonnementsnøkkelen for Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. I `for event in events` -løkken legger du til følgende for å hente breddegraden og lengdegraden fra hver hendelse:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Denne koden konverterer JSON-dataene fra hendelseskroppen til en ordbok og henter deretter ut `lat` og `lon` fra `gps` -feltet.

1. Når du bruker `requests`, kan du i stedet for å bygge opp en lang URL slik du gjorde med curl, bruke bare URL-delen og sende parameterne som en ordbok. Legg til følgende kode for å definere URL-en som skal kalles, og konfigurere parameterne:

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

    Elementene i `params` -ordboken tilsvarer nøkkelverdiparene du brukte da du kalte web-API-et via curl.

1. Legg til følgende kodelinjer for å kalle web-API-et:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Dette kaller URL-en med parameterne og mottar et svarobjekt.

1. Legg til følgende kode nedenfor:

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

    Denne koden forutsetter én geometri og henter ut avstanden fra denne geometrien. Deretter logger den ulike meldinger basert på avstanden.

1. Kjør denne koden. I loggutdataene ser du om GPS-koordinatene er innenfor eller utenfor geogjerdet, samt avstanden hvis punktet er innenfor 50 m. Prøv koden med ulike geogjerder basert på plasseringen til GPS-sensoren. Prøv å flytte sensoren (for eksempel ved å koble den til Wi-Fi fra en mobiltelefon, eller ved å bruke andre koordinater på den virtuelle IoT-enheten) for å se hvordan dette endrer seg.

1. Når du er klar, distribuerer du denne koden til Functions-appen i skyen. Ikke glem å distribuere de nye programinnstillingene.

    > ⚠️ Du kan se [instruksjonene for å laste opp programinnstillinger fra prosjekt 2, leksjon 5, hvis du trenger det](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Du kan se [instruksjonene for å distribuere Functions-appen fra prosjekt 2, leksjon 5, hvis du trenger det](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Du finner denne koden i [kode/functions](../../../../../3-transport/lessons/4-geofences/code/functions) -mappen.

---

## 🚀 Utfordring

I denne leksjonen la du til ett geogjerde ved hjelp av en GeoJSON-fil med ett polygon. Du kan laste opp flere polygoner samtidig, så lenge de har ulike `geometryId` -verdier i `properties` -delen.

Prøv å laste opp en GeoJSON-fil med flere polygoner, og tilpass koden slik at den finner polygonet GPS-koordinatene er nærmest eller befinner seg innenfor.

## Quiz etter leksjonen

[Quiz etter leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Repetisjon og selvstudium

* Les mer om geogjerder og noen av bruksområdene deres på [Wikipedia-siden om geofencing](https://en.wikipedia.org/wiki/Geo-fence).
* Les mer om Azure Maps-geogjerde-API-et i [dokumentasjonen for Get Geofence i Azure Maps Spatial for Microsoft Azure](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Les mer om forbrukergrupper i [dokumentasjonen om funksjoner og terminologi for hendelseskonsumenter i Azure Event Hubs på Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Oppgave

[Send varsler ved hjelp av Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->