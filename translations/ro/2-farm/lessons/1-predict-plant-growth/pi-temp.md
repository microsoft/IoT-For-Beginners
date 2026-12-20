# Măsurarea temperaturii - Raspberry Pi

În această parte a lecției, vei adăuga un senzor de temperatură la Raspberry Pi.

## Hardware

Senzorul pe care îl vei folosi este un [senzor de umiditate și temperatură DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), care combină 2 senzori într-un singur pachet. Este destul de popular, existând numeroși senzori disponibili în comerț care combină temperatura, umiditatea și uneori presiunea atmosferică. Componenta senzorului de temperatură este un termistor cu coeficient negativ de temperatură (NTC) un termistor la care rezistența scade pe măsură ce temperatura crește.

Acesta este un senzor digital, așadar are un ADC integrat care generează un semnal digital cu date despre temperatură și umiditate, pe care microcontrolerul le poate citi.

### Conectarea senzorului de temperatură

Senzorul de temperatură Grove poate fi conectat la Raspberry Pi.

#### Sarcină

Conectează senzorul de temperatură

![Un senzor de temperatură Grove](../../../../../translated_images/ro/grove-dht11.07f8eafceee17004.webp)

1. Introdu un capăt al unui cablu Grove în mufa senzorului de umiditate și temperatură. Poate fi introdus într-un singur sens.

1. Cu Raspberry Pi oprit, conectează celălalt capăt al cablului Grove la mufa digitală marcată cu **D5** de pe Grove Base hat atașat la Pi. Această mufă este a doua din stânga, pe rândul mufelor de lângă pinii GPIO.

![Senzorul de temperatură Grove conectat la mufa A0](../../../../../translated_images/ro/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programarea senzorului de temperatură

Acum, dispozitivul poate fi programat pentru a utiliza senzorul de temperatură conectat.

### Sarcină

Programează dispozitivul.

1. Pornește Pi și așteaptă să se inițializeze

1. Deschide VS Code direct pe Pi sau conectează-te prin extensia Remote SSH.

    > ⚠️ Dacă este necesar, poți consulta [instrucțiunile pentru configurarea și pornirea VS Code din lecția 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Din terminal, creează un dosar nou în `pi` directorul home al utilizatorului, numit `temperature-sensor`. Creează în acest dosar un fișier numit `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Deschide acest dosar în VS Code

1. Pentru a utiliza senzorul de temperatură și umiditate, trebuie instalat un pachet Pip suplimentar. Din Terminalul din VS Code, execută următoarea comandă pentru a instala acest pachet Pip pe Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Adaugă următorul cod în fișierul `app.py` pentru a importa bibliotecile necesare:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Instrucțiunea `from seeed_dht import DHT` importă clasa `DHT` pentru a interacționa cu un senzor de temperatură Grove din modulul `seeed_dht` .

1. Adaugă următorul cod după codul de mai sus pentru a crea o instanță a clasei care gestionează senzorul de temperatură:

    ```python
    sensor = DHT("11", 5)
    ```

    Aceasta declară o instanță a clasei `DHT` care gestionează senzorul de **D**igital de **H**umiditate și **T**emperatură. Primul parametru îi indică codului că senzorul folosit este *senzorul DHT11* - biblioteca pe care o folosești acceptă și alte variante ale acestui senzor. Al doilea parametru îi indică codului că senzorul este conectat la portul digital `D5` de pe Grove Base hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Adaugă o buclă infinită după codul de mai sus pentru a citi valoarea senzorului de temperatură și a o afișa în consolă:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Apelul la `sensor.read()` returnează un tuplu cu umiditatea și temperatura. Ai nevoie doar de valoarea temperaturii, așa că umiditatea este ignorată. Apoi, valoarea temperaturii este afișată în consolă.

1. Adaugă o pauză scurtă de zece secunde la sfârșitul `loop` deoarece nivelurile de temperatură nu trebuie verificate continuu. O pauză reduce consumul de energie al dispozitivului.

    ```python
    time.sleep(10)
    ```

1. Din Terminalul VS Code, execută următoarea comandă pentru a rula aplicația Python:

    ```sh
    python3 app.py
    ```

    Ar trebui să vezi valorile temperaturii afișate în consolă. Încălzește senzorul, de exemplu apăsând degetul mare pe el sau folosind un ventilator, pentru a vedea cum se schimbă valorile:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Poți găsi acest cod în dosarul [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Programul senzorului de temperatură a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->