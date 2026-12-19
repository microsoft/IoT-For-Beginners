# உங்கள் IoT சாதனத்திலிருந்து இருப்புச் சரக்கைக் கணக்கிடுதல் - மெய்நிகர் IoT வன்பொருள் மற்றும் Raspberry Pi

கணிப்புகளையும் அவற்றின் எல்லைப் பெட்டிகளையும் இணைத்துப் பயன்படுத்தி, படத்தில் உள்ள இருப்புச் சரக்கைக் கணக்கிடலாம்

## எல்லைப் பெட்டிகளைக் காட்டுதல்

பிழைத்திருத்தத்திற்கு உதவும் படியாக, எல்லைப் பெட்டிகளை அச்சிடுவது மட்டுமல்லாமல், படம் எடுக்கப்பட்டபோது வட்டில் சேமிக்கப்பட்ட படத்திலும் அவற்றை வரையலாம்.

### பணி - எல்லைப் பெட்டிகளை அச்சிடுதல்

1. உறுதிசெய்யவும், `stock-counter` திட்டம் VS Code-இல் திறந்திருப்பதையும், மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்தினால் மெய்நிகர் சூழல் செயல்படுத்தப்பட்டிருப்பதையும்.

1. பின்வருமாறு மாற்றவும், `print` அறிக்கையை `for` கன்சோலில் எல்லைப் பெட்டிகளை அச்சிட, பின்வருமாறு சுழற்சியை மாற்றவும்:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. அலமாரியில் உள்ள சில சரக்குகளை நோக்கிக் கேமராவை வைத்து செயலியை இயக்கவும். இடது, மேல், அகலம் மற்றும் உயரம் ஆகிய மதிப்புகள் 0-1 வரம்பில் எல்லைப் பெட்டிகள் கன்சோலில் அச்சிடப்படும்.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### பணி - படத்தில் எல்லைப் பெட்டிகளை வரைதல்

1. Pip தொகுப்பான [Pillow](https://pypi.org/project/Pillow/) படங்களில் வரையப் பயன்படுத்தலாம். பின்வரும் கட்டளையைப் பயன்படுத்தி இதை நிறுவவும்:

    ```sh
    pip3 install pillow
    ```

    மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்தினால், செயல்படுத்தப்பட்ட மெய்நிகர் சூழலுக்குள் இருந்து இதை இயக்குவதை உறுதிசெய்யவும்.

1. பின்வரும் import அறிக்கையை `app.py` கோப்பின் தொடக்கத்தில் சேர்க்கவும்:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    இது படத்தைத் திருத்துவதற்குத் தேவையான குறியீட்டை இறக்குமதி செய்கிறது.

1. பின்வரும் குறியீட்டை `app.py` கோப்பின் இறுதியில் சேர்க்கவும்:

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

    இந்தக் குறியீடு முன்பு சேமிக்கப்பட்ட படத்தைத் திருத்துவதற்காகத் திறக்கிறது. பின்னர் கணிப்புகள் ஒவ்வொன்றிலும் சுழன்று, எல்லைப் பெட்டிகளைப் பெற்று, 0-1 வரையிலான எல்லைப் பெட்டி மதிப்புகளைப் பயன்படுத்தி கீழ் வலது ஆயத்தொலைவைக் கணக்கிடுகிறது. அதன்பின், படத்தின் பொருத்தமான பரிமாணத்தால் பெருக்கி இவை படத்தின் ஆயத்தொலைவுகளாக மாற்றப்படுகின்றன. எடுத்துக்காட்டாக, 600 பிக்சல் அகலமுள்ள படத்தில் இடது மதிப்பு 0.5 என்றால், அது 300 ஆக மாற்றப்படும் (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. அலமாரியில் உள்ள சில சரக்குகளை நோக்கிக் கேமராவை வைத்து செயலியை இயக்கவும். நீங்கள் `image.jpg` கோப்பை VS Code எக்ஸ்ப்ளோரரில் காண்பீர்கள்; எல்லைப் பெட்டிகளைக் காண அதைத் தேர்ந்தெடுக்கலாம்.

    ![ஒவ்வொரு டின்னையும் சுற்றி எல்லைப் பெட்டிகளுடன் 4 தக்காளி விழுது டின்கள்](../../../../../translated_images/ta/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## இருப்புச் சரக்கைக் கணக்கிடுதல்

மேலே காட்டப்பட்டுள்ள படத்தில், எல்லைப் பெட்டிகள் சிறிதளவு ஒன்றுடன் ஒன்று மோதுகின்றன. இந்த மோதல் மிகவும் அதிகமாக இருந்தால், அந்த எல்லைப் பெட்டிகள் ஒரே பொருளைக் குறிக்கக்கூடும். பொருட்களைச் சரியாகக் கணக்கிட, குறிப்பிடத்தக்க அளவு ஒன்றுடன் ஒன்று மோதும் பெட்டிகளைப் புறக்கணிக்க வேண்டும்.

### பணி - ஒன்றுடன் ஒன்று மோதுவதைப் புறக்கணித்து இருப்புச் சரக்கைக் கணக்கிடுதல்

1. Pip தொகுப்பான [Shapely](https://pypi.org/project/Shapely/) வெட்டுப்பகுதியைக் கணக்கிடப் பயன்படுத்தலாம். Raspberry Pi-ஐப் பயன்படுத்தினால், முதலில் ஒரு நூலகச் சார்புநிலையை நிறுவ வேண்டும்:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip தொகுப்பை நிறுவவும்:

    ```sh
    pip3 install shapely
    ```

    மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்தினால், செயல்படுத்தப்பட்ட மெய்நிகர் சூழலுக்குள் இருந்து இதை இயக்குவதை உறுதிசெய்யவும்.

1. பின்வரும் import அறிக்கையை `app.py` கோப்பின் தொடக்கத்தில் சேர்க்கவும்:

    ```python
    from shapely.geometry import Polygon
    ```

    ஒன்றுடன் ஒன்று மோதுவதைக் கணக்கிட பலகோணங்களை உருவாக்கத் தேவையான குறியீட்டை இது இறக்குமதி செய்கிறது.

1. எல்லைப் பெட்டிகளை வரையும் குறியீட்டுக்கு மேலே, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    overlap_threshold = 0.20
    ```

    எல்லைப் பெட்டிகள் ஒரே பொருளாகக் கருதப்படுவதற்கு முன் அனுமதிக்கப்படும் ஒன்றுடன் ஒன்று மோதும் சதவீதத்தை இது வரையறுக்கிறது. 0.20 என்பது 20% மோதலைக் குறிக்கிறது.

1. Shapely-ஐப் பயன்படுத்தி மோதலைக் கணக்கிட, எல்லைப் பெட்டிகளை Shapely பலகோணங்களாக மாற்ற வேண்டும். இதைச் செய்யப் பின்வரும் செயல்பாட்டைச் சேர்க்கவும்:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    இது ஒரு கணிப்பின் எல்லைப் பெட்டியைப் பயன்படுத்தி பலகோணத்தை உருவாக்குகிறது.

1. ஒன்றுடன் ஒன்று மோதும் பொருட்களை நீக்குவதற்கான தர்க்கத்தில், எல்லா எல்லைப் பெட்டிகளையும் ஒப்பிட்டு, ஏதேனும் கணிப்பு ஜோடிகளின் எல்லைப் பெட்டிகள் வரம்பை விட அதிகமாக ஒன்றுடன் ஒன்று மோதினால், அந்தக் கணிப்புகளில் ஒன்றை நீக்குவது அடங்கும். எல்லா கணிப்புகளையும் ஒப்பிட, கணிப்பு 1-ஐ 2, 3, 4 போன்றவற்றுடன் ஒப்பிட்டு, பின்னர் 2-ஐ 3, 4 போன்றவற்றுடன் ஒப்பிட வேண்டும். பின்வரும் குறியீடு இதைச் செய்கிறது:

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

    மோதல், Shapely-இன் `Polygon.intersection` மோதல் உள்ள பலகோணத்தைத் திருப்பியளிக்கும் முறையைப் பயன்படுத்திக் கணக்கிடப்படுகிறது. பின்னர் இந்தப் பலகோணத்திலிருந்து பரப்பளவு கணக்கிடப்படுகிறது. இந்த மோதல் வரம்பு ஒரு நிலையான மதிப்பு அல்ல; இது எல்லைப் பெட்டியின் சதவீதமாக இருக்க வேண்டும். எனவே, மிகச் சிறிய எல்லைப் பெட்டி கண்டறியப்பட்டு, அதன் மோதல் பரப்பளவு அந்தப் பெட்டியின் மோதல் சதவீத வரம்பை மீறாதபடி மோதல் வரம்பு பயன்படுத்தப்படுகிறது. மோதல் இதை மீறினால், கணிப்பு நீக்கப்படுவதற்காகக் குறிக்கப்படுகிறது.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. அலமாரியில் உள்ள சில சரக்குகளை நோக்கிக் கேமராவை வைத்து செயலியை இயக்கவும். வரம்பை மீறும் மோதல்கள் இல்லாத எல்லைப் பெட்டிகளின் எண்ணிக்கையை வெளியீடு காட்டும். கணிப்புகள் புறக்கணிக்கப்படுவதைப் பார்க்க, `overlap_threshold` மதிப்பை மாற்றிப் பாருங்கள்.

> இந்தக் குறியீட்டை நீங்கள் [குறியீடு-எண்ணிக்கை/பை](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) அல்லது [குறியீடு-எண்ணிக்கை/மெய்நிகர்-iot-சாதனம்](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) கோப்புறையில் காணலாம்.

😀 உங்கள் இருப்புச் சரக்குக் கணிப்பான் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->