# Mulla niiskuse mõõtmine – Raspberry Pi

Selles õppetunni osas lisad Raspberry Pi-le mahtuvusliku mulla niiskuse anduri ja loed sellelt väärtusi.

## Riistvara

Raspberry Pi vajab mahtuvuslikku mulla niiskuse andurit.

Kasutatav andur on [Mahtuvuslik mulla niiskuse andur](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), mis mõõdab mulla niiskust, tuvastades mulla mahtuvuse – omaduse, mis muutub koos mulla niiskusega. Mulla niiskuse suurenedes pinge väheneb.

See on analoogandur, seega kasutab see analoogviiku ning Pi Grove Base Hati 10-bitist ADC-d, et teisendada pinge digitaalseks signaaliks vahemikus 1–1023. Seejärel saadetakse see I<sup>2</sup>C kaudu Pi GPIO-viikude kaudu.

### Ühenda mulla niiskuse andur

Grove'i mulla niiskuse anduri saab Raspberry Pi-ga ühendada.

#### Ülesanne – ühenda mulla niiskuse andur

Ühenda mulla niiskuse andur.

![Grove'i mulla niiskuse andur](../../../../../translated_images/et/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Sisesta Grove'i kaabli üks ots mulla niiskuse anduri pessa. Seda saab sisestada ainult ühtpidi.

1. Kui Raspberry Pi on välja lülitatud, ühenda Grove'i kaabli teine ots Pi külge kinnitatud Grove Base Hati analoogpessa tähisega **A0** Grove Base Hati külge, mis on Pi külge kinnitatud. See pesa on paremalt teine, GPIO-viikude kõrval olevas pesade reas.

![Grove'i mulla niiskuse andur ühendatuna A0-pessa](../../../../../translated_images/et/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Torka mulla niiskuse andur mulda. Sellel on „maksimaalse sisestussügavuse joon” – valge joon üle anduri. Torka andur mulda kuni selle jooneni, kuid mitte sellest kaugemale.

![Grove'i mulla niiskuse andur mullas](../../../../../translated_images/et/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programmeeri mulla niiskuse andur

Nüüd saab Raspberry Pi programmeerida ühendatud mulla niiskuse andurit kasutama.

### Ülesanne – programmeeri mulla niiskuse andur

Programmeeri seade.

1. Lülita Pi sisse ja oota, kuni see käivitub

1. Käivita VS Code otse Pi-s või loo ühendus Remote SSH laienduse kaudu.

    > ⚠️ Vajaduse korral vaata [nightlighti 1. õppetunni juhiseid VS Code'i seadistamiseks ja käivitamiseks](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Loo terminalis uus kaust kasutaja `pi` kodukataloogi nimega `soil-moisture-sensor`. Loo sellesse kausta fail nimega `app.py`.

1. Ava see kaust VS Code'is

1. Lisa järgmine kood faili `app.py` faili, et importida vajalikud teegid:

    ```python
    import time
    from grove.adc import ADC
    ```

    Lause `import time` impordib `time` mooduli, mida kasutatakse hiljem selles ülesandes.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Lisa selle alla järgmine kood, et luua `ADC` klassi eksemplar:

    ```python
    adc = ADC()
    ```

1. Lisa lõputu tsükkel, mis loeb selle ADC väärtuse A0-viigult ja väljastab tulemuse konsooli. Seejärel saab tsükkel enne järgmist lugemist 10 sekundit oodata.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Käivita Pythoni rakendus. Mulla niiskuse mõõtmistulemused kuvatakse konsoolis. Lisa mulda vett või eemalda andur mullast ja jälgi, kuidas väärtus muutub.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Ülaltoodud väljundnäites näed, kuidas pinge vee lisamisel langeb.

> 💁 Selle koodi leiad kaustast [kood/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Mulla niiskuse anduri programm töötab!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->