# Construirea unei lămpi de veghe - Hardware IoT virtual

În această parte a lecției, veți adăuga un LED la dispozitivul IoT virtual și îl veți folosi pentru a crea o lampă de veghe.

## Hardware virtual

Lampa de veghe are nevoie de un actuator, creat în aplicația CounterFit.

Actuatorul este un **LED**. Într-un dispozitiv IoT fizic, acesta ar fi o [diodă emițătoare de lumină](https://wikipedia.org/wiki/Light-emitting_diode) care emite lumină atunci când curentul trece prin ea. Acesta este un actuator digital cu 2 stări, pornit și oprit. Trimiterea valorii 1 aprinde LED-ul, iar trimiterea valorii 0 îl stinge.

Logica lămpii de veghe în pseudocod este:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Adăugarea actuatorului în CounterFit

Pentru a folosi un LED virtual, trebuie să îl adăugați în aplicația CounterFit

#### Sarcină - adăugarea actuatorului în CounterFit

Adăugați LED-ul în aplicația CounterFit.

1. Asigurați-vă că aplicația web CounterFit rulează, așa cum ați pornit-o în partea anterioară a acestei teme. Dacă nu, porniți-o și adăugați din nou senzorul de lumină.

1. Creați un LED:

    1. În caseta *Creare actuator* din panoul *Actuator* , deschideți caseta derulantă *Tip actuator* și selectați *LED*.

    1. Setați *Pinul* la *5*

    1. Selectați butonul **Adăugare** pentru a crea LED-ul pe pinul 5

    ![Setările LED-ului](../../../../../translated_images/ro/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED-ul va fi creat și va apărea în lista de actuatoare.

    ![LED-ul creat](../../../../../translated_images/ro/counterfit-led.c0ab02de6d256ad8.webp)

    După ce LED-ul a fost creat, îi puteți schimba culoarea folosind selectorul de *culoare* . Selectați butonul **Setare** pentru a schimba culoarea după ce ați selectat-o.

### Programarea lămpii de veghe

Acum puteți programa lampa de veghe folosind senzorul de lumină CounterFit și LED-ul.

#### Sarcină - programarea lămpii de veghe

Programați lampa de veghe.

1. Deschideți în VS Code proiectul lămpii de veghe pe care l-ați creat în partea anterioară a acestei teme. Dacă este necesar, închideți și redeschideți terminalul pentru a vă asigura că rulează folosind mediul virtual.

1. Deschideți `app.py` fișierul

1. Adăugați următorul cod în `app.py` fișier pentru a vă conecta și a importa o bibliotecă necesară. Acesta trebuie adăugat la început, sub celelalte `import` linii.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Instrucțiunea `from counterfit_shims_grove.grove_led import GroveLed` importă `GroveLed` din bibliotecile Python CounterFit Grove shim. Această bibliotecă conține cod pentru a interacționa cu un LED creat în aplicația CounterFit.

1. Adăugați următorul cod după declarația `light_sensor` pentru a crea o instanță a clasei care controlează LED-ul:

    ```python
    led = GroveLed(5)
    ```

    Linia `led = GroveLed(5)` creează o instanță a clasei `GroveLed` conectată la pinul **5** - pinul CounterFit Grove la care este conectat LED-ul.

1. Adăugați o verificare în interiorul buclei `while` și înainte de `time.sleep` pentru a verifica nivelul de lumină și a aprinde sau stinge LED-ul:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Acest cod verifică valoarea `light` . Dacă aceasta este mai mică decât 300, apelează metoda `on` a clasei `GroveLed` care trimite valoarea digitală 1 către LED, aprinzându-l. Dacă valoarea luminii este mai mare sau egală cu 300, apelează metoda `off` , trimițând valoarea digitală 0 către LED și stingându-l.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Din terminalul VS Code, rulați următoarea comandă pentru a executa aplicația Python:

    ```sh
    python3 app.py
    ```

    Valorile luminii vor fi afișate în consolă.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Modificați *valoarea* sau setările *aleatorii* pentru a varia nivelul luminii peste și sub 300. LED-ul se va aprinde și se va stinge.

![LED-ul din aplicația CounterFit se aprinde și se stinge pe măsură ce se modifică nivelul luminii](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Puteți găsi acest cod în folderul [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Programul lămpii de veghe a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->