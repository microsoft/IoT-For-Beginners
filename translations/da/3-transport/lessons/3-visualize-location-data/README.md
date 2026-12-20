# Visualiser lokationsdata

![En oversigt over denne lektion i sketchnote-format](../../../../../translated_images/da/lesson-13.a259db1485021be7.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne video giver en oversigt over Azure Maps med IoT, en tjeneste, der gennemgås i denne lektion.

[![Azure Maps – Microsoft Azures virksomhedsplatform for lokationstjenester](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Klik på billedet ovenfor for at se videoen

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introduktion

I den forrige lektion lærte du, hvordan du får GPS-data fra dine sensorer og gemmer dem i skyen i en lagercontainer ved hjælp af serverløs kode. Nu skal du lære, hvordan du visualiserer disse punkter på et Azure-kort. Du lærer at oprette et kort på en webside, om GeoJSON-dataformatet, og hvordan du bruger det til at afbilde alle de indsamlede GPS-punkter på dit kort.

I denne lektion gennemgår vi:

* [Hvad datavisualisering er](#what-is-data-visualization)
* [Korttjenester](#map-services)
* [Opret en Azure Maps-ressource](#create-an-azure-maps-resource)
* [Vis et kort på en webside](#show-a-map-on-a-web-page)
* [GeoJSON-formatet](#the-geojson-format)
* [Afbild GPS-data på et kort ved hjælp af GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Denne lektion omfatter en smule HTML og JavaScript. Hvis du gerne vil lære mere om webudvikling med HTML og JavaScript, kan du se [Webudvikling for begyndere](https://github.com/microsoft/Web-Dev-For-Beginners).

## Hvad datavisualisering er

Datavisualisering handler, som navnet antyder, om at visualisere data på måder, der gør dem lettere for mennesker at forstå. Det forbindes som regel med diagrammer og grafer, men omfatter enhver visuel fremstilling af data, der hjælper mennesker med ikke blot at forstå dataene bedre, men også med at træffe beslutninger.

Et enkelt eksempel: I landbrugsprojektet indsamlede du målinger af jordfugtighed. En tabel med jordfugtighedsdata, der er indsamlet hver time den 1. juni 2021, kunne se sådan ud:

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

Det kan være svært for et menneske at forstå disse data. Det er en mur af tal uden nogen betydning. Som et første skridt i visualiseringen af disse data kan de vises i et linjediagram:

![Et linjediagram over ovenstående data](../../../../../translated_images/da/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Dette kan forbedres yderligere ved at tilføje en linje, der viser, hvornår det automatiske vandingssystem blev aktiveret ved en jordfugtighedsmåling på 450:

![Et linjediagram over jordfugtigheden med en linje ved 450](../../../../../translated_images/da/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Dette diagram viser hurtigt både jordens fugtighedsniveauer og de tidspunkter, hvor vandingssystemet blev aktiveret.

Diagrammer er ikke det eneste værktøj til at visualisere data. IoT-enheder, der registrerer vejret, kan have webapps eller mobilapps, som visualiserer vejrforhold ved hjælp af symboler, f.eks. en sky for overskyede dage, en regnsky for regnvejrsdage og så videre. Der findes utallige måder at visualisere data på, nogle seriøse og andre sjove.

✅ Tænk på måder, du har set data visualiseret på. Hvilke metoder var tydeligst og gjorde det muligt for dig hurtigst at træffe beslutninger?

De bedste visualiseringer hjælper mennesker med hurtigt at træffe beslutninger. For eksempel er det svært at overskue en hel række målere, der viser alle mulige målinger fra industrimaskiner, men et blinkende rødt lys, når noget går galt, gør det muligt for et menneske at træffe en beslutning. Nogle gange er den bedste visualisering et blinkende lys!

Når man arbejder med GPS-data, kan den tydeligste visualisering være at afbilde dataene på et kort. Et kort, der for eksempel viser lastbiler med leverancer, kan hjælpe medarbejdere på et distributionscenter med at se, hvornår lastbilerne ankommer. Hvis kortet ikke blot viser billeder af lastbilerne på deres aktuelle placeringer, men også giver en idé om, hvad en lastbil indeholder, kan medarbejderne på centret planlægge derefter – hvis de ser en kølelastbil i nærheden, ved de, at de skal gøre plads i et kølerum.

## Korttjenester

Det er interessant at arbejde med kort, og der er mange at vælge imellem, f.eks. Bing Maps, Leaflet, Open Street Maps og Google Maps. I denne lektion lærer du om [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) og hvordan tjenesten kan vise dine GPS-data.

![Azure Maps-logoet](../../../../../translated_images/da/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps er "en samling af geospatiale tjenester og SDK'er, der bruger opdaterede kortdata til at give web- og mobilapps geografisk kontekst". Udviklere får værktøjer til at oprette flotte, interaktive kort, der kan gøre ting som at vise anbefalede trafikruter, give oplysninger om trafikhændelser, tilbyde indendørs navigation, søgefunktioner, højdeoplysninger, vejrtjenester og meget mere.

✅ Prøv nogle af [kodeeksemplerne til kort](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Du kan vise kort som et tomt lærred, fliser, satellitbilleder, satellitbilleder med overlejrede veje, forskellige typer gråtonekort, kort med skyggerelief, der viser højdeforskelle, nattevisningskort og kort med høj kontrast. Du kan få opdateringer i realtid på dine kort ved at integrere dem med [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Du kan styre kortenes funktion og udseende ved at aktivere forskellige kontrolelementer, så kortet kan reagere på hændelser som knib, træk og klik. Du kan styre kortets udseende ved at tilføje lag med bobler, linjer, polygoner, varmekort og meget mere. Hvilken kortstil du vælger, afhænger af dit valg af SDK.

Du kan få adgang til Azure Maps-API'er ved at bruge tjenestens [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), tjenestens [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), eller, hvis du udvikler en mobilapp, tjenestens [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

I denne lektion bruger du Web SDK'et til at tegne et kort og vise ruten for din sensors GPS-positioner.

## Opret en Azure Maps-ressource

Dit første skridt er at oprette en Azure Maps-konto.

### Opgave – opret en Azure Maps-ressource

1. Kør følgende kommando fra din terminal eller kommandoprompt for at oprette en Azure Maps-ressource i din `gps-sensor` ressourcegruppe:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Dette opretter en Azure Maps-ressource med navnet `gps-sensor`. Det anvendte niveau er `S1`, som er et betalt niveau med en række funktioner, men også et generøst antal gratis kald.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Du skal bruge en API-nøgle til kortressourcen. Brug følgende kommando til at hente nøglen:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Kopiér `PrimaryKey` værdien.

## Vis et kort på en webside

Nu kan du tage det næste skridt, nemlig at vise dit kort på en webside. Vi bruger kun én `html` fil til din lille webapp; husk på, at din webapp i et produktions- eller teammiljø sandsynligvis vil bestå af flere dele!

### Opgave – vis et kort på en webside

1. Opret en fil med navnet index.html i en mappe et sted på din lokale computer. Tilføj HTML-markup, der indeholder et kort:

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

    Kortet indlæses i `myMap` `div`. Et par typografier gør det muligt at udfylde sidens bredde og højde.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Under det indledende `<head>` tag skal du tilføje et eksternt typografiark til at styre kortets visning og et eksternt script fra Web SDK'et til at styre dets funktion:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Dette typografiark indeholder indstillinger for kortets udseende, og scriptfilen indeholder kode til at indlæse kortet. Det svarer til at inkludere C++-headerfiler eller importere Python-moduler.

1. Under dette script skal du tilføje en scriptblok, der starter kortet.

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

    Erstat `<subscription_key>` med API-nøglen til din Azure Maps-konto.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/da/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 En bedre måde at arbejde med webapps lokalt på er at installere [http-server](https://www.npmjs.com/package/http-server). Du skal bruge [node.js](https://nodejs.org/) og [npm](https://www.npmjs.com/) installeret, før du bruger dette værktøj. Når disse værktøjer er installeret, kan du navigere til placeringen af din `index.html` fil og skrive `http-server`. Webappen åbnes på en lokal webserver [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON-formatet

Nu hvor du har oprettet din webapp, og kortet vises, skal du hente GPS-data fra din lagerkonto og vise dem som et lag med markører oven på kortet. Før vi gør det, skal vi se nærmere på det [GeoJSON](https://wikipedia.org/wiki/GeoJSON) format, som Azure Maps kræver.

[GeoJSON](https://geojson.org/) er en åben JSON-standard med særlig formatering, der er udviklet til at håndtere geografiske data. Du kan lære om den ved at teste eksempeldata på [geojson.io](https://geojson.io), som også er et nyttigt værktøj til at fejlfinde GeoJSON-filer.

Eksempeldata i GeoJSON ser sådan ud:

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

Det er især interessant, hvordan dataene er indlejret som et `Feature` i et `FeatureCollection`med `geometry` med `coordinates` der angiver breddegrad og længdegrad.

✅ Når du opbygger din geoJSON, skal du være opmærksom på rækkefølgen af `latitude` og `longitude` i objektet, ellers vises dine punkter ikke de rigtige steder! GeoJSON forventer, at dataene for punkter angives i rækkefølgen `lon,lat` ikke `lat,lon`.

`Geometry` kan have forskellige typer, f.eks. et enkelt punkt eller en polygon. I dette eksempel er det et punkt med to koordinater, længdegraden og breddegraden.

✅ Azure Maps understøtter standard-GeoJSON samt nogle [udvidede funktioner](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) herunder muligheden for at tegne cirkler og andre geometriske figurer.

## Afbild GPS-data på et kort ved hjælp af GeoJSON

Nu er du klar til at hente data fra det lager, du oprettede i den forrige lektion. Som en påmindelse er de gemt som en række filer i bloblager, så du skal hente filerne og analysere dem, så Azure Maps kan bruge dataene.

### Opgave – konfigurér lageret, så det kan tilgås fra en webside

Hvis du foretager et kald til dit lager for at hente dataene, bliver du måske overrasket over at se fejl i browserens konsol. Det skyldes, at du skal angive tilladelser for [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) på dette lager, så eksterne webapps kan læse dataene.

> 🎓 CORS står for "Cross-Origin Resource Sharing" og skal normalt angives eksplicit i Azure af sikkerhedsmæssige årsager. Det forhindrer websteder, du ikke forventer, i at få adgang til dine data.

1. Kør følgende kommando for at aktivere CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Erstat `<storage_name>` med navnet på din lagerkonto. Erstat `<key1>` med nøglen til din lagerkonto.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Opgave – indlæs GPS-dataene fra lageret

1. Erstat hele indholdet af `init` funktionen med følgende kode:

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

    Erstat `<storage_name>` med navnet på din lagerkonto. Erstat `<subscription_key>` med API-nøglen til din Azure Maps-konto.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Tilføj `loadJSON` funktionen i din scriptblok under `init` funktionen:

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

    Denne funktion kaldes af hentningsrutinen for at gennemgå JSON-dataene og konvertere dem, så de kan læses som længde- og breddegradskoordinater i GeoJSON-format.
    Når dataene er parset, angives de som en del af en GeoJSON `Feature`. Kortet initialiseres, og der vises små bobler langs den sti, som dataene tegner:

1. Indlæs HTML-siden i din browser. Den indlæser kortet, henter derefter alle GPS-dataene fra lageret og tegner dem på kortet.

    ![Et kort over Saint Edward State Park nær Seattle med cirkler, der viser en sti langs kanten af parken](../../../../../translated_images/da/map-path.896832e72dc696ff.webp)

> 💁 Du kan finde denne kode i [kode](../../../../../3-transport/lessons/3-visualize-location-data/code) mappen.

---

## 🚀 Udfordring

Det er rart at kunne vise statiske data på et kort som markører. Kan du forbedre denne webapp, så den viser en animation og markørernes bevægelse over tid ved hjælp af JSON-filerne med tidsstempler? Her er [nogle eksempler](https://azuremapscodesamples.azurewebsites.net/) på brug af animation i kort.

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Gennemgang og selvstudium

Azure Maps er særligt nyttigt til arbejde med IoT-enheder.

* Undersøg nogle af anvendelsesmulighederne i [Azure Maps-dokumentationen på Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Uddyb din viden om kortfremstilling og waypoints med [det selvstyrende læringsmodul Opret din første ruteplanlægningsapp med Azure Maps på Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Opgave

[Udrul din app](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->