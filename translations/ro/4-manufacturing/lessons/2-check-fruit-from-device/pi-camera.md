# Capturarea unei imagini - Raspberry Pi

În această parte a lecției, vei adăuga un senzor de cameră la Raspberry Pi și vei citi imagini de pe acesta.

## Hardware

Raspberry Pi are nevoie de o cameră.

Camera pe care o vei folosi este o [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Această cameră este concepută să funcționeze cu Raspberry Pi și se conectează printr-un conector dedicat de pe Pi.

> 💁 Această cameră folosește [Camera Serial Interface, un protocol al Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), cunoscut sub numele de MIPI-CSI. Acesta este un protocol dedicat pentru transmiterea imaginilor

## Conectarea camerei

Camera poate fi conectată la Raspberry Pi folosind un cablu panglică.

### Sarcină - conectarea camerei

![O cameră Raspberry Pi](../../../../../translated_images/ro/pi-camera-module.4278753c31bd6e75.webp)

1. Oprește Pi-ul.

1. Conectează la cameră cablul panglică inclus cu aceasta. Pentru a face acest lucru, trage ușor de clema din plastic negru din suport, astfel încât să iasă puțin, apoi introdu cablul în mufă, cu partea albastră orientată în direcția opusă obiectivului și benzile metalice ale pinilor orientate spre obiectiv. După ce cablul este introdus complet, împinge clema din plastic negru înapoi la locul ei.

    Poți găsi o animație care arată cum se deschide clema și se introduce cablul în [documentația Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Cablul panglică introdus în modulul camerei](../../../../../translated_images/ro/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Scoate Grove Base Hat de pe Pi.

1. Treci cablul panglică prin fanta pentru cameră din Grove Base Hat. Asigură-te că partea albastră a cablului este orientată spre porturile analogice etichetate **A0**, **A1** etc.

    ![Cablul panglică trecut prin Grove Base Hat](../../../../../translated_images/ro/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Introdu cablul panglică în portul camerei de pe Pi. Din nou, ridică clema din plastic negru, introdu cablul, apoi împinge clema înapoi la locul ei. Partea albastră a cablului trebuie să fie orientată spre porturile USB și Ethernet.

    ![Cablul panglică conectat la mufa camerei de pe Pi](../../../../../translated_images/ro/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Montează la loc Grove Base Hat

## Programarea camerei

Acum Raspberry Pi poate fi programat să folosească această cameră cu ajutorul bibliotecii Python [PiCamera](https://pypi.org/project/picamera/) .

### Sarcină - activarea modului camerei vechi

Din păcate, odată cu lansarea Raspberry Pi OS Bullseye, software-ul camerei inclus în sistemul de operare s-a schimbat, ceea ce înseamnă că, în mod implicit, PiCamera nu mai funcționează. Este în curs de dezvoltare un înlocuitor numit PiCamera2, dar acesta nu este încă gata de utilizare.

Deocamdată, poți seta Pi-ul în modul camerei vechi pentru a permite funcționarea PiCamera. Mufa camerei este, de asemenea, dezactivată în mod implicit, dar activarea software-ului camerei vechi activează automat și mufa.

1. Pornește Pi-ul și așteaptă să se încarce

1. Lansează VS Code direct pe Pi sau conectează-te prin extensia Remote SSH.

1. Execută următoarele comenzi în terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Aceasta va comuta o setare pentru a activa software-ul camerei vechi, apoi va reporni Pi-ul pentru ca setarea să intre în vigoare.

1. Așteaptă ca Pi-ul să repornească, apoi lansează din nou VS Code.

### Sarcină - programarea camerei

Programează dispozitivul.

1. Din terminal, creează un dosar nou în `pi` directorul de domiciliu al utilizatorului, numit `fruit-quality-detector`. Creează în acest dosar un fișier numit `app.py`.

1. Deschide acest dosar în VS Code

1. Pentru a interacționa cu camera, poți folosi biblioteca Python PiCamera. Instalează pachetul Pip pentru aceasta cu următoarea comandă:

    ```sh
    pip3 install picamera
    ```

1. Adaugă următorul cod în fișierul tău `app.py` :

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Acest cod importă câteva biblioteci necesare, inclusiv biblioteca `PiCamera` .

1. Adaugă codul următor dedesubt pentru a inițializa camera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Acest cod creează un obiect PiCamera și setează rezoluția la 640x480. Deși sunt acceptate rezoluții mai mari (până la 3280x2464), clasificatorul de imagini funcționează cu imagini mult mai mici (227x227) așa că nu este nevoie să capturezi și să trimiți imagini mai mari.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/ro/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Pornirea camerei durează câteva secunde, de aceea `time.sleep(2)`

1. Adaugă codul următor dedesubt pentru a captura imaginea ca date binare:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Acest cod creează un obiect `BytesIO` pentru a stoca date binare. Imaginea este citită de pe cameră ca fișier JPEG și stocată în acest obiect. Acest obiect are un indicator de poziție care arată unde se află în date, astfel încât, dacă este nevoie, să se poată scrie mai multe date la final; prin urmare, linia `image.seek(0)` mută această poziție la început, astfel încât toate datele să poată fi citite ulterior.

1. Dedesubt, adaugă următorul cod pentru a salva imaginea într-un fișier:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Acest cod deschide un fișier numit `image.jpg` în modul de scriere, apoi citește toate datele din obiectul `BytesIO` și le scrie în fișier.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Îndreaptă camera spre ceva și execută acest cod.

1. Imaginea va fi capturată și salvată ca `image.jpg` în dosarul curent. Vei vedea acest fișier în exploratorul VS Code. Selectează fișierul pentru a vizualiza imaginea. Dacă trebuie rotită, actualizează linia `camera.rotation = 0` după cum este necesar și fă o altă fotografie.

> 💁 Poți găsi acest cod în dosarul [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Programul camerei a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->