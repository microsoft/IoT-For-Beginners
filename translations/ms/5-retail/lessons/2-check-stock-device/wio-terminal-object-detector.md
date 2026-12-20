# Panggil pengesan objek anda daripada peranti IoT anda - Wio Terminal

Setelah pengesan objek anda diterbitkan, ia boleh digunakan daripada peranti IoT anda.

## Salin projek pengelas imej

Sebahagian besar pengesan stok anda sama dengan pengelas imej yang anda cipta dalam pelajaran terdahulu.

### Tugas - salin projek pengelas imej

1. Sambungkan ArduCam anda kepada Wio Terminal anda dengan mengikuti langkah-langkah daripada [pelajaran 2 projek pembuatan](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Anda juga mungkin mahu memasang kamera pada satu kedudukan tetap, contohnya dengan menggantung kabel pada kotak atau tin, atau memasang kamera pada kotak menggunakan pita bermuka dua.

1. Cipta projek Wio Terminal yang baharu menggunakan PlatformIO. Namakan projek ini `stock-counter`.

1. Ulangi langkah-langkah daripada [pelajaran 2 projek pembuatan](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) untuk menangkap imej daripada kamera.

1. Ulangi langkah-langkah daripada [pelajaran 2 projek pembuatan](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) untuk memanggil pengelas imej. Sebahagian besar kod ini akan digunakan semula untuk mengesan objek.

## Tukar kod daripada pengelas kepada pengesan imej

Kod yang anda gunakan untuk mengelaskan imej hampir sama dengan kod untuk mengesan objek. Perbezaan utamanya ialah URL yang dipanggil, yang anda peroleh daripada Custom Vision, dan hasil panggilan tersebut.

### Tugas - tukar kod daripada pengelas kepada pengesan imej

1. Tambahkan arahan include berikut pada bahagian atas `main.cpp` fail:

    ```cpp
    #include <vector>
    ```

1. Namakan semula `classifyImage` fungsi kepada `detectStock`, iaitu nama fungsi dan panggilannya dalam `buttonPressed` fungsi.

1. Di atas `detectStock` fungsi, isytiharkan ambang untuk menapis sebarang pengesanan yang mempunyai kebarangkalian rendah:

    ```cpp
    const float threshold = 0.3f;
    ```

    Tidak seperti pengelas imej yang hanya mengembalikan satu hasil bagi setiap tag, pengesan objek akan mengembalikan berbilang hasil. Oleh itu, sebarang hasil yang mempunyai kebarangkalian rendah perlu ditapis.

1. Di atas `detectStock` fungsi, isytiharkan fungsi untuk memproses ramalan:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Fungsi ini mengambil senarai ramalan dan mencetaknya pada monitor bersiri.

1. Dalam `detectStock` fungsi, gantikan kandungan `for` gelung yang menggelung melalui ramalan dengan yang berikut:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Gelung ini melalui ramalan dan membandingkan kebarangkalian dengan ambang. Semua ramalan yang mempunyai kebarangkalian lebih tinggi daripada ambang akan ditambahkan pada `list` dan dihantar kepada `processPredictions` fungsi.

1. Muat naik dan jalankan kod anda. Halakan kamera pada objek di atas rak dan tekan butang C. Anda akan melihat output pada monitor bersiri:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Anda mungkin perlu melaraskan `threshold` kepada nilai yang sesuai untuk imej anda.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ms/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Anda boleh menemui kod ini dalam folder [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Program pengira stok anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->