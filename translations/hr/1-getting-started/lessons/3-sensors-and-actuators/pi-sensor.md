# Izrada noćne svjetiljke – Raspberry Pi

U ovom ćete dijelu lekcije dodati svjetlosni senzor na Raspberry Pi.

## Hardver

Senzor za ovu lekciju je **svjetlosni senzor** koji koristi [fotodiodu](https://wikipedia.org/wiki/Photodiode) za pretvaranje svjetlosti u električni signal. To je analogni senzor koji šalje cjelobrojnu vrijednost od 0 do 1.000 koja označava relativnu količinu svjetlosti, ali nije izražena u standardnoj mjernoj jedinici kao što je [luks](https://wikipedia.org/wiki/Lux).

Svjetlosni senzor vanjski je Grove senzor i treba ga spojiti na Grove Base hat na Raspberry Pi-ju.

### Spajanje svjetlosnog senzora

Grove svjetlosni senzor koji se koristi za detekciju razine osvjetljenja treba spojiti na Raspberry Pi.

#### Zadatak – spojite svjetlosni senzor

Spojite svjetlosni senzor

![Grove svjetlosni senzor](../../../../../translated_images/hr/grove-light-sensor.b8127b7c434e632d.webp)

1. Umetnite jedan kraj Grove kabela u utičnicu na modulu svjetlosnog senzora. Može se umetnuti samo u jednom smjeru.

1. Dok je Raspberry Pi isključen, spojite drugi kraj Grove kabela na analogni priključak označen s **A0** na Grove Base hatu priključenom na Pi. Taj je priključak drugi zdesna, u nizu priključaka pokraj GPIO pinova.

![Grove svjetlosni senzor spojen na priključak A0](../../../../../translated_images/hr/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programiranje svjetlosnog senzora

Sada možete programirati uređaj koristeći Grove svjetlosni senzor.

### Zadatak – programirajte svjetlosni senzor

Programirajte uređaj.

1. Uključite Pi i pričekajte da se pokrene

1. Otvorite projekt noćne svjetiljke u VS Codeu koji ste izradili u prethodnom dijelu ovog zadatka. Možete ga pokrenuti izravno na Pi-ju ili se povezati pomoću proširenja Remote SSH.

1. Otvorite datoteku `app.py` i uklonite sav njezin kod

1. Dodajte sljedeći kod u datoteku `app.py` kako biste uvezli potrebne biblioteke:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Naredba `import time` uvozi `time` modul koji će se upotrijebiti kasnije u ovom zadatku.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Dodajte sljedeći kod nakon prethodnog koda kako biste stvorili instancu klase koja upravlja svjetlosnim senzorom:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Redak `light_sensor = GroveLightSensor(0)` stvara instancu klase `GroveLightSensor` spojenu na pin **A0** — analogni Grove pin na koji je spojen svjetlosni senzor.

1. Dodajte beskonačnu petlju nakon prethodnog koda kako biste očitavali vrijednost svjetlosnog senzora i ispisivali je u konzolu:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Ovim se očitava trenutačna razina osvjetljenja na ljestvici od 0 do 1.023 pomoću svojstva `light` klase `GroveLightSensor` . To svojstvo očitava analognu vrijednost pina. Ta se vrijednost zatim ispisuje u konzolu.

1. Dodajte kratku pauzu od jedne sekunde na kraju `loop` jer nema potrebe neprekidno provjeravati razinu osvjetljenja. Pauza smanjuje potrošnju energije uređaja.

    ```python
    time.sleep(1)
    ```

1. U terminalu VS Codea pokrenite sljedeću naredbu kako biste pokrenuli Python aplikaciju:

    ```sh
    python3 app.py
    ```

    Vrijednosti osvjetljenja ispisivat će se u konzolu. Prekrijte i otkrijte svjetlosni senzor pa ćete vidjeti kako se vrijednosti mijenjaju:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Uspješno ste dodali senzor u program noćne svjetiljke!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->