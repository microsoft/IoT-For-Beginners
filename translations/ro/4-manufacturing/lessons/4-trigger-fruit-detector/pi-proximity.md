# Detectarea proximității - Raspberry Pi

În această parte a lecției, vei adăuga un senzor de proximitate la Raspberry Pi și vei citi distanța măsurată de acesta.

## Hardware

Raspberry Pi are nevoie de un senzor de proximitate.

Senzorul pe care îl vei folosi este un [senzor de distanță Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Acest senzor folosește un modul laser de măsurare a distanței. Are o rază de acțiune de la 10 mm la 2000 mm (1 cm - 2 m), iar valorile din acest interval sunt raportate cu destulă precizie; distanțele de peste 1000 mm sunt raportate ca 8109 mm.

Telemetrul laser se află pe partea din spate a senzorului, opusă conectorului Grove.

Acesta este un senzor I<sup>2</sup>C.

### Conectarea senzorului Time of Flight

Senzorul Grove Time of Flight poate fi conectat la Raspberry Pi.

#### Sarcină - conectează senzorul Time of Flight

Conectează senzorul Time of Flight.

![Un senzor Grove Time of Flight](../../../../../translated_images/ro/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Introdu un capăt al cablului Grove în conectorul senzorului Time of Flight. Se potrivește într-o singură poziție.

1. Cu Raspberry Pi oprit, conectează celălalt capăt al cablului Grove la unul dintre conectorii I<sup>2</sup>C marcați **I<sup>2</sup>C** de pe placa Grove Base atașată la Pi. Acești conectori se află pe rândul de jos, la capătul opus pinilor GPI și lângă fanta cablului camerei.

![Senzorul Grove Time of Flight conectat la conectorul I²C](../../../../../translated_images/ro/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programarea senzorului Time of Flight

Acum, Raspberry Pi poate fi programat să folosească senzorul Time of Flight conectat.

### Sarcină - programează senzorul Time of Flight

Programează dispozitivul.

1. Pornește Pi și așteaptă să se inițializeze.

1. Deschide `fruit-quality-detector` codul în VS Code, fie direct pe Pi, fie conectându-te prin extensia Remote SSH.

1. Instalează pachetul Pip rpi-vl53l0x, un pachet Python care interacționează cu un senzor de distanță VL53L0X Time-of-Flight. Instalează-l folosind această comandă pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Creează un fișier nou în acest proiect, numit `distance-sensor.py`.

    > 💁 O modalitate simplă de a simula mai multe dispozitive IoT este să creezi un fișier Python separat pentru fiecare și apoi să le rulezi în același timp.

1. Adaugă următorul cod în acest fișier:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Acesta importă biblioteca pentru magistrala Grove I<sup>2</sup>C și o bibliotecă de senzori pentru hardware-ul de bază al senzorului încorporat în senzorul Grove Time of Flight.

1. Sub acest cod, adaugă următorul cod pentru a accesa senzorul:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Acest cod declară un senzor de distanță folosind magistrala Grove I<sup>2</sup>C, apoi pornește senzorul.

1. În final, adaugă o buclă infinită pentru a citi distanțele:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Acest cod așteaptă până când o valoare este gata pentru a fi citită de la senzor, apoi o afișează în consolă.

1. Rulează acest cod.

    > 💁 Nu uita că acest fișier se numește `distance-sensor.py`! Asigură-te că îl rulezi prin Python, nu prin `app.py`.

1. Vei vedea măsurătorile distanței apărând în consolă. Așază obiecte lângă senzor și vei vedea măsurătoarea distanței:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Telemetrul se află pe partea din spate a senzorului, așa că asigură-te că folosești partea corectă pentru măsurarea distanței.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ro/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Poți găsi acest cod în folderul [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Programul senzorului de proximitate a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->