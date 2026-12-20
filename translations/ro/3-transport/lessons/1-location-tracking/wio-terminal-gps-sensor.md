# Citirea datelor GPS - Wio Terminal

În această parte a lecției, vei adăuga un senzor GPS la Wio Terminal și vei citi valorile acestuia.

## Hardware

Wio Terminal are nevoie de un senzor GPS.

Senzorul pe care îl vei folosi este un [senzor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Acest senzor se poate conecta la mai multe sisteme GPS, pentru a obține rapid o localizare precisă. Senzorul este alcătuit din 2 părți: componentele electronice de bază ale senzorului și o antenă externă, conectată printr-un fir subțire, care recepționează undele radio de la sateliți.

Acesta este un senzor UART, așadar transmite datele GPS prin UART.

### Conectarea senzorului GPS

Senzorul GPS Grove poate fi conectat la Wio Terminal.

#### Sarcină - conectează senzorul GPS

Conectează senzorul GPS.

![Un senzor GPS Grove](../../../../../translated_images/ro/grove-gps-sensor.247943bf69b03f0d.webp)

1. Introdu un capăt al unui cablu Grove în mufa senzorului GPS. Poate fi introdus într-un singur sens.

1. Cu Wio Terminal deconectat de la computer sau de la altă sursă de alimentare, conectează celălalt capăt al cablului Grove la mufa Grove din stânga a dispozitivului Wio Terminal, privind ecranul. Aceasta este mufa cea mai apropiată de butonul de pornire.

    ![Senzorul GPS Grove conectat la mufa din stânga](../../../../../translated_images/ro/wio-gps-sensor.19fd52b81ce58095.webp)

1. Poziționează senzorul GPS astfel încât antena atașată să aibă vizibilitate spre cer - ideal, lângă o fereastră deschisă sau în exterior. Este mai ușor să obții un semnal mai clar dacă nimic nu blochează antena.

1. Acum poți conecta Wio Terminal la computer.

1. Senzorul GPS are 2 LED-uri: un LED albastru care clipește când sunt transmise date și un LED verde care clipește o dată pe secundă când sunt primite date de la sateliți. Asigură-te că LED-ul albastru clipește când pornești Wio Terminal. După câteva minute, LED-ul verde va clipi; dacă nu se întâmplă acest lucru, poate fi necesar să repoziționezi antena.

## Programarea senzorului GPS

Acum poți programa Wio Terminal pentru a utiliza senzorul GPS conectat.

### Sarcină - programează senzorul GPS

Programează dispozitivul.

1. Creează un proiect Wio Terminal complet nou folosind PlatformIO. Numește acest proiect `gps-sensor`. Adaugă cod în `setup` funcție pentru a configura portul serial.

1. Adaugă următoarea directivă include la începutul fișierului `main.cpp` . Aceasta include un fișier antet cu funcții pentru configurarea portului Grove din stânga pentru UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Sub această linie, adaugă următoarea linie de cod pentru a declara o conexiune la portul serial UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Trebuie să adaugi cod pentru a redirecționa unele rutine interne de tratare a semnalelor către acest port serial. Adaugă următorul cod sub declarația `Serial3` :

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. În `setup` funcția de mai jos, unde este configurat portul `Serial` , configurează portul serial UART cu următorul cod:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Sub acest cod, în `setup` funcție, adaugă următorul cod pentru a conecta pinul Grove la portul serial:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Adaugă următoarea funcție înainte de `loop` funcție pentru a trimite datele GPS către monitorul serial:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. În `loop` funcție, adaugă următorul cod pentru a citi date de la portul serial UART și a afișa rezultatul în monitorul serial:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Acest cod citește date de la portul serial UART. Funcția `readStringUntil` citește până la un caracter terminator, în acest caz un caracter de linie nouă. Astfel, va fi citită o propoziție NMEA completă (Propozițiile NMEA se termină cu un caracter de linie nouă). Cât timp se pot citi date de la portul serial UART, acestea sunt citite și trimise către monitorul serial prin intermediul funcției `printGPSData` . După ce nu mai pot fi citite date, `loop` așteaptă 1 secundă (1.000 ms).

1. Compilează și încarcă codul pe Wio Terminal.

1. După încărcare, poți monitoriza datele GPS folosind monitorul serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Poți găsi acest cod în folderul [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Programul pentru senzorul GPS a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->