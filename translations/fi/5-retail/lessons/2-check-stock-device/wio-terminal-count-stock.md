# Laske varastotuotteet IoT-laitteellasi – Wio Terminal

Ennusteiden ja niiden rajauslaatikoiden yhdistelmää voidaan käyttää kuvassa olevien varastotuotteiden laskemiseen.

## Laske varastotuotteet

![4 tomaattipyreetölkkiä, joiden ympärillä on rajauslaatikko](../../../../../translated_images/fi/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Yllä olevassa kuvassa rajauslaatikot ovat hieman päällekkäin. Jos päällekkäisyys olisi paljon suurempi, rajauslaatikot saattaisivat osoittaa samaa kohdetta. Jotta kohteet lasketaan oikein, sinun on jätettävä huomiotta laatikot, jotka ovat merkittävästi päällekkäin.

### Tehtävä – varastotuotteiden laskeminen päällekkäisyydet huomioiden

1. Avaa `stock-counter` -projektisi, jos se ei ole jo avoinna.

1. Lisää `processPredictions` funktion yläpuolelle seuraava koodi:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Tämä määrittää sallitun päällekkäisyyden prosenttiosuuden, ennen kuin rajauslaatikoiden katsotaan osoittavan samaa kohdetta. Arvo 0.20 tarkoittaa 20 %:n päällekkäisyyttä.

1. Lisää tämän alapuolelle ja `processPredictions` funktion yläpuolelle seuraava koodi kahden suorakulmion päällekkäisyyden laskemiseksi:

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

    Tämä koodi määrittelee `Point` struct-rakenteen kuvassa olevien pisteiden tallentamiseen sekä `Rect` struct-rakenteen suorakulmion määrittämiseen ylävasemman ja alaoikean koordinaatin avulla. Sen jälkeen se määrittelee `area` funktion, joka laskee suorakulmion pinta-alan ylävasemman ja alaoikean koordinaatin perusteella.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Lisää `overlappingArea` funktion alapuolelle funktio, joka muuntaa rajauslaatikon `Rect`:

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

    Tämä ottaa objektintunnistimen ennusteen, poimii siitä rajauslaatikon ja määrittää suorakulmion rajauslaatikon arvojen perusteella. Oikea reuna lasketaan lisäämällä leveyden arvo vasempaan reunaan. Alareuna lasketaan lisäämällä korkeuden arvo yläreunaan.

1. Ennusteita on verrattava keskenään, ja jos kahden ennusteen päällekkäisyys ylittää kynnysarvon, toinen niistä on poistettava. Päällekkäisyyden kynnysarvo on prosenttiosuus, joten se on kerrottava pienimmän rajauslaatikon koolla. Näin voidaan tarkistaa, ylittääkö päällekkäisyys annetun prosenttiosuuden rajauslaatikosta eikä koko kuvasta. Aloita poistamalla `processPredictions` funktion sisältö.

1. Lisää seuraava tyhjään `processPredictions` funktioon:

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

    Tämä koodi määrittelee vektorin päällekkäisyyksiä sisältämättömien ennusteiden tallentamiseen. Sen jälkeen se käy läpi kaikki ennusteet ja luo `Rect` rajalaatikosta.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Lisää tämän jälkeen seuraava koodi läpäisseiden ennusteiden tietojen lähettämiseksi sarjamonitoriin:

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

    Tämä koodi käy läpi läpäisseet ennusteet ja tulostaa niiden tiedot sarjamonitoriin.

1. Lisää tämän alapuolelle koodi, joka tulostaa laskettujen kohteiden määrän sarjamonitoriin:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Tämän jälkeen tiedot voitaisiin lähettää IoT-palveluun hälytyksen antamiseksi, jos varastotasot ovat alhaiset.

1. Lataa koodi laitteeseen ja suorita se. Suuntaa kamera hyllyllä oleviin esineisiin ja paina C-painiketta. Kokeile muuttaa `overlap_threshold` arvoa nähdäksesi, että ennusteita ohitetaan.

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

> 💁 Löydät tämän koodin kansiosta [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) kansio.

😀 Varastolaskuriohjelmasi toimi onnistuneesti.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->