# Kawal lampu malam anda melalui Internet - Perkakasan IoT Maya dan Raspberry Pi

Peranti IoT perlu dikodkan untuk berkomunikasi dengan *test.mosquitto.org* menggunakan MQTT untuk menghantar nilai telemetri yang mengandungi bacaan sensor cahaya, dan menerima arahan untuk mengawal LED.

Dalam bahagian pelajaran ini, anda akan menyambungkan Raspberry Pi atau peranti IoT maya anda kepada broker MQTT.

## Pasang pakej klien MQTT

Untuk berkomunikasi dengan broker MQTT, anda perlu memasang pakej pustaka MQTT pip pada Pi anda atau dalam persekitaran maya jika anda menggunakan peranti maya.

### Tugasan

Pasang pakej pip

1. Buka projek lampu malam dalam VS Code.

1. Jika anda menggunakan peranti IoT maya, pastikan terminal menjalankan persekitaran maya. Jika anda menggunakan Raspberry Pi, anda tidak akan menggunakan persekitaran maya.

1. Jalankan arahan berikut untuk memasang pakej MQTT pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Kodkan peranti

Peranti sedia untuk dikodkan.

### Tugasan

Tulis kod peranti.

1. Tambahkan import berikut pada bahagian atas fail `app.py` :

    ```python
    import paho.mqtt.client as mqtt
    ```

    Pustaka `paho.mqtt.client` membolehkan aplikasi anda berkomunikasi melalui MQTT.

1. Tambahkan kod berikut selepas takrifan sensor cahaya dan LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Gantikan `<ID>` dengan ID unik yang akan digunakan sebagai nama klien peranti ini dan kemudian untuk topik yang diterbitkan dan dilanggan oleh peranti ini. Broker *test.mosquitto.org* ialah broker awam yang digunakan oleh ramai orang, termasuk pelajar lain yang mengikuti tugasan ini. Nama klien MQTT dan nama topik yang unik memastikan kod anda tidak bercanggah dengan kod orang lain. Anda juga memerlukan ID ini apabila mencipta kod pelayan kemudian dalam tugasan ini.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Tambahkan kod berikut di bawah kod baharu ini untuk mencipta objek klien MQTT dan menyambung kepada broker MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Kod ini mencipta objek klien menggunakan API panggil balik Paho versi 2, dengan `client_id` ditetapkan kepada nama klien unik anda. Kod ini menyambung kepada broker MQTT awam dan memulakan gelung pemprosesan yang berjalan dalam utas latar belakang untuk mendengar mesej pada mana-mana topik yang dilanggan. Paho 2 memerlukan Python 3.7 atau yang lebih baharu; gunakan versi Python yang masih disokong.

1. Jalankan kod dengan cara yang sama seperti anda menjalankan kod daripada bahagian tugasan sebelumnya. Jika anda menggunakan peranti IoT maya, pastikan aplikasi CounterFit sedang berjalan dan sensor cahaya serta LED telah dicipta pada pin yang betul.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Anda boleh mendapatkan kod ini dalam folder [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) atau dalam folder [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Anda telah berjaya menyambungkan peranti anda kepada broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->