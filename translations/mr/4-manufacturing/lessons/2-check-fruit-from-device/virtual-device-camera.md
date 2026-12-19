# प्रतिमा कॅप्चर करा - आभासी IoT हार्डवेअर

या धड्याच्या भागात, तुम्ही तुमच्या आभासी IoT डिव्हाइसमध्ये कॅमेरा सेन्सर जोडाल आणि त्यातून प्रतिमा वाचाल.

## हार्डवेअर

आभासी IoT डिव्हाइस सिम्युलेटेड कॅमेरा वापरेल, जो फाइलमधील किंवा तुमच्या वेबकॅममधील प्रतिमा पाठवतो.

### CounterFit मध्ये कॅमेरा जोडा

आभासी कॅमेरा वापरण्यासाठी, तुम्हाला CounterFit अॅपमध्ये तो जोडावा लागेल

#### कार्य - CounterFit मध्ये कॅमेरा जोडा

CounterFit अॅपमध्ये कॅमेरा जोडा.

1. तुमच्या संगणकावर नावाच्या फोल्डरमध्ये नवीन Python अॅप तयार करा `fruit-quality-detector` नावाची एकच फाइल ठेवून `app.py` आणि Python आभासी वातावरण तयार करून त्यात CounterFit pip पॅकेजेस जोडा.

    > ⚠️ तुम्ही आवश्यक असल्यास [धडा 1 मधील CounterFit Python प्रकल्प तयार करणे आणि सेट अप करण्याच्या सूचना पाहू शकता](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. कॅमेरा सेन्सर्सशी संवाद साधू शकणारा CounterFit shim स्थापित करण्यासाठी आणखी एक Pip पॅकेज इन्स्टॉल करा, जे काही [Picamera Pip पॅकेजचे](https://pypi.org/project/picamera/)अनुकरण करते. आभासी वातावरण सक्रिय असलेल्या टर्मिनलमधूनच हे इन्स्टॉल करत असल्याची खात्री करा.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. CounterFit वेब अॅप चालू असल्याची खात्री करा

1. कॅमेरा तयार करा:

    1. मधील *सेन्सर तयार करा* पेटीत, *सेन्सर्स* पटलातील *सेन्सर प्रकार* पेटी उघडा आणि *कॅमेरा*.

    1. असे *नाव* ठेवा `Picamera`

    1. कॅमेरा तयार करण्यासाठी **जोडा** बटण निवडा

    ![कॅमेरा सेटिंग्ज](../../../../../translated_images/mr/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    कॅमेरा तयार होईल आणि सेन्सर्सच्या यादीत दिसेल.

    ![तयार केलेला कॅमेरा](../../../../../translated_images/mr/counterfit-camera.001ec52194c8ee5d.webp)

## कॅमेरा प्रोग्राम करा

आता आभासी IoT डिव्हाइसला आभासी कॅमेरा वापरण्यासाठी प्रोग्राम करता येईल.

### कार्य - कॅमेरा प्रोग्राम करा

डिव्हाइस प्रोग्राम करा.

1. खात्री करा की `fruit-quality-detector` अॅप VS Code मध्ये उघडे आहे

1. उघडा `app.py` फाइल

1. अॅपला CounterFit शी जोडण्यासाठी खालील कोडच्या सुरुवातीला जोडा: `app.py` खालील कोड जोडा:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. तुमच्या `app.py` फाइलमध्ये:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    हा कोड आवश्यक असलेल्या काही लायब्ररी इम्पोर्ट करतो, त्यात `PiCamera` क्लासचा समावेश आहे, जी counterfit_shims_picamera लायब्ररीमधील आहे.

1. कॅमेरा सुरू करण्यासाठी याखालील कोड जोडा:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    हा कोड PiCamera ऑब्जेक्ट तयार करतो आणि रिझोल्यूशन 640x480 वर सेट करतो. याहून जास्त रिझोल्यूशन समर्थित असले तरी, प्रतिमा वर्गीकारक खूपच लहान प्रतिमांवर कार्य करतो (227x227) त्यामुळे मोठ्या प्रतिमा कॅप्चर करून पाठवण्याची गरज नाही.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. प्रतिमा बायनरी डेटाच्या स्वरूपात कॅप्चर करण्यासाठी याखालील कोड जोडा:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    हा कोड `BytesIO` बायनरी डेटा साठवण्यासाठी ऑब्जेक्ट तयार करतो. प्रतिमा कॅमेरामधून JPEG फाइल म्हणून वाचली जाते आणि या ऑब्जेक्टमध्ये साठवली जाते. डेटामध्ये सध्या कुठे आहोत हे जाणून घेण्यासाठी या ऑब्जेक्टमध्ये स्थान निर्देशक असतो, त्यामुळे गरज पडल्यास शेवटी आणखी डेटा लिहिता येतो. म्हणून `image.seek(0)` ही ओळ स्थान पुन्हा सुरुवातीला नेते, जेणेकरून नंतर सर्व डेटा वाचता येईल.

1. यानंतर, प्रतिमा फाइलमध्ये जतन करण्यासाठी खालील कोड जोडा:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    हा कोड नावाची फाइल लेखनासाठी उघडतो `image.jpg` आणि त्यानंतर `BytesIO` ऑब्जेक्टमधील सर्व डेटा वाचून फाइलमध्ये लिहितो.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFit मधील कॅमेरा कोणती प्रतिमा कॅप्चर करेल ते कॉन्फिगर करा. तुम्ही *स्रोत* असा *फाइल*, ठेवून प्रतिमा फाइल अपलोड करू शकता, किंवा *स्रोत* असा *वेबकॅम*, ठेवू शकता आणि प्रतिमा तुमच्या वेबकॅममधून कॅप्चर केल्या जातील. चित्र निवडल्यानंतर किंवा वेबकॅम निवडल्यानंतर **सेट** बटण निवडण्याची खात्री करा.

    ![प्रतिमा स्रोत म्हणून फाइल निवडलेला CounterFit, तसेच वेबकॅम स्रोत निवडलेला असून त्याच्या पूर्वदृश्यात केळे धरलेली व्यक्ती दिसत आहे](../../../../../translated_images/mr/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. प्रतिमा कॅप्चर करून `image.jpg` सध्याच्या फोल्डरमध्ये जतन केली जाईल. ही फाइल तुम्हाला VS Code एक्सप्लोररमध्ये दिसेल. प्रतिमा पाहण्यासाठी फाइल निवडा. तिला फिरवण्याची गरज असल्यास, `camera.rotation = 0` ओळ आवश्यकतेनुसार बदला आणि आणखी एक चित्र घ्या.

> 💁 तुम्हाला हा कोड [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) फोल्डरमध्ये मिळेल.

😀 तुमचा कॅमेरा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->