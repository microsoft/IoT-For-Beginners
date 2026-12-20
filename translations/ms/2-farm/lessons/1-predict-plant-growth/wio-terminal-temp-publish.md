# Terbitkan suhu - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menerbitkan nilai suhu yang dikesan oleh Wio Terminal melalui MQTT supaya nilai tersebut boleh digunakan kemudian untuk mengira GDD.

## Terbitkan suhu

Setelah suhu dibaca, suhu itu boleh diterbitkan melalui MQTT kepada beberapa kod 'pelayan' yang akan membaca nilai tersebut dan menyimpannya supaya sedia digunakan untuk pengiraan GDD. Pengawal mikro tidak membaca masa daripada Internet dan menjejaki masa dengan jam masa nyata secara terus; peranti perlu diprogramkan untuk berbuat demikian, dengan andaian peranti itu mempunyai perkakasan yang diperlukan.

Untuk memudahkan pelajaran ini, masa tidak akan dihantar bersama data sensor. Sebaliknya, masa boleh ditambahkan kemudian oleh kod pelayan apabila menerima mesej.

### Tugasan

Programkan peranti untuk menerbitkan data suhu.

1. Buka `temperature-sensor` projek Wio Terminal

1. Ulangi langkah yang anda lakukan dalam pelajaran 4 untuk menyambung ke MQTT dan menghantar telemetri. Anda akan menggunakan broker Mosquitto awam yang sama.

    Langkah-langkahnya ialah:

    - Tambahkan pustaka WiFi dan MQTT Seeed pada `.ini` fail
    - Tambahkan fail konfigurasi dan kod untuk menyambung ke WiFi
    - Tambahkan kod untuk menyambung ke broker MQTT
    - Tambahkan kod untuk menerbitkan telemetri

    > ⚠️ Rujuk [arahan untuk menyambung ke MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) dan [arahan untuk menghantar telemetri](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) daripada pelajaran 4 jika perlu.

1. Pastikan `CLIENT_NAME` dalam `config.h` fail pengepala mencerminkan projek ini:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Untuk telemetri, daripada menghantar nilai cahaya, hantar nilai suhu yang dibaca daripada sensor DHT dalam sifat pada dokumen JSON yang dipanggil `temperature` dengan mengubah `loop` fungsi dalam `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Nilai suhu tidak perlu dibaca dengan kerap — nilainya tidak banyak berubah dalam masa yang singkat, jadi tetapkan `delay` dalam `loop` fungsi kepada 10 minit:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Fungsi `delay` menerima masa dalam milisaat, jadi untuk memudahkan pembacaan, nilai itu diberikan sebagai hasil pengiraan. 1,000ms dalam sesaat, 60s dalam seminit, jadi 10 x (60s dalam seminit) x (1000ms dalam sesaat) memberikan lengah selama 10 minit.

1. Muat naik kod ini ke Wio Terminal anda, kemudian gunakan monitor bersiri untuk melihat suhu yang dihantar ke broker MQTT.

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

> 💁 Anda boleh menemukan kod ini dalam folder [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Anda telah berjaya menerbitkan suhu sebagai telemetri daripada peranti anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->