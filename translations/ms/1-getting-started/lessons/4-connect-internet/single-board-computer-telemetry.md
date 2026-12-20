# Kawal lampu malam anda melalui Internet - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menghantar telemetri dengan aras cahaya daripada Raspberry Pi atau peranti IoT maya anda kepada broker MQTT.

## Terbitkan telemetri

Langkah seterusnya ialah mencipta dokumen JSON dengan telemetri dan menghantarnya kepada broker MQTT.

### Tugasan

Terbitkan telemetri kepada broker MQTT.

1. Buka projek lampu malam dalam VS Code.

1. Jika anda menggunakan peranti IoT maya, pastikan terminal sedang menjalankan persekitaran maya. Jika anda menggunakan Raspberry Pi, anda tidak akan menggunakan persekitaran maya.

1. Tambahkan import berikut di bahagian atas `app.py` fail:

    ```python
    import json
    ```

    Pustaka `json` digunakan untuk mengekodkan telemetri sebagai dokumen JSON.

1. Tambahkan yang berikut selepas `client_name` pengisytiharan:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Pemboleh ubah `client_telemetry_topic` ialah topik MQTT tempat peranti akan menerbitkan aras cahaya.

1. Gantikan kandungan `while True:` gelung di hujung fail dengan yang berikut:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Kod ini membungkus aras cahaya dalam dokumen JSON dan menerbitkannya kepada broker MQTT. Kemudian kod ini tidur untuk mengurangkan kekerapan mesej dihantar.

1. Jalankan kod dengan cara yang sama seperti anda menjalankan kod daripada bahagian tugasan sebelumnya. Jika anda menggunakan peranti IoT maya, pastikan aplikasi CounterFit sedang berjalan dan penderia cahaya serta LED telah dibuat pada pin yang betul.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) atau folder [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Anda telah berjaya menghantar telemetri daripada peranti anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->