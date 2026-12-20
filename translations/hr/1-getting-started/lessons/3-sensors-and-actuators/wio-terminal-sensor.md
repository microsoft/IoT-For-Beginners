# Dodavanje senzora – Wio Terminal

U ovom ćete dijelu lekcije upotrijebiti svjetlosni senzor na uređaju Wio Terminal.

## Hardver

Senzor za ovu lekciju je **svjetlosni senzor** koji upotrebljava [fotodiodu](https://wikipedia.org/wiki/Photodiode) za pretvaranje svjetlosti u električni signal. To je analogni senzor koji šalje cjelobrojnu vrijednost od 0 do 1.023, a ona označava relativnu količinu svjetlosti koja ne odgovara nijednoj standardnoj mjernoj jedinici, kao što je [luks](https://wikipedia.org/wiki/Lux).

Svjetlosni senzor ugrađen je u uređaj Wio Terminal i vidljiv je kroz prozorčić od prozirne plastike na stražnjoj strani.

![Svjetlosni senzor na stražnjoj strani uređaja Wio Terminal](../../../../../translated_images/hr/wio-light-sensor.b1f529f3c95f5165.webp)

## Programiranje svjetlosnog senzora

Sada možete programirati uređaj tako da upotrebljava ugrađeni svjetlosni senzor.

### Zadatak

Programirajte uređaj.

1. U VS Codeu otvorite projekt noćnog svjetla koji ste izradili u prethodnom dijelu zadatka

1. Dodajte sljedeći redak na dno `setup` funkcije:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Ovaj redak konfigurira pinove koji se upotrebljavaju za komunikaciju s hardverom senzora.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Izbrišite sadržaj funkcije `loop` .

1. Dodajte sljedeći kod u sada praznu `loop` funkciju.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Ovaj kod čita analognu vrijednost s `WIO_LIGHT` pina. Očitava vrijednost od 0 do 1.023 sa svjetlosnog senzora ugrađenog u uređaj. Ta se vrijednost zatim šalje na serijski priključak kako biste je mogli pročitati u Serijskom monitoru dok se ovaj kod izvršava. `Serial.print` zapisuje tekst bez novog retka na kraju, pa će svaki redak započeti s `Light value:` i završiti stvarnom vrijednošću svjetlosti.

1. Dodajte kratku odgodu od jedne sekunde (1.000 ms) na kraju `loop` jer nije potrebno neprekidno provjeravati razinu svjetlosti. Odgoda smanjuje potrošnju energije uređaja.

    ```cpp
    delay(1000);
    ```

1. Ponovno povežite uređaj Wio Terminal s računalom i prenesite novi kod kao i prije.

1. Povežite Serijski monitor. Vrijednosti svjetlosti prikazivat će se u terminalu. Prekrijte pa otkrijte svjetlosni senzor na stražnjoj strani uređaja Wio Terminal i vrijednosti će se mijenjati.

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

> 💁 Ovaj kod možete pronaći u mapi [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Uspješno ste dodali senzor u program noćnog svjetla!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->