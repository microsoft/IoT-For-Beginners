# Kawal lampu malam anda melalui Internet - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menghantar telemetri dengan aras cahaya daripada Wio Terminal anda kepada broker MQTT.

## Pasang pustaka JSON Arduino

Cara popular untuk menghantar mesej melalui MQTT adalah dengan menggunakan JSON. Terdapat pustaka Arduino untuk JSON yang memudahkan pembacaan dan penulisan dokumen JSON.

### Tugasan

Pasang pustaka Arduino JSON.

1. Buka projek lampu malam dalam VS Code.

1. Tambahkan baris berikut sebagai baris tambahan pada `lib_deps` senarai dalam `platformio.ini` fail:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ini mengimport [ArduinoJson](https://arduinojson.org), iaitu pustaka Arduino JSON.

## Terbitkan telemetri

Langkah seterusnya ialah mencipta dokumen JSON yang mengandungi telemetri dan menghantarnya kepada broker MQTT.

### Tugasan - terbitkan telemetri

Terbitkan telemetri kepada broker MQTT.

1. Tambahkan kod berikut pada bahagian bawah `config.h` fail untuk mentakrifkan nama topik telemetri bagi broker MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Topik `CLIENT_TELEMETRY_TOPIC` ialah topik yang akan digunakan oleh peranti untuk menerbitkan aras cahaya.

1. Buka `main.cpp` fail

1. Tambahkan yang berikut `#include` arahan pada bahagian atas fail:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Tambahkan kod berikut di dalam fungsi `loop` , sejurus sebelum `delay`:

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

    Kod ini membaca aras cahaya dan mencipta dokumen JSON menggunakan ArduinoJson yang mengandungi aras tersebut. Dokumen ini kemudiannya disirikan menjadi rentetan dan diterbitkan pada topik MQTT telemetri oleh klien MQTT.

1. Muat naik kod ke Wio Terminal anda, dan gunakan Serial Monitor untuk melihat aras cahaya yang dihantar kepada broker MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Anda telah berjaya menghantar telemetri daripada peranti anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->