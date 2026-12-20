# Kendalikan lampu malam Anda melalui Internet - Wio Terminal

Pada bagian pelajaran ini, Anda akan mengirim telemetri tingkat cahaya dari Wio Terminal ke broker MQTT.

## Instal pustaka JSON Arduino

Cara populer untuk mengirim pesan melalui MQTT adalah menggunakan JSON. Tersedia pustaka Arduino untuk JSON yang memudahkan pembacaan dan penulisan dokumen JSON.

### Tugas

Instal pustaka Arduino JSON.

1. Buka proyek lampu malam di VS Code.

1. Tambahkan baris berikut sebagai baris tambahan ke `lib_deps` daftar di dalam `platformio.ini` file:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ini mengimpor [ArduinoJson](https://arduinojson.org), sebuah pustaka JSON Arduino.

## Publikasikan telemetri

Langkah selanjutnya adalah membuat dokumen JSON berisi telemetri dan mengirimkannya ke broker MQTT.

### Tugas - publikasikan telemetri

Publikasikan telemetri ke broker MQTT.

1. Tambahkan kode berikut ke bagian bawah `config.h` file untuk menentukan nama topik telemetri untuk broker MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Variabel `CLIENT_TELEMETRY_TOPIC` adalah topik tempat perangkat akan memublikasikan tingkat cahaya.

1. Buka `main.cpp` file

1. Tambahkan `#include` direktif berikut di bagian atas file:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Tambahkan kode berikut di dalam `loop` fungsi, tepat sebelum `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Kode ini membaca tingkat cahaya, lalu membuat dokumen JSON menggunakan ArduinoJson yang berisi tingkat cahaya tersebut. Dokumen ini kemudian diserialisasi menjadi string dan dipublikasikan pada topik MQTT telemetri oleh klien MQTT.

1. Unggah kode ke Wio Terminal Anda, lalu gunakan Serial Monitor untuk melihat tingkat cahaya yang dikirim ke broker MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Anda berhasil mengirim telemetri dari perangkat Anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->