# Comprendere il linguaggio

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-22.6148ea28500d9e00.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarla in una versione più grande.

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introduzione

Nella lezione precedente hai convertito il parlato in testo. Per usare questa funzionalità per programmare un timer intelligente, il codice dovrà capire ciò che è stato detto. Potresti supporre che l'utente pronunci una frase fissa, come "Imposta un timer di 3 minuti", e analizzare l'espressione per determinare la durata del timer, ma non sarebbe molto pratico. Se un utente dicesse "Imposta un timer per 3 minuti", tu o io capiremmo cosa intende, ma il codice no: si aspetterebbe una frase fissa.

È qui che entra in gioco la comprensione del linguaggio: si usano modelli di IA per interpretare il testo e restituire i dettagli necessari. Per esempio, il modello può ricevere sia "Imposta un timer di 3 minuti" sia "Imposta un timer per 3 minuti" e capire che occorre impostare un timer di 3 minuti.

In questa lezione imparerai a conoscere i modelli di comprensione del linguaggio, a crearli, addestrarli e usarli nel codice.

In questa lezione tratteremo:

* [Comprensione del linguaggio](#language-understanding)
* [Creare un modello di comprensione del linguaggio](#create-a-language-understanding-model)
* [Intenti ed entità](#intents-and-entities)
* [Usare il modello di comprensione del linguaggio](#use-the-language-understanding-model)

## Comprensione del linguaggio

Gli esseri umani usano il linguaggio per comunicare da centinaia di migliaia di anni. Comunichiamo con parole, suoni o gesti e capiamo ciò che viene detto: non solo il significato delle parole, dei suoni o dei gesti, ma anche il loro contesto. Cogliamo la sincerità e il sarcasmo, quindi le stesse parole possono avere significati diversi a seconda del tono della voce.

✅ Pensa ad alcune conversazioni che hai avuto di recente. Quali parti sarebbero difficili da capire per un computer perché richiedono il contesto?

La comprensione del linguaggio, chiamata anche comprensione del linguaggio naturale, fa parte di un campo dell'intelligenza artificiale chiamato elaborazione del linguaggio naturale (o NLP), e si occupa della comprensione della lettura, cercando di cogliere i dettagli delle parole o delle frasi. Se usi un assistente vocale come Alexa o Siri, hai già utilizzato servizi di comprensione del linguaggio. Si tratta di servizi di IA che operano dietro le quinte e trasformano "Alexa, riproduci l'ultimo album di Taylor Swift" in mia figlia che balla per il salotto al ritmo delle sue canzoni preferite.

> 💁 Nonostante tutti i progressi, i computer hanno ancora molta strada da fare prima di poter comprendere davvero il testo. Quando parliamo di comprensione del linguaggio da parte dei computer, non intendiamo nulla di lontanamente paragonabile alla comunicazione umana, ma la capacità di prendere alcune parole ed estrarne i dettagli principali.

Noi esseri umani comprendiamo il linguaggio senza pensarci troppo. Se chiedessi a un'altra persona di "riprodurre l'ultimo album di Taylor Swift", capirebbe istintivamente cosa intendo. Per un computer è più difficile. Dovrebbe prendere le parole, convertite dal parlato in testo, e ricavare le seguenti informazioni:

* Bisogna riprodurre della musica
* La musica è dell'artista Taylor Swift
* La musica richiesta è un album intero, composto da più tracce in sequenza
* Taylor Swift ha molti album, quindi occorre ordinarli cronologicamente e scegliere quello pubblicato più di recente

✅ Pensa ad altre frasi che hai usato per fare richieste, per esempio ordinare un caffè o chiedere a un familiare di passarti qualcosa. Prova a scomporle nelle informazioni che un computer dovrebbe estrarre per capire la frase.

I modelli di comprensione del linguaggio sono modelli di IA addestrati per estrarre determinate informazioni dal linguaggio e poi adattati a compiti specifici tramite l'apprendimento per trasferimento, proprio come hai addestrato un modello Custom Vision con un piccolo insieme di immagini. Puoi prendere un modello e addestrarlo con il testo che vuoi fargli comprendere.

## Creare un modello di comprensione del linguaggio

![Il logo di LUIS](../../../../../translated_images/it/luis-logo.5cb4f3e88c020ee6.webp)

Puoi creare modelli di comprensione del linguaggio con LUIS, un servizio Microsoft per la comprensione del linguaggio che fa parte di Cognitive Services.

### Attività: creare una risorsa di creazione

Per usare LUIS, devi creare una risorsa di creazione.

1. Usa il comando seguente per creare una risorsa di creazione nel tuo `smart-timer` gruppo di risorse:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Sostituisci `<location>` con la località usata quando hai creato il gruppo di risorse.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > scegli una regione diversa.

    This will create a free-tier LUIS authoring resource.

### Attività: creare un'app di comprensione del linguaggio

1. Apri il portale LUIS all'indirizzo [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) nel browser e accedi con lo stesso account che hai usato per Azure.

1. Segui le istruzioni nella finestra di dialogo per selezionare la sottoscrizione di Azure, quindi seleziona la `smart-timer-luis-authoring` risorsa appena creata.

1. Nell'elenco *App di conversazione* seleziona il pulsante **Nuova app** per creare una nuova applicazione. Assegna un nome alla nuova app `smart-timer`, quindi imposta *Lingua* sulla tua lingua.

    > 💁 È presente un campo per una risorsa di previsione. Puoi creare una seconda risorsa dedicata alle previsioni, ma la risorsa di creazione gratuita consente 1.000 previsioni al mese, che dovrebbero bastare per lo sviluppo; puoi quindi lasciare vuoto questo campo.

1. Leggi la guida che appare dopo aver creato l'app per comprendere i passaggi necessari ad addestrare il modello di comprensione del linguaggio. Al termine, chiudi la guida.

## Intenti ed entità

La comprensione del linguaggio si basa su *intenti* ed *entità*. Gli intenti rappresentano lo scopo delle parole, per esempio riprodurre musica, impostare un timer o ordinare del cibo. Le entità sono ciò a cui si riferisce l'intento, come l'album, la durata del timer o il tipo di cibo. Ogni frase interpretata dal modello deve avere almeno un intento e, facoltativamente, una o più entità.

Alcuni esempi:

| Frase                                            | Intento           | Entità                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Riproduci l'ultimo album di Taylor Swift"             | *riprodurre musica*     | *l'ultimo album di Taylor Swift*         |
| "Imposta un timer di 3 minuti"                              | *impostare un timer*    | *3 minuti*                                |
| "Annulla il mio timer"                                   | *annullare un timer* | Nessuna                                       |
| "Ordina 3 pizze grandi all'ananas e un'insalata Caesar" | *ordinare cibo*     | *3 pizze grandi all'ananas*, *insalata Caesar* |

✅ Nelle frasi a cui hai pensato prima, qual è l'intento e quali sono le eventuali entità?

Per addestrare LUIS, per prima cosa definisci le entità. Possono essere un elenco fisso di termini oppure essere apprese dal testo. Per esempio, potresti fornire un elenco fisso dei cibi disponibili nel tuo menu, con varianti (o sinonimi) per ogni parola, come *melanzana* e *aubergine* come varianti di *aubergine*. LUIS dispone anche di entità predefinite che puoi usare, per esempio numeri e località.

Per impostare un timer, potresti usare un'entità basata sulle entità predefinite dei numeri per indicare il tempo e un'altra per le unità, come minuti e secondi. Ogni unità può avere diverse varianti per coprire le forme singolari e plurali, come minuto e minuti.

Una volta definite le entità, crei gli intenti. Il modello li apprende dagli esempi di frasi che fornisci (chiamati enunciati). Per esempio, per un intento *impostare timer* potresti fornire le seguenti frasi:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

A questo punto indichi a LUIS quali parti di queste frasi corrispondono alle entità:

![La frase «imposta un timer per 1 minuto e 12 secondi» suddivisa in entità](../../../../../translated_images/it/sentence-as-intent-entities.301401696f992259.webp)

La frase `set a timer for 1 minute and 12 seconds` ha l'intento `set timer`. Ha anche 2 entità, ciascuna con 2 valori:

|            | tempo | unità   |
| ---------- | ---: | ------ |
| 1 minuto   | 1    | minuto |
| 12 secondi | 12   | secondo |

Per addestrare un buon modello, servono diversi esempi di frasi che coprano i molti modi in cui una persona potrebbe chiedere la stessa cosa.

> 💁 Come per qualsiasi modello di IA, più dati usi per l'addestramento e più sono accurati, migliore sarà il modello.

✅ Pensa ai diversi modi in cui potresti chiedere la stessa cosa aspettandoti che una persona capisca.

### Attività: aggiungere entità ai modelli di comprensione del linguaggio

Per il timer devi aggiungere 2 entità: una per l'unità di tempo (minuti o secondi), e una per il numero di minuti o secondi.

Puoi trovare le istruzioni per usare il portale LUIS nella documentazione [Guida introduttiva: creare l'app nel portale LUIS, su Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Nel portale LUIS, seleziona la scheda *Entità* e aggiungi l'entità predefinita *numero* selezionando il pulsante **Aggiungi entità predefinita** e poi selezionando *numero* dall'elenco.

1. Crea una nuova entità per l'unità di tempo usando il pulsante **Crea** . Assegna all'entità il nome `time unit` e imposta il tipo su *Elenco*. Aggiungi i valori `minute` e `second` all'elenco *Valori normalizzati* , aggiungendo le forme singolari e plurali all'elenco dei *sinonimi* . Premi `return` dopo aver aggiunto ogni sinonimo per inserirlo nell'elenco.

    | Valore normalizzato | Sinonimi        |
    | ---------------- | --------------- |
    | minuto           | minuto, minuti |
    | secondo           | secondo, secondi |

### Attività: aggiungere intenti ai modelli di comprensione del linguaggio

1. Nella scheda *Intenti* seleziona il pulsante **Crea** per creare un nuovo intento. Assegna a questo intento il nome `set timer`.

1. Negli esempi, inserisci diversi modi per impostare un timer usando minuti, secondi o una combinazione di minuti e secondi. Per esempio:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Alterna i numeri scritti in lettere e in cifre, così il modello imparerà a gestire entrambi i formati.

1. Mentre inserisci ogni esempio, LUIS inizierà a rilevare le entità e sottolineerà ed etichetterà quelle individuate.

    ![Gli esempi con numeri e unità di tempo sottolineati da LUIS](../../../../../translated_images/it/luis-intent-examples.25716580b2d2723c.webp)

### Attività: addestrare e testare il modello

1. Dopo aver configurato le entità e gli intenti, puoi addestrare il modello usando il pulsante **Addestra** nel menu in alto. Selezionalo e il modello dovrebbe essere addestrato in pochi secondi. Durante l'addestramento il pulsante sarà disattivato e verrà riattivato al termine.

1. Seleziona il pulsante **Test** nel menu in alto per testare il modello di comprensione del linguaggio. Inserisci un testo come `set a timer for 5 minutes and 4 seconds` e premi Invio. La frase apparirà in una casella sotto il campo di testo in cui l'hai digitata e, sotto di essa, vedrai l' *intento principale*, o l'intento rilevato con la probabilità più alta. Dovrebbe essere `set timer`. Dopo il nome dell'intento sarà indicata la probabilità che quello rilevato sia corretto.

1. Seleziona l'opzione **Ispeziona** per visualizzare una suddivisione dei risultati. Vedrai l'intento con il punteggio più alto e la relativa probabilità in percentuale, oltre agli elenchi delle entità rilevate.

1. Chiudi il riquadro *Test* al termine dei test.

### Attività: pubblicare il modello

Per usare questo modello nel codice, devi pubblicarlo. In LUIS puoi pubblicarlo in un ambiente di staging per i test oppure in un ambiente di produzione per il rilascio completo. Per questa lezione è sufficiente un ambiente di staging.

1. Nel portale LUIS, seleziona il pulsante **Pubblica** nel menu in alto.

1. Verifica che sia selezionato *Slot di staging* e seleziona **Fine**. Quando l'app sarà pubblicata, riceverai una notifica.

1. Puoi eseguire un test usando curl. Per comporre il comando curl, ti servono tre valori: l'endpoint, l'ID applicazione (ID app) e una chiave API. Puoi trovare questi valori nella scheda **GESTISCI** selezionabile dal menu in alto.

    1. Nella sezione *Impostazioni* copia l'ID app

    1. Nella sezione *Risorse di Azure* seleziona *Risorsa di creazione*, e copia la *Chiave primaria* e l' *URL endpoint*

1. Esegui il seguente comando curl nel prompt dei comandi o nel terminale:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Sostituisci `<endpoint url>` con l'URL endpoint della sezione *Risorse di Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. L'output di questa chiamata sarà un documento JSON che descrive la query, l'intento principale e un elenco di entità suddivise per tipo.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    Il JSON qui sopra è stato ottenuto eseguendo una query con `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Usare il modello di comprensione del linguaggio

Dopo la pubblicazione, è possibile chiamare il modello LUIS dal codice. Nelle lezioni precedenti hai usato un IoT Hub per gestire la comunicazione con i servizi cloud, inviando dati di telemetria e ascoltando i comandi. Questo processo è molto asincrono: dopo l'invio dei dati di telemetria, il codice non attende una risposta e, se il servizio cloud non è disponibile, non te ne accorgerai.

Per un timer intelligente vogliamo una risposta immediata, così da poter dire all'utente che è stato impostato un timer o avvisarlo che i servizi cloud non sono disponibili. Per farlo, il nostro dispositivo IoT chiamerà direttamente un endpoint web, invece di affidarsi a un IoT Hub.

Invece di chiamare LUIS dal dispositivo IoT, puoi usare codice serverless con un tipo diverso di trigger: un trigger HTTP. In questo modo, l'app per le funzioni può ascoltare le richieste REST e rispondere. Questa funzione sarà un endpoint REST che il dispositivo può chiamare.

> 💁 Anche se puoi chiamare LUIS direttamente dal dispositivo IoT, è meglio usare qualcosa come il codice serverless. Così, quando vorrai cambiare l'app LUIS da chiamare, ad esempio dopo aver addestrato un modello migliore o un modello in un'altra lingua, dovrai aggiornare solo il codice cloud, senza ridistribuire il codice su potenzialmente migliaia o milioni di dispositivi IoT.

### Attività: creare un'app per funzioni serverless

1. Crea un'app Azure Functions chiamata `smart-timer-trigger`, e aprila in VS Code

1. Aggiungi a questa app un trigger HTTP chiamato `speech-trigger` usando il seguente comando nel terminale di VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Questo creerà un trigger HTTP chiamato `text-to-timer`.

1. Verifica il trigger HTTP eseguendo l'app per le funzioni. Quando è in esecuzione, vedrai l'endpoint nell'output:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Verificalo caricando [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL nel browser.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Attività: usare il modello di comprensione del linguaggio

1. L'SDK per LUIS è disponibile tramite un pacchetto Pip. Aggiungi la seguente riga al `requirements.txt` file per aggiungere la dipendenza da questo pacchetto:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Assicurati che il terminale di VS Code abbia attivato l'ambiente virtuale ed esegui il seguente comando per installare i pacchetti Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Se ricevi errori, potrebbe essere necessario aggiornare pip con il seguente comando:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Aggiungi nuove voci al `local.settings.json` file per la chiave API LUIS, l'URL dell'endpoint e l'ID app dalla scheda **MANAGE** del portale LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Sostituisci `<endpoint url>` con l'URL dell'endpoint dalla sezione *Azure Resources* della scheda **MANAGE** tab. Sarà `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Aggiungi le seguenti istruzioni di importazione al `__init__.py` file:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Queste istruzioni importano alcune librerie di sistema e le librerie per interagire con LUIS.

1. Elimina il contenuto del `main` metodo e aggiungi il seguente codice:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Questo carica i valori aggiunti al `local.settings.json` file per la tua app LUIS, crea un oggetto credenziali con la tua chiave API e quindi crea un oggetto client LUIS per interagire con la tua app LUIS.

1. Questo trigger HTTP verrà chiamato passando come JSON il testo da interpretare, in una proprietà chiamata `text`. Il codice seguente estrae il valore dal corpo della richiesta HTTP e lo registra nella console. Aggiungi questo codice alla `main` funzione:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Le previsioni vengono richieste a LUIS inviando una richiesta di previsione, ovvero un documento JSON contenente il testo su cui effettuare la previsione. Creala con il seguente codice:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Questa richiesta può quindi essere inviata a LUIS usando lo slot di staging in cui è stata pubblicata l'app:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. La risposta alla previsione contiene l'intento principale, cioè quello con il punteggio di previsione più alto, insieme alle entità. Se l'intento principale è `set timer`, le entità possono essere lette per ottenere il tempo necessario al timer:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Le entità `number` saranno un array di numeri. Ad esempio, se dicessi *"Imposta un timer di quattro minuti e 17 secondi."*, allora l'array `number` conterrà 2 interi: 4 e 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Questo codice definisce anche un conteggio del tempo totale del timer in secondi. Questo verrà valorizzato usando i valori delle entità.

1. Le entità non sono collegate, ma possiamo fare alcune supposizioni. Saranno nell'ordine in cui vengono pronunciate, quindi la posizione nell'array può essere usata per determinare a quale unità di tempo corrisponde ciascun numero. Ad esempio:

    * *"Imposta un timer di 30 secondi"* : conterrà un numero, `30`e un'unità di tempo, `second` quindi l'unico numero corrisponderà all'unica unità di tempo.
    * *"Imposta un timer di 2 minuti e 30 secondi"* : conterrà due numeri, `2` e `30`, e due unità di tempo, `minute` e `second` quindi il primo numero corrisponderà alla prima unità di tempo (2 minuti), mentre il secondo numero corrisponderà alla seconda unità di tempo (30 secondi).

    Il codice seguente ottiene il numero di elementi nelle entità numeriche e lo usa per estrarre il primo elemento da ciascun array, poi il secondo e così via. Aggiungilo all'interno del blocco `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Per *"Imposta un timer di quattro minuti e 17 secondi."*, il ciclo verrà eseguito due volte, producendo i seguenti valori:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. All'interno di questo ciclo, usa il numero e l'unità di tempo per calcolare il tempo totale del timer, aggiungendo 60 secondi per ogni minuto e il numero di secondi per gli eventuali secondi.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Fuori da questo ciclo sulle entità, registra il tempo totale del timer:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Il numero di secondi deve essere restituito dalla funzione come risposta HTTP. Alla fine del blocco `if` , aggiungi quanto segue:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Questo codice crea un payload contenente il numero totale di secondi del timer, lo converte in una stringa JSON e lo restituisce come risultato HTTP con il codice di stato 200, che indica che la chiamata è riuscita.

1. Infine, fuori dal blocco `if` , gestisci il caso in cui l'intento non sia stato riconosciuto restituendo un codice di errore:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 è il codice di stato per *non trovato*.

1. Esegui l'app per le funzioni e provala usando curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Sostituisci `<text>` con il testo della tua richiesta, ad esempio `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    La chiamata a curl restituirà quanto segue:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Il numero di secondi del timer si trova nel valore `"seconds"` .

> 💁 Puoi trovare questo codice nella cartella [codice/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Attività: rendere la funzione disponibile al dispositivo IoT

1. Affinché il dispositivo IoT possa chiamare il tuo endpoint REST, deve conoscerne l'URL. Quando l'hai usato in precedenza, hai utilizzato `localhost`, una scorciatoia per accedere agli endpoint REST sul tuo computer locale. Per consentire al dispositivo IoT di accedervi, devi pubblicare la funzione nel cloud oppure ottenere il tuo indirizzo IP per accedervi localmente.

    > ⚠️ Se usi un Wio Terminal, è più semplice eseguire l'app per le funzioni localmente, poiché dipende da librerie che non consentono di distribuire l'app per le funzioni nello stesso modo usato in precedenza. Esegui l'app per le funzioni localmente e accedile tramite l'indirizzo IP del tuo computer. Se vuoi distribuirla nel cloud, una lezione successiva spiegherà come farlo.

    * Pubblica l'app Functions: segui le istruzioni delle lezioni precedenti per pubblicare l'app per le funzioni nel cloud. Una volta pubblicata, l'URL sarà `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, dove `<APP_NAME>` sarà il nome della tua app per le funzioni. Assicurati di pubblicare anche le impostazioni locali.

      Per impostazione predefinita, i trigger HTTP sono protetti con una chiave dell'app per le funzioni. Per ottenere questa chiave, esegui il seguente comando:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Copia il valore della voce `default` della sezione `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Questa chiave dovrà essere aggiunta all'URL come parametro di query, quindi l'URL finale sarà `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, dove `<APP_NAME>` sarà il nome della tua app per le funzioni e  `<FUNCTION_KEY>` sarà la chiave predefinita della tua funzione.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Testa l'endpoint accedendovi con curl.

---

## 🚀 Sfida

Ci sono molti modi per chiedere la stessa cosa, ad esempio impostare un timer. Pensa a diversi modi per farlo e usali come esempi nella tua app LUIS. Provali per vedere quanto bene il tuo modello riesce a gestire richieste formulate in modi diversi per impostare un timer.

## Quiz dopo la lezione

[Quiz dopo la lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Ripasso e studio individuale

* Leggi di più su LUIS e sulle sue funzionalità nella [Comprensione del linguaggio (LUIS) pagina della documentazione su Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Leggi di più sulla comprensione del linguaggio nella [pagina sulla comprensione del linguaggio naturale su Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Leggi di più sui trigger HTTP in [documentazione sui trigger HTTP di Azure Functions su Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Compito

[Annulla il timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->