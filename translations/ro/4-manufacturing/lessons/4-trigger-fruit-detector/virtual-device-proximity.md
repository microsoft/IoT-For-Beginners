# Detectarea proximității - Hardware IoT virtual

În această parte a lecției, veți adăuga un senzor de proximitate la dispozitivul IoT virtual și veți citi distanța măsurată de acesta.

## Hardware

Dispozitivul IoT virtual va folosi un senzor de distanță simulat.

Într-un dispozitiv IoT fizic, ați folosi un senzor cu un modul de măsurare a distanței cu laser pentru a detecta distanța.

### Adăugarea senzorului de distanță în CounterFit

Pentru a folosi un senzor de distanță virtual, trebuie să adăugați unul în aplicația CounterFit

#### Sarcină - adăugați senzorul de distanță în CounterFit

Adăugați senzorul de distanță în aplicația CounterFit.

1. Deschideți `fruit-quality-detector` codul în VS Code și asigurați-vă că mediul virtual este activat.

1. Instalați un pachet Pip suplimentar pentru a instala un shim CounterFit care poate comunica cu senzorii de distanță, simulând [pachetul Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), un pachet Python care interacționează cu [un senzor de distanță VL53L0X cu timp de zbor](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Asigurați-vă că îl instalați dintr-un terminal în care mediul virtual este activat.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Asigurați-vă că aplicația web CounterFit rulează

1. Creați un senzor de distanță:

    1. În caseta *Creare senzor* din panoul *Senzori* , deschideți lista derulantă a casetei *Tipul senzorului* și selectați *Distanță*.

    1. Lăsați *Unitățile* setate la `Millimeter`

    1. Acest senzor este un senzor I<sup>2</sup>C, așa că setați adresa la `0x29`. Dacă ați folosi un senzor VL53L0X fizic, această adresă ar fi codificată permanent.

    1. Selectați **Adăugare** pentru a crea senzorul de distanță

    ![Setările senzorului de distanță](../../../../../translated_images/ro/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Senzorul de distanță va fi creat și va apărea în lista senzorilor.

    ![Senzorul de distanță creat](../../../../../translated_images/ro/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programarea senzorului de distanță

Acum, dispozitivul IoT virtual poate fi programat să folosească senzorul de distanță simulat.

### Sarcină - programați senzorul cu timp de zbor

1. Creați un fișier nou în proiectul `fruit-quality-detector` numit `distance-sensor.py`.

    > 💁 O modalitate ușoară de a simula mai multe dispozitive IoT este să folosiți câte un fișier Python diferit pentru fiecare, apoi să le rulați în același timp.

1. Porniți o conexiune la CounterFit cu următorul cod:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adăugați următorul cod mai jos:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Acesta importă shim-ul bibliotecii de senzori pentru senzorul VL53L0X cu timp de zbor.

1. Mai jos, adăugați următorul cod pentru a accesa senzorul:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Acest cod declară un senzor de distanță, apoi pornește senzorul.

1. În cele din urmă, adăugați o buclă infinită pentru a citi distanțele:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Acest cod așteaptă ca o valoare să fie gata de citit de la senzor, apoi o afișează în consolă.

1. Rulați acest cod.

    > 💁 Nu uitați că acest fișier se numește `distance-sensor.py`! Asigurați-vă că îl rulați prin Python, nu `app.py`.

1. Veți vedea măsurătorile distanței în consolă. Schimbați valoarea în CounterFit pentru a vedea cum se modifică sau folosiți valori aleatorii.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Puteți găsi acest cod în folderul [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Programul senzorului de proximitate a fost un succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->