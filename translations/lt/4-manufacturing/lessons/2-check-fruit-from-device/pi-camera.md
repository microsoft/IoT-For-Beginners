# Užfiksuokite vaizdą – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite kameros jutiklį ir nuskaitysite iš jo vaizdus.

## Aparatinė įranga

Raspberry Pi reikia kameros.

Naudojama kamera yra [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Ši kamera skirta darbui su Raspberry Pi ir prijungiama prie specialios jungties Pi plokštėje.

> 💁 Ši kamera naudoja [Camera Serial Interface – protokolą, sukurtą Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), žinomą kaip MIPI-CSI. Tai specialus vaizdų perdavimo protokolas

## Prijunkite kamerą

Kamerą prie Raspberry Pi galima prijungti plokščiuoju kabeliu.

### Užduotis – prijunkite kamerą

![Raspberry Pi kamera](../../../../../translated_images/lt/pi-camera-module.4278753c31bd6e75.webp)

1. Išjunkite Pi.

1. Prijunkite prie kameros pridedamą plokščiąjį kabelį. Norėdami tai padaryti, švelniai patraukite juodą plastikinį laikiklio spaustuką, kad jis šiek tiek išlįstų, tada įstumkite kabelį į lizdą taip, kad mėlynoji pusė būtų nukreipta nuo objektyvo, o metaliniai kontaktai – į objektyvo pusę. Kai kabelis bus įkištas iki galo, įspauskite juodą plastikinį spaustuką atgal į vietą.

    Animaciją, kurioje parodyta, kaip atidaryti spaustuką ir įkišti kabelį, rasite [Raspberry Pi dokumentacijoje „Getting Started with the Camera module“](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Į kameros modulį įkištas plokščiasis kabelis](../../../../../translated_images/lt/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Nuimkite Grove Base Hat nuo Pi.

1. Perkiškite plokščiąjį kabelį per Grove Base Hat kameros angą. Įsitikinkite, kad mėlynoji kabelio pusė nukreipta į analoginius prievadus, pažymėtus **A0**, **A1** ir t. t.

    ![Plokščiasis kabelis, perkištas per Grove Base Hat](../../../../../translated_images/lt/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Įkiškite plokščiąjį kabelį į Pi kameros prievadą. Vėl pakelkite juodą plastikinį spaustuką, įkiškite kabelį ir įspauskite spaustuką atgal į vietą. Mėlynoji kabelio pusė turi būti nukreipta į USB ir eterneto prievadus.

    ![Plokščiasis kabelis, prijungtas prie Pi kameros lizdo](../../../../../translated_images/lt/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Vėl uždėkite Grove Base Hat

## Programuokite kamerą

Dabar Raspberry Pi galima užprogramuoti naudoti kamerą, pasitelkus [PiCamera](https://pypi.org/project/picamera/) Python biblioteką.

### Užduotis – įjunkite senąjį kameros režimą

Deja, išleidus Raspberry Pi OS Bullseye, kartu su OS pateikta kameros programinė įranga pasikeitė, todėl PiCamera pagal numatytuosius nustatymus nebeveikia. Kuriama ją pakeisianti PiCamera2, tačiau ji dar neparuošta naudoti.

Kol kas galite įjungti senąjį kameros režimą savo Pi įrenginyje, kad veiktų PiCamera. Be to, kameros lizdas pagal numatytuosius nustatymus yra išjungtas, tačiau įjungus senąją kameros programinę įrangą jis aktyvuojamas automatiškai.

1. Įjunkite Pi ir palaukite, kol jis bus paleistas.

1. Paleiskite VS Code tiesiogiai Pi įrenginyje arba prisijunkite naudodami Remote SSH plėtinį.

1. Terminale vykdykite šias komandas:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Taip bus pakeista nuostata, įjungianti senąją kameros programinę įrangą, o tada Pi bus paleistas iš naujo, kad pakeitimas įsigaliotų.

1. Palaukite, kol Pi bus paleistas iš naujo, tada vėl paleiskite VS Code.

### Užduotis – programuokite kamerą

Užprogramuokite įrenginį.

1. Terminale sukurkite naują aplanką `pi` naudotojo namų kataloge, pavadinimu `fruit-quality-detector`. Šiame aplanke sukurkite failą, pavadintą `app.py`.

1. Atidarykite šį aplanką programoje VS Code

1. Kamerai valdyti galite naudoti PiCamera Python biblioteką. Įdiekite Pip paketą šia komanda:

    ```sh
    pip3 install picamera
    ```

1. Į savo `app.py` failą įtraukite toliau pateiktą kodą:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Šis kodas importuoja reikalingas bibliotekas, įskaitant `PiCamera` biblioteką.

1. Po šiuo kodu įtraukite toliau pateiktą kodą kamerai inicijuoti:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Šis kodas sukuria PiCamera objektą ir nustato 640x480 skiriamąją gebą. Nors palaikomos ir didesnės skiriamosios gebos, (iki 3280x2464), vaizdų klasifikatorius veikia su daug mažesniais vaizdais, (227x227) todėl nereikia fiksuoti ir siųsti didesnių vaizdų.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/lt/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kamerai įsijungti reikia kelių sekundžių, todėl `time.sleep(2)`

1. Po šiuo kodu įtraukite toliau pateiktą kodą vaizdui kaip dvejetainiams duomenims užfiksuoti:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Šis kodas sukuria `BytesIO` objektą dvejetainiams duomenims saugoti. Vaizdas nuskaitomas iš kameros kaip JPEG failas ir įrašomas į šį objektą. Objektas turi pozicijos žymeklį, rodantį jo vietą duomenyse, kad prireikus būtų galima įrašyti daugiau duomenų pabaigoje, todėl `image.seek(0)` eilutė grąžina šią poziciją į pradžią, kad vėliau būtų galima nuskaityti visus duomenis.

1. Po šiuo kodu įtraukite toliau pateiktą kodą vaizdui į failą išsaugoti:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Šis kodas atidaro failą, pavadintą `image.jpg` rašymui, tada nuskaito visus duomenis iš `BytesIO` objekto ir įrašo juos į failą.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Nukreipkite kamerą į kokį nors objektą ir paleiskite šį kodą.

1. Vaizdas bus užfiksuotas ir išsaugotas dabartiniame aplanke kaip `image.jpg` . Šį failą matysite VS Code naršyklėje. Pasirinkite failą, kad peržiūrėtumėte vaizdą. Jei jį reikia pasukti, atitinkamai pakeiskite `camera.rotation = 0` eilutę ir užfiksuokite kitą vaizdą.

> 💁 Šį kodą rasite aplanke [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Kameros programa veikia!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->