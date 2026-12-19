# Laoseisu loendamine IoT-seadmest – Wio Terminal

Ennustuste ja nende piirdekastide kombinatsiooni abil saab pildil olevaid kaupu loendada.

## Laoseisu loendamine

![4 tomatipüreepurki, iga purgi ümber piirdekast](../../../../../translated_images/et/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Ülaloleval pildil kattuvad piirdekastid vähesel määral. Kui kattuvus oleks palju suurem, võiksid piirdekastid tähistada sama objekti. Objektide õigeks loendamiseks tuleb märkimisväärselt kattuvad kastid eirata.

### Ülesanne – loenda laoseisu kattuvust arvestamata

1. Ava `stock-counter` oma projekt, kui see pole juba avatud.

1. Lisa `processPredictions` funktsiooni kohale järgmine kood:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    See määrab kattuvuse lubatud protsendi, mille ületamisel käsitletakse piirdekaste sama objektina. 0.20 tähendab 20% kattuvust.

1. Lisa selle alla ja `processPredictions` funktsiooni kohale järgmine kood kahe ristküliku kattuvuse arvutamiseks:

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

    See kood määratleb `Point` struktuuri pildi punktide salvestamiseks ning `Rect` struktuuri ristküliku määratlemiseks ülemise vasaku ja alumise parema koordinaadi abil. Seejärel määratleb see `area` funktsiooni, mis arvutab ristküliku pindala ülemise vasaku ja alumise parema koordinaadi põhjal.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Deklareeri `overlappingArea` funktsiooni alla funktsioon, mis teisendab piirdekasti tüübiks: `Rect`:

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

    See võtab objektituvastilt ennustuse, eraldab piirdekasti ja kasutab selle väärtusi ristküliku määratlemiseks. Parempoolne külg arvutatakse vasakule küljele laiuse liitmise teel. Alumine külg arvutatakse ülemisele küljele kõrguse liitmise teel.

1. Ennustusi tuleb omavahel võrrelda ja kui kahe ennustuse kattuvus ületab läve, tuleb üks neist kustutada. Kattuvuse lävi on protsent, seega tuleb see korrutada väikseima piirdekasti pindalaga, et kontrollida, kas kattuvus ületab piirdekasti etteantud protsenti, mitte kogu pildi etteantud protsenti. Alusta sisu kustutamisest `processPredictions` funktsioonist.

1. Lisa tühja `processPredictions` funktsiooni järgmine kood:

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

    See kood deklareerib kattumatute ennustuste salvestamiseks vektori. Seejärel läbib see kõik ennustused ja loob `Rect` piirdekasti põhjal.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Seejärel lisa järgmine kood, et saata läbinud ennustuste üksikasjad jadamonitorile:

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

    See kood läbib läbinud ennustused ja prindib nende üksikasjad jadamonitorile.

1. Lisa selle alla kood, mis prindib loendatud esemete arvu jadamonitorile:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Seejärel saaks selle saata IoT-teenusele, et anda märku, kui laoseis on väike.

1. Laadi kood üles ja käivita. Suuna kaamera riiulil olevatele objektidele ning vajuta nuppu C. Proovi muuta `overlap_threshold` väärtust, et näha, milliseid ennustusi eiratakse.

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

> 💁 Selle koodi leiad kaustast [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) kaustast.

😀 Sinu laoseisu loendamise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->