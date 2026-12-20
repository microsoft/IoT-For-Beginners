# Măsurarea umidității solului - Raspberry Pi

În această parte a lecției, vei adăuga un senzor capacitiv de umiditate a solului la Raspberry Pi și vei citi valorile acestuia.

## Hardware

Raspberry Pi are nevoie de un senzor capacitiv de umiditate a solului.

Senzorul pe care îl vei folosi este un [Senzor capacitiv de umiditate a solului](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), care măsoară umiditatea solului detectând capacitatea electrică a solului, o proprietate care se schimbă odată cu umiditatea acestuia. Pe măsură ce umiditatea solului crește, tensiunea scade.

Acesta este un senzor analogic, deci folosește un pin analogic și ADC-ul de 10 biți din Grove Base Hat de pe Pi pentru a converti tensiunea într-un semnal digital de la 1 la 1.023. Acesta este apoi transmis prin I<sup>2</sup>2C prin pinii GPIO de pe Pi.

### Conectarea senzorului de umiditate a solului

Senzorul de umiditate a solului Grove poate fi conectat la Raspberry Pi.

#### Sarcină - conectarea senzorului de umiditate a solului

Conectează senzorul de umiditate a solului.

![Un senzor Grove de umiditate a solului](../../../../../translated_images/ro/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Introdu un capăt al unui cablu Grove în mufa senzorului de umiditate a solului. Poate fi introdus într-un singur sens.

1. Cu Raspberry Pi oprit, conectează celălalt capăt al cablului Grove la mufa analogică marcată **A0** de pe Grove Base Hat atașat la Pi. Această mufă este a doua din dreapta, pe rândul de mufe de lângă pinii GPIO.

![Senzorul Grove de umiditate a solului conectat la mufa A0](../../../../../translated_images/ro/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Introdu senzorul de umiditate a solului în pământ. Are o „linie de poziție maximă” - o linie albă de-a latul senzorului. Introdu senzorul până la această linie, dar nu dincolo de ea.

![Senzorul Grove de umiditate a solului introdus în pământ](../../../../../translated_images/ro/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programarea senzorului de umiditate a solului

Acum, Raspberry Pi poate fi programat pentru a utiliza senzorul de umiditate a solului conectat.

### Sarcină - programarea senzorului de umiditate a solului

Programează dispozitivul.

1. Pornește Pi și așteaptă să se inițializeze

1. Pornește VS Code direct pe Pi sau conectează-te prin extensia Remote SSH.

    > ⚠️ Dacă este nevoie, poți consulta [instrucțiunile pentru configurarea și pornirea VS Code din lecția 1 despre nightlight](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Din terminal, creează un folder nou în directorul principal al utilizatorului `pi` numit `soil-moisture-sensor`. Creează în acest folder un fișier numit `app.py`.

1. Deschide acest folder în VS Code

1. Adaugă următorul cod în fișierul `app.py` pentru a importa câteva biblioteci necesare:

    ```python
    import time
    from grove.adc import ADC
    ```

    Instrucțiunea `import time` importă `time` modulul care va fi folosit mai târziu în această temă.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Adaugă codul următor dedesubt pentru a crea o instanță a clasei `ADC` :

    ```python
    adc = ADC()
    ```

1. Adaugă o buclă infinită care citește de la acest ADC de pe pinul A0 și afișează rezultatul în consolă. Bucla poate apoi să aștepte 10 secunde între citiri.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Rulează aplicația Python. Vei vedea valorile măsurate ale umidității solului afișate în consolă. Adaugă puțină apă în pământ sau scoate senzorul din pământ și observă cum se schimbă valoarea.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    În exemplul de ieșire de mai sus, poți vedea cum tensiunea scade pe măsură ce se adaugă apă.

> 💁 Poți găsi acest cod în [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) director.

😀 Programul senzorului de umiditate a solului a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->