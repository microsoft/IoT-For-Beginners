# छवि खिच्नुहोस् - Raspberry Pi

यस पाठको यस भागमा, तपाईं आफ्नो Raspberry Pi मा क्यामेरा सेन्सर थप्नुहुनेछ र त्यसबाट छविहरू पढ्नुहुनेछ।

## हार्डवेयर

Raspberry Pi लाई क्यामेरा चाहिन्छ।

तपाईंले प्रयोग गर्ने क्यामेरा [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)हो। यो क्यामेरा Raspberry Pi सँग काम गर्नका लागि बनाइएको हो र Pi मा रहेको विशेष कनेक्टरमार्फत जोडिन्छ।

> 💁 यो क्यामेराले [Camera Serial Interface, Mobile Industry Processor Interface Alliance को प्रोटोकल](https://wikipedia.org/wiki/Camera_Serial_Interface)प्रयोग गर्छ, जसलाई MIPI-CSI भनिन्छ। यो छविहरू पठाउनका लागि बनाइएको विशेष प्रोटोकल हो

## क्यामेरा जडान गर्नुहोस्

रिबन केबल प्रयोग गरेर क्यामेरालाई Raspberry Pi मा जडान गर्न सकिन्छ।

### कार्य - क्यामेरा जडान गर्नुहोस्

![Raspberry Pi क्यामेरा](../../../../../translated_images/ne/pi-camera-module.4278753c31bd6e75.webp)

1. Pi को पावर बन्द गर्नुहोस्।

1. क्यामेरासँग आएको रिबन केबललाई क्यामेरामा जडान गर्नुहोस्। यसका लागि, होल्डरमा रहेको कालो प्लास्टिकको क्लिपलाई बिस्तारै तान्नुहोस् ताकि त्यो अलिकति बाहिर आओस्। त्यसपछि केबललाई सकेटमा घुसाउनुहोस्। नीलो भाग लेन्सबाट बाहिरतर्फ र धातुका पिन भएका पट्टीहरू लेन्सतर्फ फर्किएका हुनुपर्छ। केबल पूरै भित्र गएपछि, कालो प्लास्टिकको क्लिपलाई फेरि आफ्नो ठाउँमा थिच्नुहोस्।

    क्लिप कसरी खोल्ने र केबल कसरी घुसाउने भन्ने देखाउने एनिमेसन [Raspberry Pi Getting Started with the Camera module दस्तावेजमा](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![क्यामेरा मोड्युलमा घुसाइएको रिबन केबल](../../../../../translated_images/ne/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Pi बाट Grove Base Hat हटाउनुहोस्।

1. रिबन केबललाई Grove Base Hat मा रहेको क्यामेरा स्लटबाट निकाल्नुहोस्। केबलको नीलो भागमा लेबल लगाइएका एनालग पोर्टहरूतर्फ फर्किएको छ भनी सुनिश्चित गर्नुहोस् **A0**, **A1** आदि।

    ![Grove Base Hat बाट गुज्रिएको रिबन केबल](../../../../../translated_images/ne/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. रिबन केबललाई Pi को क्यामेरा पोर्टमा घुसाउनुहोस्। फेरि कालो प्लास्टिकको क्लिप माथि तान्नुहोस्, केबल घुसाउनुहोस् र त्यसपछि क्लिपलाई फेरि थिच्नुहोस्। केबलको नीलो भाग USB र इथरनेट पोर्टतर्फ फर्किएको हुनुपर्छ।

    ![Pi को क्यामेरा सकेटमा जडान गरिएको रिबन केबल](../../../../../translated_images/ne/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat फेरि जडान गर्नुहोस्

## क्यामेरा प्रोग्राम गर्नुहोस्

अब Raspberry Pi लाई क्यामेरा प्रयोग गर्न [PiCamera](https://pypi.org/project/picamera/) Python लाइब्रेरी प्रयोग गरेर प्रोग्राम गर्न सकिन्छ।

### कार्य - लेगेसी क्यामेरा मोड सक्षम गर्नुहोस्

दुर्भाग्यवश, Raspberry Pi OS Bullseye जारी भएपछि OS सँग आएको क्यामेरा सफ्टवेयर परिवर्तन भयो। त्यसैले पूर्वनिर्धारित रूपमा PiCamera ले काम गर्न छोड्यो। PiCamera2 नामको प्रतिस्थापन तयार हुँदैछ, तर अहिले प्रयोग गर्न तयार छैन।

अहिलेलाई, PiCamera चलाउन तपाईं आफ्नो Pi लाई लेगेसी क्यामेरा मोडमा सेट गर्न सक्नुहुन्छ। क्यामेरा सकेट पनि पूर्वनिर्धारित रूपमा निष्क्रिय हुन्छ, तर लेगेसी क्यामेरा सफ्टवेयर सक्रिय गर्दा सकेट स्वतः सक्षम हुन्छ।

1. Pi लाई पावर दिनुहोस् र बुट हुन पर्खनुहोस्

1. VS Code लाई Pi मै खोल्नुहोस् वा Remote SSH extension प्रयोग गरेर जडान गर्नुहोस्।

1. टर्मिनलबाट निम्न आदेशहरू चलाउनुहोस्:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    यसले लेगेसी क्यामेरा सफ्टवेयर सक्षम गर्ने सेटिङ परिवर्तन गर्छ, त्यसपछि त्यो सेटिङ लागू गर्न Pi पुनः सुरु गर्छ।

1. Pi पुनः सुरु हुन पर्खनुहोस्, त्यसपछि VS Code फेरि खोल्नुहोस्।

### कार्य - क्यामेरा प्रोग्राम गर्नुहोस्

यन्त्रलाई प्रोग्राम गर्नुहोस्।

1. टर्मिनलबाट, निम्न स्थानमा नयाँ फोल्डर सिर्जना गर्नुहोस् `pi` प्रयोगकर्ताको गृह डाइरेक्टरीमा, यो नाम दिएर `fruit-quality-detector`। यस फोल्डरमा यो नामको फाइल सिर्जना गर्नुहोस् `app.py`.

1. यो फोल्डर VS Code मा खोल्नुहोस्

1. क्यामेरासँग अन्तरक्रिया गर्न, तपाईं PiCamera Python लाइब्रेरी प्रयोग गर्न सक्नुहुन्छ। यसका लागि निम्न आदेश प्रयोग गरी Pip प्याकेज स्थापना गर्नुहोस्:

    ```sh
    pip3 install picamera
    ```

1. आफ्नो `app.py` फाइलमा निम्न कोड थप्नुहोस्:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    यो कोडले आवश्यक केही लाइब्रेरीहरू आयात गर्छ, जसमा `PiCamera` लाइब्रेरी पनि समावेश छ।

1. क्यामेरा सुरु गर्न यसपछि निम्न कोड थप्नुहोस्:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    यो कोडले PiCamera वस्तु सिर्जना गर्छ र रिजोल्युसन 640x480 मा सेट गर्छ। उच्च रिजोल्युसनहरू पनि समर्थित भए तापनि (3280x2464 सम्म)छवि वर्गीकरणकर्ताले धेरै साना छविहरूमा काम गर्छ (227x227) त्यसैले ठूला छविहरू खिचेर पठाउनु आवश्यक छैन।

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/ne/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    क्यामेरा सुरु हुन केही सेकेन्ड लाग्छ, त्यसैले `time.sleep(2)`

1. छविलाई बाइनरी डेटाका रूपमा खिच्न यसपछि निम्न कोड थप्नुहोस्:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    यो कोडले बाइनरी डेटा भण्डारण गर्न `BytesIO` वस्तु सिर्जना गर्छ। क्यामेराबाट छवि JPEG फाइलका रूपमा पढेर यस वस्तुमा भण्डारण गरिन्छ। यस वस्तुमा डेटाभित्रको स्थान थाहा पाउन स्थिति सूचक हुन्छ, ताकि आवश्यक परे थप डेटा अन्त्यमा लेख्न सकियोस्। त्यसैले `image.seek(0)` लाइनले यो स्थितिलाई सुरुमा फर्काउँछ, ताकि पछि सबै डेटा पढ्न सकियोस्।

1. यसको तल, छविलाई फाइलमा सुरक्षित गर्न निम्न कुरा थप्नुहोस्:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    यो कोडले लेख्नका लागि `image.jpg` नामको फाइल खोल्छ, त्यसपछि `BytesIO` वस्तुबाट सबै डेटा पढेर फाइलमा लेख्छ।

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. क्यामेरालाई कुनै वस्तुतर्फ फर्काएर यो कोड चलाउनुहोस्।

1. एउटा छवि खिचिनेछ र हालको फोल्डरमा `image.jpg` नामले सुरक्षित हुनेछ। तपाईंले यो फाइल VS Code एक्सप्लोररमा देख्नुहुनेछ। छवि हेर्न फाइल चयन गर्नुहोस्। घुमाउनुपर्ने भए, `camera.rotation = 0` लाइनलाई आवश्यकताअनुसार अद्यावधिक गरेर अर्को तस्बिर खिच्नुहोस्।

> 💁 तपाईंले यो कोड [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको क्यामेरा प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->