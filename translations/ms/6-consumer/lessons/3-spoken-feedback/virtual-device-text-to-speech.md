# Teks kepada pertuturan - Peranti IoT maya

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menukar teks kepada pertuturan menggunakan perkhidmatan pertuturan.

## Menukar teks kepada pertuturan

SDK perkhidmatan pertuturan yang anda gunakan dalam pelajaran lepas untuk menukar pertuturan kepada teks boleh digunakan untuk menukar teks kembali kepada pertuturan. Apabila meminta pertuturan, anda perlu menentukan suara yang hendak digunakan kerana pertuturan boleh dijana menggunakan pelbagai suara.

Setiap bahasa menyokong pelbagai suara, dan anda boleh mendapatkan senarai suara yang disokong bagi setiap bahasa daripada SDK perkhidmatan pertuturan.

### Tugasan - menukar teks kepada pertuturan

1. Buka `smart-timer` projek dalam VS Code, dan pastikan persekitaran maya telah dimuatkan dalam terminal.

1. Import `SpeechSynthesizer` daripada pakej `azure.cognitiveservices.speech` dengan menambahkannya pada import sedia ada:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Di atas `say` function, cipta konfigurasi pertuturan untuk digunakan dengan pensintesis pertuturan:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Ini menggunakan kunci API, lokasi dan bahasa yang sama seperti yang digunakan oleh pengecam pertuturan.

1. Di bawah ini, tambah kod berikut untuk mendapatkan suara dan menetapkannya pada konfigurasi pertuturan:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Ini mendapatkan senarai semua suara yang tersedia, kemudian mencari suara pertama yang sepadan dengan bahasa yang sedang digunakan.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Kemas kini kandungan `say` function untuk menjana SSML bagi respons:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Di bawah ini, hentikan pengecaman pertuturan, sebut SSML itu, kemudian mulakan pengecaman semula:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Pengecaman dihentikan semasa teks dituturkan bagi mengelakkan pengumuman bahawa pemasa sedang bermula daripada dikesan, dihantar kepada LUIS dan mungkin ditafsirkan sebagai permintaan untuk menetapkan pemasa baharu.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Jalankan aplikasi dan pastikan aplikasi fungsi turut berjalan. Tetapkan beberapa pemasa; anda akan mendengar respons suara yang mengatakan bahawa pemasa anda telah ditetapkan, kemudian satu lagi respons suara apabila pemasa tamat.

> 💁 Anda boleh menemukan kod ini dalam folder [respons-pertuturan-kod/peranti-iot-maya](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Program pemasa anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->