# Ta et bilde – virtuell IoT-maskinvare

I denne delen av leksjonen legger du til en kamerasensor på den virtuelle IoT-enheten din og leser bilder fra den.

## Maskinvare

Den virtuelle IoT-enheten bruker et simulert kamera som sender enten bilder fra filer eller fra webkameraet ditt.

### Legg til kameraet i CounterFit

Hvis du vil bruke et virtuelt kamera, må du legge til et i CounterFit-appen

#### Oppgave – legg til kameraet i CounterFit

Legg til kameraet i CounterFit-appen.

1. Opprett en ny Python-app på datamaskinen din i en mappe som heter `fruit-quality-detector` med én fil som heter `app.py` og et virtuelt Python-miljø, og legg til CounterFit-pip-pakkene.

    > ⚠️ Du kan se [instruksjonene for å opprette og konfigurere et CounterFit-Python-prosjekt i leksjon 1 ved behov](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installer en ekstra Pip-pakke for å installere en CounterFit-shim som kan kommunisere med kamerasensorer ved å simulere noe av [Picamera-Pip-pakken](https://pypi.org/project/picamera/). Sørg for at du installerer dette fra en terminal der det virtuelle miljøet er aktivert.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Sørg for at CounterFit-nettappen kjører

1. Opprett et kamera:

    1. I *Opprett sensor* -boksen i *Sensorer* -panelet åpner du rullegardinmenyen for *Sensortype* -boksen og velger *Kamera*.

    1. Angi *Navn* til `Picamera`

    1. Velg **Legg til** -knappen for å opprette kameraet

    ![Kamerainnstillingene](../../../../../translated_images/no/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kameraet opprettes og vises i sensorlisten.

    ![Det opprettede kameraet](../../../../../translated_images/no/counterfit-camera.001ec52194c8ee5d.webp)

## Programmer kameraet

Den virtuelle IoT-enheten kan nå programmeres til å bruke det virtuelle kameraet.

### Oppgave – programmer kameraet

Programmer enheten.

1. Sørg for at `fruit-quality-detector` -appen er åpen i VS Code

1. Åpne `app.py` -filen

1. Legg til følgende kode øverst i `app.py` for å koble appen til CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Legg til følgende kode i `app.py` -filen:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Denne koden importerer noen nødvendige biblioteker, inkludert `PiCamera` -klassen fra counterfit_shims_picamera -biblioteket.

1. Legg til følgende kode nedenfor for å initialisere kameraet:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Denne koden oppretter et PiCamera-objekt og angir oppløsningen til 640x480. Selv om høyere oppløsninger støttes, fungerer bildekodeklassifisereren med mye mindre bilder (227x227) så det er ikke nødvendig å ta opp og sende større bilder.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Legg til følgende kode nedenfor for å ta bildet som binærdata:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Denne koden oppretter et `BytesIO` -objekt for å lagre binærdata. Bildet leses fra kameraet som en JPEG-fil og lagres i dette objektet. Dette objektet har en posisjonsindikator som holder oversikt over hvor i dataene den befinner seg, slik at mer data kan skrives til slutten ved behov, så `image.seek(0)` -linjen flytter denne posisjonen tilbake til starten, slik at alle dataene kan leses senere.

1. Legg til følgende nedenfor for å lagre bildet i en fil:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Denne koden åpner en fil som heter `image.jpg` for skriving, leser deretter alle dataene fra `BytesIO` -objektet og skriver dem til filen.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Konfigurer bildet som kameraet i CounterFit skal ta. Du kan enten angi *Kilde* til *Fil*, og deretter laste opp en bildefil, eller angi *Kilde* til *Webkamera*, slik at bilder tas fra webkameraet ditt. Sørg for å velge **Angi** -knappen etter at du har valgt et bilde eller webkameraet ditt.

    ![CounterFit med en fil angitt som bildekilde og et webkamera valgt som viser en person som holder en banan i forhåndsvisningen](../../../../../translated_images/no/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Et bilde blir tatt og lagret som `image.jpg` i gjeldende mappe. Du vil se denne filen i VS Code-utforskeren. Velg filen for å vise bildet. Hvis det må roteres, oppdater `camera.rotation = 0` -linjen etter behov og ta et nytt bilde.

> 💁 Du finner denne koden i mappen [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) -mappen.

😀 Kameraprogrammet fungerte som det skulle!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->