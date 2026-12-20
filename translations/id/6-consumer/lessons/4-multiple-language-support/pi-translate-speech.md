# Terjemahkan ucapan - Raspberry Pi

Di bagian pelajaran ini, Anda akan menulis kode untuk menerjemahkan teks menggunakan layanan penerjemah.

## Ubah teks menjadi ucapan menggunakan layanan penerjemah

REST API layanan ucapan tidak mendukung penerjemahan langsung. Sebagai gantinya, Anda dapat menggunakan layanan Translator untuk menerjemahkan teks yang dihasilkan oleh layanan ucapan ke teks, serta teks respons lisan. Layanan ini memiliki REST API yang dapat Anda gunakan untuk menerjemahkan teks.

### Tugas - gunakan sumber daya penerjemah untuk menerjemahkan teks

1. Timer pintar Anda akan menetapkan 2 bahasa - bahasa server yang digunakan untuk melatih LUIS (bahasa yang sama juga digunakan untuk menyusun pesan yang akan diucapkan kepada pengguna), dan bahasa yang digunakan oleh pengguna. Perbarui `language` variabel agar menggunakan bahasa yang akan digunakan oleh pengguna, lalu tambahkan variabel baru bernama `server_language` untuk bahasa yang digunakan untuk melatih LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Ganti `<user language>` dengan nama lokal untuk bahasa yang akan Anda gunakan untuk berbicara, misalnya `fr-FR` untuk bahasa Prancis, atau `zn-HK` untuk bahasa Kanton.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/id/bing-translate.348aa796d6efe2a9.webp)

1. Tambahkan kunci API penerjemah di bawah `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Ganti `<key>` dengan kunci API untuk sumber daya layanan penerjemah Anda.

1. Di atas `say` fungsi, definisikan `translate_text` fungsi yang akan menerjemahkan teks dari bahasa server ke bahasa pengguna:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Bahasa asal dan tujuan diteruskan ke fungsi ini - aplikasi Anda perlu mengonversi bahasa pengguna ke bahasa server saat mengenali ucapan, dan bahasa server ke bahasa pengguna saat memberikan respons lisan.

1. Di dalam fungsi ini, definisikan URL dan header untuk panggilan REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL untuk API ini tidak spesifik lokasi. Sebagai gantinya, lokasi diteruskan sebagai header. Kunci API digunakan secara langsung, sehingga tidak seperti layanan ucapan, Anda tidak perlu mendapatkan token akses dari API penerbit token.

1. Di bawah bagian ini, definisikan parameter dan isi untuk panggilan tersebut:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Bagian `params` menentukan parameter yang akan diteruskan ke panggilan API, yaitu bahasa asal dan tujuan. Panggilan ini akan menerjemahkan teks dalam bahasa `from` ke dalam bahasa `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Lakukan panggilan ke REST API dan dapatkan responsnya:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Respons yang diterima berupa array JSON dengan satu item yang berisi hasil terjemahan. Item ini memiliki array berisi terjemahan untuk semua item yang diteruskan dalam isi permintaan.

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

1. Kembalikan `test` properti dari terjemahan pertama pada item pertama dalam array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Perbarui `while True` loop untuk menerjemahkan teks dari panggilan ke `convert_speech_to_text` dari bahasa pengguna ke bahasa server:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Kode ini juga mencetak versi asli dan versi terjemahan teks ke konsol.

1. Perbarui `say` fungsi untuk menerjemahkan teks yang akan diucapkan dari bahasa server ke bahasa pengguna:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Kode ini juga mencetak versi asli dan versi terjemahan teks ke konsol.

1. Jalankan kode Anda. Pastikan aplikasi fungsi Anda sedang berjalan, lalu minta timer dalam bahasa pengguna, baik dengan berbicara sendiri menggunakan bahasa tersebut maupun dengan menggunakan aplikasi penerjemah.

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

    > 💁 Karena cara mengungkapkan sesuatu berbeda-beda dalam setiap bahasa, hasil terjemahan mungkin sedikit berbeda dari contoh yang Anda berikan kepada LUIS. Jika demikian, tambahkan contoh lain ke LUIS, latih ulang, lalu publikasikan ulang modelnya.

> 💁 Anda dapat menemukan kode ini di folder [kode/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Program timer multibahasa Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->