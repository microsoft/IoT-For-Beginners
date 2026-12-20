# Kendalikan lampu malam Anda melalui Internet - Wio Terminal

Di bagian pelajaran ini, Anda akan berlangganan perintah yang dikirim dari broker MQTT ke Wio Terminal Anda.

## Berlangganan perintah

Langkah berikutnya adalah berlangganan perintah yang dikirim dari broker MQTT dan menanggapinya.

### Tugas

Berlangganan perintah.

1. Buka proyek lampu malam di VS Code.

1. Tambahkan kode berikut di bagian bawah `config.h` file untuk menentukan nama topik bagi perintah:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Variabel `SERVER_COMMAND_TOPIC` adalah topik yang akan dilanggan perangkat untuk menerima perintah LED.

1. Tambahkan baris berikut di akhir `reconnectMQTTClient` fungsi untuk berlangganan topik perintah saat klien MQTT tersambung kembali:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Tambahkan kode berikut di bawah `reconnectMQTTClient` fungsi.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    Fungsi ini akan menjadi callback yang dipanggil oleh klien MQTT saat menerima pesan dari server.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Tambahkan kode berikut ke `createMQTTClient` fungsi:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Kode ini menetapkan `clientCallback` sebagai callback yang akan dipanggil saat pesan diterima dari broker MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Unggah kode ke Wio Terminal Anda, lalu gunakan Monitor Serial untuk melihat tingkat cahaya yang dikirim ke broker MQTT.

1. Sesuaikan tingkat cahaya yang dideteksi oleh perangkat fisik atau virtual Anda. Anda akan melihat pesan diterima dan perintah dikirim di terminal. Anda juga akan melihat LED menyala dan mati bergantung pada tingkat cahaya.

> 💁 Anda dapat menemukan kode ini di [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) folder.

😀 Anda berhasil memprogram perangkat agar menanggapi perintah dari broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->