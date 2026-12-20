# Terbitkan suhu - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menerbitkan nilai suhu yang dikesan oleh Raspberry Pi atau Peranti IoT Maya melalui MQTT supaya nilai tersebut boleh digunakan kemudian untuk mengira GDD.

## Terbitkan suhu

Setelah suhu dibaca, suhu itu boleh diterbitkan melalui MQTT kepada beberapa kod 'pelayan' yang akan membaca nilai tersebut dan menyimpannya untuk digunakan dalam pengiraan GDD.

### Tugasan - terbitkan suhu

Atur cara peranti untuk menerbitkan data suhu.

1. Buka `temperature-sensor` projek app jika belum dibuka

1. Ulangi langkah yang anda lakukan dalam pelajaran 4 untuk menyambung ke MQTT dan menghantar telemetri. Anda akan menggunakan broker Mosquitto awam yang sama.

    Langkah-langkahnya ialah:

    - Tambahkan pakej pip MQTT
    - Tambahkan kod untuk menyambung ke broker MQTT
    - Tambahkan kod untuk menerbitkan telemetri

    > ⚠️ Rujuk [arahan untuk menyambung ke MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) dan [arahan untuk menghantar telemetri](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) daripada pelajaran 4 jika perlu.

1. Pastikan `client_name` mencerminkan nama projek ini:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Untuk telemetri, daripada menghantar nilai cahaya, hantar nilai suhu yang dibaca daripada sensor DHT dalam sifat pada dokumen JSON yang dipanggil `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Nilai suhu tidak perlu dibaca dengan kerap — nilainya tidak banyak berubah dalam masa yang singkat, jadi tetapkan `time.sleep` kepada 10 minit:

    ```cpp
    time.sleep(10 * 60);
    ```

    > Fungsi `sleep` mengambil masa dalam saat, jadi untuk memudahkan pembacaan nilai, nilai itu diberikan sebagai hasil pengiraan. Terdapat 60s dalam seminit, jadi 10 x (60s dalam seminit) menghasilkan kelewatan selama 10 minit.

1. Jalankan kod dengan cara yang sama seperti anda menjalankan kod daripada bahagian tugasan sebelumnya. Jika anda menggunakan peranti IoT maya, pastikan app CounterFit sedang berjalan dan sensor kelembapan serta suhu telah dicipta pada pin yang betul.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) atau folder [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Anda telah berjaya menerbitkan suhu sebagai telemetri daripada peranti anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->