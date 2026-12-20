# Măsurarea temperaturii - Hardware IoT virtual

În această parte a lecției, vei adăuga un senzor de temperatură la dispozitivul tău IoT virtual.

## Hardware virtual

Dispozitivul IoT virtual va folosi un senzor Grove Digital de umiditate și temperatură simulat. Astfel, acest laborator va fi identic cu utilizarea unui Raspberry Pi cu un senzor fizic Grove DHT11.

Senzorul combină un **senzor de temperatură** cu un **senzor de umiditate**, dar în acest laborator te interesează doar componenta senzorului de temperatură. Într-un dispozitiv IoT fizic, senzorul de temperatură ar fi un [termistor](https://wikipedia.org/wiki/Thermistor) care măsoară temperatura detectând o schimbare a rezistenței pe măsură ce se schimbă temperatura. Senzorii de temperatură sunt de obicei senzori digitali care convertesc intern rezistența măsurată într-o temperatură în grade Celsius (sau Kelvin, ori Fahrenheit).

### Adăugarea senzorilor în CounterFit

Pentru a folosi un senzor virtual de umiditate și temperatură, trebuie să adaugi cei doi senzori în aplicația CounterFit

#### Sarcină - adăugarea senzorilor în CounterFit

Adaugă senzorii de umiditate și temperatură în aplicația CounterFit.

1. Creează o aplicație Python nouă pe computer, într-un dosar numit `temperature-sensor` cu un singur fișier numit `app.py` și un mediu virtual Python, apoi adaugă pachetele pip pentru CounterFit.

    > ⚠️ Dacă este necesar, poți consulta [instrucțiunile pentru crearea și configurarea unui proiect Python CounterFit din lecția 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instalează un pachet Pip suplimentar pentru a instala un shim CounterFit pentru senzorul DHT11. Asigură-te că îl instalezi dintr-un terminal cu mediul virtual activat.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Asigură-te că aplicația web CounterFit rulează

1. Creează un senzor de umiditate:

    1. În caseta *Creează senzorul* din panoul *Senzori* deschide lista derulantă din caseta *Tip senzor* și selectează *Umiditate*.

    1. Lasă *Unități* setat la *Procent*

    1. Asigură-te că *Pinul* este setat la *5*

    1. Selectează butonul **Adaugă** pentru a crea senzorul de umiditate pe pinul 5

    ![Setările senzorului de umiditate](../../../../../translated_images/ro/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Senzorul de umiditate va fi creat și va apărea în lista de senzori.

    ![Senzorul de umiditate creat](../../../../../translated_images/ro/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Creează un senzor de temperatură:

    1. În caseta *Creează senzorul* din panoul *Senzori* deschide lista derulantă din caseta *Tip senzor* și selectează *Temperatură*.

    1. Lasă *Unități* setat la *Celsius*

    1. Asigură-te că *Pinul* este setat la *6*

    1. Selectează butonul **Adaugă** pentru a crea senzorul de temperatură pe pinul 6

    ![Setările senzorului de temperatură](../../../../../translated_images/ro/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Senzorul de temperatură va fi creat și va apărea în lista de senzori.

    ![Senzorul de temperatură creat](../../../../../translated_images/ro/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programarea aplicației pentru senzorul de temperatură

Acum, aplicația pentru senzorul de temperatură poate fi programată folosind senzorii CounterFit.

### Sarcină - programarea aplicației pentru senzorul de temperatură

Programează aplicația pentru senzorul de temperatură.

1. Asigură-te că aplicația `temperature-sensor` este deschisă în VS Code

1. Deschide fișierul `app.py` fișier

1. Adaugă următorul cod la începutul fișierului `app.py` pentru a conecta aplicația la CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adaugă următorul cod în fișierul `app.py` pentru a importa bibliotecile necesare:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Instrucțiunea `from seeed_dht import DHT` importă clasa `DHT` senzor pentru a interacționa cu un senzor virtual de temperatură Grove folosind un shim din modulul `counterfit_shims_seeed_python_dht` .

1. Adaugă următorul cod după codul de mai sus pentru a crea o instanță a clasei care gestionează senzorul virtual de umiditate și temperatură:

    ```python
    sensor = DHT("11", 5)
    ```

    Aceasta declară o instanță a clasei `DHT` care gestionează senzorul virtual **D**igital **U**miditate și **T**emperatură. Primul parametru îi indică programului că senzorul folosit este un senzor virtual *DHT11* . Al doilea parametru îi indică programului că senzorul este conectat la portul `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Adaugă o buclă infinită după codul de mai sus pentru a citi valoarea senzorului de temperatură și a o afișa în consolă:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Apelul la `sensor.read()` returnează un tuplu cu umiditatea și temperatura. Ai nevoie doar de valoarea temperaturii, așa că umiditatea este ignorată. Apoi, valoarea temperaturii este afișată în consolă.

1. Adaugă o scurtă pauză de zece secunde la sfârșitul `loop` deoarece nivelurile temperaturii nu trebuie verificate continuu. O pauză reduce consumul de energie al dispozitivului.

    ```python
    time.sleep(10)
    ```

1. Din Terminalul VS Code, cu un mediu virtual activat, rulează următoarea comandă pentru a-ți porni aplicația Python:

    ```sh
    python app.py
    ```

1. În aplicația CounterFit, schimbă valoarea senzorului de temperatură care va fi citită de aplicație. Poți face acest lucru în unul dintre cele două moduri:

    * Introdu un număr în caseta *Valoare* pentru senzorul de temperatură, apoi selectează butonul **Setează** . Numărul introdus va fi valoarea returnată de senzor.

    * Bifează caseta *Aleatoriu* și introdu o valoare *Min* și una *Max* , apoi selectează butonul **Setează** . De fiecare dată când senzorul citește o valoare, va citi un număr aleatoriu între *Min* și *Max*.

    Ar trebui să vezi valorile setate apărând în consolă. Schimbă *Valoarea* sau setările *Aleatoriu* pentru a vedea cum se schimbă valoarea.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Poți găsi acest cod în dosarul [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Programul pentru senzorul de temperatură a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->