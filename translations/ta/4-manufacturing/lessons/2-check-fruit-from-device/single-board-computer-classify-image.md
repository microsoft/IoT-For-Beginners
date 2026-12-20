# ஒரு படத்தை வகைப்படுத்துதல் - Virtual IoT Hardware மற்றும் Raspberry Pi

இந்தப் பாடத்தின் இந்தப் பகுதியில், கேமரா எடுத்த படத்தை வகைப்படுத்துவதற்காக Custom Vision சேவைக்கு அனுப்புவீர்கள்.

## படங்களை Custom Vision-க்கு அனுப்புதல்

படங்களை வகைப்படுத்த நீங்கள் பயன்படுத்தக்கூடிய Python SDK ஒன்றை Custom Vision சேவை வழங்குகிறது.

### பணி - படங்களை Custom Vision-க்கு அனுப்புதல்

1. திறக்கவும் `fruit-quality-detector` VS Code-இல் உள்ள கோப்புறையை. நீங்கள் மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்தினால், முனையத்தில் மெய்நிகர் சூழல் இயங்குவதை உறுதிசெய்யவும்.

1. Custom Vision-க்கு படங்களை அனுப்புவதற்கான Python SDK, Pip தொகுப்பாகக் கிடைக்கிறது. பின்வரும் கட்டளையைப் பயன்படுத்தி இதை நிறுவவும்:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. கோப்பின் மேல்பகுதியில் பின்வரும் import அறிக்கைகளைச் சேர்க்கவும் `app.py` கோப்பு:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    இது Custom Vision நூலகங்களிலிருந்து சில தொகுதிகளைக் கொண்டுவருகிறது: ஒன்று prediction key மூலம் அங்கீகரிப்பதற்கும், மற்றொன்று Custom Vision-ஐ அழைக்கக்கூடிய prediction client வகுப்பை வழங்குவதற்கும் பயன்படுகிறது.

1. கோப்பின் இறுதியில் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    மாற்றவும் `<prediction_url>` இந்தப் பாடத்தின் முன்பு நீங்கள் நகலெடுத்த URL-ஆல் *Prediction URL* உரையாடலில் இருந்ததை மாற்றவும். அதே உரையாடலில் இருந்து நீங்கள் நகலெடுத்த prediction key-ஆல் `<prediction key>` மாற்றவும்.

1. வழங்கப்பட்ட prediction URL *Prediction URL* உரையாடல், REST endpoint-ஐ நேரடியாக அழைக்கும்போது பயன்படுத்தும் வகையில் அமைக்கப்பட்டுள்ளது. Python SDK, URL-இன் பகுதிகளை வெவ்வேறு இடங்களில் பயன்படுத்துகிறது. தேவையான பகுதிகளாக இந்த URL-ஐப் பிரிக்க, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    இது URL-ஐப் பிரித்து, இதன் endpoint-ஐப் பிரித்தெடுக்கிறது `https://<location>.api.cognitive.microsoft.com`; project ID-யையும், வெளியிடப்பட்ட iteration-இன் பெயரையும் பிரித்தெடுக்கிறது.

1. பின்வரும் குறியீட்டைப் பயன்படுத்தி prediction செய்யும் predictor object-ஐ உருவாக்கவும்:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    இந்த `prediction_credentials` prediction key-ஐச் சுற்றி அமைக்கிறது. இவை பின்னர் endpoint-ஐச் சுட்டும் prediction client object-ஐ உருவாக்கப் பயன்படுத்தப்படுகின்றன.

1. பின்வரும் குறியீட்டைப் பயன்படுத்தி படத்தை custom vision-க்கு அனுப்பவும்:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    இது படக் கோப்பை மீண்டும் தொடக்கத்திற்குக் கொண்டுசென்று, பின்னர் prediction client-க்கு அனுப்புகிறது.

1. இறுதியாக, பின்வரும் குறியீட்டைப் பயன்படுத்தி முடிவுகளைக் காட்டவும்:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    இது திரும்பப் பெறப்பட்ட அனைத்து கணிப்புகளிலும் சுழன்று அவற்றை முனையத்தில் காட்டும். திரும்பப் பெறப்படும் நிகழ்தகவுகள் 0 முதல் 1 வரையிலான மிதவைப் புள்ளி எண்கள்; 0 என்பது குறிச்சொல்லுடன் பொருந்துவதற்கான வாய்ப்பு 0%, 1 என்பது 100% என்பதைக் குறிக்கிறது.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. உங்கள் கேமராவைச் சில பழங்களையோ, பொருத்தமான படத் தொகுப்பையோ நோக்கிச் செலுத்தி குறியீட்டை இயக்கவும்; மெய்நிகர் IoT வன்பொருளைப் பயன்படுத்தினால், உங்கள் வெப்கேமில் தெரியும் பழங்களையும் பயன்படுத்தலாம். கன்சோலில் பின்வரும் வெளியீட்டைக் காண்பீர்கள்:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    எடுக்கப்பட்ட படத்தையும், Custom Vision-இல் உள்ள **Predictions** தாவலில் இந்த மதிப்புகளையும் காண முடியும்.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ta/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> இந்தக் குறியீட்டை [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) அல்லது [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) கோப்புறையில் காணலாம்.

😀 உங்கள் பழத் தர வகைப்படுத்தி நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->