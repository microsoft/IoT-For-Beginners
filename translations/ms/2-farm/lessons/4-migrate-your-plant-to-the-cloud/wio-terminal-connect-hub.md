# Sambungkan peranti IoT anda ke awan - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menyambungkan Wio Terminal anda ke IoT Hub untuk menghantar telemetri dan menerima arahan.

## Sambungkan peranti anda ke IoT Hub

Langkah seterusnya ialah menyambungkan peranti anda ke IoT Hub.

### Tugasan - sambungkan ke IoT Hub

1. Buka `soil-moisture-sensor` projek dalam VS Code

1. Buka `platformio.ini` fail. Buang `knolleary/PubSubClient` kebergantungan pustaka. Ini digunakan untuk menyambung ke broker MQTT awam, dan tidak diperlukan untuk menyambung ke IoT Hub.

1. Tambah kebergantungan pustaka berikut:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Pustaka `Seeed Arduino RTC` menyediakan kod untuk berinteraksi dengan jam masa nyata dalam Wio Terminal, yang digunakan untuk menjejak masa. Pustaka-pustaka selebihnya membolehkan peranti IoT anda menyambung ke IoT Hub.

1. Tambahkan yang berikut di bahagian bawah `platformio.ini` fail:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Ini menetapkan bendera pengkompil yang diperlukan semasa menyusun kod Arduino IoT Hub.

1. Buka `config.h` fail pengepala. Buang semua tetapan MQTT dan tambah pemalar berikut untuk rentetan sambungan peranti:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Gantikan `<connection string>` dengan rentetan sambungan untuk peranti anda yang telah anda salin sebelum ini.

1. Sambungan ke IoT Hub menggunakan token berasaskan masa. Ini bermakna peranti IoT perlu mengetahui masa semasa. Tidak seperti sistem pengendalian seperti Windows, macOS atau Linux, mikropengawal tidak menyegerakkan masa semasa secara automatik melalui Internet. Ini bermakna anda perlu menambah kod untuk mendapatkan masa semasa daripada pelayan [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Setelah masa diperoleh, masa itu boleh disimpan dalam jam masa nyata pada Wio Terminal, supaya masa yang betul boleh diminta pada tarikh kemudian, dengan andaian peranti tidak kehilangan kuasa. Tambahkan fail baharu bernama `ntp.h` dengan kod berikut:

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

    Butiran kod ini di luar skop pelajaran ini. Kod ini mentakrifkan fungsi bernama `initTime` yang mendapatkan masa semasa daripada pelayan NTP dan menggunakannya untuk menetapkan jam pada Wio Terminal.

1. Buka `main.cpp` fail dan buang semua kod MQTT, termasuk `PubSubClient.h` fail pengepala, pengisytiharan pemboleh ubah `PubSubClient` , `reconnectMQTTClient` dan `createMQTTClient` kaedah, serta sebarang panggilan kepada pemboleh ubah dan kaedah ini. Fail ini sepatutnya hanya mengandungi kod untuk menyambung ke WiFi, mendapatkan kelembapan tanah dan mencipta dokumen JSON yang mengandungi nilainya.

1. Tambahkan arahan `#include` berikut di bahagian atas `main.cpp` fail untuk menyertakan fail pengepala bagi pustaka IoT Hub dan untuk menetapkan masa:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Tambahkan panggilan berikut di hujung fungsi `setup` untuk menetapkan masa semasa:

    ```cpp
    initTime();
    ```

1. Tambahkan pengisytiharan pemboleh ubah berikut di bahagian atas fail, betul-betul di bawah arahan include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Ini mengisytiharkan `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, iaitu pemegang kepada sambungan ke IoT Hub.

1. Di bawahnya, tambahkan kod berikut:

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

    Ini mengisytiharkan fungsi panggil balik yang akan dipanggil apabila status sambungan ke IoT Hub berubah, seperti semasa menyambung atau memutuskan sambungan. Status tersebut dihantar ke port bersiri.

1. Di bawahnya, tambahkan fungsi untuk menyambung ke IoT Hub:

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

    Kod ini memulakan kod pustaka IoT Hub, kemudian mencipta sambungan menggunakan rentetan sambungan dalam fail pengepala `config.h` . Sambungan ini berasaskan MQTT. Jika sambungan gagal, maklumat ini dihantar ke port bersiri - jika anda melihatnya dalam output, periksa rentetan sambungan. Akhir sekali, panggil balik status sambungan disediakan.

1. Panggil fungsi ini dalam fungsi `setup` di bawah panggilan kepada `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Sama seperti klien MQTT, kod ini berjalan pada satu utas sahaja, jadi ia memerlukan masa untuk memproses mesej yang dihantar oleh hab dan mesej yang dihantar ke hab. Tambahkan yang berikut di bahagian atas fungsi `loop` untuk melakukannya:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Bina dan muat naik kod ini. Anda akan melihat sambungan tersebut dalam pemantau bersiri:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Dalam output, anda boleh melihat masa NTP diperoleh, diikuti oleh klien peranti yang menyambung. Sambungan mungkin mengambil masa beberapa saat, jadi anda mungkin melihat kelembapan tanah dalam output sementara peranti sedang menyambung.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Hantar telemetri

Kini peranti anda telah disambungkan, anda boleh menghantar telemetri ke IoT Hub dan bukannya ke broker MQTT.

### Tugasan - hantar telemetri

1. Tambahkan fungsi berikut di atas fungsi `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Kod ini mencipta mesej IoT Hub daripada rentetan yang diluluskan sebagai parameter, menghantarnya ke hab, kemudian membersihkan objek mesej.

1. Panggil kod ini dalam fungsi `loop` , betul-betul selepas baris yang menghantar telemetri ke port bersiri:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Kendalikan arahan

Peranti anda perlu mengendalikan arahan daripada kod pelayan untuk mengawal geganti. Arahan ini dihantar sebagai permintaan kaedah langsung.

## Tugasan - kendalikan permintaan kaedah langsung

1. Tambahkan kod berikut sebelum fungsi `connectIoTHub` :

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

    Kod ini mentakrifkan kaedah panggil balik yang boleh dipanggil oleh pustaka IoT Hub apabila pustaka itu menerima permintaan kaedah langsung. Kaedah yang diminta dihantar dalam parameter `method_name` . Fungsi ini mencetak nama kaedah yang dipanggil ke port bersiri, kemudian menghidupkan atau mematikan geganti bergantung pada nama kaedah tersebut.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Tambahkan kod berikut di hujung fungsi `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Permintaan kaedah langsung memerlukan respons, dan respons tersebut terdiri daripada dua bahagian - respons dalam bentuk teks dan kod pulangan. Kod ini akan mencipta hasil dalam bentuk dokumen JSON berikut:

    ```JSON
    {
        "Result": ""
    }
    ```

    Kemudian, hasil ini disalin ke dalam parameter `response` , dan saiz respons ini ditetapkan dalam parameter `response_size` . Kod ini kemudian memulangkan `IOTHUB_CLIENT_OK` untuk menunjukkan bahawa kaedah itu telah dikendalikan dengan betul.

1. Sambungkan panggil balik dengan menambahkan yang berikut di hujung fungsi `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Fungsi `loop` akan memanggil fungsi `IoTHubDeviceClient_LL_DoWork` untuk memproses peristiwa yang dihantar oleh IoT Hub. Fungsi ini hanya dipanggil setiap 10 saat disebabkan oleh `delay`, bermakna kaedah langsung hanya diproses setiap 10 saat. Untuk menjadikannya lebih cekap, kelewatan 10 saat boleh dilaksanakan sebagai beberapa kelewatan yang lebih singkat, dengan memanggil `IoTHubDeviceClient_LL_DoWork` setiap kali. Untuk melakukannya, tambahkan kod berikut di atas fungsi `loop` :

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

    Kod ini akan menggelung berulang kali, memanggil `IoTHubDeviceClient_LL_DoWork` dan menunggu selama 100ms setiap kali. Ini akan dilakukan sebanyak yang diperlukan untuk menunggu selama tempoh masa yang diberikan dalam parameter  `delay_time` . Ini bermakna peranti menunggu paling lama 100ms untuk memproses permintaan kaedah langsung.

1. Dalam fungsi `loop` , buang panggilan kepada `IoTHubDeviceClient_LL_DoWork`, dan gantikan panggilan `delay(10000)` dengan yang berikut untuk memanggil fungsi baharu ini:

    ```cpp
    work_delay(10000);
    ```

> 💁 Anda boleh menemukan kod ini dalam [kod/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) folder.

😀 Program penderia kelembapan tanah anda kini disambungkan ke IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->