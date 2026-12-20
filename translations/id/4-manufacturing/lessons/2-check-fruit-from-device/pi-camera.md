# Ambil gambar - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menambahkan sensor kamera ke Raspberry Pi, lalu membaca gambar darinya.

## Perangkat keras

Raspberry Pi memerlukan kamera.

Kamera yang akan Anda gunakan adalah [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Kamera ini dirancang untuk bekerja dengan Raspberry Pi dan terhubung melalui konektor khusus pada Pi.

> 💁 Kamera ini menggunakan [Camera Serial Interface, sebuah protokol dari Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), yang dikenal sebagai MIPI-CSI. Ini adalah protokol khusus untuk mengirim gambar

## Hubungkan kamera

Kamera dapat dihubungkan ke Raspberry Pi menggunakan kabel pita.

### Tugas - hubungkan kamera

![Kamera Raspberry Pi](../../../../../translated_images/id/pi-camera-module.4278753c31bd6e75.webp)

1. Matikan Pi.

1. Hubungkan kabel pita yang disertakan dengan kamera ke kamera. Untuk melakukannya, tarik perlahan klip plastik hitam pada dudukannya agar sedikit terbuka, lalu masukkan kabel ke soket dengan sisi biru menghadap menjauhi lensa dan strip pin logam menghadap ke lensa. Setelah kabel dimasukkan sepenuhnya, dorong kembali klip plastik hitam ke tempatnya.

    Anda dapat menemukan animasi yang menunjukkan cara membuka klip dan memasukkan kabel di [dokumentasi Memulai dengan Raspberry Pi Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Kabel pita yang dimasukkan ke modul kamera](../../../../../translated_images/id/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Lepaskan Grove Base Hat dari Pi.

1. Lewatkan kabel pita melalui slot kamera pada Grove Base Hat. Pastikan sisi biru kabel menghadap ke port analog berlabel **A0**, **A1** dan seterusnya.

    ![Kabel pita yang dilewatkan melalui Grove Base Hat](../../../../../translated_images/id/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Masukkan kabel pita ke port kamera pada Pi. Sekali lagi, tarik klip plastik hitam ke atas, masukkan kabel, lalu dorong kembali klip tersebut. Sisi biru kabel harus menghadap ke port USB dan Ethernet.

    ![Kabel pita yang terhubung ke soket kamera pada Pi](../../../../../translated_images/id/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Pasang kembali Grove Base Hat

## Memprogram kamera

Raspberry Pi kini dapat diprogram untuk menggunakan kamera dengan [PiCamera](https://pypi.org/project/picamera/) pustaka Python.

### Tugas - aktifkan mode kamera lama

Sayangnya, dengan dirilisnya Raspberry Pi OS Bullseye, perangkat lunak kamera yang disertakan dengan OS berubah, sehingga secara default PiCamera tidak lagi berfungsi. Penggantinya sedang dikembangkan dan disebut PiCamera2, tetapi belum siap digunakan.

Untuk saat ini, Anda dapat mengatur Pi ke mode kamera lama agar PiCamera dapat berfungsi. Soket kamera juga dinonaktifkan secara default, tetapi mengaktifkan perangkat lunak kamera lama akan otomatis mengaktifkan soket tersebut.

1. Nyalakan Pi dan tunggu hingga selesai boot

1. Jalankan VS Code, baik langsung di Pi maupun dengan menghubungkan melalui ekstensi Remote SSH.

1. Jalankan perintah berikut dari terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Ini akan mengubah pengaturan untuk mengaktifkan perangkat lunak kamera lama, lalu memulai ulang Pi agar pengaturan tersebut diterapkan.

1. Tunggu Pi dimulai ulang, lalu jalankan kembali VS Code.

### Tugas - program kamera

Program perangkat.

1. Dari terminal, buat folder baru di `pi` direktori home pengguna bernama `fruit-quality-detector`. Buat file di folder ini bernama `app.py`.

1. Buka folder ini di VS Code

1. Untuk berinteraksi dengan kamera, Anda dapat menggunakan pustaka Python PiCamera. Instal paket Pip untuk pustaka ini dengan perintah berikut:

    ```sh
    pip3 install picamera
    ```

1. Tambahkan kode berikut ke `app.py` file:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Kode ini mengimpor beberapa pustaka yang diperlukan, termasuk `PiCamera` sebagai pustaka.

1. Tambahkan kode berikut di bawah ini untuk menginisialisasi kamera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Kode ini membuat objek PiCamera dan mengatur resolusi ke 640x480. Meskipun resolusi yang lebih tinggi didukung (hingga 3280x2464), pengklasifikasi gambar bekerja dengan gambar yang jauh lebih kecil (227x227) jadi tidak perlu mengambil dan mengirim gambar yang lebih besar.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/id/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kamera memerlukan beberapa detik untuk memulai, sehingga `time.sleep(2)`

1. Tambahkan kode berikut di bawah ini untuk mengambil gambar sebagai data biner:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Kode ini membuat sebuah `BytesIO` objek untuk menyimpan data biner. Gambar dibaca dari kamera sebagai file JPEG dan disimpan dalam objek ini. Objek ini memiliki penunjuk posisi untuk mengetahui letaknya dalam data, sehingga lebih banyak data dapat ditulis di bagian akhir jika diperlukan. Karena itu, baris `image.seek(0)` mengembalikan posisi ini ke awal agar semua data dapat dibaca nanti.

1. Di bawah ini, tambahkan kode berikut untuk menyimpan gambar ke file:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Kode ini membuka file bernama `image.jpg` untuk ditulis, lalu membaca semua data dari objek `BytesIO` dan menuliskannya ke file.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Arahkan kamera ke sesuatu dan jalankan kode ini.

1. Gambar akan diambil dan disimpan sebagai `image.jpg` di folder saat ini. Anda akan melihat file ini di penjelajah VS Code. Pilih file untuk melihat gambar. Jika perlu diputar, perbarui baris `camera.rotation = 0` sesuai kebutuhan dan ambil gambar lagi.

> 💁 Anda dapat menemukan kode ini di folder [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Program kamera Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->