# प्रतिमा कॅप्चर करा - Raspberry Pi

या धड्याच्या भागात, तुम्ही तुमच्या Raspberry Pi ला कॅमेरा सेन्सर जोडाल आणि त्यातून प्रतिमा वाचाल.

## हार्डवेअर

Raspberry Pi ला कॅमेरा आवश्यक आहे.

तुम्ही वापरणार असलेला कॅमेरा म्हणजे [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). हा कॅमेरा Raspberry Pi सोबत काम करण्यासाठी तयार केला आहे आणि Pi वरील एका खास कनेक्टरद्वारे जोडला जातो.

> 💁 हा कॅमेरा [Camera Serial Interface, Mobile Industry Processor Interface Alliance चा एक प्रोटोकॉल](https://wikipedia.org/wiki/Camera_Serial_Interface)वापरतो, ज्याला MIPI-CSI म्हणून ओळखले जाते. प्रतिमा पाठवण्यासाठी हा एक खास प्रोटोकॉल आहे

## कॅमेरा जोडा

रिबन केबल वापरून कॅमेरा Raspberry Pi ला जोडता येतो.

### कार्य - कॅमेरा जोडा

![Raspberry Pi कॅमेरा](../../../../../translated_images/mr/pi-camera-module.4278753c31bd6e75.webp)

1. Pi बंद करा.

1. कॅमेऱ्यासोबत आलेली रिबन केबल कॅमेऱ्याला जोडा. हे करण्यासाठी, होल्डरमधील काळी प्लास्टिकची क्लिप हलकेच ओढा, जेणेकरून ती थोडी बाहेर येईल. नंतर केबल सॉकेटमध्ये सरकवा; निळी बाजू लेन्सपासून दूर आणि धातूच्या पिनच्या पट्ट्या लेन्सकडे असू द्या. केबल पूर्णपणे आत गेल्यावर, काळी प्लास्टिकची क्लिप पुन्हा जागेवर दाबा.

    क्लिप कशी उघडायची आणि केबल कशी घालायची हे दाखवणारे अॅनिमेशन तुम्हाला [Raspberry Pi Getting Started with the Camera module दस्तऐवजात](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![कॅमेरा मॉड्यूलमध्ये घातलेली रिबन केबल](../../../../../translated_images/mr/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Pi मधून Grove Base Hat काढा.

1. रिबन केबल Grove Base Hat वरील कॅमेरा स्लॉटमधून घाला. केबलची निळी बाजू **A0**, **A1** इत्यादी असे लेबल असलेल्या अॅनालॉग पोर्ट्सकडे आहे याची खात्री करा.

    ![Grove Base Hat मधून जाणारी रिबन केबल](../../../../../translated_images/mr/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. रिबन केबल Pi वरील कॅमेरा पोर्टमध्ये घाला. पुन्हा एकदा, काळी प्लास्टिकची क्लिप वर उचला, केबल घाला आणि क्लिप पुन्हा दाबून लावा. केबलची निळी बाजू USB आणि इथरनेट पोर्ट्सकडे असावी.

    ![Pi वरील कॅमेरा सॉकेटला जोडलेली रिबन केबल](../../../../../translated_images/mr/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat पुन्हा लावा

## कॅमेरा प्रोग्राम करा

आता Raspberry Pi ला कॅमेरा वापरण्यासाठी [PiCamera](https://pypi.org/project/picamera/) Python लायब्ररी वापरून प्रोग्राम करता येईल.

### कार्य - लेगसी कॅमेरा मोड सक्षम करा

दुर्दैवाने, Raspberry Pi OS Bullseye रिलीझ झाल्यानंतर OS सोबत येणारे कॅमेरा सॉफ्टवेअर बदलले. त्यामुळे, डीफॉल्टनुसार PiCamera आता काम करत नाही. PiCamera2 नावाचा पर्याय विकसित केला जात आहे, पण तो अद्याप वापरण्यासाठी तयार नाही.

सध्या, PiCamera कार्य करू देण्यासाठी तुम्ही तुमचा Pi लेगसी कॅमेरा मोडमध्ये सेट करू शकता. कॅमेरा सॉकेटदेखील डीफॉल्टनुसार अक्षम असतो, पण लेगसी कॅमेरा सॉफ्टवेअर चालू केल्याने सॉकेट आपोआप सक्षम होते.

1. Pi सुरू करा आणि तो बूट होईपर्यंत थांबा

1. VS Code थेट Pi वर सुरू करा किंवा Remote SSH extension वापरून कनेक्ट करा.

1. टर्मिनलमधून पुढील कमांड्स चालवा:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    यामुळे लेगसी कॅमेरा सॉफ्टवेअर सक्षम करणारी सेटिंग बदलेल, त्यानंतर ती सेटिंग लागू होण्यासाठी Pi रीबूट होईल.

1. Pi रीबूट होईपर्यंत थांबा, त्यानंतर VS Code पुन्हा सुरू करा.

### कार्य - कॅमेरा प्रोग्राम करा

डिव्हाइस प्रोग्राम करा.

1. टर्मिनलमधून, `pi` वापरकर्त्याच्या होम डिरेक्टरीमध्ये `fruit-quality-detector`. एक नवीन फोल्डर तयार करा. या फोल्डरमध्ये `app.py`.

1. ही फाईल तयार करा. हा फोल्डर VS Code मध्ये उघडा

1. कॅमेऱ्याशी संवाद साधण्यासाठी, तुम्ही PiCamera Python लायब्ररी वापरू शकता. ही लायब्ररी इन्स्टॉल करण्यासाठी पुढील कमांड वापरा:

    ```sh
    pip3 install picamera
    ```

1. पुढील कोड तुमच्या `app.py` फाईलमध्ये जोडा:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    या कोडमध्ये आवश्यक असलेल्या काही लायब्ररी इम्पोर्ट केल्या आहेत, त्यात `PiCamera` लायब्ररीचाही समावेश आहे.

1. कॅमेरा सुरू करण्यासाठी याखालील कोड जोडा:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    हा कोड PiCamera ऑब्जेक्ट तयार करतो आणि रिझोल्यूशन 640x480 वर सेट करतो. अधिक उच्च रिझोल्यूशन समर्थित असले तरी (3280x2464 पर्यंत), प्रतिमा वर्गीकरणकर्ता त्यापेक्षा खूपच लहान प्रतिमांवर काम करतो (227x227) म्हणून मोठ्या प्रतिमा कॅप्चर करून पाठवण्याची गरज नाही.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/mr/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    कॅमेरा सुरू होण्यासाठी काही सेकंद लागतात, म्हणून `time.sleep(2)`

1. प्रतिमा बायनरी डेटा म्हणून कॅप्चर करण्यासाठी याखालील कोड जोडा:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    हा कोड बायनरी डेटा साठवण्यासाठी एक `BytesIO` ऑब्जेक्ट तयार करतो. प्रतिमा कॅमेऱ्यातून JPEG फाईल म्हणून वाचली जाते आणि या ऑब्जेक्टमध्ये साठवली जाते. या ऑब्जेक्टमध्ये डेटामधील स्थान जाणून घेण्यासाठी एक स्थान निर्देशक असतो, त्यामुळे आवश्यक असल्यास शेवटी अधिक डेटा लिहिता येतो. म्हणून `image.seek(0)` ही ओळ स्थान पुन्हा सुरुवातीला नेते, जेणेकरून सर्व डेटा नंतर वाचता येईल.

1. याखाली, प्रतिमा फाईलमध्ये साठवण्यासाठी पुढील कोड जोडा:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    हा कोड `image.jpg` नावाची फाईल लेखनासाठी उघडतो, त्यानंतर `BytesIO` ऑब्जेक्टमधील सर्व डेटा वाचून तो फाईलमध्ये लिहितो.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. कॅमेरा एखाद्या वस्तूकडे रोखा आणि हा कोड चालवा.

1. प्रतिमा कॅप्चर होऊन सध्याच्या फोल्डरमध्ये `image.jpg` म्हणून साठवली जाईल. ही फाईल तुम्हाला VS Code एक्सप्लोररमध्ये दिसेल. प्रतिमा पाहण्यासाठी फाईल निवडा. प्रतिमा फिरवण्याची गरज असल्यास, आवश्यकतेनुसार `camera.rotation = 0` ओळ बदला आणि आणखी एक प्रतिमा घ्या.

> 💁 तुम्हाला हा कोड [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) फोल्डरमध्ये मिळेल.

😀 तुमचा कॅमेरा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->