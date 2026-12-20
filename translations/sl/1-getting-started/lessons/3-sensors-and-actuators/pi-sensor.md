# Izdelava nočne lučke – Raspberry Pi

V tem delu lekcije boste Raspberry Pi dodali svetlobni senzor.

## Strojna oprema

Senzor v tej lekciji je **svetlobni senzor** ki uporablja [fotodiodo](https://wikipedia.org/wiki/Photodiode) za pretvorbo svetlobe v električni signal. To je analogni senzor, ki pošilja celoštevilsko vrednost od 0 do 1.000, ki označuje relativno količino svetlobe in ni izražena v nobeni standardni merski enoti, kot je [lux](https://wikipedia.org/wiki/Lux).

Svetlobni senzor je zunanji senzor Grove in ga je treba priključiti na razširitveno ploščo Grove Base Hat na Raspberry Pi.

### Priključite svetlobni senzor

Svetlobni senzor Grove, ki se uporablja za zaznavanje ravni svetlobe, je treba priključiti na Raspberry Pi.

#### Naloga – priključite svetlobni senzor

Priključite svetlobni senzor

![Svetlobni senzor Grove](../../../../../translated_images/sl/grove-light-sensor.b8127b7c434e632d.webp)

1. En konec kabla Grove vstavite v vtičnico na modulu svetlobnega senzorja. Vstaviti ga je mogoče samo v eni smeri.

1. Ko je Raspberry Pi izklopljen, drugi konec kabla Grove priključite v analogno vtičnico z oznako **A0** na razširitveni plošči Grove Base Hat, priključeni na Pi. Ta vtičnica je druga z desne v vrsti vtičnic ob nožicah GPIO.

![Svetlobni senzor Grove, priključen v vtičnico A0](../../../../../translated_images/sl/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programiranje svetlobnega senzorja

Napravo lahko zdaj programirate s svetlobnim senzorjem Grove.

### Naloga – programirajte svetlobni senzor

Programirajte napravo.

1. Vklopite Pi in počakajte, da se zažene

1. V VS Code odprite projekt nočne lučke, ki ste ga ustvarili v prejšnjem delu te naloge. Projekt lahko izvajate neposredno na Pi ali pa se povežete z razširitvijo Remote SSH.

1. Odprite `app.py` datoteko in iz nje odstranite vso kodo

1. V datoteko `app.py` dodajte naslednjo kodo za uvoz potrebnih knjižnic:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Stavek `import time` uvozi `time` modul, ki ga boste uporabili pozneje v tej nalogi.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Za ustvarjanje primerka razreda, ki upravlja svetlobni senzor, dodajte naslednjo kodo za zgornjo kodo:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Vrstica `light_sensor = GroveLightSensor(0)` ustvari primerek razreda `GroveLightSensor` s povezavo na nožico **A0** – analogno nožico Grove, na katero je priključen svetlobni senzor.

1. Za zgornjo kodo dodajte neskončno zanko, ki bo preverjala vrednost svetlobnega senzorja in jo izpisovala v konzolo:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    S tem se bo odčitala trenutna raven svetlobe na lestvici od 0 do 1.023 z uporabo lastnosti `light` razreda `GroveLightSensor` . Ta lastnost odčita analogno vrednost z nožice. Ta vrednost se nato izpiše v konzolo.

1. Na koncu `loop` dodajte kratek premor, dolg eno sekundo, saj ravni svetlobe ni treba preverjati neprekinjeno. Premor zmanjša porabo energije naprave.

    ```python
    time.sleep(1)
    ```

1. V terminalu VS Code zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python3 app.py
    ```

    Vrednosti svetlobe bodo izpisane v konzolo. Pokrijte in odkrijte svetlobni senzor; vrednosti se bodo spreminjale:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 To kodo najdete v mapi [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Uspešno ste dodali senzor v program za nočno lučko!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->