# Ainisha picha kwa kutumia kiainishaji cha picha kinachotegemea IoT Edge - Vifaa pepe vya IoT na Raspberry Pi

Katika sehemu hii ya somo, utatumia Kiainishaji cha Picha kinachoendeshwa kwenye kifaa cha IoT Edge.

## Tumia kiainishaji cha IoT Edge

Kifaa cha IoT kinaweza kuelekezwa upya ili kitumie kiainishaji cha picha cha IoT Edge. URL ya Kiainishaji cha Picha ni `http://<IP address or name>/image`, ukibadilisha `<IP address or name>` kwa anwani ya IP au jina la mpangishi la kompyuta inayoendesha IoT Edge.

Maktaba ya Python ya Custom Vision hufanya kazi tu na miundo inayopangishwa kwenye wingu, si miundo inayopangishwa kwenye IoT Edge. Hii inamaanisha utahitaji kutumia REST API ili kuita kiainishaji.

### Kazi - tumia kiainishaji cha IoT Edge

1. Fungua `fruit-quality-detector` mradi katika VS Code ikiwa bado haujaufungua. Ikiwa unatumia kifaa pepe cha IoT, hakikisha mazingira pepe yamewashwa.

1. Fungua `app.py` faili, na uondoe kauli za uingizaji kutoka `azure.cognitiveservices.vision.customvision.prediction` na `msrest.authentication`.

1. Ongeza uingizaji ufuatao juu ya faili:

    ```python
    import requests
    ```

1. Futa msimbo wote baada ya picha kuhifadhiwa kwenye faili, kuanzia `image_file.write(image.read())` hadi mwisho wa faili.

1. Ongeza msimbo ufuatao mwisho wa faili:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Badilisha `<URL>` na URL ya kiainishaji chako.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Endesha msimbo wako huku kamera yako ikielekezwa kwenye matunda, seti inayofaa ya picha, au matunda yanayoonekana kwenye kamera yako ya wavuti ikiwa unatumia maunzi pepe ya IoT. Utaona matokeo kwenye koni:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) au [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) folda.

😀 Programu yako ya kiainishaji cha ubora wa matunda imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->