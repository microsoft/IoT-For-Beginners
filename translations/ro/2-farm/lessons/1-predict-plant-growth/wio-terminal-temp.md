# Măsurarea temperaturii - Wio Terminal

În această parte a lecției, vei adăuga un senzor de temperatură la Wio Terminal și vei citi valorile temperaturii de la acesta.

## Hardware

Wio Terminal are nevoie de un senzor de temperatură.

Senzorul pe care îl vei folosi este un [senzor de umiditate și temperatură DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), care combină 2 senzori într-un singur dispozitiv. Este destul de popular, existând numeroși senzori disponibili comercial care combină temperatura, umiditatea și, uneori, presiunea atmosferică. Componenta senzorului de temperatură este un termistor cu coeficient de temperatură negativ (NTC) , adică un termistor a cărui rezistență scade pe măsură ce temperatura crește.

Acesta este un senzor digital, deci are un convertor ADC integrat care generează un semnal digital cu date despre temperatură și umiditate pe care microcontrolerul le poate citi.

### Conectarea senzorului de temperatură

Senzorul de temperatură Grove poate fi conectat la portul digital al Wio Terminal.

#### Sarcină - conectarea senzorului de temperatură

Conectează senzorul de temperatură.

![Un senzor de temperatură Grove](../../../../../translated_images/ro/grove-dht11.07f8eafceee17004.webp)

1. Introdu un capăt al unui cablu Grove în mufa senzorului de umiditate și temperatură. Cablul poate fi introdus într-un singur sens.

1. Cu Wio Terminal deconectat de la computer sau de la o altă sursă de alimentare, conectează celălalt capăt al cablului Grove la mufa Grove din partea dreaptă a Wio Terminal, privind ecranul. Aceasta este mufa cea mai îndepărtată de butonul de alimentare.

![Senzorul de temperatură Grove conectat la mufa din dreapta](../../../../../translated_images/ro/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programarea senzorului de temperatură

Acum, Wio Terminal poate fi programat să folosească senzorul de temperatură atașat.

### Sarcină - programarea senzorului de temperatură

Programează dispozitivul.

1. Creează un proiect Wio Terminal complet nou folosind PlatformIO. Denumește acest proiect `temperature-sensor`. Adaugă cod în funcția `setup` pentru a configura portul serial.

    > ⚠️ Dacă este necesar, poți consulta [instrucțiunile pentru crearea unui proiect PlatformIO din proiectul 1, lecția 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Adaugă o dependență de bibliotecă pentru biblioteca Seeed Grove Humidity and Temperature în fișierul `platformio.ini` al proiectului:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Dacă este necesar, poți consulta [instrucțiunile pentru adăugarea bibliotecilor într-un proiect PlatformIO din proiectul 1, lecția 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Adaugă următoarele `#include` directive la începutul fișierului, sub cele existente `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Acestea importă fișierele necesare pentru a interacționa cu senzorul. Fișierul `DHT.h` antet conține codul senzorului propriu-zis, iar adăugarea fișierului antet `SPI.h` asigură includerea codului necesar pentru comunicarea cu senzorul atunci când aplicația este compilată.

1. Înainte de funcția`setup` declară senzorul DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Aceasta declară o instanță a clasei `DHT` care gestionează senzorul **D**igital **H**umidity and **T**emperature. Acesta este conectat la portul `D0`, mufa Grove din partea dreaptă a Wio Terminal. Al doilea parametru indică ce senzor este folosit, în acest caz *DHT11* - biblioteca pe care o folosești acceptă și alte variante ale acestui senzor.

1. În funcția `setup` adaugă cod pentru configurarea conexiunii seriale:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. La sfârșitul funcției `setup` , după ultima `delay`, adaugă un apel pentru pornirea senzorului DHT:

    ```cpp
    dht.begin();
    ```

1. În funcția `loop` adaugă cod pentru a apela senzorul și a afișa temperatura pe portul serial:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Acest cod declară o matrice goală cu 2 valori de tip float și o transmite apelului `readTempAndHumidity` pentru instanța `DHT` . Apelul completează matricea cu 2 valori: umiditatea este plasată în elementul cu indexul 0 al matricei (reține că în C++ indicii matricelor încep de la 0, deci elementul cu indexul 0 este „primul” element din matrice), iar temperatura este plasată în elementul cu indexul 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Compilează și încarcă codul pe Wio Terminal.

    > ⚠️ Dacă este necesar, poți consulta [instrucțiunile pentru crearea unui proiect PlatformIO din proiectul 1, lecția 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. După încărcare, poți monitoriza temperatura folosind monitorul serial:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Poți găsi acest cod în dosarul [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Programul pentru senzorul de temperatură a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->