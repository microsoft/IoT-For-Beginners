# IoT cihazınızdan stok sayımı yapın - Wio Terminal

Tahminler ve bunların sınırlayıcı kutularının birleşimi, bir görüntüdeki stokları saymak için kullanılabilir.

## Stok sayımı

![Her bir kutunun etrafında sınırlayıcı kutular bulunan 4 kutu domates salçası](../../../../../translated_images/tr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Yukarıdaki görüntüde sınırlayıcı kutular bir miktar çakışıyor. Bu çakışma çok daha büyük olsaydı, sınırlayıcı kutular aynı nesneyi gösteriyor olabilirdi. Nesneleri doğru saymak için belirgin ölçüde çakışan kutuları yok saymanız gerekir.

### Görev - çakışmaları yok sayarak stok sayma

1. Açın `stock-counter` projesini, zaten açık değilse.

1. Şunun üstüne `processPredictions` işlevinin, aşağıdaki kodu ekleyin:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Bu, sınırlayıcı kutuların aynı nesne olarak kabul edilmeden önce izin verilen çakışma yüzdesini tanımlar. 0.20, %20 çakışmayı tanımlar.

1. Bunun altına ve şunun `processPredictions` işlevinin üstüne, iki dikdörtgen arasındaki çakışmayı hesaplamak için aşağıdaki kodu ekleyin:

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

    Bu kod bir `Point` görüntüdeki noktaları depolayan struct ve bir `Rect` sol üst ve sağ alt koordinatları kullanarak bir dikdörtgen tanımlayan struct tanımlar. Ardından bir `area` işlevi tanımlar; bu işlev, sol üst ve sağ alt koordinatlarından bir dikdörtgenin alanını hesaplar.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Şu `overlappingArea` işlevinin altına, sınırlayıcı kutuyu bir ...'a dönüştürecek bir işlev bildirin: `Rect`:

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

    Bu, nesne algılayıcıdan bir tahmin alır, sınırlayıcı kutuyu çıkarır ve bir dikdörtgen tanımlamak için sınırlayıcı kutudaki değerleri kullanır. Sağ taraf, sol tarafa genişlik eklenerek hesaplanır. Alt taraf ise üst tarafa yükseklik eklenerek hesaplanır.

1. Tahminlerin birbirleriyle karşılaştırılması gerekir ve iki tahminin çakışması eşik değerini aşarsa bunlardan biri silinmelidir. Çakışma eşiği bir yüzde olduğundan, çakışmanın görüntünün tamamının verilen yüzdesini değil, en küçük sınırlayıcı kutunun verilen yüzdesini aştığını kontrol etmek için eşik değeri en küçük sınırlayıcı kutunun boyutuyla çarpılmalıdır. Önce `processPredictions` işlevinin içeriğini silin.

1. Boş `processPredictions` işlevine aşağıdakileri ekleyin:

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

    Bu kod, çakışmayan tahminleri depolamak için bir vektör tanımlar. Ardından tüm tahminler üzerinde döngü kurarak, sınırlayıcı kutudan bir `Rect` oluşturur.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Bunun ardından, geçen tahminlerin ayrıntılarını seri monitöre göndermek için aşağıdaki kodu ekleyin:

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

    Bu kod, geçen tahminler üzerinde döngü kurar ve ayrıntılarını seri monitöre yazdırır.

1. Bunun altına, sayılan öğelerin sayısını seri monitöre yazdıracak kodu ekleyin:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Bu daha sonra, stok düzeyleri düşükse uyarı vermek üzere bir IoT hizmetine gönderilebilir.

1. Kodunuzu yükleyip çalıştırın. Kamerayı raftaki nesnelere doğrultun ve C düğmesine basın. Tahminlerin yok sayıldığını görmek için `overlap_threshold` değerini değiştirmeyi deneyin.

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

> Bu kodu [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) klasöründe bulabilirsiniz.

😀 Stok sayacı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->