# Atur timer - Perangkat Keras IoT Virtual dan Raspberry Pi

Di bagian pelajaran ini, Anda akan memanggil kode tanpa server untuk memahami ucapan, lalu mengatur timer di perangkat IoT virtual atau Raspberry Pi berdasarkan hasilnya.

## Atur timer

Teks yang diperoleh dari panggilan konversi ucapan ke teks perlu dikirim ke kode tanpa server untuk diproses oleh LUIS, yang akan mengembalikan jumlah detik untuk timer. Jumlah detik ini dapat digunakan untuk mengatur timer.

Timer dapat diatur menggunakan `threading.Timer` kelas. Kelas ini menerima waktu tunda dan sebuah fungsi, lalu setelah waktu tunda berlalu, fungsi tersebut dijalankan.

### Tugas - kirim teks ke fungsi tanpa server

1. Buka `smart-timer` proyek di VS Code, dan pastikan lingkungan virtual dimuat di terminal jika Anda menggunakan perangkat IoT virtual.

1. Di atas `process_text` fungsi, deklarasikan fungsi bernama `get_timer_time` untuk memanggil endpoint REST yang Anda buat:

    ```python
    def get_timer_time(text):
    ```

1. Tambahkan kode berikut ke fungsi ini untuk menentukan URL yang akan dipanggil:

    ```python
    url = '<URL>'
    ```

    Ganti `<URL>` dengan URL endpoint REST yang Anda buat pada pelajaran sebelumnya, baik di komputer maupun di cloud.

1. Tambahkan kode berikut untuk menetapkan teks sebagai properti yang dikirim sebagai JSON dalam panggilan:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Di bawah ini, ambil `seconds` dari payload respons, dan kembalikan 0 jika panggilan gagal:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Panggilan HTTP yang berhasil mengembalikan kode status dalam rentang 200, dan kode tanpa server Anda mengembalikan 200 jika teks diproses dan dikenali sebagai maksud untuk mengatur timer.

### Tugas - atur timer di thread latar belakang

1. Tambahkan pernyataan impor berikut di bagian atas file untuk mengimpor pustaka threading Python:

    ```python
    import threading
    ```

1. Di atas `process_text` fungsi, tambahkan fungsi untuk menyampaikan respons. Untuk saat ini, fungsi ini hanya akan menulis ke konsol, tetapi nanti dalam pelajaran ini fungsi tersebut akan mengucapkan teks.

    ```python
    def say(text):
        print(text)
    ```

1. Di bawah ini, tambahkan fungsi yang akan dipanggil oleh timer untuk mengumumkan bahwa timer telah selesai:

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

    Fungsi ini menerima jumlah menit dan detik untuk timer, lalu menyusun kalimat untuk menyatakan bahwa timer telah selesai. Fungsi ini akan memeriksa jumlah menit dan detik, dan hanya menyertakan satuan waktu jika nilainya ada. Misalnya, jika jumlah menit adalah 0, hanya detik yang akan disertakan dalam pesan. Kalimat ini kemudian dikirim ke `say` fungsi.

1. Di bawah ini, tambahkan fungsi `create_timer` berikut untuk membuat timer:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Fungsi ini menerima jumlah total detik untuk timer yang akan dikirim dalam perintah, lalu mengonversinya menjadi menit dan detik. Setelah itu, fungsi ini membuat dan memulai objek timer menggunakan jumlah total detik, serta meneruskan `announce_timer` fungsi dan daftar berisi jumlah menit dan detik. Saat timer berakhir, fungsi ini akan memanggil `announce_timer` fungsi, dan meneruskan isi daftar ini sebagai parameter—jadi item pertama dalam daftar diteruskan sebagai parameter `minutes` dan item kedua sebagai parameter `seconds` .

1. Di akhir `create_timer` fungsi, tambahkan kode untuk menyusun pesan yang akan disampaikan kepada pengguna guna mengumumkan bahwa timer sedang dimulai:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Sekali lagi, hanya satuan waktu yang memiliki nilai yang akan disertakan. Kalimat ini kemudian dikirim ke `say` fungsi.

1. Tambahkan kode berikut di akhir `process_text` fungsi untuk mendapatkan waktu timer dari teks, lalu membuat timer:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Timer hanya dibuat jika jumlah detiknya lebih besar dari 0.

1. Jalankan aplikasi, dan pastikan aplikasi fungsi juga berjalan. Atur beberapa timer, lalu output akan menampilkan timer yang sedang diatur dan kemudian menunjukkan saat timer berakhir:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Anda dapat menemukan kode ini di [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) atau [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) folder.

😀 Program timer Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->