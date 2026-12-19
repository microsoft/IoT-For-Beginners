# Hesabu bidhaa kutoka kwenye kifaa chako cha IoT - Vifaa vya IoT vya Mtandaoni na Raspberry Pi

Mchanganyiko wa utabiri na visanduku vyake vya mipaka unaweza kutumika kuhesabu bidhaa kwenye picha

## Onyesha visanduku vya mipaka

Kama hatua ya kusaidia utatuzi, unaweza si tu kuchapisha visanduku vya mipaka, bali pia kuvichora kwenye picha iliyohifadhiwa kwenye diski wakati picha iliponaswa.

### Kazi - chapisha visanduku vya mipaka

1. Hakikisha kuwa `stock-counter` mradi umefunguliwa katika VS Code, na mazingira pepe yamewashwa ikiwa unatumia kifaa pepe cha IoT.

1. Badilisha `print` kauli katika kitanzi cha `for` kuwa ifuatayo ili kuchapisha visanduku vya mipaka kwenye dashibodi:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Endesha programu huku kamera ikielekezwa kwenye baadhi ya bidhaa kwenye rafu. Visanduku vya mipaka vitachapishwa kwenye dashibodi, vikiwa na thamani za kushoto, juu, upana na urefu kutoka 0 hadi 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Kazi - chora visanduku vya mipaka kwenye picha

1. Kifurushi cha Pip [Pillow](https://pypi.org/project/Pillow/) kinaweza kutumika kuchora kwenye picha. Kisakinishe kwa kutumia amri ifuatayo:

    ```sh
    pip3 install pillow
    ```

    Ikiwa unatumia kifaa pepe cha IoT, hakikisha unaendesha amri hii ukiwa ndani ya mazingira pepe yaliyoamilishwa.

1. Ongeza kauli ifuatayo ya import juu ya `app.py` faili:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Hii huleta msimbo unaohitajika kuhariri picha.

1. Ongeza msimbo ufuatao mwishoni mwa `app.py` faili:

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

    Msimbo huu hufungua picha iliyohifadhiwa awali ili kuihariri. Kisha huzunguka utabiri, kupata visanduku vya mipaka, na kukokotoa koordinati ya kona ya chini kulia kwa kutumia thamani za kisanduku cha mipaka kutoka 0 hadi 1. Kisha hizi hubadilishwa kuwa koordinati za picha kwa kuzidisha kwa kipimo husika cha picha. Kwa mfano, ikiwa thamani ya kushoto ilikuwa 0.5 kwenye picha yenye upana wa pikseli 600, ingebadilishwa kuwa 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Endesha programu huku kamera ikielekezwa kwenye baadhi ya bidhaa kwenye rafu. Utaona faili ya `image.jpg` kwenye kichunguzi cha VS Code, na utaweza kuichagua ili kuona visanduku vya mipaka.

    ![Makopo 4 ya rojo ya nyanya, kila kopo likiwa na kisanduku chake cha mipaka](../../../../../translated_images/sw/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Hesabu bidhaa

Katika picha iliyoonyeshwa hapo juu, visanduku vya mipaka vina mwingiliano mdogo. Ikiwa mwingiliano huu ungekuwa mkubwa zaidi, visanduku hivyo vinaweza kuashiria kitu kilekile. Ili kuhesabu vitu kwa usahihi, unahitaji kupuuza visanduku vyenye mwingiliano mkubwa.

### Kazi - hesabu bidhaa huku ukipuuza mwingiliano

1. Kifurushi cha Pip [Shapely](https://pypi.org/project/Shapely/) kinaweza kutumika kukokotoa sehemu ya makutano. Ikiwa unatumia Raspberry Pi, utahitaji kusakinisha kwanza utegemezi wa maktaba:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Sakinisha kifurushi cha Pip cha Shapely:

    ```sh
    pip3 install shapely
    ```

    Ikiwa unatumia kifaa pepe cha IoT, hakikisha unaendesha amri hii ukiwa ndani ya mazingira pepe yaliyoamilishwa.

1. Ongeza kauli ifuatayo ya import juu ya `app.py` faili:

    ```python
    from shapely.geometry import Polygon
    ```

    Hii huleta msimbo unaohitajika kuunda poligoni za kukokotoa mwingiliano.

1. Juu ya msimbo unaochora visanduku vya mipaka, ongeza msimbo ufuatao:

    ```python
    overlap_threshold = 0.20
    ```

    Hii hufafanua asilimia ya mwingiliano inayoruhusiwa kabla ya visanduku vya mipaka kuchukuliwa kuwa vinaashiria kitu kilekile. 0.20 inafafanua mwingiliano wa 20%.

1. Ili kukokotoa mwingiliano kwa kutumia Shapely, visanduku vya mipaka vinahitaji kubadilishwa kuwa poligoni za Shapely. Ongeza kazi ifuatayo ili kufanya hivyo:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Hii huunda poligoni kwa kutumia kisanduku cha mipaka cha utabiri.

1. Mantiki ya kuondoa vitu vinavyoingiliana inahusisha kulinganisha visanduku vyote vya mipaka na, ikiwa jozi yoyote ya utabiri ina visanduku vya mipaka vinavyoingiliana zaidi ya kizingiti, kufuta mmoja wa utabiri huo. Ili kulinganisha utabiri wote, unalinganisha utabiri wa 1 na wa 2, 3, 4, n.k., kisha wa 2 na wa 3, 4, n.k. Msimbo ufuatao hufanya hivi:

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

    Mwingiliano hukokotolewa kwa kutumia mbinu ya `Polygon.intersection` ya Shapely, ambayo hurejesha poligoni yenye mwingiliano. Kisha eneo hukokotolewa kutoka kwenye poligoni hii. Kizingiti hiki cha mwingiliano si thamani kamili, bali kinahitaji kuwa asilimia ya kisanduku cha mipaka. Kwa hiyo, kisanduku kidogo zaidi cha mipaka hupatikana, na kizingiti cha mwingiliano hutumika kukokotoa eneo ambalo mwingiliano unaweza kuwa nalo bila kuzidi asilimia ya kizingiti cha mwingiliano cha kisanduku hicho kidogo zaidi cha mipaka. Mwingiliano ukizidi kiwango hiki, utabiri huwekewa alama ya kufutwa.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Endesha programu huku kamera ikielekezwa kwenye baadhi ya bidhaa kwenye rafu. Matokeo yataonyesha idadi ya visanduku vya mipaka visivyo na mwingiliano unaozidi kizingiti. Jaribu kurekebisha thamani ya `overlap_threshold` ili kuona utabiri ukipuuzwa.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [msimbo-hesabu/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) au [msimbo-hesabu/kifaa-pepe-cha-iot](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Programu yako ya kuhesabu bidhaa imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->