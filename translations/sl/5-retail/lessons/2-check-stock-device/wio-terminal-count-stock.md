# Preštejte zalogo z napravo IoT – Wio Terminal

Kombinacijo napovedi in njihovih omejitvenih okvirjev lahko uporabite za štetje zaloge na sliki.

## Štetje zaloge

![4 pločevinke paradižnikove mezge, vsaka obdana z omejitvenim okvirjem](../../../../../translated_images/sl/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Na zgornji sliki se omejitveni okvirji rahlo prekrivajo. Če bi bilo prekrivanje veliko večje, bi lahko omejitveni okvirji označevali isti predmet. Za pravilno štetje predmetov morate prezreti okvirje, ki se znatno prekrivajo.

### Naloga – štetje zaloge ob prezrtju prekrivanj

1. Odprite svoj `stock-counter` projekt, če še ni odprt.

1. Nad `processPredictions` funkcijo dodajte naslednjo kodo:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    To določa dovoljeni odstotek prekrivanja, preden se omejitvena okvirja štejeta za isti predmet. Vrednost 0.20 pomeni 20-odstotno prekrivanje.

1. Pod tem in nad `processPredictions` funkcijo dodajte naslednjo kodo za izračun prekrivanja med dvema pravokotnikoma:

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

    Ta koda definira `Point` strukturo za shranjevanje točk na sliki in `Rect` strukturo za določanje pravokotnika z zgornjo levo in spodnjo desno koordinato. Nato definira `area` funkcijo, ki izračuna površino pravokotnika na podlagi zgornje leve in spodnje desne koordinate.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Pod `overlappingArea` funkcijo deklarirajte funkcijo za pretvorbo omejitvenega okvirja v `Rect`:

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

    Ta vzame napoved detektorja predmetov, izvleče omejitveni okvir in uporabi njegove vrednosti za določitev pravokotnika. Desna stran se izračuna kot leva stran plus širina. Spodnja stran se izračuna kot zgornja stran plus višina.

1. Napovedi je treba primerjati med seboj; če se dve napovedi prekrivata za več kot določeni prag, je treba eno od njiju izbrisati. Prag prekrivanja je odstotek, zato ga je treba pomnožiti z velikostjo najmanjšega omejitvenega okvirja, da preverite, ali prekrivanje presega navedeni odstotek omejitvenega okvirja, ne pa navedenega odstotka celotne slike. Začnite tako, da izbrišete vsebino `processPredictions` funkcije.

1. Dodajte naslednje v prazno `processPredictions` funkcijo:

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

    Ta koda deklarira vektor za shranjevanje napovedi, ki se ne prekrivajo. Nato gre skozi vse napovedi in ustvari `Rect` iz omejitvenega okvirja.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Nato dodajte naslednjo kodo za pošiljanje podrobnosti o uspešnih napovedih na serijski monitor:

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

    Ta koda gre skozi uspešne napovedi in njihove podrobnosti izpiše na serijski monitor.

1. Pod tem dodajte kodo za izpis števila preštetih predmetov na serijski monitor:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    To bi lahko nato poslali storitvi IoT, ki bi vas opozorila, če je zaloga majhna.

1. Naložite in zaženite kodo. Usmerite kamero proti predmetom na polici in pritisnite gumb C. Poskusite prilagoditi `overlap_threshold` vrednost, da vidite, katere napovedi bodo prezrte.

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

> To kodo najdete v [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) mapi.

😀 Program za štetje zaloge je bil uspešen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->