# Kawal lampu malam anda melalui Internet - Wio Terminal

Dalam bahagian pelajaran ini, anda akan melanggan arahan yang dihantar daripada broker MQTT ke Wio Terminal anda.

## Langgan arahan

Langkah seterusnya ialah melanggan arahan yang dihantar daripada broker MQTT dan memberikan respons kepadanya.

### Tugasan

Langgan arahan.

1. Buka projek lampu malam dalam VS Code.

1. Tambahkan kod berikut di bahagian bawah `config.h` fail untuk menentukan nama topik bagi arahan:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Nama `SERVER_COMMAND_TOPIC` ialah topik yang akan dilanggan oleh peranti untuk menerima arahan LED.

1. Tambahkan baris berikut pada penghujung `reconnectMQTTClient` fungsi untuk melanggan topik arahan apabila klien MQTT disambungkan semula:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Tambahkan kod berikut di bawah `reconnectMQTTClient` fungsi.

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

    Fungsi ini akan menjadi panggilan balik yang akan dipanggil oleh klien MQTT apabila menerima mesej daripada pelayan.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Tambahkan kod berikut pada `createMQTTClient` fungsi:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Kod ini menetapkan `clientCallback` sebagai panggilan balik yang akan dipanggil apabila mesej diterima daripada broker MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Muat naik kod ke Wio Terminal anda, kemudian gunakan Serial Monitor untuk melihat aras cahaya yang dihantar kepada broker MQTT.

1. Laraskan aras cahaya yang dikesan oleh peranti fizikal atau maya anda. Anda akan melihat mesej diterima dan arahan dihantar dalam terminal. Anda juga akan melihat LED dihidupkan dan dimatikan bergantung pada aras cahaya.

> 💁 Anda boleh menemukan kod ini dalam folder [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Anda telah berjaya menulis kod untuk peranti anda supaya memberikan respons kepada arahan daripada broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->