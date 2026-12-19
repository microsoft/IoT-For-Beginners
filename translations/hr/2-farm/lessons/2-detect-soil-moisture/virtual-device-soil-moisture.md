# Mjerenje vlažnosti tla – virtualni IoT hardver

U ovom ćete dijelu lekcije virtualnom IoT uređaju dodati kapacitivni senzor vlažnosti tla i očitavati njegove vrijednosti.

## Virtualni hardver

Virtualni IoT uređaj koristit će simulirani kapacitivni senzor vlažnosti tla Grove. Tako će ovaj laboratorij biti isti kao kad biste upotrebljavali Raspberry Pi s fizičkim kapacitivnim senzorom vlažnosti tla Grove.

U fizičkom IoT uređaju senzor vlažnosti tla bio bi kapacitivni senzor koji mjeri vlažnost tla otkrivanjem kapacitivnosti tla, svojstva koje se mijenja s promjenom vlažnosti tla. Kako se vlažnost tla povećava, napon se smanjuje.

To je analogni senzor pa za prijavu vrijednosti od 1 do 1.023 upotrebljava simulirani 10-bitni ADC.

### Dodavanje senzora vlažnosti tla u CounterFit

Da biste upotrebljavali virtualni senzor vlažnosti tla, morate ga dodati u aplikaciju CounterFit.

#### Zadatak – dodavanje senzora vlažnosti tla u CounterFit

Dodajte senzor vlažnosti tla u aplikaciju CounterFit.

1. Na računalu izradite novu Python aplikaciju u mapi naziva `soil-moisture-sensor` s jednom datotekom naziva `app.py` i virtualnim okruženjem za Python te dodajte pakete CounterFit za pip.

    > ⚠️ Po potrebi pogledajte [upute za izradu i postavljanje Python projekta CounterFit u 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Provjerite je li web-aplikacija CounterFit pokrenuta

1. Izradite senzor vlažnosti tla:

    1. U okviru *Izradi senzor* u oknu *Senzori* otvorite padajući izbornik *Vrsta senzora* i odaberite *Vlažnost tla*.

    1. Ostavite *Jedinice* postavljene na *NoUnits*

    1. Provjerite je li *Pin* postavljen na *0*

    1. Odaberite gumb **Dodaj** da biste izradili senzor *vlažnosti tla* na pinu 0

    ![Postavke senzora vlažnosti tla](../../../../../translated_images/hr/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Senzor vlažnosti tla bit će izrađen i prikazan na popisu senzora.

    ![Izrađeni senzor vlažnosti tla](../../../../../translated_images/hr/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programiranje aplikacije senzora vlažnosti tla

Aplikaciju senzora vlažnosti tla sada možete programirati pomoću senzora CounterFit.

### Zadatak – programiranje aplikacije senzora vlažnosti tla

Programirajte aplikaciju senzora vlažnosti tla.

1. Provjerite je li aplikacija `soil-moisture-sensor` otvorena u VS Codeu

1. Otvorite datoteku `app.py` datoteku

1. Dodajte sljedeći kod na početak datoteke `app.py` da biste povezali aplikaciju s CounterFitom:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Dodajte sljedeći kod u `app.py` datoteku da biste uvezli potrebne biblioteke:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Naredba `import time` uvozi modul `time` koji će se poslije upotrebljavati u ovom zadatku.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Ispod dodajte sljedeći kod da biste stvorili instancu klase `ADC` :

    ```python
    adc = ADC()
    ```

1. Dodajte beskonačnu petlju koja očitava vrijednost s ovog ADC-a na pinu 0 i ispisuje rezultat u konzolu. Zatim petlja može pričekati 10 sekundi između očitanja.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. U aplikaciji CounterFit promijenite vrijednost senzora vlažnosti tla koju će aplikacija očitati. To možete učiniti na jedan od dva načina:

    * Unesite broj u okvir *Vrijednost* za senzor vlažnosti tla, a zatim odaberite gumb **Postavi** Uneseni broj bit će vrijednost koju senzor vraća.

    * Označite okvir *Nasumično* i unesite vrijednost *Min* i *Maks* a zatim odaberite gumb **Postavi** Svaki put kad senzor očita vrijednost, očitat će nasumičan broj između vrijednosti *Min* i *Maks.*.

1. Pokrenite Python aplikaciju. U konzoli će se prikazivati mjerenja vlažnosti tla. Promijenite postavke *Vrijednost* ili *Nasumično* da biste vidjeli kako se vrijednost mijenja.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Ovaj kod možete pronaći u mapi [koda/virtualnog uređaja](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) mapi.

😀 Uspješno ste izradili program za senzor vlažnosti tla!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->