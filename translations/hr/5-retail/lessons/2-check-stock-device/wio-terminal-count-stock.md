# Prebrojite zalihe pomoću IoT uređaja – Wio Terminal

Kombinacija predviđanja i njihovih graničnih okvira može se upotrijebiti za prebrojavanje zaliha na slici.

## Prebrojavanje zaliha

![4 limenke koncentrata rajčice, svaka okružena graničnim okvirom](../../../../../translated_images/hr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Na slici iznad granični se okviri malo preklapaju. Ako bi to preklapanje bilo znatno veće, granični bi okviri mogli označavati isti objekt. Da biste točno prebrojili objekte, morate zanemariti okvire koji se znatno preklapaju.

### Zadatak – prebrojite zalihe zanemarujući preklapanja

1. Otvorite svoj `stock-counter` projekt ako već nije otvoren.

1. Iznad `processPredictions` funkcije dodajte sljedeći kod:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Ovim se definira dopušteni postotak preklapanja prije nego što se granični okviri smatraju istim objektom. Vrijednost 0.20 označava preklapanje od 20 %.

1. Ispod toga, a iznad `processPredictions` funkcije dodajte sljedeći kod za izračun preklapanja između dvaju pravokutnika:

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

    Ovaj kod definira `Point` struct za pohranu točaka na slici i `Rect` struct za definiranje pravokutnika pomoću koordinata gornjeg lijevog i donjeg desnog kuta. Zatim definira `area` funkciju koja izračunava površinu pravokutnika na temelju koordinata gornjeg lijevog i donjeg desnog kuta.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Ispod `overlappingArea` funkcije deklarirajte funkciju za pretvaranje graničnog okvira u `Rect`:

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

    Ona uzima predviđanje iz detektora objekata, izdvaja granični okvir i pomoću njegovih vrijednosti definira pravokutnik. Desna se strana izračunava zbrajanjem lijeve strane i širine. Donja se strana izračunava zbrajanjem gornje strane i visine.

1. Predviđanja treba usporediti međusobno, a ako se dva predviđanja preklapaju više od zadanog praga, jedno od njih treba izbrisati. Prag preklapanja izražen je u postocima, pa ga treba pomnožiti s površinom najmanjeg graničnog okvira kako bi se provjerilo premašuje li preklapanje zadani postotak graničnog okvira, a ne zadani postotak cijele slike. Započnite brisanjem sadržaja `processPredictions` funkcije.

1. U praznu `processPredictions` funkciju dodajte sljedeće:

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

    Ovaj kod deklarira vektor za pohranu predviđanja koja se ne preklapaju. Zatim prolazi kroz sva predviđanja i stvara `Rect` na temelju graničnog okvira.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Nakon toga dodajte sljedeći kod za slanje pojedinosti o predviđanjima koja su prošla provjeru na serijski monitor:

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

    Ovaj kod prolazi kroz predviđanja koja su prošla provjeru i ispisuje njihove pojedinosti na serijski monitor.

1. Ispod toga dodajte kod za ispis broja prebrojanih stavki na serijski monitor:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Te bi se informacije zatim mogle poslati IoT usluzi kako bi vas upozorila ako je razina zaliha niska.

1. Prenesite i pokrenite kod. Usmjerite kameru prema predmetima na polici i pritisnite gumb C. Pokušajte prilagoditi vrijednost `overlap_threshold` da biste vidjeli koja se predviđanja zanemaruju.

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

> 💁 Ovaj kod možete pronaći u mapi [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Vaš program za prebrojavanje zaliha uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->