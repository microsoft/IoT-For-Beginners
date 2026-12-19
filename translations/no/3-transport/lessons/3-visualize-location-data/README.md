# Visualiser posisjonsdata

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-13.a259db1485021be7.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne videoen gir en oversikt over Azure Maps med IoT, en tjeneste som blir gjennomgått i denne leksjonen.

[![Azure Maps – Microsoft Azures bedriftsplattform for posisjonstjenester](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Klikk på bildet ovenfor for å se videoen

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introduksjon

I forrige leksjon lærte du hvordan du kan hente GPS-data fra sensorene dine og lagre dem i skyen i en lagringsbeholder ved hjelp av serverløs kode. Nå skal du oppdage hvordan du visualiserer disse punktene på et Azure-kart. Du lærer hvordan du oppretter et kart på en nettside, om GeoJSON-dataformatet og hvordan du bruker det til å plotte alle GPS-punktene som er samlet inn, på kartet ditt.

I denne leksjonen skal vi gå gjennom:

* [Hva er datavisualisering](#what-is-data-visualization)
* [Karttjenester](#map-services)
* [Opprette en Azure Maps-ressurs](#create-an-azure-maps-resource)
* [Vise et kart på en nettside](#show-a-map-on-a-web-page)
* [GeoJSON-formatet](#the-geojson-format)
* [Plotte GPS-data på et kart ved hjelp av GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Denne leksjonen innebærer litt HTML og JavaScript. Hvis du vil lære mer om webutvikling med HTML og JavaScript, kan du ta en titt på [Webutvikling for nybegynnere](https://github.com/microsoft/Web-Dev-For-Beginners).

## Hva er datavisualisering

Datavisualisering handler, som navnet antyder, om å visualisere data på måter som gjør dem lettere å forstå for mennesker. Det forbindes vanligvis med diagrammer og grafer, men kan være enhver visuell framstilling av data som ikke bare hjelper mennesker med å forstå dataene bedre, men også med å ta beslutninger.

Et enkelt eksempel: I gårdsprosjektet samlet du inn målinger av jordfuktighet. En tabell med jordfuktighetsdata samlet inn hver time 1. juni 2021 kan se omtrent slik ut:

| Dato             | Måling |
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

Det kan være vanskelig for et menneske å forstå disse dataene. Det er en vegg av tall uten noen tydelig mening. Som et første skritt i visualiseringen av disse dataene kan de plottes i et linjediagram:

![Et linjediagram over dataene ovenfor](../../../../../translated_images/no/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Dette kan forbedres ytterligere ved å legge til en linje som viser når det automatiske vanningssystemet ble slått på ved en jordfuktighetsmåling på 450:

![Et linjediagram over jordfuktigheten med en linje ved 450](../../../../../translated_images/no/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Dette diagrammet viser raskt både hva jordfuktighetsnivåene var, og når vanningssystemet ble slått på.

Diagrammer er ikke det eneste verktøyet for å visualisere data. IoT-enheter som registrerer været, kan ha nettapper eller mobilapper som visualiserer værforhold ved hjelp av symboler, for eksempel et skysymbol for overskyede dager, en regnsky for regnværsdager og så videre. Det finnes et enormt antall måter å visualisere data på; noen er seriøse, andre morsomme.

✅ Tenk på måter du har sett data bli visualisert på. Hvilke metoder har vært tydeligst og gjort det mulig for deg å ta beslutninger raskest?

De beste visualiseringene gjør det mulig for mennesker å ta beslutninger raskt. Det er for eksempel vanskelig å tolke en vegg av målere som viser alle slags målinger fra industrimaskiner, men et blinkende rødt lys når noe går galt gjør det mulig for et menneske å ta en beslutning. Noen ganger er den beste visualiseringen et blinkende lys!

Når du arbeider med GPS-data, kan den tydeligste visualiseringen være å plotte dataene på et kart. Et kart som for eksempel viser varebiler, kan hjelpe ansatte på et distribusjonsanlegg med å se når bilene kommer fram. Hvis kartet viser mer enn bare bilder av bilene på de nåværende stedene deres, og også gir en idé om hva en bil frakter, kan de ansatte på anlegget planlegge deretter. Hvis de ser at en kjølebil er i nærheten, vet de at de må gjøre klar plass i et kjølerom.

## Karttjenester

Det er interessant å arbeide med kart, og det finnes mange å velge mellom, for eksempel Bing Maps, Leaflet, Open Street Maps og Google Maps. I denne leksjonen skal du lære om [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) og hvordan tjenesten kan vise GPS-dataene dine.

![Azure Maps-logoen](../../../../../translated_images/no/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps er «en samling geospatiale tjenester og SDK-er som bruker oppdaterte kartdata til å gi geografisk kontekst til nett- og mobilapper». Utviklere får verktøy til å lage flotte, interaktive kart som kan gjøre ting som å foreslå trafikkruter, gi informasjon om trafikkhendelser, tilby innendørsnavigasjon, søkefunksjoner, høydeinformasjon, værtjenester med mer.

✅ Prøv noen [kodeeksempler for kart](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Du kan vise kartene som et tomt lerret, fliser, satellittbilder, satellittbilder med veier lagt over, ulike typer gråtonekart, kart med skyggelagt relieff som viser høyde, nattkart og kart med høy kontrast. Du kan få sanntidsoppdateringer på kartene dine ved å integrere dem med [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Du kan styre hvordan kartene oppfører seg og ser ut ved å aktivere ulike kontroller, slik at kartet kan reagere på hendelser som klyping, draing og klikk. Du kan styre utseendet på kartet ved å legge til lag med blant annet bobler, linjer, polygoner og varmekart. Hvilken kartstil du implementerer, avhenger av hvilket SDK du velger.

Du kan få tilgang til Azure Maps-API-er ved å bruke tjenestens [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), tjenestens [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), eller, hvis du bygger en mobilapp, tjenestens [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

I denne leksjonen bruker du web-SDK-et til å tegne et kart og vise banen til sensorens GPS-posisjon.

## Opprette en Azure Maps-ressurs

Det første trinnet er å opprette en Azure Maps-konto.

### Oppgave – opprett en Azure Maps-ressurs

1. Kjør følgende kommando fra Terminal eller ledeteksten for å opprette en Azure Maps-ressurs i `gps-sensor` ressursgruppen din:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Dette oppretter en Azure Maps-ressurs med navnet `gps-sensor`. Nivået som brukes, er `S1`, som er et betalt nivå med en rekke funksjoner, men som inkluderer et raust antall kostnadsfrie kall.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Du trenger en API-nøkkel for kartressursen. Kjør følgende kommando for å hente denne nøkkelen:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Ta en kopi av `PrimaryKey` verdien.

## Vise et kart på en nettside

Nå kan du gå videre til neste trinn, som er å vise kartet på en nettside. Vi bruker bare én `html` fil til den lille nettappen din. Husk at nettappen din sannsynligvis vil bestå av flere deler i et produksjons- eller teammiljø!

### Oppgave – vis et kart på en nettside

1. Opprett en fil som heter index.html i en mappe et sted på den lokale datamaskinen din. Legg til HTML-markering som inneholder et kart:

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

    Kartet lastes inn i `myMap` `div`. Noen få stiler gjør at det fyller bredden og høyden på siden.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Under den innledende `<head>` -taggen legger du til et eksternt stilark for å styre kartvisningen, og et eksternt skript fra Web SDK-et for å styre oppførselen:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Dette stilarket inneholder innstillingene for hvordan kartet ser ut, og skriptfilen inneholder kode for å laste inn kartet. Å legge til denne koden ligner på å inkludere C++-headerfiler eller importere Python-moduler.

1. Under dette skriptet legger du til en skriptblokk for å starte kartet.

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

    Erstatt `<subscription_key>` med API-nøkkelen for Azure Maps-kontoen din.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/no/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 En bedre måte å arbeide med nettapper lokalt på er å installere [http-server](https://www.npmjs.com/package/http-server). Du trenger [node.js](https://nodejs.org/) og [npm](https://www.npmjs.com/) installert før du bruker dette verktøyet. Når disse verktøyene er installert, kan du gå til plasseringen til `index.html` -filen og skrive `http-server`. Nettappen åpnes på en lokal webserver [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON-formatet

Nå som du har satt opp nettappen din og kartet vises, må du hente ut GPS-data fra lagringskontoen og vise dem som et lag med markører oppå kartet. Før vi gjør det, skal vi se på [GeoJSON](https://wikipedia.org/wiki/GeoJSON) -formatet som Azure Maps krever.

[GeoJSON](https://geojson.org/) er en åpen JSON-standardspesifikasjon med en bestemt formatering som er utviklet for å håndtere geografiske data. Du kan lære mer om den ved å teste eksempeldata ved hjelp av [geojson.io](https://geojson.io), som også er et nyttig verktøy for å feilsøke GeoJSON-filer.

Eksempeldata i GeoJSON ser slik ut:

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

Det som er spesielt interessant, er hvordan dataene er nøstet som et `Feature` inni et `FeatureCollection`. I dette objektet finner du `geometry` med `coordinates` som angir breddegrad og lengdegrad.

✅ Når du bygger GeoJSON-en din, må du være oppmerksom på rekkefølgen på `latitude` og `longitude` i objektet, ellers vises ikke punktene der de skal! GeoJSON forventer data i rekkefølgen `lon,lat` for punkter, ikke `lat,lon`.

`Geometry` kan ha ulike typer, for eksempel et enkelt punkt eller en polygon. I dette eksempelet er det et punkt med to koordinater angitt: lengdegraden og breddegraden.

✅ Azure Maps støtter standard-GeoJSON i tillegg til noen [utvidede funksjoner](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) som blant annet gjør det mulig å tegne sirkler og andre geometriske former.

## Plotte GPS-data på et kart ved hjelp av GeoJSON

Nå er du klar til å bruke data fra lagringen du satte opp i forrige leksjon. Som en påminnelse er dataene lagret som en rekke filer i blob-lagringen, så du må hente filene og analysere dem slik at Azure Maps kan bruke dataene.

### Oppgave – konfigurer lagring slik at den kan åpnes fra en nettside

Hvis du sender en forespørsel til lagringen for å hente dataene, kan du bli overrasket over å se feil i konsollen i nettleseren. Det skyldes at du må angi tillatelser for [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) for denne lagringen, slik at eksterne nettapper kan lese dataene.

> 🎓 CORS står for «Cross-Origin Resource Sharing» og må vanligvis angis eksplisitt i Azure av sikkerhetshensyn. Det hindrer nettsteder du ikke forventer, i å få tilgang til dataene dine.

1. Kjør følgende kommando for å aktivere CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Erstatt `<storage_name>` med navnet på lagringskontoen din. Erstatt `<key1>` med kontonøkkelen for lagringskontoen din.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Oppgave – last GPS-dataene fra lagringen

1. Erstatt hele innholdet i `init` -funksjonen med følgende kode:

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

    Erstatt `<storage_name>` med navnet på lagringskontoen din. Erstatt `<subscription_key>` med API-nøkkelen for Azure Maps-kontoen din.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Legg til `loadJSON` -funksjonen i skriptblokken, nedenfor `init` -funksjonen:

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

    Denne funksjonen kalles av henteprosedyren for å gå gjennom JSON-dataene og konvertere dem, slik at de kan leses som lengde- og breddegradskoordinater i GeoJSON-format.
    Når dataene er analysert, blir de angitt som en del av en GeoJSON `Feature`. Kartet initialiseres, og små bobler vises langs banen dataene dine tegner opp:

1. Åpne HTML-siden i nettleseren. Kartet lastes inn, deretter lastes alle GPS-dataene fra lagringen, og de tegnes inn på kartet.

    ![Et kart over Saint Edward State Park nær Seattle, med sirkler som viser en bane langs kanten av parken](../../../../../translated_images/no/map-path.896832e72dc696ff.webp)

> 💁 Du finner denne koden i [kode](../../../../../3-transport/lessons/3-visualize-location-data/code) -mappen.

---

## 🚀 Utfordring

Det er fint å kunne vise statiske data på et kart som markører. Kan du forbedre denne nettappen ved å legge til animasjon og vise markørenes bane over tid ved hjelp av JSON-filene med tidsstempler? Her er [noen eksempler](https://azuremapscodesamples.azurewebsites.net/) på bruk av animasjon i kart.

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Repetisjon og selvstudium

Azure Maps er spesielt nyttig for arbeid med IoT-enheter.

* Undersøk noen av bruksområdene i [Azure Maps-dokumentasjonen på Microsoft Learn](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Fordyp kunnskapen din om kartlaging og veipunkter med [den selvstyrte læringsmodulen «Create your first route finding app with Azure Maps» på Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Oppgave

[Distribuer appen din](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->