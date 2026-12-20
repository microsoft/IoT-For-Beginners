# మీ IoT పరికరం నుంచి స్టాక్‌ను లెక్కించండి - Wio Terminal

అంచనాలు మరియు వాటి బౌండింగ్ బాక్స్‌ల కలయికను ఉపయోగించి చిత్రంలోని స్టాక్‌ను లెక్కించవచ్చు.

## స్టాక్‌ను లెక్కించండి

![ప్రతి డబ్బా చుట్టూ బౌండింగ్ బాక్స్‌లతో ఉన్న 4 టమాటో పేస్ట్ డబ్బాలు](../../../../../translated_images/te/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

పైన చూపిన చిత్రంలో, బౌండింగ్ బాక్స్‌లు కొద్దిగా ఒకదానిపై ఒకటి అతివ్యాప్తి చెందుతున్నాయి. ఈ అతివ్యాప్తి చాలా ఎక్కువగా ఉంటే, బౌండింగ్ బాక్స్‌లు ఒకే వస్తువును సూచిస్తూ ఉండవచ్చు. వస్తువులను సరిగ్గా లెక్కించడానికి, గణనీయమైన అతివ్యాప్తి ఉన్న బాక్స్‌లను విస్మరించాలి.

### పని - అతివ్యాప్తిని విస్మరించి స్టాక్‌ను లెక్కించండి

1. మీ `stock-counter` ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే దాన్ని తెరవండి.

1. దాని `processPredictions` ఫంక్షన్‌కు పైన, ఈ కోడ్‌ను జోడించండి:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    బౌండింగ్ బాక్స్‌లను ఒకే వస్తువుగా పరిగణించే ముందు అనుమతించే అతివ్యాప్తి శాతాన్ని ఇది నిర్వచిస్తుంది. 0.20 అంటే 20% అతివ్యాప్తి.

1. దీనికి దిగువన, మరియు `processPredictions` ఫంక్షన్‌కు పైన, రెండు దీర్ఘచతురస్రాల మధ్య అతివ్యాప్తిని లెక్కించడానికి ఈ కోడ్‌ను జోడించండి:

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

    ఈ కోడ్ ఒక `Point` చిత్రంలోని బిందువులను నిల్వ చేయడానికి struct‌ను, అలాగే ఒక `Rect` ఎగువ ఎడమ మరియు దిగువ కుడి కోఆర్డినేట్‌లను ఉపయోగించి దీర్ఘచతురస్రాన్ని నిర్వచించే struct‌ను నిర్వచిస్తుంది. ఆ తర్వాత, ఎగువ ఎడమ మరియు దిగువ కుడి కోఆర్డినేట్‌ల ఆధారంగా దీర్ఘచతురస్రం వైశాల్యాన్ని లెక్కించే ఒక `area` ఫంక్షన్‌ను నిర్వచిస్తుంది.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. దాని `overlappingArea` ఫంక్షన్‌కు దిగువన, బౌండింగ్ బాక్స్‌ను ఒక `Rect`:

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

    గా మార్చే ఫంక్షన్‌ను ప్రకటించండి. ఇది ఆబ్జెక్ట్ డిటెక్టర్ నుంచి ఒక అంచనాను తీసుకుని, బౌండింగ్ బాక్స్‌ను వెలికితీసి, దీర్ఘచతురస్రాన్ని నిర్వచించడానికి బౌండింగ్ బాక్స్‌లోని విలువలను ఉపయోగిస్తుంది. ఎడమవైపుకు వెడల్పును కలిపి కుడివైపు స్థానాన్ని లెక్కిస్తుంది. పైవైపుకు ఎత్తును కలిపి దిగువ స్థానాన్ని లెక్కిస్తుంది.

1. అంచనాలను పరస్పరం పోల్చాలి. రెండు అంచనాల మధ్య అతివ్యాప్తి పరిమితి కంటే ఎక్కువగా ఉంటే, వాటిలో ఒకదాన్ని తొలగించాలి. అతివ్యాప్తి పరిమితి శాతంగా ఉంటుంది కాబట్టి, మొత్తం చిత్రంలోని ఇచ్చిన శాతాన్ని కాకుండా, బౌండింగ్ బాక్స్‌లోని ఇచ్చిన శాతాన్ని అతివ్యాప్తి మించిందో లేదో తనిఖీ చేయడానికి, దాన్ని అతి చిన్న బౌండింగ్ బాక్స్ పరిమాణంతో గుణించాలి. ముందుగా `processPredictions` ఫంక్షన్‌లోని కంటెంట్‌ను తొలగించండి.

1. ఖాళీగా ఉన్న `processPredictions` ఫంక్షన్‌కు ఈ క్రింది కోడ్‌ను జోడించండి:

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

    ఈ కోడ్, అతివ్యాప్తి లేని అంచనాలను నిల్వ చేయడానికి ఒక వెక్టర్‌ను ప్రకటిస్తుంది. ఆ తర్వాత, అన్ని అంచనాల ద్వారా లూప్ చేస్తూ, బౌండింగ్ బాక్స్ నుంచి ఒక `Rect` ను సృష్టిస్తుంది.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ఆ తర్వాత, ఆమోదం పొందిన అంచనాల వివరాలను సీరియల్ మానిటర్‌కు పంపడానికి ఈ క్రింది కోడ్‌ను జోడించండి:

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

    ఈ కోడ్ ఆమోదం పొందిన అంచనాల ద్వారా లూప్ చేసి, వాటి వివరాలను సీరియల్ మానిటర్‌లో ప్రింట్ చేస్తుంది.

1. దీనికి దిగువన, లెక్కించిన వస్తువుల సంఖ్యను సీరియల్ మానిటర్‌లో ప్రింట్ చేయడానికి కోడ్‌ను జోడించండి:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    స్టాక్ స్థాయిలు తక్కువగా ఉన్నప్పుడు హెచ్చరించడానికి, దీన్ని IoT సేవకు పంపవచ్చు.

1. మీ కోడ్‌ను అప్‌లోడ్ చేసి అమలు చేయండి. కెమెరాను షెల్ఫ్‌లోని వస్తువుల వైపు చూపించి, C బటన్‌ను నొక్కండి. అంచనాలు విస్మరించబడటాన్ని చూడటానికి `overlap_threshold` విలువను మార్చి ప్రయత్నించండి.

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

> ఈ కోడ్‌ను మీరు కనుగొనవచ్చు: [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) ఫోల్డర్‌లో.

😀 మీ స్టాక్ కౌంటర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->