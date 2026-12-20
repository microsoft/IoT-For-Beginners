# Počítajte zásoby pomocou zariadenia IoT – Wio Terminal

Kombináciu predikcií a ich ohraničujúcich rámčekov možno použiť na počítanie zásob na obrázku.

## Počítanie zásob

![4 plechovky paradajkového pretlaku, každá s ohraničujúcim rámčekom](../../../../../translated_images/sk/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Na obrázku vyššie sa ohraničujúce rámčeky mierne prekrývajú. Ak by bolo toto prekrytie oveľa väčšie, mohlo by to znamenať, že rámčeky označujú ten istý objekt. Ak chcete objekty počítať správne, musíte ignorovať rámčeky s výrazným prekrytím.

### Úloha – počítanie zásob bez zohľadnenia prekrytia

1. Otvorte svoj `stock-counter` projekt, ak ešte nie je otvorený.

1. Nad `processPredictions` funkciu pridajte nasledujúci kód:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Týmto sa definuje povolené percento prekrytia, pri ktorom sa ohraničujúce rámčeky považujú za označenia toho istého objektu. Hodnota 0.20 označuje prekrytie 20 %.

1. Pod tento kód a nad `processPredictions` funkciu pridajte nasledujúci kód na výpočet prekrytia dvoch obdĺžnikov:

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

    Tento kód definuje štruktúru `Point` na ukladanie bodov na obrázku a štruktúru `Rect` na definovanie obdĺžnika pomocou súradníc ľavého horného a pravého dolného rohu. Potom definuje funkciu `area` na výpočet plochy obdĺžnika zo súradníc ľavého horného a pravého dolného rohu.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Pod `overlappingArea` funkciu deklarujte funkciu na prevod ohraničujúceho rámčeka na `Rect`:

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

    Táto funkcia prevezme predikciu z detektora objektov, extrahuje ohraničujúci rámček a pomocou jeho hodnôt definuje obdĺžnik. Pravá strana sa vypočíta ako súčet ľavej strany a šírky. Spodná strana sa vypočíta ako súčet hornej strany a výšky.

1. Predikcie treba navzájom porovnať a ak sa dve predikcie prekrývajú viac, než povoľuje prahová hodnota, jednu z nich treba odstrániť. Prahová hodnota prekrytia je percentuálna, preto ju treba vynásobiť plochou najmenšieho ohraničujúceho rámčeka, aby sa overilo, či prekrytie presahuje zadané percento plochy rámčeka, a nie zadané percento celého obrázka. Najprv odstráňte obsah `processPredictions` funkcie.

1. Do prázdnej funkcie `processPredictions` pridajte nasledujúci kód:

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

    Tento kód deklaruje vektor na ukladanie predikcií, ktoré sa neprekrývajú. Potom prechádza všetky predikcie a vytvára objekt `Rect` z ohraničujúceho rámčeka.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Potom pridajte nasledujúci kód, ktorý odošle podrobnosti o úspešných predikciách do sériového monitora:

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

    Tento kód prechádza úspešné predikcie a vypisuje ich podrobnosti do sériového monitora.

1. Pod tento kód pridajte kód na vypísanie počtu spočítaných položiek do sériového monitora:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Potom by sa tieto údaje mohli odoslať do služby IoT, ktorá upozorní na nízky stav zásob.

1. Nahrajte a spustite svoj kód. Namierte kameru na objekty na polici a stlačte tlačidlo C. Skúste upraviť hodnotu `overlap_threshold` a sledujte, ktoré predikcie sa ignorujú.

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

> 💁 Tento kód nájdete v priečinku [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Váš program na počítanie zásob úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->