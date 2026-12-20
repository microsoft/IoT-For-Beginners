# Numără stocul cu dispozitivul tău IoT – Wio Terminal

Combinația dintre predicții și casetele lor de delimitare poate fi folosită pentru a număra stocul dintr-o imagine.

## Numără stocul

![4 conserve de pastă de tomate, fiecare încadrată de o casetă de delimitare](../../../../../translated_images/ro/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

În imaginea de mai sus, casetele de delimitare se suprapun puțin. Dacă suprapunerea ar fi mult mai mare, casetele ar putea indica același obiect. Pentru a număra corect obiectele, trebuie să ignori casetele care se suprapun semnificativ.

### Sarcină – numără stocul ignorând suprapunerile

1. Deschide `stock-counter` proiectul dacă nu este deja deschis.

1. Deasupra funcției `processPredictions` , adaugă următorul cod:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Acesta definește procentul de suprapunere permis înainte ca dreptunghiurile de delimitare să fie considerate ca indicând același obiect. 0.20 definește o suprapunere de 20%.

1. Mai jos de aceasta și deasupra funcției `processPredictions` , adaugă următorul cod pentru a calcula suprapunerea dintre două dreptunghiuri:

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

    Acest cod definește o `Point` structură pentru a stoca puncte din imagine și o `Rect` structură pentru a defini un dreptunghi folosind coordonatele colțurilor din stânga sus și din dreapta jos. Apoi definește o `area` funcție care calculează aria unui dreptunghi pe baza coordonatelor colțurilor din stânga sus și din dreapta jos.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Sub funcția `overlappingArea` , declară o funcție care convertește o casetă de delimitare într-un `Rect`:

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

    Aceasta preia o predicție de la detectorul de obiecte, extrage caseta de delimitare și folosește valorile acesteia pentru a defini un dreptunghi. Latura dreaptă se calculează adunând lățimea la latura stângă. Latura de jos se calculează adunând înălțimea la latura de sus.

1. Predicțiile trebuie comparate între ele, iar dacă două predicții se suprapun mai mult decât pragul, una dintre ele trebuie ștearsă. Pragul de suprapunere este un procent, așa că trebuie înmulțit cu dimensiunea celei mai mici casete de delimitare pentru a verifica dacă suprapunerea depășește procentul specificat din caseta de delimitare, nu procentul specificat din întreaga imagine. Începe prin a șterge conținutul funcției `processPredictions` .

1. Adaugă următorul cod în funcția goală `processPredictions` :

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

    Acest cod declară un vector în care vor fi stocate predicțiile care nu se suprapun. Apoi parcurge toate predicțiile, creând un `Rect` din caseta de delimitare.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. După aceasta, adaugă următorul cod pentru a trimite detaliile predicțiilor acceptate către monitorul serial:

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

    Acest cod parcurge predicțiile acceptate și le afișează detaliile în monitorul serial.

1. Mai jos de acesta, adaugă cod pentru a afișa numărul obiectelor numărate în monitorul serial:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Apoi, acestea ar putea fi trimise către un serviciu IoT pentru a trimite o alertă dacă nivelul stocului este scăzut.

1. Încarcă și rulează codul. Îndreaptă camera spre obiectele de pe un raft și apasă butonul C. Încearcă să modifici valoarea `overlap_threshold` pentru a vedea ce predicții sunt ignorate.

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

> 💁 Poți găsi acest cod în [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) folder.

😀 Programul tău de numărare a stocului a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->