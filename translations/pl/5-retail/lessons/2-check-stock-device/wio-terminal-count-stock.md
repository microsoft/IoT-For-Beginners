# Zliczaj zapasy za pomocą urządzenia IoT — Wio Terminal

Połączenie predykcji i ich ramek ograniczających można wykorzystać do zliczania zapasów na obrazie.

## Zliczanie zapasów

![4 puszki koncentratu pomidorowego, każda otoczona ramką ograniczającą](../../../../../translated_images/pl/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Na powyższym obrazie ramki ograniczające nieznacznie na siebie zachodzą. Gdyby ich część wspólna była znacznie większa, mogłoby to oznaczać, że wskazują ten sam obiekt. Aby poprawnie zliczyć obiekty, należy ignorować ramki, które w znacznym stopniu na siebie zachodzą.

### Zadanie — zliczanie zapasów z pominięciem nakładających się ramek

1. Otwórz swój `stock-counter` projekt, jeśli nie jest już otwarty.

1. Nad `processPredictions` funkcją dodaj następujący kod:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Określa on dopuszczalny procent nakładania się ramek, zanim zostaną uznane za wskazujące ten sam obiekt. Wartość 0.20 oznacza nakładanie się w 20%.

1. Poniżej tego miejsca, a powyżej `processPredictions` funkcji dodaj następujący kod, aby obliczyć część wspólną dwóch prostokątów:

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

    Ten kod definiuje strukturę `Point` do przechowywania punktów na obrazie oraz strukturę `Rect` do definiowania prostokąta za pomocą współrzędnych lewego górnego i prawego dolnego rogu. Następnie definiuje `area` funkcję obliczającą pole prostokąta na podstawie współrzędnych lewego górnego i prawego dolnego rogu.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Poniżej `overlappingArea` funkcji zadeklaruj funkcję konwertującą ramkę ograniczającą na `Rect`:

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

    Pobiera ona predykcję z detektora obiektów, wyodrębnia ramkę ograniczającą i na podstawie jej wartości definiuje prostokąt. Prawą krawędź oblicza się, dodając szerokość do lewej krawędzi. Dolną krawędź oblicza się, dodając wysokość do górnej krawędzi.

1. Predykcje należy porównać ze sobą. Jeśli dwie predykcje nakładają się na siebie w stopniu przekraczającym próg, jedną z nich trzeba usunąć. Próg nakładania się jest wartością procentową, dlatego trzeba pomnożyć go przez pole najmniejszej ramki ograniczającej, aby sprawdzić, czy część wspólna przekracza podany procent pola ramki, a nie całego obrazu. Zacznij od usunięcia zawartości `processPredictions` funkcji.

1. Dodaj poniższy kod do pustej `processPredictions` funkcji:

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

    Ten kod deklaruje wektor do przechowywania predykcji, które nie nakładają się na siebie. Następnie przechodzi przez wszystkie predykcje, tworząc `Rect` na podstawie ramki ograniczającej.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Następnie dodaj poniższy kod, aby wysłać szczegóły zaakceptowanych predykcji do monitora portu szeregowego:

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

    Ten kod przechodzi przez zaakceptowane predykcje i wyświetla ich szczegóły w monitorze portu szeregowego.

1. Poniżej dodaj kod wyświetlający w monitorze portu szeregowego liczbę zliczonych przedmiotów:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Można je następnie wysłać do usługi IoT, aby otrzymać alert o niskim stanie zapasów.

1. Prześlij i uruchom kod. Skieruj kamerę na przedmioty na półce i naciśnij przycisk C. Spróbuj zmienić wartość `overlap_threshold` i sprawdź, które predykcje zostaną zignorowane.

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

> 💁 Ten kod znajdziesz w folderze [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Program do zliczania zapasów działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->