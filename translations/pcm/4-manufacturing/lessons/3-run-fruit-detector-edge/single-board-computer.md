# Classify one image wit IoT Edge-based image classifier - Virtual IoT Hardware and Raspberry Pi

For dis part of di lesson, you go use di Image Classifier wey dey run for di IoT Edge device.

## Use di IoT Edge classifier

You fit redirect di IoT device make e use di IoT Edge image classifier. Di URL for di Image Classifier na `http://<IP address or name>/image`, make you replace `<IP address or name>` am wit di IP address or host name of di computer wey dey run IoT Edge.

Di Python library for Custom Vision dey work only wit models wey dey hosted for cloud, no be models wey dey hosted for IoT Edge. Dis one mean say you go need use di REST API to call di classifier.

### Task - use di IoT Edge classifier

1. Open di `fruit-quality-detector` project for VS Code if e never dey open already. If you dey use virtual IoT device, make sure say di virtual environment don dey active.

1. Open di `app.py` file, and remove di import statements from `azure.cognitiveservices.vision.customvision.prediction` and `msrest.authentication`.

1. Add dis import for di top of di file:

    ```python
    import requests
    ```

1. Delete all di code after dem don save di image as file, start from `image_file.write(image.read())` reach di end of di file.

1. Add dis code for di end of di file:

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

    Replace `<URL>` wit di URL for your classifier.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Run your code as your camera dey face some fruit, or suitable image set, or fruit wey dey show for your webcam if you dey use virtual IoT hardware. You go see di output for di console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 You fit find dis code for di [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) or [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) folder.

😀 Your fruit quality classifier program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->