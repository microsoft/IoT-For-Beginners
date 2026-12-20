# Tetapkan pemasa - Wio Terminal

Dalam bahagian pelajaran ini, anda akan memanggil kod tanpa pelayan untuk memahami pertuturan dan menetapkan pemasa pada Wio Terminal berdasarkan hasilnya.

## Tetapkan pemasa

Teks yang diterima daripada panggilan pertuturan kepada teks perlu dihantar kepada kod tanpa pelayan anda untuk diproses oleh LUIS, yang akan mengembalikan bilangan saat bagi pemasa. Bilangan saat ini boleh digunakan untuk menetapkan pemasa.

Pengawal mikro tidak mempunyai sokongan natif untuk berbilang bebenang dalam Arduino, jadi tiada kelas pemasa standard seperti yang mungkin anda temui apabila menulis kod dalam Python atau bahasa aras tinggi yang lain. Sebaliknya, anda boleh menggunakan pustaka pemasa yang berfungsi dengan mengukur masa berlalu dalam `loop` fungsi, dan memanggil fungsi apabila masa tamat.

### Tugasan - hantar teks kepada fungsi tanpa pelayan

1. Buka `smart-timer` projek dalam VS Code jika belum dibuka.

1. Buka `config.h` fail pengepala dan tambahkan URL untuk aplikasi fungsi anda:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Gantikan `<URL>` dengan URL untuk aplikasi fungsi anda yang diperoleh dalam langkah terakhir pelajaran sebelumnya, yang menghala ke alamat IP mesin setempat anda yang menjalankan aplikasi fungsi.

1. Cipta fail baharu dalam folder `src` bernama `language_understanding.h`. Fail ini akan digunakan untuk mentakrifkan kelas bagi menghantar pertuturan yang dikenal pasti kepada aplikasi fungsi anda untuk ditukarkan kepada saat menggunakan LUIS.

1. Tambahkan kod berikut di bahagian atas fail ini:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Ini menyertakan beberapa fail pengepala yang diperlukan.

1. Takrifkan kelas bernama `LanguageUnderstanding`, dan isytiharkan satu tika kelas ini:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Untuk memanggil aplikasi fungsi anda, anda perlu mengisytiharkan klien WiFi. Tambahkan yang berikut pada `private` bahagian kelas:

    ```cpp
    WiFiClient _client;
    ```

1. Dalam bahagian `public` , isytiharkan kaedah bernama `GetTimerDuration` untuk memanggil aplikasi fungsi:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Dalam kaedah `GetTimerDuration` , tambahkan kod berikut untuk membina JSON yang akan dihantar kepada aplikasi fungsi:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ini menukarkan teks yang dihantar kepada kaedah `GetTimerDuration` kepada JSON berikut:

    ```json
    {
        "text" : "<text>"
    }
    ```

    dengan `<text>` ialah teks yang dihantar kepada fungsi.

1. Di bawahnya, tambahkan kod berikut untuk membuat panggilan kepada aplikasi fungsi:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Ini membuat permintaan POST kepada aplikasi fungsi, menghantar isi JSON dan mendapatkan kod respons.

1. Tambahkan kod berikut di bawahnya:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Kod ini menyemak kod respons. Jika kodnya 200 (berjaya), bilangan saat bagi pemasa akan diambil daripada isi respons. Jika tidak, ralat akan dihantar kepada monitor bersiri dan bilangan saat ditetapkan kepada 0.

1. Tambahkan kod berikut pada penghujung kaedah ini untuk menutup sambungan HTTP dan mengembalikan bilangan saat:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Dalam fail `main.cpp` , sertakan pengepala baharu ini:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Pada penghujung fungsi `processAudio` , panggil kaedah `GetTimerDuration` untuk mendapatkan tempoh pemasa:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Ini menukarkan teks daripada panggilan kepada kelas `SpeechToText` kepada bilangan saat bagi pemasa.

### Tugasan - tetapkan pemasa

Bilangan saat boleh digunakan untuk menetapkan pemasa.

1. Tambahkan kebergantungan pustaka berikut pada fail `platformio.ini` untuk menambah pustaka bagi menetapkan pemasa:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Tambahkan arahan include untuk pustaka ini pada fail `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Di atas fungsi `processAudio` , tambahkan kod berikut:

    ```cpp
    auto timer = timer_create_default();
    ```

    Kod ini mengisytiharkan pemasa bernama `timer`.

1. Di bawahnya, tambahkan kod berikut:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Fungsi `say` ini akhirnya akan menukarkan teks kepada pertuturan, tetapi buat masa ini ia hanya akan menulis teks yang dihantar kepada monitor bersiri.

1. Di bawah fungsi `say` , tambahkan kod berikut:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Ini ialah fungsi panggil balik yang akan dipanggil apabila pemasa tamat. Fungsi ini menerima mesej untuk disebut apabila pemasa tamat. Pemasa boleh berulang, dan perkara ini boleh dikawal oleh nilai pulangan fungsi panggil balik ini - fungsi ini mengembalikan `false`, untuk memberitahu pemasa supaya tidak berjalan lagi.

1. Tambahkan kod berikut pada penghujung fungsi `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Kod ini menyemak jumlah bilangan saat dan, jika nilainya 0, keluar daripada panggilan fungsi supaya tiada pemasa ditetapkan. Kemudian, kod ini menukarkan jumlah bilangan saat kepada minit dan saat.

1. Di bawah kod ini, tambahkan yang berikut untuk mencipta mesej yang menyatakan bahawa pemasa telah dimulakan:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Di bawahnya, tambahkan kod serupa untuk mencipta mesej yang menyatakan bahawa pemasa telah tamat:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Selepas itu, sebut mesej pemasa dimulakan:

    ```cpp
    say(begin_message);
    ```

1. Pada penghujung fungsi ini, mulakan pemasa:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Ini mencetuskan pemasa. Pemasa ditetapkan menggunakan milisaat, jadi jumlah bilangan saat didarab dengan 1,000 untuk menukarkannya kepada milisaat. Fungsi `timerExpired` dihantar sebagai fungsi panggil balik, dan `end_message` dihantar sebagai argumen untuk diberikan kepada fungsi panggil balik. Fungsi panggil balik ini hanya menerima `void *` argumen, jadi rentetan itu ditukarkan dengan sewajarnya.

1. Akhir sekali, pemasa perlu *berdetik*, dan ini dilakukan dalam fungsi `loop` . Tambahkan kod berikut pada penghujung fungsi `loop` :

    ```cpp
    timer.tick();
    ```

1. Bina kod ini, muat naik ke Wio Terminal anda dan uji melalui monitor bersiri. Setelah anda melihat `Ready` dalam monitor bersiri, tekan butang C (butang di sebelah kiri, paling hampir dengan suis kuasa), dan bercakap. Audio selama 4 saat akan dirakam, ditukarkan kepada teks, kemudian dihantar kepada aplikasi fungsi anda, lalu pemasa akan ditetapkan. Pastikan aplikasi fungsi anda sedang berjalan secara setempat.

    Anda akan melihat masa pemasa bermula dan masa pemasa tamat.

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
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Program pemasa anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->