# Construiește o lampă de veghe - Hardware IoT virtual

În această parte a lecției, vei adăuga un senzor de lumină la dispozitivul tău IoT virtual.

## Hardware virtual

Lampa de veghe are nevoie de un senzor, creat în aplicația CounterFit.

Senzorul este un **senzor de lumină**. Într-un dispozitiv IoT fizic, acesta ar fi o [fotodiodă](https://wikipedia.org/wiki/Photodiode) care transformă lumina într-un semnal electric. Senzorii de lumină sunt senzori analogici care trimit o valoare întreagă ce indică o cantitate relativă de lumină, fără să o raporteze la vreo unitate de măsură standard, precum [lux](https://wikipedia.org/wiki/Lux).

### Adaugă senzorii în CounterFit

Pentru a folosi un senzor de lumină virtual, trebuie să îl adaugi în aplicația CounterFit

#### Sarcină - adaugă senzorii în CounterFit

Adaugă senzorul de lumină în aplicația CounterFit.

1. Asigură-te că aplicația web CounterFit rulează din partea anterioară a acestei teme. Dacă nu, pornește-o.

1. Creează un senzor de lumină:

    1. În caseta *Creează senzor* din panoul *Senzori* derulează caseta *Tip senzor* și selectează *Lumină*.

    1. Lasă *Unități* setat la *NoUnits*

    1. Asigură-te că *Pin* este setat la *0*

    1. Selectează butonul **Adaugă** pentru a crea senzorul de lumină pe pinul 0

    ![Setările senzorului de lumină](../../../../../translated_images/ro/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Senzorul de lumină va fi creat și va apărea în lista de senzori.

    ![Senzorul de lumină creat](../../../../../translated_images/ro/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programează senzorul de lumină

Dispozitivul poate fi acum programat să folosească senzorul de lumină încorporat.

### Sarcină - programează senzorul de lumină

Programează dispozitivul.

1. Deschide în VS Code proiectul nightlight pe care l-ai creat în partea anterioară a acestei teme. Dacă este necesar, închide și recreează terminalul pentru a te asigura că rulează folosind mediul virtual.

1. Deschide `app.py` fișierul

1. Adaugă următorul cod în partea de sus a `app.py` fișierului împreună cu restul instrucțiunilor `import` pentru a importa unele biblioteci necesare:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Instrucțiunea `import time` importă modulul Python `time` care va fi folosit ulterior în această temă.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Adaugă următorul cod la sfârșitul fișierului pentru a crea instanțe ale claselor care gestionează senzorul de lumină:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Linia `light_sensor = GroveLightSensor(0)` creează o instanță a clasei `GroveLightSensor` care se conectează la pinul **0** - pinul Grove CounterFit la care este conectat senzorul de lumină.

1. Adaugă o buclă infinită după codul de mai sus pentru a interoga valoarea senzorului de lumină și a o afișa în consolă:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Aceasta va citi nivelul actual al luminii folosind proprietatea `light` a clasei `GroveLightSensor` Această proprietate citește valoarea analogică de la pin. Apoi, această valoare este afișată în consolă.

1. Adaugă o scurtă pauză de o secundă la sfârșitul buclei `while` deoarece nivelurile de lumină nu trebuie verificate continuu. O pauză reduce consumul de energie al dispozitivului.

    ```python
    time.sleep(1)
    ```

1. Din Terminalul VS Code, rulează următoarea comandă pentru a porni aplicația Python:

    ```sh
    python3 app.py
    ```

    Valorile luminii vor fi afișate în consolă. Inițial, această valoare va fi 0.

1. Din aplicația CounterFit, schimbă valoarea senzorului de lumină care va fi citită de aplicație. Poți face acest lucru în unul dintre două moduri:

    * Introdu un număr în caseta *Valoare* pentru senzorul de lumină, apoi selectează butonul **Setează** buton. Numărul introdus va fi valoarea returnată de senzor.

    * Bifează caseta *Aleatoriu* și introdu o valoare pentru *Min* și *Max* apoi selectează butonul **Setează** buton. De fiecare dată când senzorul citește o valoare, va citi un număr aleatoriu între *Min* și *Max*.

    Valorile pe care le setezi vor fi afișate în consolă. Schimbă *Valoare* sau setările *Aleatoriu* pentru a face valoarea să se schimbe.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Poți găsi acest cod în folderul [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) folder.

😀 Programul lămpii tale de veghe a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->