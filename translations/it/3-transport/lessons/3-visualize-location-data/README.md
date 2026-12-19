# Visualizzare i dati sulla posizione

![Una panoramica di questa lezione in forma di sketchnote](../../../../../translated_images/it/lesson-13.a259db1485021be7.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarla ingrandita.

Questo video offre una panoramica di Azure Maps con IoT, un servizio che verrà trattato in questa lezione.

[![Azure Maps - La piattaforma di localizzazione aziendale di Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Fai clic sull'immagine qui sopra per guardare il video

## Quiz pre-lezione

[Quiz pre-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introduzione

Nella lezione precedente hai imparato a inviare i dati GPS dai sensori al cloud e a salvarli in un contenitore di archiviazione usando codice serverless. Ora scoprirai come visualizzare questi punti su una mappa di Azure. Imparerai a creare una mappa in una pagina web, scoprirai il formato dei dati GeoJSON e come usarlo per tracciare sulla mappa tutti i punti GPS acquisiti.

In questa lezione tratteremo:

* [Che cos'è la visualizzazione dei dati](#what-is-data-visualization)
* [Servizi di mappe](#map-services)
* [Creare una risorsa Azure Maps](#create-an-azure-maps-resource)
* [Visualizzare una mappa in una pagina web](#show-a-map-on-a-web-page)
* [Il formato GeoJSON](#the-geojson-format)
* [Tracciare i dati GPS su una mappa usando GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Questa lezione prevede una piccola quantità di HTML e JavaScript. Se vuoi saperne di più sullo sviluppo web con HTML e JavaScript, dai un'occhiata a [Sviluppo web per principianti](https://github.com/microsoft/Web-Dev-For-Beginners).

## Che cos'è la visualizzazione dei dati

Come suggerisce il nome, la visualizzazione dei dati consiste nel rappresentarli in modo da renderli più facili da comprendere per le persone. Solitamente è associata a grafici e diagrammi, ma consiste in qualsiasi rappresentazione visiva dei dati che aiuti le persone non solo a comprenderli meglio, ma anche a prendere decisioni.

Prendiamo un semplice esempio: nel progetto dedicato alla fattoria hai acquisito le misurazioni dell'umidità del suolo. Una tabella con i dati sull'umidità del suolo raccolti ogni ora il 1° giugno 2021 potrebbe essere simile alla seguente:

| Data             | Misurazione |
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

Per una persona può essere difficile comprendere questi dati. È solo una serie di numeri senza alcun significato. Come primo passo per visualizzarli, è possibile riportarli su un grafico a linee:

![Un grafico a linee dei dati precedenti](../../../../../translated_images/it/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

È possibile arricchirlo ulteriormente aggiungendo una linea che indichi quando è stato attivato il sistema di irrigazione automatico, al raggiungimento di una lettura dell'umidità del suolo pari a 450:

![Un grafico a linee dell'umidità del suolo con una linea a 450](../../../../../translated_images/it/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Questo grafico mostra rapidamente non solo i livelli di umidità del suolo, ma anche i punti in cui è stato attivato il sistema di irrigazione.

I grafici non sono l'unico strumento per visualizzare i dati. I dispositivi IoT che monitorano il meteo possono avere applicazioni web o per dispositivi mobili che visualizzano le condizioni atmosferiche con simboli, ad esempio una nuvola per le giornate nuvolose, una nuvola con pioggia per le giornate piovose e così via. Esistono moltissimi modi per visualizzare i dati: alcuni seri, altri divertenti.

✅ Pensa ai modi in cui hai visto visualizzare i dati. Quali metodi sono stati più chiari e ti hanno permesso di prendere decisioni più rapidamente?

Le visualizzazioni migliori permettono alle persone di prendere decisioni rapidamente. Ad esempio, è difficile interpretare una parete di indicatori che mostra ogni tipo di misurazione proveniente da macchinari industriali, mentre una luce rossa lampeggiante quando qualcosa non va consente a una persona di decidere come intervenire. A volte la visualizzazione migliore è una luce lampeggiante!

Quando si lavora con i dati GPS, la visualizzazione più chiara può consistere nel riportarli su una mappa. Ad esempio, una mappa che mostra i camion delle consegne può aiutare il personale di uno stabilimento a capire quando arriveranno. Se la mappa non mostra solo le immagini dei camion nella loro posizione attuale, ma dà anche un'idea del loro contenuto, il personale dello stabilimento può organizzarsi di conseguenza: se vede un camion refrigerato nelle vicinanze, sa che deve preparare spazio in un frigorifero.

## Servizi di mappe

Lavorare con le mappe è un'attività interessante e ci sono molte opzioni tra cui scegliere, come Bing Maps, Leaflet, Open Street Maps e Google Maps. In questa lezione scoprirai [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) e come usarlo per visualizzare i tuoi dati GPS.

![Il logo di Azure Maps](../../../../../translated_images/it/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps è «una raccolta di servizi geospaziali e SDK che utilizzano dati cartografici aggiornati per fornire un contesto geografico alle applicazioni web e per dispositivi mobili». Gli sviluppatori hanno a disposizione strumenti per creare mappe interattive e accattivanti, in grado di fornire percorsi consigliati in base al traffico, informazioni sugli incidenti stradali, navigazione interna, funzionalità di ricerca, informazioni sull'altitudine, servizi meteo e molto altro.

✅ Prova alcuni [esempi di codice per le mappe](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

È possibile visualizzare le mappe come una tela vuota, con riquadri, immagini satellitari, immagini satellitari con strade sovrapposte, mappe in scala di grigi di vari tipi, mappe con rilievo ombreggiato per mostrare l'altitudine, mappe con visualizzazione notturna e mappe ad alto contrasto. Puoi ricevere aggiornamenti in tempo reale sulle mappe integrandole con [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Puoi controllare il comportamento e l'aspetto delle mappe abilitando vari controlli, che consentono alla mappa di reagire a eventi come il pizzicamento, il trascinamento e il clic. Per controllare l'aspetto della mappa, puoi aggiungere livelli con cerchi, linee, poligoni, mappe di calore e altro ancora. Lo stile di mappa da implementare dipende dall'SDK scelto.

Puoi accedere alle API di Azure Maps sfruttando la sua [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), il suo [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), oppure, se stai creando un'app per dispositivi mobili, il suo [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

In questa lezione userai il Web SDK per disegnare una mappa e visualizzare il percorso della posizione GPS del tuo sensore.

## Creare una risorsa Azure Maps

Il primo passo consiste nel creare un account Azure Maps.

### Attività - creare una risorsa Azure Maps

1. Esegui il comando seguente dal Terminale o dal Prompt dei comandi per creare una risorsa Azure Maps nel tuo `gps-sensor` gruppo di risorse:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Verrà creata una risorsa Azure Maps chiamata `gps-sensor`. Il piano tariffario utilizzato è `S1`, un piano a pagamento che include una vasta gamma di funzionalità, ma offre anche un generoso numero di chiamate gratuite.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Ti servirà una chiave API per la risorsa Maps. Usa il comando seguente per ottenere questa chiave:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Copia il `PrimaryKey` valore.

## Visualizzare una mappa in una pagina web

Ora puoi passare al passo successivo, ovvero visualizzare la mappa in una pagina web. Useremo un solo `html` file per la tua piccola applicazione web; tieni presente che in un ambiente di produzione o di team, l'applicazione web avrà probabilmente più componenti!

### Attività - visualizzare una mappa in una pagina web

1. Crea un file chiamato index.html in una cartella sul tuo computer locale. Aggiungi il markup HTML per contenere una mappa:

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

    La mappa verrà caricata nel `myMap` `div`. Alcuni stili le consentono di occupare tutta la larghezza e l'altezza della pagina.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Sotto il tag di apertura `<head>` aggiungi un foglio di stile esterno per controllare la visualizzazione della mappa e uno script esterno del Web SDK per gestirne il comportamento:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Questo foglio di stile contiene le impostazioni che definiscono l'aspetto della mappa, mentre il file di script contiene il codice per caricarla. Aggiungere questo codice è simile a includere file header C++ o a importare moduli Python.

1. Sotto questo script, aggiungi un blocco di script per avviare la mappa.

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

    Sostituisci `<subscription_key>` con la chiave API del tuo account Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/it/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Un modo migliore per lavorare localmente con le app web consiste nell'installare [http-server](https://www.npmjs.com/package/http-server). Ti serviranno [node.js](https://nodejs.org/) e [npm](https://www.npmjs.com/) installati prima di usare questo strumento. Una volta installati, puoi raggiungere la posizione del tuo `index.html` file e digitare `http-server`. L'app web si aprirà su un server web locale [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Il formato GeoJSON

Ora che hai configurato l'app web e la mappa è visualizzata, devi estrarre i dati GPS dal tuo account di archiviazione e visualizzarli in un livello di indicatori sovrapposto alla mappa. Prima di farlo, diamo un'occhiata al formato [GeoJSON](https://wikipedia.org/wiki/GeoJSON) richiesto da Azure Maps.

[GeoJSON](https://geojson.org/) è una specifica JSON a standard aperto, con una formattazione speciale pensata per gestire dati geografici. Puoi imparare a conoscerla provando dati di esempio su [geojson.io](https://geojson.io), uno strumento utile anche per eseguire il debug dei file GeoJSON.

I dati GeoJSON di esempio hanno un aspetto simile al seguente:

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

È particolarmente interessante il modo in cui i dati sono annidati come `Feature` all'interno di un `FeatureCollection`. All'interno di tale oggetto si trovano `geometry` con `coordinates` che indica latitudine e longitudine.

✅ Quando crei il tuo GeoJSON, presta attenzione all'ordine di `latitude` e `longitude` nell'oggetto, altrimenti i punti non appariranno nella posizione corretta! GeoJSON si aspetta che i dati siano nell'ordine `lon,lat` per i punti, non `lat,lon`.

`Geometry` può avere diversi tipi, ad esempio un singolo punto o un poligono. In questo esempio si tratta di un punto con due coordinate specificate: longitudine e latitudine.

✅ Azure Maps supporta il GeoJSON standard e alcune [funzionalità avanzate](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) tra cui la possibilità di disegnare cerchi e altre geometrie.

## Tracciare i dati GPS su una mappa usando GeoJSON

Ora sei pronto a usare i dati dell'archiviazione che hai configurato nella lezione precedente. Come promemoria, sono memorizzati in una serie di file nell'archiviazione BLOB, quindi dovrai recuperarli e analizzarli affinché Azure Maps possa utilizzare i dati.

### Attività - configurare l'accesso all'archiviazione da una pagina web

Se effettui una chiamata all'archiviazione per recuperare i dati, potresti notare degli errori nella console del browser. Questo perché devi impostare le autorizzazioni per [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) in questo account di archiviazione per consentire alle app Web esterne di leggere i dati.

> 🎓 CORS è l'acronimo di "Cross-Origin Resource Sharing" e in genere deve essere configurato esplicitamente in Azure per motivi di sicurezza. Impedisce ai siti a cui non vuoi concedere l'accesso di accedere ai tuoi dati.

1. Esegui il comando seguente per abilitare CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Sostituisci `<storage_name>` con il nome dell'account di archiviazione. Sostituisci `<key1>` con la chiave dell'account di archiviazione.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Attività - caricare i dati GPS dall'archiviazione

1. Sostituisci l'intero contenuto della `init` funzione con il codice seguente:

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

    Sostituisci `<storage_name>` con il nome dell'account di archiviazione. Sostituisci `<subscription_key>` con la chiave API del tuo account Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Aggiungi la funzione `loadJSON` al blocco script, sotto la funzione `init` :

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

    Questa funzione viene chiamata dalla routine fetch per analizzare i dati JSON e convertirli in coordinate di longitudine e latitudine, leggibili come geoJSON.
    Una volta analizzati, i dati vengono impostati come parte di un geoJSON `Feature`. La mappa verrà inizializzata e appariranno delle piccole bolle lungo il percorso tracciato dai dati:

1. Carica la pagina HTML nel browser. Verrà caricata la mappa, poi verranno caricati tutti i dati GPS dall'archiviazione e tracciati sulla mappa.

    ![Una mappa del Saint Edward State Park, vicino a Seattle, con cerchi che mostrano un percorso lungo il perimetro del parco](../../../../../translated_images/it/map-path.896832e72dc696ff.webp)

> 💁 Puoi trovare questo codice nella [code](../../../../../3-transport/lessons/3-visualize-location-data/code) cartella.

---

## 🚀 Sfida

È bello poter visualizzare dati statici su una mappa come indicatori. Puoi migliorare questa app Web aggiungendo animazioni e mostrando il percorso degli indicatori nel tempo, usando i file JSON con timestamp? Ecco [alcuni esempi](https://azuremapscodesamples.azurewebsites.net/) di utilizzo delle animazioni nelle mappe.

## Quiz post-lezione

[Quiz post-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Ripasso e studio autonomo

Azure Maps è particolarmente utile per lavorare con dispositivi IoT.

* Scopri alcuni degli utilizzi nella [documentazione di Azure Maps su Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Approfondisci le tue conoscenze sulla creazione di mappe e sui waypoint con il [modulo di apprendimento autonomo di Microsoft Learn "Crea la tua prima app per trovare percorsi con Azure Maps"](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Compito

[Distribuisci la tua app](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->