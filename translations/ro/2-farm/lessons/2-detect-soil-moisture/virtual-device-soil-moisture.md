# Măsurarea umidității solului - Hardware IoT virtual

În această parte a lecției, vei adăuga un senzor capacitiv de umiditate a solului la dispozitivul tău IoT virtual și vei citi valorile acestuia.

## Hardware virtual

Dispozitivul IoT virtual va folosi un senzor capacitiv Grove de umiditate a solului simulat. Astfel, acest laborator este identic cu utilizarea unui Raspberry Pi cu un senzor capacitiv Grove fizic de umiditate a solului.

Într-un dispozitiv IoT fizic, senzorul de umiditate a solului ar fi un senzor capacitiv care măsoară umiditatea solului detectând capacitatea electrică a acestuia, o proprietate care se modifică odată cu umiditatea solului. Pe măsură ce umiditatea solului crește, tensiunea scade.

Acesta este un senzor analogic, așa că folosește un ADC simulat pe 10 biți pentru a raporta o valoare între 1 și 1.023.

### Adaugă senzorul de umiditate a solului în CounterFit

Pentru a folosi un senzor virtual de umiditate a solului, trebuie să-l adaugi în aplicația CounterFit

#### Sarcină - Adăugarea senzorului de umiditate a solului în CounterFit

Adaugă senzorul de umiditate a solului în aplicația CounterFit.

1. Creează o aplicație Python nouă pe computer, într-un folder numit `soil-moisture-sensor` cu un singur fișier numit `app.py` și un mediu virtual Python, apoi adaugă pachetele pip CounterFit.

    > ⚠️ Dacă este necesar, poți consulta [instrucțiunile pentru crearea și configurarea unui proiect Python CounterFit din lecția 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Asigură-te că aplicația web CounterFit rulează

1. Creează un senzor de umiditate a solului:

    1. În *Creare senzor* caseta din *panoul* derulează în jos caseta *Tip de senzor* și selectează *Umiditate sol*.

    1. Lasă *Unități* setat la *Fără unități*

    1. Asigură-te că *Pinul* este setat la *0*

    1. Selectează butonul **Adaugă** pentru a crea senzorul *Umiditate sol* la pinul 0

    ![Setările senzorului de umiditate a solului](../../../../../translated_images/ro/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Senzorul de umiditate a solului va fi creat și va apărea în lista senzorilor.

    ![Senzorul de umiditate a solului creat](../../../../../translated_images/ro/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programează aplicația senzorului de umiditate a solului

Acum, aplicația senzorului de umiditate a solului poate fi programată folosind senzorii CounterFit.

### Sarcină - Programarea aplicației senzorului de umiditate a solului

Programează aplicația senzorului de umiditate a solului.

1. Asigură-te că aplicația `soil-moisture-sensor` este deschisă în VS Code

1. Deschide fișierul `app.py` fișierul

1. Adaugă următorul cod la începutul fișierului `app.py` pentru a conecta aplicația la CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adaugă următorul cod în fișierul `app.py` pentru a importa câteva biblioteci necesare:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Instrucțiunea `import time` importă clasa `time` modulul care va fi folosit mai târziu în această temă.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Adaugă codul următor dedesubt pentru a crea o instanță a clasei `ADC` :

    ```python
    adc = ADC()
    ```

1. Adaugă o buclă infinită care citește de la acest ADC pe pinul 0 și scrie rezultatul în consolă. Apoi, bucla poate face o pauză de 10 secunde între citiri.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Din aplicația CounterFit, modifică valoarea senzorului de umiditate a solului pe care o va citi aplicația. Poți face acest lucru în unul dintre două moduri:

    * Introdu un număr în caseta *Valoare* pentru senzorul de umiditate a solului, apoi selectează butonul **Setează** . Numărul introdus va fi valoarea returnată de senzor.

    * Bifează caseta *Aleatoriu* și introdu o valoare *Min* și una *Max* , apoi selectează butonul **Setează** . De fiecare dată când senzorul citește o valoare, va citi un număr aleatoriu între *Min* și *Max*.

1. Rulează aplicația Python. Vei vedea măsurătorile umidității solului afișate în consolă. Modifică setările *Valoare* sau *Aleatoriu* pentru a vedea cum se schimbă valoarea.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Poți găsi acest cod în folderul [de cod/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Programul senzorului de umiditate a solului a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->