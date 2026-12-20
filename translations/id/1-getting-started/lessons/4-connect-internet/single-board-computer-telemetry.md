# Kendalikan lampu malam Anda melalui Internet - Perangkat Keras IoT Virtual dan Raspberry Pi

Di bagian pelajaran ini, Anda akan mengirim telemetri dengan tingkat cahaya dari Raspberry Pi atau perangkat IoT virtual ke broker MQTT.

## Publikasikan telemetri

Langkah berikutnya adalah membuat dokumen JSON dengan telemetri dan mengirimkannya ke broker MQTT.

### Tugas

Publikasikan telemetri ke broker MQTT.

1. Buka proyek lampu malam di VS Code.

1. Jika Anda menggunakan perangkat IoT virtual, pastikan terminal menjalankan lingkungan virtual. Jika Anda menggunakan Raspberry Pi, Anda tidak akan menggunakan lingkungan virtual.

1. Tambahkan impor berikut di bagian atas `app.py` file:

    ```python
    import json
    ```

    Pustaka `json` digunakan untuk mengodekan telemetri sebagai dokumen JSON.

1. Tambahkan berikut setelah deklarasi `client_name` :

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Variabel `client_telemetry_topic` adalah topik MQTT yang akan digunakan perangkat untuk memublikasikan tingkat cahaya.

1. Ganti isi perulangan `while True:` di akhir file dengan yang berikut:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Kode ini mengemas tingkat cahaya ke dalam dokumen JSON dan memublikasikannya ke broker MQTT. Kode ini kemudian menunggu untuk mengurangi frekuensi pengiriman pesan.

1. Jalankan kode dengan cara yang sama seperti saat Anda menjalankan kode dari bagian tugas sebelumnya. Jika Anda menggunakan perangkat IoT virtual, pastikan aplikasi CounterFit sedang berjalan dan sensor cahaya serta LED telah dibuat pada pin yang benar.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Anda dapat menemukan kode ini di [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) folder atau di [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) folder.

😀 Anda berhasil mengirim telemetri dari perangkat Anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->