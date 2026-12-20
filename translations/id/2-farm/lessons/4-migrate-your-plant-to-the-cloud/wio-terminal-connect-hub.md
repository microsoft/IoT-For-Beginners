# Hubungkan perangkat IoT Anda ke cloud - Wio Terminal

Pada bagian pelajaran ini, Anda akan menghubungkan Wio Terminal ke IoT Hub untuk mengirim telemetri dan menerima perintah.

## Hubungkan perangkat Anda ke IoT Hub

Langkah berikutnya adalah menghubungkan perangkat Anda ke IoT Hub.

### Tugas - hubungkan ke IoT Hub

1. Buka `soil-moisture-sensor` proyek di VS Code

1. Buka `platformio.ini` file. Hapus dependensi pustaka `knolleary/PubSubClient` . Pustaka ini digunakan untuk terhubung ke broker MQTT publik, dan tidak diperlukan untuk terhubung ke IoT Hub.

1. Tambahkan dependensi pustaka berikut:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Pustaka `Seeed Arduino RTC` menyediakan kode untuk berinteraksi dengan jam waktu nyata di Wio Terminal, yang digunakan untuk melacak waktu. Pustaka lainnya memungkinkan perangkat IoT Anda terhubung ke IoT Hub.

1. Tambahkan berikut ini di bagian bawah `platformio.ini` file:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Ini menetapkan flag compiler yang diperlukan saat mengompilasi kode Arduino IoT Hub.

1. Buka `config.h` file header. Hapus semua pengaturan MQTT dan tambahkan konstanta berikut untuk string koneksi perangkat:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Ganti `<connection string>` dengan string koneksi perangkat yang Anda salin sebelumnya.

1. Koneksi ke IoT Hub menggunakan token berbasis waktu. Artinya, perangkat IoT perlu mengetahui waktu saat ini. Tidak seperti sistem operasi seperti Windows, macOS, atau Linux, mikrokontroler tidak menyinkronkan waktu saat ini secara otomatis melalui Internet. Artinya, Anda perlu menambahkan kode untuk mendapatkan waktu saat ini dari [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. Setelah waktu diperoleh, waktu tersebut dapat disimpan di jam waktu nyata pada Wio Terminal, sehingga waktu yang tepat dapat diminta di kemudian hari, dengan asumsi perangkat tidak kehilangan daya. Tambahkan file baru bernama `ntp.h` dengan kode berikut:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Detail kode ini berada di luar cakupan pelajaran ini. Kode ini mendefinisikan fungsi bernama `initTime` yang mendapatkan waktu saat ini dari server NTP dan menggunakannya untuk mengatur jam pada Wio Terminal.

1. Buka `main.cpp` file dan hapus semua kode MQTT, termasuk `PubSubClient.h` file header, deklarasi variabel `PubSubClient` , serta metode `reconnectMQTTClient` dan `createMQTTClient` , juga setiap pemanggilan variabel dan metode tersebut. File ini hanya boleh berisi kode untuk terhubung ke WiFi, mendapatkan kelembapan tanah, dan membuat dokumen JSON yang memuatnya.

1. Tambahkan `#include` direktif berikut di bagian atas `main.cpp` file untuk menyertakan file header pustaka IoT Hub dan untuk mengatur waktu:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Tambahkan pemanggilan berikut di akhir fungsi `setup` untuk mengatur waktu saat ini:

    ```cpp
    initTime();
    ```

1. Tambahkan deklarasi variabel berikut di bagian atas file, tepat di bawah direktif include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Ini mendeklarasikan sebuah `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, yaitu handle untuk koneksi ke IoT Hub.

1. Di bawahnya, tambahkan kode berikut:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Ini mendeklarasikan fungsi callback yang akan dipanggil saat status koneksi ke IoT Hub berubah, misalnya saat terhubung atau terputus. Statusnya dikirim ke port serial.

1. Di bawahnya, tambahkan fungsi untuk terhubung ke IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Kode ini menginisialisasi kode pustaka IoT Hub, lalu membuat koneksi menggunakan string koneksi di file header `config.h` . Koneksi ini menggunakan MQTT. Jika koneksi gagal, pesan akan dikirim ke port serial - jika Anda melihatnya pada output, periksa string koneksinya. Terakhir, callback status koneksi disiapkan.

1. Panggil fungsi ini di dalam fungsi `setup` di bawah pemanggilan `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Sama seperti klien MQTT, kode ini berjalan pada satu thread sehingga memerlukan waktu untuk memproses pesan yang dikirim oleh hub maupun yang dikirim ke hub. Tambahkan kode berikut di bagian atas fungsi `loop` untuk melakukannya:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Bangun dan unggah kode ini. Anda akan melihat koneksi di monitor serial:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Pada output, Anda dapat melihat waktu NTP yang diambil, lalu klien perangkat terhubung. Proses koneksi dapat memerlukan waktu beberapa detik, jadi Anda mungkin melihat kelembapan tanah pada output saat perangkat sedang terhubung.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Kirim telemetri

Setelah perangkat terhubung, Anda dapat mengirim telemetri ke IoT Hub, bukan ke broker MQTT.

### Tugas - kirim telemetri

1. Tambahkan fungsi berikut di atas fungsi `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Kode ini membuat pesan IoT Hub dari string yang diteruskan sebagai parameter, mengirimkannya ke hub, lalu membersihkan objek pesan.

1. Panggil kode ini di dalam fungsi `loop` , tepat setelah baris yang mengirim telemetri ke port serial:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Tangani perintah

Perangkat Anda perlu menangani perintah dari kode server untuk mengendalikan relai. Perintah ini dikirim sebagai permintaan metode langsung.

## Tugas - tangani permintaan metode langsung

1. Tambahkan kode berikut sebelum fungsi `connectIoTHub` :

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Kode ini mendefinisikan metode callback yang dapat dipanggil oleh pustaka IoT Hub saat menerima permintaan metode langsung. Metode yang diminta dikirim dalam parameter `method_name` . Fungsi ini mencetak metode yang dipanggil ke port serial, lalu menyalakan atau mematikan relai, bergantung pada nama metode.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Tambahkan kode berikut di akhir fungsi `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Permintaan metode langsung memerlukan respons, dan respons terdiri dari dua bagian - respons dalam bentuk teks dan kode pengembalian. Kode ini akan membuat hasil berupa dokumen JSON berikut:

    ```JSON
    {
        "Result": ""
    }
    ```

    Selanjutnya, hasil ini disalin ke parameter `response` , dan ukuran respons ini ditetapkan dalam parameter `response_size` . Kode ini kemudian mengembalikan `IOTHUB_CLIENT_OK` untuk menunjukkan bahwa metode berhasil ditangani.

1. Hubungkan callback dengan menambahkan kode berikut di akhir fungsi `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Fungsi `loop` akan memanggil fungsi `IoTHubDeviceClient_LL_DoWork` untuk memproses peristiwa yang dikirim oleh IoT Hub. Fungsi ini hanya dipanggil setiap 10 detik karena `delay`, yang berarti metode langsung hanya diproses setiap 10 detik. Agar lebih efisien, jeda 10 detik dapat diterapkan sebagai sejumlah jeda yang lebih singkat, dengan memanggil `IoTHubDeviceClient_LL_DoWork` setiap kali. Untuk melakukannya, tambahkan kode berikut di atas fungsi `loop` :

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Kode ini akan berulang kali menjalankan loop, memanggil `IoTHubDeviceClient_LL_DoWork` dan memberi jeda selama 100 md setiap kali. Proses ini akan diulang sebanyak yang diperlukan untuk memberi jeda selama waktu yang ditentukan dalam parameter  `delay_time` . Artinya, perangkat menunggu paling lama 100 md untuk memproses permintaan metode langsung.

1. Di dalam fungsi `loop` , hapus pemanggilan `IoTHubDeviceClient_LL_DoWork`dan ganti pemanggilan `delay(10000)` dengan kode berikut untuk memanggil fungsi baru ini:

    ```cpp
    work_delay(10000);
    ```

> 💁 Anda dapat menemukan kode ini di folder [kode/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Program sensor kelembapan tanah Anda kini terhubung ke IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->