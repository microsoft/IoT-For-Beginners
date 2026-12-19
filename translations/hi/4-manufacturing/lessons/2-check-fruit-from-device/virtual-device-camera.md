# एक छवि कैप्चर करें - Virtual IoT Hardware

इस पाठ के भाग में, आप अपने वर्चुअल IoT डिवाइस में एक कैमरा सेंसर जोड़ेंगे और उससे छवियाँ पढ़ेंगे।

## हार्डवेयर

वर्चुअल IoT डिवाइस एक सिम्युलेटेड कैमरे का उपयोग करेगा, जो फ़ाइलों या आपके वेबकैम से छवियाँ भेजता है।

### CounterFit में कैमरा जोड़ें

वर्चुअल कैमरे का उपयोग करने के लिए, आपको CounterFit ऐप में एक कैमरा जोड़ना होगा।

#### कार्य - CounterFit में कैमरा जोड़ें

CounterFit ऐप में कैमरा जोड़ें।

1. अपने कंप्यूटर पर एक फ़ोल्डर में एक नया Python ऐप बनाएँ, जिसका नाम `fruit-quality-detector` और एक ही फ़ाइल बनाएँ, जिसका नाम `app.py` हो, और Python वर्चुअल एनवायरनमेंट बनाएँ। फिर CounterFit pip पैकेज जोड़ें।

    > ⚠️ ज़रूरत पड़ने पर आप [पाठ 1 में CounterFit Python प्रोजेक्ट बनाने और सेट अप करने के निर्देश देख सकते हैं](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. एक अतिरिक्त Pip पैकेज इंस्टॉल करें, ताकि ऐसा CounterFit shim इंस्टॉल हो जो कुछ [Picamera Pip पैकेज](https://pypi.org/project/picamera/)का अनुकरण करके Camera सेंसर से बात कर सके। इसे वर्चुअल एनवायरनमेंट सक्रिय करके टर्मिनल से इंस्टॉल करना सुनिश्चित करें।

    ```sh
    pip install counterfit-shims-picamera
    ```

1. सुनिश्चित करें कि CounterFit वेब ऐप चल रहा है

1. एक कैमरा बनाएँ:

    1. के *सेंसर बनाएँ* बॉक्स में, *सेंसर* पैन में, *सेंसर प्रकार* बॉक्स का ड्रॉपडाउन खोलें और *कैमरा*.

    1. को चुनें। *नाम* को `Picamera`

    1. चुनें **जोड़ें** कैमरा बनाने के लिए बटन पर क्लिक करें

    ![कैमरे की सेटिंग](../../../../../translated_images/hi/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    कैमरा बन जाएगा और सेंसर सूची में दिखाई देगा।

    ![बनाया गया कैमरा](../../../../../translated_images/hi/counterfit-camera.001ec52194c8ee5d.webp)

## कैमरे को प्रोग्राम करें

अब वर्चुअल IoT डिवाइस को वर्चुअल कैमरे का उपयोग करने के लिए प्रोग्राम किया जा सकता है।

### कार्य - कैमरे को प्रोग्राम करें

डिवाइस को प्रोग्राम करें।

1. सुनिश्चित करें कि `fruit-quality-detector` ऐप VS Code में खुला है

1. खोलें `app.py` फ़ाइल

1. ऐप को CounterFit से जोड़ने के लिए, निम्न कोड इसके शीर्ष पर जोड़ें: `app.py` निम्न कोड

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. फ़ाइल में जोड़ें: `app.py` फ़ाइल:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    यह कोड कुछ ज़रूरी लाइब्रेरी आयात करता है, जिनमें `PiCamera` क्लास counterfit_shims_picamera लाइब्रेरी से शामिल है।

1. कैमरे को शुरू करने के लिए इसके नीचे निम्न कोड जोड़ें:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    यह कोड PiCamera ऑब्जेक्ट बनाता है और रिज़ॉल्यूशन 640x480 पर सेट करता है। अधिक रिज़ॉल्यूशन समर्थित हैं, लेकिन छवि वर्गीकारक इससे बहुत छोटी छवियों पर काम करता है (227x227) इसलिए बड़ी छवियों को कैप्चर करके भेजने की कोई ज़रूरत नहीं है।

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. छवि को बाइनरी डेटा के रूप में कैप्चर करने के लिए इसके नीचे निम्न कोड जोड़ें:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    यह कोड एक `BytesIO` ऑब्जेक्ट बनाता है, जिसमें बाइनरी डेटा रखा जाएगा। कैमरे से छवि JPEG फ़ाइल के रूप में पढ़ी जाती है और इस ऑब्जेक्ट में रखी जाती है। इस ऑब्जेक्ट में एक स्थिति सूचक होता है, जिससे पता चलता है कि वह डेटा में कहाँ है; ज़रूरत पड़ने पर इसके अंत में और डेटा लिखा जा सकता है। इसलिए, `image.seek(0)` लाइन इस स्थिति को वापस शुरुआत में ले जाती है, ताकि बाद में सारा डेटा पढ़ा जा सके।

1. इसके नीचे, छवि को फ़ाइल में सहेजने के लिए निम्न कोड जोड़ें:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    यह कोड `image.jpg` नाम की फ़ाइल को लिखने के लिए खोलता है, फिर `BytesIO` ऑब्जेक्ट से सारा डेटा पढ़कर फ़ाइल में लिखता है।

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFit में कैमरे द्वारा कैप्चर की जाने वाली छवि कॉन्फ़िगर करें। आप *स्रोत* को *फ़ाइल*, पर सेट करके छवि फ़ाइल अपलोड कर सकते हैं, या *स्रोत* को *वेबकैम*, पर सेट कर सकते हैं; तब आपके वेबकैम से छवियाँ कैप्चर होंगी। तस्वीर चुनने या वेबकैम चुनने के बाद **सेट करें** बटन चुनना सुनिश्चित करें।

    ![CounterFit में छवि स्रोत के रूप में फ़ाइल सेट है और वेबकैम सेट करने पर उसके पूर्वावलोकन में एक व्यक्ति केला पकड़े हुए दिखाई देता है](../../../../../translated_images/hi/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. एक छवि कैप्चर करके `image.jpg` वर्तमान फ़ोल्डर में सहेजी जाएगी। यह फ़ाइल आपको VS Code एक्सप्लोरर में दिखाई देगी। छवि देखने के लिए फ़ाइल चुनें। अगर इसे घुमाने की ज़रूरत हो, तो `camera.rotation = 0` लाइन को आवश्यकतानुसार अपडेट करें और एक और तस्वीर लें।

> 💁 आप यह कोड [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) फ़ोल्डर में पा सकते हैं।

😀 आपका कैमरा प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->