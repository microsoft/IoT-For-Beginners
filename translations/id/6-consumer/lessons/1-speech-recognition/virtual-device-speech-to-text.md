# Ucapan ke teks - perangkat IoT virtual

Pada bagian pelajaran ini, Anda akan menulis kode untuk mengubah ucapan yang ditangkap dari mikrofon menjadi teks menggunakan layanan ucapan.

## Mengubah ucapan menjadi teks

Di Windows, Linux, dan macOS, SDK Python layanan ucapan dapat digunakan untuk mendengarkan mikrofon dan mengubah ucapan yang terdeteksi menjadi teks. SDK ini akan terus mendengarkan, mendeteksi tingkat audio, dan mengirim ucapan untuk diubah menjadi teks saat tingkat audio turun, misalnya di akhir suatu bagian ucapan.

### Tugas - mengubah ucapan menjadi teks

1. Buat aplikasi Python baru di komputer Anda dalam folder bernama `smart-timer` dengan satu file bernama `app.py` dan lingkungan virtual Python.

1. Instal paket Pip untuk layanan ucapan. Pastikan Anda menginstalnya dari terminal dengan lingkungan virtual yang telah diaktifkan.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Jika Anda mendapatkan kesalahan berikut:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Anda perlu memperbarui Pip. Jalankan perintah berikut, lalu coba instal paket tersebut lagi
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Tambahkan impor berikut ke file `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Ini mengimpor beberapa kelas yang digunakan untuk mengenali ucapan.

1. Tambahkan kode berikut untuk mendeklarasikan beberapa konfigurasi:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Ganti `<key>` dengan kunci API untuk layanan ucapan Anda. Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat sumber daya layanan ucapan.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Tambahkan kode berikut untuk membuat pengenal ucapan:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Pengenal ucapan berjalan di thread latar belakang, mendengarkan audio dan mengubah ucapan di dalamnya menjadi teks. Anda bisa mendapatkan teks menggunakan fungsi callback—fungsi yang Anda definisikan dan teruskan ke pengenal. Setiap kali ucapan terdeteksi, callback akan dipanggil. Tambahkan kode berikut untuk mendefinisikan callback dan meneruskannya ke pengenal, serta mendefinisikan fungsi untuk memproses teks dan menuliskannya ke konsol:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Pengenal hanya mulai mendengarkan saat Anda memulainya secara eksplisit. Tambahkan kode berikut untuk memulai pengenalan. Proses ini berjalan di latar belakang, jadi aplikasi Anda juga memerlukan loop tanpa akhir yang melakukan jeda agar aplikasi tetap berjalan.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Jalankan aplikasi ini. Bicaralah ke mikrofon Anda, dan audio yang diubah menjadi teks akan ditampilkan di konsol.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Cobalah berbagai jenis kalimat, termasuk kalimat yang kata-katanya terdengar sama tetapi memiliki arti berbeda. Misalnya, jika Anda berbicara dalam bahasa Inggris, ucapkan 'I want to buy two bananas and an apple too', lalu perhatikan bahwa sistem akan menggunakan to, two, dan too yang tepat berdasarkan konteks kata, bukan hanya bunyinya.

> 💁 Anda dapat menemukan kode ini di folder [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Program ucapan ke teks Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->