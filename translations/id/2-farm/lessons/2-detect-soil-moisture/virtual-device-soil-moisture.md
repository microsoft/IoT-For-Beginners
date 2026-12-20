# Mengukur kelembapan tanah - Perangkat Keras IoT Virtual

Pada bagian pelajaran ini, Anda akan menambahkan sensor kelembapan tanah kapasitif ke perangkat IoT virtual Anda, lalu membaca nilainya.

## Perangkat Keras Virtual

Perangkat IoT virtual akan menggunakan sensor kelembapan tanah kapasitif Grove yang disimulasikan. Dengan demikian, lab ini tetap sama seperti saat menggunakan Raspberry Pi dengan sensor kelembapan tanah kapasitif Grove fisik.

Pada perangkat IoT fisik, sensor kelembapan tanah berupa sensor kapasitif yang mengukur kelembapan tanah dengan mendeteksi kapasitansi tanah, yaitu sifat yang berubah seiring perubahan kelembapan tanah. Saat kelembapan tanah meningkat, voltase menurun.

Ini adalah sensor analog, sehingga menggunakan ADC 10-bit yang disimulasikan untuk melaporkan nilai dari 1 hingga 1.023.

### Tambahkan sensor kelembapan tanah ke CounterFit

Untuk menggunakan sensor kelembapan tanah virtual, Anda perlu menambahkannya ke aplikasi CounterFit

#### Tugas - Tambahkan sensor kelembapan tanah ke CounterFit

Tambahkan sensor kelembapan tanah ke aplikasi CounterFit.

1. Buat aplikasi Python baru di komputer Anda dalam folder bernama `soil-moisture-sensor` dengan satu file bernama `app.py` dan lingkungan virtual Python, lalu tambahkan paket pip CounterFit.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat dan menyiapkan proyek Python CounterFit di pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Buat sensor kelembapan tanah:

    1. Di kotak *Buat sensor* pada panel *Sensor* buka daftar kotak *Jenis sensor* dan pilih *Kelembapan Tanah*.

    1. Biarkan *Satuan* diatur ke *NoUnits*

    1. Pastikan *Pin* diatur ke *0*

    1. Pilih tombol **Tambahkan** untuk membuat sensor *Kelembapan Tanah* pada Pin 0

    ![Pengaturan sensor kelembapan tanah](../../../../../translated_images/id/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Sensor kelembapan tanah akan dibuat dan ditampilkan dalam daftar sensor.

    ![Sensor kelembapan tanah yang telah dibuat](../../../../../translated_images/id/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Program aplikasi sensor kelembapan tanah

Aplikasi sensor kelembapan tanah sekarang dapat diprogram menggunakan sensor CounterFit.

### Tugas - program aplikasi sensor kelembapan tanah

Program aplikasi sensor kelembapan tanah.

1. Pastikan `soil-moisture-sensor` aplikasi terbuka di VS Code

1. Buka file `app.py` file

1. Tambahkan kode berikut ke bagian atas `app.py` untuk menghubungkan aplikasi ke CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kode berikut ke file `app.py` untuk mengimpor beberapa pustaka yang diperlukan:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Pernyataan `import time` mengimpor modul `time` yang akan digunakan nanti dalam tugas ini.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Tambahkan kode berikut di bawah ini untuk membuat instance dari kelas `ADC` :

    ```python
    adc = ADC()
    ```

1. Tambahkan loop tanpa akhir yang membaca ADC ini pada pin 0 dan menuliskan hasilnya ke konsol. Loop ini kemudian dapat tidur selama 10 detik di antara pembacaan.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Dari aplikasi CounterFit, ubah nilai sensor kelembapan tanah yang akan dibaca oleh aplikasi. Anda dapat melakukannya dengan salah satu dari dua cara berikut:

    * Masukkan angka di kotak *Nilai* untuk sensor kelembapan tanah, lalu pilih tombol **Atur** . Angka yang Anda masukkan akan menjadi nilai yang dikembalikan oleh sensor.

    * Centang kotak *Acak* dan masukkan nilai *Min* dan *Maks* , lalu pilih tombol **Atur** . Setiap kali sensor membaca nilai, sensor akan membaca angka acak antara *Min* dan *Maks*.

1. Jalankan aplikasi Python. Anda akan melihat pengukuran kelembapan tanah ditampilkan di konsol. Ubah pengaturan *Nilai* atau *Acak* untuk melihat perubahan nilai.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Anda dapat menemukan kode ini di folder [kode/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Program sensor kelembapan tanah Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->