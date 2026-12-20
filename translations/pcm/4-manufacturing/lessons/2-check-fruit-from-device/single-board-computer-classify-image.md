# Klassifai wan image - Virtual IoT Hardware and Raspberry Pi

For dis part of di lesson, you go send di image wey di camera capture go di Custom Vision service make e klassifai am.

## Send images go Custom Vision

Custom Vision service get Python SDK wey you fit use klassifai images.

### Task - send images go Custom Vision

1. Open di `fruit-quality-detector` folder for VS Code. If you dey use virtual IoT device, make sure say di virtual environment dey run for terminal.

1. Python SDK wey you go use send images go Custom Vision dey available as Pip package. Install am wit dis command:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Add dis import statements for di top of di `app.py` file:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Dis one bring some modules from Custom Vision libraries come inside: one go authenticate wit di prediction key, and one go provide prediction client class wey fit call Custom Vision.

1. Add dis code for di end of di file:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Replace `<prediction_url>` wit di URL wey you copy from di *Prediction URL* dialog earlier for dis lesson. Replace `<prediction key>` wit di prediction key wey you copy from di same dialog.

1. Di prediction URL wey di *Prediction URL* dialog provide na for when you dey call di REST endpoint directly. Python SDK dey use different parts of di URL for different places. Add dis code make you split dis URL into di parts wey you need:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Dis one split di URL, e extract di endpoint of `https://<location>.api.cognitive.microsoft.com`, di project ID, and di name of di published iteration.

1. Create predictor object wey go do di prediction wit dis code:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Di `prediction_credentials` dey wrap di prediction key. Dem go use am create prediction client object wey point to di endpoint.

1. Use dis code send di image go custom vision:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Dis one rewind di image go back to di beginning, then e send am go prediction client.

1. Last, show di results wit dis code:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Dis one go go through all di predictions wey e don return, then show dem for terminal. Di probabilities wey e return na floating point numbers from 0-1; 0 mean say di chance wey di image match di tag na 0%, and 1 mean say na 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Run your code, make your camera point to some fruit, or one suitable image set, or fruit wey dey show for your webcam if you dey use virtual IoT hardware. You go see di output for console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    You go fit see di image wey dem take, and dis values for di **Predictions** tab for Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/pcm/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 You fit find dis code for di [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) or [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) folder.

😀 Your fruit quality classifier program don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->