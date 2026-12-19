# Temperatuuri mõõtmine – Raspberry Pi

Selles õppetunni osas lisate Raspberry Pi-le temperatuurianduri.

## Riistvara

Kasutatav andur on [DHT11 niiskus- ja temperatuuriandur](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), milles on ühendatud kaks andurit. See on üsna levinud andur ning müügil on palju andureid, mis mõõdavad temperatuuri, niiskust ja mõnikord ka õhurõhku. Temperatuurianduri osa on negatiivse temperatuuriteguriga (NTC) termistor ehk termistor, mille takistus temperatuuri tõustes väheneb.

See on digitaalne andur, millel on temperatuuri- ja niiskusandmeid sisaldava digitaalsignaali loomiseks sisseehitatud ADC, mida mikrokontroller saab lugeda.

### Temperatuurianduri ühendamine

Grove'i temperatuurianduri saab ühendada Raspberry Pi-ga.

#### Ülesanne

Ühendage temperatuuriandur

![Grove'i temperatuuriandur](../../../../../translated_images/et/grove-dht11.07f8eafceee17004.webp)

1. Ühendage Grove'i kaabli üks ots niiskus- ja temperatuurianduri pesaga. Kaabli saab ühendada ainult ühtepidi.

1. Kui Raspberry Pi on välja lülitatud, ühendage Grove'i kaabli teine ots digitaalsesse pessa tähisega **D5** Pi külge ühendatud Grove Base HAT-il. See pesa on GPIO-viikude kõrval olevas pesareas vasakult teine.

![Grove'i temperatuuriandur, mis on ühendatud pesaga A0](../../../../../translated_images/et/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Temperatuurianduri programmeerimine

Nüüd saab seadme programmeerida ühendatud temperatuuriandurit kasutama.

### Ülesanne

Programmeerige seade.

1. Lülitage Pi sisse ja oodake, kuni see käivitub

1. Käivitage VS Code otse Pi-s või looge ühendus laienduse Remote SSH kaudu.

    > ⚠️ Vajaduse korral vaadake [1. õppetunni juhiseid VS Code'i seadistamise ja käivitamise kohta](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Looge terminalis uus kaust kataloogis `pi` kasutaja kodukataloog nimega `temperature-sensor`. Looge sellesse kausta fail nimega `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Avage see kaust VS Code'is

1. Temperatuuri- ja niiskusanduri kasutamiseks tuleb installida täiendav Pipi pakett. Käivitage VS Code'i terminalis järgmine käsk, et installida see Pipi pakett Pi-sse:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Lisage järgmine kood faili `app.py` vajalike teekide importimiseks:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Lause `from seeed_dht import DHT` impordib `DHT` anduriklassi Grove'i temperatuurianduriga suhtlemiseks moodulist `seeed_dht` .

1. Lisage ülaltoodud koodi järele järgmine kood, et luua temperatuuriandurit haldava klassi eksemplar:

    ```python
    sensor = DHT("11", 5)
    ```

    See deklareerib klassi `DHT` eksemplari, mis haldab **D**igital **H**umidity and **T**emperature sensor. Esimene parameeter annab koodile teada, et kasutatav andur on *DHT11* andur – kasutatav teek toetab ka selle anduri teisi variante. Teine parameeter annab koodile teada, et andur on ühendatud digitaalsesse porti `D5` Grove'i alusplaadil.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Lisage ülaltoodud koodi järele lõputu tsükkel, mis loeb temperatuurianduri väärtust ja väljastab selle konsooli:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Väljakutse `sensor.read()` tagastab niiskuse ja temperatuuri tupli. Teil on vaja ainult temperatuuri väärtust, seega niiskuse väärtust eiratakse. Seejärel väljastatakse temperatuuri väärtus konsooli.

1. Lisage käsu `loop` lõppu lühike kümnesekundiline ooteaeg, sest temperatuuri pole vaja pidevalt kontrollida. Ootamine vähendab seadme energiatarvet.

    ```python
    time.sleep(10)
    ```

1. Käivitage Pythoni rakendus VS Code'i terminalis järgmise käsuga:

    ```sh
    python3 app.py
    ```

    Konsoolis peaksid ilmuma temperatuuriväärtused. Soojendage andurit millegagi, näiteks vajutage sellele pöidlaga või kasutage ventilaatorit, et näha väärtuste muutumist:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Selle koodi leiate kaustast [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Temperatuurianduri programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->