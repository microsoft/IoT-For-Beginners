# Ta et bilde – Raspberry Pi

I denne delen av leksjonen skal du legge til en kamerasensor på Raspberry Pi-en din og lese bilder fra den.

## Maskinvare

Raspberry Pi-en trenger et kamera.

Kameraet du skal bruke, er et [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Dette kameraet er laget for å fungere med Raspberry Pi og kobles til via en egen kontakt på Pi-en.

> 💁 Dette kameraet bruker [Camera Serial Interface, en protokoll fra Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), kjent som MIPI-CSI. Dette er en egen protokoll for sending av bilder

## Koble til kameraet

Kameraet kan kobles til Raspberry Pi-en ved hjelp av en flatkabel.

### Oppgave – koble til kameraet

![Et Raspberry Pi-kamera](../../../../../translated_images/no/pi-camera-module.4278753c31bd6e75.webp)

1. Slå av Pi-en.

1. Koble flatkabelen som følger med kameraet, til kameraet. Dette gjør du ved å trekke forsiktig i den svarte plastklemmen i holderen slik at den kommer litt ut. Skyv deretter kabelen inn i kontakten med den blå siden vendt bort fra linsen og metallkontaktene vendt mot linsen. Når kabelen er skjøvet helt inn, skyver du den svarte plastklemmen tilbake på plass.

    Du finner en animasjon som viser hvordan du åpner klemmen og setter inn kabelen, i dokumentasjonen [Raspberry Pi Getting Started with the Camera module documentation](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Flatkabelen satt inn i kameramodulen](../../../../../translated_images/no/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Ta Grove Base Hat av Pi-en.

1. Før flatkabelen gjennom kamerasporet i Grove Base Hat. Pass på at den blå siden av kabelen vender mot de analoge portene merket **A0**, **A1** osv.

    ![Flatkabelen ført gjennom Grove Base Hat](../../../../../translated_images/no/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Sett flatkabelen inn i kamerakontakten på Pi-en. Trekk opp den svarte plastklemmen igjen, sett inn kabelen, og skyv deretter klemmen tilbake på plass. Den blå siden av kabelen skal vende mot USB- og Ethernet-portene.

    ![Flatkabelen koblet til kamerakontakten på Pi-en](../../../../../translated_images/no/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Sett Grove Base Hat på igjen

## Programmer kameraet

Nå kan Raspberry Pi programmeres til å bruke kameraet med [PiCamera](https://pypi.org/project/picamera/) Python-biblioteket.

### Oppgave – aktiver eldre kameramodus

Da Raspberry Pi OS Bullseye ble lansert, ble dessverre kameramaskinvaren som fulgte med operativsystemet, endret. Derfor fungerer ikke PiCamera lenger som standard. En erstatning er under utvikling og heter PiCamera2, men den er ennå ikke klar til bruk.

Foreløpig kan du sette Pi-en i eldre kameramodus for å få PiCamera til å fungere. Kamerakontakten er også deaktivert som standard, men når du slår på den eldre kameramaskinvaren, aktiveres kontakten automatisk.

1. Slå på Pi-en og vent til den har startet opp.

1. Start VS Code enten direkte på Pi-en eller koble til via utvidelsen Remote SSH.

1. Kjør følgende kommandoer i terminalen:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Dette endrer en innstilling for å aktivere den eldre kameramaskinvaren, og starter deretter Pi-en på nytt slik at innstillingen trer i kraft.

1. Vent til Pi-en har startet på nytt, og start deretter VS Code på nytt.

### Oppgave – programmer kameraet

Programmer enheten.

1. Opprett en ny mappe i `pi` hjemmekatalogen til brukeren, med navnet `fruit-quality-detector`. Opprett en fil i denne mappen med navnet `app.py`.

1. Åpne denne mappen i VS Code.

1. Du kan bruke Python-biblioteket PiCamera for å samhandle med kameraet. Installer Pip-pakken med følgende kommando:

    ```sh
    pip3 install picamera
    ```

1. Legg til følgende kode i `app.py` filen:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Denne koden importerer noen nødvendige biblioteker, inkludert `PiCamera` biblioteket.

1. Legg til følgende kode nedenfor for å initialisere kameraet:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Denne koden oppretter et PiCamera-objekt og angir oppløsningen til 640x480. Selv om høyere oppløsninger støttes (opp til 3280x2464), fungerer bildek klassifisereren med mye mindre bilder (227x227) så det er ikke nødvendig å ta og sende større bilder.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/no/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kameraet bruker noen sekunder på å starte, derfor brukes `time.sleep(2)`

1. Legg til følgende kode nedenfor for å ta bildet som binærdata:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Denne koden oppretter et `BytesIO` objekt for å lagre binærdata. Bildet leses fra kameraet som en JPEG-fil og lagres i dette objektet. Objektet har en posisjonsindikator som viser hvor i dataene det befinner seg, slik at mer data kan skrives til slutten om nødvendig. Derfor flytter `image.seek(0)` linjen denne posisjonen tilbake til starten, slik at alle dataene kan leses senere.

1. Legg til følgende kode nedenfor for å lagre bildet i en fil:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Denne koden åpner en fil kalt `image.jpg` for skriving, leser deretter alle dataene fra `BytesIO` objektet og skriver dem til filen.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Rett kameraet mot noe og kjør denne koden.

1. Et bilde blir tatt og lagret som `image.jpg` i gjeldende mappe. Du finner denne filen i VS Code-utforskeren. Velg filen for å vise bildet. Hvis det må roteres, oppdaterer du `camera.rotation = 0` linjen etter behov og tar et nytt bilde.

> 💁 Du finner denne koden i [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) -mappen.

😀 Kameraprogrammet fungerer!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->