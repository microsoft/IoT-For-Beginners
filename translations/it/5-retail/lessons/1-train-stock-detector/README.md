# Addestrare un rilevatore di oggetti

![Panoramica della lezione sotto forma di sketchnote](../../../../../translated_images/it/lesson-19.cf6973cecadf080c.webp)

> Sketchnote di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull’immagine per ingrandirla.

Questo video offre una panoramica del rilevamento di oggetti con il servizio Azure Custom Vision, che verrà trattato in questa lezione.

[![Custom Vision 2 - Rilevamento di oggetti semplice | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Fai clic sull’immagine qui sopra per guardare il video

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introduzione

Nel progetto precedente hai usato l’IA per addestrare un classificatore di immagini, un modello in grado di stabilire se un’immagine contiene qualcosa, per esempio frutta matura o acerba. Un altro tipo di modello di IA che può essere usato con le immagini è il rilevamento di oggetti. Questi modelli non classificano un’immagine assegnandole tag, ma vengono addestrati a riconoscere gli oggetti e a individuarli nelle immagini: non si limitano a rilevare la presenza dell’oggetto, ma ne individuano anche la posizione nell’immagine. Ciò consente di contare gli oggetti nelle immagini.

In questa lezione imparerai a conoscere il rilevamento di oggetti e il suo utilizzo nel commercio al dettaglio. Imparerai anche ad addestrare un rilevatore di oggetti nel cloud.

In questa lezione tratteremo:

* [Rilevamento di oggetti](#object-detection)
* [Usare il rilevamento di oggetti nel commercio al dettaglio](#use-object-detection-in-retail)
* [Addestrare un rilevatore di oggetti](#train-an-object-detector)
* [Testare il rilevatore di oggetti](#test-your-object-detector)
* [Riaddestrare il rilevatore di oggetti](#retrain-your-object-detector)

## Rilevamento di oggetti

Il rilevamento di oggetti consiste nell’individuare oggetti nelle immagini usando l’IA. A differenza del classificatore di immagini che hai addestrato nel progetto precedente, il rilevamento di oggetti non mira a prevedere il tag più adatto per un’immagine nel suo insieme, ma a trovare uno o più oggetti al suo interno.

### Rilevamento di oggetti e classificazione delle immagini a confronto

La classificazione delle immagini consiste nel classificare un’immagine nel suo insieme: qual è la probabilità che l’immagine corrisponda a ciascun tag? Si ottengono le probabilità per ogni tag usato per addestrare il modello.

![Classificazione di immagini di anacardi e concentrato di pomodoro](../../../../../translated_images/it/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Nell’esempio qui sopra, due immagini vengono classificate usando un modello addestrato a riconoscere vaschette di anacardi o lattine di concentrato di pomodoro. La prima immagine mostra una vaschetta di anacardi e il classificatore restituisce due risultati:

| Tag            | Probabilità |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

La seconda immagine mostra una lattina di concentrato di pomodoro e i risultati sono:

| Tag            | Probabilità |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Potresti usare questi valori insieme a una percentuale di soglia per prevedere cosa c’è nell’immagine. Ma cosa succederebbe se un’immagine contenesse più lattine di concentrato di pomodoro, oppure sia anacardi sia concentrato di pomodoro? Probabilmente i risultati non sarebbero quelli desiderati. È qui che entra in gioco il rilevamento di oggetti.

Il rilevamento di oggetti consiste nell’addestrare un modello a riconoscere gli oggetti. Invece di fornirgli immagini che contengono l’oggetto e indicare che ciascuna immagine appartiene a un tag o a un altro, si evidenzia la sezione dell’immagine che contiene l’oggetto specifico e gli si assegna un tag. È possibile taggare uno o più oggetti in un’immagine. In questo modo il modello impara che aspetto ha l’oggetto in sé, non solo quello delle immagini che lo contengono.

Quando lo si usa per fare previsioni sulle immagini, invece di ricevere un elenco di tag e percentuali, si ottiene un elenco degli oggetti rilevati, con i rispettivi riquadri di delimitazione e la probabilità che l’oggetto corrisponda al tag assegnato.

> 🎓 *Riquadri di delimitazione* sono i riquadri che circondano un oggetto.

![Rilevamento di oggetti: anacardi e concentrato di pomodoro](../../../../../translated_images/it/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

L’immagine qui sopra contiene sia una vaschetta di anacardi sia tre lattine di concentrato di pomodoro. Il rilevatore di oggetti ha individuato gli anacardi e restituito il riquadro di delimitazione che li racchiude, insieme alla probabilità che il riquadro contenga l’oggetto: in questo caso, il 97,6%. Il rilevatore ha individuato anche tre lattine di concentrato di pomodoro e ha fornito tre riquadri di delimitazione separati, uno per ogni lattina rilevata; ciascuno è accompagnato dalla probabilità che il riquadro contenga una lattina di concentrato di pomodoro.

✅ Pensa ad alcuni scenari diversi in cui potresti voler usare modelli di IA basati su immagini. Quali richiederebbero la classificazione e quali il rilevamento di oggetti?

### Come funziona il rilevamento di oggetti

Il rilevamento di oggetti usa modelli ML complessi. Questi modelli suddividono l’immagine in più celle, poi verificano se il centro del riquadro di delimitazione corrisponde al centro di un’immagine che corrisponde a una delle immagini usate per addestrare il modello. Puoi immaginarlo come l’esecuzione di un classificatore di immagini su diverse parti dell’immagine per cercare corrispondenze.

> 💁 Questa è una semplificazione estrema. Esistono molte tecniche per il rilevamento di oggetti; puoi approfondire alla [pagina sul rilevamento di oggetti di Wikipedia](https://wikipedia.org/wiki/Object_detection).

Esistono diversi modelli in grado di rilevare oggetti. Uno dei modelli più famosi è [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), incredibilmente veloce e in grado di rilevare 20 classi di oggetti diverse, come persone, cani, bottiglie e automobili.

✅ Approfondisci il modello YOLO su [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

I modelli di rilevamento di oggetti possono essere riaddestrati usando l’apprendimento per trasferimento per rilevare oggetti personalizzati.

## Usare il rilevamento di oggetti nel commercio al dettaglio

Il rilevamento di oggetti ha molte applicazioni nel commercio al dettaglio. Eccone alcune:

* **Controllo e conteggio delle scorte** - riconoscere quando le scorte sugli scaffali sono insufficienti. Se le scorte sono troppo basse, è possibile inviare notifiche al personale o ai robot per rifornire gli scaffali.
* **Rilevamento delle mascherine** - nei negozi in cui è obbligatorio indossare la mascherina durante le emergenze sanitarie, il rilevamento di oggetti può riconoscere chi la indossa e chi no.
* **Fatturazione automatizzata** - rilevare gli articoli prelevati dagli scaffali nei negozi automatizzati e addebitare ai clienti l’importo appropriato.
* **Rilevamento dei pericoli** - riconoscere gli articoli rotti sul pavimento o i liquidi versati e avvisare il personale addetto alle pulizie.

✅ Fai una ricerca: quali altri casi d’uso ci sono per il rilevamento di oggetti nel commercio al dettaglio?

## Addestrare un rilevatore di oggetti

Puoi addestrare un rilevatore di oggetti usando Custom Vision, in modo simile a come hai addestrato un classificatore di immagini.

### Attività: creare un rilevatore di oggetti

1. Crea un gruppo di risorse per questo progetto chiamato `stock-detector`

1. Crea una risorsa gratuita di training Custom Vision e una risorsa gratuita di previsione Custom Vision nel `stock-detector` gruppo di risorse. Assegna loro i nomi `stock-detector-training` e `stock-detector-prediction`.

    > 💁 Puoi avere una sola risorsa gratuita di training e una sola di previsione, quindi assicurati di aver eliminato le risorse del progetto delle lezioni precedenti.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per creare risorse di training e previsione del progetto 4, lezione 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Apri il portale Custom Vision all’indirizzo [CustomVision.ai](https://customvision.ai)e accedi con l’account Microsoft che hai usato per il tuo account Azure.

1. Segui la sezione [Creare un nuovo progetto della guida rapida Creare un rilevatore di oggetti nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) per creare un nuovo progetto Custom Vision. L’interfaccia utente potrebbe cambiare; questa documentazione è sempre il riferimento più aggiornato.

    Chiama il progetto `stock-detector`.

    Quando crei il progetto, assicurati di usare la risorsa `stock-detector-training` che hai creato in precedenza. Usa il tipo di progetto *Rilevamento di oggetti* e il dominio *Prodotti sugli scaffali* .

    ![Impostazioni del progetto Custom Vision con il nome fruit-quality-detector, senza descrizione, la risorsa fruit-quality-detector-training, il tipo di progetto impostato su classificazione, il tipo di classificazione impostato su multiclasse e il dominio impostato su alimenti](../../../../../translated_images/it/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Il dominio dei prodotti sugli scaffali è specificamente pensato per rilevare le scorte sugli scaffali dei negozi. Scopri di più sui diversi domini nella documentazione [Selezionare un dominio nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Dedica un po’ di tempo a esplorare l’interfaccia utente di Custom Vision per il rilevatore di oggetti.

### Attività: addestrare il rilevatore di oggetti

Per addestrare il modello, ti servirà un insieme di immagini che contengano gli oggetti che vuoi rilevare.

1. Raccogli immagini che contengano l’oggetto da rilevare. Ti servono almeno 15 immagini per ogni oggetto da rilevare, scattate da angolazioni diverse e in condizioni di illuminazione differenti; più immagini raccogli, meglio è. Questo rilevatore di oggetti usa il dominio *Prodotti sugli scaffali* , quindi cerca di disporre gli oggetti come se fossero su uno scaffale di un negozio. Ti serviranno anche alcune immagini per testare il modello. Se rilevi più di un oggetto, includi nelle immagini di test tutti gli oggetti.

    > 💁 Le immagini con più oggetti diversi contano per il minimo di 15 immagini per ciascun oggetto raffigurato.

    Le immagini devono essere PNG o JPEG e avere dimensioni inferiori a 6 MB. Se, per esempio, le crei con un iPhone, potrebbero essere immagini HEIC ad alta risoluzione: dovrai convertirle e, se necessario, ridurne le dimensioni. Più immagini raccogli, meglio è; dovresti avere un numero simile di immagini di prodotti maturi e acerbi.

    Il modello è progettato per i prodotti sugli scaffali, quindi cerca di fotografare gli oggetti sugli scaffali.

    Puoi trovare alcune immagini di esempio da usare nella [cartella images](../../../../../5-retail/lessons/1-train-stock-detector/images) di anacardi e concentrato di pomodoro.

1. Segui la sezione [Caricare e taggare le immagini della guida rapida Creare un rilevatore di oggetti nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) per caricare le immagini di training. Crea tag appropriati in base ai tipi di oggetti che vuoi rilevare.

    ![Finestre di dialogo di caricamento che mostrano il caricamento di immagini di banane mature e acerbe](../../../../../translated_images/it/image-upload-object-detector.77c7892c3093cb59.webp)

    Quando disegni i riquadri di delimitazione degli oggetti, tracciali aderenti all’oggetto. Delimitare tutte le immagini può richiedere un po’ di tempo, ma lo strumento rileva quelli che ritiene essere i riquadri di delimitazione, velocizzando il lavoro.

    ![Taggare alcune lattine di concentrato di pomodoro](../../../../../translated_images/it/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Se hai più di 15 immagini per ogni oggetto, puoi addestrare il modello dopo averne caricate 15 e poi usare la funzionalità **Tag suggeriti** che usa il modello addestrato per rilevare gli oggetti nelle immagini senza tag. Puoi quindi confermare gli oggetti rilevati oppure rifiutarli e ridisegnare i riquadri di delimitazione. Questo può farti risparmiare *molto* tempo.

1. Segui la sezione [Addestrare il rilevatore della guida rapida Creare un rilevatore di oggetti nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) per addestrare il rilevatore di oggetti sulle immagini taggate.

    Ti verrà chiesto di scegliere il tipo di training. Seleziona **Training rapido**.

Il rilevatore di oggetti verrà quindi addestrato. Il training richiederà alcuni minuti.

## Testare il rilevatore di oggetti

Una volta addestrato, puoi testare il rilevatore di oggetti fornendogli nuove immagini in cui rilevare gli oggetti.

### Attività: testare il rilevatore di oggetti

1. Usa il pulsante **Test rapido** per caricare le immagini di test e verificare che gli oggetti vengano rilevati. Usa le immagini di test create in precedenza, non quelle usate per il training.

    ![3 lattine di concentrato di pomodoro rilevate con probabilità del 38%, 35,5% e 34,6%](../../../../../translated_images/it/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Prova tutte le immagini di test che hai a disposizione e osserva le probabilità.

## Riaddestrare il rilevatore di oggetti

Quando testi il rilevatore di oggetti, potrebbe non fornire i risultati che ti aspetti, proprio come accadeva con i classificatori di immagini nel progetto precedente. Puoi migliorarlo riaddestrandolo con le immagini che classifica in modo errato.

Ogni volta che fai una previsione usando l’opzione Test rapido, l’immagine e i risultati vengono salvati. Puoi usare queste immagini per riaddestrare il modello.

1. Usa la scheda **Previsioni** per trovare le immagini che hai usato per i test

1. Conferma i rilevamenti corretti, elimina quelli errati e aggiungi gli oggetti mancanti.

1. Riaddestra e testa di nuovo il modello.

---

## 🚀 Sfida

Cosa succederebbe se usassi il rilevatore di oggetti con articoli dall’aspetto simile, come lattine della stessa marca di concentrato di pomodoro e di pomodori tritati?

Se hai articoli dall’aspetto simile, prova ad aggiungerne le immagini al rilevatore di oggetti.

## Quiz dopo la lezione

[Quiz dopo la lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Ripasso e studio autonomo

* Durante l’addestramento del rilevatore di oggetti avrai visto i valori di *Precision*, *Recall*, e *mAP* che valutano il modello creato. Approfondisci il significato di questi valori consultando la sezione [Valutare il rilevatore della guida rapida Creare un rilevatore di oggetti nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Scopri di più sul rilevamento di oggetti nella [pagina sul rilevamento di oggetti di Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Compito

[Confrontare i domini](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->