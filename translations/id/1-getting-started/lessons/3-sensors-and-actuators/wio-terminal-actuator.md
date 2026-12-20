# Membuat lampu malam - Wio Terminal

Pada bagian pelajaran ini, Anda akan menambahkan LED ke Wio Terminal dan menggunakannya untuk membuat lampu malam.

## Perangkat keras

Lampu malam kini memerlukan aktuator.

Aktuator tersebut adalah sebuah **LED**, atau [dioda pemancar cahaya](https://wikipedia.org/wiki/Light-emitting_diode) yang memancarkan cahaya saat arus mengalir melaluinya. Ini adalah aktuator digital dengan 2 keadaan, menyala dan mati. Mengirim nilai 1 akan menyalakan LED, sedangkan nilai 0 akan mematikannya. Ini adalah aktuator Grove eksternal dan perlu dihubungkan ke Wio Terminal.

Logika lampu malam dalam pseudokode adalah:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Hubungkan LED

LED Grove tersedia sebagai modul dengan beberapa pilihan LED, sehingga Anda dapat memilih warnanya.

#### Tugas - menghubungkan LED

Hubungkan LED.

![Sebuah LED Grove](../../../../../translated_images/id/grove-led.6c853be93f473cf2.webp)

1. Pilih LED favorit Anda, lalu masukkan kakinya ke dalam dua lubang pada modul LED.

    LED adalah dioda pemancar cahaya, dan dioda merupakan perangkat elektronik yang hanya dapat mengalirkan arus ke satu arah. Artinya, LED harus dipasang dengan orientasi yang benar; jika tidak, LED tidak akan berfungsi.

    Salah satu kaki LED adalah pin positif, sedangkan yang lain adalah pin negatif. LED tidak sepenuhnya bulat dan sedikit lebih pipih di salah satu sisinya. Sisi yang sedikit lebih pipih adalah pin negatif. Saat menghubungkan LED ke modul, pastikan pin di sisi yang membulat terhubung ke soket bertanda **+** + di bagian luar modul, dan sisi yang lebih pipih terhubung ke soket yang lebih dekat ke tengah modul.

1. Modul LED memiliki tombol putar untuk mengontrol kecerahan. Untuk memulainya, putar tombol sepenuhnya ke atas dengan memutarnya berlawanan arah jarum jam sejauh mungkin menggunakan obeng Phillips kecil.

1. Masukkan salah satu ujung kabel Grove ke soket pada modul LED. Kabel hanya dapat dimasukkan dengan satu orientasi.

1. Saat Wio Terminal tidak terhubung ke komputer atau sumber daya lain, hubungkan ujung kabel Grove yang lain ke soket Grove sebelah kanan pada Wio Terminal saat Anda melihat layarnya. Soket ini adalah soket yang paling jauh dari tombol daya.

    > 💁 Soket Grove sebelah kanan dapat digunakan dengan sensor dan aktuator analog atau digital. Soket sebelah kiri digunakan untuk I<sup>2</sup>C dan hanya sensor serta aktuator digital. I<sup>2</sup>C akan dibahas dalam pelajaran berikutnya.

![LED Grove terhubung ke soket sebelah kanan](../../../../../translated_images/id/wio-led.265a1897e72d7f21.webp)

## Memprogram lampu malam

Lampu malam kini dapat diprogram menggunakan sensor cahaya bawaan dan LED Grove.

### Tugas - memprogram lampu malam

Program lampu malam.

1. Buka proyek lampu malam di VS Code yang Anda buat pada bagian sebelumnya dari tugas ini

1. Tambahkan baris berikut di bagian bawah `setup` fungsi:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Baris ini mengonfigurasi pin yang digunakan untuk berkomunikasi dengan LED melalui port Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Tambahkan kode berikut tepat sebelum `delay` dalam fungsi loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Kode ini memeriksa nilai `light` . Jika nilainya kurang dari 300, kode ini mengirim nilai `HIGH` ke `D0` pin digital. Nilai `HIGH` ini adalah 1, sehingga LED menyala. Jika tingkat cahaya lebih besar dari atau sama dengan 300, nilai `LOW` 0 dikirim ke pin, sehingga LED mati.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Hubungkan kembali Wio Terminal ke komputer, lalu unggah kode baru seperti yang Anda lakukan sebelumnya.

1. Hubungkan Serial Monitor. Nilai cahaya akan ditampilkan di terminal.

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

1. Tutup dan buka kembali sensor cahaya. Perhatikan bahwa LED akan menyala jika tingkat cahaya 300 atau kurang, dan mati jika tingkat cahaya lebih besar dari 300.

![LED yang terhubung ke WIO menyala dan mati seiring perubahan tingkat cahaya](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Anda dapat menemukan kode ini di folder [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Program lampu malam Anda berhasil dijalankan!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->