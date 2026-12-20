# Kendalikan lampu malam Anda melalui Internet - Wio Terminal

Perangkat IoT perlu diprogram agar dapat berkomunikasi dengan *test.mosquitto.org* menggunakan MQTT untuk mengirim nilai telemetri berupa pembacaan sensor cahaya, serta menerima perintah untuk mengendalikan LED.

Pada bagian pelajaran ini, Anda akan menghubungkan Wio Terminal ke broker MQTT.

## Instal pustaka Arduino WiFi dan MQTT

Untuk berkomunikasi dengan broker MQTT, Anda perlu menginstal beberapa pustaka Arduino untuk menggunakan chip WiFi di Wio Terminal dan berkomunikasi dengan MQTT. Saat mengembangkan perangkat Arduino, Anda dapat menggunakan beragam pustaka yang berisi kode sumber terbuka dan menyediakan berbagai macam kemampuan. Seeed menerbitkan pustaka untuk Wio Terminal yang memungkinkannya berkomunikasi melalui WiFi. Pengembang lain telah menerbitkan pustaka untuk berkomunikasi dengan broker MQTT, dan Anda akan menggunakannya bersama perangkat Anda.

Pustaka ini disediakan sebagai kode sumber yang dapat diimpor secara otomatis ke PlatformIO dan dikompilasi untuk perangkat Anda. Dengan cara ini, pustaka Arduino dapat digunakan pada perangkat apa pun yang mendukung kerangka kerja Arduino, dengan asumsi perangkat tersebut memiliki perangkat keras khusus yang diperlukan oleh pustaka tersebut. Beberapa pustaka, seperti pustaka WiFi Seeed, hanya ditujukan untuk perangkat keras tertentu.

Pustaka dapat diinstal secara global dan dikompilasi bila diperlukan, atau diinstal dalam proyek tertentu. Untuk tugas ini, pustaka akan diinstal ke dalam proyek.

✅ Anda dapat mempelajari lebih lanjut tentang pengelolaan pustaka serta cara mencari dan menginstal pustaka di [dokumentasi pustaka PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Tugas - instal pustaka Arduino WiFi dan MQTT

Instal pustaka Arduino.

1. Buka proyek nightlight di VS Code.

1. Tambahkan yang berikut ini di akhir `platformio.ini` berkas:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Ini mengimpor pustaka WiFi Seeed. Sintaks `@ <number>` merujuk pada nomor versi pustaka tertentu.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Tambahkan yang berikut ini ke `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Ini mengimpor [PubSubClient](https://github.com/knolleary/pubsubclient), klien MQTT Arduino

## Hubungkan ke WiFi

Kini Wio Terminal dapat dihubungkan ke WiFi.

### Tugas - hubungkan ke WiFi

Hubungkan Wio Terminal ke WiFi.

1. Buat berkas baru di `src` folder bernama `config.h`. Anda dapat melakukannya dengan memilih `src` folder, atau `main.cpp` berkas di dalamnya, lalu memilih tombol **Berkas baru** dari penjelajah. Tombol ini hanya muncul saat kursor berada di atas penjelajah.

    ![Tombol berkas baru](../../../../../translated_images/id/vscode-new-file-button.182702340fe6723c.webp)

1. Tambahkan kode berikut ke berkas ini untuk menentukan konstanta bagi kredensial WiFi Anda:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Ganti `<SSID>` dengan SSID WiFi Anda. Ganti `<PASSWORD>` dengan kata sandi WiFi Anda.

1. Buka berkas `main.cpp` berkas

1. Tambahkan direktif `#include` berikut di bagian atas berkas:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Ini menyertakan berkas header untuk pustaka yang Anda tambahkan sebelumnya, serta berkas header konfigurasi. Berkas header ini diperlukan agar PlatformIO menyertakan kode dari pustaka. Tanpa menyertakan berkas header ini secara eksplisit, sebagian kode tidak akan dikompilasi dan Anda akan mendapatkan kesalahan kompiler.

1. Tambahkan kode berikut di atas `setup` fungsi:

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

    Kode ini melakukan pengulangan selama perangkat belum terhubung ke WiFi, dan mencoba menyambungkan menggunakan SSID dan kata sandi dari berkas header konfigurasi.

1. Tambahkan pemanggilan fungsi ini di bagian bawah `setup` fungsi, setelah pin dikonfigurasi.

    ```cpp
    connectWiFi();
    ```

1. Unggah kode ini ke perangkat Anda untuk memeriksa apakah koneksi WiFi berfungsi. Anda seharusnya melihat ini di monitor serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Hubungkan ke MQTT

Setelah Wio Terminal terhubung ke WiFi, perangkat dapat terhubung ke broker MQTT.

### Tugas - hubungkan ke MQTT

Hubungkan ke broker MQTT.

1. Tambahkan kode berikut di bagian bawah `config.h` berkas untuk menentukan detail koneksi broker MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Ganti `<ID>` dengan ID unik yang akan digunakan sebagai nama klien perangkat ini, dan nantinya untuk topik yang diterbitkan dan diikuti perangkat ini. Broker *test.mosquitto.org* bersifat publik dan digunakan oleh banyak orang, termasuk siswa lain yang mengerjakan tugas ini. Nama klien MQTT dan nama topik yang unik memastikan kode Anda tidak berbenturan dengan kode orang lain. Anda juga akan memerlukan ID ini saat membuat kode server nanti dalam tugas ini.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Buka berkas `main.cpp` dan tambahkan kode berikut di bawah `connectWiFi` fungsi dan di atas `setup` fungsi:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Kode ini membuat klien WiFi menggunakan pustaka WiFi Wio Terminal, lalu menggunakannya untuk membuat klien MQTT.

1. Di bawah kode ini, tambahkan yang berikut:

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

    Fungsi ini menguji koneksi ke broker MQTT dan menyambungkan kembali jika koneksi terputus. Fungsi ini terus berulang selama belum terhubung dan mencoba menyambungkan menggunakan nama klien unik yang ditentukan dalam berkas header konfigurasi.

    If the connection fails, it retries after 5 seconds.

1. Tambahkan kode berikut di bawah `reconnectMQTTClient` fungsi:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Kode ini menetapkan broker MQTT untuk klien, sekaligus menyiapkan fungsi callback yang dijalankan saat pesan diterima. Kemudian, kode ini mencoba menyambungkan ke broker.

1. Panggil fungsi `createMQTTClient` di dalam fungsi `setup` setelah WiFi terhubung.

1. Ganti seluruh fungsi `loop` dengan yang berikut:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Kode ini dimulai dengan menyambungkan kembali ke broker MQTT. Koneksi ini dapat mudah terputus, jadi sebaiknya periksa secara berkala dan sambungkan kembali jika perlu. Selanjutnya, kode ini memanggil `loop` metode pada klien MQTT untuk memproses pesan yang masuk pada topik yang diikuti. Aplikasi ini berjalan dalam satu utas, jadi pesan tidak dapat diterima melalui utas latar belakang. Karena itu, waktu pada utas utama perlu dialokasikan untuk memproses pesan apa pun yang menunggu di koneksi jaringan.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Unggah kode ke Wio Terminal, lalu gunakan Serial Monitor untuk melihat perangkat terhubung ke WiFi dan MQTT.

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

> 💁 Anda dapat menemukan kode ini di folder [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Perangkat Anda berhasil terhubung ke broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->