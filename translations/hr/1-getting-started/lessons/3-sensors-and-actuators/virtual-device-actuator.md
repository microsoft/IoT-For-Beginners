# Izradite noćno svjetlo – virtualni IoT hardver

U ovom ćete dijelu lekcije dodati LED-icu svom virtualnom IoT uređaju i upotrijebiti je za izradu noćnog svjetla.

## Virtualni hardver

Noćnom svjetlu potreban je jedan aktuator, koji ćete izraditi u aplikaciji CounterFit.

Aktuator je **LED-ica**. U fizičkom IoT uređaju to bi bila [svjetleća dioda](https://wikipedia.org/wiki/Light-emitting_diode) koja emitira svjetlost kada kroz nju prolazi struja. To je digitalni aktuator s 2 stanja: uključenim i isključenim. Slanjem vrijednosti 1 LED-ica se uključuje, a slanjem vrijednosti 0 isključuje.

Logika noćnog svjetla u pseudokodu glasi:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Dodavanje aktuatora u CounterFit

Da biste upotrijebili virtualnu LED-icu, morate je dodati u aplikaciju CounterFit

#### Zadatak – dodajte aktuator u CounterFit

Dodajte LED-icu u aplikaciju CounterFit.

1. Provjerite je li web-aplikacija CounterFit pokrenuta od prethodnog dijela ovog zadatka. Ako nije, pokrenite je i ponovno dodajte senzor svjetla.

1. Izradite LED-icu:

    1. U okviru *Stvori aktuator* u okviru *Aktuator* otvorite padajući izbornik *Vrsta aktuatora* i odaberite *LED-ica*.

    1. Postavite *Pin* na *5*

    1. Odaberite gumb **Dodaj** da biste izradili LED-icu na pinu 5

    ![Postavke LED-ice](../../../../../translated_images/hr/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED-ica će se izraditi i pojaviti na popisu aktuatora.

    ![Izrađena LED-ica](../../../../../translated_images/hr/counterfit-led.c0ab02de6d256ad8.webp)

    Nakon izrade LED-ice možete promijeniti njezinu boju pomoću *odabira boje* . Odaberite gumb **Postavi** da biste promijenili boju nakon što je odaberete.

### Programiranje noćnog svjetla

Sada možete programirati noćno svjetlo pomoću senzora svjetla CounterFit i LED-ice.

#### Zadatak – programirajte noćno svjetlo

Programirajte noćno svjetlo.

1. Otvorite projekt noćnog svjetla u VS Codeu koji ste izradili u prethodnom dijelu ovog zadatka. Ako je potrebno, zatvorite terminal i ponovno ga otvorite kako biste provjerili radi li u virtualnom okruženju.

1. Otvorite `app.py` datoteku

1. Dodajte sljedeći kod u `app.py` datoteku da biste se povezali i uvezli potrebnu biblioteku. Dodajte ga na vrh, ispod ostalih `import` naredbi.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Naredba `from counterfit_shims_grove.grove_led import GroveLed` uvozi `GroveLed` iz biblioteka CounterFit Grove shim za Python. Ta biblioteka sadrži kod za rad s LED-icom izrađenom u aplikaciji CounterFit.

1. Dodajte sljedeći kod nakon deklaracije `light_sensor` da biste stvorili instancu klase koja upravlja LED-icom:

    ```python
    led = GroveLed(5)
    ```

    Redak `led = GroveLed(5)` stvara instancu klase `GroveLed` koja se povezuje s pinom **5** – pinom CounterFit Grove na koji je LED-ica spojena.

1. Dodajte provjeru unutar petlje `while` i prije naredbe `time.sleep` kako biste provjerili razinu osvjetljenja te uključili ili isključili LED-icu:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ovaj kod provjerava vrijednost `light` vrijednosti. Ako je ona manja od 300, poziva `on` metodu klase `GroveLed` koja šalje digitalnu vrijednost 1 LED-ici i uključuje je. Ako je vrijednost osvjetljenja veća ili jednaka 300, poziva `off` metodu koja LED-ici šalje digitalnu vrijednost 0 i isključuje je.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. U terminalu VS Codea pokrenite sljedeću naredbu da biste pokrenuli Python aplikaciju:

    ```sh
    python3 app.py
    ```

    Vrijednosti osvjetljenja ispisivat će se u konzoli.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Promijenite postavke *Vrijednost* ili *Nasumično* kako biste varirali razinu osvjetljenja iznad i ispod 300. LED-ica će se uključivati i isključivati.

![LED-ica u aplikaciji CounterFit uključuje se i isključuje kako se mijenja razina osvjetljenja](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Ovaj kod možete pronaći u mapi [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Uspješno ste izradili program za noćno svjetlo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->