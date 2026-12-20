# Teks ke ucapan - Wio Terminal

Pada bagian pelajaran ini, Anda akan mengubah teks menjadi ucapan untuk memberikan umpan balik lisan.

## Teks ke ucapan

SDK layanan ucapan yang Anda gunakan pada pelajaran sebelumnya untuk mengubah ucapan menjadi teks juga dapat digunakan untuk mengubah teks kembali menjadi ucapan.

## Mendapatkan daftar suara

Saat meminta ucapan, Anda perlu menentukan suara yang akan digunakan karena ucapan dapat dihasilkan dengan beragam suara. Setiap bahasa mendukung berbagai suara, dan Anda dapat memperoleh daftar suara yang didukung untuk setiap bahasa dari SDK layanan ucapan. Keterbatasan mikrokontroler menjadi kendala di sini — panggilan untuk mendapatkan daftar suara yang didukung oleh layanan teks ke ucapan menghasilkan dokumen JSON berukuran lebih dari 77 KB, terlalu besar untuk diproses oleh Wio Terminal. Saat tulisan ini dibuat, daftar lengkapnya berisi 215 suara, masing-masing didefinisikan oleh dokumen JSON seperti berikut:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

JSON ini adalah untuk suara **Aria** yang memiliki beberapa gaya suara. Saat mengubah teks menjadi ucapan, yang diperlukan hanyalah nama pendeknya, `en-US-AriaNeural`.

Alih-alih mengunduh dan mendekode seluruh daftar ini di mikrokontroler, Anda perlu menulis kode tanpa server tambahan untuk mengambil daftar suara bagi bahasa yang Anda gunakan, lalu memanggilnya dari Wio Terminal. Kode Anda kemudian dapat memilih suara yang sesuai dari daftar, misalnya suara pertama yang ditemukan.

### Tugas - membuat fungsi tanpa server untuk mendapatkan daftar suara

1. Buka `smart-timer-trigger` proyek Anda di VS Code, lalu buka terminal dan pastikan lingkungan virtual sudah diaktifkan. Jika belum, tutup dan buat ulang terminal.

1. Buka file `local.settings.json` dan tambahkan pengaturan untuk kunci API dan lokasi layanan ucapan:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Ganti `<key>` dengan kunci API untuk sumber daya layanan ucapan Anda. Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat sumber daya layanan ucapan.

1. Tambahkan pemicu HTTP baru ke aplikasi ini dengan nama `get-voices` menggunakan perintah berikut dari terminal VS Code di folder akar proyek aplikasi fungsi:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Perintah ini akan membuat pemicu HTTP bernama `get-voices`.

1. Ganti isi file `__init__.py` di folder `get-voices` dengan yang berikut:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    Kode ini mengirim permintaan HTTP ke titik akhir untuk mendapatkan daftar suara. Daftar suara ini berupa blok JSON besar yang berisi suara untuk semua bahasa, jadi suara untuk bahasa yang dikirim dalam isi permintaan akan disaring, lalu nama pendeknya diambil dan dikembalikan sebagai daftar JSON. Nama pendek adalah nilai yang diperlukan untuk mengubah teks menjadi ucapan, jadi hanya nilai ini yang dikembalikan.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Jalankan aplikasi fungsi Anda secara lokal. Anda kemudian dapat memanggilnya menggunakan alat seperti curl, dengan cara yang sama seperti saat menguji pemicu HTTP `text-to-timer` Anda. Pastikan untuk mengirim bahasa Anda sebagai isi JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Ganti `<language>` dengan bahasa Anda, seperti `en-GB`, atau `zh-CN`.

> 💁 Anda dapat menemukan kode ini di folder [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tugas - mengambil suara dari Wio Terminal

1. Buka proyek `smart-timer` di VS Code jika belum terbuka.

1. Buka file `config.h` header dan tambahkan URL untuk aplikasi fungsi Anda:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Ganti `<URL>` dengan URL untuk pemicu HTTP `get-voices` di aplikasi fungsi Anda. Nilainya sama dengan nilai untuk `TEXT_TO_TIMER_FUNCTION_URL`, tetapi nama fungsinya adalah `get-voices` alih-alih `text-to-timer`.

1. Buat file baru di folder `src` bernama `text_to_speech.h`. File ini akan digunakan untuk mendefinisikan kelas untuk mengubah teks menjadi ucapan.

1. Tambahkan direktif include berikut di bagian atas file `text_to_speech.h` baru:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. Tambahkan kode berikut di bawah ini untuk mendeklarasikan kelas `TextToSpeech` beserta sebuah instans yang dapat digunakan di bagian lain aplikasi:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Untuk memanggil aplikasi fungsi, Anda perlu mendeklarasikan klien WiFi. Tambahkan kode berikut ke bagian `private` kelas:

    ```cpp
    WiFiClient _client;
    ```

1. Di bagian `private` , tambahkan sebuah field untuk suara yang dipilih:

    ```cpp
    String _voice;
    ```

1. Pada bagian `public` , tambahkan fungsi `init` untuk mendapatkan suara pertama:

    ```cpp
    void init()
    {
    }
    ```

1. Untuk mendapatkan suara, dokumen JSON yang berisi bahasa perlu dikirim ke aplikasi fungsi. Tambahkan kode berikut ke fungsi `init` untuk membuat dokumen JSON ini:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Selanjutnya, buat sebuah `HTTPClient`, lalu gunakan untuk memanggil aplikasi fungsi guna mendapatkan suara dengan mengirimkan dokumen JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Di bawah ini, tambahkan kode untuk memeriksa kode respons, dan jika nilainya 200 (berhasil), ambil daftar suara, lalu ambil suara pertama dari daftar:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Setelah itu, akhiri koneksi klien HTTP:

    ```cpp
    httpClient.end();
    ```

1. Buka file `main.cpp` dan tambahkan direktif include berikut di bagian atas untuk menyertakan file header baru ini:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Di dalam fungsi `setup` , di bawah pemanggilan `speechToText.init();`, tambahkan kode berikut untuk menginisialisasi kelas `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Bangun kode ini, unggah ke Wio Terminal, lalu uji melalui monitor serial. Pastikan aplikasi fungsi Anda sedang berjalan.

    Anda akan melihat daftar suara yang tersedia dikembalikan dari aplikasi fungsi, beserta suara yang dipilih.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## Mengubah teks menjadi ucapan

Setelah memiliki suara yang akan digunakan, Anda dapat menggunakannya untuk mengubah teks menjadi ucapan. Keterbatasan memori yang sama seperti pada daftar suara juga berlaku saat mengubah ucapan menjadi teks, jadi Anda perlu menulis ucapan ke kartu SD agar siap diputar melalui ReSpeaker.

> 💁 Pada pelajaran sebelumnya dalam proyek ini, Anda menggunakan memori flash untuk menyimpan ucapan yang direkam dari mikrofon. Pelajaran ini menggunakan kartu SD karena audio lebih mudah diputar darinya menggunakan pustaka audio Seeed.

Ada juga keterbatasan lain yang perlu dipertimbangkan, yaitu data audio yang tersedia dari layanan ucapan serta format yang didukung Wio Terminal. Tidak seperti komputer pada umumnya, pustaka audio untuk mikrokontroler bisa sangat terbatas dalam hal format audio yang didukung. Sebagai contoh, pustaka Seeed Arduino Audio yang dapat memutar suara melalui ReSpeaker hanya mendukung audio dengan laju sampel 44,1 KHz. Layanan ucapan Azure dapat menyediakan audio dalam beberapa format, tetapi tidak satu pun menggunakan laju sampel ini; layanan tersebut hanya menyediakan 8 KHz, 16 KHz, 24 KHz, dan 48 KHz. Artinya, audio perlu disampel ulang menjadi 44,1 KHz, sesuatu yang membutuhkan lebih banyak sumber daya daripada yang dimiliki Wio Terminal, terutama memori.

Saat perlu memanipulasi data seperti ini, biasanya lebih baik menggunakan kode tanpa server, terutama jika data diperoleh melalui panggilan web. Wio Terminal dapat memanggil fungsi tanpa server dan mengirimkan teks yang akan diubah. Fungsi tanpa server tersebut dapat memanggil layanan ucapan untuk mengubah teks menjadi ucapan sekaligus menyampel ulang audio ke laju sampel yang diperlukan. Fungsi itu kemudian dapat mengembalikan audio dalam bentuk yang diperlukan Wio Terminal agar dapat disimpan di kartu SD dan diputar melalui ReSpeaker.

### Tugas - membuat fungsi tanpa server untuk mengubah teks menjadi ucapan

1. Buka proyek `smart-timer-trigger` Anda di VS Code, lalu buka terminal dan pastikan lingkungan virtual sudah diaktifkan. Jika belum, tutup dan buat ulang terminal.

1. Tambahkan pemicu HTTP baru ke aplikasi ini dengan nama `text-to-speech` menggunakan perintah berikut dari terminal VS Code di folder akar proyek aplikasi fungsi:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Perintah ini akan membuat pemicu HTTP bernama `text-to-speech`.

1. Paket Pip [librosa](https://librosa.org) memiliki fungsi untuk menyampel ulang audio, jadi tambahkan paket ini ke file `requirements.txt` :

    ```sh
    librosa
    ```

    Setelah menambahkannya, instal paket Pip menggunakan perintah berikut dari terminal VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Jika Anda menggunakan Linux, termasuk Raspberry Pi OS, Anda mungkin perlu menginstal `libsndfile` dengan perintah berikut:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Untuk mengubah teks menjadi ucapan, Anda tidak dapat menggunakan kunci API ucapan secara langsung. Sebagai gantinya, Anda perlu meminta token akses dan menggunakan kunci API untuk mengautentikasi permintaan token akses tersebut. Buka file `__init__.py` dari folder `text-to-speech` dan ganti semua kode di dalamnya dengan yang berikut:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Kode ini mendefinisikan konstanta untuk lokasi dan kunci ucapan yang akan dibaca dari pengaturan. Kode ini kemudian mendefinisikan fungsi `get_access_token` yang akan mengambil token akses untuk layanan ucapan.

1. Di bawah kode ini, tambahkan yang berikut:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    Kode ini mendefinisikan pemicu HTTP yang mengubah teks menjadi ucapan. Kode ini mengambil teks yang akan diubah, bahasa, dan suara dari isi JSON yang ditetapkan pada permintaan, menyusun SSML untuk meminta ucapan, lalu memanggil REST API terkait dengan autentikasi menggunakan token akses. Panggilan REST API ini mengembalikan audio yang dikodekan sebagai file WAV mono 16-bit 48 KHz, yang ditentukan oleh nilai `playback_format`, yang dikirim ke panggilan REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Jalankan aplikasi fungsi Anda secara lokal atau terapkan ke cloud. Anda kemudian dapat memanggilnya menggunakan alat seperti curl, dengan cara yang sama seperti saat menguji pemicu HTTP `text-to-timer` Anda. Pastikan untuk mengirim bahasa, suara, dan teks sebagai isi JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Ganti `<language>` dengan bahasa Anda, seperti `en-GB`, atau `zh-CN`. Ganti `<voice>` dengan suara yang ingin Anda gunakan. Ganti `<text>` dengan teks yang ingin Anda ubah menjadi ucapan. Anda dapat menyimpan keluarannya ke file dan memutarnya dengan pemutar audio apa pun yang dapat memutar file WAV.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    Perintah ini akan menyimpan audio ke `hello.wav` di direktori saat ini.

> 💁 Anda dapat menemukan kode ini di folder [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tugas - mengambil ucapan dari Wio Terminal

1. Buka proyek `smart-timer` di VS Code jika belum terbuka.

1. Buka file `config.h` header dan tambahkan URL untuk aplikasi fungsi Anda:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Ganti `<URL>` dengan URL untuk pemicu HTTP `text-to-speech` di aplikasi fungsi Anda. Nilainya sama dengan nilai untuk `TEXT_TO_TIMER_FUNCTION_URL`, tetapi nama fungsinya adalah `text-to-speech` alih-alih `text-to-timer`.

1. Buka file `text_to_speech.h` header, lalu tambahkan metode berikut ke bagian `public` dari kelas `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Pada metode `convertTextToSpeech` , tambahkan kode berikut untuk membuat JSON yang akan dikirim ke aplikasi fungsi:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Kode ini menulis bahasa, suara, dan teks ke dokumen JSON, lalu menserialisasikannya menjadi string.

1. Di bawah ini, tambahkan kode berikut untuk memanggil aplikasi fungsi:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Kode ini membuat HTTPClient, lalu mengirim permintaan POST menggunakan dokumen JSON ke pemicu HTTP teks ke ucapan.

1. Jika panggilan berhasil, data biner mentah yang dikembalikan dari panggilan aplikasi fungsi dapat dialirkan ke file di kartu SD. Tambahkan kode berikut untuk melakukannya:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Kode ini memeriksa respons, dan jika nilainya 200 (berhasil), data biner dialirkan ke file di direktori akar kartu SD yang bernama `SPEECH.WAV`.

1. Di akhir metode ini, tutup koneksi HTTP:

    ```cpp
    httpClient.end();
    ```

1. Teks yang akan diucapkan kini dapat dikonversi menjadi audio. Di dalam `main.cpp` file, tambahkan baris berikut di akhir `say` fungsi untuk mengonversi teks yang akan diucapkan menjadi audio:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Tugas - memutar audio dari Wio Terminal

**Segera hadir**

## Menerapkan aplikasi fungsi Anda ke cloud

Alasan menjalankan aplikasi fungsi secara lokal adalah karena `librosa` paket Pip di Linux bergantung pada pustaka yang tidak terpasang secara default, dan perlu dipasang sebelum aplikasi fungsi dapat berjalan. Aplikasi fungsi bersifat tanpa server—tidak ada server yang dapat Anda kelola sendiri, sehingga tidak ada cara untuk memasang pustaka ini sebelumnya.

Cara melakukannya adalah dengan menerapkan aplikasi fungsi menggunakan kontainer Docker. Kontainer ini diterapkan oleh cloud kapan pun perlu menjalankan instans baru aplikasi fungsi Anda (misalnya ketika permintaan melebihi sumber daya yang tersedia, atau jika aplikasi fungsi tidak digunakan selama beberapa waktu dan dihentikan).

Petunjuk untuk menyiapkan aplikasi fungsi dan menerapkannya melalui Docker dapat ditemukan di [dokumentasi membuat fungsi di Linux menggunakan kontainer kustom di Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Setelah ini diterapkan, Anda dapat menyesuaikan kode Wio Terminal agar dapat mengakses fungsi ini:

1. Tambahkan sertifikat Azure Functions ke `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Ubah semua penyertaan `<WiFiClient.h>` menjadi `<WiFiClientSecure.h>`.

1. Ubah semua `WiFiClient` kolom menjadi `WiFiClientSecure`.

1. Di setiap kelas yang memiliki `WiFiClientSecure` kolom, tambahkan konstruktor dan tetapkan sertifikat di dalam konstruktor tersebut:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->