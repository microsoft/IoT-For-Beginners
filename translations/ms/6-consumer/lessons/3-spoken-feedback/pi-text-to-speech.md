# Teks kepada pertuturan - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menukar teks kepada pertuturan menggunakan perkhidmatan pertuturan.

## Menukar teks kepada pertuturan menggunakan perkhidmatan pertuturan

Teks boleh dihantar kepada perkhidmatan pertuturan menggunakan REST API untuk mendapatkan pertuturan sebagai fail audio yang boleh dimainkan semula pada peranti IoT anda. Apabila meminta pertuturan, anda perlu memberikan suara yang hendak digunakan kerana pertuturan boleh dijana menggunakan pelbagai suara yang berbeza.

Setiap bahasa menyokong pelbagai suara yang berbeza, dan anda boleh membuat permintaan REST terhadap perkhidmatan pertuturan untuk mendapatkan senarai suara yang disokong bagi setiap bahasa.

### Tugasan - dapatkan suara

1. Buka `smart-timer` projek dalam VS Code.

1. Tambahkan kod berikut di atas fungsi `say` untuk meminta senarai suara bagi sesuatu bahasa:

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

    Kod ini mentakrifkan fungsi yang dipanggil `get_voice` yang menggunakan perkhidmatan pertuturan untuk mendapatkan senarai suara. Kemudian, kod ini mencari suara pertama yang sepadan dengan bahasa yang digunakan.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Tugasan - tukar teks kepada pertuturan

1. Di bawah ini, takrifkan pemalar untuk format audio yang akan diperoleh daripada perkhidmatan pertuturan. Apabila meminta audio, anda boleh memilih daripada pelbagai format yang berbeza.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Format yang boleh anda gunakan bergantung pada perkakasan anda. Jika anda mendapat `Invalid sample rate` ralat semasa memainkan audio, ubah nilai ini kepada nilai lain. Anda boleh mendapatkan senarai nilai yang disokong dalam [dokumentasi REST API teks kepada pertuturan di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Anda perlu menggunakan format `riff` audio, dan nilai yang boleh dicuba ialah `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` dan `riff-48khz-16bit-mono-pcm`.

1. Di bawah ini, isytiharkan fungsi yang dipanggil `get_speech` yang akan menukar teks kepada pertuturan menggunakan REST API perkhidmatan pertuturan:

    ```python
    def get_speech(text):
    ```

1. Dalam fungsi `get_speech` tersebut, tentukan URL yang hendak dipanggil dan pengepala yang hendak dihantar:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Ini menetapkan pengepala supaya menggunakan token akses yang dijana, menetapkan kandungan kepada SSML dan menentukan format audio yang diperlukan.

1. Di bawah ini, takrifkan SSML yang hendak dihantar kepada REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    SSML ini menetapkan bahasa dan suara yang hendak digunakan, serta teks yang hendak ditukar.

1. Akhir sekali, tambahkan kod dalam fungsi ini untuk membuat permintaan REST dan mengembalikan data audio binari:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Tugasan - mainkan audio

1. Di bawah fungsi `get_speech` itu, takrifkan fungsi baharu untuk memainkan audio yang dikembalikan oleh panggilan REST API:

    ```python
    def play_speech(speech):
    ```

1. Data `speech` yang dihantar kepada fungsi ini ialah data audio binari yang dikembalikan daripada REST API. Gunakan kod berikut untuk membuka data ini sebagai fail wave dan menghantarnya kepada PyAudio untuk memainkan audio:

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

    Kod ini menggunakan strim PyAudio, sama seperti semasa merakam audio. Perbezaannya ialah strim ini ditetapkan sebagai strim output, dan data dibaca daripada data audio lalu dihantar ke strim tersebut.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Gantikan kandungan fungsi `say` dengan yang berikut:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Kod ini menukar teks kepada pertuturan sebagai data audio binari, kemudian memainkan audio tersebut.

1. Jalankan aplikasi dan pastikan aplikasi fungsi turut berjalan. Tetapkan beberapa pemasa, dan anda akan mendengar respons lisan yang menyatakan bahawa pemasa anda telah ditetapkan, kemudian satu lagi respons lisan apabila pemasa tamat.

    Jika anda mendapat `Invalid sample rate` ralat, ubah `playback_format` seperti yang diterangkan di atas.

> 💁 Anda boleh mendapatkan kod ini dalam folder [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) folder.

😀 Program pemasa anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->