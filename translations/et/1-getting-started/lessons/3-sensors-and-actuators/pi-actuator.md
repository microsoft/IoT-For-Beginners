# Öölambi ehitamine – Raspberry Pi

Selles õppetunni osas lisad Raspberry Pi-le LED-i ja kasutad seda öölambi valmistamiseks.

## Riistvara

Öölamp vajab nüüd täiturit.

Täitur on **LED**, ehk [valgusdiood](https://wikipedia.org/wiki/Light-emitting_diode) mis kiirgab valgust, kui seda läbib elektrivool. See on digitaalne täitur, millel on kaks olekut: sees ja väljas. Väärtuse 1 saatmisel lülitub LED sisse ja väärtuse 0 saatmisel välja. LED on väline Grove'i täitur ning see tuleb ühendada Raspberry Pi Grove Base hatiga.

Öölambi loogika pseudokoodina:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LED-i ühendamine

Grove'i LED on moodul, millel on valik LED-e, nii et saad valida sobiva värvi.

#### Ülesanne – LED-i ühendamine

Ühenda LED.

![Grove'i LED](../../../../../translated_images/et/grove-led.6c853be93f473cf2.webp)

1. Vali endale meelepärane LED ja pista selle jalad LED-mooduli kahte auku.

    LED-id on valgusdioodid ning dioodid on elektroonikakomponendid, mis juhivad voolu ainult ühes suunas. See tähendab, et LED tuleb ühendada õigetpidi, muidu see ei tööta.

    LED-i üks jalg on positiivne viik ja teine negatiivne viik. LED ei ole täiesti ümmargune ja selle üks külg on veidi lamedam. Lamedam külg tähistab negatiivset viiku. LED-i mooduliga ühendamisel veendu, et ümarama külje poolne viik oleks ühendatud pesasse, mis on märgitud **+** +

1. LED-moodulil on pöördnupp, millega saad heledust reguleerida. Keera see alustuseks lõpuni põhja, pöörates seda väikese ristpeakruvikeerajaga vastupäeva nii kaugele kui võimalik.

1. Ühenda Grove'i kaabli üks ots LED-mooduli pessa. Seda saab sisestada ainult ühtpidi.

1. Kui Raspberry Pi on välja lülitatud, ühenda Grove'i kaabli teine ots digitaalsesse pessa, mis on märgitud **D5** Pi külge kinnitatud Grove Base hatil. See pesa on vasakult teine ja asub GPIO-viikude kõrval olevas pesade reas.

![D5-pessa ühendatud Grove'i LED](../../../../../translated_images/et/pi-led.97f1d474981dc35d.webp)

## Öölambi programmeerimine

Nüüd saab öölambi programmeerida Grove'i valgusanduri ja Grove'i LED-i abil.

### Ülesanne – öölambi programmeerimine

Programmeerige öölamp.

1. Lülita Pi sisse ja oota, kuni see käivitub.

1. Ava VS Code'is eelmises ülesandeosas loodud öölambi projekt. Võid kasutada Pi peal töötavat VS Code'i või luua ühenduse Remote SSH laiendiga.

1. Lisa järgmine kood faili `app.py` vajaliku teegi importimiseks. Lisa see faili algusesse, teiste `import` ridade alla.

    ```python
    from grove.grove_led import GroveLed
    ```

    Lause `from grove.grove_led import GroveLed` impordib `GroveLed` Grove'i Pythoni teekidest. See teek sisaldab Grove'i LED-iga suhtlemiseks vajalikku koodi.

1. Lisa järgmine kood pärast `light_sensor` deklaratsiooni, et luua LED-i haldava klassi eksemplar:

    ```python
    led = GroveLed(5)
    ```

    Rida `led = GroveLed(5)` loob klassi eksemplari, mis ühendatakse viiguga `GroveLed` klassist viiguga **D5** – digitaalse Grove'i viiguga, millega LED on ühendatud.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Lisa kontroll `while` tsüklisse ja enne `time.sleep` et kontrollida valgustaset ning LED sisse või välja lülitada:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    See kood kontrollib `light` väärtust. Kui see on väiksem kui 300, kutsub see esile klassi `on` meetodi, mis saadab `GroveLed` klassi meetod saadab LED-ile digitaalse väärtuse 1 ja lülitab selle sisse. Kui valgustase on 300 või suurem, kutsub see esile `off` meetodi, mis saadab LED-ile digitaalse väärtuse 0 ja lülitab selle välja.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Käivita Python-rakendus VS Code'i terminalis järgmise käsuga:

    ```sh
    python3 app.py
    ```

    Valgustaseme väärtused kuvatakse konsoolis.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Kata valgusandur kinni ja võta kate ära. Pane tähele, et LED süttib, kui valgustase on 300 või väiksem, ning kustub, kui valgustase on suurem kui 300.

    > 💁 Kui LED ei sütti, veendu, et see on ühendatud õigetpidi ja pöördnupp on keeratud lõpuni sisse lülitatud asendisse.

![Pi-ga ühendatud LED lülitub valgustaseme muutudes sisse ja välja](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Selle koodi leiad kaustast [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Öölambi programm töötab!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->