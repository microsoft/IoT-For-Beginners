# Teks ke ucapan - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menulis kode untuk mengonversi teks menjadi ucapan menggunakan layanan ucapan.

## Mengonversi teks menjadi ucapan menggunakan layanan ucapan

Teks dapat dikirim ke layanan ucapan menggunakan REST API untuk mendapatkan file audio yang dapat diputar di perangkat IoT Anda. Saat meminta ucapan, Anda perlu menentukan suara yang akan digunakan karena ucapan dapat dibuat dengan berbagai suara.

Setiap bahasa mendukung berbagai suara, dan Anda dapat mengirim permintaan REST ke layanan ucapan untuk mendapatkan daftar suara yang didukung untuk setiap bahasa.

### Tugas - mendapatkan suara

1. Buka `smart-timer` proyek di VS Code.

1. Tambahkan kode berikut di atas `say` fungsi untuk meminta daftar suara untuk suatu bahasa:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    Kode ini mendefinisikan fungsi bernama `get_voice` yang menggunakan layanan ucapan untuk mendapatkan daftar suara. Kemudian, fungsi ini mencari suara pertama yang cocok dengan bahasa yang digunakan.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Tugas - mengonversi teks menjadi ucapan

1. Di bawah ini, tentukan konstanta untuk format audio yang akan diambil dari layanan ucapan. Saat meminta audio, Anda dapat memilih dari berbagai format.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Format yang dapat Anda gunakan bergantung pada perangkat keras Anda. Jika Anda mengalami `Invalid sample rate` kesalahan saat memutar audio, ubah ini ke nilai lain. Anda dapat menemukan daftar nilai yang didukung di [dokumentasi REST API teks ke ucapan di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Anda perlu menggunakan `riff` audio format, dan nilai yang dapat dicoba adalah `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` dan `riff-48khz-16bit-mono-pcm`.

1. Di bawah ini, deklarasikan fungsi bernama `get_speech` yang akan mengonversi teks menjadi ucapan menggunakan REST API layanan ucapan:

    ```python
    def get_speech(text):
    ```

1. Di dalam fungsi `get_speech` tentukan URL yang akan dipanggil dan header yang akan dikirim:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Kode ini mengatur header agar menggunakan token akses yang dibuat, menetapkan konten sebagai SSML, dan menentukan format audio yang diperlukan.

1. Di bawah ini, tentukan SSML yang akan dikirim ke REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    SSML ini menetapkan bahasa dan suara yang akan digunakan, beserta teks yang akan dikonversi.

1. Terakhir, tambahkan kode ke fungsi ini untuk membuat permintaan REST dan mengembalikan data audio biner:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Tugas - memutar audio

1. Di bawah fungsi `get_speech` tentukan fungsi baru untuk memutar audio yang dikembalikan oleh panggilan REST API:

    ```python
    def play_speech(speech):
    ```

1. Data `speech` yang diteruskan ke fungsi ini akan berupa data audio biner yang dikembalikan dari REST API. Gunakan kode berikut untuk membukanya sebagai file wave dan meneruskannya ke PyAudio untuk memutar audio:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    Kode ini menggunakan stream PyAudio, sama seperti saat merekam audio. Perbedaannya, stream di sini disetel sebagai stream keluaran, lalu data dibaca dari data audio dan dikirim ke stream.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Ganti isi fungsi `say` dengan kode berikut:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Kode ini mengonversi teks menjadi data audio biner, lalu memutar audio tersebut.

1. Jalankan aplikasi, dan pastikan aplikasi fungsi juga sedang berjalan. Atur beberapa timer, lalu Anda akan mendengar respons lisan yang menyatakan bahwa timer telah diatur, kemudian respons lisan lainnya saat timer selesai.

    Jika Anda mengalami `Invalid sample rate` kesalahan, ubah `playback_format` seperti yang dijelaskan di atas.

> 💁 Anda dapat menemukan kode ini di folder [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Program timer Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->