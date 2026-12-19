# Upravljanje relejem – virtualni IoT hardver

U ovom ćete dijelu lekcije virtualnom IoT uređaju dodati relej uz senzor vlage u tlu te njime upravljati ovisno o razini vlage u tlu.

## Virtualni hardver

Virtualni IoT uređaj upotrebljavat će simulirani relej Grove. Tako će ovaj laboratorij biti jednak onome u kojem se upotrebljava Raspberry Pi s fizičkim relejem Grove.

U fizičkom IoT uređaju relej bi bio normalno otvoren (što znači da je izlazni strujni krug otvoren, odnosno odspojen kada releju nije poslan signal). Takav relej može upravljati izlaznim strujnim krugovima do 250 V i 10 A.

### Dodavanje releja u CounterFit

Da biste upotrebljavali virtualni relej, morate ga dodati u aplikaciju CounterFit

#### Zadatak

Dodajte relej u aplikaciju CounterFit.

1. Otvorite `soil-moisture-sensor` projekt iz prethodne lekcije u VS Codeu ako već nije otvoren. Nadogradit ćete taj projekt.

1. Provjerite je li web-aplikacija CounterFit pokrenuta

1. Stvorite relej:

    1. U okviru *Stvori aktuator* u oknu *Aktuatori* otvorite padajući izbornik *Vrsta aktuatora* i odaberite *Relej*.

    1. Postavite *Pin* na *5*

    1. Odaberite gumb **Dodaj** da biste stvorili relej na pinu 5

    ![Postavke releja](../../../../../translated_images/hr/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Relej će se stvoriti i pojaviti na popisu aktuatora.

    ![Stvoreni relej](../../../../../translated_images/hr/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programiranje releja

Aplikaciju senzora vlage u tlu sada možete programirati tako da upotrebljava virtualni relej.

### Zadatak

Programirajte virtualni uređaj.

1. Otvorite `soil-moisture-sensor` projekt iz prethodne lekcije u VS Codeu ako već nije otvoren. Nadogradit ćete taj projekt.

1. Dodajte sljedeći kod u datoteku `app.py` ispod postojećih naredbi za uvoz:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Ova naredba uvozi `GroveRelay` iz biblioteka Grove Python shim za komunikaciju s virtualnim relejem Grove.

1. Dodajte sljedeći kod ispod deklaracije klase `ADC` kako biste stvorili instancu `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Time se stvara relej pomoću pina **5**, pina na koji ste priključili relej.

1. Da biste provjerili radi li relej, dodajte sljedeće u `while True:` petlju:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kod uključuje relej, čeka 0,5 sekundi, a zatim ga isključuje.

1. Pokrenite aplikaciju Python. Relej će se uključivati i isključivati svakih 10 sekundi, uz pola sekunde između uključivanja i isključivanja. U aplikaciji CounterFit vidjet ćete kako se virtualni relej zatvara i otvara dok se relej uključuje i isključuje.

    ![Uključivanje i isključivanje virtualnog releja](../../../../../images/virtual-relay-turn-on-off.gif)

## Upravljanje relejem na temelju vlage u tlu

Sada kada relej radi, njime se može upravljati kao odgovor na očitanja vlage u tlu.

### Zadatak

Upravljajte relejem.

1. Izbrišite tri retka koda koja ste dodali za testiranje releja. Zamijenite ih sljedećim kodom:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ovaj kod provjerava razinu vlage u tlu koju očita senzor. Ako je viša od 450, uključuje relej, a isključuje ga ako padne ispod 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Pokrenite aplikaciju Python. Relej će se uključivati ili isključivati ovisno o razini vlage u tlu. Promijenite postavku *Vrijednost* ili postavku *Nasumično* senzora vlage u tlu da biste vidjeli promjenu vrijednosti.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> Ovaj kod možete pronaći u mapi [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

Uspješno ste izradili program za upravljanje relejem pomoću virtualnog senzora vlage u tlu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->