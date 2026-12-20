# Valdykite naktinę lemputę internetu – virtualioji IoT įranga ir Raspberry Pi

IoT įrenginį reikia užprogramuoti, kad jis galėtų bendrauti su *test.mosquitto.org* naudodamas MQTT telemetrijos reikšmėms su šviesos jutiklio rodmenimis siųsti ir komandoms LED valdyti gauti.

Šioje pamokos dalyje prijungsite savo Raspberry Pi arba virtualųjį IoT įrenginį prie MQTT tarpininko serverio.

## Įdiekite MQTT kliento paketą

Kad galėtumėte bendrauti su MQTT tarpininko serveriu, turite įdiegti MQTT bibliotekos pip paketą savo Raspberry Pi arba virtualiojoje aplinkoje, jei naudojate virtualųjį įrenginį.

### Užduotis

Įdiekite pip paketą

1. Atidarykite naktinės lemputės projektą programoje VS Code.

1. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad terminale veikia virtualioji aplinka. Jei naudojate Raspberry Pi, virtualiosios aplinkos nenaudosite.

1. Paleiskite šią komandą, kad įdiegtumėte MQTT pip paketą:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Užprogramuokite įrenginį

Įrenginys paruoštas programuoti.

### Užduotis

Parašykite įrenginio kodą.

1. Pridėkite šią importo eilutę failo `app.py` viršuje:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Biblioteka `paho.mqtt.client` leidžia jūsų programai bendrauti per MQTT.

1. Pridėkite šį kodą po šviesos jutiklio ir LED apibrėžčių:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Pakeiskite `<ID>` unikaliu ID, kuris bus naudojamas kaip šio įrenginio kliento vardas, o vėliau – temoms, kurias šis įrenginys skelbia ir kurių klausosi. Tarpininko serveris *test.mosquitto.org* yra viešas ir juo naudojasi daug žmonių, įskaitant kitus mokinius, atliekančius šią užduotį. Naudodami unikalų MQTT kliento vardą ir temų pavadinimus užtikrinsite, kad jūsų kodas nesikirstų su kitų naudotojų kodu. Šio ID taip pat prireiks vėliau atliekant šią užduotį, kai kursite serverio kodą.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Po šiuo nauju kodu pridėkite toliau pateiktą kodą, kad sukurtumėte MQTT kliento objektą ir prisijungtumėte prie MQTT tarpininko serverio:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Šis kodas sukuria kliento objektą naudodamas „Paho“ 2 versijos atgalinio iškvietimo API ir nustatant `client_id` jūsų unikalų kliento vardą. Jis prisijungia prie viešo MQTT tarpininko serverio ir paleidžia apdorojimo ciklą, kuris veikia foninėje gijoje ir klausosi pranešimų visomis prenumeruojamomis temomis. „Paho 2“ reikia Python 3.7 arba naujesnės versijos; naudokite šiuo metu palaikomą Python versiją.

1. Paleiskite kodą taip pat, kaip paleidote kodą ankstesnėje užduoties dalyje. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad veikia CounterFit programa ir šviesos jutiklis bei LED sukurti tinkamuose kontaktuose.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Šį kodą rasite aplanke [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) arba aplanke [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Sėkmingai prijungėte įrenginį prie MQTT tarpininko serverio.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->