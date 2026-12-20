# Adăugarea unui senzor - Wio Terminal

În această parte a lecției, vei folosi senzorul de lumină de pe Wio Terminal.

## Hardware

Senzorul folosit în această lecție este un **senzor de lumină** care folosește o [fotodiodă](https://wikipedia.org/wiki/Photodiode) pentru a converti lumina într-un semnal electric. Acesta este un senzor analogic care trimite o valoare întreagă de la 0 la 1.023, ce indică o cantitate relativă de lumină și nu corespunde niciunei unități de măsură standard, precum [lux](https://wikipedia.org/wiki/Lux).

Senzorul de lumină este încorporat în Wio Terminal și este vizibil prin fereastra din plastic transparent de pe spate.

![Senzorul de lumină de pe spatele dispozitivului Wio Terminal](../../../../../translated_images/ro/wio-light-sensor.b1f529f3c95f5165.webp)

## Programarea senzorului de lumină

Acum dispozitivul poate fi programat pentru a folosi senzorul de lumină încorporat.

### Sarcină

Programează dispozitivul.

1. Deschide în VS Code proiectul nightlight pe care l-ai creat în partea anterioară a acestei teme

1. Adaugă următoarea linie la sfârșitul funcției `setup` :

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Această linie configurează pinii folosiți pentru comunicarea cu componentele hardware ale senzorului.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Șterge conținutul funcției `loop` .

1. Adaugă următorul cod în funcția acum goală `loop` .

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Acest cod citește o valoare analogică de la pinul `WIO_LIGHT` . Astfel se citește o valoare între 0 și 1.023 de la senzorul de lumină încorporat. Valoarea este apoi trimisă către portul serial, astfel încât să o poți citi în Serial Monitor în timp ce rulează acest cod. `Serial.print` afișează textul fără o linie nouă la sfârșit, astfel încât fiecare linie va începe cu `Light value:` și se va încheia cu valoarea efectivă a luminii.

1. Adaugă o scurtă întârziere de o secundă (1.000 ms) la sfârșitul funcției `loop` deoarece nivelurile de lumină nu trebuie verificate continuu. O întârziere reduce consumul de energie al dispozitivului.

    ```cpp
    delay(1000);
    ```

1. Reconectează Wio Terminal la computer și încarcă noul cod așa cum ai făcut mai devreme.

1. Conectează Serial Monitor. Valorile luminii vor fi afișate în terminal. Acoperă și descoperă senzorul de lumină de pe spatele dispozitivului Wio Terminal, iar valorile se vor schimba.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Poți găsi acest cod în folderul [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Ai adăugat cu succes un senzor la programul pentru lumina de veghe!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->