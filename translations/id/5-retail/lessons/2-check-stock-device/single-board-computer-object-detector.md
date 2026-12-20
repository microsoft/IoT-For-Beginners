# Panggil detektor objek dari perangkat IoT Anda - Perangkat Keras IoT Virtual dan Raspberry Pi

Setelah detektor objek dipublikasikan, detektor tersebut dapat digunakan dari perangkat IoT Anda.

## Salin proyek pengklasifikasi gambar

Sebagian besar detektor stok barang Anda sama dengan pengklasifikasi gambar yang dibuat pada pelajaran sebelumnya.

### Tugas - salin proyek pengklasifikasi gambar

1. Buat folder bernama `stock-counter` baik di komputer Anda jika menggunakan perangkat IoT virtual, maupun di Raspberry Pi Anda. Jika menggunakan perangkat IoT virtual, pastikan Anda menyiapkan lingkungan virtual.

1. Siapkan perangkat keras kamera.

    * Jika menggunakan Raspberry Pi, Anda perlu memasang PiCamera. Anda mungkin juga ingin memasang kamera di satu posisi tetap, misalnya dengan menggantung kabelnya di atas kotak atau kaleng, atau merekatkan kamera ke kotak menggunakan selotip dua sisi.
    * Jika menggunakan perangkat IoT virtual, Anda perlu memasang CounterFit dan shim CounterFit PyCamera. Jika akan menggunakan gambar diam, ambil beberapa gambar yang belum pernah dilihat oleh detektor objek Anda. Jika akan menggunakan kamera web, pastikan posisinya dapat menangkap stok barang yang ingin Anda deteksi.

1. Ikuti kembali langkah-langkah dari [pelajaran 2 proyek manufaktur](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) untuk mengambil gambar dari kamera.

1. Ikuti kembali langkah-langkah dari [pelajaran 2 proyek manufaktur](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) untuk memanggil pengklasifikasi gambar. Sebagian besar kode ini akan digunakan kembali untuk mendeteksi objek.

## Ubah kode dari pengklasifikasi menjadi detektor gambar

Kode yang digunakan untuk mengklasifikasikan gambar sangat mirip dengan kode untuk mendeteksi objek. Perbedaan utamanya adalah metode yang dipanggil pada SDK Custom Vision dan hasil dari pemanggilan tersebut.

### Tugas - ubah kode dari pengklasifikasi menjadi detektor gambar

1. Hapus tiga baris kode yang mengklasifikasikan gambar dan memproses prediksi:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Hapus tiga baris ini.

1. Tambahkan kode berikut untuk mendeteksi objek dalam gambar:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Kode ini memanggil `detect_image` metode pada predictor untuk menjalankan detektor objek. Kode ini kemudian mengumpulkan semua prediksi dengan probabilitas di atas ambang batas, lalu mencetaknya ke konsol.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Jalankan kode ini. Kode akan mengambil gambar, mengirimkannya ke detektor objek, lalu mencetak objek yang terdeteksi. Jika menggunakan perangkat IoT virtual, pastikan Anda telah menetapkan gambar yang sesuai di CounterFit atau memilih kamera web Anda. Jika menggunakan Raspberry Pi, pastikan kamera mengarah ke objek-objek di rak.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Anda mungkin perlu menyesuaikan `threshold` ke nilai yang sesuai untuk gambar Anda.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/id/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Anda dapat menemukan kode ini di folder [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) atau [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Program penghitung stok barang Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->