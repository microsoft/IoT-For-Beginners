# Panggil detektor objek Anda dari perangkat IoT — Wio Terminal

Setelah detektor objek dipublikasikan, detektor tersebut dapat digunakan dari perangkat IoT Anda.

## Salin proyek pengklasifikasi gambar

Sebagian besar detektor stok Anda sama dengan pengklasifikasi gambar yang dibuat pada pelajaran sebelumnya.

### Tugas — salin proyek pengklasifikasi gambar

1. Hubungkan ArduCam ke Wio Terminal Anda dengan mengikuti langkah-langkah dari [pelajaran 2 proyek manufaktur](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Anda mungkin juga ingin memasang kamera pada satu posisi, misalnya dengan menggantung kabelnya di atas kotak atau kaleng, atau memasang kamera ke kotak menggunakan selotip dua sisi.

1. Buat proyek Wio Terminal baru dari awal menggunakan PlatformIO. Beri nama proyek ini `stock-counter`.

1. Ulangi langkah-langkah dari [pelajaran 2 proyek manufaktur](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) untuk mengambil gambar dari kamera.

1. Ulangi langkah-langkah dari [pelajaran 2 proyek manufaktur](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) untuk memanggil pengklasifikasi gambar. Sebagian besar kode ini akan digunakan kembali untuk mendeteksi objek.

## Ubah kode dari pengklasifikasi menjadi pendeteksi gambar

Kode yang digunakan untuk mengklasifikasikan gambar sangat mirip dengan kode untuk mendeteksi objek. Perbedaan utamanya adalah URL yang dipanggil, yang Anda dapatkan dari Custom Vision, serta hasil pemanggilannya.

### Tugas — ubah kode dari pengklasifikasi menjadi pendeteksi gambar

1. Tambahkan direktif include berikut di bagian atas `main.cpp` file:

    ```cpp
    #include <vector>
    ```

1. Ubah nama `classifyImage` fungsi menjadi `detectStock`, baik nama fungsinya maupun pemanggilannya di dalam fungsi `buttonPressed` .

1. Di atas fungsi `detectStock` , deklarasikan ambang batas untuk menyaring deteksi dengan probabilitas rendah:

    ```cpp
    const float threshold = 0.3f;
    ```

    Tidak seperti pengklasifikasi gambar yang hanya mengembalikan satu hasil per tag, pendeteksi objek akan mengembalikan beberapa hasil, sehingga hasil dengan probabilitas rendah perlu disaring.

1. Di atas fungsi `detectStock` , deklarasikan fungsi untuk memproses prediksi:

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

    Fungsi ini menerima daftar prediksi dan mencetaknya ke monitor serial.

1. Di dalam fungsi `detectStock` , ganti isi `for` loop yang mengulang prediksi dengan kode berikut:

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

    Kode ini mengulang prediksi dan membandingkan probabilitasnya dengan ambang batas. Semua prediksi dengan probabilitas di atas ambang batas ditambahkan ke sebuah `list` dan diteruskan ke fungsi `processPredictions` .

1. Unggah dan jalankan kode Anda. Arahkan kamera ke benda-benda di rak, lalu tekan tombol C. Anda akan melihat keluarannya di monitor serial:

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

    > 💁 Anda mungkin perlu menyesuaikan `threshold` ke nilai yang sesuai untuk gambar Anda.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/id/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Anda dapat menemukan kode ini di folder [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Program penghitung stok Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->