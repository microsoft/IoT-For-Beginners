# एक तस्वीर कैप्चर करें - Raspberry Pi

इस पाठ के इस भाग में, आप अपने Raspberry Pi में कैमरा सेंसर जोड़ेंगे और उससे तस्वीरें पढ़ेंगे।

## हार्डवेयर

Raspberry Pi के लिए एक कैमरे की ज़रूरत है।

आप जिस कैमरे का उपयोग करेंगे, वह है [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). यह कैमरा Raspberry Pi के साथ काम करने के लिए बनाया गया है और Pi के एक विशेष कनेक्टर से जुड़ता है।

> 💁 यह कैमरा उपयोग करता है [Camera Serial Interface, Mobile Industry Processor Interface Alliance का एक प्रोटोकॉल](https://wikipedia.org/wiki/Camera_Serial_Interface), जिसे MIPI-CSI के नाम से जाना जाता है। यह तस्वीरें भेजने के लिए बनाया गया एक विशेष प्रोटोकॉल है

## कैमरा कनेक्ट करें

कैमरे को रिबन केबल का उपयोग करके Raspberry Pi से जोड़ा जा सकता है।

### कार्य - कैमरा कनेक्ट करें

![Raspberry Pi कैमरा](../../../../../translated_images/hi/pi-camera-module.4278753c31bd6e75.webp)

1. Pi को बंद करें।

1. कैमरे के साथ आई रिबन केबल को कैमरे से कनेक्ट करें। ऐसा करने के लिए, होल्डर में लगे काले प्लास्टिक क्लिप को धीरे से खींचें, ताकि वह थोड़ा बाहर आ जाए। फिर केबल को सॉकेट में सरकाएँ; नीला हिस्सा लेंस से दूर और धातु के पिन वाली पट्टियाँ लेंस की ओर होनी चाहिए। केबल पूरी तरह अंदर जाने के बाद, काले प्लास्टिक क्लिप को वापस उसकी जगह पर दबाएँ।

    क्लिप खोलने और केबल डालने का तरीका दिखाने वाला एक ऐनिमेशन यहाँ मिल सकता है: [Raspberry Pi Getting Started with the Camera module दस्तावेज़](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![कैमरा मॉड्यूल में डाली गई रिबन केबल](../../../../../translated_images/hi/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Grove Base Hat को Pi से हटाएँ।

1. रिबन केबल को Grove Base Hat के कैमरा स्लॉट से गुज़ारें। सुनिश्चित करें कि केबल का नीला हिस्सा उन एनालॉग पोर्ट की ओर हो जिन पर लेबल लगा है **A0**, **A1** आदि।

    ![Grove Base Hat से गुज़रती रिबन केबल](../../../../../translated_images/hi/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. रिबन केबल को Pi के कैमरा पोर्ट में लगाएँ। एक बार फिर, काले प्लास्टिक क्लिप को ऊपर खींचें, केबल डालें, फिर क्लिप को वापस दबाएँ। केबल का नीला हिस्सा USB और ईथरनेट पोर्ट की ओर होना चाहिए।

    ![Pi के कैमरा सॉकेट से जुड़ी रिबन केबल](../../../../../translated_images/hi/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat को वापस लगाएँ

## कैमरे को प्रोग्राम करें

अब Raspberry Pi को कैमरे का उपयोग करने के लिए प्रोग्राम किया जा सकता है। इसके लिए [PiCamera](https://pypi.org/project/picamera/) Python लाइब्रेरी का उपयोग करें।

### कार्य - लीगेसी कैमरा मोड सक्षम करें

दुर्भाग्य से, Raspberry Pi OS Bullseye के जारी होने के साथ OS में शामिल कैमरा सॉफ़्टवेयर बदल गया। इसका मतलब है कि अब PiCamera डिफ़ॉल्ट रूप से काम नहीं करता। PiCamera2 नाम का एक विकल्प बनाया जा रहा है, लेकिन अभी यह उपयोग के लिए तैयार नहीं है।

अभी के लिए, PiCamera को काम करने देने हेतु आप अपने Pi को लीगेसी कैमरा मोड में सेट कर सकते हैं। कैमरा सॉकेट भी डिफ़ॉल्ट रूप से अक्षम होता है, लेकिन लीगेसी कैमरा सॉफ़्टवेयर चालू करने से सॉकेट अपने आप सक्षम हो जाता है।

1. Pi को चालू करें और उसके बूट होने की प्रतीक्षा करें

1. VS Code सीधे Pi पर लॉन्च करें या Remote SSH एक्सटेंशन के ज़रिए कनेक्ट करें।

1. अपने टर्मिनल में निम्नलिखित कमांड चलाएँ:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    इससे लीगेसी कैमरा सॉफ़्टवेयर सक्षम करने वाली सेटिंग बदलेगी, फिर उस सेटिंग को लागू करने के लिए Pi रीबूट होगा।

1. Pi के रीबूट होने की प्रतीक्षा करें, फिर VS Code दोबारा लॉन्च करें।

### कार्य - कैमरे को प्रोग्राम करें

डिवाइस को प्रोग्राम करें।

1. टर्मिनल से, इसमें एक नया फ़ोल्डर बनाएँ `pi` उपयोगकर्ता की होम डायरेक्टरी में, जिसका नाम हो `fruit-quality-detector`। इस फ़ोल्डर में इस नाम की एक फ़ाइल बनाएँ `app.py`.

1. इस फ़ोल्डर को VS Code में खोलें

1. कैमरे के साथ काम करने के लिए, आप PiCamera Python लाइब्रेरी का उपयोग कर सकते हैं। इसे इंस्टॉल करने के लिए निम्नलिखित कमांड से Pip पैकेज इंस्टॉल करें:

    ```sh
    pip3 install picamera
    ```

1. अपने `app.py` फ़ाइल में निम्नलिखित कोड जोड़ें:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    यह कोड कुछ आवश्यक लाइब्रेरी आयात करता है, जिनमें `PiCamera` लाइब्रेरी भी शामिल है।

1. कैमरे को शुरू करने के लिए इसके नीचे निम्नलिखित कोड जोड़ें:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    यह कोड PiCamera ऑब्जेक्ट बनाता है और रिज़ॉल्यूशन को 640x480 पर सेट करता है। हालांकि इससे अधिक रिज़ॉल्यूशन भी समर्थित हैं (3280x2464 तक), लेकिन इमेज क्लासिफ़ायर इससे बहुत छोटी तस्वीरों पर काम करता है (227x227) इसलिए बड़ी तस्वीरें कैप्चर करके भेजने की कोई ज़रूरत नहीं है।

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/hi/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    कैमरा शुरू होने में कुछ सेकंड लेता है, इसलिए `time.sleep(2)`

1. तस्वीर को बाइनरी डेटा के रूप में कैप्चर करने के लिए इसके नीचे निम्नलिखित कोड जोड़ें:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    यह कोड एक `BytesIO` ऑब्जेक्ट बनाता है, जिसमें बाइनरी डेटा रखा जाता है। तस्वीर को कैमरे से JPEG फ़ाइल के रूप में पढ़कर इस ऑब्जेक्ट में रखा जाता है। इस ऑब्जेक्ट में एक पोज़िशन इंडिकेटर होता है, जिससे पता चलता है कि डेटा में उसकी स्थिति क्या है और ज़रूरत पड़ने पर उसके अंत में और डेटा लिखा जा सकता है। इसलिए `image.seek(0)` लाइन इस पोज़िशन को वापस शुरुआत में ले जाती है, ताकि बाद में सारा डेटा पढ़ा जा सके।

1. इसके नीचे, तस्वीर को फ़ाइल में सेव करने के लिए निम्नलिखित जोड़ें:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    यह कोड लिखने के लिए एक फ़ाइल खोलता है जिसका नाम है `image.jpg` फिर `BytesIO` ऑब्जेक्ट से सारा डेटा पढ़कर उसे फ़ाइल में लिखता है।

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. कैमरे को किसी चीज़ की ओर करें और यह कोड चलाएँ।

1. एक तस्वीर कैप्चर होगी और मौजूदा फ़ोल्डर में `image.jpg` के रूप में सेव होगी। यह फ़ाइल आपको VS Code एक्सप्लोरर में दिखाई देगी। तस्वीर देखने के लिए फ़ाइल चुनें। अगर इसे घुमाने की ज़रूरत हो, तो `camera.rotation = 0` लाइन को ज़रूरत के अनुसार अपडेट करें और दूसरी तस्वीर लें।

> 💁 यह कोड आपको इस [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) फ़ोल्डर में मिल सकता है।

😀 आपका कैमरा प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->