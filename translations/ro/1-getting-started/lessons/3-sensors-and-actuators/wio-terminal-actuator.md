# Construiește o lampă de veghe - Wio Terminal

În această parte a lecției, vei adăuga un LED la Wio Terminal și îl vei folosi pentru a crea o lampă de veghe.

## Hardware

Lampa de veghe are acum nevoie de un actuator.

Actuatorul este un **LED**, o [diodă emițătoare de lumină](https://wikipedia.org/wiki/Light-emitting_diode) care emite lumină atunci când curentul trece prin ea. Acesta este un actuator digital cu 2 stări: pornit și oprit. Trimiterea valorii 1 aprinde LED-ul, iar valoarea 0 îl stinge. Acesta este un actuator Grove extern și trebuie conectat la Wio Terminal.

Logica lămpii de veghe în pseudocod este:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Conectează LED-ul

LED-ul Grove este un modul cu o selecție de LED-uri, care îți permite să alegi culoarea.

#### Sarcină - conectarea LED-ului

Conectează LED-ul.

![Un LED Grove](../../../../../translated_images/ro/grove-led.6c853be93f473cf2.webp)

1. Alege LED-ul preferat și introdu picioarele în cele două orificii de pe modulul LED.

    LED-urile sunt diode emițătoare de lumină, iar diodele sunt dispozitive electronice prin care curentul poate circula într-un singur sens. Asta înseamnă că LED-ul trebuie conectat cu polaritatea corectă, altfel nu va funcționa.

    Unul dintre picioarele LED-ului este pinul pozitiv, iar celălalt este pinul negativ. LED-ul nu este perfect rotund și este puțin mai plat pe una dintre laturi. Latura puțin mai plată este pinul negativ. Când conectezi LED-ul la modul, asigură-te că pinul de lângă latura rotunjită este conectat la mufa marcată cu **+** pe exteriorul modulului, iar latura mai plată este conectată la mufa mai apropiată de centrul modulului.

1. Modulul LED are un buton rotativ care îți permite să controlezi luminozitatea. Pentru început, rotește-l până la capăt în sens antiorar, folosind o șurubelniță Phillips mică.

1. Introdu un capăt al unui cablu Grove în mufa modulului LED. Cablul poate fi introdus într-un singur sens.

1. Cu Wio Terminal deconectat de la computer sau de la o altă sursă de alimentare, conectează celălalt capăt al cablului Grove la mufa Grove din partea dreaptă a Wio Terminal, privind ecranul. Aceasta este mufa aflată cel mai departe de butonul de alimentare.

    > 💁 Mufa Grove din dreapta poate fi folosită cu senzori și actuatoare analogice sau digitale. Mufa din stânga este pentru I<sup>2</sup>C și numai pentru senzori și actuatoare digitale. I<sup>2</sup>C va fi prezentat într-o lecție ulterioară.

![LED-ul Grove conectat la mufa din dreapta](../../../../../translated_images/ro/wio-led.265a1897e72d7f21.webp)

## Programează lampa de veghe

Acum poți programa lampa de veghe folosind senzorul de lumină încorporat și LED-ul Grove.

### Sarcină - programarea lămpii de veghe

Programează lampa de veghe.

1. Deschide în VS Code proiectul lămpii de veghe pe care l-ai creat în partea anterioară a acestei teme

1. Adaugă următoarea linie la sfârșitul funcției `setup` :

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Această linie configurează pinul folosit pentru a comunica cu LED-ul prin portul Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Adaugă următorul cod imediat înainte de `delay` în funcția loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Acest cod verifică valoarea `light` . Dacă aceasta este mai mică decât 300, trimite o valoare `HIGH` către pinul `D0` digital. Această `HIGH` este valoarea 1, care aprinde LED-ul. Dacă nivelul de lumină este mai mare sau egal cu 300, se trimite pinului o valoare `LOW` egală cu 0, care stinge LED-ul.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Reconectează Wio Terminal la computer și încarcă noul cod așa cum ai făcut mai devreme.

1. Conectează Monitorul serial. Valorile luminii vor fi afișate în terminal.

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

1. Acoperă și descoperă senzorul de lumină. Observă cum LED-ul se aprinde dacă nivelul luminii este de cel mult 300 și se stinge când nivelul luminii depășește 300.

![LED-ul conectat la WIO se aprinde și se stinge pe măsură ce se schimbă nivelul luminii](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Poți găsi acest cod în folderul [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Programul lămpii de veghe a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->