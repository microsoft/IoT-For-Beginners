# Menangkap imej - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan sensor kamera pada Raspberry Pi anda dan membaca imej daripadanya.

## Perkakasan

Raspberry Pi memerlukan kamera.

Kamera yang akan anda gunakan ialah [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Kamera ini direka untuk berfungsi dengan Raspberry Pi dan disambungkan melalui penyambung khusus pada Pi.

> 💁 Kamera ini menggunakan [Camera Serial Interface, protokol daripada Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), yang dikenali sebagai MIPI-CSI. Ini ialah protokol khusus untuk menghantar imej

## Sambungkan kamera

Kamera boleh disambungkan kepada Raspberry Pi menggunakan kabel reben.

### Tugas - sambungkan kamera

![Kamera Raspberry Pi](../../../../../translated_images/ms/pi-camera-module.4278753c31bd6e75.webp)

1. Matikan Pi.

1. Sambungkan kabel reben yang disertakan dengan kamera kepada kamera. Untuk berbuat demikian, tarik klip plastik hitam pada pemegang dengan perlahan supaya ia terkeluar sedikit, kemudian luncurkan kabel ke dalam soket dengan bahagian biru menghadap menjauhi kanta dan jalur pin logam menghadap ke arah kanta. Setelah kabel dimasukkan sepenuhnya, tolak klip plastik hitam kembali ke tempatnya.

    Anda boleh melihat animasi yang menunjukkan cara membuka klip dan memasukkan kabel dalam [dokumentasi Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Kabel reben dimasukkan ke dalam modul kamera](../../../../../translated_images/ms/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Tanggalkan Grove Base Hat daripada Pi.

1. Masukkan kabel reben melalui slot kamera pada Grove Base Hat. Pastikan bahagian biru kabel menghadap ke arah port analog berlabel **A0**, **A1** dan seterusnya.

    ![Kabel reben melalui Grove Base Hat](../../../../../translated_images/ms/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Masukkan kabel reben ke dalam port kamera pada Pi. Sekali lagi, tarik klip plastik hitam ke atas, masukkan kabel, kemudian tolak klip kembali ke tempatnya. Bahagian biru kabel hendaklah menghadap port USB dan Ethernet.

    ![Kabel reben disambungkan kepada soket kamera pada Pi](../../../../../translated_images/ms/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Pasang semula Grove Base Hat

## Programkan kamera

Raspberry Pi kini boleh diprogramkan untuk menggunakan kamera dengan menggunakan pustaka Python [PiCamera](https://pypi.org/project/picamera/) .

### Tugas - dayakan mod kamera legasi

Malangnya, dengan keluaran Raspberry Pi OS Bullseye, perisian kamera yang disertakan dengan OS telah berubah, yang bermakna PiCamera tidak lagi berfungsi secara lalai. Penggantinya, yang dipanggil PiCamera2, sedang dibangunkan tetapi belum sedia untuk digunakan.

Buat masa ini, anda boleh menetapkan Pi anda kepada mod kamera legasi supaya PiCamera dapat berfungsi. Soket kamera juga dilumpuhkan secara lalai, tetapi menghidupkan perisian kamera legasi akan mendayakan soket itu secara automatik.

1. Hidupkan Pi dan tunggu sehingga ia dimulakan

1. Lancarkan VS Code sama ada terus pada Pi atau dengan menyambung melalui sambungan Remote SSH.

1. Jalankan perintah berikut daripada terminal anda:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Ini akan menogol tetapan untuk mendayakan perisian kamera legasi, kemudian but semula Pi supaya tetapan itu berkuat kuasa.

1. Tunggu Pi dimulakan semula, kemudian lancarkan semula VS Code.

### Tugas - programkan kamera

Programkan peranti.

1. Daripada terminal, cipta folder baharu dalam `pi` direktori utama pengguna yang bernama `fruit-quality-detector`. Cipta fail dalam folder ini yang bernama `app.py`.

1. Buka folder ini dalam VS Code

1. Untuk berinteraksi dengan kamera, anda boleh menggunakan pustaka Python PiCamera. Pasang pakej Pip untuknya dengan perintah berikut:

    ```sh
    pip3 install picamera
    ```

1. Tambahkan kod berikut pada fail `app.py` anda:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Kod ini mengimport beberapa pustaka yang diperlukan, termasuk pustaka `PiCamera` .

1. Tambahkan kod berikut di bawah kod ini untuk memulakan kamera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Kod ini mencipta objek PiCamera dan menetapkan resolusi kepada 640x480. Walaupun resolusi yang lebih tinggi disokong (sehingga 3280x2464), pengelas imej berfungsi dengan imej yang jauh lebih kecil (227x227) jadi imej yang lebih besar tidak perlu ditangkap dan dihantar.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/ms/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kamera mengambil masa beberapa saat untuk dimulakan, oleh itu `time.sleep(2)`

1. Tambahkan kod berikut di bawah kod ini untuk menangkap imej sebagai data binari:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Kod ini mencipta objek `BytesIO` untuk menyimpan data binari. Imej dibaca daripada kamera sebagai fail JPEG dan disimpan dalam objek ini. Objek ini mempunyai penunjuk kedudukan untuk mengetahui lokasinya dalam data supaya lebih banyak data boleh ditulis pada penghujungnya jika perlu. Oleh itu, baris `image.seek(0)` mengalihkan kedudukan ini kembali ke permulaan supaya semua data boleh dibaca kemudian.

1. Di bawah kod ini, tambahkan yang berikut untuk menyimpan imej ke dalam fail:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Kod ini membuka fail bernama `image.jpg` untuk ditulis, kemudian membaca semua data daripada objek `BytesIO` dan menulisnya ke dalam fail.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Halakan kamera ke arah sesuatu dan jalankan kod ini.

1. Satu imej akan ditangkap dan disimpan sebagai `image.jpg` dalam folder semasa. Anda akan melihat fail ini dalam penjelajah VS Code. Pilih fail tersebut untuk melihat imej. Jika imej perlu diputar, kemas kini baris `camera.rotation = 0` mengikut keperluan dan ambil gambar sekali lagi.

> 💁 Anda boleh menemukan kod ini dalam folder [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Program kamera anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->