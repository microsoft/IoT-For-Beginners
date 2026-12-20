# Otkrijte blizinu – Raspberry Pi

U ovom ćete dijelu lekcije dodati senzor blizine na Raspberry Pi i očitavati udaljenost pomoću njega.

## Hardver

Raspberry Pi treba senzor blizine.

Senzor koji ćete upotrijebiti je [Groveov senzor udaljenosti s mjerenjem vremena leta](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Ovaj senzor upotrebljava laserski modul za mjerenje udaljenosti. Ima mjerni raspon od 10 mm do 2000 mm (1 cm – 2 m), a vrijednosti unutar tog raspona prijavljuje prilično precizno; udaljenosti veće od 1000 mm prijavljuje kao 8109 mm.

Laserski daljinomjer nalazi se na stražnjoj strani senzora, nasuprot Groveovu priključku.

Ovo je I<sup>2</sup>C senzor.

### Povežite senzor s mjerenjem vremena leta

Groveov senzor s mjerenjem vremena leta može se povezati s Raspberry Pi uređajem.

#### Zadatak – povežite senzor s mjerenjem vremena leta

Povežite senzor s mjerenjem vremena leta.

![Groveov senzor s mjerenjem vremena leta](../../../../../translated_images/hr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Umetnite jedan kraj Grove kabela u priključak na senzoru s mjerenjem vremena leta. Može se umetnuti samo u jednom smjeru.

1. Dok je Raspberry Pi isključen, povežite drugi kraj Grove kabela s jednom od I<sup>2</sup>C utičnica označenih **I<sup>2</sup>C** na Grove Base HAT-u pričvršćenom na Pi. Te su utičnice u donjem redu, na suprotnom kraju od GPI pinova i pokraj utora za kabel kamere.

![Groveov senzor s mjerenjem vremena leta povezan s I²C utičnicom](../../../../../translated_images/hr/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programirajte senzor s mjerenjem vremena leta

Sada možete programirati Raspberry Pi da upotrebljava povezani senzor s mjerenjem vremena leta.

### Zadatak – programirajte senzor s mjerenjem vremena leta

Programirajte uređaj.

1. Uključite Pi i pričekajte da se pokrene.

1. Otvorite `fruit-quality-detector` kod u programu VS Code, izravno na Pi uređaju ili povezivanjem putem proširenja Remote SSH.

1. Instalirajte Pip paket rpi-vl53l0x, Pythonov paket koji komunicira sa senzorom udaljenosti VL53L0X s mjerenjem vremena leta. Instalirajte ga ovom pip naredbom

    ```sh
    pip install rpi-vl53l0x
    ```

1. Stvorite novu datoteku u ovom projektu pod nazivom `distance-sensor.py`.

    > 💁 Jednostavan način simulacije više IoT uređaja jest da za svaki napravite zasebnu Python datoteku, a zatim ih pokrenete istodobno.

1. Dodajte sljedeći kod u ovu datoteku:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ovo uvozi Groveovu I<sup>2</sup>C sabirničku biblioteku i biblioteku senzora za osnovni hardver senzora ugrađen u Groveov senzor s mjerenjem vremena leta.

1. Ispod toga dodajte sljedeći kod za pristup senzoru:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Ovaj kod definira senzor udaljenosti koji upotrebljava Groveovu I<sup>2</sup>C sabirnicu, a zatim pokreće senzor.

1. Na kraju dodajte beskonačnu petlju za očitavanje udaljenosti:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ovaj kod čeka da vrijednost bude spremna za očitavanje sa senzora, a zatim je ispisuje u konzolu.

1. Pokrenite ovaj kod.

    > 💁 Ne zaboravite da se ova datoteka zove `distance-sensor.py`! Pokrenite je pomoću Pythona, a ne `app.py`.

1. U konzoli će se prikazati mjerenja udaljenosti. Postavite predmete blizu senzora i vidjet ćete izmjerenu udaljenost:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Daljinomjer se nalazi na stražnjoj strani senzora, stoga za mjerenje udaljenosti obavezno upotrijebite ispravnu stranu.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/hr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Ovaj kod možete pronaći u mapi [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Uspješno ste izradili program za senzor blizine!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->