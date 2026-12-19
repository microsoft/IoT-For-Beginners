# Izradite noćno svjetlo – Raspberry Pi

U ovom ćete dijelu lekcije dodati LED diodu na Raspberry Pi i upotrijebiti je za izradu noćnog svjetla.

## Hardver

Noćnom svjetlu sada je potreban aktuator.

Aktuator je **LED dioda**, odnosno [svjetleća dioda](https://wikipedia.org/wiki/Light-emitting_diode) koja emitira svjetlost kada kroz nju teče struja. To je digitalni aktuator s 2 stanja: uključenim i isključenim. Slanjem vrijednosti 1 LED dioda se uključuje, a slanjem vrijednosti 0 isključuje. LED dioda vanjski je Grove aktuator i treba je spojiti na Grove Base hat na Raspberry Pi uređaju.

Logika noćnog svjetla u pseudokodu izgleda ovako:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Spojite LED diodu

Grove LED dioda dolazi kao modul s izborom LED dioda, pa možete odabrati boju.

#### Zadatak – spojite LED diodu

Spojite LED diodu.

![Grove LED dioda](../../../../../translated_images/hr/grove-led.6c853be93f473cf2.webp)

1. Odaberite svoju omiljenu LED diodu i umetnite njezine nožice u dvije rupice na modulu LED diode.

    LED diode su svjetleće diode, a diode su elektronički uređaji kroz koje struja može teći samo u jednom smjeru. To znači da LED diodu treba pravilno okrenuti prilikom spajanja jer inače neće raditi.

    Jedna od nožica LED diode pozitivni je pin, a druga negativni pin. LED dioda nije savršeno okrugla i malo je spljoštena s jedne strane. Spljoštenija strana označava negativni pin. Kada spajate LED diodu na modul, provjerite je li pin uz zaobljenu stranu spojen na utičnicu označenu **+** na vanjskoj strani modula, a spljoštenija strana na utičnicu bliže sredini modula.

1. Modul LED diode ima gumb za podešavanje koji omogućuje upravljanje svjetlinom. Za početak ga okrenite do kraja u smjeru suprotnom od kazaljke na satu malim križnim odvijačem.

1. Umetnite jedan kraj Grove kabela u utičnicu na modulu LED diode. Može se umetnuti samo u jednom smjeru.

1. Dok je Raspberry Pi isključen, spojite drugi kraj Grove kabela na digitalnu utičnicu označenu **D5** na Grove Base hatu spojenom na Raspberry Pi. Ta je utičnica druga slijeva u nizu utičnica pokraj GPIO pinova.

![Grove LED dioda spojena na utičnicu D5](../../../../../translated_images/hr/pi-led.97f1d474981dc35d.webp)

## Programirajte noćno svjetlo

Sada možete programirati noćno svjetlo pomoću Grove senzora svjetlosti i Grove LED diode.

### Zadatak – programirajte noćno svjetlo

Programirajte noćno svjetlo.

1. Uključite Raspberry Pi i pričekajte da se pokrene.

1. Otvorite projekt noćnog svjetla u VS Codeu koji ste izradili u prethodnom dijelu ovog zadatka, bilo izravno na Raspberry Pi uređaju ili putem proširenja Remote SSH.

1. Dodajte sljedeći kod u `app.py` datoteku kako biste uvezli potrebnu biblioteku. Dodajte ga na vrh, ispod ostalih `import` redaka.

    ```python
    from grove.grove_led import GroveLed
    ```

    Naredba `from grove.grove_led import GroveLed` uvozi `GroveLed` iz Grove Python biblioteka. Ova biblioteka sadrži kod za upravljanje Grove LED diodom.

1. Dodajte sljedeći kod nakon deklaracije `light_sensor` da biste stvorili instancu klase koja upravlja LED diodom:

    ```python
    led = GroveLed(5)
    ```

    Redak `led = GroveLed(5)` stvara instancu klase `GroveLed` spojenu na pin **D5** – digitalni Grove pin na koji je spojena LED dioda.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Dodajte provjeru unutar `while` petlje, a prije `time.sleep` kako biste provjerili razinu osvijetljenosti i uključili ili isključili LED diodu:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ovaj kod provjerava vrijednost `light` Ako je manja od 300, poziva `on` metodu klase `GroveLed` koja LED diodi šalje digitalnu vrijednost 1 i uključuje je. Ako je vrijednost osvijetljenosti veća ili jednaka 300, poziva `off` metodu i šalje digitalnu vrijednost 0 LED diodi, čime je isključuje.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. U terminalu VS Codea pokrenite sljedeće da biste pokrenuli Python aplikaciju:

    ```sh
    python3 app.py
    ```

    Vrijednosti osvijetljenosti ispisivat će se na konzolu.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Pokrijte i otkrijte senzor svjetlosti. Primijetite da će se LED dioda uključiti ako je razina osvijetljenosti 300 ili manja, a isključiti kada je razina osvijetljenosti veća od 300.

    > 💁 Ako se LED dioda ne uključi, provjerite je li pravilno okrenuta i je li gumb za podešavanje postavljen na najveću vrijednost.

![LED dioda spojena na Raspberry Pi uključuje se i isključuje ovisno o promjeni razine osvijetljenosti](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Ovaj kod možete pronaći u mapi [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) mapi.

😀 Uspješno ste izradili program za noćno svjetlo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->