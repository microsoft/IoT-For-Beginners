# Terjemahan pertuturan - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menterjemahkan teks menggunakan perkhidmatan penterjemah.

## Tukar teks kepada pertuturan menggunakan perkhidmatan penterjemah

REST API perkhidmatan pertuturan tidak menyokong terjemahan langsung. Sebaliknya, anda boleh menggunakan perkhidmatan Translator untuk menterjemahkan teks yang dijana oleh perkhidmatan pertuturan kepada teks, serta teks respons yang dituturkan. Perkhidmatan ini mempunyai REST API yang boleh anda gunakan untuk menterjemahkan teks.

### Tugasan - gunakan sumber penterjemah untuk menterjemahkan teks

1. Pemasa pintar anda akan menggunakan 2 bahasa - bahasa pelayan yang digunakan untuk melatih LUIS (bahasa yang sama juga digunakan untuk membina mesej yang akan dituturkan kepada pengguna), dan bahasa yang dituturkan oleh pengguna. Kemas kini `language` pemboleh ubah supaya menggunakan bahasa yang akan dituturkan oleh pengguna, dan tambahkan pemboleh ubah baharu yang dipanggil `server_language` untuk bahasa yang digunakan bagi melatih LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Gantikan `<user language>` dengan nama rantau bagi bahasa yang akan anda tuturkan, contohnya `fr-FR` untuk bahasa Perancis, atau `zn-HK` untuk bahasa Kantonis.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ms/bing-translate.348aa796d6efe2a9.webp)

1. Tambahkan kunci API penterjemah di bawah `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Gantikan `<key>` dengan kunci API untuk sumber perkhidmatan penterjemah anda.

1. Di atas `say` fungsi, takrifkan `translate_text` fungsi yang akan menterjemahkan teks daripada bahasa pelayan kepada bahasa pengguna:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Bahasa asal dan bahasa sasaran dihantar kepada fungsi ini - aplikasi anda perlu menukar bahasa pengguna kepada bahasa pelayan semasa mengecam pertuturan, dan bahasa pelayan kepada bahasa pengguna apabila memberikan maklum balas lisan.

1. Di dalam fungsi ini, takrifkan URL dan pengepala untuk panggilan REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL untuk API ini tidak khusus mengikut lokasi; sebaliknya, lokasi dihantar sebagai pengepala. Kunci API digunakan secara langsung, jadi tidak seperti perkhidmatan pertuturan, anda tidak perlu mendapatkan token akses daripada API pengeluar token.

1. Di bawah ini, takrifkan parameter dan isi untuk panggilan tersebut:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Yang `params` mentakrifkan parameter untuk dihantar kepada panggilan API, iaitu bahasa asal dan bahasa sasaran. Panggilan ini akan menterjemahkan teks dalam bahasa `from` kepada bahasa `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Buat panggilan kepada REST API dan dapatkan respons:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Respons yang diterima ialah tatasusunan JSON dengan satu item yang mengandungi terjemahan. Item ini mempunyai tatasusunan yang mengandungi terjemahan bagi semua item yang dihantar dalam isi.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Pulangkan `test` sifat daripada terjemahan pertama dalam item pertama tatasusunan:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Kemas kini `while True` gelung untuk menterjemahkan teks daripada panggilan kepada `convert_speech_to_text` daripada bahasa pengguna kepada bahasa pelayan:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Kod ini juga mencetak versi asal dan versi terjemahan teks pada konsol.

1. Kemas kini `say` fungsi untuk menterjemahkan teks yang akan dituturkan daripada bahasa pelayan kepada bahasa pengguna:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Kod ini juga mencetak versi asal dan versi terjemahan teks pada konsol.

1. Jalankan kod anda. Pastikan aplikasi fungsi anda sedang berjalan, kemudian minta pemasa dalam bahasa pengguna, sama ada dengan menuturkan bahasa itu sendiri atau menggunakan aplikasi terjemahan.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Oleh sebab cara menyebut sesuatu berbeza-beza mengikut bahasa, terjemahan yang anda peroleh mungkin sedikit berbeza daripada contoh yang anda berikan kepada LUIS. Jika demikian, tambahkan lebih banyak contoh kepada LUIS, latih semula dan terbitkan semula model tersebut.

> 💁 Anda boleh menemukan kod ini dalam folder [kod/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Program pemasa berbilang bahasa anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->