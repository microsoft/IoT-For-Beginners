# Kira stok daripada peranti IoT anda - Wio Terminal

Gabungan prediksi dan kotak pembatasnya boleh digunakan untuk mengira stok dalam imej.

## Kira stok

![4 tin pes tomato dengan kotak pembatas di sekeliling setiap tin](../../../../../translated_images/ms/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Dalam imej di atas, kotak pembatas bertindih sedikit. Jika pertindihan ini jauh lebih besar, kotak pembatas itu mungkin menunjukkan objek yang sama. Untuk mengira objek dengan betul, anda perlu mengabaikan kotak yang bertindih dengan ketara.

### Tugasan - kira stok dengan mengabaikan pertindihan

1. Buka `stock-counter` projek anda jika belum dibuka.

1. Di atas `processPredictions` fungsi, tambahkan kod berikut:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Ini mentakrifkan peratusan pertindihan yang dibenarkan sebelum kotak pembatas dianggap sebagai objek yang sama. 0.20 mentakrifkan pertindihan sebanyak 20%.

1. Di bawah ini, dan di atas `processPredictions` fungsi, tambahkan kod berikut untuk mengira pertindihan antara dua segi empat tepat:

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

    Kod ini mentakrifkan `Point` struct untuk menyimpan titik pada imej, dan satu `Rect` struct untuk mentakrifkan segi empat tepat menggunakan koordinat kiri atas dan kanan bawah. Kemudian, kod ini mentakrifkan satu `area` fungsi yang mengira luas segi empat tepat daripada koordinat kiri atas dan kanan bawah.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Di bawah `overlappingArea` fungsi, isytiharkan fungsi untuk menukar kotak pembatas kepada `Rect`:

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

    Kod ini mengambil prediksi daripada pengesan objek, mengekstrak kotak pembatas dan menggunakan nilai dalam kotak pembatas itu untuk mentakrifkan segi empat tepat. Bahagian kanan dikira daripada bahagian kiri ditambah lebar. Bahagian bawah dikira daripada bahagian atas ditambah tinggi.

1. Prediksi perlu dibandingkan antara satu sama lain, dan jika 2 prediksi bertindih melebihi ambang, salah satu daripadanya perlu dipadamkan. Ambang pertindihan ialah peratusan, jadi ia perlu didarab dengan saiz kotak pembatas yang paling kecil untuk memastikan pertindihan melebihi peratusan kotak pembatas yang ditetapkan, bukannya peratusan seluruh imej yang ditetapkan. Mula dengan memadamkan kandungan `processPredictions` fungsi.

1. Tambahkan kod berikut pada `processPredictions` fungsi yang kosong:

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

    Kod ini mengisytiharkan vektor untuk menyimpan prediksi yang tidak bertindih. Kemudian, kod ini mengulangi semua prediksi dan mencipta `Rect` daripada kotak pembatas.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Selepas itu, tambahkan kod berikut untuk menghantar butiran prediksi yang lulus ke monitor bersiri:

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

    Kod ini mengulangi prediksi yang lulus dan mencetak butirannya ke monitor bersiri.

1. Di bawah ini, tambahkan kod untuk mencetak bilangan item yang dikira ke monitor bersiri:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Maklumat ini kemudiannya boleh dihantar kepada perkhidmatan IoT untuk memberikan amaran jika paras stok rendah.

1. Muat naik dan jalankan kod anda. Halakan kamera ke objek di rak dan tekan butang C. Cuba laraskan nilai `overlap_threshold` untuk melihat prediksi yang diabaikan.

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

> 💁 Anda boleh menemukan kod ini dalam folder [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Program pengira stok anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->