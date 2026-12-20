# Mengontrol relai - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menambahkan relai ke Raspberry Pi selain sensor kelembapan tanah, lalu mengontrolnya berdasarkan tingkat kelembapan tanah.

## Perangkat keras

Raspberry Pi memerlukan relai.

Relai yang akan Anda gunakan adalah [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), relai normally-open (artinya rangkaian keluarannya terbuka, atau terputus, ketika tidak ada sinyal yang dikirim ke relai) yang dapat menangani rangkaian keluaran hingga 250 V dan 10 A.

Ini adalah aktuator digital, jadi terhubung ke pin digital pada Grove Base Hat.

### Hubungkan relai

Grove relay dapat dihubungkan ke Raspberry Pi.

#### Tugas

Hubungkan relai.

![Grove relay](../../../../../translated_images/id/grove-relay.d426958ca210fbd0.webp)

1. Sambungkan salah satu ujung kabel Grove ke soket pada relai. Kabel hanya dapat dipasang dengan satu arah.

1. Saat Raspberry Pi dalam keadaan mati, sambungkan ujung kabel Grove lainnya ke soket digital bertanda **D5** pada Grove Base Hat yang terpasang pada Pi. Soket ini adalah soket kedua dari kiri, pada deretan soket di sebelah pin GPIO. Biarkan sensor kelembapan tanah tetap terhubung ke soket **A0** .

![Grove relay terhubung ke soket D5, dan sensor kelembapan tanah terhubung ke soket A0](../../../../../translated_images/id/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Tancapkan sensor kelembapan tanah ke tanah, jika belum dilakukan pada pelajaran sebelumnya.

## Memprogram relai

Raspberry Pi kini dapat diprogram untuk menggunakan relai yang terpasang.

### Tugas

Program perangkat.

1. Nyalakan Pi dan tunggu hingga proses boot selesai

1. Buka `soil-moisture-sensor` proyek dari pelajaran sebelumnya di VS Code jika belum terbuka. Anda akan menambahkan kode ke proyek ini.

1. Tambahkan kode berikut ke `app.py` file di bawah impor yang sudah ada:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Pernyataan ini mengimpor `GroveRelay` dari pustaka Grove Python untuk berinteraksi dengan Grove relay.

1. Tambahkan kode berikut di bawah deklarasi `ADC` kelas untuk membuat sebuah instans `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Kode ini membuat relai menggunakan pin **D5**, pin digital yang Anda hubungkan ke relai.

1. Untuk menguji apakah relai berfungsi, tambahkan kode berikut ke `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kode ini menyalakan relai, menunggu 0,5 detik, lalu mematikan relai.

1. Jalankan aplikasi Python. Relai akan menyala dan mati setiap 10 detik, dengan jeda setengah detik antara menyala dan mati. Anda akan mendengar relai berbunyi klik saat menyala lalu mati. LED pada papan Grove akan menyala saat relai menyala, lalu padam saat relai mati.

    ![Relai menyala dan mati](../../../../../images/relay-turn-on-off.gif)

## Mengontrol relai berdasarkan kelembapan tanah

Kini relai berfungsi dan dapat dikontrol berdasarkan pembacaan kelembapan tanah.

### Tugas

Kontrol relai.

1. Hapus 3 baris kode yang Anda tambahkan untuk menguji relai. Ganti dengan kode berikut:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Kode ini memeriksa tingkat kelembapan tanah dari sensor kelembapan tanah. Jika nilainya di atas 450, relai akan menyala dan akan mati saat nilainya turun di bawah 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Jalankan aplikasi Python. Anda akan melihat relai menyala atau mati bergantung pada tingkat kelembapan tanah. Coba pada tanah kering, lalu tambahkan air.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Program sensor kelembapan tanah yang mengontrol relai Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->