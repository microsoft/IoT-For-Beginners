# Classificare un'immagine usando un classificatore di immagini basato su IoT Edge - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione userai il classificatore di immagini in esecuzione sul dispositivo IoT Edge.

## Usare il classificatore IoT Edge

È possibile reindirizzare il dispositivo IoT per usare il classificatore di immagini IoT Edge. L'URL del classificatore di immagini è `http://<IP address or name>/image`, sostituendo `<IP address or name>` con l'indirizzo IP o il nome host del computer che esegue IoT Edge.

La libreria Python per Custom Vision funziona solo con modelli ospitati nel cloud, non con modelli ospitati su IoT Edge. Ciò significa che dovrai usare l'API REST per chiamare il classificatore.

### Attività: usare il classificatore IoT Edge

1. Apri il `fruit-quality-detector` progetto in VS Code, se non è già aperto. Se usi un dispositivo IoT virtuale, assicurati che l'ambiente virtuale sia attivato.

1. Apri il `app.py` file e rimuovi le istruzioni di importazione da `azure.cognitiveservices.vision.customvision.prediction` e `msrest.authentication`.

1. Aggiungi la seguente istruzione di importazione all'inizio del file:

    ```python
    import requests
    ```

1. Elimina tutto il codice dopo il salvataggio dell'immagine in un file, da `image_file.write(image.read())` fino alla fine del file.

1. Aggiungi il seguente codice alla fine del file:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Sostituisci `<URL>` con l'URL del tuo classificatore.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Esegui il codice con la fotocamera puntata verso della frutta, un set di immagini appropriato oppure della frutta visibile sulla webcam se usi hardware IoT virtuale. L'output apparirà nella console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Puoi trovare questo codice nella cartella [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) oppure [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Il programma del classificatore della qualità della frutta ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->