# Acquisire un'immagine - Raspberry Pi

In questa parte della lezione aggiungerai un sensore della fotocamera al tuo Raspberry Pi e leggerai le immagini acquisite.

## Hardware

Il Raspberry Pi ha bisogno di una fotocamera.

La fotocamera che userai è una [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Questa fotocamera è progettata per funzionare con il Raspberry Pi e si collega tramite un connettore dedicato sul Pi.

> 💁 Questa fotocamera utilizza la [Camera Serial Interface, un protocollo della Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), noto come MIPI-CSI. Si tratta di un protocollo dedicato alla trasmissione delle immagini

## Collegare la fotocamera

La fotocamera può essere collegata al Raspberry Pi tramite un cavo piatto.

### Attività - collegare la fotocamera

![Una fotocamera Raspberry Pi](../../../../../translated_images/it/pi-camera-module.4278753c31bd6e75.webp)

1. Spegni il Pi.

1. Collega alla fotocamera il cavo piatto fornito con essa. Per farlo, tira delicatamente la clip di plastica nera del supporto in modo da estrarla leggermente, quindi fai scorrere il cavo nel connettore, con il lato blu rivolto dalla parte opposta rispetto all'obiettivo e le strisce dei pin metallici rivolte verso l'obiettivo. Quando il cavo è inserito completamente, spingi la clip di plastica nera per riportarla in posizione.

    Puoi trovare un'animazione che mostra come aprire la clip e inserire il cavo nella [documentazione introduttiva di Raspberry Pi sul modulo fotocamera](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Il cavo piatto inserito nel modulo fotocamera](../../../../../translated_images/it/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Rimuovi il Grove Base Hat dal Pi.

1. Fai passare il cavo piatto attraverso l'apertura per la fotocamera del Grove Base Hat. Assicurati che il lato blu del cavo sia rivolto verso le porte analogiche contrassegnate con **A0**, **A1** ecc.

    ![Il cavo piatto che passa attraverso il Grove Base Hat](../../../../../translated_images/it/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Inserisci il cavo piatto nella porta della fotocamera sul Pi. Ancora una volta, tira verso l'alto la clip di plastica nera, inserisci il cavo e poi spingi di nuovo la clip in posizione. Il lato blu del cavo deve essere rivolto verso le porte USB ed Ethernet.

    ![Il cavo piatto collegato alla presa della fotocamera sul Pi](../../../../../translated_images/it/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Rimonta il Grove Base Hat

## Programmare la fotocamera

Ora è possibile programmare il Raspberry Pi per utilizzare la fotocamera tramite la [PiCamera](https://pypi.org/project/picamera/) libreria Python.

### Attività - abilitare la modalità fotocamera legacy

Purtroppo, con il rilascio di Raspberry Pi OS Bullseye, il software della fotocamera incluso nel sistema operativo è cambiato: per questo motivo PiCamera non funziona più per impostazione predefinita. È in fase di sviluppo un sostituto, chiamato PiCamera2, ma non è ancora pronto per essere utilizzato.

Per il momento, puoi impostare il Pi in modalità fotocamera legacy, così da consentire il funzionamento di PiCamera. Anche la presa della fotocamera è disabilitata per impostazione predefinita, ma attivando il software della fotocamera legacy la presa viene abilitata automaticamente.

1. Accendi il Pi e attendi che si avvii

1. Avvia VS Code direttamente sul Pi oppure connettiti tramite l'estensione Remote SSH.

1. Esegui i seguenti comandi dal terminale:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    In questo modo verrà modificata un'impostazione per abilitare il software della fotocamera legacy, quindi il Pi verrà riavviato affinché la modifica abbia effetto.

1. Attendi che il Pi si riavvii, quindi avvia di nuovo VS Code.

### Attività - programmare la fotocamera

Programma il dispositivo.

1. Dal terminale, crea una nuova cartella nella `pi` directory home dell'utente chiamata `fruit-quality-detector`. Crea in questa cartella un file chiamato `app.py`.

1. Apri questa cartella in VS Code

1. Per interagire con la fotocamera, puoi usare la libreria Python PiCamera. Installa il pacchetto Pip con il seguente comando:

    ```sh
    pip3 install picamera
    ```

1. Aggiungi il seguente codice al tuo `app.py` file:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Questo codice importa alcune librerie necessarie, tra cui la `PiCamera` libreria.

1. Aggiungi il seguente codice qui sotto per inizializzare la fotocamera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Questo codice crea un oggetto PiCamera e imposta la risoluzione su 640x480. Sebbene siano supportate risoluzioni più elevate (fino a 3280x2464), il classificatore di immagini funziona con immagini molto più piccole (227x227) quindi non è necessario acquisire e inviare immagini più grandi.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/it/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    La fotocamera impiega alcuni secondi ad avviarsi, perciò `time.sleep(2)`

1. Aggiungi il seguente codice qui sotto per acquisire l'immagine come dati binari:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Questo codice crea un `BytesIO` oggetto in cui memorizzare i dati binari. L'immagine viene letta dalla fotocamera come file JPEG e memorizzata in questo oggetto. Questo oggetto dispone di un indicatore di posizione che consente di sapere dove ci si trova nei dati e, se necessario, di aggiungere altri dati in coda; perciò la riga `image.seek(0)` riporta questa posizione all'inizio, in modo che tutti i dati possano essere letti in seguito.

1. Aggiungi qui sotto il seguente codice per salvare l'immagine in un file:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Questo codice apre in scrittura un file chiamato `image.jpg` , quindi legge tutti i dati dall' `BytesIO` oggetto e li scrive nel file.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Punta la fotocamera verso un oggetto ed esegui questo codice.

1. Verrà acquisita un'immagine e salvata come `image.jpg` nella cartella corrente. Vedrai questo file in Esplora risorse di VS Code. Seleziona il file per visualizzare l'immagine. Se occorre ruotarla, modifica la riga `camera.rotation = 0` come necessario e scatta un'altra foto.

> 💁 Puoi trovare questo codice nella cartella [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) ;

😀 Il programma della fotocamera ha funzionato!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->