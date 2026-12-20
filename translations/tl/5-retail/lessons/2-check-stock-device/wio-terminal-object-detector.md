# Tawagin ang iyong object detector mula sa IoT device mo - Wio Terminal

Kapag na-publish na ang iyong object detector, magagamit na ito mula sa IoT device mo.

## Kopyahin ang proyekto ng image classifier

Karamihan sa stock detector mo ay kapareho ng image classifier na ginawa mo sa nakaraang aralin.

### Gawain - kopyahin ang proyekto ng image classifier

1. Ikonekta ang iyong ArduCam sa Wio Terminal mo, ayon sa mga hakbang sa [aralin 2 ng proyekto sa pagmamanupaktura](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Maaari mo ring ikabit ang camera sa isang nakapirming posisyon, halimbawa, isabit ang kable sa ibabaw ng kahon o lata, o ikabit ang camera sa kahon gamit ang double-sided tape.

1. Gumawa ng bagong proyekto ng Wio Terminal gamit ang PlatformIO. Pangalanan ang proyektong ito na `stock-counter`.

1. Ulitin ang mga hakbang mula sa [aralin 2 ng proyekto sa pagmamanupaktura](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) para kumuha ng mga larawan mula sa camera.

1. Ulitin ang mga hakbang mula sa [aralin 2 ng proyekto sa pagmamanupaktura](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) para tawagin ang image classifier. Karamihan sa code na ito ay muling gagamitin sa pag-detect ng mga object.

## Palitan ang code mula sa classifier tungo sa image detector

Halos kapareho ng code para mag-detect ng mga object ang code na ginamit mo sa pag-classify ng mga larawan. Ang pangunahing pagkakaiba ay ang URL na tinatawag, na nakuha mo mula sa Custom Vision, at ang mga resulta ng pagtawag dito.

### Gawain - palitan ang code mula sa classifier tungo sa image detector

1. Idagdag ang sumusunod na include directive sa itaas ng `main.cpp` file:

    ```cpp
    #include <vector>
    ```

1. Palitan ang pangalan ng `classifyImage` function sa `detectStock`, kapwa ang pangalan ng function at ang pagtawag dito sa `buttonPressed` function.

1. Sa itaas ng `detectStock` function, magdeklara ng threshold para salain ang mga detection na mababa ang posibilidad:

    ```cpp
    const float threshold = 0.3f;
    ```

    Hindi tulad ng image classifier na isang resulta lang ang ibinabalik para sa bawat tag, maraming resulta ang ibinabalik ng object detector, kaya kailangang salain ang mga mababa ang posibilidad.

1. Sa itaas ng `detectStock` function, magdeklara ng function para iproseso ang mga prediction:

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

    Tumatanggap ito ng listahan ng mga prediction at ipinapakita ang mga ito sa serial monitor.

1. Sa `detectStock` function, palitan ang laman ng `for` loop na dumaraan sa mga prediction gamit ang sumusunod:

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

    Dumaraan ito sa mga prediction at inihahambing ang posibilidad sa threshold. Idinaragdag sa isang `list` ang lahat ng prediction na may posibilidad na mas mataas sa threshold at ipinapasa sa `processPredictions` function.

1. I-upload at patakbuhin ang iyong code. Itutok ang camera sa mga object sa istante at pindutin ang C button. Makikita mo ang output sa serial monitor:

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

    > 💁 Maaaring kailanganin mong baguhin ang `threshold` sa angkop na value para sa mga larawan mo.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/tl/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Makikita mo ang code na ito sa folder na [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Matagumpay ang programa mo sa pagbibilang ng stock.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->