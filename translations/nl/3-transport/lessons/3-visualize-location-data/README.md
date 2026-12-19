# Locatiegegevens visualiseren

![Een schetsnotitie met een overzicht van deze les](../../../../../translated_images/nl/lesson-13.a259db1485021be7.webp)

> Schetsnotitie door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze video geeft een overzicht van Azure Maps met IoT, een service die in deze les aan bod komt.

[![Azure Maps - het zakelijke locatieplatform van Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Klik op de afbeelding hierboven om de video te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Inleiding

In de vorige les heb je geleerd hoe je GPS-gegevens van je sensoren met serverloze code naar de cloud kunt sturen om ze op te slaan in een opslagcontainer. Nu ontdek je hoe je die punten op een Azure-kaart kunt visualiseren. Je leert hoe je een kaart op een webpagina maakt, maakt kennis met de GeoJSON-gegevensindeling en leert hoe je die gebruikt om alle vastgelegde GPS-punten op je kaart weer te geven.

In deze les behandelen we:

* [Wat is datavisualisatie](#what-is-data-visualization)
* [Kaartservices](#map-services)
* [Een Azure Maps-resource maken](#create-an-azure-maps-resource)
* [Een kaart weergeven op een webpagina](#show-a-map-on-a-web-page)
* [De GeoJSON-indeling](#the-geojson-format)
* [GPS-gegevens op een kaart weergeven met GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 In deze les gebruik je een beetje HTML en JavaScript. Als je meer wilt leren over webontwikkeling met HTML en JavaScript, bekijk dan [Webontwikkeling voor beginners](https://github.com/microsoft/Web-Dev-For-Beginners).

## Wat is datavisualisatie

Datavisualisatie draait, zoals de naam al zegt, om het visualiseren van gegevens op manieren die mensen helpen ze beter te begrijpen. Dat wordt meestal geassocieerd met diagrammen en grafieken, maar elke visuele weergave van gegevens die mensen helpt de gegevens beter te begrijpen én beslissingen te nemen, is datavisualisatie.

Neem een eenvoudig voorbeeld: in het landbouwproject heb je bodemvochtmetingen vastgelegd. Een tabel met bodemvochtgegevens die op 1 juni 2021 elk uur zijn vastgelegd, zou er bijvoorbeeld als volgt uit kunnen zien:

| Datum             | Meting |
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

Als mens kan het lastig zijn om die gegevens te begrijpen. Het is een muur van getallen zonder betekenis. Een eerste stap om deze gegevens te visualiseren, is ze weer te geven in een lijndiagram:

![Een lijndiagram van de bovenstaande gegevens](../../../../../translated_images/nl/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Je kunt dit verder verbeteren door een lijn toe te voegen die aangeeft wanneer het automatische irrigatiesysteem werd ingeschakeld bij een bodemvochtmeting van 450:

![Een lijndiagram van het bodemvocht met een lijn bij 450](../../../../../translated_images/nl/chart-soil-moisture-relay.fbb391236d34a64d.webp)

In deze grafiek zie je snel niet alleen wat de bodemvochtwaarden waren, maar ook bij welke waarden het irrigatiesysteem werd ingeschakeld.

Grafieken zijn niet het enige hulpmiddel om gegevens te visualiseren. IoT-apparaten die het weer volgen, kunnen webapps of mobiele apps hebben die de weersomstandigheden visualiseren met symbolen, zoals een wolk voor bewolkte dagen, een regenwolk voor regenachtige dagen, enzovoort. Er zijn enorm veel manieren om gegevens te visualiseren: sommige serieus, andere speels.

✅ Denk na over manieren waarop je gegevens hebt zien visualiseren. Welke methoden waren het duidelijkst en hielpen je het snelst beslissingen te nemen?

Met de beste visualisaties kunnen mensen snel beslissingen nemen. Een rij meters met allerlei metingen van industriële machines is bijvoorbeeld moeilijk te verwerken, maar met een knipperend rood lampje wanneer er iets misgaat, kan iemand snel een beslissing nemen. Soms is een knipperend lampje de beste visualisatie!

Bij GPS-gegevens is het vaak het duidelijkst om de gegevens op een kaart weer te geven. Een kaart met bijvoorbeeld bestelwagens kan medewerkers in een verwerkingsbedrijf helpen zien wanneer de wagens aankomen. Als de kaart niet alleen afbeeldingen van de wagens op hun huidige locaties toont, maar ook aangeeft wat er in een wagen zit, kunnen de medewerkers zich daarop voorbereiden. Zien ze bijvoorbeeld een gekoelde wagen in de buurt, dan weten ze dat ze ruimte in een koelkast moeten vrijmaken.

## Kaartservices

Werken met kaarten is interessant en er zijn veel mogelijkheden, zoals Bing Maps, Leaflet, Open Street Maps en Google Maps. In deze les leer je meer over [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) en hoe je hiermee je GPS-gegevens kunt weergeven.

![Het logo van Azure Maps](../../../../../translated_images/nl/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps is "een verzameling georuimtelijke services en SDK's die actuele kaartgegevens gebruiken om web- en mobiele toepassingen geografische context te bieden". Ontwikkelaars krijgen hulpmiddelen om prachtige, interactieve kaarten te maken waarmee ze bijvoorbeeld aanbevolen verkeersroutes kunnen weergeven, informatie over verkeersincidenten en binnenhuisnavigatie kunnen bieden, zoekmogelijkheden en hoogtegegevens kunnen aanbieden, weerdiensten kunnen integreren en nog veel meer.

✅ Experimenteer met enkele [codevoorbeelden voor kaarten](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Je kunt kaarten weergeven als een leeg canvas, met tegels, als satellietbeelden, als satellietbeelden met wegen eroverheen, als verschillende soorten grijswaardenkaarten, als kaarten met reliëfschaduwen om hoogteverschillen te tonen, als nachtafbeeldingen en als kaarten met hoog contrast. Je kunt je kaarten in realtime bijwerken door ze te integreren met [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Je kunt het gedrag en het uiterlijk van je kaarten bepalen door verschillende besturingselementen in te schakelen, zodat de kaart reageert op gebeurtenissen zoals knijpen, slepen en klikken. Om het uiterlijk van je kaart aan te passen, kun je lagen toevoegen met onder andere bubbels, lijnen, veelhoeken en heatmaps. Welke kaartstijl je implementeert, hangt af van je keuze van SDK.

Je hebt toegang tot de Azure Maps-API's via de [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), de [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)of, als je een mobiele app bouwt, de [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

In deze les gebruik je de Web SDK om een kaart te tekenen en het traject van de GPS-locatie van je sensor weer te geven.

## Een Azure Maps-resource maken

Je eerste stap is een Azure Maps-account maken.

### Taak - een Azure Maps-resource maken

1. Voer de volgende opdracht uit in je Terminal of opdrachtprompt om een Azure Maps-resource te maken in je `gps-sensor` resourcegroep:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Hiermee maak je een Azure Maps-resource met de naam `gps-sensor`. De gebruikte servicelaag is `S1`, een betaalde servicelaag met allerlei functies en een ruime hoeveelheid gratis aanroepen.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Je hebt een API-sleutel nodig voor de Maps-resource. Gebruik de volgende opdracht om deze sleutel op te halen:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Maak een kopie van de `PrimaryKey` waarde.

## Een kaart weergeven op een webpagina

Nu kun je de volgende stap zetten: je kaart weergeven op een webpagina. We gebruiken maar één `html` bestand voor je kleine webapp; houd er rekening mee dat je webapp in een productie- of teamomgeving waarschijnlijk uit meer onderdelen bestaat!

### Taak - een kaart weergeven op een webpagina

1. Maak ergens op je lokale computer een map en maak daarin een bestand met de naam index.html. Voeg HTML-markup toe om een kaart weer te geven:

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

    De kaart wordt geladen in de `myMap` `div`. Met enkele stijlen kan de kaart de volledige breedte en hoogte van de pagina beslaan.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Voeg onder de openingstag `<head>` een extern stijlblad toe om de weergave van de kaart te bepalen, en een extern script uit de Web SDK om het gedrag ervan te beheren:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Dit stijlblad bevat de instellingen voor het uiterlijk van de kaart en het scriptbestand bevat code om de kaart te laden. Deze code toevoegen is vergelijkbaar met het opnemen van headerbestanden in C++ of het importeren van Python-modules.

1. Voeg onder dat script een scriptblok toe om de kaart te starten.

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

    Vervang `<subscription_key>` door de API-sleutel van je Azure Maps-account.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/nl/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Een betere manier om lokaal met webapps te werken, is door [http-server](https://www.npmjs.com/package/http-server)te installeren. Je hebt [node.js](https://nodejs.org/) en [npm](https://www.npmjs.com/) nodig voordat je deze tool kunt gebruiken. Zodra die tools zijn geïnstalleerd, kun je naar de locatie van je `index.html` bestand gaan en `http-server`typen. De webapp wordt geopend op een lokale webserver [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## De GeoJSON-indeling

Nu je webapp klaar is en de kaart wordt weergegeven, moet je GPS-gegevens uit je opslagaccount ophalen en ze als een laag met markeringen op de kaart weergeven. Voordat we dat doen, bekijken we eerst de [GeoJSON](https://wikipedia.org/wiki/GeoJSON) -indeling die Azure Maps vereist.

[GeoJSON](https://geojson.org/) is een open JSON-standaard met een speciale indeling voor geografische gegevens. Je kunt ermee kennismaken door voorbeeldgegevens uit te proberen op [geojson.io](https://geojson.io), een handige tool om ook GeoJSON-bestanden mee te debuggen.

Voorbeeldgegevens in GeoJSON zien er als volgt uit:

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

Bijzonder interessant is hoe de gegevens zijn genest als een `Feature` binnen een `FeatureCollection`. Binnen dat object vind je `geometry` met de `coordinates` voor lengte- en breedtegraad.

✅ Let bij het samenstellen van je GeoJSON op de volgorde van `latitude` en `longitude` in het object, anders verschijnen je punten niet op de juiste plek! GeoJSON verwacht voor punten de gegevens in de volgorde `lon,lat` , niet `lat,lon`.

`Geometry` kan verschillende typen hebben, zoals een enkel punt of een veelhoek. In dit voorbeeld gaat het om een punt met twee opgegeven coördinaten: de lengtegraad en de breedtegraad.

✅ Azure Maps ondersteunt standaard GeoJSON en ook enkele [uitgebreide functies](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , waaronder de mogelijkheid om cirkels en andere geometrische vormen te tekenen.

## GPS-gegevens op een kaart weergeven met GeoJSON

Nu ben je klaar om gegevens te gebruiken uit de opslag die je in de vorige les hebt opgebouwd. Ter herinnering: de gegevens zijn opgeslagen als een aantal bestanden in blobopslag. Je moet de bestanden dus ophalen en parseren, zodat Azure Maps de gegevens kan gebruiken.

### Taak - opslag configureren voor toegang vanaf een webpagina

Als je een aanroep doet naar je opslag om de gegevens op te halen, zie je misschien tot je verbazing fouten verschijnen in de console van je browser. Dat komt doordat je machtigingen moet instellen voor [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) op deze opslag, zodat externe webapps de gegevens kunnen lezen.

> 🎓 CORS staat voor "Cross-Origin Resource Sharing" en moet in Azure om veiligheidsredenen meestal expliciet worden ingesteld. Zo voorkom je dat sites die je niet verwacht toegang krijgen tot je gegevens.

1. Voer de volgende opdracht uit om CORS in te schakelen:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Vervang `<storage_name>` door de naam van je opslagaccount. Vervang `<key1>` door de accountsleutel van je opslagaccount.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Taak - de GPS-gegevens laden vanuit de opslag

1. Vervang de volledige inhoud van de `init` functie door de volgende code:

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

    Vervang `<storage_name>` door de naam van je opslagaccount. Vervang `<subscription_key>` door de API-sleutel van je Azure Maps-account.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Voeg de `loadJSON` functie toe aan je scriptblok, onder de `init` functie:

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

    Deze functie wordt aangeroepen door de ophaalroutine om de JSON-gegevens te parseren en om te zetten naar lengte- en breedtegraadcoördinaten die als GeoJSON kunnen worden gelezen.
    Na het parseren worden de gegevens ingesteld als onderdeel van een GeoJSON `Feature`. De kaart wordt geïnitialiseerd en er verschijnen kleine bubbels langs het pad dat door je gegevens wordt aangegeven:

1. Laad de HTML-pagina in je browser. De kaart wordt geladen, waarna alle GPS-gegevens uit de opslag worden opgehaald en op de kaart worden weergegeven.

    ![Een kaart van Saint Edward State Park bij Seattle, met cirkels die een pad langs de rand van het park aangeven](../../../../../translated_images/nl/map-path.896832e72dc696ff.webp)

> 💁 Je vindt deze code in de [code](../../../../../3-transport/lessons/3-visualize-location-data/code) map.

---

## 🚀 Uitdaging

Het is handig om statische gegevens als markeringen op een kaart weer te geven. Kun je deze webapp uitbreiden met animatie, zodat het pad van de markeringen in de loop van de tijd wordt weergegeven aan de hand van de JSON-bestanden met tijdstempels? Hier zijn [enkele voorbeelden](https://azuremapscodesamples.azurewebsites.net/) van het gebruik van animatie in kaarten.

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Evaluatie en zelfstudie

Azure Maps is bijzonder handig voor het werken met IoT-apparaten.

* Onderzoek enkele toepassingen in de [Azure Maps-documentatie op Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Verdiep je kennis van kaarten maken en waypoints met de [zelfstudieleermodule Een routezoekapp maken met Azure Maps op Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Opdracht

[Je app implementeren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->