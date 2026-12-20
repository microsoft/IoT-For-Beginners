# Configurarea microfonului și a difuzoarelor - Raspberry Pi

În această parte a lecției, vei adăuga un microfon și difuzoare la Raspberry Pi.

## Hardware

Raspberry Pi are nevoie de un microfon.

Raspberry Pi nu are un microfon încorporat, așa că va trebui să adaugi unul extern. Există mai multe modalități de a face acest lucru:

* Microfon USB
* Căști cu microfon USB
* Dispozitiv USB all-in-one pentru conferințe
* Adaptor audio USB și microfon cu mufă de 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Nu toate microfoanele Bluetooth sunt compatibile cu Raspberry Pi, așa că, dacă ai un microfon sau căști Bluetooth, este posibil să întâmpini probleme la asociere sau la captarea sunetului.

Raspberry Pi-urile au o mufă pentru căști de 3,5 mm. O poți folosi pentru a conecta căști, căști cu microfon sau o boxă. De asemenea, poți adăuga boxe folosind:

* Sunet HDMI printr-un monitor sau televizor
* Boxe USB
* Căști cu microfon USB
* Dispozitiv USB all-in-one pentru conferințe
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) cu o boxă conectată fie la mufa de 3,5 mm, fie la portul JST

## Conectarea și configurarea microfonului și a difuzoarelor

Microfonul și difuzoarele trebuie conectate și configurate.

### Sarcină - conectarea și configurarea microfonului

1. Conectează microfonul folosind metoda potrivită. De exemplu, conectează-l la unul dintre porturile USB.

1. Dacă folosești ReSpeaker 2-Mics Pi HAT, poți scoate Grove base hat, apoi poți monta ReSpeaker hat în locul acestuia.

    ![Un Raspberry Pi cu un ReSpeaker hat](../../../../../translated_images/ro/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Vei avea nevoie de un buton Grove mai târziu în această lecție, dar unul este încorporat în acest hat, așa că Grove base hat nu este necesar.

    După montarea hat-ului, va trebui să instalezi niște drivere. Consultă [instrucțiunile de inițiere Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) pentru instrucțiuni de instalare a driverelor.

    > ⚠️ Instrucțiunile folosesc `git` pentru a clona un depozit. Dacă nu ai `git` instalat pe Pi, îl poți instala executând următoarea comandă:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Execută următoarea comandă în Terminal, fie pe Pi, fie conectat prin VS Code și o sesiune SSH la distanță, pentru a vedea informații despre microfonul conectat:

    ```sh
    arecord -l
    ```

    Vei vedea o listă cu microfoanele conectate. Va arăta aproximativ astfel:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Presupunând că ai un singur microfon, ar trebui să vezi o singură intrare. Configurarea microfoanelor poate fi dificilă în Linux, așa că cel mai simplu este să folosești un singur microfon și să deconectezi toate celelalte.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Sarcină - conectarea și configurarea difuzorului

1. Conectează difuzoarele folosind metoda potrivită.

1. Execută următoarea comandă în Terminal, fie pe Pi, fie conectat prin VS Code și o sesiune SSH la distanță, pentru a vedea informații despre difuzoarele conectate:

    ```sh
    aplay -l
    ```

    Vei vedea o listă cu difuzoarele conectate. Va arăta aproximativ astfel:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Vei vedea întotdeauna `card 0: Headphones` deoarece aceasta este mufa pentru căști încorporată. Dacă ai adăugat difuzoare suplimentare, cum ar fi o boxă USB, o vei vedea și pe aceasta în listă.

1. Dacă folosești o boxă suplimentară, nu una conectată la mufa pentru căști încorporată, trebuie să o configurezi ca implicită. Pentru aceasta, execută următoarea comandă:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Aceasta va deschide un fișier de configurare în `nano`, un editor de text în terminal. Derulează în jos folosind tastele săgeți de pe tastatură până când găsești următoarea linie:

    ```output
    defaults.pcm.card 0
    ```

    Schimbă valoarea din `0` cu numărul plăcii pe care vrei să o folosești, din lista returnată la executarea comenzii `aplay -l`. De exemplu, în rezultatul de mai sus există o a doua placă de sunet numită `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, care folosește placa 1. Pentru a o folosi, aș actualiza linia astfel:

    ```output
    defaults.pcm.card 1
    ```

    Setează această valoare la numărul plăcii potrivite. Poți naviga până la număr folosind tastele săgeți de pe tastatură, apoi îl poți șterge și introduce numărul nou, ca de obicei când editezi fișiere text.

1. Salvează modificările și închide fișierul apăsând `Ctrl+x`. Apasă `y` pentru a salva fișierul, apoi `return` pentru a selecta numele fișierului.

### Sarcină - testarea microfonului și a difuzorului

1. Execută următoarea comandă pentru a înregistra 5 secunde de sunet prin microfon:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    În timp ce comanda rulează, fă zgomot în microfon, de exemplu vorbind, cântând, făcând beatbox, cântând la un instrument sau orice altceva dorești.

1. După 5 secunde, înregistrarea se va opri. Execută următoarea comandă pentru a reda sunetul:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Vei auzi sunetul redat prin difuzoare. Reglează volumul de ieșire al boxei după cum este necesar.

1. Dacă trebuie să reglezi volumul portului de microfon încorporat sau amplificarea microfonului, poți folosi utilitarul `alsamixer` . Poți citi mai multe despre acest utilitar în pagina de manual [alsamixer pentru Linux](https://linux.die.net/man/1/alsamixer)

1. Dacă întâmpini erori la redarea sunetului, verifică placa pe care ai setat-o ca `defaults.pcm.card` în fișierul `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->