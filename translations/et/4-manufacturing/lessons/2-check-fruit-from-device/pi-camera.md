# Pildi jäädvustamine – Raspberry Pi

Selles õppetunni osas lisad Raspberry Pi-le kaamerasensori ja loed sellest pilte.

## Riistvara

Raspberry Pi vajab kaamerat.

Kasutatav kaamera on [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). See kaamera on mõeldud Raspberry Pi-ga töötamiseks ja ühendatakse Pi spetsiaalse pistiku kaudu.

> 💁 See kaamera kasutab [Camera Serial Interface’i, Mobile Industry Processor Interface Alliance’i protokolli](https://wikipedia.org/wiki/Camera_Serial_Interface), mida tuntakse lühendina MIPI-CSI. See on spetsiaalne protokoll piltide saatmiseks

## Kaamera ühendamine

Kaamera saab Raspberry Pi-ga ühendada lintkaabli abil.

### Ülesanne – kaamera ühendamine

![Raspberry Pi kaamera](../../../../../translated_images/et/pi-camera-module.4278753c31bd6e75.webp)

1. Lülita Pi välja.

1. Ühenda kaameraga kaasas olev lintkaabel kaameraga. Selleks tõmba hoidikul olevat musta plastklambrit õrnalt, nii et see tuleb veidi välja, seejärel libista kaabel pessa nii, et sinine pool oleks objektiivist eemale suunatud ja metallkontaktid objektiivi poole. Kui kaabel on lõpuni sees, lükka must plastklamber tagasi oma kohale.

    Klambri avamist ja kaabli sisestamist näitava animatsiooni leiad [Raspberry Pi kaameramooduli alustamisjuhendist](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Lintkaabel on kaameramoodulisse sisestatud](../../../../../translated_images/et/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Eemalda Pi küljest Grove Base Hat.

1. Lükka lintkaabel läbi Grove Base Hati kaamerapilu. Veendu, et kaabli sinine pool oleks suunatud analoogportide poole, mis on tähistatud **A0**, **A1** jne.

    ![Lintkaabel läbib Grove Base Hati](../../../../../translated_images/et/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Sisesta lintkaabel Pi kaamerapessa. Tõmba must plastklamber taas üles, sisesta kaabel ja lükka klamber siis tagasi. Kaabli sinine pool peaks olema suunatud USB- ja Ethernetiportide poole.

    ![Lintkaabel on Pi kaamerapesaga ühendatud](../../../../../translated_images/et/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Paigalda Grove Base Hat tagasi

## Kaamera programmeerimine

Nüüd saab Raspberry Pi programmeerida kaamerat kasutama, kasutades [PiCamera](https://pypi.org/project/picamera/) Pythoni teeki.

### Ülesanne – pärandkaamerarežiimi lubamine

Kahjuks muutus Raspberry Pi OS Bullseye väljalaskmisega operatsioonisüsteemiga kaasas olnud kaameratarkvara, mistõttu PiCamera enam vaikimisi ei tööta. Selle asemele arendatakse PiCamera2-t, kuid see pole veel kasutamiseks valmis.

Praegu saad PiCamera töötamiseks lülitada Pi pärandkaamerarežiimi. Kaamerapesa on samuti vaikimisi keelatud, kuid pärandkaameratarkvara sisselülitamine lubab pesa automaatselt.

1. Lülita Pi sisse ja oota, kuni see käivitub.

1. Ava VS Code otse Pi-s või loo ühendus Remote SSH laienduse kaudu.

1. Käivita terminalis järgmised käsud:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    See muudab sätet pärandkaameratarkvara lubamiseks ja taaskäivitab seejärel Pi, et muudatus jõustuks.

1. Oota, kuni Pi taaskäivitub, seejärel ava VS Code uuesti.

### Ülesanne – kaamera programmeerimine

Programmeerige seade.

1. Loo terminalis uus kaust `pi` kasutaja kodukataloogis nimega `fruit-quality-detector`. Loo sellesse kausta fail nimega `app.py`.

1. Ava see kaust VS Code’is.

1. Kaameraga suhtlemiseks saad kasutada PiCamera Pythoni teeki. Paigalda selle jaoks Pipi pakett järgmise käsuga:

    ```sh
    pip3 install picamera
    ```

1. Lisa oma `app.py` faili järgmine kood:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    See kood impordib vajalikud teegid, sealhulgas `PiCamera` teegi.

1. Lisa kaamera lähtestamiseks selle alla järgmine kood:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    See kood loob PiCamera objekti ja määrab eraldusvõimeks 640x480. Kuigi toetatud on ka suuremad eraldusvõimed (kuni 3280x2464), töötab pildiklassifikaator palju väiksemate piltidega (227x227) seega pole vaja suuremaid pilte jäädvustada ega saata.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/et/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kaamera käivitumine võtab paar sekundit, seega `time.sleep(2)`

1. Lisa selle alla järgmine kood, et jäädvustada pilt binaarandmetena:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    See kood loob `BytesIO` objekti binaarandmete salvestamiseks. Pilt loetakse kaamerast JPEG-failina ja salvestatakse sellesse objekti. Objektil on asukohanäidik, mis näitab, kus andmete sees parasjagu ollakse, nii et vajaduse korral saab lõppu rohkem andmeid kirjutada; seetõttu viib `image.seek(0)` rida asukoha tagasi algusesse, et kõik andmed saaksid hiljem loetud.

1. Lisa selle alla järgmine kood, et salvestada pilt faili:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    See kood avab kirjutamiseks faili nimega `image.jpg` , seejärel loeb kõik andmed `BytesIO` objektist ja kirjutab need faili.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Suuna kaamera millegi poole ja käivita see kood.

1. Pilt jäädvustatakse ja salvestatakse praegusesse kausta nimega `image.jpg` . Näed seda faili VS Code’i failihalduris. Pildi vaatamiseks vali fail. Kui pilti on vaja pöörata, muuda vastavalt `camera.rotation = 0` rida ja tee uus pilt.

> 💁 Selle koodi leiad kaustast [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Kaameraprogramm töötab edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->