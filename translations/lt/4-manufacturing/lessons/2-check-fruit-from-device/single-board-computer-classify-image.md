# Vaizdo klasifikavimas – virtualioji IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje nusiųsite fotoaparatu užfiksuotą vaizdą į Custom Vision tarnybą, kad jį suklasifikuotumėte.

## Vaizdų siuntimas į Custom Vision

Custom Vision tarnyba turi Python SDK, kurį galite naudoti vaizdams klasifikuoti.

### Užduotis – siųsti vaizdus į Custom Vision

1. Atidarykite `fruit-quality-detector` aplanką programoje VS Code. Jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad terminale veikia virtualioji aplinka.

1. Python SDK, skirtą vaizdams siųsti į Custom Vision, galima įdiegti kaip Pip paketą. Įdiekite jį šia komanda:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Pridėkite šias importavimo instrukcijas šio `app.py` failo viršuje:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Taip įtraukiami keli Custom Vision bibliotekų moduliai: vienas skirtas autentifikuotis naudojant prognozavimo raktą, o kitas – pateikti prognozavimo kliento klasę, galinčią iškviesti Custom Vision.

1. Failo pabaigoje pridėkite šį kodą:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Pakeiskite `<prediction_url>` URL, kurį nukopijavote iš *dialogo lango „Prediction URL“* anksčiau šioje pamokoje. Pakeiskite `<prediction key>` prognozavimo raktu, kurį nukopijavote iš to paties dialogo lango.

1. Prognozavimo URL, kurį pateikė *Prediction URL* dialogo langas, skirtas naudoti tiesiogiai iškviečiant REST galinį tašką. Python SDK skirtingose vietose naudoja URL dalis. Pridėkite šį kodą, kad išskaidytumėte URL į reikiamas dalis:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Taip URL suskaidomas ir išgaunamas galinis taškas `https://<location>.api.cognitive.microsoft.com`, projekto ID ir paskelbtos iteracijos pavadinimas.

1. Sukurkite prognozavimo objektą prognozei atlikti naudodami šį kodą:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Objektas `prediction_credentials` apgaubia prognozavimo raktą. Tada jie naudojami prognozavimo kliento objektui, nukreiptam į galinį tašką, sukurti.

1. Nusiųskite vaizdą į Custom Vision naudodami šį kodą:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Taip vaizdas grąžinamas į pradžią, o tada nusiunčiamas prognozavimo klientui.

1. Galiausiai parodykite rezultatus naudodami šį kodą:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Taip bus pereita per visas gautas prognozes ir jos bus parodytos terminale. Grąžinamos tikimybės yra slankiojo kablelio skaičiai nuo 0 iki 1: 0 reiškia 0 % tikimybę, kad žyma tinka, o 1 – 100 % tikimybę.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Paleiskite kodą, nukreipę fotoaparatą į vaisių arba tinkamą vaizdų rinkinį. Jei naudojate virtualiąją IoT aparatinę įrangą, vaisius turi būti matomas internetinės kameros vaizde. Rezultatus matysite konsolėje:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Matysite užfiksuotą vaizdą ir šias reikšmes **Prognozės** Custom Vision skirtuke.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/lt/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Šį kodą rasite aplanke [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) arba [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) aplanke.

😀 Vaisių kokybės klasifikavimo programa sėkmingai veikė!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->