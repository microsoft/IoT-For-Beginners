# Lisa andur – Wio Terminal

Selles õppetunni osas kasutad Wio Terminali valgusandurit.

## Riistvara

Selle õppetunni andur on **valgusandur** mis kasutab [fotodioodi](https://wikipedia.org/wiki/Photodiode) valguse elektrisignaaliks teisendamiseks. See on analoogandur, mis saadab täisarvuna väärtuse vahemikus 0 kuni 1023, mis näitab valguse suhtelist hulka ega vasta ühelegi standardsele mõõtühikule, näiteks [luksile](https://wikipedia.org/wiki/Lux).

Valgusandur on Wio Terminalisse sisse ehitatud ja seda on näha seadme tagaküljel oleva läbipaistva plastakna kaudu.

![Wio Terminali tagaküljel asuv valgusandur](../../../../../translated_images/et/wio-light-sensor.b1f529f3c95f5165.webp)

## Valgusanduri programmeerimine

Nüüd saab seadme programmeerida kasutama sisseehitatud valgusandurit.

### Ülesanne

Programmeerige seade.

1. Ava VS Code'is öövalgusti projekt, mille lõid selle ülesande eelmises osas

1. Lisa järgmine rida `setup` funktsiooni lõppu:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    See rida seadistab anduri riistvaraga suhtlemiseks kasutatavad viigud.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Kustuta funktsiooni sisu `loop` funktsioonist.

1. Lisa järgmine kood nüüd tühja `loop` funktsiooni.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    See kood loeb analoogväärtuse viigust `WIO_LIGHT` . Nii loetakse sisseehitatud valgusandurilt väärtus vahemikus 0–1023. Seejärel saadetakse väärtus jadaporti, et saaksid seda koodi käitamise ajal jadamonitoris vaadata. `Serial.print` kirjutab teksti ilma reavahetuseta lõpus, nii et iga rida algab märgiga `Light value:` ja lõpeb tegeliku valgusväärtusega.

1. Lisa ühe sekundi pikkune viivitus (1000 ms) funktsiooni lõppu `loop` , sest valgustaset pole vaja pidevalt kontrollida. Viivitus vähendab seadme energiatarbimist.

    ```cpp
    delay(1000);
    ```

1. Ühenda Wio Terminal uuesti arvutiga ja laadi uus kood üles nagu enne.

1. Ava jadamonitor. Valgusväärtused kuvatakse terminalis. Kata Wio Terminali tagaküljel olev valgusandur kinni ja eemalda kate – väärtused muutuvad.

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

> 💁 Selle koodi leiad kaustast [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Anduri lisamine öövalgusti programmi õnnestus!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->