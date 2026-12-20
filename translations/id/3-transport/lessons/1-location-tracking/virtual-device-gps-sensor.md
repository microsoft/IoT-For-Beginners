# Membaca data GPS - Perangkat Keras IoT Virtual

Pada bagian pelajaran ini, Anda akan menambahkan sensor GPS ke perangkat IoT virtual dan membaca nilainya.

## Perangkat Keras Virtual

Perangkat IoT virtual akan menggunakan sensor GPS simulasi yang dapat diakses melalui UART lewat port serial.

Sensor GPS fisik memiliki antena untuk menangkap gelombang radio dari satelit GPS, lalu mengubah sinyal GPS menjadi data GPS. Versi virtual menyimulasikan hal ini dengan memungkinkan Anda menetapkan garis lintang dan garis bujur, mengirim kalimat NMEA mentah, atau mengunggah file GPX berisi beberapa lokasi yang dapat dikembalikan secara berurutan.

> 🎓 Kalimat NMEA akan dibahas nanti dalam pelajaran ini

### Tambahkan sensor ke CounterFit

Untuk menggunakan sensor GPS virtual, Anda perlu menambahkannya ke aplikasi CounterFit

#### Tugas - tambahkan sensor ke CounterFit

Tambahkan sensor GPS ke aplikasi CounterFit.

1. Buat aplikasi Python baru di komputer Anda dalam folder bernama `gps-sensor` dengan satu file bernama `app.py` dan lingkungan virtual Python, lalu tambahkan paket pip CounterFit.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat dan menyiapkan proyek Python CounterFit di pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instal paket Pip tambahan untuk memasang shim CounterFit yang dapat berkomunikasi dengan sensor berbasis UART melalui koneksi serial. Pastikan Anda menginstalnya dari terminal dengan lingkungan virtual yang sudah diaktifkan.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Buat sensor GPS:

    1. Di kotak *Buat sensor* pada panel *Sensor* , buka daftar kotak *Jenis sensor* dan pilih *UART GPS*.

    1. Biarkan *Port* tetap di */dev/ttyAMA0*

    1. Pilih tombol **Tambahkan** untuk membuat sensor GPS pada port `/dev/ttyAMA0`

    ![Pengaturan sensor GPS](../../../../../translated_images/id/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Sensor GPS akan dibuat dan muncul dalam daftar sensor.

    ![Sensor GPS yang telah dibuat](../../../../../translated_images/id/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Memprogram sensor GPS

Perangkat IoT Virtual kini dapat diprogram untuk menggunakan sensor GPS virtual.

### Tugas - programkan sensor GPS

Programkan aplikasi sensor GPS.

1. Pastikan aplikasi `gps-sensor` terbuka di VS Code

1. Buka file `app.py` file

1. Tambahkan kode berikut di bagian atas `app.py` untuk menghubungkan aplikasi ke CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kode berikut di bawah ini untuk mengimpor beberapa pustaka yang diperlukan, termasuk pustaka untuk port serial CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Kode ini mengimpor modul `serial` dari paket `counterfit_shims_serial` Pip. Kemudian kode ini terhubung ke port `/dev/ttyAMA0` serial - ini adalah alamat port serial yang digunakan sensor GPS virtual untuk port UART-nya.

1. Tambahkan kode berikut di bawah ini untuk membaca dari port serial dan mencetak nilainya ke konsol:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Sebuah fungsi bernama `print_gps_data` didefinisikan untuk mencetak ke konsol baris yang diteruskan kepadanya.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Jalankan kode ini. Pastikan Anda menggunakan terminal yang berbeda dari terminal tempat aplikasi CounterFit berjalan, agar aplikasi CounterFit tetap berjalan.

1. Ubah nilai sensor GPS dari aplikasi CounterFit. Anda dapat melakukannya dengan salah satu cara berikut:

    * Atur **Sumber** ke `Lat/Lon`, lalu tetapkan garis lintang, garis bujur, dan jumlah satelit yang digunakan untuk mendapatkan kunci GPS secara eksplisit. Nilai ini hanya akan dikirim sekali, jadi centang kotak **Ulangi** agar data diulang setiap detik.

      ![Sensor GPS dengan lat lon dipilih](../../../../../translated_images/id/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Atur **Sumber** ke `NMEA` dan tambahkan beberapa kalimat NMEA ke kotak teks. Semua nilai ini akan dikirim, dengan jeda 1 detik sebelum setiap kalimat GGA baru, sehingga (perbaikan posisi) dapat dibaca.

      ![Sensor GPS dengan kalimat NMEA yang ditetapkan](../../../../../translated_images/id/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Anda dapat menggunakan alat seperti [nmeagen.org](https://www.nmeagen.org) untuk membuat kalimat-kalimat ini dengan menggambar pada peta. Nilai ini hanya akan dikirim sekali, jadi centang kotak **Ulangi** agar data diulang satu detik setelah semuanya dikirim.

    * Atur **Sumber** ke file GPX, lalu unggah file GPX yang berisi lokasi lintasan. Anda dapat mengunduh file GPX dari sejumlah situs pemetaan dan pendakian populer, seperti [AllTrails](https://www.alltrails.com/). File-file ini berisi beberapa lokasi GPS sebagai lintasan, dan sensor GPS akan mengembalikan setiap lokasi baru dalam interval 1 detik.

      ![Sensor GPS dengan file GPX yang ditetapkan](../../../../../translated_images/id/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Nilai ini hanya akan dikirim sekali, jadi centang kotak **Ulangi** agar data diulang satu detik setelah semuanya dikirim.

    Setelah Anda mengonfigurasi pengaturan GPS, pilih tombol **Tetapkan** untuk menerapkan nilai-nilai ini ke sensor.

1. Anda akan melihat keluaran mentah dari sensor GPS, kurang lebih seperti berikut:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Program sensor GPS Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->