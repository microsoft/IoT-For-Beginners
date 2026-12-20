# Ita kigunduzi chako cha vitu kutoka kwenye kifaa chako cha IoT - Vifaa pepe vya IoT na Raspberry Pi

Baada ya kuchapisha kigunduzi chako cha vitu, unaweza kukitumia kutoka kwenye kifaa chako cha IoT.

## Nakili mradi wa kiainishaji picha

Sehemu kubwa ya kigunduzi chako cha bidhaa zinazohifadhiwa ni sawa na kiainishaji picha ulichounda katika somo lililopita.

### Kazi - nakili mradi wa kiainishaji picha

1. Unda folda inayoitwa `stock-counter` kwenye kompyuta yako ikiwa unatumia kifaa pepe cha IoT, au kwenye Raspberry Pi yako. Ikiwa unatumia kifaa pepe cha IoT, hakikisha umeweka mazingira pepe.

1. Sanidi maunzi ya kamera.

    * Ikiwa unatumia Raspberry Pi, utahitaji kusakinisha PiCamera. Unaweza pia kutaka kuweka kamera katika sehemu isiyobadilika, kwa mfano, kwa kuning'iniza kebo juu ya kisanduku au kopo, au kwa kufunga kamera kwenye kisanduku kwa kutumia mkanda wa kunata wa pande mbili.
    * Ikiwa unatumia kifaa pepe cha IoT, utahitaji kusakinisha CounterFit na shim ya CounterFit PyCamera. Ikiwa utatumia picha tuli, piga baadhi ya picha ambazo kigunduzi chako cha vitu bado hakijaziona. Ikiwa utatumia kamera ya wavuti, hakikisha imewekwa mahali ambapo inaweza kuona bidhaa zinazohifadhiwa unazotaka kugundua.

1. Rudia hatua kutoka [somo la 2 la mradi wa utengenezaji](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ili kupiga picha kutoka kwenye kamera.

1. Rudia hatua kutoka [somo la 2 la mradi wa utengenezaji](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ili kutumia kiainishaji picha. Sehemu kubwa ya msimbo huu itatumika tena kugundua vitu.

## Badilisha msimbo kutoka kiainishaji hadi kigunduzi picha

Msimbo uliotumia kuainisha picha unafanana sana na msimbo wa kugundua vitu. Tofauti kuu ni mbinu inayoitwa kwenye SDK ya Custom Vision, na matokeo ya mwito huo.

### Kazi - badilisha msimbo kutoka kiainishaji hadi kigunduzi picha

1. Futa mistari mitatu ya msimbo inayoweka picha katika aina na kuchakata utabiri:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ondoa mistari hii mitatu.

1. Ongeza msimbo ufuatao ili kugundua vitu kwenye picha:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Msimbo huu huita `detect_image` mbinu kwenye kitangulizi ili kuendesha kigunduzi cha vitu. Kisha hukusanya utabiri wote wenye uwezekano ulio juu ya kiwango cha chini, na kuuchapisha kwenye dashibodi.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Endesha msimbo huu ili kupiga picha, kuituma kwa kigunduzi cha vitu, na kuchapisha vitu vilivyogunduliwa. Ikiwa unatumia kifaa pepe cha IoT, hakikisha umeweka picha inayofaa kwenye CounterFit, au kwamba kamera yetu ya wavuti imechaguliwa. Ikiwa unatumia Raspberry Pi, hakikisha kamera yako inaelekezwa kwenye vitu vilivyo kwenye rafu.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Huenda ukahitaji kurekebisha `threshold` iwe thamani inayofaa kwa picha zako.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sw/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) au [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Programu yako ya kuhesabu bidhaa zilizohifadhiwa imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->