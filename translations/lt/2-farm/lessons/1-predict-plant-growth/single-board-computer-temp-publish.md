# Temperatūros publikavimas – virtualioji IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje Raspberry Pi arba virtualiojo IoT įrenginio aptiktas temperatūros reikšmes publikuosite per MQTT, kad vėliau jas būtų galima naudoti GDD apskaičiuoti.

## Temperatūros publikavimas

Nuskaičius temperatūrą, ją galima publikuoti per MQTT tam tikram „serverio“ kodui, kuris nuskaitys reikšmes ir išsaugos jas, kad vėliau būtų galima apskaičiuoti GDD.

### Užduotis – publikuoti temperatūrą

Suprogramuokite įrenginį, kad jis publikuotų temperatūros duomenis.

1. Atidarykite `temperature-sensor` programos projektą, jei jis dar neatidarytas

1. Pakartokite 4-ojoje pamokoje atliktus veiksmus, kad prisijungtumėte prie MQTT ir siųstumėte telemetriją. Naudosite tą patį viešąjį Mosquitto tarpininką.

    Atlikite šiuos veiksmus:

    - Pridėkite MQTT pip paketą
    - Pridėkite kodą, skirtą prisijungti prie MQTT tarpininko
    - Pridėkite telemetrijos publikavimo kodą

    > ⚠️ Jei reikia, žr. [prisijungimo prie MQTT instrukcijas](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) ir [telemetrijos siuntimo instrukcijas](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) iš 4-osios pamokos.

1. Įsitikinkite, kad `client_name` atitinka šio projekto pavadinimą:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Telemetrijai siųskite ne šviesos reikšmę, o iš DHT jutiklio nuskaitytą temperatūros reikšmę JSON dokumento ypatybėje, vadinamoje `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Temperatūros reikšmės nereikia nuskaityti labai dažnai – per trumpą laiką ji beveik nepasikeis, todėl nustatykite `time.sleep` į 10 minučių:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` funkcija laiką priima sekundėmis, todėl, kad reikšmę būtų lengviau perskaityti, ji perduodama kaip skaičiavimo rezultatas. Minutėje yra 60 s, taigi 10 x (60 s minutėje) reiškia 10 minučių delsą.

1. Paleiskite kodą taip pat, kaip paleidote kodą ankstesnėje užduoties dalyje. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad veikia CounterFit programa ir kad drėgmės bei temperatūros jutikliai sukurti tinkamuose kontaktuose.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Šį kodą rasite aplanke [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) arba aplanke [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Sėkmingai publikavote temperatūrą kaip įrenginio telemetriją.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->