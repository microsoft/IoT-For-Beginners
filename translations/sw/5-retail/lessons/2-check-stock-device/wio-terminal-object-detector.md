# Piga kigunduzi chako cha vitu kutoka kwenye kifaa chako cha IoT - Wio Terminal

Baada ya kuchapisha kigunduzi chako cha vitu, kinaweza kutumiwa kutoka kwenye kifaa chako cha IoT.

## Nakili mradi wa kiainishaji picha

Sehemu kubwa ya kigunduzi chako cha bidhaa inafanana na kiainishaji picha ulichounda katika somo lililopita.

### Kazi - nakili mradi wa kiainishaji picha

1. Unganisha ArduCam yako na Wio Terminal yako, ukifuata hatua kutoka [somo la 2 la mradi wa utengenezaji](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Unaweza pia kutaka kulifunga kamera katika nafasi moja, kwa mfano, kwa kutundika kebo juu ya sanduku au kopo, au kwa kulifunga kamera kwenye sanduku kwa kutumia tepu ya kunata pande zote mbili.

1. Unda mradi mpya kabisa wa Wio Terminal ukitumia PlatformIO. Uite mradi huu `stock-counter`.

1. Rudia hatua kutoka [somo la 2 la mradi wa utengenezaji](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ili kunasa picha kutoka kwenye kamera.

1. Rudia hatua kutoka [somo la 2 la mradi wa utengenezaji](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ili kuita kiainishaji picha. Sehemu kubwa ya msimbo huu itatumika tena kutambua vitu.

## Badilisha msimbo kutoka kiainishaji hadi kigunduzi cha picha

Msimbo uliotumia kuainisha picha unafanana sana na msimbo wa kutambua vitu. Tofauti kuu ni URL inayotumiwa, uliyopata kutoka Custom Vision, na matokeo ya mwito huo.

### Kazi - badilisha msimbo kutoka kiainishaji hadi kigunduzi cha picha

1. Ongeza agizo lifuatalo la include juu ya `main.cpp` faili:

    ```cpp
    #include <vector>
    ```

1. Badilisha jina la `classifyImage` kazi kuwa `detectStock`, jina la kazi na mwito wake ndani ya `buttonPressed` kazi.

1. Juu ya `detectStock` kazi, tangaza kizingiti cha kuchuja utambuzi wowote wenye uwezekano mdogo:

    ```cpp
    const float threshold = 0.3f;
    ```

    Tofauti na kiainishaji picha ambacho hurejesha matokeo moja tu kwa kila lebo, kigunduzi cha vitu hurejesha matokeo mengi, kwa hivyo matokeo yoyote yenye uwezekano mdogo yanahitaji kuchujwa.

1. Juu ya `detectStock` kazi, tangaza kazi ya kuchakata utabiri:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Hii huchukua orodha ya utabiri na kuichapisha kwenye kifuatiliaji cha mfululizo.

1. Katika kazi ya `detectStock` badilisha maudhui ya `for` kitanzi kinachopitia utabiri kwa yafuatayo:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Hii hupitia utabiri, ikilinganisha uwezekano na kizingiti. Utabiri wote wenye uwezekano ulio juu ya kizingiti huongezwa kwenye `list` na kupitishwa kwa `processPredictions` kazi.

1. Pakia na utekeleze msimbo wako. Elekeza kamera kwenye vitu vilivyo kwenye rafu na ubonyeze kitufe cha C. Utaona matokeo kwenye kifuatiliaji cha mfululizo:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Huenda ukahitaji kurekebisha `threshold` kuwa thamani inayofaa kwa picha zako.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sw/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Programu yako ya kuhesabu bidhaa imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->