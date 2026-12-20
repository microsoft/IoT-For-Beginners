# Klasifikasikan gambar menggunakan pengklasifikasi gambar berbasis IoT Edge - Wio Terminal

Pada bagian pelajaran ini, Anda akan menggunakan Pengklasifikasi Gambar yang berjalan di perangkat IoT Edge.

## Gunakan pengklasifikasi IoT Edge

Perangkat IoT dapat diarahkan untuk menggunakan pengklasifikasi gambar IoT Edge. URL untuk Pengklasifikasi Gambar adalah `http://<IP address or name>/image`, menggantikan `<IP address or name>` dengan alamat IP atau nama host komputer yang menjalankan IoT Edge.

### Tugas - gunakan pengklasifikasi IoT Edge

1. Buka `fruit-quality-detector` proyek aplikasi jika belum terbuka.

1. Pengklasifikasi gambar berjalan sebagai REST API menggunakan HTTP, bukan HTTPS, jadi pemanggilan harus menggunakan klien WiFi yang hanya mendukung pemanggilan HTTP. Artinya, sertifikat tidak diperlukan. Hapus `CERTIFICATE` dari file `config.h` .

1. URL prediksi di file `config.h` perlu diperbarui ke URL yang baru. Anda juga dapat menghapus `PREDICTION_KEY` karena ini tidak diperlukan.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Ganti `<URL>` dengan URL pengklasifikasi Anda.

1. Di `main.cpp`, ubah direktif include untuk WiFi Client Secure agar mengimpor versi HTTP standar:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Ubah deklarasi `WiFiClient` menjadi versi HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Pilih baris yang menetapkan sertifikat pada klien WiFi. Hapus baris `client.setCACert(CERTIFICATE);` dari fungsi `connectWiFi` .

1. Di fungsi `classifyImage` , hapus baris `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` yang menetapkan kunci prediksi di header.

1. Unggah dan jalankan kode Anda. Arahkan kamera ke beberapa buah lalu tekan tombol C. Anda akan melihat keluarannya di monitor serial:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Program pengklasifikasi kualitas buah Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->