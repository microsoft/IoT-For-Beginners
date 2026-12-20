# Kawal lampu malam anda melalui Internet - Wio Terminal

Peranti IoT perlu dikodkan supaya berkomunikasi dengan *test.mosquitto.org* menggunakan MQTT untuk menghantar nilai telemetri bersama bacaan sensor cahaya, dan menerima arahan untuk mengawal LED.

Dalam bahagian pelajaran ini, anda akan menyambungkan Wio Terminal anda kepada broker MQTT.

## Pasang pustaka Arduino WiFi dan MQTT

Untuk berkomunikasi dengan broker MQTT, anda perlu memasang beberapa pustaka Arduino bagi menggunakan cip WiFi dalam Wio Terminal dan berkomunikasi dengan MQTT. Apabila membangunkan peranti Arduino, anda boleh menggunakan pelbagai pustaka yang mengandungi kod sumber terbuka dan menyediakan pelbagai keupayaan. Seeed menerbitkan pustaka untuk Wio Terminal yang membolehkannya berkomunikasi melalui WiFi. Pembangun lain telah menerbitkan pustaka untuk berkomunikasi dengan broker MQTT, dan anda akan menggunakan pustaka ini dengan peranti anda.

Pustaka ini disediakan sebagai kod sumber yang boleh diimport secara automatik ke dalam PlatformIO dan dikompil untuk peranti anda. Dengan cara ini, pustaka Arduino boleh berfungsi pada mana-mana peranti yang menyokong rangka kerja Arduino, dengan syarat peranti itu mempunyai perkakasan khusus yang diperlukan oleh pustaka tersebut. Sesetengah pustaka, seperti pustaka WiFi Seeed, adalah khusus untuk perkakasan tertentu.

Pustaka boleh dipasang secara global dan dikompil jika perlu, atau dipasang dalam projek tertentu. Untuk tugasan ini, pustaka akan dipasang dalam projek.

✅ Anda boleh mengetahui lebih lanjut tentang pengurusan pustaka serta cara mencari dan memasang pustaka dalam [dokumentasi pustaka PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Tugasan - pasang pustaka Arduino WiFi dan MQTT

Pasang pustaka Arduino.

1. Buka projek nightlight dalam VS Code.

1. Tambahkan yang berikut pada penghujung `platformio.ini` fail:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Ini mengimport pustaka WiFi Seeed. Sintaks `@ <number>` merujuk kepada nombor versi pustaka tertentu.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Tambahkan yang berikut kepada `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Ini mengimport [PubSubClient](https://github.com/knolleary/pubsubclient), klien MQTT Arduino

## Sambung ke WiFi

Wio Terminal kini boleh disambungkan ke WiFi.

### Tugasan - sambung ke WiFi

Sambungkan Wio Terminal kepada WiFi.

1. Cipta fail baharu dalam `src` folder yang dipanggil `config.h`. Anda boleh melakukannya dengan memilih `src` folder, atau `main.cpp` fail di dalamnya, kemudian memilih butang **Fail baharu** daripada penjelajah. Butang ini hanya muncul apabila kursor anda berada di atas penjelajah.

    ![Butang fail baharu](../../../../../translated_images/ms/vscode-new-file-button.182702340fe6723c.webp)

1. Tambahkan kod berikut pada fail ini untuk mentakrifkan pemalar bagi kelayakan WiFi anda:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Gantikan `<SSID>` dengan SSID WiFi anda. Gantikan `<PASSWORD>` dengan kata laluan WiFi anda.

1. Buka fail `main.cpp` fail

1. Tambahkan arahan `#include` berikut pada bahagian atas fail:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Ini menyertakan fail pengepala untuk pustaka yang anda tambahkan sebelum ini, serta fail pengepala konfigurasi. Fail pengepala ini diperlukan supaya PlatformIO menyertakan kod daripada pustaka. Tanpa menyertakan fail pengepala ini secara jelas, sesetengah kod tidak akan dikompil dan anda akan mendapat ralat pengkompil.

1. Tambahkan kod berikut di atas fungsi `setup` :

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Kod ini berulang selagi peranti tidak disambungkan ke WiFi, dan cuba menyambung menggunakan SSID serta kata laluan daripada fail pengepala konfigurasi.

1. Tambahkan panggilan kepada fungsi ini di bahagian bawah fungsi `setup` , selepas pin dikonfigurasikan.

    ```cpp
    connectWiFi();
    ```

1. Muat naik kod ini ke peranti anda untuk menyemak sama ada sambungan WiFi berfungsi. Anda sepatutnya melihat perkara ini dalam Monitor Bersiri.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Sambung ke MQTT

Setelah Wio Terminal disambungkan ke WiFi, ia boleh menyambung kepada broker MQTT.

### Tugasan - sambung ke MQTT

Sambung kepada broker MQTT.

1. Tambahkan kod berikut di bahagian bawah fail `config.h` untuk mentakrifkan butiran sambungan bagi broker MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Gantikan `<ID>` dengan ID unik yang akan digunakan sebagai nama klien peranti ini, dan kemudian untuk topik yang diterbitkan dan dilanggan oleh peranti ini. Broker *test.mosquitto.org* adalah awam dan digunakan oleh ramai orang, termasuk pelajar lain yang sedang mengikuti tugasan ini. Nama klien MQTT dan nama topik yang unik memastikan kod anda tidak bercanggah dengan kod orang lain. Anda juga memerlukan ID ini apabila mencipta kod pelayan kemudian dalam tugasan ini.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Buka fail `main.cpp` , dan tambahkan kod berikut di bawah fungsi `connectWiFi` dan di atas fungsi `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Kod ini mencipta klien WiFi menggunakan pustaka WiFi Wio Terminal dan menggunakannya untuk mencipta klien MQTT.

1. Di bawah kod ini, tambahkan yang berikut:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Fungsi ini menguji sambungan kepada broker MQTT dan menyambung semula jika sambungan terputus. Fungsi ini berulang sepanjang masa sambungan terputus dan cuba menyambung menggunakan nama klien unik yang ditakrifkan dalam fail pengepala konfigurasi.

    If the connection fails, it retries after 5 seconds.

1. Tambahkan kod berikut di bawah fungsi `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Kod ini menetapkan broker MQTT untuk klien, serta menyediakan panggil balik apabila mesej diterima. Kemudian, kod ini cuba menyambung kepada broker.

1. Panggil fungsi `createMQTTClient` dalam fungsi `setup` selepas WiFi disambungkan.

1. Gantikan keseluruhan fungsi `loop` dengan yang berikut:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Kod ini bermula dengan menyambung semula kepada broker MQTT. Sambungan ini boleh terputus dengan mudah, jadi sebaiknya semak secara berkala dan sambung semula jika perlu. Kemudian, kod ini memanggil kaedah `loop` pada klien MQTT untuk memproses sebarang mesej yang diterima pada topik yang dilanggan. Aplikasi ini menggunakan satu bebenang, jadi mesej tidak boleh diterima pada bebenang latar belakang. Oleh itu, masa dalam bebenang utama perlu diperuntukkan untuk memproses sebarang mesej yang menunggu pada sambungan rangkaian.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Muat naik kod ke Wio Terminal anda, dan gunakan Monitor Bersiri untuk melihat peranti menyambung ke WiFi dan MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Anda boleh mendapatkan kod ini dalam folder [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Anda telah berjaya menyambungkan peranti anda kepada broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->