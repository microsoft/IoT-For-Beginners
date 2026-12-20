# Verificare la qualità della frutta da un dispositivo IoT

![Panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-16.215daf18b00631fb.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per visualizzarne una versione più grande.

## Quiz preliminare

[Quiz preliminare](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introduzione

Nella lezione precedente hai imparato a conoscere i classificatori di immagini e come addestrarli a rilevare frutta buona e cattiva. Per usare questo classificatore di immagini in un'applicazione IoT, devi poter acquisire un'immagine con un qualche tipo di fotocamera e inviarla al cloud per la classificazione.

In questa lezione imparerai a conoscere i sensori delle fotocamere e come usarli con un dispositivo IoT per acquisire un'immagine. Imparerai anche a richiamare il classificatore di immagini dal tuo dispositivo IoT.

In questa lezione tratteremo:

* [Sensori delle fotocamere](#camera-sensors)
* [Acquisire un'immagine usando un dispositivo IoT](#capture-an-image-using-an-iot-device)
* [Pubblicare il classificatore di immagini](#publish-your-image-classifier)
* [Classificare immagini dal tuo dispositivo IoT](#classify-images-from-your-iot-device)
* [Migliorare il modello](#Improve-the-model)

## Sensori delle fotocamere

I sensori delle fotocamere, come suggerisce il nome, sono fotocamere che puoi collegare al tuo dispositivo IoT. Possono scattare immagini statiche o acquisire video in streaming. Alcuni restituiscono dati grezzi dell'immagine, altri li comprimono in un file immagine come JPEG o PNG. Di solito, le fotocamere compatibili con i dispositivi IoT sono molto più piccole e hanno una risoluzione inferiore a quelle a cui potresti essere abituato, ma puoi trovare fotocamere ad alta risoluzione che competono con i telefoni di fascia alta. Sono disponibili obiettivi intercambiabili di ogni tipo, configurazioni con più fotocamere, fotocamere termiche a infrarossi e fotocamere UV.

![La luce di una scena attraversa un obiettivo e viene messa a fuoco su un sensore CMOS](../../../../../translated_images/it/cmos-sensor.75f9cd74decb1371.webp)

La maggior parte dei sensori delle fotocamere usa sensori d'immagine in cui ogni pixel è un fotodiodo. Un obiettivo mette a fuoco l'immagine sul sensore d'immagine e migliaia o milioni di fotodiodi rilevano la luce che cade su ciascuno di essi e la registrano come dati dei pixel.

> 💁 Gli obiettivi capovolgono le immagini; il sensore della fotocamera poi le capovolge di nuovo nel verso giusto. Lo stesso avviene con i tuoi occhi: ciò che vedi viene rilevato capovolto sul fondo dell'occhio e il cervello lo corregge.

> 🎓 Il sensore d'immagine è noto come sensore a pixel attivi (APS), e il tipo più diffuso di APS è un sensore a semiconduttore metallo-ossido complementare, o CMOS. Potresti aver sentito usare il termine sensore CMOS per indicare i sensori delle fotocamere.

I sensori delle fotocamere sono sensori digitali che inviano i dati delle immagini in formato digitale, di solito con l'aiuto di una libreria che gestisce la comunicazione. Le fotocamere si collegano usando protocolli come SPI per poter inviare grandi quantità di dati: le immagini sono molto più grandi dei singoli valori provenienti da un sensore come quello della temperatura.

✅ Quali limitazioni comportano le dimensioni delle immagini sui dispositivi IoT? Pensa soprattutto ai vincoli dell'hardware dei microcontrollori.

## Acquisire un'immagine usando un dispositivo IoT

Puoi usare il tuo dispositivo IoT per acquisire un'immagine da classificare.

### Attività: acquisire un'immagine usando un dispositivo IoT

Segui la guida pertinente per acquisire un'immagine usando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Computer a scheda singola - Raspberry Pi](pi-camera.md)
* [Computer a scheda singola - dispositivo virtuale](virtual-device-camera.md)

## Pubblicare il classificatore di immagini

Nella lezione precedente hai addestrato il tuo classificatore di immagini. Prima di poterlo usare dal tuo dispositivo IoT, devi pubblicare il modello.

### Iterazioni del modello

Mentre il modello veniva addestrato nella lezione precedente, potresti aver notato che la scheda **Prestazioni** mostra le iterazioni sul lato. Quando hai addestrato il modello per la prima volta, avrai visto *Iterazione 1* durante l'addestramento. Quando hai migliorato il modello usando le immagini di previsione, avrai visto *Iterazione 2* durante l'addestramento.

Ogni volta che addestri il modello, ottieni una nuova iterazione. Questo ti permette di tenere traccia delle diverse versioni del modello, addestrate con set di dati differenti. Quando esegui un **Test rapido**, puoi selezionare un'iterazione da un menu a discesa e confrontare i risultati di più iterazioni.

Quando sei soddisfatto di un'iterazione, puoi pubblicarla per renderla disponibile alle applicazioni esterne. In questo modo, puoi avere una versione pubblicata usata dai tuoi dispositivi e lavorare poi su una nuova versione attraverso più iterazioni, per pubblicarla quando ne sarai soddisfatto.

### Attività: pubblicare un'iterazione

Le iterazioni si pubblicano dal portale Custom Vision.

1. Apri il portale Custom Vision all'indirizzo [CustomVision.ai](https://customvision.ai) e accedi, se non l'hai già fatto. Poi apri il tuo `fruit-quality-detector` progetto.

1. Seleziona la scheda **Prestazioni** tra le opzioni in alto

1. Seleziona l'iterazione più recente dall'elenco *Iterazioni* sul lato

1. Seleziona il pulsante **Pubblica** relativo all'iterazione

    ![Il pulsante Pubblica](../../../../../translated_images/it/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Nella finestra di dialogo *Pubblica modello* , imposta la *risorsa di previsione* sulla `fruit-quality-detector-prediction` risorsa che hai creato nella lezione precedente. Lascia invariato il nome `Iteration2`, e seleziona il pulsante **Pubblica** .

1. Una volta pubblicato il modello, seleziona il pulsante **URL di previsione** . Verranno mostrati i dettagli dell'API di previsione, necessari per richiamare il modello dal tuo dispositivo IoT. La sezione inferiore è etichettata *Se hai un file immagine*, e contiene i dettagli che ti servono. Copia l'URL visualizzato, che sarà simile a:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Dove `<location>` sarà la località che hai usato quando hai creato la risorsa Custom Vision e `<id>` sarà un ID lungo composto da lettere e numeri.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/it/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Quando viene pubblicata una nuova iterazione, avrà un nome diverso. Come pensi di poter cambiare l'iterazione usata da un dispositivo IoT?

## Classificare immagini dal tuo dispositivo IoT

Ora puoi usare questi dettagli di connessione per richiamare il classificatore di immagini dal tuo dispositivo IoT.

### Attività: classificare immagini dal tuo dispositivo IoT

Segui la guida pertinente per classificare immagini usando il tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo IoT virtuale](single-board-computer-classify-image.md)

## Migliorare il modello

Potresti notare che i risultati ottenuti usando la fotocamera collegata al tuo dispositivo IoT non corrispondono a quelli che ti aspetteresti. Le previsioni non sono sempre accurate quanto quelle ottenute con immagini caricate dal computer. Questo perché il modello è stato addestrato con dati diversi da quelli usati per le previsioni.

Per ottenere i migliori risultati da un classificatore di immagini, devi addestrare il modello con immagini il più possibile simili a quelle usate per le previsioni. Se, per esempio, hai usato la fotocamera del telefono per acquisire immagini di addestramento, la qualità, la nitidezza e i colori saranno diversi da quelli di una fotocamera collegata a un dispositivo IoT.

![Due immagini di banane: una a bassa risoluzione e con scarsa illuminazione, acquisita da un dispositivo IoT; l'altra ad alta risoluzione e con buona illuminazione, acquisita con un telefono](../../../../../translated_images/it/banana-picture-compare.174df164dc326a42.webp)

Nell'immagine qui sopra, la foto della banana a sinistra è stata scattata con una Raspberry Pi Camera, mentre quella a destra ritrae la stessa banana nello stesso luogo ed è stata scattata con un iPhone. La differenza di qualità è evidente: la foto dell'iPhone è più nitida, con colori più vivaci e maggiore contrasto.

✅ Cos'altro potrebbe causare previsioni errate per le immagini acquisite dal tuo dispositivo IoT? Pensa agli ambienti in cui potrebbe essere usato un dispositivo IoT e ai fattori che possono influire sull'immagine acquisita.

Per migliorare il modello, puoi riaddestrarlo usando le immagini acquisite dal dispositivo IoT.

### Attività: migliorare il modello

1. Classifica più immagini di frutta matura e acerba usando il tuo dispositivo IoT.

1. Nel portale Custom Vision, riaddestra il modello usando le immagini nella scheda *Previsioni* .

    > ⚠️ Se necessario, puoi consultare [le istruzioni per riaddestrare il classificatore nella lezione 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Se le tue immagini sono molto diverse da quelle originali usate per l'addestramento, puoi eliminare tutte le immagini originali selezionandole nella scheda *Immagini di addestramento* e selezionando il pulsante **Elimina** . Per selezionare un'immagine, sposta il cursore su di essa: apparirà un segno di spunta. Selezionalo per selezionare o deselezionare l'immagine.

1. Addestra una nuova iterazione del modello e pubblicala seguendo i passaggi precedenti.

1. Aggiorna l'URL dell'endpoint nel codice e riesegui l'app.

1. Ripeti questi passaggi finché non sei soddisfatto dei risultati delle previsioni.

---

## 🚀 Sfida

Quanto influiscono la risoluzione delle immagini e l'illuminazione sulle previsioni?

Prova a modificare la risoluzione delle immagini nel codice del dispositivo e verifica se cambia la qualità delle immagini. Prova anche a modificare l'illuminazione.

Se dovessi creare un dispositivo destinato alla vendita ad aziende agricole o fabbriche, come ti assicureresti che fornisca sempre risultati costanti?

## Quiz conclusivo

[Quiz conclusivo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Ripasso e studio autonomo

Hai addestrato il tuo modello Custom Vision usando il portale. Questo presuppone che siano disponibili immagini; nel mondo reale, potresti non riuscire a ottenere dati di addestramento corrispondenti a ciò che acquisisce la fotocamera del tuo dispositivo. Puoi aggirare il problema addestrando direttamente dal dispositivo tramite l'API di training, così da addestrare un modello usando le immagini acquisite dal tuo dispositivo IoT.

* Approfondisci l'API di training nella [guida rapida all'SDK di Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Compito

[Rispondere ai risultati della classificazione](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->