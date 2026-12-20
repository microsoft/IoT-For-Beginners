# Membuat lampu malam - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menambahkan LED ke Raspberry Pi dan menggunakannya untuk membuat lampu malam.

## Perangkat keras

Lampu malam kini memerlukan aktuator.

Aktuator tersebut adalah **LED**, sebuah [dioda pemancar cahaya](https://wikipedia.org/wiki/Light-emitting_diode) yang memancarkan cahaya saat arus mengalir melaluinya. Ini adalah aktuator digital yang memiliki 2 keadaan, menyala dan mati. Mengirim nilai 1 akan menyalakan LED, sedangkan 0 akan mematikannya. LED adalah aktuator Grove eksternal dan perlu dihubungkan ke Grove Base hat pada Raspberry Pi.

Logika lampu malam dalam pseudokode adalah:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Menghubungkan LED

LED Grove hadir sebagai modul dengan pilihan LED, sehingga Anda dapat memilih warnanya.

#### Tugas - menghubungkan LED

Hubungkan LED.

![Sebuah LED Grove](../../../../../translated_images/id/grove-led.6c853be93f473cf2.webp)

1. Pilih LED favorit Anda dan masukkan kakinya ke dalam dua lubang pada modul LED.

    LED adalah dioda pemancar cahaya, dan dioda adalah perangkat elektronik yang hanya dapat mengalirkan arus dalam satu arah. Artinya, LED harus dipasang dengan arah yang benar agar dapat berfungsi.

    Salah satu kaki LED adalah pin positif, sedangkan yang lainnya adalah pin negatif. LED tidak sepenuhnya bulat dan sedikit lebih datar di salah satu sisinya. Sisi yang sedikit lebih datar adalah pin negatif. Saat menghubungkan LED ke modul, pastikan pin di sisi yang membulat dihubungkan ke soket bertanda **+** di bagian luar modul, dan sisi yang lebih datar dihubungkan ke soket yang lebih dekat ke bagian tengah modul.

1. Modul LED memiliki tombol putar yang memungkinkan Anda mengontrol kecerahan. Untuk memulai, putar tombol sepenuhnya ke atas dengan memutarnya berlawanan arah jarum jam sejauh mungkin menggunakan obeng plus kecil.

1. Masukkan salah satu ujung kabel Grove ke soket pada modul LED. Kabel hanya dapat dimasukkan dengan satu arah.

1. Saat Raspberry Pi dimatikan, hubungkan ujung kabel Grove yang lain ke soket digital bertanda **D5** pada Grove Base hat yang terpasang pada Pi. Soket ini adalah soket kedua dari kiri, pada deretan soket di sebelah pin GPIO.

![LED Grove yang terhubung ke soket D5](../../../../../translated_images/id/pi-led.97f1d474981dc35d.webp)

## Memprogram lampu malam

Lampu malam kini dapat diprogram menggunakan sensor cahaya Grove dan LED Grove.

### Tugas - memprogram lampu malam

Program lampu malam.

1. Nyalakan Pi dan tunggu hingga proses boot selesai

1. Buka proyek lampu malam di VS Code yang Anda buat pada bagian sebelumnya dari tugas ini, baik yang berjalan langsung di Pi maupun yang terhubung menggunakan ekstensi Remote SSH.

1. Tambahkan kode berikut ke `app.py` file untuk mengimpor pustaka yang diperlukan. Kode ini harus ditambahkan di bagian atas, di bawah baris `import` lainnya.

    ```python
    from grove.grove_led import GroveLed
    ```

    Pernyataan `from grove.grove_led import GroveLed` mengimpor `GroveLed` dari pustaka Python Grove. Pustaka ini berisi kode untuk berinteraksi dengan LED Grove.

1. Tambahkan kode berikut setelah deklarasi `light_sensor` untuk membuat sebuah instance dari kelas yang mengelola LED:

    ```python
    led = GroveLed(5)
    ```

    Baris `led = GroveLed(5)` membuat sebuah instance dari kelas `GroveLed` yang terhubung ke pin **D5** - pin Grove digital tempat LED terhubung.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Tambahkan pemeriksaan di dalam perulangan `while` , dan sebelum `time.sleep` untuk memeriksa tingkat cahaya dan menyalakan atau mematikan LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Kode ini memeriksa nilai `light` . Jika nilainya kurang dari 300, kode ini memanggil metode `on` dari kelas `GroveLed` yang mengirim nilai digital 1 ke LED sehingga menyalakannya. Jika nilai cahaya lebih besar dari atau sama dengan 300, kode ini memanggil metode `off` , yang mengirim nilai digital 0 ke LED sehingga mematikannya.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Dari Terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python3 app.py
    ```

    Nilai cahaya akan ditampilkan di konsol.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Tutup dan buka kembali sensor cahaya. Perhatikan bahwa LED akan menyala jika tingkat cahaya 300 atau kurang, dan mati saat tingkat cahaya lebih dari 300.

    > 💁 Jika LED tidak menyala, pastikan LED dipasang dengan arah yang benar dan tombol putar diatur ke posisi menyala penuh.

![LED yang terhubung ke Pi menyala dan mati saat tingkat cahaya berubah](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Anda dapat menemukan kode ini di folder [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Program lampu malam Anda berhasil dibuat!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->