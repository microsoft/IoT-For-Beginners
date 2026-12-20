# Addestrare un rilevatore della qualità della frutta

![Panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-15.843d21afdc6fb2bb.webp)

> Appunti illustrati di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per ingrandirla.

Questo video offre una panoramica del servizio Azure Custom Vision, che verrà trattato in questa lezione.

[![Custom Vision – Il machine learning reso semplice | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Fai clic sull'immagine qui sopra per guardare il video

## Quiz preliminare

[Quiz preliminare](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introduzione

La recente crescita dell'intelligenza artificiale (IA) e del machine learning (ML) offre agli sviluppatori di oggi un'ampia gamma di funzionalità. I modelli di ML possono essere addestrati a riconoscere diversi elementi nelle immagini, inclusa la frutta acerba, e possono essere utilizzati nei dispositivi IoT per aiutare a selezionare i prodotti agricoli durante la raccolta o nelle fasi di lavorazione in fabbriche e magazzini.

In questa lezione scoprirai la classificazione delle immagini, ovvero l'uso di modelli di ML per distinguere immagini di elementi diversi. Imparerai ad addestrare un classificatore di immagini per distinguere la frutta di buona qualità da quella di qualità scadente, troppo acerba o troppo matura, ammaccata o marcia.

In questa lezione tratteremo:

* [Usare IA e ML per selezionare gli alimenti](#using-ai-and-ml-to-sort-food)
* [Classificazione delle immagini tramite machine learning](#image-classification-via-machine-learning)
* [Addestrare un classificatore di immagini](#train-an-image-classifier)
* [Testare il classificatore di immagini](#test-your-image-classifier)
* [Addestrare nuovamente il classificatore di immagini](#retrain-your-image-classifier)

## Usare IA e ML per selezionare gli alimenti

Nutrire la popolazione mondiale è difficile, soprattutto a un prezzo che renda il cibo accessibile a tutti. Uno dei costi maggiori è la manodopera, quindi gli agricoltori si affidano sempre più all'automazione e a strumenti come l'IoT per ridurre i costi del lavoro. La raccolta manuale richiede molto lavoro (e spesso è un'attività estremamente faticosa), e viene sostituita dai macchinari, soprattutto nei Paesi più ricchi. Nonostante il risparmio sui costi ottenuto usando macchinari per la raccolta, c'è un inconveniente: non è possibile selezionare i prodotti mentre vengono raccolti.

Non tutte le colture maturano in modo uniforme. I pomodori, per esempio, possono avere ancora alcuni frutti verdi sulla pianta quando la maggior parte è pronta per la raccolta. Anche se raccoglierli troppo presto è uno spreco, per l'agricoltore è più economico e facile raccogliere tutto con i macchinari e smaltire in seguito i prodotti acerbi.

✅ Dai un'occhiata a diversi tipi di frutta o verdura, che crescano nei campi vicino a te o nel tuo orto, oppure che siano in vendita nei negozi. Hanno tutte lo stesso grado di maturazione o noti delle differenze?

Con l'avvento della raccolta automatizzata, la selezione dei prodotti è passata dai campi alla fabbrica. Gli alimenti venivano trasportati su lunghi nastri trasportatori, mentre squadre di persone li esaminavano e rimuovevano quelli che non raggiungevano gli standard di qualità richiesti. I macchinari avevano reso meno costosa la raccolta, ma la selezione manuale degli alimenti comportava ancora dei costi.

![Se viene rilevato un pomodoro rosso, prosegue il suo percorso senza interruzioni. Se viene rilevato un pomodoro verde, una leva lo spinge in un cestino dei rifiuti](../../../../../translated_images/it/optical-tomato-sorting.61aa134bdda4e5b1.webp)

La fase successiva è stata l'uso di macchine per la selezione, integrate nella mietitrice o negli impianti di lavorazione. La prima generazione di queste macchine utilizzava sensori ottici per rilevare i colori e controllava degli attuatori che spingevano i pomodori verdi in un cestino dei rifiuti usando leve o getti d'aria, mentre quelli rossi proseguivano lungo una rete di nastri trasportatori.

In questo video, mentre i pomodori cadono da un nastro trasportatore a un altro, quelli verdi vengono rilevati e spinti in un contenitore tramite leve.

✅ Quali condizioni dovrebbe avere una fabbrica o un campo affinché questi sensori ottici funzionino correttamente?

Le più recenti evoluzioni di queste macchine per la selezione sfruttano l'IA e il ML, utilizzando modelli addestrati a distinguere i prodotti di buona qualità da quelli di qualità scadente, non solo in base a differenze di colore evidenti, come tra pomodori verdi e rossi, ma anche in base a differenze più sottili nell'aspetto, che possono indicare malattie o ammaccature.

## Classificazione delle immagini tramite machine learning

La programmazione tradizionale consiste nel prendere dei dati, applicare loro un algoritmo e ottenere un risultato. Per esempio, nel progetto precedente hai preso le coordinate GPS e una geofence, hai applicato un algoritmo fornito da Azure Maps e hai ottenuto come risultato l'indicazione se il punto si trovava all'interno o all'esterno della geofence. Inserisci più dati e ottieni più risultati.

![Con lo sviluppo tradizionale si prendono un input e un algoritmo per ottenere un output. Il machine learning usa dati di input e di output per addestrare un modello, che può quindi elaborare nuovi dati di input per generare nuovi output](../../../../../translated_images/it/traditional-vs-ml.5c20c169621fa539.webp)

Il machine learning ribalta questo processo: si parte dai dati e dagli output noti e l'algoritmo di machine learning apprende dai dati. È quindi possibile prendere l'algoritmo addestrato, chiamato *modello di machine learning* o *modello*, e inserire nuovi dati per ottenere nuovi output.

> 🎓 Il processo attraverso cui un algoritmo di machine learning apprende dai dati si chiama *addestramento*. Gli input e gli output noti sono chiamati *dati di addestramento*.

Per esempio, potresti fornire al modello milioni di immagini di banane acerbe come dati di input per l'addestramento, impostando l'output di addestramento su `unripe`, e milioni di immagini di banane mature come dati di addestramento, impostando l'output su `ripe`. L'algoritmo di ML creerà quindi un modello basato su questi dati. A questo punto, puoi fornire al modello una nuova immagine di una banana e il modello farà una previsione per stabilire se la banana nell'immagine è matura o acerba.

> 🎓 I risultati dei modelli di ML sono chiamati *previsioni*

![Due banane: una matura, con una previsione del 99,7% di probabilità che sia matura e dello 0,3% che sia acerba; una acerba, con una previsione dell'1,4% di probabilità che sia matura e del 98,6% che sia acerba](../../../../../translated_images/it/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

I modelli di ML non forniscono una risposta binaria, ma delle probabilità. Per esempio, a un modello potrebbe essere fornita un'immagine di una banana e il modello potrebbe prevedere che sia `ripe` al 99,7% e `unripe` allo 0,3%. Il tuo codice sceglierebbe quindi la previsione migliore e stabilirebbe che la banana è matura.

Il modello di ML usato per rilevare immagini come questa è chiamato *classificatore di immagini* : gli vengono fornite immagini etichettate e poi classifica le nuove immagini in base a queste etichette.

> 💁 Questa è una semplificazione eccessiva: esistono molti altri modi per addestrare i modelli che non richiedono sempre output etichettati, come l'apprendimento non supervisionato. Se vuoi saperne di più sul ML, dai un'occhiata a [ML for beginners, un corso sul machine learning composto da 24 lezioni](https://aka.ms/ML-beginners).

## Addestrare un classificatore di immagini

Per addestrare correttamente un classificatore di immagini servono milioni di immagini. A quanto pare, una volta addestrato un classificatore di immagini su milioni o miliardi di immagini diverse, è possibile riutilizzarlo e addestrarlo nuovamente usando un piccolo insieme di immagini, ottenendo ottimi risultati grazie a un processo chiamato *apprendimento per trasferimento*.

> 🎓 L'apprendimento per trasferimento consiste nel trasferire l'apprendimento da un modello di ML esistente a un nuovo modello basato su nuovi dati.

Una volta addestrato su un'ampia varietà di immagini, un classificatore di immagini è molto efficace nel riconoscere forme, colori e motivi. L'apprendimento per trasferimento consente al modello di sfruttare ciò che ha già imparato a riconoscere nelle parti delle immagini e di usare queste conoscenze per riconoscere nuove immagini.

![Una volta riconosciute le forme, le si può disporre in configurazioni diverse per creare una barca o un gatto](../../../../../translated_images/it/shapes-to-images.1a309f0ea88dd66f.webp)

Puoi immaginare questo processo come un libro di forme per bambini: una volta imparato a riconoscere un semicerchio, un rettangolo e un triangolo, puoi riconoscere una barca a vela o un gatto, a seconda di come sono disposte queste forme. Il classificatore di immagini è in grado di riconoscere le forme e l'apprendimento per trasferimento gli insegna quali combinazioni formano una barca, un gatto o una banana matura.

Esiste un'ampia gamma di strumenti che possono aiutarti, inclusi servizi basati sul cloud che consentono di addestrare il modello e poi usarlo tramite API Web.

> 💁 L'addestramento di questi modelli richiede molta potenza di calcolo, solitamente fornita da unità di elaborazione grafica, o GPU. Lo stesso hardware specializzato che fa apparire straordinari i giochi sulla tua Xbox può essere usato anche per addestrare modelli di machine learning. Usando il cloud, puoi noleggiare per il tempo necessario computer potenti dotati di GPU, ottenendo la potenza di calcolo di cui hai bisogno.

## Custom Vision

Custom Vision è uno strumento basato sul cloud per addestrare classificatori di immagini. Consente di addestrare un classificatore usando solo un piccolo numero di immagini. Puoi caricare le immagini tramite un portale Web, un'API Web o un SDK e assegnare a ogni immagine un *tag* che ne indica la classificazione. Poi puoi addestrare il modello e testarne le prestazioni. Una volta soddisfatto del modello, puoi pubblicarne le versioni, che saranno accessibili tramite un'API Web o un SDK.

![Il logo di Azure Custom Vision](../../../../../translated_images/it/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Puoi addestrare un modello di Custom Vision con appena 5 immagini per classificazione, ma averne di più è meglio. Puoi ottenere risultati migliori con almeno 30 immagini.

Custom Vision fa parte di una serie di strumenti di IA di Microsoft chiamata Cognitive Services. Questi strumenti di IA possono essere usati senza alcun addestramento o con una quantità ridotta di addestramento. Includono il riconoscimento e la traduzione del parlato, la comprensione del linguaggio e l'analisi delle immagini. Sono disponibili come servizi in Azure anche con un piano gratuito.

> 💁 Il piano gratuito è più che sufficiente per creare un modello, addestrarlo e poi usarlo per lo sviluppo. Puoi consultare i limiti del piano gratuito nella [pagina Limiti e quote di Custom Vision nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Attività: creare una risorsa di Servizi cognitivi

Per usare Custom Vision, devi prima creare due risorse di Servizi cognitivi in Azure usando l'interfaccia della riga di comando di Azure (Azure CLI): una per l'addestramento di Custom Vision e una per le relative previsioni.

1. Crea un gruppo di risorse per questo progetto chiamato `fruit-quality-detector`

1. Usa il comando seguente per creare una risorsa gratuita per l'addestramento di Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Sostituisci `<location>` con l'area geografica usata per creare il gruppo di risorse.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Usa `S0` sku se hai già un account gratuito per uno qualsiasi dei Servizi cognitivi.

1. Usa il comando seguente per creare una risorsa gratuita per le previsioni di Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Sostituisci `<location>` con l'area geografica usata per creare il gruppo di risorse.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Attività: creare un progetto di classificazione delle immagini

1. Apri il portale di Custom Vision all'indirizzo [CustomVision.ai](https://customvision.ai)e accedi con l'account Microsoft che hai usato per il tuo account Azure.

1. Segui la sezione [Creare un nuovo progetto della guida introduttiva alla creazione di un classificatore nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) per creare un nuovo progetto di Custom Vision. L'interfaccia utente potrebbe cambiare; questa documentazione è sempre il riferimento più aggiornato.

    Chiama il progetto `fruit-quality-detector`.

    Quando crei il progetto, assicurati di usare la `fruit-quality-detector-training` risorsa che hai creato in precedenza. Scegli un *Classificazione* come tipo di progetto, *Multiclasse* come tipo di classificazione e *Alimenti* come dominio.

    ![Le impostazioni del progetto di Custom Vision: nome fruit-quality-detector, nessuna descrizione, risorsa fruit-quality-detector-training, tipo di progetto classificazione, tipo di classificazione multiclasse e dominio alimenti](../../../../../translated_images/it/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Dedica un po' di tempo a esplorare l'interfaccia utente di Custom Vision per il tuo classificatore di immagini.

### Attività: addestrare il progetto di classificazione delle immagini

Per addestrare un classificatore di immagini, avrai bisogno di più immagini di frutta, sia di buona che di cattiva qualità, da etichettare come buone o cattive, per esempio una banana matura e una troppo matura.

> 💁 Questi classificatori possono classificare immagini di qualsiasi cosa, quindi se non hai a disposizione frutta di qualità diversa, puoi usare due tipi di frutta diversi, oppure gatti e cani!

Idealmente, ogni immagine dovrebbe mostrare solo il frutto, con uno sfondo uniforme oppure con una grande varietà di sfondi. Assicurati che sullo sfondo non ci sia nulla che sia specifico della frutta matura o acerba.

> 💁 È importante evitare sfondi specifici o elementi specifici non correlati a ciò che viene classificato da ciascun tag; altrimenti, il classificatore potrebbe basare la classificazione solo sullo sfondo. Un classificatore per il cancro della pelle era stato addestrato su nei normali e cancerosi, ma in tutte le immagini dei nei cancerosi era presente un righello per misurarne le dimensioni. È emerso che il classificatore era accurato quasi al 100% nell'identificare i righelli nelle immagini, non i nei cancerosi.

I classificatori di immagini funzionano a risoluzioni molto basse. Ad esempio, Custom Vision può acquisire immagini di training e di previsione fino a 10240x10240, ma addestra ed esegue il modello su immagini di 227x227. Le immagini più grandi vengono ridotte a queste dimensioni, quindi assicurati che l'oggetto da classificare occupi una porzione significativa dell'immagine; altrimenti potrebbe risultare troppo piccolo nell'immagine ridotta usata dal classificatore.

1. Raccogli immagini per il tuo classificatore. Per addestrarlo ti serviranno almeno 5 immagini per ogni etichetta, ma più immagini ci sono, meglio è. Ti serviranno anche alcune immagini aggiuntive per testare il classificatore. Le immagini dovrebbero essere tutte diverse e raffigurare lo stesso oggetto. Ad esempio:

    * Usando 2 banane mature, scatta alcune foto di ciascuna da angolazioni diverse, scattandone almeno 7 (5 per il training, 2 per il test), ma idealmente anche di più.

        ![Foto di 2 banane diverse](../../../../../translated_images/it/banana-training-images.530eb203346d73bc.webp)

    * Ripeti lo stesso procedimento usando 2 banane acerbe

    Dovresti avere almeno 10 immagini di training, di cui almeno 5 mature e 5 acerbe, e 4 immagini di test: 2 mature e 2 acerbe. Le immagini dovrebbero essere in formato png o jpeg e avere una dimensione inferiore a 6 MB. Se, ad esempio, le crei con un iPhone, potrebbero essere immagini HEIC ad alta risoluzione, quindi dovrai convertirle ed eventualmente ridimensionarle. Più immagini ci sono, meglio è; dovresti avere un numero simile di immagini di banane mature e acerbe.

    Se non hai frutta sia matura che acerba, puoi usare frutti diversi oppure due oggetti qualsiasi che hai a disposizione. Puoi anche trovare alcune immagini di esempio nella [cartella delle immagini](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) di banane mature e acerbe che puoi usare.

1. Segui la sezione [Caricare e contrassegnare le immagini della guida introduttiva alla creazione di un classificatore nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) per caricare le immagini di training. Contrassegna la frutta matura come `ripe`, e quella acerba come `unripe`.

    ![Le finestre di dialogo di caricamento mostrano il caricamento delle foto di banane mature e acerbe](../../../../../translated_images/it/image-upload-bananas.0751639f3815e0ec.webp)

1. Segui la sezione [Addestrare il classificatore della guida introduttiva alla creazione di un classificatore nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) per addestrare il classificatore di immagini con le immagini caricate.

    Ti verrà chiesto di scegliere il tipo di training. Seleziona **Training rapido**.

Il classificatore verrà quindi addestrato. Il completamento del training richiederà alcuni minuti.

> 🍌 Se decidi di mangiare la frutta mentre il classificatore è in fase di training, assicurati prima di avere abbastanza immagini per il test!

## Testare il classificatore di immagini

Una volta addestrato il classificatore, puoi testarlo fornendogli una nuova immagine da classificare.

### Attività: testa il tuo classificatore di immagini

1. Segui la documentazione [Testare il modello nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) per testare il classificatore di immagini. Usa le immagini di test che hai creato prima, non quelle usate per il training.

    ![Una banana acerba classificata come acerba con una probabilità del 98,9% e come matura con una probabilità dell'1,1%](../../../../../translated_images/it/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Prova tutte le immagini di test a tua disposizione e osserva le probabilità.

## Addestrare di nuovo il classificatore di immagini

Quando testi il classificatore, i risultati potrebbero non essere quelli che ti aspetti. I classificatori di immagini usano l'apprendimento automatico per fare previsioni sul contenuto di un'immagine, basandosi sulla probabilità che determinate caratteristiche dell'immagine corrispondano a una specifica etichetta. Non capiscono cosa c'è nell'immagine: non sanno cos'è una banana né cosa la distingue da una barca. Puoi migliorare il classificatore addestrandolo di nuovo con le immagini che classifica in modo errato.

Ogni volta che fai una previsione usando l'opzione di test rapido, l'immagine e i risultati vengono salvati. Puoi usare queste immagini per addestrare di nuovo il modello.

### Attività: addestra di nuovo il classificatore di immagini

1. Segui la documentazione [Usare l'immagine prevista per il training nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) per addestrare di nuovo il modello, usando l'etichetta corretta per ogni immagine.

1. Dopo aver addestrato di nuovo il modello, testalo con nuove immagini.

---

## 🚀 Sfida

Cosa pensi che succederebbe se usassi l'immagine di una fragola con un modello addestrato sulle banane, oppure l'immagine di una banana gonfiabile, di una persona in costume da banana o persino di un personaggio dei cartoni animati giallo, come uno dei Simpson?

Prova e osserva quali previsioni vengono fatte. Puoi trovare immagini da provare usando [Ricerca immagini Bing](https://www.bing.com/images/trending).

## Quiz post-lezione

[Quiz post-lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Ripasso e studio autonomo

* Quando hai addestrato il classificatore, avrai visto i valori di *Precisione*, *Richiamo*, e *AP* che valutano il modello creato. Approfondisci il significato di questi valori consultando [la sezione Valutare il classificatore della guida introduttiva alla creazione di un classificatore nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Approfondisci come migliorare il classificatore consultando [Come migliorare il modello Custom Vision nella documentazione Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Compito

[Addestra il classificatore per riconoscere più tipi di frutta e verdura](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->