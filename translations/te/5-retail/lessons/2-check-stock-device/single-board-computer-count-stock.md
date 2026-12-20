# మీ IoT పరికరం నుంచి స్టాక్‌ను లెక్కించండి - వర్చువల్ IoT హార్డ్‌వేర్ మరియు Raspberry Pi

అంచనాలు మరియు వాటి బౌండింగ్ బాక్స్‌ల కలయికను ఉపయోగించి చిత్రంలోని స్టాక్‌ను లెక్కించవచ్చు

## బౌండింగ్ బాక్స్‌లను చూపించండి

డీబగ్గింగ్‌కు ఉపయోగపడే చర్యగా, బౌండింగ్ బాక్స్‌లను ప్రింట్ చేయడమే కాకుండా, చిత్రం తీసినప్పుడు డిస్క్‌లో సేవ్ చేసిన చిత్రంపై వాటిని గీయవచ్చు.

### పని - బౌండింగ్ బాక్స్‌లను ప్రింట్ చేయండి

1. నిర్ధారించండి `stock-counter` ప్రాజెక్ట్ VS Codeలో తెరిచి ఉందని, మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే వర్చువల్ ఎన్విరాన్‌మెంట్ యాక్టివేట్ అయిందని నిర్ధారించండి.

1. మార్చండి `print` స్టేట్‌మెంట్‌ను `for` కింది విధంగా మార్చి, బౌండింగ్ బాక్స్‌లను కన్సోల్‌లో ప్రింట్ చేయండి:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. షెల్ఫ్‌పై ఉన్న స్టాక్ వైపు కెమెరాను చూపిస్తూ యాప్‌ను రన్ చేయండి. బౌండింగ్ బాక్స్‌లు ఎడమ, పై, వెడల్పు మరియు ఎత్తు విలువలతో 0-1 పరిధిలో కన్సోల్‌లో ప్రింట్ అవుతాయి.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### పని - చిత్రంపై బౌండింగ్ బాక్స్‌లను గీయండి

1. Pip ప్యాకేజ్ [Pillow](https://pypi.org/project/Pillow/) చిత్రాలపై గీయడానికి ఉపయోగించవచ్చు. కింది కమాండ్‌తో దీన్ని ఇన్‌స్టాల్ చేయండి:

    ```sh
    pip3 install pillow
    ```

    మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, యాక్టివేట్ చేసిన వర్చువల్ ఎన్విరాన్‌మెంట్‌లోనే దీన్ని రన్ చేయండి.

1. కింది import స్టేట్‌మెంట్‌ను `app.py` ఫైల్‌ పైభాగంలో చేర్చండి:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    ఇది చిత్రాన్ని సవరించడానికి అవసరమైన కోడ్‌ను ఇంపోర్ట్ చేస్తుంది.

1. కింది కోడ్‌ను `app.py` ఫైల్ చివర చేర్చండి:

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

    ఈ కోడ్ ముందుగా సేవ్ చేసిన చిత్రాన్ని సవరణ కోసం తెరుస్తుంది. ఆ తర్వాత ఇది అంచనాలన్నింటిలో లూప్ చేస్తూ బౌండింగ్ బాక్స్‌లను తీసుకుని, 0-1 పరిధిలోని బౌండింగ్ బాక్స్ విలువలను ఉపయోగించి కుడి దిగువ కోఆర్డినేట్‌ను లెక్కిస్తుంది. తరువాత చిత్రంలోని సంబంధిత పరిమాణంతో గుణించడం ద్వారా వీటిని చిత్ర కోఆర్డినేట్‌లుగా మారుస్తుంది. ఉదాహరణకు, 600 పిక్సెల్‌ల వెడల్పు ఉన్న చిత్రంలో ఎడమ విలువ 0.5 అయితే, ఇది 300గా మారుతుంది (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. షెల్ఫ్‌పై ఉన్న స్టాక్ వైపు కెమెరాను చూపిస్తూ యాప్‌ను రన్ చేయండి. మీరు `image.jpg` ఫైల్‌ను VS Code ఎక్స్‌ప్లోరర్‌లో చూస్తారు; దాన్ని ఎంచుకుని బౌండింగ్ బాక్స్‌లను చూడవచ్చు.

    ![ప్రతి డబ్బా చుట్టూ బౌండింగ్ బాక్స్‌లతో ఉన్న 4 టమాటా పేస్ట్ డబ్బాలు](../../../../../translated_images/te/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## స్టాక్‌ను లెక్కించండి

పైన చూపిన చిత్రంలో, బౌండింగ్ బాక్స్‌లు కొద్దిగా ఒకదానిపై మరొకటి ఉన్నాయి. ఈ అతివ్యాప్తి చాలా ఎక్కువగా ఉంటే, బౌండింగ్ బాక్స్‌లు ఒకే వస్తువును సూచిస్తూ ఉండవచ్చు. వస్తువులను సరిగ్గా లెక్కించడానికి, గణనీయమైన అతివ్యాప్తి ఉన్న బాక్స్‌లను పరిగణనలోకి తీసుకోకూడదు.

### పని - అతివ్యాప్తిని పరిగణనలోకి తీసుకోకుండా స్టాక్‌ను లెక్కించండి

1. Pip ప్యాకేజ్ [Shapely](https://pypi.org/project/Shapely/) ఖండనను లెక్కించడానికి ఉపయోగించవచ్చు. మీరు Raspberry Piని ఉపయోగిస్తుంటే, ముందుగా ఒక లైబ్రరీ డిపెండెన్సీని ఇన్‌స్టాల్ చేయాలి:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip ప్యాకేజ్‌ను ఇన్‌స్టాల్ చేయండి:

    ```sh
    pip3 install shapely
    ```

    మీరు వర్చువల్ IoT పరికరాన్ని ఉపయోగిస్తుంటే, యాక్టివేట్ చేసిన వర్చువల్ ఎన్విరాన్‌మెంట్‌లోనే దీన్ని రన్ చేయండి.

1. కింది import స్టేట్‌మెంట్‌ను `app.py` ఫైల్‌ పైభాగంలో చేర్చండి:

    ```python
    from shapely.geometry import Polygon
    ```

    అతివ్యాప్తిని లెక్కించేందుకు పాలిగాన్‌లను సృష్టించడానికి అవసరమైన కోడ్‌ను ఇది ఇంపోర్ట్ చేస్తుంది.

1. బౌండింగ్ బాక్స్‌లను గీసే కోడ్‌కు పైన, కింది కోడ్‌ను చేర్చండి:

    ```python
    overlap_threshold = 0.20
    ```

    బౌండింగ్ బాక్స్‌లు ఒకే వస్తువుగా పరిగణించబడే ముందు అనుమతించగల అతివ్యాప్తి శాతాన్ని ఇది నిర్వచిస్తుంది. 0.20 అంటే 20% అతివ్యాప్తి.

1. Shapelyని ఉపయోగించి అతివ్యాప్తిని లెక్కించడానికి, బౌండింగ్ బాక్స్‌లను Shapely పాలిగాన్‌లుగా మార్చాలి. దీన్ని చేయడానికి కింది ఫంక్షన్‌ను చేర్చండి:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    ఇది ఒక అంచనా యొక్క బౌండింగ్ బాక్స్‌ను ఉపయోగించి పాలిగాన్‌ను సృష్టిస్తుంది.

1. ఒకదానిపై మరొకటి ఉన్న వస్తువులను తొలగించే తర్కంలో, అన్ని బౌండింగ్ బాక్స్‌లను పోల్చి, ఏవైనా అంచనాల జంటల బౌండింగ్ బాక్స్‌లు నిర్ణయించిన పరిమితి కంటే ఎక్కువగా అతివ్యాప్తి అయితే, ఆ అంచనాల్లో ఒకదాన్ని తొలగిస్తారు. అన్ని అంచనాలను పోల్చడానికి, అంచనా 1ను 2, 3, 4 మొదలైన వాటితో పోల్చి, ఆపై 2ను 3, 4 మొదలైన వాటితో పోల్చాలి. కింది కోడ్ ఇదే చేస్తుంది:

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

    అతివ్యాప్తిని Shapely యొక్క `Polygon.intersection` మెథడ్‌తో లెక్కిస్తారు; ఇది అతివ్యాప్తి భాగాన్ని సూచించే పాలిగాన్‌ను అందిస్తుంది. ఆ తర్వాత ఈ పాలిగాన్‌ నుంచి వైశాల్యాన్ని లెక్కిస్తారు. ఈ అతివ్యాప్తి పరిమితి ఒక స్థిర విలువ కాదు; ఇది బౌండింగ్ బాక్స్‌లోని శాతంగా ఉండాలి. అందువల్ల, అతి చిన్న బౌండింగ్ బాక్స్‌ను కనుగొని, దాని అతివ్యాప్తి శాతం పరిమితిని మించకుండా ఉండేందుకు అనుమతించగల వైశాల్యాన్ని లెక్కించడానికి ఈ అతివ్యాప్తి పరిమితిని ఉపయోగిస్తారు. అతివ్యాప్తి దీన్ని మించితే, ఆ అంచనాను తొలగించాల్సిందిగా గుర్తిస్తారు.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. షెల్ఫ్‌పై ఉన్న స్టాక్ వైపు కెమెరాను చూపిస్తూ యాప్‌ను రన్ చేయండి. పరిమితిని మించిన అతివ్యాప్తులు లేని బౌండింగ్ బాక్స్‌ల సంఖ్యను అవుట్‌పుట్ సూచిస్తుంది. అంచనాలు విస్మరించబడుతున్నాయో చూడటానికి `overlap_threshold` విలువను మార్చి ప్రయత్నించండి.

> ఈ కోడ్‌ను మీరు ఇక్కడ కనుగొనవచ్చు: [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) లేదా [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) ఫోల్డర్‌లో.

😀 మీ స్టాక్ లెక్కింపు ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->