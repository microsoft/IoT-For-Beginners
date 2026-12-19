# Zajem slike – Raspberry Pi

V tem delu lekcije boste Raspberry Pi dodali tipalo kamere in z njega brali slike.

## Strojna oprema

Raspberry Pi potrebuje kamero.

Kamera, ki jo boste uporabljali, je [modul kamere Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/). Ta kamera je zasnovana za uporabo z Raspberry Pi in se poveže prek namenskega priključka na plošči Pi.

> 💁 Ta kamera uporablja [Camera Serial Interface, protokol združenja Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), znan kot MIPI-CSI. To je namenski protokol za pošiljanje slik

## Priključite kamero

Kamera se lahko z Raspberry Pi poveže s trakastim kablom.

### Naloga – priključite kamero

![Kamera Raspberry Pi](../../../../../translated_images/sl/pi-camera-module.4278753c31bd6e75.webp)

1. Izklopite Pi.

1. Trakasti kabel, priložen kameri, priključite na kamero. To storite tako, da nežno povlečete črno plastično sponko na držalu, da nekoliko izskoči, nato kabel potisnete v vtičnico tako, da je modra stran obrnjena stran od objektiva, kovinski kontakti pa proti objektivu. Ko je kabel povsem vstavljen, potisnite črno plastično sponko nazaj na svoje mesto.

    Animacijo, ki prikazuje odpiranje sponke in vstavljanje kabla, najdete v dokumentaciji [začetnega uvoda v modul kamere Raspberry Pi](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Trakasti kabel, vstavljen v modul kamere](../../../../../translated_images/sl/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Odstranite Grove Base Hat s plošče Pi.

1. Napeljite trakasti kabel skozi režo za kamero v napravi Grove Base Hat. Prepričajte se, da je modra stran kabla obrnjena proti analognim priključkom z oznakami **A0**, **A1** itd.

    ![Trakasti kabel, napeljan skozi napravo Grove Base Hat](../../../../../translated_images/sl/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Trakasti kabel vstavite v priključek kamere na plošči Pi. Znova povlecite črno plastično sponko navzgor, vstavite kabel in nato sponko potisnite nazaj. Modra stran kabla mora biti obrnjena proti priključkoma USB in Ethernet.

    ![Trakasti kabel, priključen v vtičnico kamere na plošči Pi](../../../../../translated_images/sl/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Znova namestite Grove Base Hat

## Programiranje kamere

Raspberry Pi je zdaj mogoče programirati za uporabo kamere z uporabo knjižnice [PiCamera](https://pypi.org/project/picamera/) za Python.

### Naloga – omogočite način združljivosti s starejšo kamero

Na žalost se je z izdajo Raspberry Pi OS Bullseye programska oprema za kamero, ki je bila priložena operacijskemu sistemu, spremenila, zato PiCamera privzeto ne deluje več. V pripravi je nadomestna knjižnica PiCamera2, vendar je še ni mogoče uporabljati.

Za zdaj lahko Pi nastavite v način združljivosti s starejšo kamero, da bo PiCamera delovala. Tudi vtičnica kamere je privzeto onemogočena, vendar se ob vklopu programske opreme za starejšo kamero samodejno omogoči.

1. Vklopite Pi in počakajte, da se zažene

1. Zaženite VS Code neposredno na napravi Pi ali se povežite z razširitvijo Remote SSH.

1. V terminalu zaženite naslednje ukaze:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    S tem preklopite nastavitev, ki omogoča programsko opremo za starejšo kamero, nato pa znova zaženete Pi, da nastavitev začne veljati.

1. Počakajte, da se Pi znova zažene, nato znova zaženite VS Code.

### Naloga – programirajte kamero

Programirajte napravo.

1. V terminalu ustvarite novo mapo v `pi` domačem imeniku uporabnika z imenom `fruit-quality-detector`. V tej mapi ustvarite datoteko z imenom `app.py`.

1. To mapo odprite v VS Code

1. Za interakcijo s kamero lahko uporabite knjižnico PiCamera za Python. Namestite paket Pip z naslednjim ukazom:

    ```sh
    pip3 install picamera
    ```

1. V svojo `app.py` datoteko dodajte naslednjo kodo:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Ta koda uvozi nekaj potrebnih knjižnic, vključno s knjižnico `PiCamera` .

1. Spodaj dodajte naslednjo kodo, da inicializirate kamero:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Ta koda ustvari objekt PiCamera in nastavi ločljivost na 640 × 480. Čeprav so podprte tudi višje ločljivosti (do 3280 × 2464), razvrščevalnik slik deluje z veliko manjšimi slikami (227 × 227) zato ni treba zajemati in pošiljati večjih slik.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/sl/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kamera potrebuje nekaj sekund, da se zažene, zato uporabite `time.sleep(2)`

1. Spodaj dodajte naslednjo kodo, da zajamete sliko kot binarne podatke:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ta koda ustvari objekt `BytesIO` za shranjevanje binarnih podatkov. Slika se iz kamere prebere kot datoteka JPEG in shrani v ta objekt. Objekt ima kazalnik položaja, ki označuje, kje v podatkih se nahaja, tako da je po potrebi mogoče na konec zapisati še več podatkov, zato vrstica `image.seek(0)` ta položaj premakne nazaj na začetek, da je mogoče pozneje prebrati vse podatke.

1. Spodaj dodajte naslednjo kodo, da sliko shranite v datoteko:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ta koda odpre datoteko z imenom `image.jpg` za pisanje, nato pa prebere vse podatke iz objekta `BytesIO` in jih zapiše v datoteko.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Usmerite kamero proti nečemu in zaženite to kodo.

1. Slika bo zajeta in shranjena kot `image.jpg` v trenutni mapi. To datoteko boste videli v raziskovalcu VS Code. Izberite datoteko za ogled slike. Če jo je treba zasukati, po potrebi posodobite vrstico `camera.rotation = 0` in posnemite novo sliko.

> 💁 To kodo najdete v mapi [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Program za kamero je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->