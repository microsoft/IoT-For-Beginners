# Capturarea unei imagini - Hardware IoT virtual

În această parte a lecției, veți adăuga un senzor de cameră la dispozitivul IoT virtual și veți citi imagini de la acesta.

## Hardware

Dispozitivul IoT virtual va folosi o cameră simulată care trimite fie imagini din fișiere, fie imagini de la camera web.

### Adăugați camera la CounterFit

Pentru a folosi o cameră virtuală, trebuie să adăugați una în aplicația CounterFit

#### Sarcină - adăugați camera la CounterFit

Adăugați camera în aplicația CounterFit.

1. Creați pe computer o aplicație Python nouă, într-un folder numit `fruit-quality-detector` cu un singur fișier numit `app.py` și un mediu virtual Python, apoi adăugați pachetele Pip CounterFit.

    > ⚠️ Dacă este necesar, puteți consulta [instrucțiunile pentru crearea și configurarea unui proiect Python CounterFit din lecția 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instalați un pachet Pip suplimentar pentru a instala un shim CounterFit care poate comunica cu senzorii Camera, simulând o parte din [pachetul Pip Picamera](https://pypi.org/project/picamera/). Asigurați-vă că îl instalați dintr-un terminal cu mediul virtual activat.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Asigurați-vă că aplicația web CounterFit rulează

1. Creați o cameră:

    1. În caseta *Creare senzor* din panoul *Senzori* , deschideți lista derulantă din caseta *Tip de senzor* și selectați *Cameră*.

    1. Setați *Numele* la `Picamera`

    1. Selectați butonul **Adăugare** pentru a crea camera

    ![Setările camerei](../../../../../translated_images/ro/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Camera va fi creată și va apărea în lista de senzori.

    ![Camera creată](../../../../../translated_images/ro/counterfit-camera.001ec52194c8ee5d.webp)

## Programați camera

Acum, dispozitivul IoT virtual poate fi programat să folosească camera virtuală.

### Sarcină - programați camera

Programați dispozitivul.

1. Asigurați-vă că aplicația `fruit-quality-detector` este deschisă în VS Code

1. Deschideți fișierul `app.py` fișier

1. Adăugați următorul cod la începutul fișierului `app.py` pentru a conecta aplicația la CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adăugați următorul cod în fișierul `app.py` :

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Acest cod importă câteva biblioteci necesare, inclusiv clasa `PiCamera` din biblioteca counterfit_shims_picamera .

1. Adăugați codul următor mai jos pentru a inițializa camera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Acest cod creează un obiect PiCamera și setează rezoluția la 640x480. Deși sunt acceptate rezoluții mai mari, clasificatorul de imagini funcționează cu imagini mult mai mici (227x227) așadar nu este nevoie să capturați și să trimiteți imagini mai mari.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Adăugați codul următor mai jos pentru a captura imaginea ca date binare:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Acest cod creează un obiect `BytesIO` pentru a stoca date binare. Imaginea este citită de la cameră ca fișier JPEG și stocată în acest obiect. Obiectul are un indicator de poziție care arată unde se află în date, astfel încât, dacă este necesar, să poată fi scrise mai multe date la sfârșit; prin urmare, linia `image.seek(0)` mută această poziție la început, astfel încât toate datele să poată fi citite ulterior.

1. Mai jos, adăugați codul următor pentru a salva imaginea într-un fișier:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Acest cod deschide pentru scriere un fișier numit `image.jpg` , apoi citește toate datele din obiectul `BytesIO` și le scrie în fișier.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Configurați imaginea pe care o va captura camera din CounterFit. Puteți seta *Sursa* la *Fișier*, și apoi să încărcați un fișier imagine sau puteți seta *Sursa* la *Cameră web*, pentru a captura imagini cu camera web. Asigurați-vă că selectați butonul **Setare** după ce selectați o imagine sau camera web.

    ![CounterFit cu un fișier setat ca sursă a imaginii și cu o cameră web configurată să afișeze, în previzualizare, o persoană care ține o banană](../../../../../translated_images/ro/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. O imagine va fi capturată și salvată ca `image.jpg` în folderul curent. Veți vedea acest fișier în exploratorul VS Code. Selectați fișierul pentru a vedea imaginea. Dacă trebuie rotită, actualizați linia `camera.rotation = 0` după cum este necesar și faceți o altă fotografie.

> 💁 Puteți găsi acest cod în folderul [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Programul camerei a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->