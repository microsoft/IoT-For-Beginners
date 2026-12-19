# Controllare le scorte da un dispositivo IoT

![Una panoramica illustrata di questa lezione](../../../../../translated_images/it/lesson-20.0211df9551a8abb3.webp)

> Illustrazione di [Nitya Narasimhan](https://github.com/nitya). Fai clic sull'immagine per ingrandirla.

## Quiz prima della lezione

[Quiz prima della lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introduzione

Nella lezione precedente hai imparato i diversi usi del rilevamento degli oggetti nel commercio al dettaglio. Hai anche imparato ad addestrare un rilevatore di oggetti per identificare le scorte. In questa lezione imparerai a usare il rilevatore di oggetti dal tuo dispositivo IoT per contare le scorte.

In questa lezione tratteremo:

* [Conteggio delle scorte](#stock-counting)
* [Chiamare il rilevatore di oggetti dal dispositivo IoT](#call-your-object-detector-from-your-iot-device)
* [Riquadri di delimitazione](#bounding-boxes)
* [Riaddestrare il modello](#retrain-the-model)
* [Contare le scorte](#count-stock)

> 🗑 Questa è l'ultima lezione di questo progetto: dopo averla completata e aver svolto l'attività, non dimenticare di eliminare i servizi cloud. Ti serviranno per completare l'attività, quindi assicurati di farlo prima.
>
> Se necessario, consulta [la guida per ripulire il progetto](../../../clean-up.md) per sapere come procedere.

## Conteggio delle scorte

I rilevatori di oggetti possono essere usati per controllare le scorte, contando i prodotti o verificando che si trovino nel posto previsto. I dispositivi IoT dotati di telecamere possono essere installati in tutto il negozio per monitorare le scorte, a partire dai punti critici in cui è importante rifornire i prodotti, ad esempio le aree in cui sono esposti pochi articoli di valore elevato.

Ad esempio, se una telecamera è puntata verso uno scaffale che può contenere 8 lattine di concentrato di pomodoro e un rilevatore di oggetti ne rileva solo 7, significa che ne manca una e che lo scaffale deve essere rifornito.

![7 lattine di concentrato di pomodoro su uno scaffale, 4 nella fila superiore e 3 sotto](../../../../../translated_images/it/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Nell'immagine qui sopra, un rilevatore di oggetti ha individuato 7 lattine di concentrato di pomodoro su uno scaffale che può contenerne 8. Il dispositivo IoT può inviare una notifica che segnala la necessità di rifornire lo scaffale e persino indicare la posizione dell'articolo mancante: un dato importante se si usano robot per rifornire gli scaffali.

> 💁 A seconda del negozio e della popolarità dell'articolo, probabilmente non si procederebbe al rifornimento se mancasse una sola lattina. Dovresti creare un algoritmo che stabilisca quando rifornire in base ai tuoi prodotti, ai clienti e ad altri criteri.

✅ In quali altri scenari potresti combinare il rilevamento degli oggetti e i robot?

A volte sugli scaffali possono trovarsi prodotti sbagliati. Può trattarsi di un errore umano durante il rifornimento oppure di clienti che cambiano idea su un acquisto e rimettono un articolo nel primo spazio libero. Se si tratta di un prodotto non deperibile, come una conserva, è solo un inconveniente. Se invece è un prodotto deperibile, come un alimento surgelato o refrigerato, potrebbe non essere più vendibile, perché potrebbe essere impossibile sapere per quanto tempo è rimasto fuori dal congelatore.

Il rilevamento degli oggetti può essere usato per individuare gli articoli fuori posto e avvisare una persona o un robot, che potrà rimetterli al loro posto non appena vengono rilevati.

![Una lattina di mais baby fuori posto sullo scaffale del concentrato di pomodoro](../../../../../translated_images/it/stock-rogue-corn.be1f3ada8c457854.webp)

Nell'immagine qui sopra, una lattina di mais baby è stata messa sullo scaffale accanto al concentrato di pomodoro. Il rilevatore di oggetti l'ha individuata, permettendo al dispositivo IoT di avvisare una persona o un robot affinché riporti la lattina nella posizione corretta.

## Chiamare il rilevatore di oggetti dal dispositivo IoT

È possibile chiamare dal dispositivo IoT il rilevatore di oggetti addestrato nella lezione precedente.

### Attività: pubblicare un'iterazione del rilevatore di oggetti

Le iterazioni vengono pubblicate dal portale Custom Vision.

1. Apri il portale Custom Vision all'indirizzo [CustomVision.ai](https://customvision.ai) e accedi se non l'hai già fatto. Poi apri il tuo `stock-detector` progetto.

1. Seleziona la scheda **Prestazioni** tra le opzioni in alto

1. Seleziona l'iterazione più recente dall'elenco *Iterazioni* sul lato

1. Seleziona il pulsante **Pubblica** dell'iterazione

    ![Il pulsante Pubblica](../../../../../translated_images/it/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Nella finestra di dialogo *Pubblica modello* , imposta la *risorsa di previsione* sulla `stock-detector-prediction` risorsa che hai creato nella lezione precedente. Lascia invariato il nome `Iteration2`e seleziona il pulsante **Pubblica** .

1. Dopo la pubblicazione, seleziona il pulsante **URL di previsione** . Verranno mostrati i dettagli dell'API di previsione, che ti serviranno per chiamare il modello dal dispositivo IoT. La sezione in basso è denominata *Se hai un file immagine*, ed è questa l'opzione che ti serve. Copia l'URL visualizzato, che sarà simile a:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    dove `<location>` sarà la località che hai usato quando hai creato la risorsa Custom Vision e `<id>` sarà un ID lungo composto da lettere e numeri.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/it/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Quando viene pubblicata una nuova iterazione, questa ha un nome diverso. Come pensi di poter cambiare l'iterazione usata da un dispositivo IoT?

### Attività: chiamare il rilevatore di oggetti dal dispositivo IoT

Segui la guida pertinente qui sotto per usare il rilevatore di oggetti dal tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo virtuale](single-board-computer-object-detector.md)

## Riquadri di delimitazione

Quando usi il rilevatore di oggetti, ottieni non solo gli oggetti rilevati con le relative etichette e probabilità, ma anche i riquadri di delimitazione degli oggetti. Questi definiscono la posizione in cui il rilevatore ha individuato l'oggetto con la probabilità specificata.

> 💁 Un riquadro di delimitazione è un riquadro che definisce l'area contenente l'oggetto rilevato, ovvero i confini dell'oggetto.

I risultati di una previsione nella scheda **Previsioni** di Custom Vision mostrano i riquadri di delimitazione disegnati sull'immagine inviata per la previsione.

![4 lattine di concentrato di pomodoro su uno scaffale, con le previsioni per i 4 rilevamenti: 35,8%, 33,5%, 25,7% e 16,6%](../../../../../translated_images/it/custom-vision-stock-prediction.942266ab1bcca341.webp)

Nell'immagine qui sopra sono state rilevate 4 lattine di concentrato di pomodoro. Nei risultati, su ogni oggetto rilevato nell'immagine è sovrapposto un quadrato rosso, che indica il riquadro di delimitazione dell'oggetto.

✅ Apri le previsioni in Custom Vision e osserva i riquadri di delimitazione.

I riquadri di delimitazione sono definiti da 4 valori: alto, sinistra, altezza e larghezza. Questi valori sono compresi tra 0 e 1 e rappresentano le posizioni come percentuale delle dimensioni dell'immagine. L'origine (la posizione 0,0) si trova nell'angolo superiore sinistro dell'immagine; quindi il valore superiore è la distanza dal bordo superiore e il bordo inferiore del riquadro di delimitazione si trova alla distanza data dalla somma del valore superiore e dell'altezza.

![Un riquadro di delimitazione intorno a una lattina di concentrato di pomodoro](../../../../../translated_images/it/bounding-box.1420a7ea0d3d15f7.webp)

L'immagine qui sopra è larga 600 pixel e alta 800 pixel. Il riquadro di delimitazione inizia a 320 pixel dal bordo superiore, quindi la coordinata superiore è 0,4 (800 x 0,4 = 320). Dal bordo sinistro, il riquadro inizia a 240 pixel, quindi la coordinata sinistra è 0,4 (600 x 0,4 = 240). L'altezza del riquadro di delimitazione è di 240 pixel, quindi il valore dell'altezza è 0,3 (800 x 0,3 = 240). La larghezza del riquadro di delimitazione è di 120 pixel, quindi il valore della larghezza è 0,2 (600 x 0,2 = 120).

| Coordinata | Valore |
| ---------- | ----: |
| Alto        | 0.4   |
| Sinistra       | 0.4   |
| Altezza     | 0.3   |
| Larghezza      | 0.2   |

L'uso di valori percentuali compresi tra 0 e 1 significa che, indipendentemente dalle dimensioni a cui viene ridimensionata l'immagine, il riquadro di delimitazione inizia a 0,4 della larghezza e dell'altezza e misura 0,3 dell'altezza e 0,2 della larghezza.

Puoi combinare i riquadri di delimitazione con le probabilità per valutare l'accuratezza di un rilevamento. Ad esempio, un rilevatore di oggetti può individuare più oggetti sovrapposti, per esempio una lattina all'interno di un'altra. Il tuo codice può esaminare i riquadri di delimitazione, riconoscere che ciò è impossibile e ignorare gli oggetti che si sovrappongono in modo significativo ad altri oggetti.

![Due riquadri di delimitazione sovrapposti su una lattina di concentrato di pomodoro](../../../../../translated_images/it/overlap-object-detection.d431e03cae75072a.webp)

Nell'esempio qui sopra, un riquadro di delimitazione indica una lattina di concentrato di pomodoro prevista con una probabilità del 78,3%. Un secondo riquadro di delimitazione è leggermente più piccolo e si trova all'interno del primo, con una probabilità del 64,3%. Il codice può controllare i riquadri di delimitazione, rilevare che si sovrappongono completamente e ignorare quello con la probabilità più bassa, perché è impossibile che una lattina si trovi dentro un'altra.

✅ Ti viene in mente una situazione in cui è corretto rilevare un oggetto all'interno di un altro?

## Riaddestrare il modello

Come per il classificatore di immagini, puoi riaddestrare il modello usando i dati acquisiti dal dispositivo IoT. L'uso di questi dati del mondo reale assicurerà che il modello funzioni bene quando viene utilizzato dal dispositivo IoT.

A differenza del classificatore di immagini, non puoi limitarti ad assegnare un'etichetta all'immagine. Devi invece controllare ogni riquadro di delimitazione rilevato dal modello. Se il riquadro circonda l'oggetto sbagliato, va eliminato; se si trova nella posizione sbagliata, va corretto.

### Attività: riaddestrare il modello

1. Assicurati di aver acquisito una serie di immagini usando il dispositivo IoT.

1. Nella scheda **Previsioni** , seleziona un'immagine. Vedrai dei riquadri rossi che indicano i riquadri di delimitazione degli oggetti rilevati.

1. Esamina ogni riquadro di delimitazione. Selezionalo per visualizzare un pop-up con l'etichetta. Se necessario, usa le maniglie agli angoli del riquadro per regolarne le dimensioni. Se l'etichetta è errata, rimuovila con il pulsante **X** e aggiungi l'etichetta corretta. Se il riquadro di delimitazione non contiene un oggetto, eliminalo con il pulsante del cestino.

1. Al termine, chiudi l'editor e l'immagine passerà dalla scheda **Previsioni** alla scheda **Immagini di training** . Ripeti la procedura per tutte le previsioni.

1. Usa il pulsante **Addestra** per riaddestrare il modello. Una volta completato l'addestramento, pubblica l'iterazione e aggiorna il dispositivo IoT affinché usi l'URL della nuova iterazione.

1. Distribuisci di nuovo il codice e testa il dispositivo IoT.

## Contare le scorte

Combinando il numero di oggetti rilevati con i riquadri di delimitazione, puoi contare le scorte su uno scaffale.

### Attività: contare le scorte

Segui la guida pertinente qui sotto per contare le scorte usando i risultati del rilevatore di oggetti sul tuo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Computer a scheda singola - Raspberry Pi/Dispositivo virtuale](single-board-computer-count-stock.md)

---

## 🚀 Sfida

Riesci a rilevare i prodotti sbagliati? Addestra il modello su più oggetti, poi aggiorna l'app affinché ti avvisi se viene rilevato un prodotto sbagliato.

Puoi anche spingerti oltre e rilevare i prodotti affiancati sullo stesso scaffale, individuando se qualcosa è stato messo nel posto sbagliato impostando dei limiti sui riquadri di delimitazione.

## Quiz dopo la lezione

[Quiz dopo la lezione](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Ripasso e studio autonomo

* Scopri di più su come progettare un sistema end-to-end per il rilevamento delle scorte nella [guida al pattern per il rilevamento dei prodotti esauriti all'edge su Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Scopri altri modi per creare soluzioni end-to-end per il commercio al dettaglio, combinando vari servizi IoT e cloud, guardando questo video [Dietro le quinte di una soluzione per il commercio al dettaglio - Hands On! su YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Compito

[Usa il rilevatore di oggetti all'edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->