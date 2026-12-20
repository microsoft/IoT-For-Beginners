# Klasifikasikan gambar - Perangkat Keras IoT Virtual dan Raspberry Pi

Di bagian pelajaran ini, Anda akan mengirim gambar yang diambil kamera ke layanan Custom Vision untuk diklasifikasikan.

## Kirim gambar ke Custom Vision

Layanan Custom Vision memiliki SDK Python yang dapat Anda gunakan untuk mengklasifikasikan gambar.

### Tugas - kirim gambar ke Custom Vision

1. Buka `fruit-quality-detector` folder di VS Code. Jika Anda menggunakan perangkat IoT virtual, pastikan lingkungan virtual berjalan di terminal.

1. SDK Python untuk mengirim gambar ke Custom Vision tersedia sebagai paket Pip. Instal dengan perintah berikut:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Tambahkan pernyataan impor berikut di bagian atas file `app.py` :

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Ini mengimpor beberapa modul dari pustaka Custom Vision, satu modul untuk melakukan autentikasi dengan kunci prediksi, dan satu modul untuk menyediakan kelas klien prediksi yang dapat memanggil Custom Vision.

1. Tambahkan kode berikut di akhir file:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Ganti `<prediction_url>` dengan URL yang Anda salin dari *Prediction URL* di bagian pelajaran ini sebelumnya. Ganti `<prediction key>` dengan kunci prediksi yang Anda salin dari dialog yang sama.

1. URL prediksi yang disediakan oleh dialog *Prediction URL* dirancang untuk digunakan saat memanggil endpoint REST secara langsung. SDK Python menggunakan bagian-bagian URL di tempat yang berbeda. Tambahkan kode berikut untuk memisahkan URL ini menjadi bagian-bagian yang diperlukan:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Ini memisahkan URL, mengekstrak endpoint dari `https://<location>.api.cognitive.microsoft.com`, ID proyek, dan nama iterasi yang dipublikasikan.

1. Buat objek predictor untuk melakukan prediksi dengan kode berikut:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Objek `prediction_credentials` membungkus kunci prediksi. Selanjutnya, objek-objek ini digunakan untuk membuat objek klien prediksi yang mengarah ke endpoint tersebut.

1. Kirim gambar ke Custom Vision dengan kode berikut:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Kode ini mengembalikan gambar ke awal, lalu mengirimkannya ke klien prediksi.

1. Terakhir, tampilkan hasilnya dengan kode berikut:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Kode ini akan mengulangi semua prediksi yang dikembalikan dan menampilkannya di terminal. Probabilitas yang dikembalikan berupa angka floating-point dari 0 hingga 1, dengan 0 berarti kemungkinan 0% bahwa gambar cocok dengan tag tersebut, dan 1 berarti kemungkinan 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Jalankan kode Anda dengan kamera diarahkan ke buah, kumpulan gambar yang sesuai, atau buah yang terlihat di webcam jika menggunakan perangkat keras IoT virtual. Anda akan melihat output di konsol:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Anda dapat melihat gambar yang diambil dan nilai-nilai ini di tab **Predictions** di Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/id/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Anda dapat menemukan kode ini di folder [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) atau [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Program pengklasifikasi kualitas buah Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->