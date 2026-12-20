# Terjemahkan ucapan - Perangkat IoT Virtual

Pada bagian pelajaran ini, Anda akan menulis kode untuk menerjemahkan ucapan saat mengubahnya menjadi teks menggunakan layanan ucapan, lalu menerjemahkan teks menggunakan layanan Translator sebelum menghasilkan respons lisan.

## Gunakan layanan ucapan untuk menerjemahkan ucapan

Layanan ucapan dapat menerima ucapan dan tidak hanya mengubahnya menjadi teks dalam bahasa yang sama, tetapi juga menerjemahkan hasilnya ke bahasa lain.

### Tugas - gunakan layanan ucapan untuk menerjemahkan ucapan

1. Buka `smart-timer` proyek di VS Code, dan pastikan lingkungan virtual telah dimuat di terminal.

1. Tambahkan pernyataan impor berikut di bawah impor yang sudah ada:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Ini mengimpor kelas yang digunakan untuk menerjemahkan ucapan, serta pustaka `requests` yang akan digunakan untuk melakukan panggilan ke layanan Translator nanti dalam pelajaran ini.

1. Timer pintar Anda akan menggunakan 2 bahasa - bahasa server yang digunakan untuk melatih LUIS (bahasa yang sama juga digunakan untuk menyusun pesan yang diucapkan kepada pengguna), dan bahasa yang dituturkan oleh pengguna. Perbarui variabel `language` agar menggunakan bahasa yang akan dituturkan oleh pengguna, dan tambahkan variabel baru bernama `server_language` untuk bahasa yang digunakan untuk melatih LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Ganti `<user language>` dengan nama lokal untuk bahasa yang akan Anda gunakan saat berbicara, misalnya `fr-FR` untuk bahasa Prancis, atau `zn-HK` untuk bahasa Kanton.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/id/bing-translate.348aa796d6efe2a9.webp)

1. Ganti deklarasi `recognizer_config` dan `recognizer` dengan yang berikut:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Ini membuat konfigurasi terjemahan untuk mengenali ucapan dalam bahasa pengguna, dan membuat terjemahan dalam bahasa pengguna dan server. Konfigurasi ini kemudian digunakan untuk membuat penerjemah ucapan - pengenal ucapan yang dapat menerjemahkan hasil pengenalan ucapan ke beberapa bahasa.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Perbarui `recognized` fungsi, dengan mengganti seluruh isi fungsi tersebut dengan yang berikut:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Kode ini memeriksa apakah peristiwa pengenalan terjadi karena ucapan diterjemahkan (peristiwa ini dapat terjadi pada waktu lain, misalnya saat ucapan dikenali tetapi tidak diterjemahkan). Jika ucapan diterjemahkan, kode ini akan mencari terjemahan dalam kamus `args.result.translations` yang cocok dengan bahasa server.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Jalankan kode ini untuk menguji terjemahannya. Pastikan aplikasi fungsi Anda berjalan, lalu minta timer dalam bahasa pengguna, baik dengan berbicara sendiri dalam bahasa tersebut maupun menggunakan aplikasi terjemahan.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Terjemahkan teks menggunakan layanan Translator

Layanan ucapan tidak mendukung penerjemahan teks kembali menjadi ucapan. Sebagai gantinya, Anda dapat menggunakan layanan Translator untuk menerjemahkan teks. Layanan ini memiliki REST API yang dapat digunakan untuk menerjemahkan teks.

### Tugas - gunakan sumber daya Translator untuk menerjemahkan teks

1. Tambahkan kunci API Translator di bawah `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Ganti `<key>` dengan kunci API untuk sumber daya layanan Translator Anda.

1. Di atas fungsi `say` definisikan fungsi `translate_text` yang akan menerjemahkan teks dari bahasa server ke bahasa pengguna:

    ```python
    def translate_text(text):
    ```

1. Di dalam fungsi ini, tentukan URL dan header untuk panggilan REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL untuk API ini tidak spesifik lokasi; lokasi disertakan sebagai header. Kunci API digunakan secara langsung, jadi tidak seperti layanan ucapan, Anda tidak perlu mendapatkan token akses dari API penerbit token.

1. Di bawahnya, tentukan parameter dan isi untuk panggilan tersebut:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Bagian `params` menentukan parameter yang diteruskan ke panggilan API, yaitu bahasa asal dan tujuan. Panggilan ini akan menerjemahkan teks dalam bahasa `from` ke bahasa `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Lakukan panggilan ke REST API, lalu dapatkan responsnya:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Respons yang diterima berupa array JSON dengan satu item yang berisi terjemahan. Item ini memiliki array untuk terjemahan semua item yang diteruskan dalam isi permintaan.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Kembalikan properti `test` dari terjemahan pertama pada item pertama dalam array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Perbarui fungsi `say` untuk menerjemahkan teks yang akan diucapkan sebelum SSML dibuat:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Kode ini juga mencetak versi asli dan versi terjemahan teks ke konsol.

1. Jalankan kode Anda. Pastikan aplikasi fungsi Anda berjalan, lalu minta timer dalam bahasa pengguna, baik dengan berbicara sendiri dalam bahasa tersebut maupun menggunakan aplikasi terjemahan.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Karena cara mengungkapkan sesuatu berbeda-beda dalam tiap bahasa, hasil terjemahan mungkin sedikit berbeda dari contoh yang Anda berikan kepada LUIS. Jika demikian, tambahkan lebih banyak contoh ke LUIS, latih ulang, lalu terbitkan ulang modelnya.

> 💁 Anda dapat menemukan kode ini di folder [kode/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Program timer multibahasa Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->