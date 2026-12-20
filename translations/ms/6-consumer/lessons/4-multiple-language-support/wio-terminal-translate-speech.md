# Terjemah pertuturan - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menterjemah teks menggunakan perkhidmatan penterjemah.

## Tukar teks kepada pertuturan menggunakan perkhidmatan penterjemah

REST API perkhidmatan pertuturan tidak menyokong terjemahan secara langsung. Sebaliknya, anda boleh menggunakan perkhidmatan Translator untuk menterjemah teks yang dijana oleh perkhidmatan pertuturan kepada teks, serta teks respons yang dituturkan. Perkhidmatan ini mempunyai REST API yang boleh digunakan untuk menterjemah teks, tetapi untuk memudahkan penggunaannya, fungsi ini akan dibungkus dalam satu lagi pencetus HTTP dalam aplikasi functions anda.

### Tugasan - cipta fungsi tanpa pelayan untuk menterjemah teks

1. Buka `smart-timer-trigger` projek anda dalam VS Code, kemudian buka terminal dan pastikan persekitaran maya telah diaktifkan. Jika belum, matikan terminal itu dan cipta semula.

1. Buka fail `local.settings.json` dan tambah tetapan untuk kunci API serta lokasi penterjemah:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Gantikan `<key>` dengan kunci API bagi sumber perkhidmatan penterjemah anda. Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta sumber perkhidmatan penterjemah.

1. Tambah pencetus HTTP baharu pada aplikasi ini yang dipanggil `translate-text` menggunakan arahan berikut daripada terminal VS Code dalam folder akar projek aplikasi functions:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Tindakan ini akan mencipta pencetus HTTP yang dipanggil `translate-text`.

1. Gantikan kandungan fail `__init__.py` dalam folder `translate-text` dengan yang berikut:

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

    Kod ini mengekstrak teks dan bahasa daripada permintaan HTTP. Kemudian, kod ini menghantar permintaan kepada REST API penterjemah, dengan menghantar bahasa sebagai parameter URL dan teks yang hendak diterjemahkan sebagai isi permintaan. Akhir sekali, terjemahan itu dikembalikan.

1. Jalankan aplikasi functions anda secara setempat. Kemudian, anda boleh memanggilnya menggunakan alat seperti curl dengan cara yang sama seperti semasa anda menguji pencetus HTTP `text-to-timer` . Pastikan anda menghantar teks untuk diterjemahkan dan bahasa dalam isi JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Contoh ini menterjemahkan *Définir une minuterie de 30 secondes* daripada bahasa Perancis kepada bahasa Inggeris AS. Hasilnya ialah *Set a 30-second timer*.

> 💁 Anda boleh menemukan kod ini dalam folder [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Tugasan - gunakan fungsi penterjemah untuk menterjemah teks

1. Buka projek `smart-timer` dalam VS Code jika belum dibuka.

1. Pemasa pintar anda akan mempunyai 2 bahasa yang ditetapkan - bahasa pelayan yang digunakan untuk melatih LUIS (bahasa yang sama juga digunakan untuk membina mesej yang akan dituturkan kepada pengguna), dan bahasa yang dituturkan oleh pengguna. Kemas kini pemalar `LANGUAGE` dalam fail pengepala `config.h` kepada bahasa yang akan dituturkan oleh pengguna, dan tambah pemalar baharu yang dipanggil `SERVER_LANGUAGE` untuk bahasa yang digunakan bagi melatih LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Gantikan `<user language>` dengan nama lokal bagi bahasa yang akan anda tuturkan, contohnya `fr-FR` untuk bahasa Perancis, atau `zn-HK` untuk bahasa Kantonis.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ms/bing-translate.348aa796d6efe2a9.webp)

1. Tambah kunci API dan lokasi penterjemah di bawah `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Gantikan `<KEY>` dengan kunci API bagi sumber perkhidmatan penterjemah anda. Gantikan `<LOCATION>` dengan lokasi yang anda gunakan semasa mencipta sumber perkhidmatan penterjemah.

1. Tambah URL pencetus penterjemah di bawah `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Gantikan `<URL>` dengan URL untuk pencetus HTTP `translate-text` dalam aplikasi functions anda. Nilai ini akan sama dengan nilai untuk `TEXT_TO_TIMER_FUNCTION_URL`, kecuali nama fungsinya ialah `translate-text` dan bukannya `text-to-timer`.

1. Tambah fail baharu ke dalam folder `src` yang dipanggil `text_translator.h`.

1. Fail baharu ini `text_translator.h` akan menjadi fail pengepala yang mengandungi kelas untuk menterjemah teks. Tambahkan yang berikut pada fail ini untuk mengisytiharkan kelas tersebut:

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

    Ini mengisytiharkan kelas `TextTranslator` , serta satu tika bagi kelas ini. Kelas ini mempunyai satu medan untuk klien WiFi.

1. Dalam bahagian `public` kelas ini, tambah kaedah untuk menterjemah teks:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Kaedah ini mengambil bahasa sumber dan bahasa sasaran. Semasa mengendalikan pertuturan, pertuturan akan diterjemahkan daripada bahasa pengguna kepada bahasa pelayan LUIS. Apabila memberikan respons pula, terjemahan dibuat daripada bahasa pelayan LUIS kepada bahasa pengguna.

1. Dalam kaedah ini, tambah kod untuk membina isi JSON yang mengandungi teks dan bahasa yang hendak diterjemahkan:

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

1. Di bawahnya, tambah kod berikut untuk menghantar isi permintaan kepada aplikasi fungsi tanpa pelayan:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Seterusnya, tambah kod untuk mendapatkan respons:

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

1. Akhir sekali, tambah kod untuk menutup sambungan dan mengembalikan teks yang diterjemahkan:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Tugasan - terjemahkan pertuturan yang dikenal pasti dan respons

1. Buka fail `main.cpp` .

1. Tambah arahan include di bahagian atas fail untuk fail pengepala kelas `TextTranslator` :

    ```cpp
    #include "text_translator.h"
    ```

1. Teks yang dituturkan apabila pemasa ditetapkan atau tamat tempoh perlu diterjemahkan. Untuk melakukannya, tambah yang berikut sebagai baris pertama fungsi `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Tindakan ini akan menterjemahkan teks ke dalam bahasa pengguna.

1. Dalam fungsi `processAudio` , teks diperoleh daripada audio yang dirakam dengan panggilan `String text = speechToText.convertSpeechToText();` . Selepas panggilan ini, terjemahkan teks tersebut:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Tindakan ini akan menterjemahkan teks daripada bahasa pengguna kepada bahasa yang digunakan pada pelayan.

1. Bina kod ini, muat naik ke Wio Terminal anda dan uji melalui monitor bersiri. Setelah anda melihat `Ready` dalam monitor bersiri, tekan butang C (iaitu butang di sebelah kiri, yang paling hampir dengan suis kuasa), kemudian bercakap. Pastikan aplikasi functions anda sedang berjalan, dan minta pemasa dalam bahasa pengguna, sama ada dengan menuturkan bahasa itu sendiri atau menggunakan aplikasi terjemahan.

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

> 💁 Anda boleh menemukan kod ini dalam folder [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Program pemasa berbilang bahasa anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->