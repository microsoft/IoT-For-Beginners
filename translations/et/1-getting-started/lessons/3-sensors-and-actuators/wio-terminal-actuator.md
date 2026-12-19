# Öövalgusti ehitamine – Wio Terminal

Selles õppetunni osas lisad Wio Terminalile LED-i ja kasutad seda öövalgusti loomiseks.

## Riistvara

Öövalgusti vajab nüüd täiturit.

Täitur on **LED**, ehk [valgusdiood](https://wikipedia.org/wiki/Light-emitting_diode) , mis kiirgab valgust, kui sellest voolab läbi elektrivool. See on digitaalne täitur, millel on kaks olekut: sees ja väljas. Väärtuse 1 saatmine lülitab LED-i sisse ja 0 selle välja. See on väline Grove'i täitur, mis tuleb ühendada Wio Terminaliga.

Öövalgusti loogika pseudokoodina:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LED-i ühendamine

Grove'i LED on saadaval moodulina, millel on valik LED-e, nii et saad valida sobiva värvi.

#### Ülesanne – ühenda LED

Ühenda LED.

![Grove'i LED](../../../../../translated_images/et/grove-led.6c853be93f473cf2.webp)

1. Vali oma lemmik-LED ja pista selle jalad LED-mooduli kahte auku.

    LED-id on valgusdioodid ning dioodid on elektroonikaseadmed, millest saab vool läbi liikuda ainult ühes suunas. Seetõttu tuleb LED ühendada õigetpidi, vastasel juhul see ei tööta.

    Üks LED-i jalgadest on positiivne ja teine negatiivne. LED ei ole täiesti ümmargune ning on ühelt küljelt veidi lamedam. Lamedam külg on negatiivne. LED-i mooduliga ühendades veendu, et ümara külje poolne jalg ühendatakse pessa, millel on tähis **+** mooduli välisküljel, ja lamedam külg pessa, mis asub mooduli keskosale lähemal.

1. LED-moodulil on heleduse reguleerimise nupp. Alustuseks keera heledus maksimumini, pöörates nuppu väikese ristpeakruvikeerajaga vastupäeva nii kaugele kui võimalik.

1. Ühenda Grove'i kaabli üks ots LED-mooduli pessa. Seda saab sisestada ainult ühtpidi.

1. Kui Wio Terminal pole arvuti ega muu toiteallikaga ühendatud, ühenda Grove'i kaabli teine ots Wio Terminali parempoolsesse Grove'i pessa, vaadates ekraani. See on toitenupust kõige kaugemal asuv pesa.

    > 💁 Parempoolset Grove'i pesa saab kasutada analoog- või digitaalandurite ja -täituritega. Vasakpoolne pesa on mõeldud I<sup>2</sup>C ja ainult digitaalsete andurite ning täituritega kasutamiseks. I<sup>2</sup>C-d käsitletakse hilisemas õppetunnis.

![Parempoolsesse pessa ühendatud Grove'i LED](../../../../../translated_images/et/wio-led.265a1897e72d7f21.webp)

## Öövalgusti programmeerimine

Nüüd saab öövalgusti programmeerida, kasutades sisseehitatud valgusandurit ja Grove'i LED-i.

### Ülesanne – programmeeri öövalgusti

Programmeerige öövalgusti.

1. Ava VS Code'is öövalgusti projekt, mille lõid selle ülesande eelmises osas

1. Lisa järgmine rida allpool oleva `setup` funktsiooni lõppu:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    See rida seadistab viigu, mida kasutatakse LED-iga Grove'i pordi kaudu suhtlemiseks.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Lisa järgmine kood vahetult enne `delay` tsüklifunktsioonis:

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

    See kood kontrollib `light` väärtust. Kui see on väiksem kui 300, saadetakse `HIGH` väärtus viigule `D0` digitaalviik. See `HIGH` on väärtus 1, mis lülitab LED-i sisse. Kui valgustase on 300 või suurem, saadetakse `LOW` viigule väärtus 0, mis lülitab LED-i välja.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Ühenda Wio Terminal uuesti arvutiga ja laadi uus kood üles, nagu tegid varem.

1. Ühenda jadaühenduse monitor. Valgusväärtused kuvatakse terminalis.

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

1. Kata valgusandur kinni ja eemalda kate. Pane tähele, et LED süttib, kui valgustase on 300 või väiksem, ning kustub, kui valgustase on suurem kui 300.

![WIO-ga ühendatud LED lülitub valgustaseme muutudes sisse ja välja](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Selle koodi leiad kaustast [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Öövalgusti programm töötab!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->