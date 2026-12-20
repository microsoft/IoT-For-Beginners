# Hitung stok dari perangkat IoT Anda - Wio Terminal

Kombinasi prediksi dan kotak pembatasnya dapat digunakan untuk menghitung stok dalam gambar.

## Hitung stok

![4 kaleng pasta tomat dengan kotak pembatas di sekeliling setiap kaleng](../../../../../translated_images/id/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Pada gambar di atas, kotak pembatas sedikit bertumpang tindih. Jika tumpang tindih ini jauh lebih besar, kotak pembatas mungkin menunjukkan objek yang sama. Untuk menghitung objek dengan benar, Anda perlu mengabaikan kotak yang banyak bertumpang tindih.

### Tugas - hitung stok dengan mengabaikan tumpang tindih

1. Buka `stock-counter` proyek Anda jika belum terbuka.

1. Di atas `processPredictions` fungsi, tambahkan kode berikut:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Ini menetapkan persentase tumpang tindih yang diizinkan sebelum kotak pembatas dianggap sebagai objek yang sama. 0.20 menetapkan tumpang tindih sebesar 20%.

1. Di bawah ini, dan di atas `processPredictions` fungsi, tambahkan kode berikut untuk menghitung tumpang tindih antara dua persegi panjang:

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

    Kode ini mendefinisikan sebuah `Point` struct untuk menyimpan titik pada gambar, dan sebuah `Rect` struct untuk mendefinisikan persegi panjang menggunakan koordinat kiri atas dan kanan bawah. Kode ini kemudian mendefinisikan sebuah `area` fungsi yang menghitung luas persegi panjang dari koordinat kiri atas dan kanan bawah.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Di bawah `overlappingArea` fungsi, deklarasikan fungsi untuk mengonversi kotak pembatas menjadi sebuah `Rect`:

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

    Fungsi ini mengambil prediksi dari detektor objek, mengekstrak kotak pembatas, lalu menggunakan nilai pada kotak pembatas untuk mendefinisikan persegi panjang. Sisi kanan dihitung dari sisi kiri ditambah lebar. Bagian bawah dihitung dari bagian atas ditambah tinggi.

1. Prediksi perlu dibandingkan satu sama lain, dan jika 2 prediksi memiliki tumpang tindih yang melebihi ambang batas, salah satunya perlu dihapus. Ambang batas tumpang tindih berupa persentase, jadi perlu dikalikan dengan ukuran kotak pembatas terkecil untuk memeriksa apakah tumpang tindih melebihi persentase kotak pembatas yang ditentukan, bukan persentase seluruh gambar. Mulailah dengan menghapus isi `processPredictions` fungsi.

1. Tambahkan kode berikut ke dalam `processPredictions` fungsi yang kosong:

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

    Kode ini mendeklarasikan vektor untuk menyimpan prediksi yang tidak bertumpang tindih. Kode ini kemudian mengulang semua prediksi, membuat sebuah `Rect` dari kotak pembatas.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Setelah itu, tambahkan kode berikut untuk mengirim detail prediksi yang lolos ke monitor serial:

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

    Kode ini mengulang prediksi yang lolos dan mencetak detailnya ke monitor serial.

1. Di bawah ini, tambahkan kode untuk mencetak jumlah item yang dihitung ke monitor serial:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Selanjutnya, hasil ini dapat dikirim ke layanan IoT untuk memberi peringatan jika tingkat stok rendah.

1. Unggah dan jalankan kode Anda. Arahkan kamera ke objek di rak dan tekan tombol C. Coba sesuaikan nilai `overlap_threshold` untuk melihat prediksi yang diabaikan.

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

> 💁 Anda dapat menemukan kode ini di folder [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Program penghitung stok Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->