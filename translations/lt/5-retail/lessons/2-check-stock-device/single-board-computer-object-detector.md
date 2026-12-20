# Iškvieskite objektų detektorių iš savo IoT įrenginio – virtualioji IoT aparatinė įranga ir Raspberry Pi

Paskelbus objektų detektorių, jį galima naudoti iš IoT įrenginio.

## Nukopijuokite vaizdų klasifikatoriaus projektą

Didžioji atsargų detektoriaus dalis yra tokia pati kaip vaizdų klasifikatoriaus, kurį sukūrėte ankstesnėje pamokoje.

### Užduotis – nukopijuokite vaizdų klasifikatoriaus projektą

1. Sukurkite aplanką, pavadintą `stock-counter` kompiuteryje, jei naudojate virtualų IoT įrenginį, arba Raspberry Pi. Jei naudojate virtualų IoT įrenginį, nepamirškite sukurti virtualiosios aplinkos.

1. Paruoškite kameros aparatinę įrangą.

    * Jei naudojate Raspberry Pi, turėsite prijungti PiCamera. Taip pat galite pritvirtinti kamerą vienoje vietoje, pavyzdžiui, pakabinti kabelį ant dėžės ar skardinės arba dvipuse juosta pritvirtinti kamerą prie dėžės.
    * Jei naudojate virtualų IoT įrenginį, turėsite įdiegti CounterFit ir CounterFit PyCamera suderinamumo modulį. Jei naudosite nejudančius vaizdus, užfiksuokite keletą vaizdų, kurių jūsų objektų detektorius dar nematė. Jei naudosite internetinę kamerą, įsitikinkite, kad ji nukreipta taip, jog matytų atsargas, kurias norite aptikti.

1. Atkartokite veiksmus iš [gamybos projekto 2 pamokos](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) norėdami užfiksuoti vaizdus iš kameros.

1. Atkartokite veiksmus iš [gamybos projekto 2 pamokos](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) norėdami iškviesti vaizdų klasifikatorių. Didžioji šio kodo dalis bus panaudota pakartotinai objektams aptikti.

## Pakeiskite klasifikatoriaus kodą į vaizdų detektoriaus kodą

Vaizdams klasifikuoti naudotas kodas labai panašus į objektams aptikti skirtą kodą. Pagrindinis skirtumas – Custom Vision SDK iškviečiamas metodas ir iškvietimo rezultatai.

### Užduotis – pakeiskite klasifikatoriaus kodą į vaizdų detektoriaus kodą

1. Ištrinkite tris kodo eilutes, kurios klasifikuoja vaizdą ir apdoroja prognozes:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Pašalinkite šias tris eilutes.

1. Pridėkite toliau pateiktą kodą, kad aptiktumėte vaizde esančius objektus:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Šis kodas iškviečia `detect_image` prognozuoklio metodą, kad paleistų objektų detektorių. Tada surenkamos visos prognozės, kurių tikimybė viršija slenkstinę reikšmę, ir jos išvedamos į konsolę.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Paleiskite šį kodą: jis užfiksuos vaizdą, nusiųs jį objektų detektoriui ir išves aptiktus objektus. Jei naudojate virtualų IoT įrenginį, įsitikinkite, kad CounterFit nustatytas tinkamas vaizdas arba pasirinkta jūsų internetinė kamera. Jei naudojate Raspberry Pi, nukreipkite kamerą į lentynoje esančius objektus.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Gali reikėti pakeisti `threshold` į jūsų vaizdams tinkamą reikšmę.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/lt/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Šį kodą rasite aplanke [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) arba [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Jūsų atsargų skaičiavimo programa sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->