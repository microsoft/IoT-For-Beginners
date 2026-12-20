# Atur timer - Wio Terminal

Pada bagian pelajaran ini, Anda akan memanggil kode tanpa server untuk memahami ucapan, lalu mengatur timer di Wio Terminal berdasarkan hasilnya.

## Atur timer

Teks yang diperoleh dari panggilan speech-to-text perlu dikirim ke kode tanpa server untuk diproses oleh LUIS, yang akan mengembalikan jumlah detik untuk timer. Jumlah detik ini dapat digunakan untuk mengatur timer.

Mikrokontroler tidak memiliki dukungan bawaan untuk beberapa thread di Arduino, jadi tidak ada kelas timer standar seperti yang mungkin Anda temukan saat menulis kode dengan Python atau bahasa tingkat tinggi lainnya. Sebagai gantinya, Anda dapat menggunakan pustaka timer yang bekerja dengan mengukur waktu yang telah berlalu di `loop` fungsi, lalu memanggil fungsi saat waktunya habis.

### Tugas - kirim teks ke fungsi tanpa server

1. Buka `smart-timer` proyek di VS Code jika belum terbuka.

1. Buka `config.h` file header dan tambahkan URL untuk aplikasi fungsi Anda:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Ganti `<URL>` dengan URL untuk aplikasi fungsi Anda yang diperoleh pada langkah terakhir pelajaran sebelumnya, yang mengarah ke alamat IP komputer lokal Anda yang menjalankan aplikasi fungsi.

1. Buat file baru di folder `src` bernama `language_understanding.h`. File ini akan digunakan untuk mendefinisikan kelas yang mengirim ucapan yang dikenali ke aplikasi fungsi Anda agar diubah menjadi detik menggunakan LUIS.

1. Tambahkan kode berikut di bagian atas file ini:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Kode ini menyertakan beberapa file header yang diperlukan.

1. Definisikan kelas bernama `LanguageUnderstanding`, lalu deklarasikan sebuah instans dari kelas ini:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Untuk memanggil aplikasi fungsi, Anda perlu mendeklarasikan klien WiFi. Tambahkan kode berikut ke `private` bagian kelas:

    ```cpp
    WiFiClient _client;
    ```

1. Di bagian `public` , deklarasikan metode bernama `GetTimerDuration` untuk memanggil aplikasi fungsi:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Di metode `GetTimerDuration` , tambahkan kode berikut untuk membuat JSON yang akan dikirim ke aplikasi fungsi:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Kode ini mengubah teks yang diteruskan ke metode `GetTimerDuration` menjadi JSON berikut:

    ```json
    {
        "text" : "<text>"
    }
    ```

    dengan `<text>` adalah teks yang diteruskan ke fungsi.

1. Di bawahnya, tambahkan kode berikut untuk melakukan panggilan ke aplikasi fungsi:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Kode ini membuat permintaan POST ke aplikasi fungsi, meneruskan isi JSON dan menerima kode respons.

1. Tambahkan kode berikut di bawahnya:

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

    Kode ini memeriksa kode respons. Jika nilainya 200 (berhasil), jumlah detik untuk timer diambil dari isi respons. Jika tidak, kesalahan dikirim ke monitor serial dan jumlah detik diatur menjadi 0.

1. Tambahkan kode berikut di akhir metode ini untuk menutup koneksi HTTP dan mengembalikan jumlah detik:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Di file `main.cpp` , sertakan header baru ini:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Di akhir fungsi `processAudio` , panggil metode `GetTimerDuration` untuk mendapatkan durasi timer:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Kode ini mengubah teks dari panggilan ke kelas `SpeechToText` menjadi jumlah detik untuk timer.

### Tugas - atur timer

Jumlah detik dapat digunakan untuk mengatur timer.

1. Tambahkan dependensi pustaka berikut ke file `platformio.ini` untuk menambahkan pustaka guna mengatur timer:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Tambahkan direktif include untuk pustaka ini ke file `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Di atas fungsi `processAudio` , tambahkan kode berikut:

    ```cpp
    auto timer = timer_create_default();
    ```

    Kode ini mendeklarasikan timer bernama `timer`.

1. Di bawahnya, tambahkan kode berikut:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Fungsi `say` ini nantinya akan mengubah teks menjadi ucapan, tetapi untuk saat ini hanya akan menuliskan teks yang diteruskan ke monitor serial.

1. Di bawah fungsi `say` , tambahkan kode berikut:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Ini adalah fungsi callback yang akan dipanggil saat timer berakhir. Fungsi ini menerima pesan yang akan diucapkan saat timer berakhir. Timer dapat diulang, dan hal ini dapat dikendalikan oleh nilai yang dikembalikan callback ini—nilai yang dikembalikan adalah `false`, untuk memberi tahu timer agar tidak berjalan lagi.

1. Tambahkan kode berikut di akhir fungsi `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Kode ini memeriksa jumlah total detik, dan jika nilainya 0, fungsi akan langsung dihentikan sehingga timer tidak diatur. Kode ini kemudian mengubah jumlah total detik menjadi menit dan detik.

1. Di bawah kode ini, tambahkan kode berikut untuk membuat pesan yang akan diucapkan saat timer dimulai:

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

1. Di bawahnya, tambahkan kode serupa untuk membuat pesan yang akan diucapkan saat timer berakhir:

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

1. Setelah itu, ucapkan pesan bahwa timer telah dimulai:

    ```cpp
    say(begin_message);
    ```

1. Di akhir fungsi ini, mulai timer:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Kode ini memicu timer. Timer diatur menggunakan milidetik, jadi jumlah total detik dikalikan dengan 1.000 untuk mengubahnya menjadi milidetik. Fungsi `timerExpired` diteruskan sebagai callback, dan `end_message` diteruskan sebagai argumen untuk diteruskan ke callback. Callback ini hanya menerima argumen `void *` , jadi string tersebut diubah ke format yang sesuai.

1. Terakhir, timer perlu *berdetak*, dan ini dilakukan di fungsi `loop` . Tambahkan kode berikut di akhir fungsi `loop` :

    ```cpp
    timer.tick();
    ```

1. Bangun kode ini, unggah ke Wio Terminal, lalu uji melalui monitor serial. Setelah Anda melihat `Ready` di monitor serial, tekan tombol C (tombol di sisi kiri, paling dekat dengan sakelar daya), lalu berbicaralah. Audio selama 4 detik akan direkam, diubah menjadi teks, lalu dikirim ke aplikasi fungsi Anda, dan timer akan diatur. Pastikan aplikasi fungsi Anda sedang berjalan secara lokal.

    Anda akan melihat kapan timer dimulai dan kapan timer berakhir.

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

> 💁 Anda dapat menemukan kode ini di folder [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Program timer Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->