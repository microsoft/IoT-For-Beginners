# Zaznavanje bližine – Raspberry Pi

V tem delu lekcije boste Raspberry Pi dodali tipalo bližine in z njega odčitavali razdaljo.

## Strojna oprema

Raspberry Pi potrebuje tipalo bližine.

Uporabili boste tipalo [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). To tipalo uporablja laserski modul za merjenje razdalje. Njegov merilni razpon je od 10 mm do 2000 mm (1 cm–2 m), vrednosti znotraj tega razpona pa so precej natančne; pri razdaljah nad 1000 mm poroča vrednost 8109 mm.

Laserski merilnik razdalje je na zadnji strani tipala, nasproti vtičnice Grove.

To je tipalo I<sup>2</sup>C.

### Priključite tipalo časa preleta

Tipalo časa preleta Grove lahko priključite na Raspberry Pi.

#### Naloga – priključite tipalo časa preleta

Priključite tipalo časa preleta.

![Tipalo časa preleta Grove](../../../../../translated_images/sl/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. En konec kabla Grove priključite v vtičnico na tipalu časa preleta. Vstaviti ga je mogoče samo v eni smeri.

1. Ko je Raspberry Pi izklopljen, drugi konec kabla Grove priključite v eno od vtičnic I<sup>2</sup>C z oznako **I<sup>2</sup>C** na ploščici Grove Base HAT, priključeni na Pi. Te vtičnice so v spodnji vrsti, na nasprotni strani od priključkov GPIO in poleg reže za kabel kamere.

![Tipalo časa preleta Grove, priključeno v vtičnico I²C](../../../../../translated_images/sl/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programiranje tipala časa preleta

Zdaj lahko Raspberry Pi sprogramirate za uporabo priključenega tipala časa preleta.

### Naloga – sprogramirajte tipalo časa preleta

Sprogramirajte napravo.

1. Vklopite Pi in počakajte, da se zažene.

1. Odprite `fruit-quality-detector` v VS Code, neposredno na Pi ali s povezavo prek razširitve Remote SSH.

1. Namestite paket Pip rpi-vl53l0x, knjižnico Python za delo s tipalom razdalje VL53L0X, ki uporablja čas preleta. Namestite ga s tem ukazom pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. V tem projektu ustvarite novo datoteko z imenom `distance-sensor.py`.

    > 💁 Preprost način za simulacijo več naprav IoT je, da vsako namestite v drugo datoteko Python in jih nato zaženete hkrati.

1. V to datoteko dodajte naslednjo kodo:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ta koda uvozi knjižnico vodila Grove I<sup>2</sup>C in knjižnico tipala za osnovno strojno opremo, vgrajeno v tipalo časa preleta Grove.

1. Pod to kodo dodajte naslednjo kodo za dostop do tipala:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Ta koda z vodilom Grove I<sup>2</sup>C ustvari objekt tipala razdalje in nato zažene tipalo.

1. Na koncu dodajte neskončno zanko za odčitavanje razdalj:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ta koda počaka, da je vrednost tipala pripravljena za odčitavanje, nato pa jo izpiše v konzolo.

1. Zaženite to kodo.

    > 💁 Ne pozabite, da se ta datoteka imenuje `distance-sensor.py`! To zaženite s Pythonom, ne z `app.py`.

1. V konzoli se bodo prikazale meritve razdalje. Postavite predmete blizu tipala in prikazala se bo izmerjena razdalja:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Laserski merilnik razdalje je na zadnji strani tipala, zato pri merjenju razdalje uporabite pravo stran.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sl/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 To kodo najdete v mapi [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Program za tipalo bližine je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->