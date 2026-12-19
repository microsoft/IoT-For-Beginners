# Relee juhtimine – virtuaalne asjade interneti riistvara

Selles õppetunni osas lisad oma virtuaalsele asjade interneti seadmele lisaks mulla niiskusandurile relee ja juhid seda mulla niiskustaseme põhjal.

## Virtuaalne riistvara

Virtuaalne asjade interneti seade kasutab simuleeritud Grove'i releed. Nii on laboritöö sama, mis Raspberry Pi ja füüsilise Grove'i relee kasutamisel.

Füüsilises asjade interneti seadmes oleks relee tavaliselt avatud (see tähendab, et väljundahel on avatud ehk ühendamata, kui releele signaali ei saadeta). Selline relee talub väljundahela pinget kuni 250 V ja voolutugevust kuni 10 A.

### Relee lisamine CounterFiti

Virtuaalse relee kasutamiseks tuleb see lisada CounterFiti rakendusse

#### Ülesanne

Lisa relee CounterFiti rakendusse.

1. Ava `soil-moisture-sensor` eelmise õppetunni projekt VS Code'is, kui see pole juba avatud. Lisad sellele projektile juurde.

1. Veendu, et CounterFiti veebirakendus töötab

1. Loo relee:

    1. Vali *Loo ajam* kastis *Ajamid* paanil rippmenüüst *Ajami tüüp* kast ja vali *Relee*.

    1. Määra *Viiguks* väärtus *5*

    1. Vali **Lisa** nupp, et luua viigule 5 relee

    ![Relee seaded](../../../../../translated_images/et/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Relee luuakse ja see ilmub ajamite loendisse.

    ![Loodud relee](../../../../../translated_images/et/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Relee programmeerimine

Mulla niiskusanduri rakenduse saab nüüd programmeerida kasutama virtuaalset releed.

### Ülesanne

Programmeerige virtuaalne seade.

1. Ava `soil-moisture-sensor` eelmise õppetunni projekt VS Code'is, kui see pole juba avatud. Lisad sellele projektile juurde.

1. Lisa järgmine kood `app.py` faili, olemasolevate importlausete alla:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    See lause impordib `GroveRelay` Grove'i Pythoni shim-teekidest, et suhelda virtuaalse Grove'i releega.

1. Lisa järgmine kood pärast `ADC` klassi deklaratsiooni, et luua `GroveRelay` eksemplar:

    ```python
    relay = GroveRelay(5)
    ```

    See loob relee, kasutades viiku **5**, viiku, millega relee ühendasid.

1. Relee töötamise kontrollimiseks lisa järgmine kood `while True:` tsüklisse:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kood lülitab relee sisse, ootab 0,5 sekundit ja seejärel lülitab relee välja.

1. Käivita Pythoni rakendus. Relee lülitub iga 10 sekundi järel sisse ja välja, nende vahele jääb poole sekundi pikkune viivitus. CounterFiti rakenduses näed, kuidas virtuaalne relee sulgub ja avaneb, kui see sisse ja välja lülitub.

    ![Virtuaalse relee sisse- ja väljalülitumine](../../../../../images/virtual-relay-turn-on-off.gif)

## Relee juhtimine mulla niiskuse põhjal

Nüüd, kui relee töötab, saab seda juhtida mulla niiskuse näitude põhjal.

### Ülesanne

Juhi releed.

1. Kustuta relee testimiseks lisatud kolm koodirida. Asenda need järgmise koodiga:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    See kood kontrollib mulla niiskusanduri näitu. Kui see on üle 450, lülitab kood relee sisse; kui näit langeb alla 450, lülitab see relee välja.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Käivita Pythoni rakendus. Näed, et relee lülitub sisse või välja mulla niiskustaseme järgi. Muuda *väärtuse* või *juhuslikkuse* seadeid, et näha mulla niiskusanduri näidu muutumist.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Selle koodi leiad kaustast [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Sinu programm, kus virtuaalne mulla niiskusandur juhib releed, töötab edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->