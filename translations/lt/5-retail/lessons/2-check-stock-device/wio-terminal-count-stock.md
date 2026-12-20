# Apskaičiuokite atsargų kiekį naudodami IoT įrenginį – Wio Terminal

Prognozes ir jų ribojimo langelius galima naudoti atsargoms vaizde suskaičiuoti.

## Atsargų skaičiavimas

![4 pomidorų pastos skardinės, aplink kiekvieną nubrėžtas ribojimo langelis](../../../../../translated_images/lt/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Kaip matyti aukščiau pateiktame vaizde, ribojimo langeliai šiek tiek persidengia. Jei persidengimas būtų daug didesnis, langeliai galėtų žymėti tą patį objektą. Norint teisingai suskaičiuoti objektus, reikia nepaisyti langelių, kurie gerokai persidengia.

### Užduotis – suskaičiuoti atsargas nepaisant persidengimų

1. Atidarykite savo `stock-counter` projektą, jei jis dar neatidarytas.

1. Virš `processPredictions` funkcijos pridėkite šį kodą:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Čia nustatomas leistinas persidengimo procentas, kurį viršijus ribojimo langeliai laikomi žyminčiais tą patį objektą. 0.20 reiškia 20 % persidengimą.

1. Po šiuo kodu, o virš `processPredictions` funkcijos pridėkite šį kodą, kad apskaičiuotumėte dviejų stačiakampių persidengimą:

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

    Šis kodas apibrėžia `Point` struktūrą, skirtą taškams vaizde saugoti, ir `Rect` struktūrą, apibrėžiančią stačiakampį pagal viršutinio kairiojo ir apatinio dešiniojo kampų koordinates. Tada jis apibrėžia `area` funkciją, kuri apskaičiuoja stačiakampio plotą pagal viršutinio kairiojo ir apatinio dešiniojo kampų koordinates.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Po `overlappingArea` funkcija paskelbkite funkciją, kuri ribojimo langelį konvertuoja į `Rect`:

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

    Ji gauna objektų detektoriaus prognozę, iš jos ištraukia ribojimo langelį ir, naudodama jo reikšmes, apibrėžia stačiakampį. Dešinysis kraštas apskaičiuojamas prie kairiojo krašto pridėjus plotį. Apatinis kraštas apskaičiuojamas prie viršutinio krašto pridėjus aukštį.

1. Prognozes reikia palyginti tarpusavyje, o jei dvi prognozės persidengia daugiau, nei leidžia nustatyta riba, vieną iš jų reikia pašalinti. Persidengimo riba nurodoma procentais, todėl ją reikia padauginti iš mažesnio ribojimo langelio ploto ir patikrinti, ar persidengimas viršija nurodytą langelio ploto procentą, o ne viso vaizdo procentą. Pirmiausia ištrinkite `processPredictions` funkcijos turinį.

1. Į tuščią `processPredictions` funkciją įtraukite šį kodą:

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

    Šis kodas paskelbia vektorių, kuriame saugomos nepersidengiančios prognozės. Tada jis pereina per visas prognozes ir pagal ribojimo langelį sukuria `Rect` objektą.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Tada pridėkite šį kodą, kad į nuoseklųjį monitorių būtų siunčiama informacija apie patikrą praėjusias prognozes:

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

    Šis kodas pereina per patikrą praėjusias prognozes ir išveda jų informaciją į nuoseklųjį monitorių.

1. Po šiuo kodu pridėkite kodą, kuris į nuoseklųjį monitorių išveda suskaičiuotų objektų skaičių:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Tada šią informaciją būtų galima siųsti IoT paslaugai, kad ji įspėtų, jei atsargų kiekis mažas.

1. Įkelkite ir paleiskite savo kodą. Nukreipkite kamerą į lentynoje esančius objektus ir paspauskite mygtuką C. Pabandykite pakeisti `overlap_threshold` reikšmę ir pažiūrėkite, kurios prognozės bus ignoruojamos.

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

> 💁 Šį kodą rasite aplanke [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Jūsų atsargų skaičiavimo programa veikia!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->