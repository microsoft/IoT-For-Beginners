# Zaznavanje bližine – virtualna strojna oprema IoT

V tem delu lekcije boste svoji virtualni napravi IoT dodali senzor bližine in z njim odčitavali razdaljo.

## Strojna oprema

Virtualna naprava IoT bo uporabljala simulirani senzor razdalje.

V fizični napravi IoT bi za zaznavanje razdalje uporabili senzor z laserskim modulom za merjenje razdalje.

### Dodajanje senzorja razdalje v CounterFit

Če želite uporabiti virtualni senzor razdalje, ga morate dodati v aplikacijo CounterFit.

#### Naloga – dodajte senzor razdalje v CounterFit

Dodajte senzor razdalje v aplikacijo CounterFit.

1. Odprite `fruit-quality-detector` kodo v VS Code in se prepričajte, da je virtualno okolje aktivirano.

1. Namestite dodaten paket Pip, da namestite prilagoditveni sloj za CounterFit, ki lahko komunicira s senzorji razdalje tako, da simulira paket [paket Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), paket Python, ki komunicira s senzorjem razdalje VL53L0X, ki uporablja čas preleta [senzor razdalje VL53L0X s časom preleta](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Prepričajte se, da ga nameščate v terminalu z aktiviranim virtualnim okoljem.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Prepričajte se, da se spletna aplikacija CounterFit izvaja.

1. Ustvarite senzor razdalje:

    1. V *polje Ustvari senzor* v podoknu *Senzorji* spustite *polje Vrsta senzorja* in izberite *Razdalja*.

    1. Enote *pustite nastavljene na* kot so `Millimeter`

    1. Ta senzor uporablja vodilo I<sup>2</sup>C, zato nastavite naslov na `0x29`. Če bi uporabili fizični senzor VL53L0X, bi bil ta naslov določen vnaprej.

    1. Izberite gumb **Dodaj** za ustvarjanje senzorja razdalje.

    ![Nastavitve senzorja razdalje](../../../../../translated_images/sl/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Senzor razdalje bo ustvarjen in prikazan na seznamu senzorjev.

    ![Ustvarjeni senzor razdalje](../../../../../translated_images/sl/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programiranje senzorja razdalje

Virtualno napravo IoT lahko zdaj programirate tako, da uporablja simulirani senzor razdalje.

### Naloga – programirajte senzor časa preleta

1. Ustvarite novo datoteko v projektu `fruit-quality-detector` z imenom `distance-sensor.py`.

    > 💁 Preprost način simuliranja več naprav IoT je, da vsako ustvarite v drugi datoteki Python in jih nato zaženete hkrati.

1. Zaženite povezavo s CounterFit z naslednjo kodo:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Pod to kodo dodajte naslednjo kodo:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    S tem uvozite prilagoditveni sloj knjižnice senzorja za senzor časa preleta VL53L0X.

1. Pod to kodo dodajte naslednjo kodo za dostop do senzorja:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Ta koda deklarira senzor razdalje in ga nato zažene.

1. Na koncu dodajte neskončno zanko za odčitavanje razdalj:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ta koda počaka, da je vrednost s senzorja pripravljena za branje, nato pa jo izpiše v konzolo.

1. Zaženite to kodo.

    > 💁 Ne pozabite, da se ta datoteka imenuje `distance-sensor.py`! To zaženite s Pythonom, ne z `app.py`.

1. V konzoli se bodo prikazale izmerjene razdalje. Spremenite vrednost v CounterFit, da vidite, kako se spremeni, ali uporabite naključne vrednosti.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 To kodo najdete v mapi [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Program senzorja bližine je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->