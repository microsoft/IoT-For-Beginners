# Izrada noćnog svjetla – virtualni IoT hardver

U ovom ćete dijelu lekcije dodati svjetlosni senzor svojem virtualnom IoT uređaju.

## Virtualni hardver

Noćnom svjetlu potreban je jedan senzor, koji ćete stvoriti u aplikaciji CounterFit.

Senzor je **svjetlosni senzor**. U fizičkom IoT uređaju to bi bila [fotodioda](https://wikipedia.org/wiki/Photodiode) koja pretvara svjetlost u električni signal. Svjetlosni senzori analogni su senzori koji šalju cjelobrojnu vrijednost koja označava relativnu količinu svjetlosti, a koja nije povezana ni s jednom standardnom mjernom jedinicom kao što je [luks](https://wikipedia.org/wiki/Lux).

### Dodavanje senzora u CounterFit

Da biste koristili virtualni svjetlosni senzor, trebate ga dodati u aplikaciju CounterFit

#### Zadatak – dodavanje senzora u CounterFit

Dodajte svjetlosni senzor u aplikaciju CounterFit.

1. Provjerite je li web-aplikacija CounterFit pokrenuta iz prethodnog dijela ovog zadatka. Ako nije, pokrenite je.

1. Stvorite svjetlosni senzor:

    1. U okviru *Stvori senzor* u oknu *Senzori* otvorite padajući izbornik *Vrsta senzora* i odaberite *Svjetlo*.

    1. Ostavite *Jedinice* postavljeno na *Bez jedinice*

    1. Provjerite je li *priključak* postavljen na *0*

    1. Odaberite gumb **Dodaj** da biste stvorili svjetlosni senzor na priključku 0

    ![Postavke svjetlosnog senzora](../../../../../translated_images/hr/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Svjetlosni senzor bit će stvoren i prikazat će se na popisu senzora.

    ![Stvoreni svjetlosni senzor](../../../../../translated_images/hr/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programiranje svjetlosnog senzora

Uređaj se sada može programirati za korištenje ugrađenog svjetlosnog senzora.

### Zadatak – programiranje svjetlosnog senzora

Programirajte uređaj.

1. Otvorite projekt noćnog svjetla koji ste izradili u prethodnom dijelu ovog zadatka u VS Codeu. Ako je potrebno, zatvorite i ponovno otvorite terminal kako biste provjerili radi li u virtualnom okruženju.

1. Otvorite datoteku `app.py` datoteku

1. Dodajte sljedeći kod na početak `app.py` datoteke, uz ostale naredbe `import` za uvoz potrebnih biblioteka:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Naredba `import time` uvozi Pythonov `time` modul koji će se upotrebljavati kasnije u ovom zadatku.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Dodajte sljedeći kod na kraj datoteke da biste stvorili instance klasa koje upravljaju svjetlosnim senzorom:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Redak `light_sensor = GroveLightSensor(0)` stvara instancu klase `GroveLightSensor` koja se povezuje s priključkom **0** – priključkom CounterFit Grove na koji je povezan svjetlosni senzor.

1. Nakon gornjeg koda dodajte beskonačnu petlju koja očitava vrijednost svjetlosnog senzora i ispisuje je u konzolu:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Time će se očitati trenutačna razina svjetlosti pomoću svojstva `light` klase `GroveLightSensor` . To svojstvo očitava analognu vrijednost s priključka. Ta se vrijednost zatim ispisuje u konzolu.

1. Na kraju petlje `while` dodajte kratku stanku od jedne sekunde jer razine svjetlosti nije potrebno neprekidno provjeravati. Stanka smanjuje potrošnju energije uređaja.

    ```python
    time.sleep(1)
    ```

1. U terminalu VS Codea pokrenite sljedeće da biste pokrenuli Pythonovu aplikaciju:

    ```sh
    python3 app.py
    ```

    Vrijednosti svjetlosti ispisivat će se u konzolu. U početku će ta vrijednost biti 0.

1. U aplikaciji CounterFit promijenite vrijednost svjetlosnog senzora koju će aplikacija očitavati. To možete učiniti na jedan od dva načina:

    * Unesite broj u okvir *Vrijednost* za svjetlosni senzor, a zatim odaberite gumb **Postavi** . Broj koji unesete bit će vrijednost koju senzor vraća.

    * Označite potvrdni okvir *Nasumično* i unesite vrijednosti *Min.* i *Maks.* , a zatim odaberite gumb **Postavi** . Svaki put kad senzor očita vrijednost, očitat će nasumičan broj između vrijednosti *Min.* i *Maks.*.

    Vrijednosti koje postavite ispisivat će se u konzolu. Promijenite postavke *Vrijednost* ili *Nasumično* da biste promijenili vrijednost.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Program noćnog svjetla uspješno je pokrenut!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->