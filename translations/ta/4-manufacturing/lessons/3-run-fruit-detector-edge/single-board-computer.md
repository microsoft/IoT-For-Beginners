# IoT Edge அடிப்படையிலான பட வகைப்படுத்தியைப் பயன்படுத்தி ஒரு படத்தை வகைப்படுத்துதல் - Virtual IoT Hardware மற்றும் Raspberry Pi

இந்தப் பாடத்தின் இந்தப் பகுதியில், IoT Edge சாதனத்தில் இயங்கும் Image Classifier-ஐப் பயன்படுத்துவீர்கள்.

## IoT Edge வகைப்படுத்தியைப் பயன்படுத்துதல்

IoT சாதனத்தை IoT Edge பட வகைப்படுத்தியைப் பயன்படுத்துமாறு திருப்பிவிடலாம். Image Classifier-க்கான URL `http://<IP address or name>/image`, இதற்குப் பதிலாக `<IP address or name>` IoT Edge இயங்கும் கணினியின் IP முகவரி அல்லது host name-ஐப் பயன்படுத்தவும்.

Custom Vision-க்கான Python நூலகம், மேகத்தில் வழங்கப்படும் மாதிரிகளுடன் மட்டுமே செயல்படும்; IoT Edge-இல் வழங்கப்படும் மாதிரிகளுடன் செயல்படாது. எனவே வகைப்படுத்தியை அழைக்க REST API-ஐப் பயன்படுத்த வேண்டும்.

### பணி - IoT Edge வகைப்படுத்தியைப் பயன்படுத்துதல்

1. திறக்கவும் `fruit-quality-detector` திட்டம் ஏற்கனவே திறக்கப்படவில்லை என்றால், அதை VS Code-இல் திறக்கவும். மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்தினால், மெய்நிகர் சூழல் செயல்படுத்தப்பட்டுள்ளதா என்பதை உறுதிப்படுத்தவும்.

1. திறக்கவும் `app.py` கோப்பைத் திறந்து, பின்வரும் import அறிக்கைகளை அகற்றவும்: `azure.cognitiveservices.vision.customvision.prediction` மற்றும் `msrest.authentication`.

1. கோப்பின் தொடக்கத்தில் பின்வரும் import-ஐச் சேர்க்கவும்:

    ```python
    import requests
    ```

1. படம் கோப்பாகச் சேமிக்கப்பட்ட பிறகு வரும் எல்லாக் குறியீட்டையும், இதிலிருந்து `image_file.write(image.read())` கோப்பின் இறுதிவரை, நீக்கவும்.

1. கோப்பின் இறுதியில் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இதற்குப் பதிலாக `<URL>` உங்கள் வகைப்படுத்திக்கான URL-ஐப் பயன்படுத்தவும்.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. உங்கள் கேமராவைச் சில பழங்களையோ, பொருத்தமான படத் தொகுப்பையோ நோக்கிச் செலுத்தி, அல்லது மெய்நிகர் IoT வன்பொருளைப் பயன்படுத்தினால் உங்கள் வெப்கேமில் பழங்கள் தெரியுமாறு வைத்து, உங்கள் குறியீட்டை இயக்கவும். வெளியீடு கன்சோலில் தெரியும்:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 இந்தக் குறியீட்டை இங்கே காணலாம்: [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) அல்லது [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) கோப்புறை.

😀 உங்கள் பழத் தர வகைப்படுத்தி நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->