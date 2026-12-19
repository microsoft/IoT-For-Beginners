# Snimanje slike – virtualni IoT hardver

U ovom dijelu lekcije dodat ćete senzor kamere svom virtualnom IoT uređaju i čitati slike s njega.

## Hardver

Virtualni IoT uređaj upotrebljavat će simuliranu kameru koja šalje slike iz datoteka ili s vaše web-kamere.

### Dodavanje kamere u CounterFit

Da biste upotrebljavali virtualnu kameru, trebate je dodati u aplikaciju CounterFit

#### Zadatak – dodavanje kamere u CounterFit

Dodajte kameru u aplikaciju CounterFit.

1. Stvorite novu Python aplikaciju na računalu u mapi naziva `fruit-quality-detector` s jednom datotekom naziva `app.py` i virtualnim okruženjem za Python te dodajte pakete pip za CounterFit.

    > ⚠️ Ako je potrebno, možete pogledati [upute za stvaranje i postavljanje Python projekta CounterFit u lekciji 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instalirajte dodatni paket Pip da biste instalirali shim za CounterFit koji može komunicirati sa senzorima kamere simulirajući neke funkcije [Pip paketa Picamera](https://pypi.org/project/picamera/). Obavezno ga instalirajte u terminalu s aktiviranim virtualnim okruženjem.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Provjerite je li web-aplikacija CounterFit pokrenuta

1. Stvorite kameru:

    1. U okviru *Stvori senzor* na ploči *Senzori* otvorite padajući izbornik *Vrsta senzora* i odaberite *Kamera*.

    1. Postavite *Naziv* na `Picamera`

    1. Odaberite **Dodaj** da biste stvorili kameru

    ![Postavke kamere](../../../../../translated_images/hr/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera će se stvoriti i pojaviti na popisu senzora.

    ![Stvorena kamera](../../../../../translated_images/hr/counterfit-camera.001ec52194c8ee5d.webp)

## Programirajte kameru

Virtualni IoT uređaj sada se može programirati za upotrebu virtualne kamere.

### Zadatak – programiranje kamere

Programirajte uređaj.

1. Provjerite je li aplikacija `fruit-quality-detector` otvorena u VS Codeu

1. Otvorite datoteku `app.py` datoteku

1. Dodajte sljedeći kod na vrh datoteke `app.py` da biste povezali aplikaciju s CounterFitom:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Dodajte sljedeći kod u datoteku `app.py` :

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Ovaj kod uvozi neke potrebne biblioteke, uključujući klasu `PiCamera` iz biblioteke counterfit_shims_picamera .

1. Dodajte sljedeći kod ispod ovoga da biste inicijalizirali kameru:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Ovaj kod stvara objekt PiCamera i postavlja razlučivost na 640x480. Iako su podržane i veće razlučivosti, klasifikator slika radi s mnogo manjim slikama (227x227) pa nema potrebe snimati i slati veće slike.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Dodajte sljedeći kod ispod ovoga da biste snimili sliku kao binarne podatke:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ovaj kod stvara objekt `BytesIO` za pohranu binarnih podataka. Slika se čita s kamere kao JPEG datoteka i pohranjuje u taj objekt. Taj objekt ima pokazivač položaja koji pokazuje gdje se nalazi u podacima, tako da se po potrebi može dodati još podataka na kraj, pa redak `image.seek(0)` vraća taj položaj na početak kako bi se svi podaci kasnije mogli pročitati.

1. Ispod toga dodajte sljedeće da biste spremili sliku u datoteku:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ovaj kod otvara datoteku naziva `image.jpg` za pisanje, a zatim čita sve podatke iz objekta `BytesIO` i zapisuje ih u datoteku.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Konfigurirajte sliku koju će kamera u CounterFitu snimiti. Možete postaviti *Izvor* na *Datoteka*, i zatim prenijeti slikovnu datoteku ili postaviti *Izvor* na *Web-kamera*, pa će se slike snimati s vaše web-kamere. Obavezno odaberite gumb **Postavi** nakon odabira slike ili web-kamere.

    ![CounterFit s datotekom postavljenom kao izvorom slike i web-kamerom koja u pretpregledu prikazuje osobu kako drži bananu](../../../../../translated_images/hr/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Slika će se snimiti i spremiti kao `image.jpg` u trenutačnoj mapi. Tu ćete datoteku vidjeti u pregledniku VS Codea. Odaberite je da biste pogledali sliku. Ako je treba zakrenuti, ažurirajte redak `camera.rotation = 0` prema potrebi i snimite još jednu fotografiju.

> 💁 Taj kod možete pronaći u mapi [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) mapi.

😀 Uspješno ste napisali program za kameru!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->