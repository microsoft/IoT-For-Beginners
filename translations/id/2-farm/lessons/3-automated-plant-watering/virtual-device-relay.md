# Mengontrol relai - Perangkat Keras IoT Virtual

Di bagian pelajaran ini, Anda akan menambahkan relai ke perangkat IoT virtual selain sensor kelembapan tanah, lalu mengontrolnya berdasarkan tingkat kelembapan tanah.

## Perangkat Keras Virtual

Perangkat IoT virtual akan menggunakan relai Grove simulasi. Dengan demikian, lab ini tetap sama seperti saat menggunakan Raspberry Pi dengan relai Grove fisik.

Pada perangkat IoT fisik, relainya akan berupa relai yang biasanya terbuka (artinya sirkuit output terbuka atau terputus saat tidak ada sinyal yang dikirim ke relai). Relai seperti ini dapat menangani sirkuit output hingga 250 V dan 10 A.

### Menambahkan relai ke CounterFit

Untuk menggunakan relai virtual, Anda perlu menambahkannya ke aplikasi CounterFit

#### Tugas

Tambahkan relai ke aplikasi CounterFit.

1. Buka `soil-moisture-sensor` proyek dari pelajaran sebelumnya di VS Code jika belum terbuka. Anda akan menambahkan sesuatu ke proyek ini.

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Buat relai:

    1. Di kotak *Buat aktuator* di panel *Aktuator* buka menu tarik-turun kotak *Jenis aktuator* dan pilih *Relai*.

    1. Atur *Pin* ke *5*

    1. Pilih tombol **Tambah** untuk membuat relai pada Pin 5

    ![Pengaturan relai](../../../../../translated_images/id/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Relai akan dibuat dan muncul dalam daftar aktuator.

    ![Relai yang dibuat](../../../../../translated_images/id/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Memprogram relai

Aplikasi sensor kelembapan tanah kini dapat diprogram untuk menggunakan relai virtual.

### Tugas

Program perangkat virtual.

1. Buka `soil-moisture-sensor` proyek dari pelajaran sebelumnya di VS Code jika belum terbuka. Anda akan menambahkan sesuatu ke proyek ini.

1. Tambahkan kode berikut ke `app.py` file di bawah impor yang sudah ada:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Pernyataan ini mengimpor `GroveRelay` dari pustaka Grove Python shim untuk berinteraksi dengan relai Grove virtual.

1. Tambahkan kode berikut di bawah deklarasi `ADC` kelas untuk membuat instans `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Ini membuat relai menggunakan pin **5**, pin tempat Anda menghubungkan relai.

1. Untuk menguji apakah relai berfungsi, tambahkan kode berikut ke `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kode ini menyalakan relai, menunggu 0,5 detik, lalu mematikan relai.

1. Jalankan aplikasi Python. Relai akan menyala dan mati setiap 10 detik, dengan jeda setengah detik antara saat menyala dan mati. Anda akan melihat relai virtual di aplikasi CounterFit menutup dan membuka saat relai dinyalakan dan dimatikan.

    ![Relai virtual menyala dan mati](../../../../../images/virtual-relay-turn-on-off.gif)

## Mengontrol relai berdasarkan kelembapan tanah

Sekarang relai berfungsi, relai dapat dikontrol sebagai respons terhadap pembacaan kelembapan tanah.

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

    Kode ini memeriksa tingkat kelembapan tanah dari sensor kelembapan tanah. Jika nilainya di atas 450, relai akan dinyalakan; relai akan dimatikan jika nilainya turun di bawah 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Jalankan aplikasi Python. Anda akan melihat relai menyala atau mati bergantung pada tingkat kelembapan tanah. Ubah pengaturan *Nilai* atau *Acak* untuk sensor kelembapan tanah agar nilai yang ditampilkan berubah.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Program sensor kelembapan tanah virtual yang mengontrol relai berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->