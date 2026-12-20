# Teks kepada pertuturan - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menukar teks kepada pertuturan untuk memberikan maklum balas lisan.

## Teks kepada pertuturan

SDK perkhidmatan pertuturan yang anda gunakan dalam pelajaran lepas untuk menukar pertuturan kepada teks boleh digunakan untuk menukar teks kembali kepada pertuturan.

## Dapatkan senarai suara

Apabila meminta pertuturan, anda perlu memberikan suara yang hendak digunakan kerana pertuturan boleh dijana menggunakan pelbagai suara yang berbeza. Setiap bahasa menyokong pelbagai suara yang berbeza, dan anda boleh mendapatkan senarai suara yang disokong bagi setiap bahasa daripada SDK perkhidmatan pertuturan. Had mikropengawal mula memberi kesan di sini - panggilan untuk mendapatkan senarai suara yang disokong oleh perkhidmatan teks kepada pertuturan menghasilkan dokumen JSON yang bersaiz lebih daripada 77KB, terlalu besar untuk diproses oleh Wio Terminal. Pada masa penulisan ini, senarai penuh mengandungi 215 suara, setiap satunya ditakrifkan oleh dokumen JSON seperti yang berikut:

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

JSON ini adalah untuk suara **Aria** yang mempunyai beberapa gaya suara. Apabila menukar teks kepada pertuturan, yang diperlukan hanyalah nama pendek, `en-US-AriaNeural`.

Daripada memuat turun dan menyahkod keseluruhan senarai ini pada mikropengawal anda, anda perlu menulis lebih banyak kod tanpa pelayan untuk mendapatkan senarai suara bagi bahasa yang anda gunakan, kemudian memanggilnya daripada Wio Terminal anda. Kod anda kemudian boleh memilih suara yang sesuai daripada senarai, seperti suara pertama yang ditemuinya.

### Tugasan - cipta fungsi tanpa pelayan untuk mendapatkan senarai suara

1. Buka `smart-timer-trigger` projek anda dalam VS Code, kemudian buka terminal dan pastikan persekitaran maya diaktifkan. Jika tidak, tutup dan cipta semula terminal.

1. Buka fail `local.settings.json` dan tambahkan tetapan untuk kunci API pertuturan dan lokasi:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Gantikan `<key>` dengan kunci API bagi sumber perkhidmatan pertuturan anda. Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta sumber perkhidmatan pertuturan.

1. Tambahkan pencetus HTTP baharu pada aplikasi ini yang bernama `get-voices` menggunakan arahan berikut daripada terminal VS Code dalam folder akar projek aplikasi fungsi:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Ini akan mencipta pencetus HTTP yang bernama `get-voices`.

1. Gantikan kandungan fail `__init__.py` dalam folder `get-voices` dengan yang berikut:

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

    Kod ini membuat permintaan HTTP kepada titik akhir untuk mendapatkan suara. Senarai suara ini ialah blok JSON yang besar dengan suara untuk semua bahasa, jadi suara bagi bahasa yang dihantar dalam isi permintaan ditapis, kemudian nama pendek diekstrak dan dikembalikan sebagai senarai JSON. Nama pendek ialah nilai yang diperlukan untuk menukar teks kepada pertuturan, jadi hanya nilai ini yang dikembalikan.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Jalankan aplikasi fungsi anda secara setempat. Anda kemudian boleh memanggilnya menggunakan alat seperti curl dengan cara yang sama seperti semasa menguji pencetus HTTP `text-to-timer` . Pastikan bahasa anda dihantar sebagai isi JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Gantikan `<language>` dengan bahasa anda, seperti `en-GB`, atau `zh-CN`.

> 💁 Anda boleh menemukan kod ini dalam folder [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tugasan - dapatkan suara daripada Wio Terminal anda

1. Buka projek `smart-timer` dalam VS Code jika ia belum dibuka.

1. Buka fail `config.h` pengepala dan tambahkan URL untuk aplikasi fungsi anda:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Gantikan `<URL>` dengan URL bagi pencetus HTTP `get-voices` dalam aplikasi fungsi anda. Nilai ini sama seperti nilai untuk `TEXT_TO_TIMER_FUNCTION_URL`, kecuali nama fungsinya ialah `get-voices` dan bukannya `text-to-timer`.

1. Cipta fail baharu dalam folder `src` yang bernama `text_to_speech.h`. Fail ini akan digunakan untuk mentakrifkan kelas bagi menukar teks kepada pertuturan.

1. Tambahkan arahan include berikut pada bahagian atas fail `text_to_speech.h` baharu:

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

1. Tambahkan kod berikut di bawahnya untuk mengisytiharkan kelas `TextToSpeech` , bersama satu tika yang boleh digunakan di bahagian lain aplikasi:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Untuk memanggil aplikasi fungsi anda, anda perlu mengisytiharkan klien WiFi. Tambahkan yang berikut pada bahagian `private` kelas:

    ```cpp
    WiFiClient _client;
    ```

1. Dalam bahagian `private` , tambahkan medan untuk suara yang dipilih:

    ```cpp
    String _voice;
    ```

1. Pada bahagian `public` , tambahkan fungsi `init` yang akan mendapatkan suara pertama:

    ```cpp
    void init()
    {
    }
    ```

1. Untuk mendapatkan suara, dokumen JSON yang mengandungi bahasa perlu dihantar kepada aplikasi fungsi. Tambahkan kod berikut pada fungsi `init` untuk mencipta dokumen JSON ini:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Seterusnya, cipta `HTTPClient`, kemudian gunakannya untuk memanggil aplikasi fungsi bagi mendapatkan suara dengan menghantar dokumen JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Di bawah ini, tambahkan kod untuk menyemak kod respons, dan jika kodnya 200 (berjaya), ekstrak senarai suara dan dapatkan suara pertama daripada senarai:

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

1. Selepas ini, tamatkan sambungan klien HTTP:

    ```cpp
    httpClient.end();
    ```

1. Buka fail `main.cpp` dan tambahkan arahan include berikut di bahagian atas untuk memasukkan fail pengepala baharu ini:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Dalam fungsi `setup` , di bawah panggilan kepada `speechToText.init();`, tambahkan yang berikut untuk memulakan kelas `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Bina kod ini, muat naik ke Wio Terminal anda dan uji melalui monitor bersiri. Pastikan aplikasi fungsi anda sedang berjalan.

    Anda akan melihat senarai suara yang tersedia dikembalikan daripada aplikasi fungsi, bersama-sama suara yang dipilih.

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

## Tukar teks kepada pertuturan

Setelah anda mempunyai suara untuk digunakan, suara itu boleh digunakan untuk menukar teks kepada pertuturan. Had memori yang sama seperti bagi suara juga terpakai semasa menukar pertuturan kepada teks, jadi anda perlu menulis pertuturan ke kad SD agar sedia dimainkan melalui ReSpeaker.

> 💁 Dalam pelajaran terdahulu dalam projek ini, anda menggunakan memori kilat untuk menyimpan pertuturan yang dirakam daripada mikrofon. Pelajaran ini menggunakan kad SD kerana audio lebih mudah dimainkan daripadanya menggunakan pustaka audio Seeed.

Terdapat juga satu lagi had yang perlu dipertimbangkan, iaitu data audio yang tersedia daripada perkhidmatan pertuturan dan format yang disokong oleh Wio Terminal. Tidak seperti komputer penuh, pustaka audio untuk mikropengawal mungkin sangat terhad dari segi format audio yang disokong. Contohnya, pustaka Seeed Arduino Audio yang boleh memainkan bunyi melalui ReSpeaker hanya menyokong audio pada kadar pensampelan 44.1KHz. Perkhidmatan pertuturan Azure boleh menyediakan audio dalam beberapa format, tetapi tiada satu pun menggunakan kadar pensampelan ini; perkhidmatan itu hanya menyediakan 8KHz, 16KHz, 24KHz dan 48KHz. Ini bermakna audio perlu disampel semula kepada 44.1KHz, sesuatu yang memerlukan sumber melebihi kemampuan Wio Terminal, khususnya dari segi memori.

Apabila perlu memanipulasi data seperti ini, selalunya lebih baik menggunakan kod tanpa pelayan, terutamanya jika data diperoleh melalui panggilan web. Wio Terminal boleh memanggil fungsi tanpa pelayan dan menghantar teks untuk ditukar. Fungsi tanpa pelayan itu boleh memanggil perkhidmatan pertuturan untuk menukar teks kepada pertuturan serta menyampel semula audio kepada kadar pensampelan yang diperlukan. Fungsi itu kemudian boleh mengembalikan audio dalam bentuk yang diperlukan oleh Wio Terminal untuk disimpan pada kad SD dan dimainkan melalui ReSpeaker.

### Tugasan - cipta fungsi tanpa pelayan untuk menukar teks kepada pertuturan

1. Buka projek `smart-timer-trigger` anda dalam VS Code, kemudian buka terminal dan pastikan persekitaran maya diaktifkan. Jika tidak, tutup dan cipta semula terminal.

1. Tambahkan pencetus HTTP baharu pada aplikasi ini yang bernama `text-to-speech` menggunakan arahan berikut daripada terminal VS Code dalam folder akar projek aplikasi fungsi:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Ini akan mencipta pencetus HTTP yang bernama `text-to-speech`.

1. Pakej Pip [librosa](https://librosa.org) mempunyai fungsi untuk menyampel semula audio, jadi tambahkan pakej ini pada fail `requirements.txt` :

    ```sh
    librosa
    ```

    Setelah ini ditambahkan, pasang pakej Pip menggunakan arahan berikut daripada terminal VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Jika anda menggunakan Linux, termasuk Raspberry Pi OS, anda mungkin perlu memasang `libsndfile` dengan arahan berikut:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Untuk menukar teks kepada pertuturan, anda tidak boleh menggunakan kunci API pertuturan secara langsung. Sebaliknya, anda perlu meminta token akses dengan menggunakan kunci API untuk mengesahkan permintaan token akses. Buka fail `__init__.py` daripada folder `text-to-speech` dan gantikan semua kod di dalamnya dengan yang berikut:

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

    Ini mentakrifkan pemalar untuk lokasi dan kunci pertuturan yang akan dibaca daripada tetapan. Kemudian, ia mentakrifkan fungsi `get_access_token` yang akan mendapatkan token akses untuk perkhidmatan pertuturan.

1. Di bawah kod ini, tambahkan yang berikut:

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

    Ini mentakrifkan pencetus HTTP yang menukar teks kepada pertuturan. Ia mengekstrak teks untuk ditukar, bahasa dan suara daripada isi JSON yang dihantar bersama permintaan, membina SSML untuk meminta pertuturan, kemudian memanggil REST API yang berkaitan dengan pengesahan menggunakan token akses. Panggilan REST API ini mengembalikan audio yang dikodkan sebagai fail WAV mono 16-bit, 48KHz, yang ditakrifkan oleh nilai `playback_format`, yang dihantar kepada panggilan REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Jalankan aplikasi fungsi anda secara setempat atau gunakan aplikasi itu di awan. Anda kemudian boleh memanggilnya menggunakan alat seperti curl dengan cara yang sama seperti semasa menguji pencetus HTTP anda `text-to-timer` . Pastikan bahasa, suara dan teks dihantar sebagai isi JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Gantikan `<language>` dengan bahasa anda, seperti `en-GB`, atau `zh-CN`. Gantikan `<voice>` dengan suara yang ingin anda gunakan. Gantikan `<text>` dengan teks yang ingin anda tukar kepada pertuturan. Anda boleh menyimpan output ke dalam fail dan memainkannya dengan mana-mana pemain audio yang boleh memainkan fail WAV.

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

    Ini akan menyimpan audio ke dalam `hello.wav` dalam direktori semasa.

> 💁 Anda boleh menemukan kod ini dalam folder [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tugasan - dapatkan pertuturan daripada Wio Terminal anda

1. Buka projek `smart-timer` dalam VS Code jika ia belum dibuka.

1. Buka fail `config.h` pengepala dan tambahkan URL untuk aplikasi fungsi anda:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Gantikan `<URL>` dengan URL bagi pencetus HTTP `text-to-speech` dalam aplikasi fungsi anda. Nilai ini sama seperti nilai untuk `TEXT_TO_TIMER_FUNCTION_URL`, kecuali nama fungsinya ialah `text-to-speech` dan bukannya `text-to-timer`.

1. Buka fail `text_to_speech.h` pengepala dan tambahkan kaedah berikut pada bahagian `public` dalam kelas `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Pada kaedah `convertTextToSpeech` , tambahkan kod berikut untuk mencipta JSON yang akan dihantar kepada aplikasi fungsi:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Kod ini menulis bahasa, suara dan teks ke dalam dokumen JSON, kemudian mensirenkannya menjadi rentetan.

1. Di bawah ini, tambahkan kod berikut untuk memanggil aplikasi fungsi:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Ini mencipta HTTPClient, kemudian membuat permintaan POST menggunakan dokumen JSON kepada pencetus HTTP teks kepada pertuturan.

1. Jika panggilan berjaya, data binari mentah yang dikembalikan daripada panggilan aplikasi fungsi boleh disalurkan ke fail pada kad SD. Tambahkan kod berikut untuk melakukannya:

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

    Kod ini menyemak respons, dan jika kodnya 200 (berjaya), data binari disalurkan ke fail dalam direktori akar Kad SD yang bernama `SPEECH.WAV`.

1. Pada penghujung kaedah ini, tutup sambungan HTTP:

    ```cpp
    httpClient.end();
    ```

1. Teks yang akan dituturkan kini boleh ditukar kepada audio. Dalam `main.cpp` fail, tambahkan baris berikut pada penghujung `say` fungsi untuk menukar teks yang hendak disebut kepada audio:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Tugas - mainkan audio daripada Wio Terminal anda

**Akan datang**

## Menyediakan aplikasi fungsi anda di awan

Sebab aplikasi fungsi dijalankan secara setempat adalah kerana pakej `librosa` Pip pada Linux bergantung pada pustaka yang tidak dipasang secara lalai, dan perlu dipasang sebelum aplikasi fungsi boleh dijalankan. Aplikasi fungsi tidak mempunyai pelayan khusus - tiada pelayan yang boleh anda urus sendiri, jadi tiada cara untuk memasang pustaka ini terlebih dahulu.

Sebaliknya, cara untuk melakukannya adalah dengan menyediakan aplikasi fungsi anda menggunakan bekas Docker. Bekas ini disediakan oleh awan apabila perlu memulakan tika baharu aplikasi fungsi anda (contohnya apabila permintaan melebihi sumber yang tersedia, atau apabila aplikasi fungsi tidak digunakan untuk suatu tempoh dan ditutup).

Anda boleh mendapatkan arahan untuk menyediakan aplikasi fungsi dan menyediakannya melalui Docker dalam dokumentasi [mencipta fungsi pada Linux menggunakan bekas tersuai di Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Setelah ini disediakan, anda boleh mengubah suai kod Wio Terminal anda untuk mengakses fungsi ini:

1. Tambahkan sijil Azure Functions pada `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Tukar semua kemasukan `<WiFiClient.h>` kepada `<WiFiClientSecure.h>`.

1. Tukar semua medan `WiFiClient` kepada `WiFiClientSecure`.

1. Dalam setiap kelas yang mempunyai medan `WiFiClientSecure` tambahkan pembina dan tetapkan sijil dalam pembina tersebut:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->