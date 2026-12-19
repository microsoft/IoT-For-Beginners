# Snimanje slike – Raspberry Pi

U ovom ćete dijelu lekcije dodati senzor kamere na Raspberry Pi i očitavati slike s njega.

## Hardver

Raspberry Pi treba kameru.

Kamera koju ćete upotrijebiti jest [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Ova je kamera osmišljena za rad s Raspberry Pi uređajem i povezuje se putem namjenskog priključka na Pi uređaju.

> 💁 Ova kamera koristi [Camera Serial Interface, protokol udruženja Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), poznat kao MIPI-CSI. To je namjenski protokol za slanje slika

## Povezivanje kamere

Kameru možete povezati s Raspberry Pi uređajem pomoću trakastog kabela.

### Zadatak – povezivanje kamere

![Kamera Raspberry Pi](../../../../../translated_images/hr/pi-camera-module.4278753c31bd6e75.webp)

1. Isključite Pi.

1. Povežite trakasti kabel koji ste dobili s kamerom. Da biste to učinili, nježno povucite crnu plastičnu kopču u držaču kako biste je malo izvukli, a zatim gurnite kabel u utičnicu tako da je plava strana okrenuta od leće, a metalne kontaktne trake prema leći. Kad kabel umetnete do kraja, vratite crnu plastičnu kopču na mjesto.

    Animaciju koja prikazuje otvaranje kopče i umetanje kabela možete pronaći u dokumentaciji [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Trakasti kabel umetnut u modul kamere](../../../../../translated_images/hr/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Uklonite Grove Base Hat s Pi uređaja.

1. Provucite trakasti kabel kroz utor za kameru na Grove Base Hat uređaju. Provjerite je li plava strana kabela okrenuta prema analognim priključcima s oznakama **A0**, **A1** i tako dalje.

    ![Trakasti kabel provučen kroz Grove Base Hat](../../../../../translated_images/hr/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Umetnite trakasti kabel u priključak kamere na Pi uređaju. Ponovno podignite crnu plastičnu kopču, umetnite kabel, a zatim vratite kopču na mjesto. Plava strana kabela trebala bi biti okrenuta prema USB i Ethernet priključcima.

    ![Trakasti kabel povezan s utičnicom kamere na Pi uređaju](../../../../../translated_images/hr/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Ponovno postavite Grove Base Hat

## Programiranje kamere

Raspberry Pi sada se može programirati za upotrebu kamere pomoću biblioteke [PiCamera](https://pypi.org/project/picamera/) za Python.

### Zadatak – uključivanje naslijeđenog načina rada kamere

Nažalost, s izlaskom Raspberry Pi OS Bullseye promijenio se softver kamere koji dolazi s operacijskim sustavom, pa PiCamera prema zadanim postavkama više ne radi. U izradi je zamjena pod nazivom PiCamera2, no još nije spremna za upotrebu.

Zasad možete postaviti Pi u naslijeđeni način rada kamere kako bi PiCamera radila. Utičnica kamere također je prema zadanim postavkama onemogućena, no uključivanjem naslijeđenog softvera kamere automatski se omogućuje i utičnica.

1. Uključite Pi i pričekajte da se pokrene

1. Pokrenite VS Code izravno na Pi uređaju ili se povežite putem proširenja Remote SSH.

1. U terminalu pokrenite sljedeće naredbe:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Time ćete promijeniti postavku za uključivanje naslijeđenog softvera kamere, a zatim ponovno pokrenuti Pi kako bi promjena postavke stupila na snagu.

1. Pričekajte da se Pi ponovno pokrene, a zatim ponovno pokrenite VS Code.

### Zadatak – programiranje kamere

Programirajte uređaj.

1. U terminalu stvorite novu mapu u `pi` početnom direktoriju korisnika pod nazivom `fruit-quality-detector`. U toj mapi stvorite datoteku pod nazivom `app.py`.

1. Otvorite ovu mapu u VS Codeu

1. Za rad s kamerom možete upotrijebiti biblioteku PiCamera za Python. Instalirajte paket Pip pomoću sljedeće naredbe:

    ```sh
    pip3 install picamera
    ```

1. Dodajte sljedeći kod u svoju `app.py` datoteku:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Ovaj kod uvozi neke potrebne biblioteke, uključujući biblioteku `PiCamera` .

1. Dodajte sljedeći kod ispod ovoga da biste inicijalizirali kameru:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Ovaj kod stvara objekt PiCamera i postavlja razlučivost na 640x480. Iako su podržane i veće razlučivosti (do 3280x2464), klasifikator slika radi sa znatno manjim slikama (227x227) pa nema potrebe za snimanjem i slanjem većih slika.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/hr/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Pokretanje kamere traje nekoliko sekundi, stoga `time.sleep(2)`

1. Dodajte sljedeći kod ispod ovoga da biste snimili sliku kao binarne podatke:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ovaj kod stvara objekt `BytesIO` za pohranu binarnih podataka. Slika se s kamere čita kao JPEG datoteka i pohranjuje u taj objekt. Taj objekt ima pokazivač položaja koji označava gdje se nalazi u podacima, tako da se po potrebi na kraj mogu zapisati dodatni podaci. Zato redak `image.seek(0)` vraća taj položaj na početak kako bi se svi podaci kasnije mogli pročitati.

1. Ispod toga dodajte sljedeće da biste spremili sliku u datoteku:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ovaj kod otvara datoteku pod nazivom `image.jpg` za pisanje, zatim čita sve podatke iz objekta `BytesIO` i zapisuje ih u datoteku.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Usmjerite kameru prema nečemu i pokrenite ovaj kod.

1. Slika će se snimiti i spremiti kao `image.jpg` u trenutačnoj mapi. Tu ćete datoteku vidjeti u pregledniku VS Codea. Odaberite datoteku da biste pogledali sliku. Ako je treba zakrenuti, po potrebi ažurirajte redak `camera.rotation = 0` i snimite novu fotografiju.

> 💁 Ovaj kod možete pronaći u mapi [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Uspješno ste izradili program za kameru!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->