# छवि खिच्नुहोस् - भर्चुअल IoT हार्डवेयर

यस पाठको यस भागमा, तपाईंले आफ्नो भर्चुअल IoT उपकरणमा क्यामेरा सेन्सर थप्नुहुनेछ र त्यसबाट छविहरू पढ्नुहुनेछ।

## हार्डवेयर

भर्चुअल IoT उपकरणले फाइलहरूबाट वा तपाईंको वेबक्यामबाट छविहरू पठाउने सिमुलेटेड क्यामेरा प्रयोग गर्नेछ।

### CounterFit मा क्यामेरा थप्नुहोस्

भर्चुअल क्यामेरा प्रयोग गर्न, तपाईंले CounterFit एपमा एउटा थप्नुपर्छ

#### कार्य - CounterFit मा क्यामेरा थप्नुहोस्

CounterFit एपमा Camera थप्नुहोस्।

1. आफ्नो कम्प्युटरमा `fruit-quality-detector` नामको एउटा मात्र फाइल `app.py` र Python भर्चुअल वातावरणसहित नयाँ Python एप बनाउनुहोस्, अनि CounterFit का pip प्याकेजहरू थप्नुहोस्।

    > यदि आवश्यक भए, तपाईंले हेर्न सक्नुहुन्छ [पहिलो पाठमा CounterFit Python परियोजना बनाउने र सेटअप गर्ने निर्देशनहरू](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Camera सेन्सरहरूसँग कुरा गर्न सक्ने CounterFit shim स्थापना गर्न थप Pip प्याकेज स्थापना गर्नुहोस्, जसले केही [Picamera Pip प्याकेज](https://pypi.org/project/picamera/)को अनुकरण गर्छ। भर्चुअल वातावरण सक्रिय भएको टर्मिनलबाट यो स्थापना गरिरहनुभएको छ भन्ने सुनिश्चित गर्नुहोस्।

    ```sh
    pip install counterfit-shims-picamera
    ```

1. CounterFit वेब एप चलिरहेको छ भन्ने सुनिश्चित गर्नुहोस्

1. क्यामेरा बनाउनुहोस्:

    1. मा रहेको *सेन्सर सिर्जना गर्नुहोस्* बाकसमा, *सेन्सरहरू* फलकको *सेन्सरको प्रकार* बाकसको ड्रपडाउनबाट *Camera*.

    1. को *नाम* लाई `Picamera`

    1. चयन गर्नुहोस् **थप्नुहोस्** क्यामेरा बनाउन बटन

    ![क्यामेराका सेटिङहरू](../../../../../translated_images/ne/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    क्यामेरा बनाइनेछ र सेन्सरहरूको सूचीमा देखा पर्नेछ।

    ![बनाइएको क्यामेरा](../../../../../translated_images/ne/counterfit-camera.001ec52194c8ee5d.webp)

## क्यामेरालाई प्रोग्राम गर्नुहोस्

अब भर्चुअल IoT उपकरणलाई भर्चुअल क्यामेरा प्रयोग गर्न प्रोग्राम गर्न सकिन्छ।

### कार्य - क्यामेरालाई प्रोग्राम गर्नुहोस्

उपकरणलाई प्रोग्राम गर्नुहोस्।

1. सुनिश्चित गर्नुहोस् कि `fruit-quality-detector` एप VS Code मा खुला छ

1. खोल्नुहोस् `app.py` फाइल

1. यसको माथि निम्न कोड थप्नुहोस् `app.py` एपलाई CounterFit मा जडान गर्न:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. आफ्नो `app.py` फाइलमा निम्न कोड थप्नुहोस्:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    यो कोडले आवश्यक केही लाइब्रेरीहरू इम्पोर्ट गर्छ, जसमा `PiCamera` क्लास समावेश छ, जुन counterfit_shims_picamera लाइब्रेरीबाट आउँछ।

1. क्यामेरा सुरु गर्न यसको तल निम्न कोड थप्नुहोस्:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    यो कोडले PiCamera वस्तु बनाउँछ र रिजोल्युसन 640x480 मा सेट गर्छ। उच्च रिजोल्युसनहरू समर्थित भए पनि, छवि वर्गीकरणकर्ताले धेरै साना छविहरूमै काम गर्छ (227x227) त्यसैले ठूला छविहरू खिचेर पठाउनु आवश्यक छैन।

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. छविलाई बाइनरी डेटाका रूपमा खिच्न यसको तल निम्न कोड थप्नुहोस्:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    यो कोडले `BytesIO` बाइनरी डेटा राख्न वस्तु बनाउँछ। क्यामेराबाट छवि JPEG फाइलका रूपमा पढेर यो वस्तुमा राखिन्छ। यो वस्तुमा डेटाभित्र हालको स्थान थाहा पाउने सूचक हुन्छ, जसले आवश्यक परे थप डेटा अन्त्यमा लेख्न दिन्छ। त्यसैले `image.seek(0)` लाइनले यो स्थानलाई फेरि सुरुतिर सार्छ, ताकि पछि सबै डेटा पढ्न सकियोस्।

1. यसको तल, छविलाई फाइलमा सुरक्षित गर्न निम्न कोड थप्नुहोस्:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    यो कोडले `image.jpg` नामको फाइल लेख्नका लागि खोल्छ, त्यसपछि `BytesIO` वस्तुबाट सबै डेटा पढेर फाइलमा लेख्छ।

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFit को क्यामेराले खिच्ने छवि कन्फिगर गर्नुहोस्। तपाईं *स्रोत* लाई *फाइल*, मा सेट गरेर छवि फाइल अपलोड गर्न सक्नुहुन्छ, वा *स्रोत* लाई *वेबक्याम*, मा सेट गर्न सक्नुहुन्छ; त्यसपछि छविहरू तपाईंको वेबक्यामबाट खिचिनेछन्। तस्बिर चयन गरेपछि वा आफ्नो वेबक्याम चयन गरेपछि **सेट** बटन चयन गर्न नबिर्सनुहोस्।

    ![छवि स्रोतका रूपमा फाइल सेट गरिएको CounterFit, र वेबक्यामको पूर्वावलोकनमा केरा समातेको व्यक्ति देखाउने वेबक्याम सेट गरिएको](../../../../../translated_images/ne/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. एउटा छवि खिचेर हालको फोल्डरमा `image.jpg` का रूपमा सुरक्षित गरिनेछ। यो फाइल VS Code एक्सप्लोररमा देख्नुहुनेछ। छवि हेर्न फाइल चयन गर्नुहोस्। यदि यसलाई घुमाउन आवश्यक छ भने, `camera.rotation = 0` लाइनलाई आवश्यकताअनुसार अद्यावधिक गरेर अर्को तस्बिर खिच्नुहोस्।

> 💁 तपाईंले यो कोड [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको क्यामेरा प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->