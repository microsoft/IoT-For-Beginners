# Kawal lampu malam anda melalui Internet - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan melanggan arahan yang dihantar daripada broker MQTT ke Raspberry Pi atau peranti IoT maya anda.

## Langgan arahan

Langkah seterusnya ialah melanggan arahan yang dihantar daripada broker MQTT dan memberikan respons kepadanya.

### Tugasan

Langgan arahan.

1. Buka projek lampu malam dalam VS Code.

1. Jika anda menggunakan peranti IoT maya, pastikan terminal sedang menjalankan persekitaran maya. Jika anda menggunakan Raspberry Pi, anda tidak akan menggunakan persekitaran maya.

1. Tambahkan kod berikut selepas takrif `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Topik `server_command_topic` ialah topik MQTT yang akan dilanggan oleh peranti untuk menerima arahan LED.

1. Tambahkan kod berikut tepat di atas gelung utama, selepas baris `mqtt_client.loop_start()` :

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

    Kod ini mentakrifkan fungsi, `handle_command`, yang membaca mesej sebagai dokumen JSON dan mencari nilai bagi sifat `led_on` . Jika sifat itu ditetapkan kepada `True` , LED akan dihidupkan; jika tidak, LED akan dimatikan.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Jalankan kod dengan cara yang sama seperti anda menjalankan kod daripada bahagian tugasan sebelumnya. Jika anda menggunakan peranti IoT maya, pastikan aplikasi CounterFit sedang berjalan dan penderia cahaya serta LED telah dicipta pada pin yang betul.

1. Laraskan aras cahaya yang dikesan oleh peranti fizikal atau maya anda. Mesej yang diterima dan arahan yang dihantar akan dipaparkan dalam terminal. LED juga akan dihidupkan dan dimatikan bergantung pada aras cahaya.

> 💁 Anda boleh mendapatkan kod ini dalam folder [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) atau folder [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Anda telah berjaya menulis kod untuk peranti anda supaya memberikan respons kepada arahan daripada broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->