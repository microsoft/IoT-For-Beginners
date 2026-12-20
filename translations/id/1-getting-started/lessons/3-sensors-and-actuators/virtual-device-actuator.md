# Buat lampu malam - Perangkat Keras IoT Virtual

Pada bagian pelajaran ini, Anda akan menambahkan LED ke perangkat IoT virtual dan menggunakannya untuk membuat lampu malam.

## Perangkat Keras Virtual

Lampu malam memerlukan satu aktuator, yang dibuat di aplikasi CounterFit.

Aktuator tersebut adalah **LED**. Pada perangkat IoT fisik, komponen ini adalah [dioda pemancar cahaya](https://wikipedia.org/wiki/Light-emitting_diode) yang memancarkan cahaya saat arus mengalir melaluinya. Ini adalah aktuator digital yang memiliki 2 status, nyala dan mati. Mengirim nilai 1 akan menyalakan LED, sedangkan 0 akan mematikannya.

Logika lampu malam dalam pseudocode adalah:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Tambahkan aktuator ke CounterFit

Untuk menggunakan LED virtual, Anda perlu menambahkannya ke aplikasi CounterFit

#### Tugas - tambahkan aktuator ke CounterFit

Tambahkan LED ke aplikasi CounterFit.

1. Pastikan aplikasi web CounterFit masih berjalan dari bagian tugas sebelumnya. Jika tidak, jalankan aplikasi tersebut dan tambahkan kembali sensor cahaya.

1. Buat LED:

    1. Di kotak *Buat aktuator* pada panel *Aktuator* , buka daftar tarik-turun kotak *Jenis aktuator* dan pilih *LED*.

    1. Atur *Pin* ke *5*

    1. Pilih tombol **Tambahkan** untuk membuat LED pada Pin 5

    ![Pengaturan LED](../../../../../translated_images/id/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED akan dibuat dan muncul dalam daftar aktuator.

    ![LED yang dibuat](../../../../../translated_images/id/counterfit-led.c0ab02de6d256ad8.webp)

    Setelah LED dibuat, Anda dapat mengubah warnanya menggunakan *pemilih* Warna. Pilih tombol **Atur** untuk mengubah warna setelah Anda memilihnya.

### Memprogram lampu malam

Lampu malam kini dapat diprogram menggunakan sensor cahaya CounterFit dan LED.

#### Tugas - program lampu malam

Program lampu malam.

1. Buka proyek lampu malam di VS Code yang Anda buat pada bagian tugas sebelumnya. Jika perlu, hentikan dan buat ulang terminal untuk memastikan terminal berjalan menggunakan lingkungan virtual.

1. Buka file `app.py` file

1. Tambahkan kode berikut ke file `app.py` untuk terhubung dan mengimpor pustaka yang diperlukan. Kode ini harus ditambahkan di bagian atas, di bawah baris `import` .

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Pernyataan `from counterfit_shims_grove.grove_led import GroveLed` mengimpor `GroveLed` dari pustaka Python CounterFit Grove shim. Pustaka ini berisi kode untuk berinteraksi dengan LED yang dibuat di aplikasi CounterFit.

1. Tambahkan kode berikut setelah deklarasi `light_sensor` untuk membuat instans kelas yang mengelola LED:

    ```python
    led = GroveLed(5)
    ```

    Baris `led = GroveLed(5)` membuat instans kelas `GroveLed` yang terhubung ke pin **5** - pin CounterFit Grove yang terhubung ke LED.

1. Tambahkan pemeriksaan di dalam loop `while` , dan sebelum `time.sleep` untuk memeriksa tingkat cahaya dan menyalakan atau mematikan LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Kode ini memeriksa nilai `light` . Jika nilainya kurang dari 300, kode ini memanggil metode `on` dari kelas `GroveLed` yang mengirim nilai digital 1 ke LED sehingga menyalakannya. Jika nilai cahaya lebih besar dari atau sama dengan 300, kode ini memanggil metode `off` yang mengirim nilai digital 0 ke LED sehingga mematikannya.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Dari Terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python3 app.py
    ```

    Nilai cahaya akan ditampilkan di konsol.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Ubah *Nilai* atau pengaturan *Acak* untuk memvariasikan tingkat cahaya agar berada di atas dan di bawah 300. LED akan menyala dan mati.

![LED di aplikasi CounterFit yang menyala dan mati saat tingkat cahaya berubah](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Anda dapat menemukan kode ini di folder [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Program lampu malam Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->