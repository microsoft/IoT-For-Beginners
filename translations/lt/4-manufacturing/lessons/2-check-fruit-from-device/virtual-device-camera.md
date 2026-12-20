# Užfiksuokite vaizdą – virtualioji IoT aparatinė įranga

Šioje pamokos dalyje prie virtualiojo IoT įrenginio pridėsite kameros jutiklį ir nuskaitysite iš jo vaizdus.

## Aparatinė įranga

Virtualiajame IoT įrenginyje bus naudojama imituojama kamera, kuri pateikia vaizdus iš failų arba internetinės kameros.

### Pridėkite kamerą prie CounterFit

Norėdami naudoti virtualiąją kamerą, turite ją pridėti prie CounterFit programos

#### Užduotis – pridėti kamerą prie CounterFit

Pridėkite kamerą prie CounterFit programos.

1. Kompiuteryje sukurkite naują Python programą aplanke, pavadintame `fruit-quality-detector` su vienu failu, pavadintu `app.py` ir Python virtualiąja aplinka, tada įdiekite CounterFit pip paketus.

    > ⚠️ Jei reikia, galite peržiūrėti [1-oje pamokoje pateiktas instrukcijas, kaip sukurti ir nustatyti CounterFit Python projektą](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Įdiekite papildomą Pip paketą, kad įdiegtumėte CounterFit tarpinį sluoksnį, galintį susisiekti su kameros jutikliais, imituojant kai kurias [Picamera Pip paketo funkcijas](https://pypi.org/project/picamera/). Įsitikinkite, kad diegiate jį terminale, kuriame aktyvinta virtualioji aplinka.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Įsitikinkite, kad CounterFit žiniatinklio programa veikia

1. Sukurkite kamerą:

    1. Lauke *Sukurti jutiklį* srityje *Jutikliai* išskleidžiamajame lauke *Jutiklio tipas* pasirinkite *Kamera*.

    1. Lauke *Pavadinimas* įveskite `Picamera`

    1. Pasirinkite **Pridėti** mygtuką, kad sukurtumėte kamerą

    ![Kameros nustatymai](../../../../../translated_images/lt/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera bus sukurta ir rodoma jutiklių sąraše.

    ![Sukurta kamera](../../../../../translated_images/lt/counterfit-camera.001ec52194c8ee5d.webp)

## Užprogramuokite kamerą

Dabar virtualųjį IoT įrenginį galima užprogramuoti naudoti virtualiąją kamerą.

### Užduotis – užprogramuoti kamerą

Užprogramuokite įrenginį.

1. Įsitikinkite, kad programa `fruit-quality-detector` atidaryta VS Code

1. Atidarykite failą `app.py` failą

1. Failo viršuje pridėkite šį kodą `app.py` programai prijungti prie CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Į failą `app.py` pridėkite šį kodą:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Šis kodas importuoja reikiamas bibliotekas, įskaitant `PiCamera` klasę iš bibliotekos counterfit_shims_picamera .

1. Po šiuo kodu pridėkite toliau pateiktą kodą, kad inicijuotumėte kamerą:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Šis kodas sukuria PiCamera objektą ir nustato 640x480 skiriamąją gebą. Nors palaikomos didesnės skiriamosios gebos, vaizdų klasifikatorius veikia su daug mažesniais vaizdais (227x227) , todėl nereikia fiksuoti ir siųsti didesnių vaizdų.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Po šiuo kodu pridėkite toliau pateiktą kodą, kad užfiksuotumėte vaizdą kaip dvejetainius duomenis:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Šis kodas sukuria `BytesIO` objektą dvejetainiams duomenims saugoti. Vaizdas iš kameros nuskaitomas kaip JPEG failas ir išsaugomas šiame objekte. Šiame objekte yra padėties indikatorius, rodantis, kurioje duomenų vietoje esama, kad prireikus į pabaigą būtų galima įrašyti daugiau duomenų, todėl eilutė `image.seek(0)` perkelia šią padėtį atgal į pradžią, kad vėliau būtų galima perskaityti visus duomenis.

1. Po šiuo kodu pridėkite toliau pateiktą kodą, kad išsaugotumėte vaizdą faile:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Šis kodas atidaro failą, pavadintą `image.jpg` rašymo režimu, tada nuskaito visus duomenis iš `BytesIO` objekto ir įrašo juos į failą.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Nustatykite vaizdą, kurį fiksuos CounterFit kamera. Galite nustatyti *Šaltinį* kaip *Failą*, ir įkelti vaizdo failą arba nustatyti *Šaltinį* kaip *Internetinę kamerą*, ir vaizdai bus fiksuojami jūsų internetine kamera. Pasirinkę nuotrauką arba internetinę kamerą, būtinai spustelėkite mygtuką **Nustatyti** .

    ![CounterFit su failu, nustatytu kaip vaizdo šaltinis, ir internetine kamera, kurios peržiūroje matomas žmogus, laikantis bananą](../../../../../translated_images/lt/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Vaizdas bus užfiksuotas ir išsaugotas kaip `image.jpg` dabartiniame aplanke. Šį failą matysite VS Code naršyklėje. Pasirinkite failą, kad peržiūrėtumėte vaizdą. Jei jį reikia pasukti, atitinkamai atnaujinkite eilutę `camera.rotation = 0` ir užfiksuokite kitą nuotrauką.

> 💁 Šį kodą rasite aplanke [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Kameros programa sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->