# Chiama il tuo rilevatore di oggetti dal dispositivo IoT - Wio Terminal

Dopo aver pubblicato il rilevatore di oggetti, puoi utilizzarlo dal tuo dispositivo IoT.

## Copia il progetto del classificatore di immagini

La maggior parte del rilevatore di scorte è uguale al classificatore di immagini che hai creato in una lezione precedente.

### Attività - copia il progetto del classificatore di immagini

1. Collega la tua ArduCam al tuo Wio Terminal seguendo i passaggi di [lezione 2 del progetto di produzione](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Potresti anche voler fissare la fotocamera in una posizione, ad esempio facendo passare il cavo sopra una scatola o una lattina oppure fissando la fotocamera a una scatola con del nastro biadesivo.

1. Crea un nuovo progetto Wio Terminal usando PlatformIO. Chiama questo progetto `stock-counter`.

1. Ripeti i passaggi della [lezione 2 del progetto di produzione](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) per acquisire immagini dalla fotocamera.

1. Ripeti i passaggi della [lezione 2 del progetto di produzione](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) per richiamare il classificatore di immagini. La maggior parte di questo codice verrà riutilizzata per rilevare oggetti.

## Modifica il codice da classificatore a rilevatore di immagini

Il codice usato per classificare le immagini è molto simile a quello per rilevare gli oggetti. La differenza principale è l'URL chiamato, che hai ottenuto da Custom Vision, e i risultati della chiamata.

### Attività - modifica il codice da classificatore a rilevatore di immagini

1. Aggiungi la seguente direttiva include all'inizio del `main.cpp` file:

    ```cpp
    #include <vector>
    ```

1. Rinomina la `classifyImage` funzione in `detectStock`, sia il nome della funzione sia la chiamata nella `buttonPressed` funzione.

1. Sopra la `detectStock` funzione, dichiara una soglia per filtrare i rilevamenti con una probabilità bassa:

    ```cpp
    const float threshold = 0.3f;
    ```

    A differenza di un classificatore di immagini, che restituisce un solo risultato per tag, il rilevatore di oggetti restituisce più risultati; quindi, quelli con una probabilità bassa devono essere filtrati.

1. Sopra la `detectStock` funzione, dichiara una funzione per elaborare le previsioni:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Questa funzione prende un elenco di previsioni e le stampa sul monitor seriale.

1. Nella `detectStock` funzione, sostituisci il contenuto del `for` ciclo che scorre le previsioni con il seguente:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Questo ciclo scorre le previsioni e confronta la probabilità con la soglia. Tutte le previsioni con una probabilità superiore alla soglia vengono aggiunte a un `list` e passate alla `processPredictions` funzione.

1. Carica ed esegui il codice. Punta la fotocamera verso gli oggetti su uno scaffale e premi il pulsante C. L'output apparirà sul monitor seriale:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Potrebbe essere necessario impostare il `threshold` su un valore appropriato per le tue immagini.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/it/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Puoi trovare questo codice nella cartella [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Il programma del contatore delle scorte ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->