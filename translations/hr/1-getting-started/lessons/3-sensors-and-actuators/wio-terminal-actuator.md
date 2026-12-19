# Izrada noćnog svjetla – Wio Terminal

U ovom ćete dijelu lekcije dodati LED diodu na Wio Terminal i upotrijebiti je za izradu noćnog svjetla.

## Hardver

Noćnom svjetlu sada je potreban aktuator.

Aktuator je **LED dioda**, svjetleća [dioda koja emitira svjetlost](https://wikipedia.org/wiki/Light-emitting_diode) kada kroz nju teče struja. To je digitalni aktuator s 2 stanja: uključenim i isključenim. Slanje vrijednosti 1 uključuje LED diodu, a vrijednosti 0 isključuje je. Ovo je vanjski Grove aktuator koji treba spojiti na Wio Terminal.

Logika noćnog svjetla u pseudokodu glasi:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Spajanje LED diode

Grove LED dolazi kao modul s izborom LED dioda, pa možete odabrati boju.

#### Zadatak – spojite LED diodu

Spojite LED diodu.

![Grove LED dioda](../../../../../translated_images/hr/grove-led.6c853be93f473cf2.webp)

1. Odaberite LED diodu koja vam se najviše sviđa i umetnite njezine nožice u dvije rupice na LED modulu.

    LED diode su svjetleće diode, a diode su elektroničke komponente kroz koje struja može teći samo u jednom smjeru. To znači da LED diodu treba spojiti pravilno okrenutu jer inače neće raditi.

    Jedna nožica LED diode je pozitivni pol, a druga negativni. LED dioda nije savršeno okrugla i s jedne je strane malo ravnija. Ta je ravnija strana negativni pol. Kada spajate LED diodu na modul, provjerite je li nožica uz zaobljenu stranu spojena na priključak označen **+** s vanjske strane modula, a ravnija strana na priključak bliže sredini modula.

1. LED modul ima kotačić za podešavanje svjetline. Za početak ga okrenite do kraja u smjeru suprotnom od kazaljke na satu, koristeći mali križni odvijač.

1. Umetnite jedan kraj Grove kabela u priključak na LED modulu. Može se umetnuti samo u jednom smjeru.

1. Dok Wio Terminal nije spojen na računalo ili drugi izvor napajanja, spojite drugi kraj Grove kabela u desni Grove priključak na Wio Terminalu, gledajući zaslon. To je priključak najudaljeniji od gumba za uključivanje.

    > 💁 Desni Grove priključak može se upotrebljavati s analognim ili digitalnim senzorima i aktuatorima. Lijevi priključak namijenjen je za I<sup>2</sup>C te samo za digitalne senzore i aktuatore. I<sup>2</sup>C će biti obrađen u kasnijoj lekciji.

![Grove LED dioda spojena na desni priključak](../../../../../translated_images/hr/wio-led.265a1897e72d7f21.webp)

## Programiranje noćnog svjetla

Sada se noćno svjetlo može programirati pomoću ugrađenog svjetlosnog senzora i Grove LED diode.

### Zadatak – programirajte noćno svjetlo

Programirajte noćno svjetlo.

1. Otvorite projekt noćnog svjetla u VS Codeu koji ste izradili u prethodnom dijelu ovog zadatka

1. Dodajte sljedeći redak na kraj `setup` funkcije:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Ovaj redak konfigurira pin koji se upotrebljava za komunikaciju s LED diodom putem Grove priključka.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Dodajte sljedeći kod neposredno prije `delay` u funkciji loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Ovaj kod provjerava vrijednost `light` . Ako je ona manja od 300, šalje vrijednost `HIGH` na `D0` digitalni pin. Ta je vrijednost `HIGH` jednaka 1 i uključuje LED diodu. Ako je razina svjetlosti veća ili jednaka 300, na pin se šalje vrijednost `LOW` jednaka 0, čime se LED dioda isključuje.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Ponovno spojite Wio Terminal na računalo i prenesite novi kod kao i prije.

1. Povežite Serijski monitor. Vrijednosti svjetlosti prikazat će se u terminalu.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Prekrijte i otkrijte svjetlosni senzor. Primijetite kako će se LED dioda upaliti ako je razina svjetlosti 300 ili niža, a ugasiti kada je razina svjetlosti veća od 300.

![LED dioda spojena na WIO uključuje se i isključuje kako se mijenja razina svjetlosti](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Ovaj kod možete pronaći u mapi [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Uspješno ste izradili program za noćno svjetlo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->