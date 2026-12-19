# Pildi jäädvustamine – virtuaalne IoT-riistvara

Selles tunni osas lisad oma virtuaalsele IoT-seadmele kaamerasensori ja loed sellest pilte.

## Riistvara

Virtuaalne IoT-seade kasutab simuleeritud kaamerat, mis saadab pilte kas failidest või sinu veebikaamerast.

### Kaamera lisamine CounterFiti

Virtuaalkaamera kasutamiseks tuleb see CounterFiti rakendusse lisada

#### Ülesanne – kaamera lisamine CounterFiti

Lisa kaamera CounterFiti rakendusse.

1. Loo arvutis uus Pythoni rakendus kaustas nimega `fruit-quality-detector` ühe failiga nimega `app.py` ning Pythoni virtuaalkeskkonnaga ja lisa CounterFiti pip-paketid.

    > ⚠️ Vajaduse korral vaata [1. tunni juhiseid CounterFiti Pythoni projekti loomiseks ja seadistamiseks](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Paigalda täiendav Pipi pakett, mis lisab CounterFiti shim'i, võimaldades sellel kaamerasensoritega suhelda, simuleerides osa [Picamera Pipi paketist](https://pypi.org/project/picamera/). Paigalda see kindlasti terminalis, kus virtuaalkeskkond on aktiveeritud.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Veendu, et CounterFiti veebirakendus töötab

1. Loo kaamera:

    1. Kastis *Loo andur* paanil *Andurid* rippmenüüst *Anduri tüüp* vali *Kaamera*.

    1. Määra *Nimi* väärtuseks `Picamera`

    1. Vali **Lisa** nuppu kaamera loomiseks

    ![Kaamera seaded](../../../../../translated_images/et/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kaamera luuakse ja see ilmub andurite loendisse.

    ![Loodud kaamera](../../../../../translated_images/et/counterfit-camera.001ec52194c8ee5d.webp)

## Kaamera programmeerimine

Nüüd saab virtuaalse IoT-seadme programmeerida virtuaalkaamerat kasutama.

### Ülesanne – kaamera programmeerimine

Programmeerige seade.

1. Veenduge, et `fruit-quality-detector` rakendus oleks VS Code'is avatud

1. Avage `app.py` fail

1. Lisage järgmine kood faili algusesse, et `app.py` rakendus CounterFitiga ühendada:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisage järgmine kood oma `app.py` faili:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    See kood impordib mõned vajalikud teegid, sealhulgas `PiCamera` klassi teegist counterfit_shims_picamera teegist.

1. Lisage selle alla järgmine kood kaamera lähtestamiseks:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    See kood loob PiCamera-objekti ja määrab eraldusvõimeks 640x480. Kuigi toetatud on ka suurem eraldusvõime, töötab pildiklassifikaator palju väiksemate piltidega (227x227) seega pole vaja suuremaid pilte jäädvustada ega saata.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Lisage selle alla järgmine kood pildi binaarandmetena jäädvustamiseks:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    See kood loob `BytesIO` objekti binaarandmete salvestamiseks. Pilt loetakse kaamerast JPEG-failina ja salvestatakse sellesse objekti. Objektil on asukohanäitaja, mis näitab selle asukohta andmetes, et vajaduse korral saaks lõppu rohkem andmeid kirjutada, seega `image.seek(0)` rida viib asukoha tagasi algusesse, et kõiki andmeid saaks hiljem lugeda.

1. Lisage selle alla järgmine kood pildi faili salvestamiseks:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    See kood avab kirjutamiseks faili nimega `image.jpg` ja loeb seejärel kõik andmed `BytesIO` objektist ning kirjutab need faili.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Seadistage, millise pildi CounterFiti kaamera jäädvustab. Saate määrata *Allikas* väärtuseks *Fail*, ja seejärel pildifaili üles laadida, või määrata *Allikas* väärtuseks *Veebikaamera*, ning pildid jäädvustatakse teie veebikaamerast. Pärast pildi või veebikaamera valimist vajutage kindlasti nuppu **Määra** .

    ![CounterFit, kus pildi allikaks on määratud fail ja veebikaamera eelvaates on näha banaani hoidev inimene](../../../../../translated_images/et/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Pilt jäädvustatakse ja salvestatakse failina `image.jpg` praegusesse kausta. Näete seda faili VS Code'i uurijas. Pildi vaatamiseks valige fail. Kui pilti on vaja pöörata, uuendage vastavalt `camera.rotation = 0` rida ja tehke uus pilt.

> 💁 Selle koodi leiate kaustast [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Kaameraprogramm töötas edukalt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->