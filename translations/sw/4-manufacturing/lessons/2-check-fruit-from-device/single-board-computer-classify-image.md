# Kuainisha picha - Vifaa pepe vya IoT na Raspberry Pi

Katika sehemu hii ya somo, utatuma picha iliyopigwa na kamera kwenye huduma ya Custom Vision ili kuiainisha.

## Kutuma picha kwa Custom Vision

Huduma ya Custom Vision ina SDK ya Python unayoweza kutumia kuainisha picha.

### Kazi - kutuma picha kwa Custom Vision

1. Fungua `fruit-quality-detector` folda katika VS Code. Ikiwa unatumia kifaa pepe cha IoT, hakikisha mazingira pepe yanaendeshwa kwenye terminal.

1. SDK ya Python ya kutuma picha kwa Custom Vision inapatikana kama kifurushi cha Pip. Kisakinishe kwa amri ifuatayo:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Ongeza maagizo yafuatayo ya import juu ya `app.py` faili:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Hii huleta baadhi ya moduli kutoka kwenye maktaba za Custom Vision: moja ya kuthibitisha kwa kutumia ufunguo wa utabiri, na nyingine ya kutoa darasa la mteja wa utabiri linaloweza kupiga simu kwa Custom Vision.

1. Ongeza msimbo ufuatao mwishoni mwa faili:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Badilisha `<prediction_url>` kwa URL uliyonakili kutoka kwenye kisanduku cha mazungumzo cha *URL ya Utabiri* mapema katika somo hili. Badilisha `<prediction key>` kwa ufunguo wa utabiri ulioukopi kutoka kwenye kisanduku hicho hicho cha mazungumzo.

1. URL ya utabiri iliyotolewa na kisanduku cha mazungumzo cha *URL ya Utabiri* imekusudiwa kutumiwa wakati wa kupiga simu moja kwa moja kwenye sehemu ya mwisho ya REST. SDK ya Python hutumia sehemu za URL katika sehemu tofauti. Ongeza msimbo ufuatao ili kuigawanya URL hii katika sehemu zinazohitajika:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Hii hugawanya URL na kutoa endpoint ya `https://<location>.api.cognitive.microsoft.com`, kitambulisho cha mradi, na jina la marudio yaliyochapishwa.

1. Unda kifaa cha kutabiri ili kufanya utabiri kwa kutumia msimbo ufuatao:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Vifungashio vya `prediction_credentials` hufunika ufunguo wa utabiri. Kisha hutumika kuunda kifaa cha mteja wa utabiri kinachoelekezwa kwenye endpoint.

1. Tuma picha kwa Custom Vision kwa kutumia msimbo ufuatao:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Hii hurudisha picha hadi mwanzo, kisha huituma kwa mteja wa utabiri.

1. Hatimaye, onyesha matokeo kwa kutumia msimbo ufuatao:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Hii itapitia utabiri wote uliorejeshwa na kuuonyesha kwenye terminal. Uwezekano unaorejeshwa ni nambari za desimali kati ya 0 na 1: 0 humaanisha uwezekano wa 0% wa kulingana na lebo, na 1 humaanisha uwezekano wa 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Endesha msimbo wako huku kamera ikielekezwa kwenye matunda, picha inayofaa, au matunda yanayoonekana kwenye kamera yako ya wavuti ikiwa unatumia vifaa pepe vya IoT. Utaona matokeo kwenye dashibodi:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Utaweza kuona picha iliyopigwa na thamani hizi kwenye kichupo cha **Utabiri** katika Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/sw/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) au [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Programu yako ya kuainisha ubora wa matunda imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->