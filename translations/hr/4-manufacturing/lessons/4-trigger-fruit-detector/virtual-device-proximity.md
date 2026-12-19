# Otkrivanje blizine – virtualni IoT hardver

U ovom ćete dijelu lekcije dodati senzor blizine na svoj virtualni IoT uređaj i očitavati udaljenost s njega.

## Hardver

Virtualni IoT uređaj upotrebljavat će simulirani senzor udaljenosti.

Na fizičkom IoT uređaju upotrebljavali biste senzor s modulom za lasersko mjerenje udaljenosti.

### Dodajte senzor udaljenosti u CounterFit

Da biste upotrebljavali virtualni senzor udaljenosti, morate ga dodati u aplikaciju CounterFit

#### Zadatak – dodavanje senzora udaljenosti u CounterFit

Dodajte senzor udaljenosti u aplikaciju CounterFit.

1. Otvorite `fruit-quality-detector` kod u VS Codeu i provjerite je li virtualno okruženje aktivirano.

1. Instalirajte dodatni Pip paket da biste instalirali CounterFit shim koji može komunicirati sa senzorima udaljenosti simuliranjem paketa [Pip paket rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), Python paketa koji komunicira sa [senzorom udaljenosti VL53L0X s mjerenjem vremena leta](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Provjerite instalirate li ga iz terminala s aktiviranim virtualnim okruženjem.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Provjerite je li web-aplikacija CounterFit pokrenuta

1. Izradite senzor udaljenosti:

    1. U okviru *Izradi senzor* na ploči *Senzori* otvorite padajući izbornik okvira *Vrsta senzora* i odaberite *Udaljenost*.

    1. Ostavite *Jedinice* kao `Millimeter`

    1. Ovaj je senzor I<sup>2</sup>C senzor, stoga postavite adresu na `0x29`. Kad biste upotrijebili fizički senzor VL53L0X, njegova bi adresa bila unaprijed postavljena na ovu vrijednost.

    1. Odaberite gumb **Dodaj** da biste izradili senzor udaljenosti

    ![Postavke senzora udaljenosti](../../../../../translated_images/hr/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Senzor udaljenosti bit će izrađen i prikazan na popisu senzora.

    ![Izrađeni senzor udaljenosti](../../../../../translated_images/hr/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programirajte senzor udaljenosti

Virtualni IoT uređaj sada se može programirati za upotrebu simuliranog senzora udaljenosti.

### Zadatak – programiranje senzora vremena leta

1. Izradite novu datoteku u `fruit-quality-detector` projektu pod nazivom `distance-sensor.py`.

    > 💁 Jednostavan način simuliranja više IoT uređaja jest da svaki smjestite u zasebnu Python datoteku, a zatim ih pokrenete istodobno.

1. Pokrenite vezu s CounterFitom pomoću sljedećeg koda:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ispod toga dodajte sljedeći kod:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Time se uvozi shim biblioteke senzora za senzor VL53L0X s mjerenjem vremena leta.

1. Ispod toga dodajte sljedeći kod za pristup senzoru:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Ovaj kod deklarira senzor udaljenosti, a zatim ga pokreće.

1. Na kraju dodajte beskonačnu petlju za očitavanje udaljenosti:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ovaj kod čeka da vrijednost bude spremna za očitavanje sa senzora, a zatim je ispisuje u konzolu.

1. Pokrenite ovaj kod.

    > 💁 Ne zaboravite da se ova datoteka zove `distance-sensor.py`! Pokrenite je putem Pythona, a ne `app.py`.

1. U konzoli će se prikazivati mjerenja udaljenosti. Promijenite vrijednost u CounterFitu da biste vidjeli kako se mijenja ili upotrijebite nasumične vrijednosti.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> Ovaj kod možete pronaći u mapi [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Uspješno ste izradili program za senzor blizine!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->