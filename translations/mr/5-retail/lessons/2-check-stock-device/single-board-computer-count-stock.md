# तुमच्या IoT डिव्हाइसवरून साठ्याची मोजणी करा - आभासी IoT हार्डवेअर आणि Raspberry Pi

अंदाज आणि त्यांच्या बाउंडिंग बॉक्सच्या संयोजनाचा वापर प्रतिमेतील साठ्याची मोजणी करण्यासाठी करता येतो

## बाउंडिंग बॉक्स दाखवा

डीबगिंगसाठी उपयुक्त पायरी म्हणून, तुम्ही केवळ बाउंडिंग बॉक्स प्रिंट करू शकत नाही, तर प्रतिमा कॅप्चर केल्यावर डिस्कवर लिहिलेल्या प्रतिमेवर ते काढूही शकता.

### कार्य - बाउंडिंग बॉक्स प्रिंट करा

1. खात्री करा की `stock-counter` प्रकल्प VS Code मध्ये उघडा आहे आणि तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास आभासी वातावरण सक्रिय केले आहे.

1. बदला `print` विधान `for` लूपमधील पुढील विधान वापरून बाउंडिंग बॉक्स कन्सोलवर प्रिंट करा:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. कॅमेरा शेल्फवरील काही साठ्याकडे रोखून ॲप चालवा. बाउंडिंग बॉक्स डावीकडील, वरच्या, रुंदीच्या आणि उंचीच्या 0-1 मधील मूल्यांसह कन्सोलवर प्रिंट केले जातील.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### कार्य - प्रतिमेवर बाउंडिंग बॉक्स काढा

1. Pip पॅकेज [Pillow](https://pypi.org/project/Pillow/) प्रतिमांवर चित्र काढण्यासाठी वापरता येते. पुढील कमांड वापरून हे इन्स्टॉल करा:

    ```sh
    pip3 install pillow
    ```

    तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास, हे सक्रिय केलेल्या आभासी वातावरणातून चालवण्याची खात्री करा.

1. पुढील import विधान फाइलच्या सुरुवातीला जोडा `app.py` फाइल:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    यामुळे प्रतिमा संपादित करण्यासाठी आवश्यक कोड इम्पोर्ट होतो.

1. पुढील कोड फाइलच्या शेवटी जोडा `app.py` फाइल:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    हा कोड आधी संपादनासाठी सेव्ह केलेली प्रतिमा उघडतो. त्यानंतर तो अंदाजांमधून लूप करून बाउंडिंग बॉक्स मिळवतो आणि 0-1 मधील बाउंडिंग बॉक्स मूल्यांचा वापर करून खालच्या उजव्या कोपऱ्याचे निर्देशांक मोजतो. त्यानंतर प्रतिमेच्या संबंधित परिमाणाने गुणाकार करून त्यांचे प्रतिमेतील निर्देशांकांमध्ये रूपांतर केले जाते. उदाहरणार्थ, 600 पिक्सेल रुंदीच्या प्रतिमेवर डावीकडील मूल्य 0.5 असल्यास, त्याचे रूपांतर 300 मध्ये होईल (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. कॅमेरा शेल्फवरील काही साठ्याकडे रोखून ॲप चालवा. तुम्हाला `image.jpg` फाइल VS Code एक्सप्लोररमध्ये दिसेल आणि बाउंडिंग बॉक्स पाहण्यासाठी तुम्ही ती निवडू शकाल.

    ![प्रत्येक डब्याभोवती बाउंडिंग बॉक्स असलेले टोमॅटो पेस्टचे 4 डबे](../../../../../translated_images/mr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## साठ्याची मोजणी करा

वर दाखवलेल्या प्रतिमेत बाउंडिंग बॉक्स थोडेसे एकमेकांवर आलेले आहेत. हे आच्छादन खूप मोठे असल्यास, बाउंडिंग बॉक्स एकाच वस्तूचे संकेत देत असू शकतात. वस्तूंची योग्य मोजणी करण्यासाठी, लक्षणीय आच्छादन असलेल्या बॉक्सकडे दुर्लक्ष करणे आवश्यक आहे.

### कार्य - आच्छादनाकडे दुर्लक्ष करून साठ्याची मोजणी करा

1. Pip पॅकेज [Shapely](https://pypi.org/project/Shapely/) छेदाची गणना करण्यासाठी वापरता येते. तुम्ही Raspberry Pi वापरत असल्यास, आधी लायब्ररीची अवलंबित्वे इन्स्टॉल करावी लागतील:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip पॅकेज इन्स्टॉल करा:

    ```sh
    pip3 install shapely
    ```

    तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास, हे सक्रिय केलेल्या आभासी वातावरणातून चालवण्याची खात्री करा.

1. पुढील import विधान फाइलच्या सुरुवातीला जोडा `app.py` फाइल:

    ```python
    from shapely.geometry import Polygon
    ```

    यामुळे आच्छादनाची गणना करण्यासाठी बहुभुज तयार करण्यासाठी आवश्यक कोड इम्पोर्ट होतो.

1. बाउंडिंग बॉक्स काढणाऱ्या कोडच्या आधी, पुढील कोड जोडा:

    ```python
    overlap_threshold = 0.20
    ```

    बाउंडिंग बॉक्स एकाच वस्तूचे आहेत असे मानण्यापूर्वी किती टक्के आच्छादन अनुमत आहे, हे यामध्ये निश्चित केले आहे. 0.20 म्हणजे 20% आच्छादन.

1. Shapely वापरून आच्छादनाची गणना करण्यासाठी, बाउंडिंग बॉक्सचे Shapely बहुभुजांमध्ये रूपांतर करणे आवश्यक आहे. हे करण्यासाठी पुढील फंक्शन जोडा:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    यामुळे अंदाजाच्या बाउंडिंग बॉक्सचा वापर करून बहुभुज तयार होतो.

1. एकमेकांवर आलेल्या वस्तू काढून टाकण्याच्या प्रक्रियेत सर्व बाउंडिंग बॉक्सची तुलना केली जाते. अंदाजांच्या कोणत्याही जोडीचे बाउंडिंग बॉक्स निर्धारित मर्यादेपेक्षा जास्त एकमेकांवर आले असल्यास, एका अंदाजाला हटवले जाते. सर्व अंदाजांची तुलना करण्यासाठी, अंदाज 1 ची तुलना 2, 3, 4 इत्यादींशी केली जाते; त्यानंतर 2 ची तुलना 3, 4 इत्यादींशी केली जाते. पुढील कोड हे करतो:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    आच्छादनाची गणना Shapely `Polygon.intersection` पद्धतीचा वापर करून केली जाते; ही पद्धत आच्छादन असलेला बहुभुज परत करते. त्यानंतर या बहुभुजाचे क्षेत्रफळ मोजले जाते. आच्छादनाची ही मर्यादा निरपेक्ष मूल्य नसून बाउंडिंग बॉक्सच्या टक्केवारीनुसार असणे आवश्यक आहे. म्हणून सर्वात लहान बाउंडिंग बॉक्स शोधला जातो आणि त्या बॉक्सच्या ठरावीक टक्केवारीच्या मर्यादेत राहण्यासाठी आच्छादनाचे क्षेत्रफळ किती असू शकते, हे मोजण्यासाठी आच्छादनाची मर्यादा वापरली जाते. आच्छादन यापेक्षा जास्त असल्यास, तो अंदाज हटवण्यासाठी चिन्हांकित केला जातो.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. कॅमेरा शेल्फवरील काही साठ्याकडे रोखून ॲप चालवा. मर्यादेपेक्षा जास्त आच्छादन नसलेल्या बाउंडिंग बॉक्सची संख्या आउटपुटमध्ये दिसेल. अंदाजांकडे दुर्लक्ष होताना पाहण्यासाठी `overlap_threshold` मूल्य बदलून पाहा.

> 💁 हा कोड तुम्हाला येथे सापडेल: [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) किंवा [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) फोल्डरमध्ये.

😀 तुमचा साठा मोजणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->