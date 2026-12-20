# Klasifikasikan gambar menggunakan pengklasifikasi gambar berbasis IoT Edge - Perangkat Keras IoT Virtual dan Raspberry Pi

Di bagian pelajaran ini, Anda akan menggunakan Pengklasifikasi Gambar yang berjalan di perangkat IoT Edge.

## Gunakan pengklasifikasi IoT Edge

Perangkat IoT dapat diarahkan ulang untuk menggunakan pengklasifikasi gambar IoT Edge. URL untuk Pengklasifikasi Gambar adalah `http://<IP address or name>/image`, ganti `<IP address or name>` dengan alamat IP atau nama host komputer yang menjalankan IoT Edge.

Pustaka Python untuk Custom Vision hanya berfungsi dengan model yang dihosting di cloud, bukan model yang dihosting di IoT Edge. Artinya, Anda perlu menggunakan REST API untuk memanggil pengklasifikasi.

### Tugas - gunakan pengklasifikasi IoT Edge

1. Buka `fruit-quality-detector` proyek di VS Code jika belum terbuka. Jika Anda menggunakan perangkat IoT virtual, pastikan lingkungan virtual telah diaktifkan.

1. Buka `app.py` file, lalu hapus pernyataan impor dari `azure.cognitiveservices.vision.customvision.prediction` dan `msrest.authentication`.

1. Tambahkan impor berikut di bagian atas file:

    ```python
    import requests
    ```

1. Hapus semua kode setelah gambar disimpan ke file, mulai dari `image_file.write(image.read())` hingga akhir file.

1. Tambahkan kode berikut di akhir file:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Ganti `<URL>` dengan URL pengklasifikasi Anda.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Jalankan kode Anda dengan kamera diarahkan ke beberapa buah, kumpulan gambar yang sesuai, atau buah yang terlihat di webcam jika menggunakan perangkat keras IoT virtual. Anda akan melihat keluaran di konsol:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) atau [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Program pengklasifikasi kualitas buah Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->