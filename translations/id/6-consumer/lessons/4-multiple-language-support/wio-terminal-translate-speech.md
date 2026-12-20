# Terjemahkan ucapan - Wio Terminal

Pada bagian pelajaran ini, Anda akan menulis kode untuk menerjemahkan teks menggunakan layanan penerjemah.

## Ubah teks menjadi ucapan menggunakan layanan penerjemah

REST API layanan ucapan tidak mendukung terjemahan langsung. Sebagai gantinya, Anda dapat menggunakan layanan Translator untuk menerjemahkan teks yang dihasilkan oleh layanan ucapan-ke-teks serta teks respons lisan. Layanan ini memiliki REST API yang dapat Anda gunakan untuk menerjemahkan teks, tetapi agar lebih mudah digunakan, fungsi ini akan dibungkus dalam pemicu HTTP lain di aplikasi functions Anda.

### Tugas - membuat fungsi serverless untuk menerjemahkan teks

1. Buka `smart-timer-trigger` proyek Anda di VS Code, lalu buka terminal dan pastikan lingkungan virtual telah diaktifkan. Jika belum, matikan dan buat ulang terminal.

1. Buka file `local.settings.json` dan tambahkan pengaturan untuk kunci API dan lokasi Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Ganti `<key>` dengan kunci API untuk sumber daya layanan Translator Anda. Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat sumber daya layanan Translator.

1. Tambahkan pemicu HTTP baru ke aplikasi ini dengan nama `translate-text` menggunakan perintah berikut dari terminal VS Code di folder root proyek aplikasi functions:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Ini akan membuat pemicu HTTP bernama `translate-text`.

1. Ganti isi file `__init__.py` di folder `translate-text` dengan kode berikut:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Kode ini mengekstrak teks dan bahasa dari permintaan HTTP. Kode ini lalu mengirim permintaan ke REST API Translator, meneruskan bahasa sebagai parameter URL dan teks yang akan diterjemahkan sebagai isi permintaan. Terakhir, hasil terjemahan dikembalikan.

1. Jalankan aplikasi functions Anda secara lokal. Anda kemudian dapat memanggilnya menggunakan alat seperti curl dengan cara yang sama seperti saat menguji pemicu HTTP `text-to-timer` . Pastikan untuk meneruskan teks yang akan diterjemahkan dan bahasa sebagai isi JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Contoh ini menerjemahkan *Définir une minuterie de 30 secondes* dari bahasa Prancis ke bahasa Inggris AS. Hasilnya akan berupa *Set a 30-second timer*.

> 💁 Anda dapat menemukan kode ini di folder [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Tugas - menggunakan fungsi penerjemah untuk menerjemahkan teks

1. Buka proyek `smart-timer` di VS Code jika belum terbuka.

1. Timer pintar Anda akan menggunakan 2 bahasa - bahasa server yang digunakan untuk melatih LUIS (bahasa yang sama juga digunakan untuk menyusun pesan yang akan diucapkan kepada pengguna), dan bahasa yang digunakan oleh pengguna. Perbarui konstanta `LANGUAGE` di file header `config.h` agar menggunakan bahasa yang akan digunakan oleh pengguna, lalu tambahkan konstanta baru bernama `SERVER_LANGUAGE` untuk bahasa yang digunakan untuk melatih LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Ganti `<user language>` dengan nama lokal untuk bahasa yang akan Anda gunakan untuk berbicara, misalnya `fr-FR` untuk bahasa Prancis, atau `zn-HK` untuk bahasa Kanton.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/id/bing-translate.348aa796d6efe2a9.webp)

1. Tambahkan kunci API dan lokasi Translator di bawah `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Ganti `<KEY>` dengan kunci API untuk sumber daya layanan Translator Anda. Ganti `<LOCATION>` dengan lokasi yang Anda gunakan saat membuat sumber daya layanan Translator.

1. Tambahkan URL pemicu Translator di bawah `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Ganti `<URL>` dengan URL untuk pemicu HTTP `translate-text` di aplikasi functions Anda. Nilainya akan sama dengan nilai untuk `TEXT_TO_TIMER_FUNCTION_URL`, tetapi dengan nama fungsi `translate-text` sebagai pengganti `text-to-timer`.

1. Tambahkan file baru ke folder `src` dengan nama `text_translator.h`.

1. File `text_translator.h` header baru ini akan berisi kelas untuk menerjemahkan teks. Tambahkan kode berikut ke file ini untuk mendeklarasikan kelas tersebut:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Kode ini mendeklarasikan kelas `TextTranslator` beserta instans kelas ini. Kelas tersebut memiliki satu field untuk klien WiFi.

1. Di bagian `public` kelas ini, tambahkan metode untuk menerjemahkan teks:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Metode ini menggunakan bahasa asal terjemahan dan bahasa tujuan terjemahan. Saat menangani ucapan, ucapan akan diterjemahkan dari bahasa pengguna ke bahasa server LUIS. Saat memberikan respons, teks akan diterjemahkan dari bahasa server LUIS ke bahasa pengguna.

1. Dalam metode ini, tambahkan kode untuk menyusun isi JSON yang berisi teks yang akan diterjemahkan dan bahasa-bahasanya:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Di bawah kode ini, tambahkan kode berikut untuk mengirim isi permintaan ke aplikasi functions serverless:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Selanjutnya, tambahkan kode untuk mendapatkan respons:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Terakhir, tambahkan kode untuk menutup koneksi dan mengembalikan teks yang telah diterjemahkan:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Tugas - menerjemahkan ucapan yang dikenali dan respons

1. Buka file `main.cpp` .

1. Tambahkan direktif include di bagian atas file untuk file header kelas `TextTranslator` :

    ```cpp
    #include "text_translator.h"
    ```

1. Teks yang diucapkan saat timer disetel atau kedaluwarsa perlu diterjemahkan. Untuk melakukannya, tambahkan kode berikut sebagai baris pertama fungsi `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Kode ini akan menerjemahkan teks ke dalam bahasa pengguna.

1. Dalam fungsi `processAudio` , teks diambil dari audio yang direkam menggunakan pemanggilan `String text = speechToText.convertSpeechToText();` . Setelah pemanggilan ini, terjemahkan teks tersebut:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Kode ini akan menerjemahkan teks dari bahasa pengguna ke bahasa yang digunakan di server.

1. Build kode ini, unggah ke Wio Terminal Anda, lalu uji melalui monitor serial. Setelah Anda melihat `Ready` di monitor serial, tekan tombol C (tombol yang berada di sisi kiri, paling dekat dengan sakelar daya), lalu berbicaralah. Pastikan aplikasi functions Anda sedang berjalan, kemudian minta timer dalam bahasa pengguna, baik dengan berbicara sendiri dalam bahasa tersebut maupun menggunakan aplikasi penerjemah.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Anda dapat menemukan kode ini di folder [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Program timer multibahasa Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->