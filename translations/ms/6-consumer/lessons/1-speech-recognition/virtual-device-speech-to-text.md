# Pertuturan kepada teks - Peranti IoT maya

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menukar pertuturan yang dirakam daripada mikrofon anda kepada teks menggunakan perkhidmatan pertuturan.

## Tukar pertuturan kepada teks

Pada Windows, Linux dan macOS, SDK Python perkhidmatan pertuturan boleh digunakan untuk mendengar mikrofon anda dan menukar pertuturan yang dikesan kepada teks. SDK ini akan mendengar secara berterusan, mengesan aras audio dan menghantar pertuturan untuk ditukar kepada teks apabila aras audio menurun, seperti pada penghujung satu rangkaian pertuturan.

### Tugasan - tukar pertuturan kepada teks

1. Cipta aplikasi Python baharu pada komputer anda dalam folder bernama `smart-timer` dengan satu fail bernama `app.py` dan persekitaran maya Python.

1. Pasang pakej Pip untuk perkhidmatan pertuturan. Pastikan anda memasangnya daripada terminal yang persekitaran mayanya telah diaktifkan.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Jika anda mendapat ralat berikut:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Anda perlu mengemas kini Pip. Lakukan ini dengan arahan berikut, kemudian cuba pasang pakej itu sekali lagi
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Tambahkan import berikut pada `app.py` fail:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Ini mengimport beberapa kelas yang digunakan untuk mengecam pertuturan.

1. Tambahkan kod berikut untuk mengisytiharkan beberapa konfigurasi:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Gantikan `<key>` dengan kunci API untuk perkhidmatan pertuturan anda. Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta sumber perkhidmatan pertuturan.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Tambahkan kod berikut untuk mencipta pengecam pertuturan:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Pengecam pertuturan berjalan pada bebenang latar belakang, mendengar audio dan menukar sebarang pertuturan di dalamnya kepada teks. Anda boleh mendapatkan teks menggunakan fungsi panggil balik — fungsi yang anda takrifkan dan hantar kepada pengecam. Setiap kali pertuturan dikesan, fungsi panggil balik akan dipanggil. Tambahkan kod berikut untuk mentakrifkan fungsi panggil balik dan menghantarnya kepada pengecam, serta mentakrifkan fungsi untuk memproses teks dan menulisnya ke konsol:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Pengecam hanya mula mendengar apabila anda memulakannya secara jelas. Tambahkan kod berikut untuk memulakan pengecaman. Proses ini berjalan di latar belakang, jadi aplikasi anda juga memerlukan gelung tanpa henti yang tidur untuk memastikan aplikasi terus berjalan.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Jalankan aplikasi ini. Bercakap ke dalam mikrofon anda dan audio yang ditukar kepada teks akan dipaparkan pada konsol.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Cuba pelbagai jenis ayat, termasuk ayat yang mengandungi perkataan yang bunyinya sama tetapi maknanya berbeza. Contohnya, jika anda bercakap dalam bahasa Inggeris, sebut 'I want to buy two bananas and an apple too', dan perhatikan bagaimana sistem menggunakan to, two dan too yang betul berdasarkan konteks perkataan, bukan bunyinya sahaja.

> 💁 Anda boleh menemukan kod ini dalam folder [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Program pertuturan kepada teks anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->