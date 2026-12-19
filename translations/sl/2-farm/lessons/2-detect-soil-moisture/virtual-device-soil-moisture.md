# Izmerite vlažnost tal – navidezna strojna oprema IoT

V tem delu lekcije boste svoji navidezni napravi IoT dodali kapacitivni senzor vlažnosti tal in z njega odčitavali vrednosti.

## Navidezna strojna oprema

Navidezna naprava IoT bo uporabljala simulirani kapacitivni senzor vlažnosti tal Grove. Tako bo ta laboratorijska vaja enaka uporabi naprave Raspberry Pi s fizičnim kapacitivnim senzorjem vlažnosti tal Grove.

V fizični napravi IoT bi bil senzor vlažnosti tal kapacitivni senzor, ki meri vlažnost tal tako, da zaznava njihovo kapacitivnost, lastnost, ki se spreminja z vlažnostjo tal. Ko se vlažnost tal poveča, se napetost zmanjša.

To je analogni senzor, zato za sporočanje vrednosti od 1 do 1.023 uporablja simulirani 10-bitni ADC.

### Dodajte senzor vlažnosti tal v CounterFit

Če želite uporabiti navidezni senzor vlažnosti tal, ga morate dodati v aplikacijo CounterFit.

#### Naloga – dodajte senzor vlažnosti tal v CounterFit

Dodajte senzor vlažnosti tal v aplikacijo CounterFit.

1. V računalniku ustvarite novo aplikacijo Python v mapi z imenom `soil-moisture-sensor` z eno datoteko z imenom `app.py` in navideznim okoljem Python ter dodajte pakete pip za CounterFit.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje in nastavitev projekta CounterFit Python v 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Prepričajte se, da se spletna aplikacija CounterFit izvaja

1. Ustvarite senzor vlažnosti tal:

    1. V polju *Ustvari senzor* v podoknu *Senzorji* odprite spustni seznam *Vrsta senzorja* in izberite *Vlažnost tal*.

    1. Pustite *Enote* nastavljeno na *NoUnits*

    1. Prepričajte se, da je *Nožica* nastavljena na *0*

    1. Izberite gumb **Dodaj** za ustvarjanje *senzorja vlažnosti tal* na nožici 0

    ![Nastavitve senzorja vlažnosti tal](../../../../../translated_images/sl/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Senzor vlažnosti tal bo ustvarjen in prikazan na seznamu senzorjev.

    ![Ustvarjeni senzor vlažnosti tal](../../../../../translated_images/sl/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programirajte aplikacijo za senzor vlažnosti tal

Zdaj lahko aplikacijo za senzor vlažnosti tal programirate z uporabo senzorjev CounterFit.

### Naloga – programirajte aplikacijo za senzor vlažnosti tal

Programirajte aplikacijo za senzor vlažnosti tal.

1. Prepričajte se, da je aplikacija `soil-moisture-sensor` odprta v VS Code

1. Odprite `app.py` datoteko

1. Na vrh datoteke dodajte naslednjo kodo `app.py` za povezavo aplikacije s CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. V datoteko `app.py` dodajte naslednjo kodo za uvoz nekaterih zahtevanih knjižnic:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Stavek `import time` uvozi `time` modul, ki bo uporabljen pozneje v tej nalogi.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Spodaj dodajte naslednjo kodo, da ustvarite primerek razreda `ADC` :

    ```python
    adc = ADC()
    ```

1. Dodajte neskončno zanko, ki bere vrednosti iz tega ADC-ja na nožici 0 in rezultat izpiše v konzolo. Zanka lahko nato pred naslednjim branjem počaka 10 sekund.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. V aplikaciji CounterFit spremenite vrednost senzorja vlažnosti tal, ki jo bo aplikacija odčitala. To lahko storite na dva načina:

    * V polje *Vrednost* za senzor vlažnosti tal vnesite število, nato izberite gumb **Nastavi** . Vneseno število bo vrednost, ki jo vrne senzor.

    * Označite potrditveno polje *Naključno* in vnesite vrednost *Min.* in *Maks.* ter nato izberite gumb **Nastavi** . Ob vsakem odčitavanju senzorja bo vrnjeno naključno število med vrednostma *Min.* in *Maks.*.

1. Zaženite aplikacijo Python. Meritve vlažnosti tal bodo prikazane v konzoli. Spremenite nastavitev *Vrednost* ali nastavitev *Naključno* in opazujte spreminjanje vrednosti.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> To kodo najdete v mapi [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Program za senzor vlažnosti tal je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->