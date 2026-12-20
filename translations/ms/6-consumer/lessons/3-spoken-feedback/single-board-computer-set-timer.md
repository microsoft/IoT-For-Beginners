# Tetapkan pemasa - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan memanggil kod tanpa pelayan anda untuk memahami pertuturan dan menetapkan pemasa pada peranti IoT maya atau Raspberry Pi anda berdasarkan hasilnya.

## Tetapkan pemasa

Teks yang diperoleh daripada panggilan pertuturan-ke-teks perlu dihantar kepada kod tanpa pelayan anda untuk diproses oleh LUIS, bagi mendapatkan bilangan saat untuk pemasa. Bilangan saat ini boleh digunakan untuk menetapkan pemasa.

Pemasa boleh ditetapkan menggunakan kelas Python `threading.Timer` kelas. Kelas ini menerima masa lengah dan fungsi, dan selepas masa lengah itu, fungsi tersebut dilaksanakan.

### Tugas - hantar teks kepada fungsi tanpa pelayan

1. Buka `smart-timer` projek dalam VS Code, dan pastikan persekitaran maya dimuatkan dalam terminal jika anda menggunakan peranti IoT maya.

1. Di atas `process_text` fungsi, isytiharkan fungsi bernama `get_timer_time` untuk memanggil titik akhir REST yang anda cipta:

    ```python
    def get_timer_time(text):
    ```

1. Tambahkan kod berikut pada fungsi ini untuk mentakrifkan URL yang akan dipanggil:

    ```python
    url = '<URL>'
    ```

    Gantikan `<URL>` dengan URL titik akhir REST yang anda bina dalam pelajaran lepas, sama ada pada komputer anda atau dalam awan.

1. Tambahkan kod berikut untuk menetapkan teks sebagai sifat yang dihantar sebagai JSON kepada panggilan tersebut:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Di bawah ini, dapatkan `seconds` daripada muatan respons, dengan memulangkan 0 jika panggilan gagal:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Panggilan HTTP yang berjaya memulangkan kod status dalam julat 200, dan kod tanpa pelayan anda memulangkan 200 jika teks diproses dan dikenal pasti sebagai niat menetapkan pemasa.

### Tugas - tetapkan pemasa pada urutan latar belakang

1. Tambahkan pernyataan import berikut di bahagian atas fail untuk mengimport pustaka threading Python:

    ```python
    import threading
    ```

1. Di atas `process_text` fungsi, tambahkan fungsi untuk menyebut respons. Buat masa ini, fungsi ini hanya akan menulis ke konsol, tetapi kemudian dalam pelajaran ini fungsi ini akan menyebut teks tersebut.

    ```python
    def say(text):
        print(text)
    ```

1. Di bawah ini, tambahkan fungsi yang akan dipanggil oleh pemasa untuk mengumumkan bahawa pemasa telah selesai:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Fungsi ini menerima bilangan minit dan saat bagi pemasa, lalu membina ayat untuk menyatakan bahawa pemasa telah selesai. Fungsi ini akan memeriksa bilangan minit dan saat, dan hanya memasukkan setiap unit masa jika nilainya ada. Contohnya, jika bilangan minit ialah 0, hanya saat yang akan disertakan dalam mesej. Ayat ini kemudiannya dihantar kepada `say` fungsi.

1. Di bawah ini, tambahkan `create_timer` fungsi untuk mencipta pemasa:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Fungsi ini menerima jumlah saat bagi pemasa yang akan dihantar dalam arahan, kemudian menukarkannya kepada minit dan saat. Selepas itu, fungsi ini mencipta dan memulakan objek pemasa menggunakan jumlah saat, dengan menghantar `announce_timer` fungsi dan senarai yang mengandungi minit dan saat. Apabila pemasa tamat, fungsi itu akan memanggil `announce_timer` fungsi, dan menghantar kandungan senarai ini sebagai parameter - jadi item pertama dalam senarai dihantar sebagai parameter `minutes` parameter, dan item kedua sebagai `seconds` parameter.

1. Pada penghujung `create_timer` fungsi, tambahkan kod untuk membina mesej yang akan disebut kepada pengguna bagi memaklumkan bahawa pemasa sedang bermula:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Sekali lagi, ini hanya memasukkan unit masa yang mempunyai nilai. Ayat ini kemudiannya dihantar kepada `say` fungsi.

1. Tambahkan yang berikut pada penghujung `process_text` fungsi untuk mendapatkan masa pemasa daripada teks, kemudian mencipta pemasa:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Pemasa hanya dicipta jika bilangan saat lebih besar daripada 0.

1. Jalankan aplikasi dan pastikan aplikasi fungsi turut berjalan. Tetapkan beberapa pemasa, dan output akan menunjukkan pemasa sedang ditetapkan, kemudian menunjukkan apabila pemasa tamat:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Anda boleh mendapatkan kod ini dalam [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) atau [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) folder.

😀 Program pemasa anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->