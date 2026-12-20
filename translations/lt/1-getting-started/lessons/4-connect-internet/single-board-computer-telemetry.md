# Valdykite savo naktinę lemputę internetu – virtualioji IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje siųsite telemetriją su apšvietimo lygio duomenimis iš Raspberry Pi arba virtualiojo IoT įrenginio į MQTT tarpininką.

## Publikuokite telemetriją

Kitas žingsnis – sukurti JSON dokumentą su telemetrijos duomenimis ir nusiųsti jį į MQTT tarpininką.

### Užduotis

Publikuokite telemetriją MQTT tarpininkui.

1. Atidarykite naktinės lemputės projektą VS Code.

1. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad terminale veikia virtualioji aplinka. Jei naudojate Raspberry Pi, virtualiosios aplinkos nenaudosite.

1. Pridėkite šią importo eilutę failo `app.py` viršuje:

    ```python
    import json
    ```

    Biblioteka `json` naudojama telemetrijai koduoti JSON dokumento formatu.

1. Pridėkite toliau pateiktą kodą po `client_name` deklaracijos:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Ši `client_telemetry_topic` yra MQTT tema, į kurią įrenginys skelbs apšvietimo lygio reikšmes.

1. Pakeiskite `while True:` ciklo, esančio failo pabaigoje, turinį šiuo kodu:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Šis kodas supakuoja apšvietimo lygį į JSON dokumentą ir publikuoja jį MQTT tarpininkui. Tada jis pristabdo vykdymą, kad sumažintų pranešimų siuntimo dažnį.

1. Paleiskite kodą taip pat, kaip paleidote kodą iš ankstesnės užduoties dalies. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad veikia CounterFit programa, o šviesos jutiklis ir šviesos diodas sukurti tinkamuose kontaktuose.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Šį kodą galite rasti aplanke [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) arba aplanke [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Sėkmingai išsiuntėte telemetriją iš savo įrenginio.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->