# Publikasikan suhu - Wio Terminal

Dalam bagian pelajaran ini, Anda akan memublikasikan nilai suhu yang terdeteksi oleh Wio Terminal melalui MQTT agar dapat digunakan nanti untuk menghitung GDD.

## Publikasikan suhu

Setelah suhu dibaca, suhu tersebut dapat dipublikasikan melalui MQTT ke beberapa kode 'server' yang akan membaca nilainya dan menyimpannya agar siap digunakan untuk penghitungan GDD. Mikrokontroler tidak membaca waktu dari Internet dan melacak waktu dengan jam waktu nyata secara bawaan. Perangkat perlu diprogram untuk melakukannya, dengan asumsi perangkat memiliki perangkat keras yang diperlukan.

Untuk menyederhanakan pelajaran ini, waktu tidak akan dikirim bersama data sensor. Sebagai gantinya, waktu dapat ditambahkan oleh kode server nanti saat pesan diterima.

### Tugas

Program perangkat untuk memublikasikan data suhu.

1. Buka `temperature-sensor` proyek Wio Terminal

1. Ulangi langkah-langkah yang Anda lakukan pada pelajaran 4 untuk terhubung ke MQTT dan mengirim telemetri. Anda akan menggunakan broker Mosquitto publik yang sama.

    Langkah-langkahnya adalah:

    - Tambahkan pustaka Seeed WiFi dan MQTT ke `.ini` berkas
    - Tambahkan berkas konfigurasi dan kode untuk terhubung ke WiFi
    - Tambahkan kode untuk terhubung ke broker MQTT
    - Tambahkan kode untuk memublikasikan telemetri

    > ⚠️ Lihat [petunjuk untuk terhubung ke MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) dan [petunjuk untuk mengirim telemetri](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) dari pelajaran 4 jika diperlukan.

1. Pastikan `CLIENT_NAME` di dalam `config.h` berkas header mencerminkan proyek ini:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Untuk telemetri, alih-alih mengirim nilai cahaya, kirim nilai suhu yang dibaca dari sensor DHT dalam properti dokumen JSON bernama `temperature` dengan mengubah fungsi `loop` di dalam `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Nilai suhu tidak perlu sering dibaca — nilainya tidak akan banyak berubah dalam waktu singkat, jadi atur `delay` di dalam `loop` fungsi menjadi 10 menit:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Fungsi `delay` menerima waktu dalam milidetik, jadi agar nilainya lebih mudah dibaca, waktu diberikan sebagai hasil perhitungan. Ada 1.000 ms dalam satu detik, 60 detik dalam satu menit, jadi 10 x (60 detik dalam satu menit) x (1.000 ms dalam satu detik) menghasilkan jeda 10 menit.

1. Unggah ini ke Wio Terminal Anda, lalu gunakan monitor serial untuk melihat suhu yang dikirim ke broker MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Anda berhasil memublikasikan suhu sebagai telemetri dari perangkat Anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->