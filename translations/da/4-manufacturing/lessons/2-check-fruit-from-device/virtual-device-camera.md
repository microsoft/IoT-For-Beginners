# Tag et billede – virtuel IoT-hardware

I denne del af lektionen føjer du en kamerasensor til din virtuelle IoT-enhed og læser billeder fra den.

## Hardware

Den virtuelle IoT-enhed bruger et simuleret kamera, der sender enten billeder fra filer eller fra dit webcam.

### Føj kameraet til CounterFit

For at bruge et virtuelt kamera skal du føje et til CounterFit-appen

#### Opgave – føj kameraet til CounterFit

Føj kameraet til CounterFit-appen.

1. Opret en ny Python-app på din computer i en mappe kaldet `fruit-quality-detector` med en enkelt fil kaldet `app.py` og et virtuelt Python-miljø, og tilføj CounterFit-pip-pakkerne.

    > ⚠️ Du kan se [vejledningen til at oprette og konfigurere et CounterFit Python-projekt i lektion 1, hvis det er nødvendigt](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installer en ekstra Pip-pakke for at installere en CounterFit-shim, der kan kommunikere med kamerasensorer ved at simulere nogle af [Picamera Pip-pakken](https://pypi.org/project/picamera/). Sørg for, at du installerer denne fra en terminal, hvor det virtuelle miljø er aktiveret.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Sørg for, at CounterFit-webappen kører

1. Opret et kamera:

    1. I feltet *Opret sensor* i ruden *Sensorer* skal du åbne rullemenuen i feltet *Sensortype* og vælge *Kamera*.

    1. Indstil *Navn* til `Picamera`

    1. Vælg knappen **Tilføj** for at oprette kameraet

    ![Kameraindstillingerne](../../../../../translated_images/da/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kameraet oprettes og vises på sensorlisten.

    ![Det oprettede kamera](../../../../../translated_images/da/counterfit-camera.001ec52194c8ee5d.webp)

## Programmér kameraet

Den virtuelle IoT-enhed kan nu programmeres til at bruge det virtuelle kamera.

### Opgave – programmér kameraet

Programmér enheden.

1. Sørg for, at `fruit-quality-detector` appen er åben i VS Code

1. Åbn filen `app.py` fil

1. Føj følgende kode til toppen af `app.py` for at forbinde appen med CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Føj følgende kode til din `app.py` fil:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Denne kode importerer nogle nødvendige biblioteker, herunder `PiCamera` klassen fra counterfit_shims_picamera biblioteket.

1. Føj følgende kode til nedenunder for at initialisere kameraet:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Denne kode opretter et PiCamera-objekt og indstiller opløsningen til 640x480. Selvom højere opløsninger understøttes, fungerer billedklassificeringen med meget mindre billeder (227x227) så der er ingen grund til at optage og sende større billeder.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Føj følgende kode til nedenunder for at optage billedet som binære data:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Denne kode opretter et `BytesIO` objekt til at gemme binære data. Billedet læses fra kameraet som en JPEG-fil og gemmes i dette objekt. Objektet har en positionsindikator, der holder styr på, hvor den befinder sig i dataene, så der om nødvendigt kan skrives flere data til slutningen. Derfor flytter linjen `image.seek(0)` denne position tilbage til begyndelsen, så alle dataene senere kan læses.

1. Tilføj følgende nedenunder for at gemme billedet i en fil:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Denne kode åbner en fil kaldet `image.jpg` til skrivning og læser derefter alle dataene fra `BytesIO` objektet og skriver dem til filen.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Konfigurer det billede, som kameraet i CounterFit skal optage. Du kan enten indstille *Kilde* til *Fil*, og derefter overføre en billedfil, eller indstille *Kilde* til *Webcam*, så optages billeder fra dit webcam. Sørg for at vælge knappen **Indstil** efter at have valgt et billede eller dit webcam.

    ![CounterFit med en fil angivet som billedkilde og et webcam, der viser en person med en banan i forhåndsvisningen](../../../../../translated_images/da/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Et billede optages og gemmes som `image.jpg` i den aktuelle mappe. Du kan se denne fil i VS Code-stifinderen. Vælg filen for at se billedet. Hvis det skal roteres, skal du opdatere `camera.rotation = 0` linjen efter behov og tage et nyt billede.

> 💁 Du kan finde denne kode i mappen [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Dit kameraprogram fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->