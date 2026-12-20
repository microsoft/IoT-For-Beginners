# നിങ്ങളുടെ IoT ഉപകരണത്തിൽ നിന്നുള്ള സ്റ്റോക്ക് എണ്ണുക - Virtual IoT Hardware, Raspberry Pi

പ്രവചനങ്ങളും അവയുടെ ബൗണ്ടിംഗ് ബോക്സുകളും സംയോജിപ്പിച്ച് ഒരു ചിത്രത്തിലെ സ്റ്റോക്ക് എണ്ണാം

## ബൗണ്ടിംഗ് ബോക്സുകൾ കാണിക്കുക

ഡീബഗ്ഗിംഗിന് സഹായകമായ ഒരു ഘട്ടമെന്ന നിലയിൽ, ബൗണ്ടിംഗ് ബോക്സുകൾ പ്രിന്റ് ചെയ്യുക മാത്രമല്ല, ചിത്രം പകർത്തിയപ്പോൾ ഡിസ്കിൽ സേവ് ചെയ്ത ചിത്രത്തിൽ അവ വരയ്ക്കുകയും ചെയ്യാം.

### ടാസ്ക് - ബൗണ്ടിംഗ് ബോക്സുകൾ പ്രിന്റ് ചെയ്യുക

1. ഉറപ്പാക്കുക `stock-counter` പ്രോജക്റ്റ് VS Code-ൽ തുറന്നിട്ടുണ്ടെന്നും, നിങ്ങൾ ഒരു വെർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ വെർച്വൽ എൻവയോൺമെന്റ് സജീവമാക്കിയിട്ടുണ്ടെന്നും.

1. മാറ്റുക `print` പ്രസ്താവന `for` ബൗണ്ടിംഗ് ബോക്സുകൾ കൺസോളിൽ പ്രിന്റ് ചെയ്യാൻ ലൂപ്പിനെ താഴെപ്പറയുന്ന രീതിയിലാക്കുക:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. ഷെൽഫിലുള്ള ഏതെങ്കിലും സ്റ്റോക്കിലേക്ക് ക്യാമറ ചൂണ്ടി ആപ്പ് പ്രവർത്തിപ്പിക്കുക. 0-1 പരിധിയിലുള്ള ഇടത്, മുകൾഭാഗം, വീതി, ഉയരം എന്നീ മൂല്യങ്ങളോടുകൂടിയ ബൗണ്ടിംഗ് ബോക്സുകൾ കൺസോളിൽ പ്രിന്റ് ചെയ്യും.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### ടാസ്ക് - ചിത്രത്തിൽ ബൗണ്ടിംഗ് ബോക്സുകൾ വരയ്ക്കുക

1. Pip പാക്കേജ് [Pillow](https://pypi.org/project/Pillow/) ചിത്രങ്ങളിൽ വരയ്ക്കാൻ ഉപയോഗിക്കാം. താഴെപ്പറയുന്ന കമാൻഡ് ഉപയോഗിച്ച് ഇത് ഇൻസ്റ്റാൾ ചെയ്യുക:

    ```sh
    pip3 install pillow
    ```

    നിങ്ങൾ വെർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, സജീവമാക്കിയ വെർച്വൽ എൻവയോൺമെന്റിനുള്ളിൽ നിന്നാണ് ഇത് പ്രവർത്തിപ്പിക്കുന്നതെന്ന് ഉറപ്പാക്കുക.

1. ഇനിപ്പറയുന്ന import പ്രസ്താവന ചേർക്കുക `app.py` ഫയലിന്റെ മുകളിൽ:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    ചിത്രം എഡിറ്റ് ചെയ്യാൻ ആവശ്യമായ കോഡ് ഇത് ഇറക്കുമതി ചെയ്യുന്നു.

1. ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക `app.py` ഫയലിന്റെ അവസാനം:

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

    ഈ കോഡ് എഡിറ്റിംഗിനായി നേരത്തെ സേവ് ചെയ്ത ചിത്രം തുറക്കുന്നു. തുടർന്ന് പ്രവചനങ്ങളിലൂടെ ലൂപ്പ് ചെയ്ത് ബൗണ്ടിംഗ് ബോക്സുകൾ എടുക്കുകയും, 0-1 പരിധിയിലുള്ള ബൗണ്ടിംഗ് ബോക്സ് മൂല്യങ്ങൾ ഉപയോഗിച്ച് താഴെ-വലത് കോർഡിനേറ്റ് കണക്കാക്കുകയും ചെയ്യുന്നു. ശേഷം ചിത്രത്തിന്റെ അനുബന്ധ അളവുകൊണ്ട് ഗുണിച്ച് ഇവ ചിത്രത്തിന്റെ കോർഡിനേറ്റുകളാക്കി മാറ്റുന്നു. ഉദാഹരണത്തിന്, 600 പിക്സൽ വീതിയുള്ള ഒരു ചിത്രത്തിൽ ഇടത് മൂല്യം 0.5 ആണെങ്കിൽ, അത് 300 ആയി മാറും (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. ഷെൽഫിലുള്ള ഏതെങ്കിലും സ്റ്റോക്കിലേക്ക് ക്യാമറ ചൂണ്ടി ആപ്പ് പ്രവർത്തിപ്പിക്കുക. നിങ്ങൾക്ക് കാണാനാകും `image.jpg` VS Code എക്സ്പ്ലോററിലെ ഫയൽ; അത് തിരഞ്ഞെടുത്ത് ബൗണ്ടിംഗ് ബോക്സുകൾ കാണാം.

    ![ഓരോ കാനിനും ചുറ്റും ബൗണ്ടിംഗ് ബോക്സുകളുള്ള 4 തക്കാളി പേസ്റ്റ് കാനുകൾ](../../../../../translated_images/ml/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## സ്റ്റോക്ക് എണ്ണുക

മുകളിൽ കാണിച്ചിരിക്കുന്ന ചിത്രത്തിൽ, ബൗണ്ടിംഗ് ബോക്സുകൾക്കിടയിൽ ചെറിയൊരു ഓവർലാപ്പുണ്ട്. ഈ ഓവർലാപ്പ് വളരെ വലുതായിരുന്നെങ്കിൽ, ബൗണ്ടിംഗ് ബോക്സുകൾ ഒരേ വസ്തുവിനെയാണ് സൂചിപ്പിക്കുന്നതാകാം. വസ്തുക്കൾ ശരിയായി എണ്ണാൻ, കാര്യമായ ഓവർലാപ്പുള്ള ബോക്സുകൾ അവഗണിക്കണം.

### ടാസ്ക് - ഓവർലാപ്പ് അവഗണിച്ച് സ്റ്റോക്ക് എണ്ണുക

1. Pip പാക്കേജ് [Shapely](https://pypi.org/project/Shapely/) ഇന്റർസെക്ഷൻ കണക്കാക്കാൻ ഉപയോഗിക്കാം. നിങ്ങൾ Raspberry Pi ആണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, ആദ്യം ഒരു ലൈബ്രറി ഡിപൻഡൻസി ഇൻസ്റ്റാൾ ചെയ്യണം:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip പാക്കേജ് ഇൻസ്റ്റാൾ ചെയ്യുക:

    ```sh
    pip3 install shapely
    ```

    നിങ്ങൾ വെർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, സജീവമാക്കിയ വെർച്വൽ എൻവയോൺമെന്റിനുള്ളിൽ നിന്നാണ് ഇത് പ്രവർത്തിപ്പിക്കുന്നതെന്ന് ഉറപ്പാക്കുക.

1. ഇനിപ്പറയുന്ന import പ്രസ്താവന ചേർക്കുക `app.py` ഫയലിന്റെ മുകളിൽ:

    ```python
    from shapely.geometry import Polygon
    ```

    ഓവർലാപ്പ് കണക്കാക്കാൻ പോളിഗണുകൾ സൃഷ്ടിക്കുന്നതിനാവശ്യമായ കോഡ് ഇത് ഇറക്കുമതി ചെയ്യുന്നു.

1. ബൗണ്ടിംഗ് ബോക്സുകൾ വരയ്ക്കുന്ന കോഡിന് മുകളിൽ, ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    overlap_threshold = 0.20
    ```

    ബൗണ്ടിംഗ് ബോക്സുകൾ ഒരേ വസ്തുവായി കണക്കാക്കുന്നതിന് മുമ്പ് അനുവദിക്കുന്ന ഓവർലാപ്പ് ശതമാനം ഇത് നിർവചിക്കുന്നു. 0.20 എന്നത് 20% ഓവർലാപ്പ് നിർവചിക്കുന്നു.

1. Shapely ഉപയോഗിച്ച് ഓവർലാപ്പ് കണക്കാക്കാൻ, ബൗണ്ടിംഗ് ബോക്സുകളെ Shapely പോളിഗണുകളാക്കി മാറ്റണം. ഇത് ചെയ്യാൻ ഇനിപ്പറയുന്ന ഫംഗ്ഷൻ ചേർക്കുക:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    ഒരു പ്രവചനത്തിന്റെ ബൗണ്ടിംഗ് ബോക്സ് ഉപയോഗിച്ച് ഇത് ഒരു പോളിഗൺ സൃഷ്ടിക്കുന്നു.

1. ഓവർലാപ്പ് ചെയ്യുന്ന വസ്തുക്കൾ നീക്കം ചെയ്യാനുള്ള ലോജിക്കിൽ എല്ലാ ബൗണ്ടിംഗ് ബോക്സുകളും താരതമ്യം ചെയ്യുകയും, ഏതെങ്കിലും പ്രവചന ജോഡികളുടെ ബൗണ്ടിംഗ് ബോക്സുകൾ നിശ്ചിത പരിധിയിലധികം ഓവർലാപ്പ് ചെയ്യുന്നുണ്ടെങ്കിൽ, പ്രവചനങ്ങളിൽ ഒന്ന് നീക്കം ചെയ്യുകയും ചെയ്യുന്നു. എല്ലാ പ്രവചനങ്ങളും താരതമ്യം ചെയ്യാൻ, പ്രവചനം 1-നെ 2, 3, 4 എന്നിവയുമായി താരതമ്യം ചെയ്യുക; തുടർന്ന് 2-നെ 3, 4 എന്നിവയുമായി താരതമ്യം ചെയ്യുക, അങ്ങനെ തുടരുക. ഇനിപ്പറയുന്ന കോഡ് ഇത് ചെയ്യുന്നു:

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

    ഓവർലാപ്പ് കണക്കാക്കുന്നത് Shapely-യുടെ `Polygon.intersection` ഓവർലാപ്പുള്ള ഒരു പോളിഗൺ തിരികെ നൽകുന്ന മെത്തഡ് ഉപയോഗിച്ചാണ്. തുടർന്ന് ഈ പോളിഗണിൽ നിന്ന് വിസ്തീർണം കണക്കാക്കുന്നു. ഈ ഓവർലാപ്പ് പരിധി ഒരു കേവല മൂല്യമല്ല; അത് ബൗണ്ടിംഗ് ബോക്സിന്റെ ശതമാനമായിരിക്കണം. അതിനാൽ ഏറ്റവും ചെറിയ ബൗണ്ടിംഗ് ബോക്സ് കണ്ടെത്തി, ഏറ്റവും ചെറിയ ബൗണ്ടിംഗ് ബോക്സിന്റെ ഓവർലാപ്പ് പരിധി ശതമാനമായി കവിയാതിരിക്കാൻ ഓവർലാപ്പിന്റെ അനുവദനീയമായ വിസ്തീർണം കണക്കാക്കുന്നു. ഓവർലാപ്പ് ഇതിലധികമായാൽ, പ്രവചനം നീക്കം ചെയ്യാനായി അടയാളപ്പെടുത്തുന്നു.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ഷെൽഫിലുള്ള ഏതെങ്കിലും സ്റ്റോക്കിലേക്ക് ക്യാമറ ചൂണ്ടി ആപ്പ് പ്രവർത്തിപ്പിക്കുക. പരിധി കവിയുന്ന ഓവർലാപ്പുകളില്ലാത്ത ബൗണ്ടിംഗ് ബോക്സുകളുടെ എണ്ണം ഔട്ട്പുട്ട് സൂചിപ്പിക്കും. പ്രവചനങ്ങൾ അവഗണിക്കപ്പെടുന്നത് കാണാൻ `overlap_threshold` മൂല്യം മാറ്റിനോക്കുക.

> ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകും [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) അല്ലെങ്കിൽ [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ സ്റ്റോക്ക് കൗണ്ടർ പ്രോഗ്രാം വിജയകരമായി പൂർത്തിയായി!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->