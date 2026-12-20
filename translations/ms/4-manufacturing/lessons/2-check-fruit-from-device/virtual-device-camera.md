# Ambil imej - Perkakasan IoT Maya

Dalam bahagian pelajaran ini, anda akan menambahkan sensor kamera pada peranti IoT maya anda dan membaca imej daripadanya.

## Perkakasan

Peranti IoT maya akan menggunakan kamera simulasi yang menghantar imej daripada fail atau daripada kamera web anda.

### Tambah kamera ke CounterFit

Untuk menggunakan kamera maya, anda perlu menambahkannya pada aplikasi CounterFit

#### Tugasan - tambah kamera ke CounterFit

Tambah Kamera pada aplikasi CounterFit.

1. Cipta aplikasi Python baharu pada komputer anda dalam folder bernama `fruit-quality-detector` dengan satu fail bernama `app.py` dan persekitaran maya Python, kemudian tambahkan pakej pip CounterFit.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta dan menyediakan projek Python CounterFit dalam pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Pasang pakej Pip tambahan untuk memasang shim CounterFit yang boleh berkomunikasi dengan sensor Kamera dengan mensimulasikan sebahagian daripada [Pakej Pip Picamera](https://pypi.org/project/picamera/). Pastikan anda memasangnya daripada terminal dengan persekitaran maya diaktifkan.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Cipta kamera:

    1. Dalam kotak *Cipta sensor* pada panel *Sensor* lungsur turun kotak *Jenis sensor* dan pilih *Kamera*.

    1. Tetapkan *Nama* kepada `Picamera`

    1. Pilih butang **Tambah** untuk mencipta kamera

    ![Tetapan kamera](../../../../../translated_images/ms/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera akan dicipta dan dipaparkan dalam senarai sensor.

    ![Kamera yang dicipta](../../../../../translated_images/ms/counterfit-camera.001ec52194c8ee5d.webp)

## Programkan kamera

Peranti IoT maya kini boleh diprogramkan untuk menggunakan kamera maya.

### Tugasan - programkan kamera

Programkan peranti.

1. Pastikan aplikasi `fruit-quality-detector` dibuka dalam VS Code

1. Buka fail `app.py` fail

1. Tambahkan kod berikut pada bahagian atas `app.py` untuk menyambungkan aplikasi kepada CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kod berikut pada fail `app.py` fail:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Kod ini mengimport beberapa pustaka yang diperlukan, termasuk kelas `PiCamera` daripada pustaka counterfit_shims_picamera .

1. Tambahkan kod berikut di bawah untuk memulakan kamera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Kod ini mencipta objek PiCamera dan menetapkan resolusi kepada 640x480. Walaupun resolusi yang lebih tinggi disokong, pengelas imej berfungsi dengan imej yang jauh lebih kecil (227x227) jadi anda tidak perlu menangkap dan menghantar imej yang lebih besar.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Tambahkan kod berikut di bawah untuk menangkap imej sebagai data binari:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Kod ini mencipta objek `BytesIO` untuk menyimpan data binari. Imej dibaca daripada kamera sebagai fail JPEG dan disimpan dalam objek ini. Objek ini mempunyai penunjuk kedudukan untuk mengetahui lokasinya dalam data supaya lebih banyak data boleh ditulis pada bahagian akhir jika perlu. Oleh itu, baris `image.seek(0)` mengembalikan kedudukan ini ke permulaan supaya semua data boleh dibaca kemudian.

1. Di bawah ini, tambahkan yang berikut untuk menyimpan imej ke dalam fail:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Kod ini membuka fail bernama `image.jpg` untuk ditulis, kemudian membaca semua data daripada objek `BytesIO` dan menulisnya ke dalam fail.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Konfigurasikan imej yang akan ditangkap oleh kamera dalam CounterFit. Anda boleh menetapkan *Sumber* kepada *Fail*, kemudian memuat naik fail imej, atau menetapkan *Sumber* kepada *Kamera Web*, dan imej akan ditangkap daripada kamera web anda. Pastikan anda memilih butang **Tetapkan** selepas memilih gambar atau kamera web anda.

    ![CounterFit dengan fail ditetapkan sebagai sumber imej, dan kamera web ditetapkan untuk memaparkan seseorang yang memegang pisang dalam pratonton kamera web](../../../../../translated_images/ms/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Imej akan ditangkap dan disimpan sebagai `image.jpg` dalam folder semasa. Anda akan melihat fail ini dalam penjelajah VS Code. Pilih fail itu untuk melihat imej. Jika imej perlu diputar, kemas kini baris `camera.rotation = 0` mengikut keperluan dan ambil gambar sekali lagi.

> 💁 Anda boleh menemui kod ini dalam folder [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Program kamera anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->