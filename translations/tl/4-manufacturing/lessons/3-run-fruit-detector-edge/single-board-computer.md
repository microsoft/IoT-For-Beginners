# Mag-classify ng larawan gamit ang image classifier na nakabatay sa IoT Edge - Virtual na IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, gagamitin mo ang Image Classifier na tumatakbo sa IoT Edge device.

## Gamitin ang IoT Edge classifier

Maaaring i-redirect ang IoT device para gamitin ang IoT Edge image classifier. Ang URL para sa Image Classifier ay `http://<IP address or name>/image`, palitan ang `<IP address or name>` ng IP address o hostname ng computer na nagpapatakbo ng IoT Edge.

Gumagana lang ang Python library para sa Custom Vision sa mga modelong naka-host sa cloud, hindi sa mga modelong naka-host sa IoT Edge. Nangangahulugan ito na kakailanganin mong gamitin ang REST API para tawagin ang classifier.

### Gawain - gamitin ang IoT Edge classifier

1. Buksan ang `fruit-quality-detector` project sa VS Code kung hindi pa ito nakabukas. Kung gumagamit ka ng virtual IoT device, tiyaking naka-activate ang virtual environment.

1. Buksan ang `app.py` file, at alisin ang mga import statement mula sa `azure.cognitiveservices.vision.customvision.prediction` at `msrest.authentication`.

1. Idagdag ang sumusunod na import sa itaas ng file:

    ```python
    import requests
    ```

1. Tanggalin ang lahat ng code pagkatapos ma-save ang larawan sa isang file, mula sa `image_file.write(image.read())` hanggang sa dulo ng file.

1. Idagdag ang sumusunod na code sa dulo ng file:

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

    Palitan ang `<URL>` ng URL para sa iyong classifier.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Patakbuhin ang iyong code habang nakaturo ang camera mo sa ilang prutas, sa angkop na hanay ng mga larawan, o sa prutas na nakikita sa webcam mo kung gumagamit ka ng virtual na IoT hardware. Makikita mo ang output sa console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Mahahanap mo ang code na ito sa [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) o [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) na folder.

😀 Matagumpay ang programa mo para sa pag-classify ng kalidad ng prutas!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->