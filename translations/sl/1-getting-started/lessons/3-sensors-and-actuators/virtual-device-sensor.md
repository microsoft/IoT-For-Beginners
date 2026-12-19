# Ustvarite nočno lučko – virtualna strojna oprema IoT

V tem delu lekcije boste svoji virtualni napravi IoT dodali svetlobni senzor.

## Virtualna strojna oprema

Nočna lučka potrebuje en senzor, ki ga ustvarite v aplikaciji CounterFit.

Senzor je **svetlobni senzor**. V fizični napravi IoT bi bil to [fotodioda](https://wikipedia.org/wiki/Photodiode) ki svetlobo pretvarja v električni signal. Svetlobni senzorji so analogni senzorji, ki pošiljajo celoštevilsko vrednost, ki označuje relativno količino svetlobe in ni izražena v nobeni standardni merski enoti, kot je [luks](https://wikipedia.org/wiki/Lux).

### Dodajte senzorje v CounterFit

Če želite uporabljati virtualni svetlobni senzor, ga morate dodati v aplikacijo CounterFit

#### Naloga – dodajte senzorje v CounterFit

Dodajte svetlobni senzor v aplikacijo CounterFit.

1. Prepričajte se, da se spletna aplikacija CounterFit izvaja iz prejšnjega dela te naloge. Če se ne, jo zaženite.

1. Ustvarite svetlobni senzor:

    1. V polju *Ustvari senzor* v podoknu *Senzorji* odprite spustni seznam *Vrsta senzorja* in izberite *Svetloba*.

    1. Pustite *Enote* nastavljene na *NoUnits*

    1. Prepričajte se, da je *Pin* nastavljen na *0*

    1. Izberite **Dodaj** gumb, da ustvarite svetlobni senzor na pinu 0

    ![Nastavitve svetlobnega senzorja](../../../../../translated_images/sl/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Svetlobni senzor bo ustvarjen in prikazan na seznamu senzorjev.

    ![Ustvarjeni svetlobni senzor](../../../../../translated_images/sl/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programirajte svetlobni senzor

Zdaj lahko napravo programirate za uporabo vgrajenega svetlobnega senzorja.

### Naloga – programirajte svetlobni senzor

Programirajte napravo.

1. V VS Code odprite projekt nočne lučke, ki ste ga ustvarili v prejšnjem delu te naloge. Po potrebi zaprite in znova odprite terminal, da se prepričate, da se izvaja v virtualnem okolju.

1. Odprite `app.py` datoteko

1. Naslednjo kodo dodajte na začetek `app.py` skupaj z ostalimi `import` uvoznimi stavki, da uvozite nekaj potrebnih knjižnic:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Stavek `import time` uvozi Pythonov `time` modul, ki ga boste uporabili pozneje v tej nalogi.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Na konec datoteke dodajte naslednjo kodo, da ustvarite primerke razredov za upravljanje svetlobnega senzorja:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Vrstica `light_sensor = GroveLightSensor(0)` ustvari primerek razreda `GroveLightSensor` in ga poveže s pinom **0** – pinom CounterFit Grove, na katerega je priključen svetlobni senzor.

1. Za zgornjo kodo dodajte neskončno zanko, ki bere vrednost svetlobnega senzorja in jo izpisuje v konzolo:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    S tem preberete trenutno raven svetlobe z uporabo lastnosti `light` razreda `GroveLightSensor` . Ta lastnost prebere analogno vrednost s pina. Nato se ta vrednost izpiše v konzolo.

1. Na konec zanke `while` dodajte kratek enosekundni premor, saj ravni svetlobe ni treba preverjati neprekinjeno. Premor zmanjša porabo energije naprave.

    ```python
    time.sleep(1)
    ```

1. V terminalu VS Code zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python3 app.py
    ```

    Vrednosti svetlobe bodo izpisane v konzolo. Na začetku bo ta vrednost 0.

1. V aplikaciji CounterFit spremenite vrednost svetlobnega senzorja, ki jo bo prebrala aplikacija. To lahko storite na enega od dveh načinov:

    * V polje *Vrednost* za svetlobni senzor vnesite število, nato pa izberite **Nastavi** gumb. Vneseno število bo vrednost, ki jo vrne senzor.

    * Označite potrditveno polje *Naključno* in vnesite *Najm.* ter *Najv.* vrednost, nato pa izberite **Nastavi** gumb. Vsakič, ko senzor prebere vrednost, bo prebral naključno število med *Najm.* in *Najv.*.

    Nastavljene vrednosti bodo izpisane v konzolo. Spremenite nastavitev *Vrednost* ali *Naključno* da se vrednost spremeni.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 To kodo najdete v mapi [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Program nočne lučke je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->