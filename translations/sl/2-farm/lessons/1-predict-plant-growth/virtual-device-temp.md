# Izmeri temperaturo – navidezna strojna oprema IoT

V tem delu lekcije boste svoji navidezni napravi IoT dodali temperaturno tipalo.

## Navidezna strojna oprema

Navidezna naprava IoT bo uporabljala simulirano tipalo Grove Digital Humidity and Temperature. Tako bo ta laboratorijska vaja enaka uporabi Raspberry Pi s fizičnim tipalom Grove DHT11.

Tipalo združuje **temperaturno tipalo** in **tipalo za vlažnost**, vendar vas v tej laboratorijski vaji zanima samo komponenta temperaturnega tipala. V fizični napravi IoT bi bilo temperaturno tipalo [termistor](https://wikipedia.org/wiki/Thermistor) ki meri temperaturo tako, da zaznava spremembo upornosti ob spremembi temperature. Temperaturna tipala so običajno digitalna tipala, ki izmerjeno upornost interno pretvorijo v temperaturo v stopinjah Celzija (ali Kelvina oziroma Fahrenheita).

### Dodajte tipala v CounterFit

Če želite uporabljati navidezno tipalo za vlažnost in temperaturo, morate v aplikacijo CounterFit dodati obe tipali

#### Naloga – dodajte tipala v CounterFit

V aplikacijo CounterFit dodajte tipali za vlažnost in temperaturo.

1. V računalniku v mapi z imenom `temperature-sensor` ustvarite novo aplikacijo Python z eno samo datoteko z imenom `app.py` in navideznim okoljem Python ter dodajte pakete CounterFit pip.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje in nastavitev projekta CounterFit Python v 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Namestite dodaten paket Pip, da namestite vmesnik CounterFit za tipalo DHT11. Namestitev izvedite v terminalu, v katerem je aktivirano navidezno okolje.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Prepričajte se, da se spletna aplikacija CounterFit izvaja

1. Ustvarite tipalo za vlažnost:

    1. V *polju Ustvari tipalo* v podoknu *Tipala* odprite spustni seznam *Vrsta tipala* in izberite *Vlažnost*.

    1. Pustite *Enote* nastavljene na *Odstotek*

    1. Prepričajte se, da je *Pin* nastavljen na *5*

    1. Izberite gumb **Dodaj** za ustvarjanje tipala za vlažnost na pinu 5

    ![Nastavitve tipala za vlažnost](../../../../../translated_images/sl/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Tipalo za vlažnost bo ustvarjeno in prikazano na seznamu tipal.

    ![Ustvarjeno tipalo za vlažnost](../../../../../translated_images/sl/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Ustvarite temperaturno tipalo:

    1. V *polju Ustvari tipalo* v podoknu *Tipala* odprite spustni seznam *Vrsta tipala* in izberite *Temperatura*.

    1. Pustite *Enote* nastavljene na *Celzij*

    1. Prepričajte se, da je *Pin* nastavljen na *6*

    1. Izberite gumb **Dodaj** za ustvarjanje temperaturnega tipala na pinu 6

    ![Nastavitve temperaturnega tipala](../../../../../translated_images/sl/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Temperaturno tipalo bo ustvarjeno in prikazano na seznamu tipal.

    ![Ustvarjeno temperaturno tipalo](../../../../../translated_images/sl/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programirajte aplikacijo temperaturnega tipala

Aplikacijo temperaturnega tipala lahko zdaj programirate s tipali CounterFit.

### Naloga – programirajte aplikacijo temperaturnega tipala

Programirajte aplikacijo temperaturnega tipala.

1. Prepričajte se, da je aplikacija `temperature-sensor` odprta v VS Code

1. Odprite datoteko `app.py` datoteko

1. Na vrh datoteke `app.py` dodajte to kodo, da aplikacijo povežete s CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. V datoteko `app.py` dodajte to kodo za uvoz potrebnih knjižnic:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Ukaz `from seeed_dht import DHT` uvozi razred `DHT` tipala za interakcijo z navideznim temperaturnim tipalom Grove prek vmesnika iz modula `counterfit_shims_seeed_python_dht` .

1. Za ustvarjanje primerka razreda, ki upravlja navidezno tipalo za vlažnost in temperaturo, za zgornjo kodo dodajte to kodo:

    ```python
    sensor = DHT("11", 5)
    ```

    Ta koda deklarira primerek razreda `DHT` ki upravlja navidezno tipalo **D**igital **H**umidity and **T**emperature. Prvi parameter kodi pove, da je uporabljeno tipalo navidezno tipalo *DHT11* . Drugi parameter kodi pove, da je tipalo priključeno na vrata `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Za zgornjo kodo dodajte neskončno zanko, ki bo preverjala vrednost temperaturnega tipala in jo izpisovala v konzolo:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Klic funkcije `sensor.read()` vrne terko z vrednostma vlažnosti in temperature. Potrebujete samo vrednost temperature, zato vrednost vlažnosti prezrite. Vrednost temperature se nato izpiše v konzolo.

1. Na koncu datoteke `loop` dodajte kratek desetsekundni premor, saj vrednosti temperature ni treba neprekinjeno preverjati. Premor zmanjša porabo energije naprave.

    ```python
    time.sleep(10)
    ```

1. V terminalu VS Code z aktiviranim navideznim okoljem zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python app.py
    ```

1. V aplikaciji CounterFit spremenite vrednost temperaturnega tipala, ki jo bo aplikacija odčitala. To lahko storite na enega od dveh načinov:

    * V polje *Vrednost* za temperaturno tipalo vnesite število, nato pa izberite gumb **Nastavi** . Vneseno število bo vrednost, ki jo vrne tipalo.

    * Potrdite polje *Naključno* in vnesite vrednosti za *najmanjšo* in *največjo* vrednost, nato pa izberite gumb **Nastavi** . Ob vsakem odčitku tipala bo to vrnilo naključno število med vrednostma *najmanjša* in *največja*.

    Vrednosti, ki ste jih nastavili, bi se morale prikazati v konzoli. Spremenite nastavitve *Vrednost* ali *Naključno* in opazujte spremembo vrednosti.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 To kodo najdete v mapi [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Vaš program za temperaturno tipalo deluje uspešno!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->