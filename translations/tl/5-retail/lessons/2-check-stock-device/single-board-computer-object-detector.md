# Tawagin ang iyong object detector mula sa iyong IoT device - Virtual IoT Hardware at Raspberry Pi

Kapag na-publish na ang iyong object detector, maaari mo na itong gamitin mula sa iyong IoT device.

## Kopyahin ang proyekto ng image classifier

Ang karamihan sa stock detector mo ay kapareho ng image classifier na ginawa mo sa nakaraang aralin.

### Gawain - kopyahin ang proyekto ng image classifier

1. Gumawa ng folder na tinatawag na `stock-counter` sa iyong computer kung gumagamit ka ng virtual IoT device, o sa iyong Raspberry Pi. Kung gumagamit ka ng virtual IoT device, tiyaking mag-set up ka ng virtual environment.

1. I-set up ang hardware ng camera.

    * Kung gumagamit ka ng Raspberry Pi, kakailanganin mong ikabit ang PiCamera. Maaari mo ring ikabit ang camera sa isang nakapirming posisyon, halimbawa, isabit ang kable sa ibabaw ng kahon o lata, o ikabit ang camera sa kahon gamit ang double-sided tape.
    * Kung gumagamit ka ng virtual IoT device, kakailanganin mong i-install ang CounterFit at ang CounterFit PyCamera shim. Kung gagamit ka ng mga still image, kumuha ng ilang larawang hindi pa nakita ng iyong object detector. Kung gagamit ka ng web cam, tiyaking nakapuwesto ito sa paraang makikita nito ang stock na iyong tutukuyin.

1. Ulitin ang mga hakbang mula sa [aralin 2 ng proyekto sa pagmamanupaktura](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) upang kumuha ng mga larawan mula sa camera.

1. Ulitin ang mga hakbang mula sa [aralin 2 ng proyekto sa pagmamanupaktura](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) upang tawagin ang image classifier. Gagamitin muli ang karamihan sa code na ito para tumukoy ng mga object.

## Palitan ang code mula sa classifier para maging image detector

Halos kapareho ng code para tumukoy ng mga object ang code na ginamit mo sa pagkaklasipika ng mga larawan. Ang pangunahing pagkakaiba ay ang paraang tinatawag sa Custom Vision SDK at ang mga resulta ng tawag.

### Gawain - palitan ang code mula sa classifier para maging image detector

1. Tanggalin ang tatlong linya ng code na nagkaklasipika sa larawan at nagpoproseso ng mga hula:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Alisin ang tatlong linyang ito.

1. Idagdag ang sumusunod na code para tumukoy ng mga object sa larawan:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Tinatawag ng code na ito ang `detect_image` na paraan sa predictor upang patakbuhin ang object detector. Pagkatapos, kinokolekta nito ang lahat ng hulang lampas sa itinakdang threshold ng posibilidad at inililimbag ang mga ito sa console.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Patakbuhin ang code na ito upang kumuha ng larawan, ipadala ito sa object detector, at ilimbag ang mga natukoy na object. Kung gumagamit ka ng virtual IoT device, tiyaking may angkop na larawang nakatakda sa CounterFit, o napili ang aming web cam. Kung gumagamit ka ng Raspberry Pi, tiyaking nakaturo ang camera sa mga object sa istante.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Maaaring kailanganin mong ayusin ang `threshold` sa angkop na halaga para sa iyong mga larawan.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/tl/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Makikita mo ang code na ito sa folder na [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) o [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) folder.

😀 Nagtagumpay ang iyong programa para sa pagbibilang ng stock!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->