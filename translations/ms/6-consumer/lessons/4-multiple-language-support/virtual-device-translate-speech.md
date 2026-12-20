# Terjemahkan pertuturan - Peranti IoT Maya

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menterjemahkan pertuturan semasa menukarkannya kepada teks menggunakan perkhidmatan pertuturan, kemudian menterjemahkan teks menggunakan perkhidmatan Translator sebelum menjana respons yang dituturkan.

## Gunakan perkhidmatan pertuturan untuk menterjemahkan pertuturan

Perkhidmatan pertuturan boleh menerima pertuturan dan bukan sahaja menukarkannya kepada teks dalam bahasa yang sama, malah menterjemahkan output kepada bahasa lain.

### Tugas - gunakan perkhidmatan pertuturan untuk menterjemahkan pertuturan

1. Buka `smart-timer` projek dalam VS Code, dan pastikan persekitaran maya dimuatkan dalam terminal.

1. Tambahkan pernyataan import berikut di bawah import yang sedia ada:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Ini mengimport kelas yang digunakan untuk menterjemahkan pertuturan, serta pustaka `requests` yang akan digunakan untuk membuat panggilan kepada perkhidmatan Translator kemudian dalam pelajaran ini.

1. Pemasa pintar anda akan ditetapkan dengan 2 bahasa - bahasa pelayan yang digunakan untuk melatih LUIS (bahasa yang sama juga digunakan untuk membina mesej yang akan dituturkan kepada pengguna), dan bahasa yang dituturkan oleh pengguna. Kemas kini pemboleh ubah `language` supaya menggunakan bahasa yang akan dituturkan oleh pengguna, dan tambahkan pemboleh ubah baharu yang dipanggil `server_language` untuk bahasa yang digunakan bagi melatih LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Gantikan `<user language>` dengan nama setempat bagi bahasa yang akan anda tuturkan, contohnya `fr-FR` untuk bahasa Perancis, atau `zn-HK` untuk bahasa Kantonis.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ms/bing-translate.348aa796d6efe2a9.webp)

1. Gantikan perisytiharan `recognizer_config` dan `recognizer` dengan yang berikut:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Ini mewujudkan konfigurasi terjemahan untuk mengecam pertuturan dalam bahasa pengguna, dan menghasilkan terjemahan dalam bahasa pengguna dan pelayan. Kemudian, konfigurasi ini digunakan untuk mencipta pengecam terjemahan - pengecam pertuturan yang boleh menterjemahkan output pengecaman pertuturan kepada berbilang bahasa.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Kemas kini `recognized` fungsi, dengan menggantikan keseluruhan kandungan fungsi itu dengan yang berikut:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Kod ini memeriksa sama ada peristiwa pengecaman dicetuskan kerana pertuturan telah diterjemahkan (peristiwa ini boleh dicetuskan pada masa lain, seperti apabila pertuturan dikenal pasti tetapi tidak diterjemahkan). Jika pertuturan telah diterjemahkan, kod ini mencari terjemahan dalam kamus `args.result.translations` yang sepadan dengan bahasa pelayan.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Jalankan kod ini untuk menguji terjemahan. Pastikan aplikasi fungsi anda sedang berjalan, kemudian minta pemasa dalam bahasa pengguna, sama ada dengan menuturkan bahasa itu sendiri atau menggunakan aplikasi terjemahan.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Terjemahkan teks menggunakan perkhidmatan Translator

Perkhidmatan pertuturan tidak menyokong terjemahan teks kembali kepada pertuturan. Sebaliknya, anda boleh menggunakan perkhidmatan Translator untuk menterjemahkan teks. Perkhidmatan ini mempunyai REST API yang boleh anda gunakan untuk menterjemahkan teks.

### Tugas - gunakan sumber Translator untuk menterjemahkan teks

1. Tambahkan kunci API Translator di bawah `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Gantikan `<key>` dengan kunci API untuk sumber perkhidmatan Translator anda.

1. Di atas fungsi `say` takrifkan fungsi `translate_text` yang akan menterjemahkan teks daripada bahasa pelayan kepada bahasa pengguna:

    ```python
    def translate_text(text):
    ```

1. Di dalam fungsi ini, takrifkan URL dan pengepala untuk panggilan REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL untuk API ini tidak khusus kepada lokasi; sebaliknya, lokasi dihantar sebagai pengepala. Kunci API digunakan secara langsung, jadi tidak seperti perkhidmatan pertuturan, anda tidak perlu mendapatkan token akses daripada API pengeluar token.

1. Di bawah ini, takrifkan parameter dan isi untuk panggilan tersebut:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Bahagian `params` mentakrifkan parameter untuk dihantar kepada panggilan API, dengan menghantar bahasa sumber dan sasaran. Panggilan ini akan menterjemahkan teks dalam bahasa `from` kepada bahasa `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Buat panggilan kepada REST API dan dapatkan respons:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Respons yang diterima ialah tatasusunan JSON dengan satu item yang mengandungi terjemahan. Item ini mempunyai tatasusunan untuk terjemahan semua item yang dihantar dalam isi permintaan.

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

1. Kembalikan `test` sifat daripada terjemahan pertama dalam item pertama tatasusunan:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Kemas kini fungsi `say` untuk menterjemahkan teks yang akan dituturkan sebelum SSML dijana:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Kod ini juga mencetak versi asal dan terjemahan teks pada konsol.

1. Jalankan kod anda. Pastikan aplikasi fungsi anda sedang berjalan, kemudian minta pemasa dalam bahasa pengguna, sama ada dengan menuturkan bahasa itu sendiri atau menggunakan aplikasi terjemahan.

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

    > 💁 Disebabkan cara penyampaian yang berbeza bagi setiap bahasa, anda mungkin mendapat terjemahan yang sedikit berbeza daripada contoh yang anda berikan kepada LUIS. Jika demikian, tambahkan lebih banyak contoh kepada LUIS, latih semula kemudian terbitkan semula model itu.

> 💁 Anda boleh menemukan kod ini dalam folder [kod/peranti-iot-maya](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) folder.

😀 Program pemasa berbilang bahasa anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->