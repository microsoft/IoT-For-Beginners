# छवि वर्गीकृत गर्नुहोस् - Virtual IoT Hardware र Raspberry Pi

यस पाठको यस भागमा, तपाईंले क्यामेराले खिचेको छवि वर्गीकरण गर्न Custom Vision सेवामा पठाउनुहुनेछ।

## Custom Vision मा छविहरू पठाउनुहोस्

Custom Vision सेवामा छविहरू वर्गीकरण गर्न प्रयोग गर्न सकिने Python SDK छ।

### कार्य - Custom Vision मा छविहरू पठाउनुहोस्

1. खोल्नुहोस् `fruit-quality-detector` फोल्डरलाई VS Code मा। यदि तपाईं भर्चुअल IoT यन्त्र प्रयोग गर्दै हुनुहुन्छ भने, टर्मिनलमा भर्चुअल वातावरण चलिरहेको छ भनी सुनिश्चित गर्नुहोस्।

1. Custom Vision मा छविहरू पठाउने Python SDK Pip प्याकेजका रूपमा उपलब्ध छ। यसलाई निम्न आदेशले स्थापना गर्नुहोस्:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. फाइलको माथि निम्न import कथनहरू थप्नुहोस् `app.py` फाइलमा:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    यसले Custom Vision लाइब्रेरीका केही मोड्युलहरू ल्याउँछ—एउटा prediction key बाट प्रमाणीकरण गर्न र अर्कोले Custom Vision लाई कल गर्न सक्ने prediction client class उपलब्ध गराउन।

1. फाइलको अन्त्यमा निम्न कोड थप्नुहोस्:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    यसलाई प्रतिस्थापन गर्नुहोस् `<prediction_url>` तपाईंले यहाँबाट प्रतिलिपि गर्नुभएको URL ले *Prediction URL* यस पाठको सुरुमा रहेको संवादमा। यसलाई प्रतिस्थापन गर्नुहोस् `<prediction key>` सोही संवादबाट प्रतिलिपि गर्नुभएको prediction key ले।

1. द्वारा उपलब्ध गराइएको prediction URL *Prediction URL* संवाद REST endpoint लाई सिधै कल गर्दा प्रयोग गर्नका लागि बनाइएको हो। Python SDK ले URL का विभिन्न भागहरू अलग-अलग ठाउँमा प्रयोग गर्छ। यो URL लाई आवश्यक भागहरूमा छुट्याउन निम्न कोड थप्नुहोस्:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    यसले URL लाई भाग लगाएर, यसको endpoint `https://<location>.api.cognitive.microsoft.com`निकाल्छ, साथै project ID र प्रकाशित iteration को नाम पनि निकाल्छ।

1. निम्न कोड प्रयोग गरी prediction गर्न predictor object बनाउनुहोस्:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    यो `prediction_credentials` ले prediction key लाई wrap गर्छ। त्यसपछि यी endpoint तर्फ सङ्केत गर्ने prediction client object बनाउन प्रयोग गरिन्छ।

1. निम्न कोड प्रयोग गरी छवि Custom Vision मा पठाउनुहोस्:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    यसले छविलाई फेरि सुरुआतमा फर्काउँछ, अनि prediction client मा पठाउँछ।

1. अन्त्यमा, निम्न कोड प्रयोग गरी नतिजाहरू देखाउनुहोस्:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    यसले फर्काइएका सबै predictions मा पालैपालो काम गरी तिनलाई टर्मिनलमा देखाउँछ। फर्काइएका सम्भाव्यता ०–१ सम्मका दशमलव सङ्ख्या हुन्; ० भनेको ट्यागसँग मेल खाने सम्भावना ०% र १ भनेको १००% हो।

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. आफ्नो क्यामेरा केही फलफूलतर्फ देखाएर, उपयुक्त छवि सेट प्रयोग गरेर, वा भर्चुअल IoT हार्डवेयर प्रयोग गर्दा वेबक्याममा देखिने फलफूलतर्फ देखाएर आफ्नो कोड चलाउनुहोस्। तपाईंले कन्सोलमा यस्तो आउटपुट देख्नुहुनेछ:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    तपाईंले खिचिएको छवि र यी मानहरू **अनुमानहरू** Custom Vision को ट्याबमा देख्न सक्नुहुनेछ।

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ne/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 तपाईंले यो कोड [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) वा [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको फलफूलको गुणस्तर वर्गीकरण गर्ने प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->