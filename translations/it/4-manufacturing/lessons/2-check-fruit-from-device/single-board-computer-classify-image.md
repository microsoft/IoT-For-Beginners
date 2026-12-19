# Classificare un'immagine - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione, invierai l'immagine acquisita dalla fotocamera al servizio Custom Vision per classificarla.

## Inviare immagini a Custom Vision

Il servizio Custom Vision dispone di un SDK Python che puoi usare per classificare le immagini.

### Attività - inviare immagini a Custom Vision

1. Apri la cartella `fruit-quality-detector` in VS Code. Se usi un dispositivo IoT virtuale, assicurati che l'ambiente virtuale sia in esecuzione nel terminale.

1. L'SDK Python per inviare immagini a Custom Vision è disponibile come pacchetto Pip. Installalo con il comando seguente:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Aggiungi le seguenti istruzioni di importazione all'inizio del `app.py` file:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    In questo modo vengono importati alcuni moduli dalle librerie Custom Vision: uno per autenticarsi con la chiave di previsione e uno che fornisce una classe client di previsione in grado di chiamare Custom Vision.

1. Aggiungi il codice seguente alla fine del file:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Sostituisci `<prediction_url>` con l'URL che hai copiato dalla finestra di dialogo *URL di previsione* precedente in questa lezione. Sostituisci `<prediction key>` con la chiave di previsione che hai copiato dalla stessa finestra di dialogo.

1. L'URL di previsione fornito dalla finestra di dialogo *URL di previsione* è pensato per essere usato quando si chiama direttamente l'endpoint REST. L'SDK Python usa parti dell'URL in punti diversi. Aggiungi il codice seguente per suddividere questo URL nelle parti necessarie:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Questo suddivide l'URL ed estrae l'endpoint di `https://<location>.api.cognitive.microsoft.com`, l'ID del progetto e il nome dell'iterazione pubblicata.

1. Crea un oggetto predittore per eseguire la previsione con il codice seguente:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Le `prediction_credentials` avvolgono la chiave di previsione. Vengono quindi usate per creare un oggetto client di previsione che punta all'endpoint.

1. Invia l'immagine a Custom Vision con il codice seguente:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Questo riporta l'immagine all'inizio e poi la invia al client di previsione.

1. Infine, mostra i risultati con il codice seguente:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Questo scorrerà tutte le previsioni restituite e le mostrerà nel terminale. Le probabilità restituite sono numeri in virgola mobile compresi tra 0 e 1: 0 corrisponde a una probabilità dello 0% che l'immagine corrisponda al tag, mentre 1 corrisponde a una probabilità del 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Esegui il codice puntando la fotocamera verso della frutta, un set di immagini appropriato o della frutta visibile nella webcam, se usi hardware IoT virtuale. Vedrai l'output nella console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Potrai vedere l'immagine acquisita e questi valori nella scheda **Previsioni** di Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/it/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Puoi trovare questo codice nella cartella [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) oppure [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Il programma di classificazione della qualità della frutta è riuscito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->