# Teks ke ucapan - Perangkat IoT virtual

Di bagian pelajaran ini, Anda akan menulis kode untuk mengubah teks menjadi ucapan menggunakan layanan ucapan.

## Mengubah teks menjadi ucapan

SDK layanan ucapan yang Anda gunakan pada pelajaran sebelumnya untuk mengubah ucapan menjadi teks juga dapat digunakan untuk mengubah teks kembali menjadi ucapan. Saat meminta ucapan, Anda perlu menentukan suara yang akan digunakan karena ucapan dapat dihasilkan dengan berbagai suara.

Setiap bahasa mendukung beragam suara, dan Anda dapat memperoleh daftar suara yang didukung untuk setiap bahasa dari SDK layanan ucapan.

### Tugas - mengubah teks menjadi ucapan

1. Buka `smart-timer` proyek di VS Code, dan pastikan lingkungan virtual telah dimuat di terminal.

1. Impor `SpeechSynthesizer` dari `azure.cognitiveservices.speech` paket dengan menambahkannya ke impor yang sudah ada:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Di atas `say` fungsi, buat konfigurasi ucapan untuk digunakan dengan sintesis ucapan:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Ini menggunakan kunci API, lokasi, dan bahasa yang sama dengan yang digunakan oleh pengenal.

1. Di bawah bagian ini, tambahkan kode berikut untuk memperoleh suara dan mengaturnya pada konfigurasi ucapan:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Kode ini mengambil daftar semua suara yang tersedia, lalu mencari suara pertama yang cocok dengan bahasa yang digunakan.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Perbarui isi `say` fungsi untuk menghasilkan SSML bagi respons:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Di bawah bagian ini, hentikan pengenalan ucapan, ucapkan SSML, lalu mulai kembali pengenalan:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Pengenalan dihentikan selama teks diucapkan agar pengumuman bahwa pengatur waktu mulai tidak terdeteksi, dikirim ke LUIS, dan mungkin ditafsirkan sebagai permintaan untuk mengatur pengatur waktu baru.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Jalankan aplikasi, dan pastikan aplikasi fungsi juga berjalan. Atur beberapa pengatur waktu, dan Anda akan mendengar respons lisan yang menyatakan bahwa pengatur waktu telah diatur, lalu respons lisan lainnya saat pengatur waktu selesai.

> 💁 Anda dapat menemukan kode ini di folder [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Program pengatur waktu Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->