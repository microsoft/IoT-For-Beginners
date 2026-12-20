# Tambahkan sensor - Wio Terminal

Di bagian pelajaran ini, Anda akan menggunakan sensor cahaya pada Wio Terminal.

## Perangkat keras

Sensor untuk pelajaran ini adalah **sensor cahaya** yang menggunakan [fotodioda](https://wikipedia.org/wiki/Photodiode) untuk mengubah cahaya menjadi sinyal listrik. Ini adalah sensor analog yang mengirimkan nilai bilangan bulat dari 0 hingga 1.023 untuk menunjukkan jumlah cahaya relatif yang tidak sesuai dengan satuan pengukuran standar apa pun seperti [lux](https://wikipedia.org/wiki/Lux).

Sensor cahaya terpasang di dalam Wio Terminal dan terlihat melalui jendela plastik bening di bagian belakang.

![Sensor cahaya di bagian belakang Wio Terminal](../../../../../translated_images/id/wio-light-sensor.b1f529f3c95f5165.webp)

## Memprogram sensor cahaya

Perangkat kini dapat diprogram untuk menggunakan sensor cahaya bawaan.

### Tugas

Program perangkat.

1. Buka proyek nightlight di VS Code yang Anda buat pada bagian sebelumnya dari tugas ini

1. Tambahkan baris berikut di bagian bawah `setup` fungsi:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Baris ini mengonfigurasi pin yang digunakan untuk berkomunikasi dengan perangkat keras sensor.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Hapus isi `loop` fungsi.

1. Tambahkan kode berikut ke dalam `loop` fungsi yang kini kosong.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Kode ini membaca nilai analog dari `WIO_LIGHT` pin tersebut. Ini membaca nilai dari 0 hingga 1.023 dari sensor cahaya bawaan. Nilai ini kemudian dikirim ke port serial agar Anda dapat membacanya di Serial Monitor saat kode ini berjalan. `Serial.print` menulis teks tanpa baris baru di bagian akhir, sehingga setiap baris akan dimulai dengan `Light value:` dan diakhiri dengan nilai cahaya sebenarnya.

1. Tambahkan jeda singkat selama satu detik (1.000 ms) di akhir `loop` karena tingkat cahaya tidak perlu diperiksa terus-menerus. Jeda mengurangi konsumsi daya perangkat.

    ```cpp
    delay(1000);
    ```

1. Sambungkan kembali Wio Terminal ke komputer, lalu unggah kode baru seperti yang Anda lakukan sebelumnya.

1. Sambungkan Serial Monitor. Nilai cahaya akan ditampilkan di terminal. Tutup dan buka sensor cahaya di bagian belakang Wio Terminal, dan nilainya akan berubah.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Anda dapat menemukan kode ini di [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) folder.

😀 Berhasil menambahkan sensor ke program nightlight Anda!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->