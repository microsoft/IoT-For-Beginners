# Relee juhtimine – Raspberry Pi

Selles õppetunni osas lisad Raspberry Pi külge mullaniiskuse andurile lisaks relee ja juhid seda mullaniiskuse taseme põhjal.

## Riistvara

Raspberry Pi vajab releed.

Kasutatav relee on [Grove'i relee](https://www.seeedstudio.com/Grove-Relay.html), tavaliselt avatud relee (ehk väljundahel on avatud või ühendamata, kui releele signaali ei saadeta) ning see talub väljundahelaid pingega kuni 250 V ja vooluga kuni 10 A.

See on digitaalne täitur, seega ühendatakse see Grove Base Hati digitaalse viiguga.

### Relee ühendamine

Grove'i relee saab Raspberry Pi külge ühendada.

#### Ülesanne

Ühenda relee.

![Grove'i relee](../../../../../translated_images/et/grove-relay.d426958ca210fbd0.webp)

1. Sisesta Grove'i kaabli üks ots relee pesasse. Kaabel sobib sinna ainult ühtpidi.

1. Lülita Raspberry Pi välja ja ühenda Grove'i kaabli teine ots digitaalsesse pessa, mille tähis on **D5** Pi külge ühendatud Grove Base Hatil. See pesa on GPIO-viikude kõrval olevas pesade reas vasakult teine. Jäta mullaniiskuse andur ühendatuks pessa **A0** .

![Grove'i relee on ühendatud D5-pessa ja mullaniiskuse andur A0-pessa](../../../../../translated_images/et/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Torka mullaniiskuse andur mulda, kui see pole juba eelmises õppetunnis tehtud.

## Relee programmeerimine

Nüüd saab Raspberry Pi programmeerida ühendatud releed kasutama.

### Ülesanne

Programmeerige seade.

1. Lülita Pi sisse ja oota, kuni see käivitub

1. Ava `soil-moisture-sensor` eelmise õppetunni projekt VS Code'is, kui see pole juba avatud. Lisad sellele projektile koodi.

1. Lisa järgmine kood faili `app.py` olemasolevate importlausete alla:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    See lause impordib `GroveRelay` Grove'i Pythoni teekidest, et kasutada Grove'i releed.

1. Lisa järgmine kood klassi `ADC` deklaratsiooni alla, et luua `GroveRelay` eksemplar:

    ```python
    relay = GroveRelay(5)
    ```

    See loob relee, kasutades viiku **D5**, , digitaalviiku, millega relee ühendasid.

1. Relee töötamise kontrollimiseks lisa järgmine kood `while True:` tsüklisse:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kood lülitab relee sisse, ootab 0,5 sekundit ja lülitab seejärel relee välja.

1. Käivita Pythoni rakendus. Relee lülitub sisse ja välja iga 10 sekundi järel ning sisse- ja väljalülitumise vahele jääb pool sekundit. Kuulete, kuidas relee klõpsatusega sisse ja seejärel välja lülitub. Grove'i plaadil süttib relee sisselülitamisel LED-tuli ja kustub, kui relee välja lülitub.

    ![Relee lülitub sisse ja välja](../../../../../images/relay-turn-on-off.gif)

## Relee juhtimine mullaniiskuse põhjal

Nüüd, kui relee töötab, saab seda juhtida mullaniiskuse näitude põhjal.

### Ülesanne

Juhi releed.

1. Kustuta 3 koodirida, mille lisasid relee testimiseks. Asenda need järgmise koodiga:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    See kood kontrollib mullaniiskuse anduri näitu. Kui näit on üle 450, lülitab see relee sisse; kui näit langeb alla 450, lülitab see relee välja.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Käivita Pythoni rakendus. Relee lülitub sisse või välja sõltuvalt mullaniiskuse tasemest. Katseta kuivas mullas ja lisa seejärel vett.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Selle koodi leiad kaustast [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) kaustast.

😀 Mullaniiskuse anduriga relee juhtimise programm töötab edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->