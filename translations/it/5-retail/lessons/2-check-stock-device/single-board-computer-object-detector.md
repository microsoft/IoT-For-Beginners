# Richiamare il rilevatore di oggetti dal dispositivo IoT - Hardware IoT virtuale e Raspberry Pi

Una volta pubblicato, il rilevatore di oggetti può essere utilizzato dal dispositivo IoT.

## Copiare il progetto del classificatore di immagini

La maggior parte del rilevatore di scorte è uguale al classificatore di immagini creato in una lezione precedente.

### Attività - copiare il progetto del classificatore di immagini

1. Crea una cartella chiamata `stock-counter` sul computer se usi un dispositivo IoT virtuale, oppure sul Raspberry Pi. Se usi un dispositivo IoT virtuale, assicurati di configurare un ambiente virtuale.

1. Configura l’hardware della fotocamera.

    * Se usi un Raspberry Pi, dovrai installare la PiCamera. Potresti anche voler fissare la fotocamera in una posizione stabile, ad esempio facendo passare il cavo sopra una scatola o una lattina, oppure fissando la fotocamera a una scatola con del nastro biadesivo.
    * Se usi un dispositivo IoT virtuale, dovrai installare CounterFit e lo shim CounterFit PyCamera. Se intendi usare immagini fisse, acquisisci alcune immagini che il rilevatore di oggetti non ha ancora visto; se intendi usare la webcam, assicurati che sia posizionata in modo da poter vedere le scorte da rilevare.

1. Ripeti i passaggi della [lezione 2 del progetto di produzione](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) per acquisire immagini dalla fotocamera.

1. Ripeti i passaggi della [lezione 2 del progetto di produzione](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) per richiamare il classificatore di immagini. La maggior parte di questo codice verrà riutilizzata per rilevare gli oggetti.

## Modificare il codice da classificatore a rilevatore di immagini

Il codice usato per classificare le immagini è molto simile a quello per rilevare gli oggetti. La differenza principale riguarda il metodo chiamato nell’SDK di Custom Vision e i risultati della chiamata.

### Attività - modificare il codice da classificatore a rilevatore di immagini

1. Elimina le tre righe di codice che classificano l’immagine ed elaborano le predizioni:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Rimuovi queste tre righe.

1. Aggiungi il codice seguente per rilevare gli oggetti nell’immagine:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Questo codice chiama il `detect_image` metodo sul predittore per eseguire il rilevatore di oggetti. Quindi raccoglie tutte le predizioni con una probabilità superiore a una soglia e le stampa nella console.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Esegui questo codice: acquisirà un’immagine, la invierà al rilevatore di oggetti e stamperà gli oggetti rilevati. Se usi un dispositivo IoT virtuale, assicurati di avere impostato un’immagine appropriata in CounterFit oppure di aver selezionato la tua webcam. Se usi un Raspberry Pi, assicurati che la fotocamera sia rivolta verso gli oggetti su uno scaffale.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Potrebbe essere necessario modificare `threshold` impostandolo su un valore appropriato per le tue immagini.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/it/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Puoi trovare questo codice nella cartella [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) oppure [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Il programma per contare le scorte ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->