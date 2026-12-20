# Bilangin ang stock mula sa iyong IoT device - Virtual IoT Hardware at Raspberry Pi

Magagamit ang kombinasyon ng mga prediksyon at ng mga kahon ng hangganan ng mga ito upang bilangin ang stock sa isang larawan

## Ipakita ang mga kahon ng hangganan

Bilang kapaki-pakinabang na hakbang sa pag-debug, hindi mo lang maaaring ipakita ang mga kahon ng hangganan, maaari mo ring iguhit ang mga ito sa larawang isinulat sa disk noong kinunan ang larawan.

### Gawain - ipakita ang mga kahon ng hangganan

1. Tiyaking bukas ang `stock-counter` proyekto sa VS Code, at aktibo ang virtual environment kung gumagamit ka ng virtual IoT device.

1. Palitan ang `print` pahayag sa `for` loop ng sumusunod upang ipakita ang mga kahon ng hangganan sa console:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Patakbuhin ang app habang nakaturo ang camera sa stock sa isang istante. Ipapakita sa console ang mga kahon ng hangganan, kasama ang mga value ng kaliwa, itaas, lapad, at taas mula 0–1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Gawain - iguhit ang mga kahon ng hangganan sa larawan

1. Magagamit ang Pip package na [Pillow](https://pypi.org/project/Pillow/) upang gumuhit sa mga larawan. I-install ito gamit ang sumusunod na command:

    ```sh
    pip3 install pillow
    ```

    Kung gumagamit ka ng virtual IoT device, tiyaking patakbuhin ito mula sa loob ng aktibong virtual environment.

1. Idagdag ang sumusunod na pahayag na import sa itaas ng `app.py` file:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Ini-import nito ang code na kailangan upang baguhin ang larawan.

1. Idagdag ang sumusunod na code sa dulo ng `app.py` file:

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

    Binubuksan ng code na ito para baguhin ang larawang na-save kanina. Pagkatapos, iniikot nito ang mga prediksyon upang kunin ang mga kahon ng hangganan, at kinakalkula ang koordinat ng kanang ibaba gamit ang mga value ng kahon ng hangganan mula 0–1. Kino-convert ang mga ito bilang mga koordinat sa larawan sa pamamagitan ng pagpaparami sa naaangkop na dimensyon ng larawan. Halimbawa, kung 0.5 ang value sa kaliwa sa larawang may lapad na 600 pixel, magiging 300 ito (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Patakbuhin ang app habang nakaturo ang camera sa stock sa isang istante. Makikita mo ang `image.jpg` file sa VS Code explorer, at mapipili mo ito upang makita ang mga kahon ng hangganan.

    ![4 na lata ng tomato paste na may mga kahon ng hangganan sa paligid ng bawat lata](../../../../../translated_images/tl/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Bilangin ang stock

Sa larawang ipinakita sa itaas, bahagyang nag-o-overlap ang mga kahon ng hangganan. Kung mas malaki ang overlap na ito, maaaring tumukoy ang mga kahon ng hangganan sa iisang bagay. Upang mabilang nang tama ang mga bagay, kailangan mong balewalain ang mga kahong may malaking overlap.

### Gawain - bilangin ang stock nang hindi isinasaalang-alang ang overlap

1. Magagamit ang Pip package na [Shapely](https://pypi.org/project/Shapely/) upang kalkulahin ang intersection. Kung gumagamit ka ng Raspberry Pi, kailangan mo munang mag-install ng dependency ng library:

    ```sh
    sudo apt install libgeos-dev
    ```

1. I-install ang Shapely Pip package:

    ```sh
    pip3 install shapely
    ```

    Kung gumagamit ka ng virtual IoT device, tiyaking patakbuhin ito mula sa loob ng aktibong virtual environment.

1. Idagdag ang sumusunod na pahayag na import sa itaas ng `app.py` file:

    ```python
    from shapely.geometry import Polygon
    ```

    Ini-import nito ang code na kailangan upang gumawa ng mga polygon at kalkulahin ang overlap.

1. Idagdag ang sumusunod na code bago ang code na gumuguhit sa mga kahon ng hangganan:

    ```python
    overlap_threshold = 0.20
    ```

    Tinutukoy nito ang porsiyento ng overlap na pinapayagan bago ituring na iisang bagay ang mga kahon ng hangganan. Ang 0.20 ay nangangahulugang 20% na overlap.

1. Upang kalkulahin ang overlap gamit ang Shapely, kailangang i-convert ang mga kahon ng hangganan bilang mga Shapely polygon. Idagdag ang sumusunod na function upang gawin ito:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Gumagawa ito ng polygon gamit ang kahon ng hangganan ng isang prediksyon.

1. Kabilang sa lohika para mag-alis ng mga bagay na nag-o-overlap ang paghahambing sa lahat ng kahon ng hangganan at, kung may mga pares ng prediksyon na ang mga kahon ng hangganan ay nag-o-overlap nang higit sa itinakdang hangganan, pag-aalis sa isa sa mga prediksyon. Upang maikumpara ang lahat ng prediksyon, ikumpara ang prediksyon 1 sa 2, 3, 4, at iba pa, pagkatapos ay ang 2 sa 3, 4, at iba pa. Ginagawa ito ng sumusunod na code:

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

    Kinakalkula ang overlap gamit ang Shapely `Polygon.intersection` method na nagbabalik ng polygon na naglalaman ng overlap. Pagkatapos, kinakalkula ang area mula sa polygon na ito. Hindi absolute value ang hangganan ng overlap na ito; dapat itong maging porsiyento ng kahon ng hangganan. Kaya hinahanap ang pinakamaliit na kahon ng hangganan, at ginagamit ang hangganan ng overlap upang kalkulahin kung gaano kalaki ang maaaring maging area ng overlap nang hindi lumalampas sa porsiyento ng overlap na itinakda para sa pinakamaliit na kahon ng hangganan. Kung lumampas dito ang overlap, mamarkahan ang prediksyon para alisin.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Patakbuhin ang app habang nakaturo ang camera sa stock sa isang istante. Ipapakita sa output ang bilang ng mga kahon ng hangganan na walang overlap na lampas sa itinakdang hangganan. Subukang baguhin ang value na `overlap_threshold` upang makita kung aling mga prediksyon ang hindi isinasama.

> 💁 Makikita mo ang code na ito sa folder na [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) o [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Tagumpay ang iyong programa sa pagbibilang ng stock!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->