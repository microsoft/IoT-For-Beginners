# Kelaskan imej menggunakan pengelas imej berasaskan IoT Edge - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menggunakan Pengelas Imej yang berjalan pada peranti IoT Edge.

## Gunakan pengelas IoT Edge

Peranti IoT boleh diarahkan semula untuk menggunakan pengelas imej IoT Edge. URL untuk Pengelas Imej ialah `http://<IP address or name>/image`, menggantikan `<IP address or name>` dengan alamat IP atau nama hos komputer yang menjalankan IoT Edge.

### Tugas - gunakan pengelas IoT Edge

1. Buka `fruit-quality-detector` projek aplikasi jika belum dibuka.

1. Pengelas imej berjalan sebagai REST API menggunakan HTTP, bukan HTTPS, jadi panggilan perlu menggunakan klien WiFi yang berfungsi dengan panggilan HTTP sahaja. Ini bermakna sijil tidak diperlukan. Padamkan `CERTIFICATE` daripada `config.h` fail.

1. URL ramalan dalam `config.h` fail perlu dikemas kini kepada URL baharu. Anda juga boleh memadamkan `PREDICTION_KEY` kerana ini tidak diperlukan.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Gantikan `<URL>` dengan URL untuk pengelas anda.

1. Dalam `main.cpp`, tukar arahan include untuk WiFi Client Secure supaya mengimport versi HTTP standard:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Tukar pengisytiharan `WiFiClient` kepada versi HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Pilih baris yang menetapkan sijil pada klien WiFi. Buang baris `client.setCACert(CERTIFICATE);` daripada `connectWiFi` fungsi.

1. Dalam fungsi `classifyImage` , buang baris `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` yang menetapkan kunci ramalan dalam pengepala.

1. Muat naik dan jalankan kod anda. Halakan kamera ke beberapa buah-buahan dan tekan butang C. Anda akan melihat output dalam monitor bersiri:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Program pengelas kualiti buah-buahan anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->