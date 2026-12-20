# Bilangin ang stock mula sa iyong IoT device - Wio Terminal

Maaaring gamitin ang kombinasyon ng mga prediksyon at ng mga bounding box ng mga ito upang bilangin ang stock sa isang larawan.

## Bilangin ang stock

![4 na lata ng tomato paste na may mga bounding box sa paligid ng bawat lata](../../../../../translated_images/tl/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Sa larawang ipinakita sa itaas, bahagyang nagkakapatong ang mga bounding box. Kung mas malaki ang pagkakapatong na ito, maaaring tumukoy ang mga bounding box sa iisang bagay. Upang mabilang nang tama ang mga bagay, kailangan mong balewalain ang mga kahong malaki ang pagkakapatong.

### Gawain - bilangin ang stock nang hindi isinasaalang-alang ang pagkakapatong

1. Buksan ang iyong `stock-counter` proyekto kung hindi pa ito bukas.

1. Sa itaas ng `processPredictions` function, idagdag ang sumusunod na code:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Tinutukoy nito ang porsiyento ng pagkakapatong na pinapayagan bago ituring na iisang bagay ang mga bounding box. Ang 0.20 ay nangangahulugang 20% na pagkakapatong.

1. Sa ibaba nito, at sa itaas ng `processPredictions` function, idagdag ang sumusunod na code upang kalkulahin ang pagkakapatong ng dalawang parihaba:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    Tinutukoy ng code na ito ang isang `Point` struct para mag-imbak ng mga punto sa larawan, at isang `Rect` struct para tumukoy ng parihaba gamit ang mga koordinat ng kaliwang sulok sa itaas at kanang sulok sa ibaba. Pagkatapos, tinutukoy nito ang isang `area` function na kinakalkula ang lawak ng parihaba mula sa mga koordinat ng kaliwang sulok sa itaas at kanang sulok sa ibaba.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Sa ibaba ng `overlappingArea` function, magdeklara ng function para gawing `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    Kinukuha nito ang isang prediksyon mula sa object detector, kinukuha ang bounding box nito at ginagamit ang mga value sa bounding box upang tumukoy ng parihaba. Kinakalkula ang kanang gilid sa pamamagitan ng pagdaragdag ng lapad sa kaliwang gilid. Kinakalkula ang ibaba sa pamamagitan ng pagdaragdag ng taas sa itaas.

1. Kailangang ihambing ang mga prediksyon sa isa't isa, at kung higit sa threshold ang pagkakapatong ng 2 prediksyon, kailangang burahin ang isa sa mga ito. Porsiyento ang threshold ng pagkakapatong, kaya kailangang imultiplika ito sa laki ng pinakamaliit na bounding box upang matiyak na lampas sa itinakdang porsiyento ng bounding box ang pagkakapatong, hindi sa itinakdang porsiyento ng buong larawan. Magsimula sa pagbura ng laman ng `processPredictions` function.

1. Idagdag ang sumusunod sa walang lamang `processPredictions` function:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    Nagdedeklara ang code na ito ng vector para mag-imbak ng mga prediksyong hindi nagkakapatong. Pagkatapos, iniikutan nito ang lahat ng prediksyon at gumagawa ng `Rect` mula sa bounding box.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Pagkatapos nito, idagdag ang sumusunod na code para magpadala ng mga detalye ng mga pumasa na prediksyon sa serial monitor:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    Iniikutan ng code na ito ang mga pumasa na prediksyon at ipinapakita ang mga detalye ng mga ito sa serial monitor.

1. Sa ibaba nito, magdagdag ng code para ipakita sa serial monitor ang bilang ng mga nabilang na item:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Pagkatapos, maaari itong ipadala sa isang IoT service upang magbigay ng alerto kapag mababa na ang antas ng stock.

1. I-upload at patakbuhin ang iyong code. Itutok ang camera sa mga bagay sa isang estante at pindutin ang C button. Subukang baguhin ang value na `overlap_threshold` upang makita kung aling mga prediksyon ang hindi isasama.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Matagumpay ang iyong programa sa pagbibilang ng stock!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->