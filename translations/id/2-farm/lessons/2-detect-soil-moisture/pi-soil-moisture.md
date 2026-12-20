# Ukur kelembapan tanah - Raspberry Pi

Dalam bagian pelajaran ini, Anda akan menambahkan sensor kelembapan tanah kapasitif ke Raspberry Pi, lalu membaca nilainya.

## Perangkat keras

Raspberry Pi memerlukan sensor kelembapan tanah kapasitif.

Sensor yang akan Anda gunakan adalah [Sensor Kelembapan Tanah Kapasitif](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), yang mengukur kelembapan tanah dengan mendeteksi kapasitansi tanah, suatu sifat yang berubah seiring perubahan kelembapan tanah. Saat kelembapan tanah meningkat, tegangan menurun.

Sensor ini adalah sensor analog, jadi menggunakan pin analog dan ADC 10-bit pada Grove Base Hat di Pi untuk mengubah tegangan menjadi sinyal digital dari 1 hingga 1.023. Sinyal ini kemudian dikirim melalui I<sup>2</sup>C melalui pin GPIO di Pi.

### Hubungkan sensor kelembapan tanah

Sensor kelembapan tanah Grove dapat dihubungkan ke Raspberry Pi.

#### Tugas - hubungkan sensor kelembapan tanah

Hubungkan sensor kelembapan tanah.

![Sensor kelembapan tanah Grove](../../../../../translated_images/id/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada sensor kelembapan tanah. Kabel hanya dapat dimasukkan dengan satu arah.

1. Saat Raspberry Pi dimatikan, hubungkan ujung kabel Grove yang lain ke soket analog bertanda **A0** pada Grove Base Hat yang terpasang di Pi. Soket ini berada kedua dari kanan, pada deretan soket di sebelah pin GPIO.

![Sensor kelembapan tanah Grove yang terhubung ke soket A0](../../../../../translated_images/id/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Tancapkan sensor kelembapan tanah ke dalam tanah. Sensor memiliki 'garis batas tertinggi'—garis putih melintang pada sensor. Tancapkan sensor hingga garis ini, tetapi jangan melewatinya.

![Sensor kelembapan tanah Grove di dalam tanah](../../../../../translated_images/id/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Program sensor kelembapan tanah

Sekarang Raspberry Pi dapat diprogram untuk menggunakan sensor kelembapan tanah yang terpasang.

### Tugas - program sensor kelembapan tanah

Program perangkat.

1. Nyalakan Pi dan tunggu hingga proses boot selesai

1. Jalankan VS Code langsung di Pi, atau sambungkan melalui ekstensi Remote SSH.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk menyiapkan dan menjalankan VS Code di nightlight - pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Dari terminal, buat folder baru di direktori `pi` home pengguna bernama `soil-moisture-sensor`. Buat file dalam folder ini bernama `app.py`.

1. Buka folder ini di VS Code

1. Tambahkan kode berikut ke file `app.py` untuk mengimpor beberapa pustaka yang diperlukan:

    ```python
    import time
    from grove.adc import ADC
    ```

    Pernyataan `import time` mengimpor `time` modul yang akan digunakan nanti dalam tugas ini.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Tambahkan kode berikut di bawah ini untuk membuat instans `ADC` kelas:

    ```python
    adc = ADC()
    ```

1. Tambahkan loop tak terbatas yang membaca dari ADC ini pada pin A0, lalu tuliskan hasilnya ke konsol. Loop ini kemudian dapat berhenti selama 10 detik di antara pembacaan.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Jalankan aplikasi Python. Anda akan melihat hasil pengukuran kelembapan tanah ditampilkan di konsol. Tambahkan air ke tanah, atau keluarkan sensor dari tanah, lalu amati perubahan nilainya.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Pada keluaran contoh di atas, Anda dapat melihat tegangan turun saat air ditambahkan.

> 💁 Anda dapat menemukan kode ini di folder [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Program sensor kelembapan tanah Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->