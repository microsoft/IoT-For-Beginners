# Valdykite naktinę lemputę internetu – virtualioji daiktų interneto aparatinė įranga ir Raspberry Pi

Daiktų interneto įrenginį reikia užprogramuoti taip, kad jis galėtų bendrauti su *test.mosquitto.org* naudodamas MQTT telemetrijos reikšmėms su šviesos jutiklio rodmenimis siųsti ir komandoms LED valdyti gauti.

Šioje pamokos dalyje prijungsite Raspberry Pi arba virtualųjį daiktų interneto įrenginį prie MQTT brokerio.

## Įdiekite MQTT kliento paketą

Kad galėtumėte bendrauti su MQTT brokeriu, turite įdiegti MQTT bibliotekos pip paketą savo Pi arba virtualiojoje aplinkoje, jei naudojate virtualųjį įrenginį.

### Užduotis

Įdiekite pip paketą

1. Atidarykite naktinės lemputės projektą VS Code.

1. Jei naudojate virtualųjį daiktų interneto įrenginį, įsitikinkite, kad terminale veikia virtualioji aplinka. Jei naudojate Raspberry Pi, virtualiosios aplinkos nenaudosite.

1. Vykdykite šią komandą, kad įdiegtumėte MQTT pip paketą:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Užprogramuokite įrenginį

Įrenginys paruoštas programuoti.

### Užduotis

Parašykite įrenginio kodą.

1. Failo pradžioje pridėkite šią importavimo eilutę `app.py` faile:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Ši `paho.mqtt.client` biblioteka leidžia jūsų programai bendrauti per MQTT.

1. Po šviesos jutiklio ir LED aprašų pridėkite šį kodą:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Pakeiskite `<ID>` unikaliu ID, kuris bus naudojamas kaip šio įrenginio kliento pavadinimas, o vėliau – temoms, kurias šis įrenginys skelbia ir kurių prenumeruoja. Brokeris *test.mosquitto.org* yra viešas ir juo naudojasi daug žmonių, įskaitant kitus mokinius, atliekančius šią užduotį. Unikalus MQTT kliento pavadinimas ir temų pavadinimai užtikrina, kad jūsų kodas nesikirs su kitų naudotojų kodu. Šio ID taip pat reikės vėliau, kuriant serverio kodą šioje užduotyje.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Po šiuo nauju kodu pridėkite šį kodą, kad sukurtumėte MQTT kliento objektą ir prisijungtumėte prie MQTT brokerio:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Šis kodas sukuria kliento objektą, naudodamas „Paho“ 2 versijos atgalinio iškvietimo API, o `client_id` nustatytas kaip jūsų unikalus kliento pavadinimas. Kodas prisijungia prie viešo MQTT brokerio ir paleidžia apdorojimo ciklą, kuris fone veikiančioje gijoje klausosi pranešimų bet kuriomis prenumeruojamomis temomis. „Paho 2“ reikia „Python 3.7“ arba naujesnės versijos; naudokite šiuo metu palaikomą „Python“ versiją.

1. Vykdykite kodą taip pat, kaip vykdėte kodą ankstesnėje užduoties dalyje. Jei naudojate virtualųjį daiktų interneto įrenginį, įsitikinkite, kad veikia „CounterFit“ programa ir šviesos jutiklis bei LED sukurti prie tinkamų kontaktų.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Šį kodą rasite aplanke [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) arba aplanke [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Sėkmingai prijungėte įrenginį prie MQTT brokerio.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->