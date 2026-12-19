# तपाईंको IoT उपकरणबाट स्टक गणना गर्नुहोस् - भर्चुअल IoT हार्डवेयर र Raspberry Pi

भविष्यवाणीहरू र तिनका बाउन्डिङ बक्सहरूको संयोजन प्रयोग गरेर तस्बिरमा रहेको स्टक गणना गर्न सकिन्छ

## बाउन्डिङ बक्सहरू देखाउनुहोस्

डिबग गर्न सहयोगी चरणका रूपमा, तपाईंले बाउन्डिङ बक्सहरू प्रिन्ट मात्र होइन, तस्बिर खिच्दा डिस्कमा लेखिएको तस्बिरमा तिनलाई कोर्न पनि सक्नुहुन्छ।

### कार्य - बाउन्डिङ बक्सहरू प्रिन्ट गर्नुहोस्

1. यो सुनिश्चित गर्नुहोस् कि `stock-counter` प्रोजेक्ट VS Code मा खुला छ, र यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने भर्चुअल वातावरण सक्रिय छ।

1. लाई परिवर्तन गर्नुहोस् `print` वाक्यांशलाई `for` कन्सोलमा बाउन्डिङ बक्सहरू प्रिन्ट गर्न तलअनुसारको लूपमा:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. क्यामेरालाई शेल्फमा राखिएको केही स्टकतर्फ देखाएर एप चलाउनुहोस्। बायाँ, माथि, चौडाइ र उचाइका ० देखि १ सम्मका मानसहित बाउन्डिङ बक्सहरू कन्सोलमा प्रिन्ट हुनेछन्।

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### कार्य - तस्बिरमा बाउन्डिङ बक्सहरू कोर्नुहोस्

1. Pip प्याकेज [Pillow](https://pypi.org/project/Pillow/) तस्बिरहरूमा चित्र कोर्न प्रयोग गर्न सकिन्छ। यसलाई निम्न आदेशद्वारा स्थापना गर्नुहोस्:

    ```sh
    pip3 install pillow
    ```

    यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, यसलाई सक्रिय गरिएको भर्चुअल वातावरणभित्रबाट चलाउनुहोस्।

1. तलको import कथनको सुरुतिर थप्नुहोस् `app.py` फाइल:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    यसले तस्बिर सम्पादन गर्न आवश्यक कोड आयात गर्छ।

1. तलको कोडको अन्त्यमा थप्नुहोस् `app.py` फाइल:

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

    यो कोडले पहिले सम्पादनका लागि सुरक्षित गरिएको तस्बिर खोल्छ। त्यसपछि यसले भविष्यवाणीहरूमा लूप चलाएर बाउन्डिङ बक्सहरू लिन्छ, र ० देखि १ सम्मका बाउन्डिङ बक्स मानहरू प्रयोग गरी तल-दायाँ निर्देशाङ्क गणना गर्छ। त्यसपछि तस्बिरको सम्बन्धित आयामले गुणा गरेर यी मानहरूलाई तस्बिरका निर्देशाङ्कमा रूपान्तरण गरिन्छ। उदाहरणका लागि, ६०० पिक्सेल चौडाइ भएको तस्बिरमा बायाँको मान ०.५ भएमा, यो ३०० मा रूपान्तरण हुन्छ (०.५ x ६०० = ३००).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. क्यामेरालाई शेल्फमा राखिएको केही स्टकतर्फ देखाएर एप चलाउनुहोस्। तपाईंले `image.jpg` फाइल VS Code एक्सप्लोररमा देख्नुहुनेछ, र बाउन्डिङ बक्सहरू हेर्न त्यसलाई चयन गर्न सक्नुहुनेछ।

    ![प्रत्येक क्यान वरिपरि बाउन्डिङ बक्सहरू भएका टमाटरको पेस्टका ४ वटा क्यान](../../../../../translated_images/ne/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## स्टक गणना गर्नुहोस्

माथि देखाइएको तस्बिरमा बाउन्डिङ बक्सहरू थोरै ओभरल्याप भएका छन्। यदि यो ओभरल्याप धेरै ठूलो भएको भए, बाउन्डिङ बक्सहरूले एउटै वस्तुलाई सङ्केत गर्न सक्थे। वस्तुहरू सही रूपमा गणना गर्न, उल्लेख्य रूपमा ओभरल्याप भएका बक्सहरूलाई बेवास्ता गर्नुपर्छ।

### कार्य - ओभरल्याप बेवास्ता गरेर स्टक गणना गर्नुहोस्

1. Pip प्याकेज [Shapely](https://pypi.org/project/Shapely/) प्रतिच्छेदन गणना गर्न प्रयोग गर्न सकिन्छ। यदि तपाईं Raspberry Pi प्रयोग गर्दै हुनुहुन्छ भने, पहिले एउटा लाइब्रेरी निर्भरता स्थापना गर्नुपर्नेछ:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip प्याकेज स्थापना गर्नुहोस्:

    ```sh
    pip3 install shapely
    ```

    यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, यसलाई सक्रिय गरिएको भर्चुअल वातावरणभित्रबाट चलाउनुहोस्।

1. तलको import कथनको सुरुतिर थप्नुहोस् `app.py` फाइल:

    ```python
    from shapely.geometry import Polygon
    ```

    यसले ओभरल्याप गणना गर्न बहुभुजहरू बनाउने आवश्यक कोड आयात गर्छ।

1. बाउन्डिङ बक्सहरू कोर्ने कोडभन्दा माथि निम्न कोड थप्नुहोस्:

    ```python
    overlap_threshold = 0.20
    ```

    यसले बाउन्डिङ बक्सहरूलाई एउटै वस्तु मान्नुअघि अनुमति दिइने ओभरल्यापको प्रतिशत परिभाषित गर्छ। ०.२० ले २०% ओभरल्याप जनाउँछ।

1. Shapely प्रयोग गरेर ओभरल्याप गणना गर्न, बाउन्डिङ बक्सहरूलाई Shapely बहुभुजमा रूपान्तरण गर्नुपर्छ। यसका लागि निम्न प्रकार्य थप्नुहोस्:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    यसले भविष्यवाणीको बाउन्डिङ बक्स प्रयोग गरेर बहुभुज बनाउँछ।

1. ओभरल्याप भएका वस्तुहरू हटाउने तर्कमा सबै बाउन्डिङ बक्सहरूको तुलना गरिन्छ। यदि कुनै पनि दुई भविष्यवाणीका बाउन्डिङ बक्सहरू तोकिएको सीमाभन्दा बढी ओभरल्याप भएमा, एउटा भविष्यवाणी मेटाइन्छ। सबै भविष्यवाणीहरूको तुलना गर्न, भविष्यवाणी १ लाई २, ३, ४ आदि सँग तुलना गर्नुहोस्, त्यसपछि २ लाई ३, ४ आदि सँग तुलना गर्नुहोस्। निम्न कोडले यो काम गर्छ:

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

    ओभरल्याप Shapely को `Polygon.intersection` विधि प्रयोग गरेर गणना गरिन्छ, जसले ओभरल्याप भएको बहुभुज फर्काउँछ। त्यसपछि यस बहुभुजबाट क्षेत्रफल गणना गरिन्छ। यो ओभरल्याप सीमा निरपेक्ष मान होइन; यो बाउन्डिङ बक्सको प्रतिशत हुनुपर्छ। त्यसैले सबैभन्दा सानो बाउन्डिङ बक्स पत्ता लगाइन्छ, र सबैभन्दा सानो बाउन्डिङ बक्सको ओभरल्याप प्रतिशत सीमा ननाघ्ने क्षेत्रफल कति हुन सक्छ भनेर गणना गर्न ओभरल्याप सीमा प्रयोग गरिन्छ। ओभरल्याप यसभन्दा बढी भएमा, भविष्यवाणी मेटाउनका लागि चिन्ह लगाइन्छ।

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. क्यामेरालाई शेल्फमा राखिएको केही स्टकतर्फ देखाएर एप चलाउनुहोस्। नतिजाले तोकिएको सीमाभन्दा बढी ओभरल्याप नभएका बाउन्डिङ बक्सहरूको सङ्ख्या देखाउनेछ। भविष्यवाणीहरू बेवास्ता गरिएको हेर्न `overlap_threshold` मान परिवर्तन गरेर हेर्नुहोस्।

> तपाईंले यो कोड [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) वा [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको स्टक गणना गर्ने प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->