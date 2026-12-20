# Ucapan ke teks - Raspberry Pi

Di bagian pelajaran ini, Anda akan menulis kode untuk mengubah ucapan dalam audio yang direkam menjadi teks menggunakan layanan ucapan.

## Kirim audio ke layanan ucapan

Audio dapat dikirim ke layanan ucapan menggunakan REST API. Untuk menggunakan layanan ucapan, pertama-tama Anda perlu meminta token akses, lalu menggunakan token tersebut untuk mengakses REST API. Token akses ini kedaluwarsa setelah 10 menit, jadi kode Anda harus memintanya secara berkala agar selalu diperbarui.

### Tugas - mendapatkan token akses

1. Buka `smart-timer` proyek di Pi Anda.

1. Hapus `play_audio` fungsi. Fungsi ini tidak lagi diperlukan karena Anda tidak ingin pengatur waktu pintar mengulangi ucapan Anda.

1. Tambahkan impor berikut di bagian atas `app.py` file:

    ```python
    import requests
    ```

1. Tambahkan kode berikut di atas `while True` loop untuk mendeklarasikan beberapa pengaturan untuk layanan ucapan:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Ganti `<key>` dengan kunci API untuk sumber daya layanan ucapan Anda. Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat sumber daya layanan ucapan.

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

    Kode ini memanggil titik akhir penerbitan token dan meneruskan kunci API sebagai header. Panggilan ini mengembalikan token akses yang dapat digunakan untuk memanggil layanan ucapan.

1. Di bawahnya, deklarasikan fungsi untuk mengubah ucapan dalam audio yang direkam menjadi teks menggunakan REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Di dalam fungsi ini, siapkan URL dan header REST API:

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

    Kode ini menyusun URL menggunakan lokasi sumber daya layanan ucapan. Kode ini kemudian mengisi header dengan token akses dari fungsi `get_access_token` serta laju sampel yang digunakan untuk merekam audio. Terakhir, kode ini menetapkan beberapa parameter yang akan diteruskan bersama URL, yang berisi bahasa dalam audio.

1. Di bawahnya, tambahkan kode berikut untuk memanggil REST API dan mendapatkan teks:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Kode ini memanggil URL dan mendekode nilai JSON yang disertakan dalam respons. Nilai `RecognitionStatus` dalam respons menunjukkan apakah panggilan berhasil mengekstrak ucapan menjadi teks, dan jika nilainya adalah `Success` maka teks dikembalikan oleh fungsi; jika tidak, string kosong yang dikembalikan.

1. Di atas `while True:` loop, definisikan fungsi untuk memproses teks yang dikembalikan oleh layanan ucapan ke teks. Untuk saat ini, fungsi ini hanya akan mencetak teks ke konsol.

    ```python
    def process_text(text):
        print(text)
    ```

1. Terakhir, ganti pemanggilan `play_audio` di dalam loop `while True` dengan pemanggilan fungsi `convert_speech_to_text` , dengan meneruskan teks ke fungsi `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Jalankan kode. Tekan tombol dan berbicaralah ke mikrofon. Lepaskan tombol setelah selesai, lalu audio akan diubah menjadi teks dan dicetak ke konsol.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Cobalah berbagai jenis kalimat, termasuk kalimat yang kata-katanya terdengar sama tetapi memiliki arti berbeda. Misalnya, jika Anda berbicara dalam bahasa Inggris, ucapkan 'I want to buy two bananas and an apple too', lalu perhatikan bagaimana sistem memilih to, two, dan too yang tepat berdasarkan konteks kata, bukan hanya bunyinya.

> 💁 Anda dapat menemukan kode ini di folder [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Program ucapan ke teks Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->