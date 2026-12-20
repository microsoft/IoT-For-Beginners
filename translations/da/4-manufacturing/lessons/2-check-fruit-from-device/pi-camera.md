# Tag et billede - Raspberry Pi

I denne del af lektionen tilføjer du en kamerasensor til din Raspberry Pi og læser billeder fra den.

## Hardware

Raspberry Pi skal bruge et kamera.

Kameraet, du skal bruge, er et [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Dette kamera er designet til at fungere med Raspberry Pi og tilsluttes via et dedikeret stik på Pi'en.

> 💁 Dette kamera bruger [Camera Serial Interface, en protokol fra Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), kendt som MIPI-CSI. Dette er en dedikeret protokol til afsendelse af billeder

## Tilslut kameraet

Kameraet kan tilsluttes Raspberry Pi med et fladkabel.

### Opgave - tilslut kameraet

![Et Raspberry Pi-kamera](../../../../../translated_images/da/pi-camera-module.4278753c31bd6e75.webp)

1. Sluk Pi'en.

1. Tilslut fladkablet, der følger med kameraet, til kameraet. Træk forsigtigt i den sorte plastclips i holderen, så den kommer lidt ud, og skub derefter kablet ind i stikket med den blå side vendt væk fra objektivet og metalstifterne vendt mod objektivet. Når kablet er helt inde, skal du skubbe den sorte plastclips på plads igen.

    Du kan finde en animation, der viser, hvordan clipsen åbnes, og kablet sættes i, i dokumentationen [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Fladkablet sat i kameramodulet](../../../../../translated_images/da/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Fjern Grove Base Hat fra Pi'en.

1. Før fladkablet gennem kameraåbningen i Grove Base Hat. Sørg for, at den blå side af kablet vender mod de analoge porte, der er mærket **A0**, **A1** osv.

    ![Fladkablet ført gennem Grove Base Hat](../../../../../translated_images/da/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Sæt fladkablet i kamerastikket på Pi'en. Træk igen den sorte plastclips op, sæt kablet i, og skub derefter clipsen ind igen. Den blå side af kablet skal vende mod USB- og Ethernet-portene.

    ![Fladkablet tilsluttet kamerastikket på Pi'en](../../../../../translated_images/da/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Sæt Grove Base Hat på igen

## Programmer kameraet

Raspberry Pi kan nu programmeres til at bruge kameraet ved hjælp af [PiCamera](https://pypi.org/project/picamera/) Python-biblioteket.

### Opgave - aktivér ældre kameratilstand

Desværre ændrede kamerasoftwaren, der fulgte med operativsystemet, sig med udgivelsen af Raspberry Pi OS Bullseye, hvilket betyder, at PiCamera ikke længere fungerer som standard. En erstatning er under udvikling, kaldet PiCamera2, men den er endnu ikke klar til brug.

Indtil videre kan du sætte din Pi i ældre kameratilstand, så PiCamera kan fungere. Kamerastikket er også deaktiveret som standard, men aktivering af den ældre kamerasoftware aktiverer automatisk stikket.

1. Tænd Pi'en, og vent på, at den starter

1. Start VS Code direkte på Pi'en, eller opret forbindelse via udvidelsen Remote SSH.

1. Kør følgende kommandoer fra terminalen:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Dette ændrer en indstilling for at aktivere den ældre kamerasoftware og genstarter derefter Pi'en, så ændringen træder i kraft.

1. Vent på, at Pi'en genstarter, og start derefter VS Code igen.

### Opgave - programmér kameraet

Programmér enheden.

1. Opret en ny mappe fra terminalen i `pi` brugerens hjemmemappe, og kald den `fruit-quality-detector`. Opret en fil i denne mappe, der hedder `app.py`.

1. Åbn denne mappe i VS Code

1. Du kan bruge Python-biblioteket PiCamera til at kommunikere med kameraet. Installér Pip-pakken med følgende kommando:

    ```sh
    pip3 install picamera
    ```

1. Føj følgende kode til din `app.py` fil:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Denne kode importerer nogle nødvendige biblioteker, herunder `PiCamera` biblioteket.

1. Tilføj følgende kode nedenunder for at initialisere kameraet:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Denne kode opretter et PiCamera-objekt og indstiller opløsningen til 640x480. Selvom højere opløsninger understøttes (op til 3280x2464), fungerer billedklassifikatoren med meget mindre billeder (227x227) så det er ikke nødvendigt at optage og sende større billeder.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/da/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Det tager et par sekunder for kameraet at starte, derfor `time.sleep(2)`

1. Tilføj følgende kode nedenunder for at optage billedet som binære data:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Denne kode opretter et `BytesIO` -objekt til at gemme binære data. Billedet læses fra kameraet som en JPEG-fil og gemmes i dette objekt. Objektet har en positionsindikator, der viser, hvor den er i dataene, så der om nødvendigt kan skrives flere data til sidst. Derfor flytter `image.seek(0)` linjen denne position tilbage til starten, så alle dataene kan læses senere.

1. Tilføj følgende kode nedenunder for at gemme billedet i en fil:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Denne kode åbner en fil med navnet `image.jpg` til skrivning og læser derefter alle dataene fra `BytesIO` -objektet og skriver dem til filen.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Ret kameraet mod noget, og kør denne kode.

1. Et billede bliver taget og gemt som `image.jpg` i den aktuelle mappe. Du kan se denne fil i VS Code Stifinder. Vælg filen for at få vist billedet. Hvis det skal roteres, skal du opdatere `camera.rotation = 0` linjen efter behov og tage et nyt billede.

> 💁 Du kan finde denne kode i mappen [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Dit kameraprogram fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->