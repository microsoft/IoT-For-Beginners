# Visualisera platsdata

![En översikt över lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-13.a259db1485021be7.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

Den här videon ger en översikt över Azure Maps med IoT, en tjänst som behandlas i den här lektionen.

[![Azure Maps – Microsoft Azures platsplattform för företag](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Klicka på bilden ovan för att se videon

## Förberedande quiz

[Förberedande quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introduktion

I den förra lektionen lärde du dig hur du hämtar GPS-data från dina sensorer och sparar den i molnet i en lagringscontainer med hjälp av serverlös kod. Nu ska du upptäcka hur du visualiserar dessa punkter på en Azure-karta. Du får lära dig att skapa en karta på en webbsida, om GeoJSON-dataformatet och hur du använder det för att rita ut alla insamlade GPS-punkter på kartan.

I den här lektionen går vi igenom:

* [Vad datavisualisering är](#what-is-data-visualization)
* [Karttjänster](#map-services)
* [Skapa en Azure Maps-resurs](#create-an-azure-maps-resource)
* [Visa en karta på en webbsida](#show-a-map-on-a-web-page)
* [GeoJSON-formatet](#the-geojson-format)
* [Rita ut GPS-data på en karta med GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 I den här lektionen används en liten mängd HTML och JavaScript. Om du vill lära dig mer om webbutveckling med HTML och JavaScript kan du läsa [Webbutveckling för nybörjare](https://github.com/microsoft/Web-Dev-For-Beginners).

## Vad datavisualisering är

Datavisualisering handlar, som namnet antyder, om att visualisera data på sätt som gör den lättare för människor att förstå. Det förknippas vanligtvis med diagram och grafer, men kan vara vilket visuellt sätt som helst att representera data på för att hjälpa människor att inte bara förstå data bättre, utan också fatta beslut.

Ett enkelt exempel: i gårdsprojektet samlade du in värden för markfuktighet. En tabell med markfuktighetsdata som samlats in varje timme den 1 juni 2021 skulle kunna se ut så här:

| Datum             | Mätvärde |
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

Som människa kan det vara svårt att förstå dessa data. Det är en vägg av siffror utan någon betydelse. Som ett första steg för att visualisera dessa data kan de ritas upp i ett linjediagram:

![Ett linjediagram över ovanstående data](../../../../../translated_images/sv/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Detta kan förbättras ytterligare genom att lägga till en linje som visar när det automatiska bevattningssystemet slogs på, vid en markfuktighetsmätning på 450:

![Ett linjediagram över markfuktigheten med en linje vid 450](../../../../../translated_images/sv/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Det här diagrammet visar snabbt både markfuktighetsnivåerna och de tillfällen då bevattningssystemet slogs på.

Diagram är inte det enda verktyget för att visualisera data. IoT-enheter som spårar vädret kan ha webbappar eller mobilappar som visualiserar väderförhållanden med hjälp av symboler, till exempel en molnsymbol för molniga dagar, ett regnmoln för regniga dagar och så vidare. Det finns väldigt många sätt att visualisera data på, vissa seriösa och andra roliga.

✅ Fundera på vilka sätt du har sett data visualiseras. Vilka metoder har varit tydligast och gjort det möjligt för dig att fatta beslut snabbast?

De bästa visualiseringarna gör det möjligt för människor att fatta beslut snabbt. Det är till exempel svårt att ta till sig en vägg med mätare som visar alla möjliga värden från industrimaskiner, men en blinkande röd lampa när något går fel gör det möjligt för en människa att fatta ett beslut. Ibland är den bästa visualiseringen en blinkande lampa!

När man arbetar med GPS-data kan den tydligaste visualiseringen vara att rita ut data på en karta. En karta som till exempel visar lastbilar för leveranser kan hjälpa personalen på en omlastningsterminal att se när lastbilarna kommer fram. Om kartan visar mer än bara bilder av lastbilarna på deras nuvarande platser, och även ger en uppfattning om vad lastbilarna innehåller, kan personalen planera därefter – om de ser att en kylbil är i närheten vet de att de behöver förbereda plats i ett kylrum.

## Karttjänster

Att arbeta med kartor är en intressant uppgift, och det finns många att välja bland, till exempel Bing Maps, Leaflet, Open Street Maps och Google Maps. I den här lektionen får du lära dig mer om [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) och hur tjänsten kan visa dina GPS-data.

![Azure Maps-logotypen](../../../../../translated_images/sv/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps är ”en samling geospatiala tjänster och SDK:er som använder aktuella kartdata för att ge geografisk kontext till webb- och mobilappar”. Utvecklare får verktyg för att skapa snygga, interaktiva kartor som kan visa rekommenderade trafikleder, ge information om trafikincidenter, erbjuda inomhusnavigering och sökfunktioner samt visa höjddata, vädertjänster med mera.

✅ Prova några av [kodexemplen för kartor](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Du kan visa kartorna som en tom yta, med kartplattor, som satellitbilder, som satellitbilder med vägar ovanpå, som olika typer av gråskalekartor, som kartor med skuggad relief för att visa höjdskillnader, som nattkartor och som kartor med hög kontrast. Du kan få uppdateringar i realtid på kartorna genom att integrera dem med [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Du kan styra kartornas beteende och utseende genom att aktivera olika kontroller som gör att kartan reagerar på händelser som nypningar, dragningar och klick. Du kan styra kartans utseende genom att lägga till lager med bubblor, linjer, polygoner, värmekartor med mera. Vilken kartstil du använder beror på vilket SDK du väljer.

Du kan använda Azure Maps API:er genom att utnyttja dess [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), dess [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), eller, om du bygger en mobilapp, dess [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

I den här lektionen använder du webb-SDK:t för att rita en karta och visa sökvägen för sensorns GPS-positioner.

## Skapa en Azure Maps-resurs

Det första steget är att skapa ett Azure Maps-konto.

### Uppgift – skapa en Azure Maps-resurs

1. Kör följande kommando i terminalen eller kommandotolken för att skapa en Azure Maps-resurs i din `gps-sensor` resursgrupp:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Det här skapar en Azure Maps-resurs med namnet `gps-sensor`. Nivån som används är `S1`, vilket är en betald nivå som innehåller en rad funktioner, men som även ger ett generöst antal kostnadsfria anrop.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Du behöver en API-nyckel för kartresursen. Använd följande kommando för att hämta nyckeln:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Kopiera `PrimaryKey` värdet.

## Visa en karta på en webbsida

Nu kan du ta nästa steg och visa kartan på en webbsida. Vi använder bara en `html` fil för din lilla webbapp. Tänk på att din webbapp i en produktions- eller teammiljö sannolikt består av fler delar!

### Uppgift – visa en karta på en webbsida

1. Skapa en fil med namnet index.html i en mapp någonstans på din lokala dator. Lägg till HTML-kod som innehåller en karta:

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

    Kartan läses in i elementet `myMap` `div`. Några formatregler gör att den fyller hela sidans bredd och höjd.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Under den inledande `<head>` -taggen lägger du till en extern formatmall för att styra hur kartan visas och ett externt skript från Web SDK för att hantera dess beteende:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Den här formatmallen innehåller inställningarna för kartans utseende, och skriptfilen innehåller kod för att läsa in kartan. Att lägga till den här koden liknar att inkludera headerfiler i C++ eller importera Python-moduler.

1. Lägg till ett skriptblock under skriptet för att starta kartan.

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

    Ersätt `<subscription_key>` med API-nyckeln för ditt Azure Maps-konto.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/sv/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Ett bättre sätt att arbeta med webbappar lokalt är att installera [http-server](https://www.npmjs.com/package/http-server). Du behöver [node.js](https://nodejs.org/) och [npm](https://www.npmjs.com/) installerade innan du använder det här verktyget. När verktygen är installerade kan du gå till platsen för din `index.html` fil och skriva `http-server`. Webbappen öppnas på en lokal webbserver [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON-formatet

Nu när du har webbappen på plats och kartan visas behöver du hämta GPS-data från ditt lagringskonto och visa den i ett lager med markörer ovanpå kartan. Innan vi gör det ska vi titta på [GeoJSON](https://wikipedia.org/wiki/GeoJSON) -formatet som krävs av Azure Maps.

[GeoJSON](https://geojson.org/) är en öppen JSON-standard med särskild formatering som är utformad för att hantera geografiska data. Du kan lära dig mer om den genom att testa exempeldata med [geojson.io](https://geojson.io), som också är ett användbart verktyg för att felsöka GeoJSON-filer.

Exempel på GeoJSON-data ser ut så här:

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

Särskilt intressant är hur data är nästlade som ett `Feature` i ett `FeatureCollection`. I det objektet hittar du `geometry` med `coordinates` som anger latitud och longitud.

✅ När du skapar din GeoJSON ska du vara uppmärksam på ordningen på `latitude` och `longitude` i objektet, annars visas punkterna inte på rätt plats! GeoJSON förväntar sig att data för punkter anges i ordningen `lon,lat` , inte `lat,lon`.

`Geometry` kan ha olika typer, till exempel en enskild punkt eller en polygon. I det här exemplet är det en punkt med två angivna koordinater: longitud och latitud.

✅ Azure Maps stöder GeoJSON-standarden samt några [utökade funktioner](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) som bland annat gör det möjligt att rita cirklar och andra geometriska former.

## Rita ut GPS-data på en karta med GeoJSON

Nu är du redo att använda data från lagringen som du skapade i den förra lektionen. Som en påminnelse lagras data i ett antal filer i bloblagringen, så du behöver hämta filerna och tolka dem så att Azure Maps kan använda data.

### Uppgift – konfigurera lagringen så att den kan nås från en webbsida

Om du anropar lagringen för att hämta data kan du bli förvånad över att se fel i webbläsarens konsol. Det beror på att du måste ange behörigheter för [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) för den här lagringen så att externa webbappar kan läsa dess data.

> 🎓 CORS står för ”Cross-Origin Resource Sharing” och måste vanligtvis anges uttryckligen i Azure av säkerhetsskäl. Det hindrar webbplatser som du inte förväntar dig från att komma åt dina data.

1. Kör följande kommando för att aktivera CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Ersätt `<storage_name>` med namnet på ditt lagringskonto. Ersätt `<key1>` med kontonyckeln för ditt lagringskonto.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Uppgift – läs in GPS-data från lagringen

1. Ersätt hela innehållet i `init` funktionen med följande kod:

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

    Ersätt `<storage_name>` med namnet på ditt lagringskonto. Ersätt `<subscription_key>` med API-nyckeln för ditt Azure Maps-konto.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Lägg till `loadJSON` funktionen i skriptblocket, nedanför `init` funktionen:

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

    Den här funktionen anropas av hämtningsrutinen för att gå igenom JSON-data och omvandla den till geoJSON-koordinater för longitud och latitud.
    När data har tolkats anges den som en del av en geoJSON `Feature`. Kartan initieras och små bubblor visas längs den bana som dina data beskriver:

1. Öppna HTML-sidan i webbläsaren. Kartan läses in, därefter läses all GPS-data från lagringen in och visas på kartan.

    ![En karta över Saint Edward State Park nära Seattle, med cirklar som visar en bana längs parkens ytterkant](../../../../../translated_images/sv/map-path.896832e72dc696ff.webp)

> 💁 Du hittar den här koden i mappen [kod](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Utmaning

Det är praktiskt att kunna visa statiska data på en karta som markörer. Kan du förbättra den här webbappen genom att lägga till animering och visa markörernas bana över tid med hjälp av JSON-filerna med tidsstämplar? Här är [några exempel](https://azuremapscodesamples.azurewebsites.net/) på hur du kan använda animering i kartor.

## Frågesport efter lektionen

[Frågesport efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Repetition och självstudier

Azure Maps är särskilt användbart för arbete med IoT-enheter.

* Ta reda på några av användningsområdena i [Azure Maps-dokumentationen på Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Fördjupa dina kunskaper om kartskapande och vägmarkeringar med [den självstudiebaserade utbildningsmodulen Skapa din första ruttplaneringsapp med Azure Maps på Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Uppgift

[Distribuera din app](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->