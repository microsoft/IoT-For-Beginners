# Geofence

![Panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-14.63980c5150ae3c15.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per ingrandirla.

Questo video offre una panoramica dei recinti virtuali e del loro utilizzo in Azure Maps; questi sono gli argomenti che affronteremo in questa lezione:

[![Geofencing con Azure Maps, dalla trasmissione Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Fai clic sull'immagine qui sopra per guardare un video

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introduzione

Nelle ultime 3 lezioni hai usato l'IoT per localizzare i camion che trasportano i prodotti dalla tua azienda agricola a un centro di lavorazione. Hai acquisito i dati GPS, li hai inviati al cloud per archiviarli e li hai visualizzati su una mappa. Il passo successivo per aumentare l'efficienza della tua catena di approvvigionamento consiste nel ricevere un avviso quando un camion sta per arrivare al centro di lavorazione, così il personale addetto allo scarico può preparare carrelli elevatori e altre attrezzature prima che il veicolo arrivi. In questo modo potrà scaricare rapidamente e non dovrai pagare un camionista perché resti in attesa.

In questa lezione imparerai cosa sono i recinti virtuali, ovvero regioni geografiche definite, come un'area raggiungibile in 2 minuti di guida dal centro di lavorazione, e come verificare se le coordinate GPS si trovano all'interno o all'esterno di un recinto virtuale, per capire se il tuo sensore GPS è arrivato in un'area o ne è uscito.

In questa lezione tratteremo:

* [Cosa sono i recinti virtuali](#what-are-geofences)
* [Definire un recinto virtuale](#defining-a-geofence)
* [Verificare punti rispetto a un recinto virtuale](#testing-points-against-a-geofence)
* [Usare i recinti virtuali dal codice serverless](#use-geofences-from-serverless-code)

> 🗑 Questa è l'ultima lezione del progetto; dopo averla completata e aver svolto l'esercitazione, ricordati di eliminare i servizi cloud. Ti serviranno per completare l'esercitazione, quindi assicurati di farlo prima.
>
> Consulta la [guida alla pulizia del progetto](../../../clean-up.md) per le istruzioni, se necessario.

## Cosa sono i recinti virtuali

Un recinto virtuale è un perimetro virtuale che delimita una regione geografica reale. I recinti virtuali possono essere cerchi definiti da un punto e da un raggio (per esempio, un cerchio di 100 m di diametro attorno a un edificio), oppure poligoni che coprono un'area, come una zona scolastica, i confini di una città o il campus di un'università o di un ufficio.

![Alcuni esempi di recinti virtuali: un recinto circolare attorno al Microsoft Company Store e un recinto poligonale attorno al campus occidentale di Microsoft](../../../../../translated_images/it/geofence-examples.172fbc534665769f.webp)

> 💁 Potresti aver già usato i recinti virtuali senza saperlo. Se hai impostato un promemoria basato sulla posizione nell'app Promemoria di iOS o in Google Keep, hai usato un recinto virtuale. Queste app impostano un recinto virtuale in base alla posizione indicata e ti avvisano quando il telefono vi entra.

Ci sono molti motivi per cui potresti voler sapere se un veicolo si trova all'interno o all'esterno di un recinto virtuale:

* Preparazione allo scarico: ricevere una notifica dell'arrivo di un veicolo sul posto permette al personale di prepararsi a scaricarlo, riducendo i tempi di attesa del veicolo. In questo modo un camionista può effettuare più consegne in un giorno, aspettando meno.
* Adempimenti fiscali: alcuni paesi, come la Nuova Zelanda, applicano tasse stradali ai veicoli diesel in base al peso del veicolo, ma solo quando circolano su strade pubbliche. I recinti virtuali permettono di tenere traccia dei chilometri percorsi su strade pubbliche, anziché su strade private in luoghi come aziende agricole o aree di disboscamento.
* Monitoraggio dei furti: se un veicolo dovrebbe rimanere in una determinata area, ad esempio in un'azienda agricola, ma esce dal recinto virtuale, potrebbe essere stato rubato.
* Rispetto delle restrizioni di accesso: alcune zone di un cantiere, di un'azienda agricola o di una fabbrica potrebbero essere vietate a determinati veicoli; per esempio, si potrebbe impedire ai veicoli che trasportano fertilizzanti artificiali e pesticidi di avvicinarsi ai campi in cui si coltivano prodotti biologici. Se un veicolo entra in un recinto virtuale, significa che non sta rispettando le restrizioni e il conducente può essere avvisato.

✅ Ti vengono in mente altri usi dei recinti virtuali?

Azure Maps, il servizio che hai usato nella lezione precedente per visualizzare i dati GPS, permette di definire recinti virtuali e poi verificare se un punto si trova al loro interno o all'esterno.

## Definire un recinto virtuale

I recinti virtuali sono definiti usando GeoJSON, proprio come i punti aggiunti alla mappa nella lezione precedente. In questo caso, invece di essere un `FeatureCollection` di `Point` valori, è un `FeatureCollection` che contiene un `Polygon`.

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

Ogni punto del poligono è definito come una coppia longitudine-latitudine in un array, e questi punti sono contenuti in un array impostato come `coordinates`. In un `Point` nella lezione precedente, il `coordinates` era un array contenente 2 valori, latitudine e longitudine, per un `Polygon` è un array di array contenenti 2 valori, longitudine e latitudine.

> 💁 Ricorda che GeoJSON usa `longitude, latitude` per i punti, non `latitude, longitude`

L'array delle coordinate del poligono contiene sempre un elemento in più rispetto al numero di punti del poligono; l'ultimo elemento è uguale al primo e chiude il poligono. Per esempio, un rettangolo avrebbe 5 punti.

![Un rettangolo con coordinate](../../../../../translated_images/it/polygon-points.302193da381cb415.webp)

Nell'immagine qui sopra c'è un rettangolo. Le coordinate del poligono partono dall'angolo in alto a sinistra, a 47,-122, poi proseguono verso destra fino a 47,-121, scendono fino a 46,-121, vanno a destra fino a 46,-122 e risalgono al punto iniziale, 47,-122. Il poligono ha quindi 5 punti: in alto a sinistra, in alto a destra, in basso a destra, in basso a sinistra e infine di nuovo in alto a sinistra per chiuderlo.

✅ Prova a creare un poligono GeoJSON attorno a casa tua o alla tua scuola. Usa uno strumento come [GeoJSON.io](https://geojson.io/).

### Esercizio: definire un recinto virtuale

Per usare un recinto virtuale in Azure Maps, devi prima caricarlo nel tuo account Azure Maps. Una volta caricato, riceverai un ID univoco che potrai usare per verificare un punto rispetto al recinto virtuale. Per caricare recinti virtuali in Azure Maps, devi usare l'API web di Maps. Puoi chiamare l'API web di Azure Maps con uno strumento chiamato [curl](https://curl.se).

> 🎓 Curl è uno strumento da riga di comando per inviare richieste agli endpoint web

1. Se usi Linux, macOS o una versione recente di Windows 10, probabilmente curl è già installato. Esegui il comando seguente dal terminale o dalla riga di comando per verificarlo:

    ```sh
    curl --version
    ```

    Se non visualizzi le informazioni sulla versione di curl, dovrai installarlo dalla [pagina di download di curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Crea un file GeoJSON contenente un poligono. Lo verificherai usando il sensore GPS, quindi crea un poligono attorno alla tua posizione attuale. Puoi crearne uno manualmente modificando l'esempio GeoJSON riportato sopra oppure usare uno strumento come [GeoJSON.io](https://geojson.io/).

    Il GeoJSON dovrà contenere un `FeatureCollection`, che contenga un `Feature` con un `geometry` di tipo `Polygon`.

    È **OBBLIGATORIO** aggiungere anche un `properties` allo stesso livello dell' `geometry` elemento, che deve contenere un `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Se usi [GeoJSON.io](https://geojson.io/), dovrai aggiungere manualmente questo elemento all'elemento `properties` elemento vuoto, dopo aver scaricato il file JSON oppure nell'editor JSON dell'app.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Salva questo file con il nome `geofence.json`, quindi spostati nel terminale o nella console alla posizione in cui è stato salvato.

1. Esegui il comando curl seguente per creare il recinto virtuale:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Sostituisci `<subscription_key>` nell'URL con la chiave API del tuo account Azure Maps.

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

    > 🎓 Quando chiami un endpoint web, puoi passare dei parametri alla chiamata aggiungendo un `?` seguito da coppie chiave-valore, nel formato `key=value`, separando le coppie chiave-valore con `&`.

1. Azure Maps non elabora la richiesta immediatamente, quindi dovrai verificare che il caricamento sia terminato usando l'URL indicato nell'intestazione `location` . Invia una richiesta GET a questo indirizzo per verificarne lo stato. Dovrai aggiungere la chiave di sottoscrizione alla fine dell' `location` aggiungendo `&subscription-key=<subscription_key>` alla fine e sostituendo `<subscription_key>` con la chiave API del tuo account Azure Maps. Esegui il comando seguente:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Sostituisci `<location>` con il valore dell'intestazione `location` e `<subscription_key>` con la chiave API del tuo account Azure Maps.

1. Controlla il valore di `status` nella risposta. Se non è `Succeeded`, attendi un minuto e riprova.

1. Quando lo stato risulta `Succeeded`, controlla il `resourceLocation` nella risposta. Contiene i dettagli dell'ID univoco (noto come UDID) dell'oggetto GeoJSON. L'UDID è il valore successivo a `metadata/`e non include `api-version`. Per esempio, se il valore di `resourceLocation` era:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    l'UDID sarebbe `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Verificare punti rispetto a un recinto virtuale

Una volta caricato il poligono in Azure Maps, puoi verificare se un punto si trova all'interno o all'esterno del recinto virtuale. Per farlo, invia una richiesta all'API web passando l'UDID del recinto virtuale e la latitudine e la longitudine del punto da verificare.

Quando invii questa richiesta, puoi anche passare un valore chiamato `searchBuffer`. Questo indica all'API Maps con quale precisione restituire i risultati. GPS non è perfettamente preciso e talvolta le posizioni possono essere imprecise di diversi metri, se non di più. Il valore predefinito del buffer di ricerca è 50 m, ma puoi impostare valori da 0 m a 500 m.

Quando la chiamata API restituisce i risultati, una delle informazioni incluse è una `distance` distanza misurata dal punto più vicino sul bordo del recinto virtuale, positiva se il punto è all'esterno e negativa se è all'interno. Se questa distanza è inferiore al buffer di ricerca, viene restituita la distanza effettiva in metri; altrimenti il valore è 999 o -999. 999 indica che il punto è all'esterno del recinto virtuale a una distanza superiore al buffer di ricerca; -999 indica che si trova al suo interno a una distanza superiore al buffer di ricerca.

![Un recinto virtuale con un buffer di ricerca di 50 m attorno](../../../../../translated_images/it/search-buffer-and-distance.e6a79af3898183c7.webp)

Nell'immagine qui sopra, il recinto virtuale ha un buffer di ricerca di 50 m.

* Un punto al centro del recinto virtuale, ben all'interno del buffer di ricerca, ha una distanza pari a **-999**
* Un punto ben oltre il buffer di ricerca ha una distanza pari a **999**
* Un punto all'interno del recinto virtuale e del buffer di ricerca, a 6 m dal recinto, ha una distanza pari a **6 m**
* Un punto all'esterno del recinto virtuale ma all'interno del buffer di ricerca, a 39 m dal recinto, ha una distanza pari a **39 m**

È importante conoscere la distanza dal bordo del recinto virtuale e combinarla con altre informazioni, come altre rilevazioni GPS, la velocità e i dati stradali, quando si prendono decisioni basate sulla posizione di un veicolo.

Per esempio, immagina che le rilevazioni GPS mostrino un veicolo che percorre una strada che passa accanto a un recinto virtuale. Se un singolo valore GPS è impreciso e colloca il veicolo all'interno del recinto virtuale, nonostante non ci sia accesso per i veicoli, è possibile ignorarlo.

![Una traccia GPS mostra un veicolo che passa davanti al campus Microsoft sulla 520, con rilevazioni GPS lungo la strada, tranne una all’interno del campus, dentro una geofence](../../../../../translated_images/it/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Nell’immagine qui sopra è presente una geofence su una parte del campus Microsoft. La linea rossa mostra un camion che percorre la 520, con dei cerchi che indicano le rilevazioni GPS. La maggior parte è precisa e si trova lungo la 520, mentre una rilevazione imprecisa è all’interno della geofence. È impossibile che quella rilevazione sia corretta: non ci sono strade che permettano al camion di deviare improvvisamente dalla 520 verso il campus e poi tornare sulla 520. Il codice che controlla questa geofence dovrà tenere conto delle rilevazioni precedenti prima di agire in base ai risultati del test della geofence.

✅ Quali dati aggiuntivi dovresti controllare per capire se una rilevazione GPS può essere considerata corretta?

### Attività: testare punti rispetto a una geofence

1. Inizia creando l’URL per la query dell’API Web. Il formato è:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Sostituisci `<subscription_key>` con la chiave API del tuo account Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Usa curl per inviare una richiesta GET a questo URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Se ricevi un codice di risposta `BadRequest`, con un errore:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > allora nel GeoJSON manca la sezione `properties` con il `geometryId`. Dovrai correggere il GeoJSON, quindi ripetere i passaggi precedenti per caricarlo di nuovo e ottenere un nuovo UDID.

1. La risposta conterrà un elenco di `geometries`, uno per ogni poligono definito nel GeoJSON usato per creare la geofence. Ogni geometria ha 3 campi di interesse, `distance`, `nearestLat` e `nearestLon`.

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

    * `nearestLat` e `nearestLon` sono la latitudine e la longitudine di un punto sul bordo della geofence più vicino alla posizione sottoposta a test.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Ripeti questa operazione più volte con posizioni all’interno e all’esterno della geofence.

## Usare le geofence dal codice serverless

Ora puoi aggiungere un nuovo trigger alla tua app Functions per verificare i dati degli eventi GPS di IoT Hub rispetto alla geofence.

### Gruppi di consumer

Come ricorderai dalle lezioni precedenti, IoT Hub consente di riprodurre gli eventi ricevuti dall’hub ma non ancora elaborati. Ma cosa succede se si connettono più trigger? Come farà a sapere quale trigger ha elaborato quali eventi?

La risposta è che non può! Puoi invece definire più connessioni separate per leggere gli eventi, ognuna delle quali può gestire la riproduzione dei messaggi non letti. Queste sono chiamate *gruppi di consumer*. Quando ti connetti all’endpoint, puoi specificare a quale gruppo di consumer vuoi connetterti. Ogni componente dell’applicazione si connetterà a un gruppo di consumer diverso

![Un IoT Hub con 3 gruppi di consumer che distribuiscono gli stessi messaggi a 3 app Functions diverse](../../../../../translated_images/it/consumer-groups.a3262e26fc27ba20.webp)

In teoria, fino a 5 applicazioni possono connettersi a ciascun gruppo di consumer e riceveranno tutte i messaggi al loro arrivo. È consigliabile che una sola applicazione acceda a ciascun gruppo di consumer, per evitare di elaborare i messaggi duplicati e assicurarsi che, al riavvio, tutti i messaggi in coda vengano elaborati correttamente. Ad esempio, se avviassi l’app Functions localmente mentre è in esecuzione anche nel cloud, entrambe elaborerebbero i messaggi, causando la memorizzazione di blob duplicati nell’account di archiviazione.

Se esamini il `function.json` file relativo al trigger di IoT Hub che hai creato in una lezione precedente, vedrai il gruppo di consumer nella sezione di binding del trigger dell’hub eventi:

```json
"consumerGroup": "$Default"
```

Quando crei un IoT Hub, viene creato per impostazione predefinita il gruppo di consumer `$Default` . Se vuoi aggiungere un altro trigger, puoi farlo usando un nuovo gruppo di consumer.

> 💁 In questa lezione userai una funzione diversa da quella usata per archiviare i dati GPS per testare la geofence. Questo serve a mostrare come usare i gruppi di consumer e separare il codice per renderlo più facile da leggere e comprendere. In un’applicazione di produzione ci sono molti modi per strutturare l’architettura: inserire entrambi in un’unica funzione, usare un trigger sull’account di archiviazione per eseguire una funzione che controlli la geofence oppure usare più funzioni. Non esiste un modo “giusto”: dipende dal resto dell’applicazione e dalle tue esigenze.

### Attività: creare un nuovo gruppo di consumer

1. Esegui il comando seguente per creare un nuovo gruppo di consumer chiamato `geofence` per il tuo IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per il tuo IoT Hub.

1. Per visualizzare tutti i gruppi di consumer di un IoT Hub, esegui il comando seguente:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Sostituisci `<hub_name>` con il nome che hai usato per il tuo IoT Hub. Verranno elencati tutti i gruppi di consumer.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Quando hai eseguito il monitor degli eventi di IoT Hub in una lezione precedente, si è connesso al gruppo di consumer `$Default` . Ecco perché non puoi eseguire contemporaneamente il monitor degli eventi e un trigger di eventi. Se vuoi eseguirli entrambi, puoi usare altri gruppi di consumer per tutte le tue app Functions e mantenere `$Default` per il monitor degli eventi.

### Attività: creare un nuovo trigger di IoT Hub

1. Aggiungi un nuovo trigger di eventi di IoT Hub alla tua app Functions `gps-trigger` creata in una lezione precedente. Chiama questa funzione `geofence-trigger`.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per creare un trigger di eventi di IoT Hub dal progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Configura la stringa di connessione di IoT Hub nel file `function.json` . Il valore `local.settings.json` è condiviso da tutti i trigger nell’app Function.

1. Aggiorna il valore di `consumerGroup` nel file `function.json` per fare riferimento al nuovo gruppo di consumer `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. In questo trigger dovrai usare la chiave di sottoscrizione del tuo account Azure Maps, quindi aggiungi una nuova voce al file `local.settings.json` chiamata `MAPS_KEY`.

1. Esegui l’app Functions per assicurarti che si connetta e che elabori i messaggi. Verrà eseguito anche il `iot-hub-trigger` della lezione precedente, che caricherà blob nell’archivio.

    > Per evitare rilevazioni GPS duplicate nell’archivio blob, puoi arrestare l’app Functions in esecuzione nel cloud. Per farlo, usa il comando seguente:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Sostituisci `<functions_app_name>` con il nome che hai usato per la tua app Functions.
    >
    > Puoi riavviarla in seguito con il comando seguente:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Sostituisci `<functions_app_name>` con il nome che hai usato per la tua app Functions.

### Attività: testare la geofence dal trigger

In precedenza, in questa lezione, hai usato curl per interrogare una geofence e verificare se un punto si trovava all’interno o all’esterno. Puoi effettuare una richiesta Web simile dall’interno del trigger.

1. Per interrogare la geofence, ti serve il suo UDID. Aggiungi una nuova voce al file `local.settings.json` chiamata `GEOFENCE_UDID` con questo valore.

1. Apri il file `__init__.py` del nuovo trigger `geofence-trigger` .

1. Aggiungi l’importazione seguente all’inizio del file:

    ```python
    import json
    import os
    import requests
    ```

    Il pacchetto `requests` consente di effettuare chiamate alle API Web. Azure Maps non dispone di un SDK Python, quindi per usarlo dal codice Python devi effettuare chiamate alle API Web.

1. Aggiungi le 2 righe seguenti all’inizio del metodo `main` per ottenere la chiave di sottoscrizione di Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. All’interno del ciclo `for event in events` , aggiungi quanto segue per ottenere la latitudine e la longitudine da ogni evento:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Questo codice converte il JSON del corpo dell’evento in un dizionario, quindi estrae `lat` e `lon` dal campo `gps` .

1. Quando usi `requests`, invece di comporre un lungo URL come hai fatto con curl, puoi usare solo la parte dell’URL e passare i parametri come dizionario. Aggiungi il codice seguente per definire l’URL da chiamare e configurare i parametri:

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

    Gli elementi nel dizionario `params` corrisponderanno alle coppie chiave-valore che hai usato quando hai chiamato l’API Web tramite curl.

1. Aggiungi le righe di codice seguenti per chiamare l’API Web:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Questo chiama l’URL con i parametri e restituisce un oggetto di risposta.

1. Aggiungi il codice seguente:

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

    Questo codice presuppone una sola geometria ed estrae la distanza da quella geometria. Quindi registra messaggi diversi in base alla distanza.

1. Esegui questo codice. Nell’output dei log vedrai se le coordinate GPS si trovano all’interno o all’esterno della geofence; se il punto è entro 50 m, verrà indicata anche la distanza. Prova questo codice con diverse geofence in base alla posizione del sensore GPS; prova a spostare il sensore (ad esempio collegandolo tramite tethering Wi-Fi a un telefono cellulare, oppure usando coordinate diverse sul dispositivo IoT virtuale) per osservare questo cambiamento.

1. Quando sei pronto, distribuisci questo codice nell’app Functions nel cloud. Non dimenticare di distribuire le nuove impostazioni dell’applicazione.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per caricare le impostazioni dell’applicazione dal progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Se necessario, puoi consultare [le istruzioni per distribuire l’app Functions dal progetto 2, lezione 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Puoi trovare questo codice nella cartella [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Sfida

In questa lezione hai aggiunto una geofence usando un file GeoJSON con un singolo poligono. Puoi caricare più poligoni contemporaneamente, purché abbiano valori `geometryId` diversi nella sezione `properties` .

Prova a caricare un file GeoJSON con più poligoni e modifica il codice per individuare il poligono più vicino alle coordinate GPS o quello in cui si trovano.

## Quiz di fine lezione

[Quiz di fine lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Ripasso e studio autonomo

* Approfondisci le geofence e alcuni dei loro casi d’uso nella [pagina di Wikipedia sul geofencing](https://en.wikipedia.org/wiki/Geo-fence).
* Approfondisci l’API di geofencing di Azure Maps nella [documentazione di Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Approfondisci i gruppi di consumer nella [documentazione Funzionalità e terminologia di Azure Event Hubs - Consumer di eventi su Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Compito

[Inviare notifiche usando Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->