# Ehita öölamp – virtuaalne IoT-riistvara

Selles õppetunni osas lisad oma virtuaalsele IoT-seadmele LED-i ja kasutad seda öölambi loomiseks.

## Virtuaalne riistvara

Öölamp vajab ühte täiturit, mis luuakse CounterFit rakenduses.

Täitur on **LED**. Füüsilises IoT-seadmes oleks see [valgusdiood](https://wikipedia.org/wiki/Light-emitting_diode) mis kiirgab valgust, kui seda läbib elektrivool. See on digitaalne täitur, millel on kaks olekut: sees ja väljas. Väärtuse 1 saatmine lülitab LED-i sisse ja väärtuse 0 saatmine välja.

Öölambi loogika pseudokoodis on järgmine:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Lisa täitur CounterFiti

Virtuaalse LED-i kasutamiseks tuleb see lisada CounterFit rakendusse

#### Ülesanne – lisa täitur CounterFiti

Lisa LED CounterFit rakendusse.

1. Veendu, et CounterFit veebirakendus, mida kasutasid ülesande eelmises osas, töötab. Kui see ei tööta, käivita see ja lisa valgusandur uuesti.

1. Loo LED:

    1. Väljal *Loo täitur* kastis *Täitur* paanil ava rippmenüü *Täituritüüp* kast ja vali *LED*.

    1. Määra *viiguks* väärtus *5*

    1. Vali **Lisa** nupp, et luua viigule 5 LED

    ![LED-i sätted](../../../../../translated_images/et/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED luuakse ja see ilmub täiturite loendisse.

    ![Loodud LED](../../../../../translated_images/et/counterfit-led.c0ab02de6d256ad8.webp)

    Pärast LED-i loomist saad selle värvi muuta, kasutades *värvivalijat* . Vali **Määra** nupp, et muuta värvi pärast selle valimist.

### Programmi öölamp

Nüüd saab öölambi programmeerida CounterFiti valgusanduri ja LED-i abil.

#### Ülesanne – programmeeri öölamp

Programmi öölamp.

1. Ava VS Code'is öölambi projekt, mille lõid ülesande eelmises osas. Vajaduse korral sulge ja loo terminal uuesti, et see töötaks virtuaalkeskkonnas.

1. Ava `app.py` fail

1. Lisa järgmine kood `app.py` faili, et importida vajalik teek. See tuleks lisada algusesse, teiste `import` ridade alla.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Lause `from counterfit_shims_grove.grove_led import GroveLed` impordib teegi `GroveLed` CounterFit Grove shim'i Pythoni teekidest. See teek sisaldab koodi CounterFit rakenduses loodud LED-iga suhtlemiseks.

1. Lisa järgmine kood pärast `light_sensor` deklaratsiooni, et luua LED-i haldava klassi eksemplar:

    ```python
    led = GroveLed(5)
    ```

    Rida `led = GroveLed(5)` loob klassi `GroveLed` eksemplari, mis ühendub viiguga **5** – CounterFit Grove'i viiguga, millega LED on ühendatud.

1. Lisa kontroll `while` tsüklisse enne `time.sleep` et kontrollida valgustaset ning lülitada LED sisse või välja:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    See kood kontrollib `light` väärtust. Kui see on väiksem kui 300, kutsub see välja klassi `on` meetodi `GroveLed` , mis saadab LED-ile digitaalse väärtuse 1 ja lülitab selle sisse. Kui valgustase on 300 või suurem, kutsub see välja `off` meetodi, mis saadab LED-ile digitaalse väärtuse 0 ja lülitab selle välja.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Käivita Pythoni rakendus VS Code'i terminalist järgmise käsuga:

    ```sh
    python3 app.py
    ```

    Valgustaseme väärtused kuvatakse konsoolis.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Muuda *väärtust* või *juhuslikkuse* sätteid, et muuta valgustaset nii, et see oleks vaheldumisi väiksem ja suurem kui 300. LED lülitub sisse ja välja.

![LED lülitub CounterFit rakenduses sisse ja välja, kui valgustase muutub](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Selle koodi leiad kaustast [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) kaustast.

😀 Sinu öölambi programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->