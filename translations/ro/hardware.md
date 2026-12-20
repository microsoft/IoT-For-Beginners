# Componente hardware

Litera **T** din IoT înseamnă **Things** și se referă la dispozitivele care interacționează cu lumea din jurul nostru. Fiecare proiect se bazează pe hardware din lumea reală, disponibil elevilor și pasionaților. Avem două opțiuni de hardware IoT, în funcție de preferințele personale, cunoștințele sau preferințele privind limbajele de programare, obiectivele de învățare și disponibilitate. Am pus la dispoziție și o versiune de „hardware virtual” pentru cei care nu au acces la hardware sau care vor să învețe mai multe înainte de a se hotărî să cumpere.

> 💁 Nu trebuie să cumpărați hardware IoT pentru a finaliza temele. Puteți face totul folosind hardware IoT virtual.

Opțiunile de hardware fizic sunt Arduino sau Raspberry Pi. Fiecare platformă are avantaje și dezavantaje, iar acestea sunt prezentate într-una dintre lecțiile inițiale. Dacă nu ați ales încă o platformă hardware, puteți consulta [lecția a doua din primul proiect](./1-getting-started/lessons/2-deeper-dive/README.md) pentru a decide ce platformă hardware vă interesează cel mai mult să învățați.

Hardware-ul specific a fost ales pentru a reduce complexitatea lecțiilor și a temelor. Deși este posibil să funcționeze și alte componente hardware, nu putem garanta că toate temele vor fi compatibile cu dispozitivul dumneavoastră fără hardware suplimentar. De exemplu, multe dispozitive Arduino nu au Wi-Fi, necesar pentru conectarea la cloud — terminalul Wio a fost ales deoarece are Wi-Fi încorporat.

Veți avea nevoie și de câteva lucruri care nu țin de tehnologie, precum pământ sau o plantă în ghiveci și fructe sau legume.

## Cumpărați kiturile

![Sigla Seeed Studios](../../translated_images/ro/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios a oferit cu amabilitate tot hardware-ul în kituri ușor de cumpărat:

### Arduino – Wio Terminal

**[IoT pentru începători cu Seeed și Microsoft – Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Kitul hardware Wio Terminal](../../translated_images/ro/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT pentru începători cu Seeed și Microsoft – Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Kitul hardware Raspberry Pi Terminal](../../translated_images/ro/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Tot codul pentru dispozitivele Arduino este scris în C++. Pentru a finaliza toate temele, veți avea nevoie de următoarele:

### Hardware Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opțional* - Cablu USB-C sau adaptor USB-A la USB-C. Wio Terminal are un port USB-C și este livrat cu un cablu USB-C la USB-A. Dacă PC-ul sau Mac-ul dumneavoastră are doar porturi USB-C, veți avea nevoie de un cablu USB-C sau de un adaptor USB-A la USB-C.

### Senzori și actuatoare specifice Arduino

Acestea sunt specifice utilizării dispozitivului Arduino Wio Terminal și nu sunt necesare pentru utilizarea Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Fire jumper pentru breadboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Căști sau alt difuzor cu mufă de 3,5 mm ori un difuzor JST, precum:
  * [Difuzor în carcasă închisă, mono – 2 W, 6 Ohmi](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Card microSD de cel mult 16 GB, împreună cu un cititor pentru a conecta cardul SD la computer, dacă acesta nu are unul încorporat. **NOTĂ** - Wio Terminal acceptă doar carduri SD de până la 16 GB; nu acceptă capacități mai mari.

## Raspberry Pi

Tot codul pentru dispozitivele Raspberry Pi este scris în Python. Pentru a finaliza toate temele, veți avea nevoie de următoarele:

### Hardware Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Ar trebui să funcționeze versiunile începând cu Pi 2B pentru temele din aceste lecții. Dacă intenționați să rulați VS Code direct pe Pi, este necesar un Pi 4 cu cel puțin 2 GB de RAM. Dacă veți accesa Pi de la distanță, va funcționa orice model începând cu Pi 2B.
* Card microSD (Puteți cumpăra kituri Raspberry Pi care includ un card microSD), împreună cu un cititor pentru a conecta cardul SD la computer, dacă acesta nu are unul încorporat.
* Sursă de alimentare USB (Puteți cumpăra kituri Raspberry Pi 4 care includ o sursă de alimentare). Dacă folosiți un Raspberry Pi 4, aveți nevoie de o sursă de alimentare USB-C; dispozitivele mai vechi au nevoie de o sursă de alimentare micro-USB.

### Senzori și actuatoare specifice Raspberry Pi

Acestea sunt specifice utilizării Raspberry Pi și nu sunt necesare pentru utilizarea dispozitivului Arduino.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Modul de cameră Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Microfon și difuzor:

  Folosiți una dintre următoarele variante (sau un echivalent):
  * Orice microfon USB împreună cu un difuzor USB, un difuzor cu cablu cu mufă de 3,5 mm sau ieșirea audio HDMI, dacă Raspberry Pi este conectat la un monitor sau televizor cu difuzoare
  * Orice set de căști USB cu microfon încorporat
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) împreună cu
    * Căști sau alt difuzor cu mufă de 3,5 mm ori un difuzor JST, precum:
    * [Difuzor în carcasă închisă, mono – 2 W, 6 Ohmi](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Difuzor USB pentru conferințe](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Senzor de lumină Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Buton Grove](https://www.seeedstudio.com/Grove-Button.html)

## Senzori și actuatoare

Majoritatea senzorilor și actuatoarelor necesare sunt folosite atât în parcursul de învățare Arduino, cât și în cel Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Senzor Grove de umiditate și temperatură](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Senzor capacitiv Grove de umiditate a solului](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Releu Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [Senzor Grove de poziționare GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Senzor Grove de distanță Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Hardware opțional

Lecțiile despre udarea automată folosesc un releu. Opțional, puteți conecta acest releu la o pompă de apă alimentată prin USB, folosind hardware-ul de mai jos.

* [Pompă de apă de 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Terminal USB](https://www.adafruit.com/product/3628)
* Tuburi din silicon
* Fire roșu și negru
* Șurubelniță mică cu cap plat

## Hardware virtual

Parcursul cu hardware virtual oferă simulatoare pentru senzori și actuatoare, implementate în Python. În funcție de hardware-ul disponibil, le puteți rula pe dispozitivul obișnuit de dezvoltare, precum un Mac sau PC, ori pe un Raspberry Pi, simulând doar hardware-ul pe care nu îl aveți. De exemplu, dacă aveți camera Raspberry Pi, dar nu și senzorii Grove, veți putea rula codul dispozitivului virtual pe Pi și simula senzorii Grove, folosind totodată o cameră fizică.

Hardware-ul virtual va folosi [proiectul CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Pentru a parcurge aceste lecții, veți avea nevoie de o cameră web, un microfon și o ieșire audio, precum difuzoare sau căști. Acestea pot fi încorporate sau externe și trebuie configurate pentru a funcționa cu sistemul dumneavoastră de operare și a fi disponibile pentru toate aplicațiile.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->