# Construiește o lampă de veghe - Raspberry Pi

În această parte a lecției, vei adăuga un LED la Raspberry Pi și îl vei folosi pentru a crea o lampă de veghe.

## Hardware

Lampa de veghe are acum nevoie de un actuator.

Actuatorul este un **LED**, o [diodă emițătoare de lumină](https://wikipedia.org/wiki/Light-emitting_diode) care emite lumină atunci când trece curent prin ea. Acesta este un actuator digital cu 2 stări: pornit și oprit. Trimiterea valorii 1 aprinde LED-ul, iar valoarea 0 îl stinge. LED-ul este un actuator Grove extern și trebuie conectat la Grove Base hat de pe Raspberry Pi.

Logica lămpii de veghe în pseudocod este:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Conectarea LED-ului

LED-ul Grove este disponibil ca modul cu o selecție de LED-uri, astfel încât poți alege culoarea.

#### Sarcină - conectarea LED-ului

Conectează LED-ul.

![Un LED Grove](../../../../../translated_images/ro/grove-led.6c853be93f473cf2.webp)

1. Alege LED-ul preferat și introdu picioarele acestuia în cele două orificii de pe modulul LED.

    LED-urile sunt diode emițătoare de lumină, iar diodele sunt componente electronice prin care curentul poate circula într-un singur sens. Asta înseamnă că LED-ul trebuie conectat cu polaritatea corectă, altfel nu va funcționa.

    Unul dintre picioarele LED-ului este pinul pozitiv, iar celălalt este pinul negativ. LED-ul nu este perfect rotund și este puțin mai plat pe o latură. Latura puțin mai plată este pinul negativ. Când conectezi LED-ul la modul, asigură-te că pinul de lângă latura rotunjită este conectat la mufa marcată **+** cu simbolul + pe exteriorul modulului, iar latura mai plată este conectată la mufa mai apropiată de mijlocul modulului.

1. Modulul LED are un buton rotativ care îți permite să controlezi luminozitatea. Pentru început, rotește-l până la capăt în sens invers acelor de ceasornic, folosind o șurubelniță mică în cruce.

1. Introdu un capăt al unui cablu Grove în mufa modulului LED. Cablul poate fi introdus într-un singur sens.

1. Cu Raspberry Pi oprit, conectează celălalt capăt al cablului Grove la mufa digitală marcată **D5** de pe Grove Base hat-ul atașat la Pi. Această mufă este a doua din stânga, pe rândul de mufe de lângă pinii GPIO.

![LED-ul Grove conectat la mufa D5](../../../../../translated_images/ro/pi-led.97f1d474981dc35d.webp)

## Programează lampa de veghe

Acum poți programa lampa de veghe folosind senzorul de lumină Grove și LED-ul Grove.

### Sarcină - programarea lămpii de veghe

Programează lampa de veghe.

1. Pornește Pi-ul și așteaptă să pornească

1. Deschide în VS Code proiectul lămpii de veghe pe care l-ai creat în partea anterioară a acestei teme, fie direct pe Pi, fie conectându-te prin extensia Remote SSH.

1. Adaugă următorul cod în `app.py` fișier pentru a importa o bibliotecă necesară. Acesta trebuie adăugat la început, sub celelalte `import` linii.

    ```python
    from grove.grove_led import GroveLed
    ```

    Instrucțiunea `from grove.grove_led import GroveLed` importă `GroveLed` din bibliotecile Grove Python. Această bibliotecă conține cod pentru interacțiunea cu un LED Grove.

1. Adaugă următorul cod după declarația `light_sensor` pentru a crea o instanță a clasei care gestionează LED-ul:

    ```python
    led = GroveLed(5)
    ```

    Linia `led = GroveLed(5)` creează o instanță a clasei `GroveLed` conectată la pinul **D5** - pinul digital Grove la care este conectat LED-ul.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Adaugă o verificare în interiorul buclei `while` și înainte de `time.sleep` pentru a verifica nivelul de lumină și a aprinde sau stinge LED-ul:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Acest cod verifică valoarea `light` . Dacă aceasta este mai mică decât 300, apelează metoda `on` a clasei `GroveLed` , care trimite valoarea digitală 1 către LED, aprinzându-l. Dacă valoarea luminii este mai mare sau egală cu 300, apelează metoda `off` , trimițând valoarea digitală 0 către LED și stingându-l.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Din Terminalul VS Code, rulează următoarea comandă pentru a porni aplicația Python:

    ```sh
    python3 app.py
    ```

    Valorile luminii vor fi afișate în consolă.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Acoperă și descoperă senzorul de lumină. Observă cum LED-ul se aprinde dacă nivelul de lumină este 300 sau mai mic și se stinge când nivelul de lumină este mai mare decât 300.

    > 💁 Dacă LED-ul nu se aprinde, asigură-te că este conectat cu polaritatea corectă și că butonul rotativ este reglat la maximum.

![LED-ul conectat la Pi se aprinde și se stinge pe măsură ce se schimbă nivelul de lumină](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Poți găsi acest cod în dosarul [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Programul lămpii de veghe a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->