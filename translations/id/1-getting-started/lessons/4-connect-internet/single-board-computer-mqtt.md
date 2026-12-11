# Kontrol lampu malam Anda melalui Internet - Perangkat Keras IoT Virtual dan Raspberry Pi

Perangkat IoT perlu diprogram agar dapat berkomunikasi dengan *test.mosquitto.org* menggunakan MQTT untuk mengirim nilai telemetri dari pembacaan sensor cahaya, dan menerima perintah untuk mengontrol LED.

Pada bagian pelajaran ini, Anda akan menghubungkan Raspberry Pi atau perangkat IoT virtual ke broker MQTT.

## Instal paket klien MQTT

Untuk berkomunikasi dengan broker MQTT, Anda perlu menginstal paket pustaka MQTT pip di Pi, atau di lingkungan virtual jika menggunakan perangkat virtual.

### Tugas

Instal paket pip

1. Buka proyek lampu malam di VS Code.

1. Jika Anda menggunakan perangkat IoT virtual, pastikan terminal menjalankan lingkungan virtual. Jika Anda menggunakan Raspberry Pi, Anda tidak akan menggunakan lingkungan virtual.

1. Jalankan perintah berikut untuk menginstal paket MQTT pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Program perangkat

Perangkat siap diprogram.

### Tugas

Tulis kode perangkat.

1. Tambahkan import berikut di bagian atas `app.py` file:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Pustaka `paho.mqtt.client` memungkinkan aplikasi Anda berkomunikasi melalui MQTT.

1. Tambahkan kode berikut setelah definisi sensor cahaya dan LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Ganti `<ID>` dengan ID unik yang akan digunakan sebagai nama klien perangkat ini, dan nantinya untuk topik yang diterbitkan dan dilanggani oleh perangkat ini. Broker *test.mosquitto.org* bersifat publik dan digunakan oleh banyak orang, termasuk siswa lain yang mengerjakan tugas ini. Nama klien MQTT dan nama topik yang unik memastikan kode Anda tidak berbenturan dengan kode orang lain. Anda juga akan memerlukan ID ini saat membuat kode server nanti dalam tugas ini.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Tambahkan kode berikut di bawah kode baru ini untuk membuat objek klien MQTT dan menghubungkannya ke broker MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Kode ini membuat objek klien menggunakan API callback versi 2 dari Paho, dengan `client_id` diatur ke nama klien unik Anda. Kode ini terhubung ke broker MQTT publik dan memulai loop pemrosesan yang berjalan di thread latar belakang untuk mendengarkan pesan pada topik apa pun yang dilanggani. Paho 2 memerlukan Python 3.7 atau yang lebih baru; gunakan versi Python yang masih didukung.

1. Jalankan kode dengan cara yang sama seperti saat menjalankan kode pada bagian tugas sebelumnya. Jika menggunakan perangkat IoT virtual, pastikan aplikasi CounterFit sedang berjalan dan sensor cahaya serta LED telah dibuat pada pin yang benar.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) atau di folder [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Anda berhasil menghubungkan perangkat ke broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->