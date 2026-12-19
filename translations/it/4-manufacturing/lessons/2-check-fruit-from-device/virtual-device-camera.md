# Acquisire un'immagine - Hardware IoT virtuale

In questa parte della lezione aggiungerai un sensore della fotocamera al tuo dispositivo IoT virtuale e leggerai le immagini acquisite.

## Hardware

Il dispositivo IoT virtuale userà una fotocamera simulata che invia immagini da file o dalla webcam.

### Aggiungere la fotocamera a CounterFit

Per usare una fotocamera virtuale, devi aggiungerne una all'app CounterFit

#### Attività - aggiungere la fotocamera a CounterFit

Aggiungi la fotocamera all'app CounterFit.

1. Crea una nuova app Python sul computer in una cartella chiamata `fruit-quality-detector` con un unico file chiamato `app.py` e un ambiente virtuale Python, quindi aggiungi i pacchetti pip di CounterFit.

    > ⚠️ Se necessario, puoi fare riferimento alle [istruzioni per creare e configurare un progetto Python CounterFit nella lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installa un pacchetto Pip aggiuntivo per installare uno shim di CounterFit in grado di comunicare con i sensori della fotocamera simulandone alcuni [pacchetto Pip Picamera](https://pypi.org/project/picamera/). Assicurati di installarlo da un terminale con l'ambiente virtuale attivato.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Assicurati che l'app web CounterFit sia in esecuzione

1. Crea una fotocamera:

    1. Nel riquadro *Crea sensore* del pannello *Sensori* apri il menu a discesa del riquadro *Tipo di sensore* e seleziona *Fotocamera*.

    1. Imposta il *Nome* su `Picamera`

    1. Seleziona il pulsante **Aggiungi** per creare la fotocamera

    ![Le impostazioni della fotocamera](../../../../../translated_images/it/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    La fotocamera verrà creata e comparirà nell'elenco dei sensori.

    ![La fotocamera creata](../../../../../translated_images/it/counterfit-camera.001ec52194c8ee5d.webp)

## Programmare la fotocamera

Ora è possibile programmare il dispositivo IoT virtuale per usare la fotocamera virtuale.

### Attività - programmare la fotocamera

Programma il dispositivo.

1. Assicurati che l'app `fruit-quality-detector` sia aperta in VS Code

1. Apri il file `app.py` file

1. Aggiungi il seguente codice all'inizio di `app.py` per connettere l'app a CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Aggiungi il seguente codice al tuo `app.py` file:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Questo codice importa alcune librerie necessarie, inclusa la `PiCamera` classe dalla libreria counterfit_shims_picamera .

1. Aggiungi il seguente codice qui sotto per inizializzare la fotocamera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Questo codice crea un oggetto PiCamera e imposta la risoluzione su 640x480. Sebbene siano supportate risoluzioni più alte, il classificatore di immagini funziona con immagini molto più piccole (227x227) quindi non è necessario acquisire e inviare immagini più grandi.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Aggiungi il seguente codice qui sotto per acquisire l'immagine come dati binari:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Questo codice crea un oggetto `BytesIO` per memorizzare dati binari. L'immagine viene letta dalla fotocamera come file JPEG e memorizzata in questo oggetto. L'oggetto dispone di un indicatore di posizione che tiene traccia della posizione nei dati, così da poter scrivere altri dati in coda, se necessario; per questo la `image.seek(0)` riga riporta la posizione all'inizio, in modo che tutti i dati possano essere letti in seguito.

1. Aggiungi qui sotto il seguente codice per salvare l'immagine in un file:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Questo codice apre un file chiamato `image.jpg` in modalità scrittura, quindi legge tutti i dati dall'oggetto `BytesIO` e li scrive nel file.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Configura l'immagine che la fotocamera in CounterFit acquisirà. Puoi impostare la *Sorgente* su *File*, e caricare un file immagine, oppure impostare la *Sorgente* su *WebCam*, e acquisire le immagini dalla webcam. Assicurati di selezionare il pulsante **Imposta** dopo aver selezionato un'immagine o la webcam.

    ![CounterFit con un file impostato come sorgente dell'immagine e una webcam selezionata, che mostra l'anteprima di una persona con una banana in mano](../../../../../translated_images/it/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Un'immagine verrà acquisita e salvata come `image.jpg` nella cartella corrente. Il file sarà visibile nell'esplora risorse di VS Code. Selezionalo per visualizzare l'immagine. Se deve essere ruotata, aggiorna la `camera.rotation = 0` riga come necessario e scatta un'altra foto.

> 💁 Puoi trovare questo codice nella cartella [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Il programma della fotocamera è stato eseguito correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->