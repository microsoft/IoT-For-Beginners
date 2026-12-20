# Măsurarea umidității solului - Wio Terminal

În această parte a lecției, vei adăuga un senzor capacitiv de umiditate a solului la Wio Terminal și vei citi valorile acestuia.

## Hardware

Wio Terminal are nevoie de un senzor capacitiv de umiditate a solului.

Senzorul pe care îl vei folosi este un [Senzor capacitiv de umiditate a solului](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), care măsoară umiditatea solului detectând capacitatea electrică a solului, o proprietate care se modifică odată cu umiditatea solului. Pe măsură ce umiditatea solului crește, tensiunea scade.

Acesta este un senzor analogic, deci se conectează la pini analogici de pe Wio Terminal, folosind un ADC integrat pentru a genera o valoare între 0 și 1.023.

### Conectarea senzorului de umiditate a solului

Senzorul de umiditate a solului Grove poate fi conectat la portul analogic configurabil/digital al Wio Terminal.

#### Sarcină - conectarea senzorului de umiditate a solului

Conectează senzorul de umiditate a solului.

![Un senzor Grove de umiditate a solului](../../../../../translated_images/ro/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Introdu un capăt al unui cablu Grove în mufa senzorului de umiditate a solului. Poate fi introdus într-un singur sens.

1. Cu Wio Terminal deconectat de la computer sau de la altă sursă de alimentare, conectează celălalt capăt al cablului Grove la mufa Grove din partea dreaptă a Wio Terminal, privind ecranul. Aceasta este mufa aflată cel mai departe de butonul de alimentare.

![Senzorul Grove de umiditate a solului conectat la mufa din partea dreaptă](../../../../../translated_images/ro/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Introdu senzorul de umiditate a solului în pământ. Acesta are o „linie de poziție maximă” - o linie albă de-a latul senzorului. Introdu senzorul până la această linie, dar nu dincolo de ea.

![Senzorul Grove de umiditate a solului introdus în pământ](../../../../../translated_images/ro/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Acum poți conecta Wio Terminal la computer.

## Programarea senzorului de umiditate a solului

Acum, Wio Terminal poate fi programat să folosească senzorul de umiditate a solului conectat.

### Sarcină - programarea senzorului de umiditate a solului

Programează dispozitivul.

1. Creează un proiect Wio Terminal complet nou folosind PlatformIO. Denumește acest proiect `soil-moisture-sensor`. Adaugă cod în `setup` funcție pentru a configura portul serial.

    > ⚠️ Poți consulta [instrucțiunile pentru crearea unui proiect PlatformIO din proiectul 1, lecția 1, dacă este necesar](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Nu există o bibliotecă pentru acest senzor; în schimb, poți citi de la pinul analogic folosind funcția Arduino încorporată [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funcție. Începe prin configurarea pinului analogic ca intrare, astfel încât valorile să poată fi citite de la acesta, adăugând următoarele în `setup` funcție.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Aceasta setează `A0` pinul, pinul analogic/digital combinat, ca pin de intrare de la care se poate citi tensiunea.

1. Adaugă următoarele în `loop` funcție pentru a citi tensiunea de la acest pin:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Sub acest cod, adaugă următorul cod pentru a afișa valoarea pe portul serial:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. În final, adaugă o întârziere de 10 secunde la sfârșit:

    ```cpp
    delay(10000);
    ```

1. Compilează și încarcă codul pe Wio Terminal.

    > ⚠️ Poți consulta [instrucțiunile pentru crearea unui proiect PlatformIO din proiectul 1, lecția 1, dacă este necesar](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. După încărcare, poți monitoriza umiditatea solului folosind monitorul serial. Adaugă puțină apă în sol sau scoate senzorul din sol și observă cum se modifică valoarea.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    În exemplul de ieșire de mai sus, poți vedea că tensiunea scade pe măsură ce se adaugă apă.

> 💁 Poți găsi acest cod în folderul [de cod/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Programul senzorului de umiditate a solului a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->