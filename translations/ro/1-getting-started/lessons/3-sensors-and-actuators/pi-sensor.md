# Construiește o lampă de veghe - Raspberry Pi

În această parte a lecției, vei adăuga un senzor de lumină la Raspberry Pi.

## Hardware

Senzorul folosit în această lecție este un **senzor de lumină** care folosește o [fotodiodă](https://wikipedia.org/wiki/Photodiode) pentru a transforma lumina într-un semnal electric. Acesta este un senzor analogic care trimite o valoare întreagă de la 0 la 1.000, indicând o cantitate relativă de lumină, care nu corespunde niciunei unități de măsură standard, precum [lux](https://wikipedia.org/wiki/Lux).

Senzorul de lumină este un senzor Grove extern și trebuie conectat la Grove Base Hat de pe Raspberry Pi.

### Conectează senzorul de lumină

Senzorul de lumină Grove, folosit pentru a detecta nivelurile de lumină, trebuie conectat la Raspberry Pi.

#### Sarcină - conectează senzorul de lumină

Conectează senzorul de lumină

![Un senzor de lumină Grove](../../../../../translated_images/ro/grove-light-sensor.b8127b7c434e632d.webp)

1. Introdu un capăt al unui cablu Grove în mufa modulului senzorului de lumină. Cablul poate fi introdus într-un singur sens.

1. Cu Raspberry Pi oprit, conectează celălalt capăt al cablului Grove la mufa analogică marcată **A0** de pe Grove Base Hat atașat la Pi. Această mufă este a doua de la dreapta, pe rândul de mufe de lângă pinii GPIO.

![Senzorul de lumină Grove conectat la mufa A0](../../../../../translated_images/ro/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programează senzorul de lumină

Acum dispozitivul poate fi programat folosind senzorul de lumină Grove.

### Sarcină - programează senzorul de lumină

Programează dispozitivul.

1. Pornește Pi-ul și așteaptă să se inițializeze

1. Deschide în VS Code proiectul lămpii de veghe pe care l-ai creat în partea anterioară a acestei teme, fie rulând direct pe Pi, fie conectându-te prin extensia Remote SSH.

1. Deschide `app.py` și elimină tot codul din el

1. Adaugă următorul cod în fișierul `app.py` pentru a importa câteva biblioteci necesare:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Instrucțiunea `import time` importă modulul `time` care va fi folosit mai târziu în această temă.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Adaugă următorul cod după cel de mai sus pentru a crea o instanță a clasei care gestionează senzorul de lumină:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Linia `light_sensor = GroveLightSensor(0)` creează o instanță a clasei `GroveLightSensor` conectată la pinul **A0** - pinul analogic Grove la care este conectat senzorul de lumină.

1. Adaugă o buclă infinită după codul de mai sus pentru a citi periodic valoarea senzorului de lumină și a o afișa în consolă:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Aceasta va citi nivelul actual de lumină pe o scară de la 0 la 1.023, folosind proprietatea `light` a clasei `GroveLightSensor` . Această proprietate citește valoarea analogică de la pin. Apoi, valoarea este afișată în consolă.

1. Adaugă o pauză scurtă de o secundă la sfârșitul `loop` deoarece nivelurile de lumină nu trebuie verificate continuu. O pauză reduce consumul de energie al dispozitivului.

    ```python
    time.sleep(1)
    ```

1. Din terminalul VS Code, rulează următoarea comandă pentru a porni aplicația Python:

    ```sh
    python3 app.py
    ```

    Valorile luminii vor fi afișate în consolă. Acoperă și descoperă senzorul de lumină, iar valorile se vor schimba:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Poți găsi acest cod în folderul [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Ai reușit să adaugi un senzor la programul lămpii de veghe!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->