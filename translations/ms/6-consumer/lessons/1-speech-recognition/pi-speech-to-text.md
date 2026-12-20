# Pertuturan kepada teks - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menukar pertuturan dalam audio yang dirakam kepada teks menggunakan perkhidmatan pertuturan.

## Hantar audio kepada perkhidmatan pertuturan

Audio boleh dihantar kepada perkhidmatan pertuturan menggunakan REST API. Untuk menggunakan perkhidmatan pertuturan, anda perlu meminta token akses terlebih dahulu, kemudian menggunakan token itu untuk mengakses REST API. Token akses ini tamat tempoh selepas 10 minit, jadi kod anda patut memintanya secara berkala bagi memastikan token sentiasa dikemas kini.

### Tugasan - dapatkan token akses

1. Buka `smart-timer` projek pada Pi anda.

1. Alih keluar `play_audio` fungsi. Fungsi ini tidak lagi diperlukan kerana anda tidak mahu pemasa pintar mengulang semula apa yang anda katakan.

1. Tambahkan import berikut pada bahagian atas `app.py` fail:

    ```python
    import requests
    ```

1. Tambahkan kod berikut di atas `while True` gelung untuk mengisytiharkan beberapa tetapan bagi perkhidmatan pertuturan:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Gantikan `<key>` dengan kunci API untuk sumber perkhidmatan pertuturan anda. Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta sumber perkhidmatan pertuturan.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Di bawahnya, tambahkan fungsi berikut untuk mendapatkan token akses:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Fungsi ini memanggil titik akhir pengeluaran token dan menghantar kunci API sebagai pengepala. Panggilan ini mengembalikan token akses yang boleh digunakan untuk memanggil perkhidmatan pertuturan.

1. Di bawahnya, isytiharkan fungsi untuk menukar pertuturan dalam audio yang dirakam kepada teks menggunakan REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Di dalam fungsi ini, sediakan URL dan pengepala REST API:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Ini membina URL menggunakan lokasi sumber perkhidmatan pertuturan. Kemudian, pengepala diisi dengan token akses daripada fungsi `get_access_token` serta kadar pensampelan yang digunakan untuk merakam audio. Akhir sekali, beberapa parameter ditakrifkan untuk dihantar bersama URL, yang mengandungi bahasa dalam audio.

1. Di bawahnya, tambahkan kod berikut untuk memanggil REST API dan mendapatkan teks:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Ini memanggil URL dan menyahkod nilai JSON yang diterima dalam respons. Nilai `RecognitionStatus` dalam respons menunjukkan sama ada panggilan itu berjaya mengekstrak pertuturan menjadi teks, dan jika nilainya ialah `Success` maka teks dikembalikan daripada fungsi, jika tidak, rentetan kosong dikembalikan.

1. Di atas `while True:` gelung, takrifkan fungsi untuk memproses teks yang dikembalikan daripada perkhidmatan pertuturan kepada teks. Buat masa ini, fungsi ini hanya akan mencetak teks pada konsol.

    ```python
    def process_text(text):
        print(text)
    ```

1. Akhir sekali, gantikan panggilan kepada `play_audio` dalam `while True` gelung dengan panggilan kepada fungsi `convert_speech_to_text` dan hantar teks kepada fungsi `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Jalankan kod. Tekan butang dan bercakap ke dalam mikrofon. Lepaskan butang apabila anda selesai, dan audio akan ditukar kepada teks lalu dicetak pada konsol.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Cuba pelbagai jenis ayat, termasuk ayat yang mengandungi perkataan yang bunyinya sama tetapi maknanya berbeza. Contohnya, jika anda bertutur dalam bahasa Inggeris, sebut 'I want to buy two bananas and an apple too', dan perhatikan bagaimana sistem menggunakan to, two dan too yang betul berdasarkan konteks perkataan, bukan bunyinya sahaja.

> 💁 Anda boleh mendapatkan kod ini dalam folder [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Program pertuturan kepada teks anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->