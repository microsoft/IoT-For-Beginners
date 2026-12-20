# Pag-uuri ng larawan - Virtual IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, ipapadala mo sa serbisyo ng Custom Vision ang larawang nakunan ng camera upang uriin ito.

## Magpadala ng mga larawan sa Custom Vision

May Python SDK ang serbisyo ng Custom Vision na magagamit mo sa pag-uuri ng mga larawan.

### Gawain - magpadala ng mga larawan sa Custom Vision

1. Buksan ang `fruit-quality-detector` folder sa VS Code. Kung gumagamit ka ng virtual IoT device, tiyaking tumatakbo ang virtual environment sa terminal.

1. Makukuha ang Python SDK para sa pagpapadala ng mga larawan sa Custom Vision bilang Pip package. I-install ito gamit ang sumusunod na command:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Idagdag ang sumusunod na mga pahayag ng import sa itaas ng `app.py` file:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Nag-i-import ito ng ilang module mula sa mga library ng Custom Vision: ang isa ay para magpatotoo gamit ang prediction key, at ang isa naman ay para magbigay ng klase ng prediction client na maaaring tumawag sa Custom Vision.

1. Idagdag ang sumusunod na code sa dulo ng file:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Palitan ang `<prediction_url>` ng URL na kinopya mo mula sa *dialog na* Palitan ang `<prediction key>` ng prediction key na kinopya mo mula sa parehong dialog.

1. Ang prediction URL na ibinigay ng *dialog na* ay idinisenyo para gamitin kapag direktang tumatawag sa REST endpoint. Gumagamit ang Python SDK ng mga bahagi ng URL sa iba't ibang lugar. Idagdag ang sumusunod na code upang hatiin ang URL sa mga bahaging kailangan:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Hinahati nito ang URL at kinukuha ang endpoint ng `https://<location>.api.cognitive.microsoft.com`, ang project ID, at ang pangalan ng nailathalang iteration.

1. Gumawa ng predictor object para magsagawa ng prediction gamit ang sumusunod na code:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Ang `prediction_credentials` ang bumabalot sa prediction key. Pagkatapos, ginagamit ang mga ito upang gumawa ng prediction client object na nakaturo sa endpoint.

1. Ipadala ang larawan sa Custom Vision gamit ang sumusunod na code:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Ibinabalik nito ang larawan sa simula, at pagkatapos ay ipinapadala ito sa prediction client.

1. Panghuli, ipakita ang mga resulta gamit ang sumusunod na code:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Uulitin nito ang proseso para sa lahat ng ibinalik na prediction at ipapakita ang mga ito sa terminal. Mga floating-point number mula 0–1 ang mga ibinalik na probabilidad: ang 0 ay nangangahulugang 0% ang posibilidad na tumugma sa tag, at ang 1 ay nangangahulugang 100% ang posibilidad.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Patakbuhin ang iyong code habang nakaturo ang camera sa ilang prutas, sa angkop na hanay ng mga larawan, o sa mga prutas na makikita sa webcam kung gumagamit ka ng virtual IoT hardware. Makikita mo ang output sa console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Makikita mo ang nakuhang larawan at ang mga halagang ito sa tab na **Mga Prediction** sa Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/tl/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Makikita mo ang code na ito sa folder na [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) o [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Tagumpay ang programa mo para sa pag-uuri ng kalidad ng prutas!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->