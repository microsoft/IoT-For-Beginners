# अपने IoT डिवाइस से स्टॉक गिनें - वर्चुअल IoT हार्डवेयर और Raspberry Pi

पूर्वानुमानों और उनके बाउंडिंग बॉक्स को मिलाकर किसी छवि में स्टॉक की गिनती की जा सकती है

## बाउंडिंग बॉक्स दिखाएँ

डीबगिंग के लिए एक उपयोगी कदम के तौर पर, आप न केवल बाउंडिंग बॉक्स प्रिंट कर सकते हैं, बल्कि उन्हें उस छवि पर भी बना सकते हैं जिसे छवि कैप्चर करते समय डिस्क पर लिखा गया था।

### कार्य - बाउंडिंग बॉक्स प्रिंट करें

1. सुनिश्चित करें कि `stock-counter` प्रोजेक्ट VS Code में खुला हो और, यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो वर्चुअल एनवायरनमेंट सक्रिय हो।

1. बदलें `print` कथन को `for` लूप में निम्नलिखित से, ताकि बाउंडिंग बॉक्स कंसोल पर प्रिंट हों:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. ऐप चलाएँ और कैमरे को किसी शेल्फ़ पर रखे स्टॉक की ओर करें। बाउंडिंग बॉक्स कंसोल पर प्रिंट होंगे, जिनमें बाएँ, ऊपर, चौड़ाई और ऊँचाई के मान 0-1 के बीच होंगे।

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### कार्य - छवि पर बाउंडिंग बॉक्स बनाएँ

1. Pip पैकेज [Pillow](https://pypi.org/project/Pillow/) का उपयोग छवियों पर चित्र बनाने के लिए किया जा सकता है। इसे निम्नलिखित कमांड से इंस्टॉल करें:

    ```sh
    pip3 install pillow
    ```

    यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो इसे सक्रिय वर्चुअल एनवायरनमेंट के भीतर से चलाना सुनिश्चित करें।

1. निम्नलिखित import कथन `app.py` फ़ाइल के शीर्ष पर जोड़ें:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    यह छवि को संपादित करने के लिए आवश्यक कोड इंपोर्ट करता है।

1. निम्नलिखित कोड `app.py` फ़ाइल के अंत में जोड़ें:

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

    यह कोड पहले से सहेजी गई छवि को संपादन के लिए खोलता है। फिर यह पूर्वानुमानों पर लूप चलाकर बाउंडिंग बॉक्स प्राप्त करता है और बाउंडिंग बॉक्स के 0-1 मानों का उपयोग करके निचले दाएँ निर्देशांक की गणना करता है। फिर इन्हें छवि के संबंधित आयाम से गुणा करके छवि के निर्देशांकों में बदला जाता है। उदाहरण के लिए, यदि 600 पिक्सेल चौड़ी छवि में बायाँ मान 0.5 हो, तो यह 300 में बदल जाएगा (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. ऐप चलाएँ और कैमरे को किसी शेल्फ़ पर रखे स्टॉक की ओर करें। आपको VS Code एक्सप्लोरर में `image.jpg` फ़ाइल दिखेगी, और आप उसे चुनकर बाउंडिंग बॉक्स देख सकेंगे।

    ![चार टमाटर पेस्ट के डिब्बे, प्रत्येक डिब्बे के चारों ओर बाउंडिंग बॉक्स](../../../../../translated_images/hi/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## स्टॉक की गिनती करें

ऊपर दिखाई गई छवि में बाउंडिंग बॉक्स थोड़े-से एक-दूसरे पर चढ़े हुए हैं। यदि यह ओवरलैप बहुत अधिक होता, तो बाउंडिंग बॉक्स एक ही वस्तु का संकेत दे सकते थे। वस्तुओं की सही गिनती करने के लिए, आपको उन बॉक्स को अनदेखा करना होगा जिनमें काफ़ी ओवरलैप हो।

### कार्य - ओवरलैप को अनदेखा करके स्टॉक की गिनती करें

1. Pip पैकेज [Shapely](https://pypi.org/project/Shapely/) का उपयोग प्रतिच्छेदन की गणना के लिए किया जा सकता है। यदि आप Raspberry Pi का उपयोग कर रहे हैं, तो आपको पहले लाइब्रेरी की एक निर्भरता इंस्टॉल करनी होगी:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip पैकेज इंस्टॉल करें:

    ```sh
    pip3 install shapely
    ```

    यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो इसे सक्रिय वर्चुअल एनवायरनमेंट के भीतर से चलाना सुनिश्चित करें।

1. निम्नलिखित import कथन `app.py` फ़ाइल के शीर्ष पर जोड़ें:

    ```python
    from shapely.geometry import Polygon
    ```

    यह ओवरलैप की गणना के लिए बहुभुज बनाने हेतु आवश्यक कोड इंपोर्ट करता है।

1. बाउंडिंग बॉक्स बनाने वाले कोड के ऊपर, निम्नलिखित कोड जोड़ें:

    ```python
    overlap_threshold = 0.20
    ```

    यह ओवरलैप का वह प्रतिशत तय करता है जिसकी अनुमति होगी, इससे पहले कि बाउंडिंग बॉक्स को एक ही वस्तु माना जाए। 0.20 का अर्थ है 20% ओवरलैप।

1. Shapely का उपयोग करके ओवरलैप की गणना करने के लिए, बाउंडिंग बॉक्स को Shapely बहुभुजों में बदलना होगा। ऐसा करने के लिए निम्नलिखित फ़ंक्शन जोड़ें:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    यह किसी पूर्वानुमान के बाउंडिंग बॉक्स का उपयोग करके एक बहुभुज बनाता है।

1. ओवरलैप होती वस्तुओं को हटाने के तर्क में सभी बाउंडिंग बॉक्स की तुलना करना और यदि पूर्वानुमानों के किसी जोड़े के बाउंडिंग बॉक्स तय सीमा से अधिक ओवरलैप हों, तो उनमें से एक पूर्वानुमान हटाना शामिल है। सभी पूर्वानुमानों की तुलना करने के लिए, पूर्वानुमान 1 की तुलना 2, 3, 4 आदि से करें, फिर 2 की तुलना 3, 4 आदि से करें। निम्नलिखित कोड ऐसा करता है:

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

    ओवरलैप की गणना Shapely की `Polygon.intersection` विधि का उपयोग करके की जाती है, जो ओवरलैप वाला बहुभुज लौटाती है। फिर इस बहुभुज से क्षेत्रफल की गणना की जाती है। ओवरलैप की यह सीमा कोई निरपेक्ष मान नहीं है, बल्कि बाउंडिंग बॉक्स का प्रतिशत होनी चाहिए। इसलिए सबसे छोटा बाउंडिंग बॉक्स खोजा जाता है और ओवरलैप की सीमा का उपयोग यह गणना करने के लिए किया जाता है कि सबसे छोटे बाउंडिंग बॉक्स के ओवरलैप प्रतिशत की सीमा से अधिक न होने के लिए ओवरलैप का क्षेत्रफल कितना हो सकता है। यदि ओवरलैप इससे अधिक हो, तो पूर्वानुमान को हटाने के लिए चिह्नित किया जाता है।

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ऐप चलाएँ और कैमरे को किसी शेल्फ़ पर रखे स्टॉक की ओर करें। आउटपुट में उन बाउंडिंग बॉक्स की संख्या दिखाई देगी जिनका ओवरलैप तय सीमा से अधिक नहीं है। `overlap_threshold` मान को बदलकर देखें कि कौन-से पूर्वानुमान अनदेखे किए जाते हैं।

> 💁 यह कोड आपको [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) या [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) फ़ोल्डर में मिलेगा।

😀 आपका स्टॉक काउंटर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->