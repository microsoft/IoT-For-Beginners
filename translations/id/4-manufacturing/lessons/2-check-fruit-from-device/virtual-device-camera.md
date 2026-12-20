# Mengambil gambar - Perangkat Keras IoT Virtual

Di bagian pelajaran ini, Anda akan menambahkan sensor kamera ke perangkat IoT virtual dan membaca gambar darinya.

## Perangkat keras

Perangkat IoT virtual akan menggunakan kamera simulasi yang mengirimkan gambar dari file atau dari webcam Anda.

### Menambahkan kamera ke CounterFit

Untuk menggunakan kamera virtual, Anda perlu menambahkannya ke aplikasi CounterFit

#### Tugas - menambahkan kamera ke CounterFit

Tambahkan Camera ke aplikasi CounterFit.

1. Buat aplikasi Python baru di komputer Anda dalam folder bernama `fruit-quality-detector` dengan satu file bernama `app.py` serta lingkungan virtual Python, lalu tambahkan paket pip CounterFit.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat dan menyiapkan proyek Python CounterFit di pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instal paket Pip tambahan untuk memasang shim CounterFit yang dapat berkomunikasi dengan sensor Camera dengan menyimulasikan sebagian dari [paket Pip Picamera](https://pypi.org/project/picamera/). Pastikan Anda menginstalnya dari terminal dengan lingkungan virtual yang diaktifkan.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Buat kamera:

    1. Di kotak *Create sensor* pada panel *Sensors* , buka menu tarik-turun kotak *Sensor type* dan pilih *Camera*.

    1. Atur *Name* menjadi `Picamera`

    1. Pilih tombol **Add** untuk membuat kamera

    ![Pengaturan kamera](../../../../../translated_images/id/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera akan dibuat dan muncul dalam daftar sensor.

    ![Kamera yang dibuat](../../../../../translated_images/id/counterfit-camera.001ec52194c8ee5d.webp)

## Memprogram kamera

Perangkat IoT virtual kini dapat diprogram untuk menggunakan kamera virtual.

### Tugas - memprogram kamera

Program perangkat.

1. Pastikan `fruit-quality-detector` terbuka di VS Code

1. Buka file `app.py` file

1. Tambahkan kode berikut di bagian atas `app.py` untuk menghubungkan aplikasi ke CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kode berikut ke file `app.py` file:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Kode ini mengimpor beberapa pustaka yang diperlukan, termasuk kelas `PiCamera` dari pustaka counterfit_shims_picamera .

1. Tambahkan kode berikut di bawah ini untuk menginisialisasi kamera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Kode ini membuat objek PiCamera dan mengatur resolusi ke 640x480. Meskipun resolusi yang lebih tinggi didukung, pengklasifikasi gambar bekerja dengan gambar yang jauh lebih kecil (227x227) jadi Anda tidak perlu mengambil dan mengirim gambar yang lebih besar.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Tambahkan kode berikut di bawah ini untuk mengambil gambar sebagai data biner:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Kode ini membuat objek `BytesIO` untuk menyimpan data biner. Gambar dibaca dari kamera sebagai file JPEG dan disimpan di objek ini. Objek ini memiliki indikator posisi untuk mengetahui letaknya di dalam data, sehingga lebih banyak data dapat ditulis di bagian akhir jika diperlukan. Oleh karena itu, baris `image.seek(0)` mengembalikan posisi ini ke awal agar semua data dapat dibaca nanti.

1. Di bawah ini, tambahkan kode berikut untuk menyimpan gambar ke file:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Kode ini membuka file bernama `image.jpg` untuk ditulis, lalu membaca semua data dari objek `BytesIO` dan menuliskannya ke file.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Konfigurasikan gambar yang akan diambil oleh kamera di CounterFit. Anda dapat mengatur *Source* menjadi *File*, lalu mengunggah file gambar, atau mengatur *Source* menjadi *WebCam*, dan gambar akan diambil dari webcam Anda. Pastikan Anda memilih tombol **Set** setelah memilih gambar atau webcam Anda.

    ![CounterFit dengan file yang ditetapkan sebagai sumber gambar, dan webcam yang menampilkan seseorang memegang pisang di pratinjau webcam](../../../../../translated_images/id/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Gambar akan diambil dan disimpan sebagai `image.jpg` di folder saat ini. Anda akan melihat file ini di penjelajah VS Code. Pilih file tersebut untuk melihat gambarnya. Jika perlu diputar, perbarui baris `camera.rotation = 0` sesuai kebutuhan dan ambil gambar lagi.

> 💁 Anda dapat menemukan kode ini di folder [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Program kamera Anda berhasil!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->