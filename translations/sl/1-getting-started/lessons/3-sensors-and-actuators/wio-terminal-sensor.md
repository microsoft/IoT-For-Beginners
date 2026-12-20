# Dodajanje senzorja – Wio Terminal

V tem delu lekcije boste uporabili svetlobni senzor na napravi Wio Terminal.

## Strojna oprema

Senzor v tej lekciji je **svetlobni senzor** ki uporablja [fotodiodo](https://wikipedia.org/wiki/Photodiode) za pretvorbo svetlobe v električni signal. To je analogni senzor, ki pošilja celoštevilsko vrednost od 0 do 1.023, ki označuje relativno količino svetlobe in ni povezana z nobeno standardno mersko enoto, kot je [lux](https://wikipedia.org/wiki/Lux).

Svetlobni senzor je vgrajen v napravo Wio Terminal in je viden skozi prozorno plastično okence na zadnji strani.

![Svetlobni senzor na zadnji strani naprave Wio Terminal](../../../../../translated_images/sl/wio-light-sensor.b1f529f3c95f5165.webp)

## Programiranje svetlobnega senzorja

Zdaj lahko napravo programirate za uporabo vgrajenega svetlobnega senzorja.

### Naloga

Programirajte napravo.

1. V VS Code odprite projekt nočne lučke, ki ste ga ustvarili v prejšnjem delu te naloge

1. Na dno dodajte naslednjo vrstico `setup` funkcije:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Ta vrstica konfigurira nožice, ki se uporabljajo za komunikacijo s strojno opremo senzorja.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Izbrišite vsebino `loop` funkcije.

1. V zdaj prazno funkcijo dodajte naslednjo kodo `loop` funkcijo.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Ta koda prebere analogno vrednost z nožice `WIO_LIGHT` . S tem prebere vrednost od 0 do 1.023 z vgrajenega svetlobnega senzorja. Ta vrednost se nato pošlje na zaporedna vrata, da jo lahko preberete v zaporednem monitorju, ko se ta koda izvaja. `Serial.print` izpiše besedilo brez znaka za novo vrstico na koncu, zato se bo vsaka vrstica začela z `Light value:` in končala z dejansko vrednostjo svetlobe.

1. Na koncu dodajte kratek enosekundni zamik (1.000 ms) na koncu `loop` saj ravni svetlobe ni treba neprekinjeno preverjati. Zamik zmanjša porabo energije naprave.

    ```cpp
    delay(1000);
    ```

1. Znova povežite napravo Wio Terminal z računalnikom in naložite novo kodo, kot ste to storili prej.

1. Povežite zaporedni monitor. Vrednosti svetlobe bodo prikazane v terminalu. Pokrijte in odkrijte svetlobni senzor na zadnji strani naprave Wio Terminal; vrednosti se bodo spreminjale.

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

> 💁 To kodo najdete v mapi [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Uspešno ste dodali senzor v program za nočno lučko!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->