# Kontrol lampu malam Anda melalui Internet - Perangkat Keras IoT Virtual dan Raspberry Pi

Pada bagian pelajaran ini, Anda akan berlangganan perintah yang dikirim dari broker MQTT ke Raspberry Pi atau perangkat IoT virtual Anda.

## Berlangganan perintah

Langkah berikutnya adalah berlangganan perintah yang dikirim dari broker MQTT dan meresponsnya.

### Tugas

Berlangganan perintah.

1. Buka proyek lampu malam di VS Code.

1. Jika Anda menggunakan perangkat IoT virtual, pastikan terminal menjalankan lingkungan virtual. Jika Anda menggunakan Raspberry Pi, Anda tidak akan menggunakan lingkungan virtual.

1. Tambahkan kode berikut setelah definisi `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Variabel `server_command_topic` adalah topik MQTT yang akan digunakan perangkat untuk berlangganan agar menerima perintah LED.

1. Tambahkan kode berikut tepat di atas loop utama, setelah baris `mqtt_client.loop_start()` :

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Kode ini mendefinisikan fungsi `handle_command`, yang membaca pesan sebagai dokumen JSON dan mencari nilai properti `led_on` . Jika nilainya diatur ke `True` , LED akan menyala; jika tidak, LED akan mati.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Jalankan kode dengan cara yang sama seperti saat menjalankan kode dari bagian tugas sebelumnya. Jika Anda menggunakan perangkat IoT virtual, pastikan aplikasi CounterFit sedang berjalan dan sensor cahaya serta LED telah dibuat pada pin yang benar.

1. Sesuaikan tingkat cahaya yang terdeteksi oleh perangkat fisik atau virtual Anda. Pesan yang diterima dan perintah yang dikirim akan ditampilkan di terminal. LED juga akan dinyalakan dan dimatikan bergantung pada tingkat cahaya.

> 💁 Anda dapat menemukan kode ini di folder [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) atau folder [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Anda berhasil memprogram perangkat agar merespons perintah dari broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->