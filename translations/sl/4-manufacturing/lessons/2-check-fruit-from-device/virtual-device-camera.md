# Zajem slike – navidezna strojna oprema IoT

V tem delu lekcije boste navidezni napravi IoT dodali tipalo kamere in z njega brali slike.

## Strojna oprema

Navidezna naprava IoT bo uporabljala simulirano kamero, ki pošilja slike iz datotek ali vaše spletne kamere.

### Dodajanje kamere v CounterFit

Če želite uporabljati navidezno kamero, jo morate dodati v aplikacijo CounterFit.

#### Naloga – dodajte kamero v CounterFit

V aplikacijo CounterFit dodajte kamero.

1. V računalniku ustvarite novo aplikacijo Python v mapi z imenom `fruit-quality-detector` z eno datoteko z imenom `app.py` in navideznim okoljem Python ter dodajte pakete pip za CounterFit.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje in nastavitev projekta CounterFit Python v 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Namestite dodaten paket Pip, da namestite prilagoditveni modul CounterFit, ki se lahko pogovarja s tipali kamere tako, da simulira nekatere funkcije paketa [Pip Picamera](https://pypi.org/project/picamera/). Namestitev izvedite v terminalu, v katerem je aktivirano navidezno okolje.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Prepričajte se, da spletna aplikacija CounterFit deluje.

1. Ustvarite kamero:

    1. V polju *Ustvari tipalo* v podoknu *Tipala* odprite spustni seznam polja *Vrsta tipala* in izberite *Kamera*.

    1. Nastavite *Ime* na `Picamera`

    1. Izberite gumb **Dodaj** za ustvarjanje kamere

    ![Nastavitve kamere](../../../../../translated_images/sl/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera bo ustvarjena in prikazana na seznamu tipal.

    ![Ustvarjena kamera](../../../../../translated_images/sl/counterfit-camera.001ec52194c8ee5d.webp)

## Programiranje kamere

Navidezno napravo IoT lahko zdaj programirate za uporabo navidezne kamere.

### Naloga – programirajte kamero

Programirajte napravo.

1. Prepričajte se, da je aplikacija `fruit-quality-detector` odprta v VS Code

1. Odprite datoteko `app.py` file

1. Na vrh datoteke `app.py` dodajte to kodo, da aplikacijo povežete s CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. V svojo datoteko `app.py` dodajte to kodo:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Ta koda uvozi nekatere potrebne knjižnice, vključno z razredom `PiCamera` iz knjižnice counterfit_shims_picamera .

1. Pod to kodo dodajte naslednjo kodo za inicializacijo kamere:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Ta koda ustvari objekt PiCamera in nastavi ločljivost na 640 × 480. Podprte so tudi višje ločljivosti, vendar klasifikator slik deluje z veliko manjšimi slikami (227 × 227) zato večjih slik ni treba zajemati in pošiljati.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Pod to kodo dodajte naslednjo kodo za zajem slike v obliki binarnih podatkov:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ta koda ustvari objekt `BytesIO` za shranjevanje binarnih podatkov. Slika se iz kamere prebere kot datoteka JPEG in shrani v ta objekt. Objekt ima kazalnik položaja, ki označuje, kje v podatkih se nahajamo, tako da lahko po potrebi na konec zapišemo dodatne podatke, zato vrstica `image.seek(0)` premakne ta položaj nazaj na začetek, da lahko pozneje preberemo vse podatke.

1. Pod to kodo dodajte naslednje vrstice za shranjevanje slike v datoteko:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ta koda odpre datoteko z imenom `image.jpg` za pisanje, nato prebere vse podatke iz objekta `BytesIO` in jih zapiše v datoteko.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Nastavite sliko, ki jo bo zajela kamera v CounterFit. Lahko nastavite *Vir* na *Datoteka*, in nato naložite slikovno datoteko, ali pa nastavite *Vir* na *Spletna kamera*, in slike se bodo zajemale z vaše spletne kamere. Ko izberete sliko ali spletno kamero, ne pozabite izbrati gumba **Nastavi** .

    ![CounterFit z datoteko, nastavljeno kot vir slike, in spletno kamero, na kateri je v predogledu prikazana oseba z banano](../../../../../translated_images/sl/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Slika bo zajeta in shranjena kot `image.jpg` v trenutni mapi. To datoteko boste videli v raziskovalcu VS Code. Izberite jo, da si ogledate sliko. Če jo je treba zasukati, po potrebi posodobite vrstico `camera.rotation = 0` in posnemite novo fotografijo.

> 💁 To kodo najdete v mapi [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Program kamere je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->