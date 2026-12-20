# Mjerenje temperature – virtualni IoT hardver

U ovom ćete dijelu lekcije dodati senzor temperature na svoj virtualni IoT uređaj.

## Virtualni hardver

Virtualni IoT uređaj upotrebljavat će simulirani Grove Digital Humidity and Temperature senzor. Tako je ovaj laboratorij jednak radu s Raspberry Pi računalom i fizičkim senzorom Grove DHT11.

Senzor objedinjuje **senzor temperature** i **senzor vlage**, no u ovom vas laboratoriju zanima samo komponenta senzora temperature. U fizičkom IoT uređaju senzor temperature bio bi [termistor](https://wikipedia.org/wiki/Thermistor) koji mjeri temperaturu detektiranjem promjene otpora dok se temperatura mijenja. Senzori temperature obično su digitalni senzori koji interno pretvaraju izmjereni otpor u temperaturu u stupnjevima Celzija (ili kelvinima, ili stupnjevima Fahrenheita).

### Dodavanje senzora u CounterFit

Da biste upotrijebili virtualni senzor vlage i temperature, trebate dodati oba senzora u aplikaciju CounterFit

#### Zadatak – dodavanje senzora u CounterFit

Dodajte senzore vlage i temperature u aplikaciju CounterFit.

1. Stvorite novu Pythonovu aplikaciju na računalu u mapi pod nazivom `temperature-sensor` s jednom datotekom pod nazivom `app.py` i virtualnim okruženjem za Python te dodajte pip pakete za CounterFit.

    > ⚠️ Ako je potrebno, pogledajte [upute za stvaranje i postavljanje Pythonova projekta za CounterFit u 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instalirajte dodatni Pip paket da biste instalirali shim za senzor DHT11 za CounterFit. Instalaciju pokrenite u terminalu s aktiviranim virtualnim okruženjem.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Provjerite je li web-aplikacija CounterFit pokrenuta

1. Stvorite senzor vlage:

    1. U okviru *Stvori senzor* na ploči *Senzori* otvorite padajući izbornik *Vrsta senzora* i odaberite *Vlažnost*.

    1. Ostavite *Jedinice* postavljeno na *Postotak*

    1. Provjerite je li *priključak* postavljen na *5*

    1. Odaberite **Dodaj** gumb da biste stvorili senzor vlage na priključku 5

    ![Postavke senzora vlage](../../../../../translated_images/hr/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Senzor vlage bit će stvoren i prikazan na popisu senzora.

    ![Stvoreni senzor vlage](../../../../../translated_images/hr/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Stvorite senzor temperature:

    1. U okviru *Stvori senzor* na ploči *Senzori* otvorite padajući izbornik *Vrsta senzora* i odaberite *Temperatura*.

    1. Ostavite *Jedinice* postavljeno na *Celzijevi stupnjevi*

    1. Provjerite je li *priključak* postavljen na *6*

    1. Odaberite **Dodaj** gumb da biste stvorili senzor temperature na priključku 6

    ![Postavke senzora temperature](../../../../../translated_images/hr/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Senzor temperature bit će stvoren i prikazan na popisu senzora.

    ![Stvoreni senzor temperature](../../../../../translated_images/hr/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programiranje aplikacije senzora temperature

Sada se aplikacija senzora temperature može programirati pomoću senzora CounterFit.

### Zadatak – programiranje aplikacije senzora temperature

Programirajte aplikaciju senzora temperature.

1. Provjerite je li `temperature-sensor` aplikacija otvorena u VS Codeu

1. Otvorite `app.py` datoteku

1. Dodajte sljedeći kod na početak `app.py` da biste povezali aplikaciju s CounterFitom:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Dodajte sljedeći kod u `app.py` datoteku da biste uvezli potrebne biblioteke:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Naredba `from seeed_dht import DHT` uvozi `DHT` klasu senzora za interakciju s virtualnim Grove senzorom temperature pomoću shima iz modula `counterfit_shims_seeed_python_dht` .

1. Dodajte sljedeći kod nakon gornjeg koda da biste stvorili instancu klase koja upravlja virtualnim senzorom vlage i temperature:

    ```python
    sensor = DHT("11", 5)
    ```

    Time se deklarira instanca klase `DHT` koja upravlja virtualnim **d**igitalnim senzorom **v**lage i **t**emperature. Prvi parametar govori kodu da je senzor koji se upotrebljava virtualni senzor *DHT11* . Drugi parametar govori kodu da je senzor povezan s priključkom `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Nakon gornjeg koda dodajte beskonačnu petlju koja dohvaća vrijednost senzora temperature i ispisuje je u konzolu:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Poziv funkcije `sensor.read()` vraća n-torku s vlagom i temperaturom. Potrebna vam je samo vrijednost temperature, pa se vrijednost vlage zanemaruje. Zatim se vrijednost temperature ispisuje u konzolu.

1. Na kraju dodajte kratku pauzu od deset sekundi u `loop` jer ne treba stalno provjeravati razinu temperature. Pauza smanjuje potrošnju energije uređaja.

    ```python
    time.sleep(10)
    ```

1. U terminalu VS Codea s aktiviranim virtualnim okruženjem pokrenite sljedeće da biste pokrenuli aplikaciju Python:

    ```sh
    python app.py
    ```

1. U aplikaciji CounterFit promijenite vrijednost senzora temperature koju će aplikacija očitavati. To možete učiniti na jedan od dva načina:

    * Unesite broj u okvir *Vrijednost* za senzor temperature, a zatim odaberite gumb **Postavi** . Broj koji unesete bit će vrijednost koju senzor vraća.

    * Označite potvrdni okvir *Nasumično* i unesite vrijednost za *Min* i *Maks.* , a zatim odaberite gumb **Postavi** . Svaki put kada senzor očita vrijednost, očitat će nasumičan broj između vrijednosti *Min* i *Maks.*.

    U konzoli biste trebali vidjeti vrijednosti koje ste postavili. Promijenite postavke *Vrijednost* ili *Nasumično* da biste vidjeli promjenu vrijednosti.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> Ovaj kod možete pronaći u [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) mapi.

😀 Uspješno ste izradili program za senzor temperature!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->