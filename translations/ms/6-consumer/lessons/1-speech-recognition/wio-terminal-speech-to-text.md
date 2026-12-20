# Pertuturan kepada teks - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menukar pertuturan dalam audio yang dirakam kepada teks menggunakan perkhidmatan pertuturan.

## Hantar audio kepada perkhidmatan pertuturan

Audio boleh dihantar kepada perkhidmatan pertuturan menggunakan REST API. Untuk menggunakan perkhidmatan pertuturan, anda perlu meminta token akses terlebih dahulu, kemudian menggunakan token itu untuk mengakses REST API. Token akses ini tamat tempoh selepas 10 minit, jadi kod anda perlu memintanya secara berkala untuk memastikan token sentiasa terkini.

### Tugasan - dapatkan token akses

1. Buka `smart-timer` projek jika belum dibuka.

1. Tambahkan kebergantungan pustaka berikut pada `platformio.ini` fail untuk mengakses WiFi dan mengendalikan JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Tambahkan kod berikut pada `config.h` fail pengepala:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Gantikan `<SSID>` dan `<PASSWORD>` dengan nilai yang berkaitan untuk WiFi anda.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Sama seperti semasa menyambung kepada Custom Vision, anda perlu menggunakan sambungan HTTPS untuk menyambung kepada perkhidmatan yang mengeluarkan token. Pada hujung `config.h`, tambahkan kod berikut:

    ```cpp
    const char *TOKEN_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQAueRcfuAIek/4tmDg0xQwDANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwNjCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBALVGARl56bx3KBUSGuPc4H5uoNFkFH4e7pvTCxRi4j/+z+Xb\r\n"
        "wjEz+5CipDOqjx9/jWjskL5dk7PaQkzItidsAAnDCW1leZBOIi68Lff1bjTeZgMY\r\n"
        "iwdRd3Y39b/lcGpiuP2d23W95YHkMMT8IlWosYIX0f4kYb62rphyfnAjYb/4Od99\r\n"
        "ThnhlAxGtfvSbXcBVIKCYfZgqRvV+5lReUnd1aNjRYVzPOoifgSx2fRyy1+pO1Uz\r\n"
        "aMMNnIOE71bVYW0A1hr19w7kOb0KkJXoALTDDj1ukUEDqQuBfBxReL5mXiu1O7WG\r\n"
        "0vltg0VZ/SZzctBsdBlx1BkmWYBW261KZgBivrql5ELTKKd8qgtHcLQA5fl6JB0Q\r\n"
        "gs5XDaWehN86Gps5JW8ArjGtjcWAIP+X8CQaWfaCnuRm6Bk/03PQWhgdi84qwA0s\r\n"
        "sRfFJwHUPTNSnE8EiGVk2frt0u8PG1pwSQsFuNJfcYIHEv1vOzP7uEOuDydsmCjh\r\n"
        "lxuoK2n5/2aVR3BMTu+p4+gl8alXoBycyLmj3J/PUgqD8SL5fTCUegGsdia/Sa60\r\n"
        "N2oV7vQ17wjMN+LXa2rjj/b4ZlZgXVojDmAjDwIRdDUujQu0RVsJqFLMzSIHpp2C\r\n"
        "Zp7mIoLrySay2YYBu7SiNwL95X6He2kS8eefBBHjzwW/9FxGqry57i71c2cDAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQU1cFnOsKjnfR3UltZEjgp5lVou6UwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQB2oWc93fB8esci/8esixj++N22meiGDjgF\r\n"
        "+rA2LUK5IOQOgcUSTGKSqF9lYfAxPjrqPjDCUPHCURv+26ad5P/BYtXtbmtxJWu+\r\n"
        "cS5BhMDPPeG3oPZwXRHBJFAkY4O4AF7RIAAUW6EzDflUoDHKv83zOiPfYGcpHc9s\r\n"
        "kxAInCedk7QSgXvMARjjOqdakor21DTmNIUotxo8kHv5hwRlGhBJwps6fEVi1Bt0\r\n"
        "trpM/3wYxlr473WSPUFZPgP1j519kLpWOJ8z09wxay+Br29irPcBYv0GMXlHqThy\r\n"
        "8y4m/HyTQeI2IMvMrQnwqPpY+rLIXyviI2vLoI+4xKE4Rn38ZZ8m\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

    Ini ialah sijil yang sama seperti yang anda gunakan semasa menyambung kepada Custom Vision.

1. Tambahkan arahan include untuk fail pengepala WiFi dan fail pengepala konfigurasi pada bahagian atas `main.cpp` fail:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Tambahkan kod untuk menyambung kepada WiFi dalam `main.cpp` di atas `setup` fungsi:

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

1. Panggil fungsi ini daripada `setup` fungsi selepas sambungan bersiri diwujudkan:

    ```cpp
    connectWiFi();
    ```

1. Cipta fail pengepala baharu dalam `src` folder yang dipanggil `speech_to_text.h`. Dalam fail pengepala ini, tambahkan kod berikut:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "mic.h"
    
    class SpeechToText
    {
    public:

    private:

    };

    SpeechToText speechToText;
    ```

    Ini menyertakan beberapa fail pengepala yang diperlukan untuk sambungan HTTP, konfigurasi dan fail pengepala `mic.h` , serta mentakrifkan kelas yang dipanggil `SpeechToText`, sebelum mengisytiharkan tika kelas itu yang boleh digunakan kemudian.

1. Tambahkan 2 medan berikut pada bahagian `private` kelas ini:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    ialah `_token_client` Klien WiFi yang menggunakan HTTPS dan akan digunakan untuk mendapatkan token akses. Token ini kemudian akan disimpan dalam `_access_token`.

1. Tambahkan kaedah berikut pada bahagian `private` :

    ```cpp
    String getAccessToken()
    {
        char url[128];
        sprintf(url, TOKEN_URL, SPEECH_LOCATION);
    
        HTTPClient httpClient;
        httpClient.begin(_token_client, url);
    
        httpClient.addHeader("Ocp-Apim-Subscription-Key", SPEECH_API_KEY);
        int httpResultCode = httpClient.POST("{}");
    
        if (httpResultCode != 200)
        {
            Serial.println("Error getting access token, trying again...");
            delay(10000);
            return getAccessToken();
        }
    
        Serial.println("Got access token.");
        String result = httpClient.getString();
    
        httpClient.end();
    
        return result;
    }
    ```

    Kod ini membina URL untuk API pengeluar token menggunakan lokasi sumber pertuturan. Kemudian kod ini mencipta `HTTPClient` untuk membuat permintaan web dan mengkonfigurasikannya supaya menggunakan klien WiFi yang disediakan dengan sijil titik akhir token. Kod ini menetapkan kunci API sebagai pengepala untuk panggilan itu. Kemudian kod ini membuat permintaan POST untuk mendapatkan sijil dan mencuba semula jika terdapat sebarang ralat. Akhir sekali, token akses dikembalikan.

1. Pada bahagian `public` , tambahkan kaedah untuk mendapatkan token akses. Kaedah ini diperlukan dalam pelajaran seterusnya untuk menukar teks kepada pertuturan.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Pada bahagian `public` , tambahkan kaedah `init` yang menyediakan klien token:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Kod ini menetapkan sijil pada klien WiFi, kemudian mendapatkan token akses.

1. Dalam `main.cpp`, tambahkan fail pengepala baharu ini pada arahan include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Mulakan `SpeechToText` kelas pada penghujung fungsi `setup` , selepas panggilan `mic.init` tetapi sebelum `Ready` ditulis ke monitor bersiri:

    ```cpp
    speechToText.init();
    ```

### Tugasan - baca audio daripada memori kilat

1. Dalam bahagian terdahulu pelajaran ini, audio telah dirakam ke memori kilat. Audio ini perlu dihantar kepada REST API Speech Services, jadi audio itu perlu dibaca daripada memori kilat. Audio itu tidak boleh dimuatkan ke dalam penimbal dalam memori kerana saiznya terlalu besar. Kelas `HTTPClient` yang membuat panggilan REST boleh menstrim data menggunakan Arduino Stream — kelas yang boleh memuatkan data dalam cebisan kecil dan menghantar cebisan itu satu demi satu sebagai sebahagian daripada permintaan. Setiap kali anda memanggil `read` pada strim, kaedah itu mengembalikan blok data seterusnya. Strim Arduino boleh dicipta untuk membaca daripada memori kilat. Cipta fail baharu yang dipanggil `flash_stream.h` dalam folder `src` dan tambahkan kod berikut padanya:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <HTTPClient.h>
    #include <sfud.h>

    #include "config.h"
    
    class FlashStream : public Stream
    {
    public:
        virtual size_t write(uint8_t val)
        {    
        }
    
        virtual int available()
        {
        }
    
        virtual int read()
        {
        }
    
        virtual int peek()
        {
        }
    private:
    
    };
    ```

    Ini mengisytiharkan kelas `FlashStream` , yang mewarisi daripada kelas Arduino `Stream` . Ini ialah kelas abstrak — kelas terbitan perlu melaksanakan beberapa kaedah sebelum kelas boleh dijadikan tika, dan kaedah ini ditakrifkan dalam kelas ini.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Tambahkan medan berikut pada bahagian `private` :

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Ini mentakrifkan penimbal sementara untuk menyimpan data yang dibaca daripada memori kilat, berserta medan untuk menyimpan kedudukan semasa apabila membaca daripada penimbal, alamat semasa untuk membaca daripada memori kilat, dan peranti memori kilat.

1. Dalam bahagian `private` , tambahkan kaedah berikut:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Kod ini membaca daripada memori kilat pada alamat semasa dan menyimpan data dalam penimbal. Kemudian kod ini menambah alamat supaya panggilan seterusnya membaca blok memori yang berikutnya. Saiz penimbal ditentukan berdasarkan saiz cebisan terbesar yang akan dihantar oleh `HTTPClient` kepada REST API pada satu-satu masa.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Dalam bahagian `public` kelas ini, tambahkan pembina:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Pembina ini menyediakan semua medan untuk mula membaca dari permulaan blok memori kilat, dan memuatkan cebisan data pertama ke dalam penimbal.

1. Laksanakan kaedah `write` . Strim ini hanya akan membaca data, jadi kaedah ini tidak perlu melakukan apa-apa dan boleh mengembalikan 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Laksanakan kaedah `peek` . Kaedah ini mengembalikan data pada kedudukan semasa tanpa menggerakkan strim. Memanggil `peek` berulang kali akan sentiasa mengembalikan data yang sama selagi tiada data dibaca daripada strim.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Laksanakan fungsi `available` . Fungsi ini mengembalikan bilangan bait yang boleh dibaca daripada strim, atau -1 jika strim telah selesai. Bagi kelas ini, jumlah maksimum yang tersedia tidak akan melebihi saiz cebisan HTTPClient. Apabila strim ini digunakan dalam klien HTTP, klien itu memanggil fungsi ini untuk mengetahui jumlah data yang tersedia, kemudian meminta jumlah data itu untuk dihantar kepada REST API. Kita tidak mahu setiap cebisan melebihi saiz cebisan klien HTTP, jadi jika jumlah yang tersedia lebih besar daripada saiz itu, saiz cebisan tersebut akan dikembalikan. Jika jumlahnya lebih kecil, jumlah yang tersedia akan dikembalikan. Setelah semua data distrim, -1 akan dikembalikan.

    ```cpp
    virtual int available()
    {
        int remaining = BUFFER_SIZE - ((_flash_address - HTTP_TCP_BUFFER_SIZE) + _pos);
        int bytes_available = min(HTTP_TCP_BUFFER_SIZE, remaining);

        if (bytes_available == 0)
        {
            bytes_available = -1;
        }

        return bytes_available;
    }
    ```

1. Laksanakan kaedah `read` untuk mengembalikan bait seterusnya daripada penimbal dan menambah kedudukan. Jika kedudukan melebihi saiz penimbal, kaedah ini mengisi penimbal dengan blok seterusnya daripada memori kilat dan menetapkan semula kedudukan.

    ```cpp
    virtual int read()
    {
        int retVal = _buffer[_pos++];

        if (_pos == HTTP_TCP_BUFFER_SIZE)
        {
            populateBuffer();
        }

        return retVal;
    }
    ```

1. Dalam `speech_to_text.h` fail pengepala, tambahkan arahan include untuk fail pengepala baharu ini:

    ```cpp
    #include "flash_stream.h"
    ```

### Tugasan - tukar pertuturan kepada teks

1. Pertuturan boleh ditukar kepada teks dengan menghantar audio kepada Speech Service melalui REST API. REST API ini menggunakan sijil yang berbeza daripada pengeluar token, jadi tambahkan kod berikut pada `config.h` fail pengepala untuk mentakrifkan sijil ini:

    ```cpp
    const char *SPEECH_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQCq+mxcpjxFFB6jvh98dTFzANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwMTCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBAMedcDrkXufP7pxVm1FHLDNA9IjwHaMoaY8arqqZ4Gff4xyr\r\n"
        "RygnavXL7g12MPAx8Q6Dd9hfBzrfWxkF0Br2wIvlvkzW01naNVSkHp+OS3hL3W6n\r\n"
        "l/jYvZnVeJXjtsKYcXIf/6WtspcF5awlQ9LZJcjwaH7KoZuK+THpXCMtzD8XNVdm\r\n"
        "GW/JI0C/7U/E7evXn9XDio8SYkGSM63aLO5BtLCv092+1d4GGBSQYolRq+7Pd1kR\r\n"
        "EkWBPm0ywZ2Vb8GIS5DLrjelEkBnKCyy3B0yQud9dpVsiUeE7F5sY8Me96WVxQcb\r\n"
        "OyYdEY/j/9UpDlOG+vA+YgOvBhkKEjiqygVpP8EZoMMijephzg43b5Qi9r5UrvYo\r\n"
        "o19oR/8pf4HJNDPF0/FJwFVMW8PmCBLGstin3NE1+NeWTkGt0TzpHjgKyfaDP2tO\r\n"
        "4bCk1G7pP2kDFT7SYfc8xbgCkFQ2UCEXsaH/f5YmpLn4YPiNFCeeIida7xnfTvc4\r\n"
        "7IxyVccHHq1FzGygOqemrxEETKh8hvDR6eBdrBwmCHVgZrnAqnn93JtGyPLi6+cj\r\n"
        "WGVGtMZHwzVvX1HvSFG771sskcEjJxiQNQDQRWHEh3NxvNb7kFlAXnVdRkkvhjpR\r\n"
        "GchFhTAzqmwltdWhWDEyCMKC2x/mSZvZtlZGY+g37Y72qHzidwtyW7rBetZJAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQUDyBd16FXlduSzyvQx8J3BM5ygHYwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQAlFvNh7QgXVLAZSsNR2XRmIn9iS8OHFCBA\r\n"
        "WxKJoi8YYQafpMTkMqeuzoL3HWb1pYEipsDkhiMnrpfeYZEA7Lz7yqEEtfgHcEBs\r\n"
        "K9KcStQGGZRfmWU07hPXHnFz+5gTXqzCE2PBMlRgVUYJiA25mJPXfB00gDvGhtYa\r\n"
        "+mENwM9Bq1B9YYLyLjRtUz8cyGsdyTIG/bBM/Q9jcV8JGqMU/UjAdh1pFyTnnHEl\r\n"
        "Y59Npi7F87ZqYYJEHJM2LGD+le8VsHjgeWX2CJQko7klXvcizuZvUEDTjHaQcs2J\r\n"
        "+kPgfyMIOY1DMJ21NxOJ2xPRC/wAh/hzSBRVtoAnyuxtkZ4VjIOh\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Tambahkan pemalar pada fail ini untuk URL pertuturan tanpa lokasi. URL ini akan digabungkan dengan lokasi dan bahasa kemudian untuk mendapatkan URL penuh.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Dalam `speech_to_text.h` fail pengepala, pada bahagian `private` kelas `SpeechToText` , takrifkan medan untuk Klien WiFi yang menggunakan sijil pertuturan:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Dalam kaedah `init` , tetapkan sijil pada Klien WiFi ini:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Tambahkan kod berikut pada bahagian `public` kelas `SpeechToText` untuk mentakrifkan kaedah bagi menukar pertuturan kepada teks:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Tambahkan kod berikut pada kaedah ini untuk mencipta klien HTTP menggunakan klien WiFi yang dikonfigurasikan dengan sijil pertuturan, serta URL pertuturan yang ditetapkan dengan lokasi dan bahasa:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Beberapa pengepala perlu ditetapkan pada sambungan:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Ini menetapkan pengepala untuk kebenaran menggunakan token akses, format audio menggunakan kadar pensampelan, dan menetapkan bahawa klien menjangkakan hasil dalam format JSON.

1. Selepas itu, tambahkan kod berikut untuk membuat panggilan REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Ini mencipta `FlashStream` dan menggunakannya untuk menstrim data kepada REST API.

1. Di bawahnya, tambahkan kod berikut:

    ```cpp
    String text = "";

    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        text = obj["DisplayText"].as<String>();
    }
    else if (httpResponseCode == 401)
    {
        Serial.println("Access token expired, trying again with a new token");
        _access_token = getAccessToken();
        return convertSpeechToText();
    }
    else
    {
        Serial.print("Failed to convert text to speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Kod ini menyemak kod respons.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Tambahkan kod berikut pada hujung kaedah ini untuk menutup klien HTTP dan mengembalikan teks:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Dalam `main.cpp` panggil kaedah baharu ini `convertSpeechToText` dalam fungsi `processAudio` , kemudian paparkan pertuturan pada monitor bersiri:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Bina kod ini, muat naik ke Wio Terminal anda dan uji melalui monitor bersiri. Setelah anda melihat `Ready` dalam monitor bersiri, tekan butang C (butang di sebelah kiri, paling hampir dengan suis kuasa), dan bercakap. Audio selama 4 saat akan dirakam, kemudian ditukar kepada teks.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    ```

> 💁 Anda boleh mendapatkan kod ini dalam folder [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Program pertuturan kepada teks anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->