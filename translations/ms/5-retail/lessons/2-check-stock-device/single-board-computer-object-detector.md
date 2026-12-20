# Panggil pengesan objek anda daripada peranti IoT anda - Perkakasan IoT Maya dan Raspberry Pi

Setelah pengesan objek anda diterbitkan, ia boleh digunakan daripada peranti IoT anda.

## Salin projek pengelas imej

Kebanyakan pengesan stok anda sama seperti pengelas imej yang anda cipta dalam pelajaran terdahulu.

### Tugas - salin projek pengelas imej

1. Cipta folder bernama `stock-counter` sama ada pada komputer anda jika anda menggunakan peranti IoT maya, atau pada Raspberry Pi anda. Jika anda menggunakan peranti IoT maya, pastikan anda menyediakan persekitaran maya.

1. Sediakan perkakasan kamera.

    * Jika anda menggunakan Raspberry Pi, anda perlu memasang PiCamera. Anda juga mungkin mahu memasang kamera pada satu kedudukan tetap, contohnya dengan menggantung kabel pada kotak atau tin, atau melekatkan kamera pada kotak menggunakan pita bermuka dua.
    * Jika anda menggunakan peranti IoT maya, anda perlu memasang CounterFit dan shim CounterFit PyCamera. Jika anda akan menggunakan imej pegun, ambil beberapa imej yang belum pernah dilihat oleh pengesan objek anda. Jika anda akan menggunakan kamera web, pastikan kedudukannya membolehkan stok yang dikesan dilihat.

1. Ulangi langkah-langkah daripada [pelajaran 2 projek pembuatan](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) untuk mengambil imej daripada kamera.

1. Ulangi langkah-langkah daripada [pelajaran 2 projek pembuatan](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) untuk memanggil pengelas imej. Kebanyakan kod ini akan digunakan semula untuk mengesan objek.

## Tukar kod daripada pengelas kepada pengesan imej

Kod yang anda gunakan untuk mengelaskan imej sangat serupa dengan kod untuk mengesan objek. Perbezaan utamanya ialah kaedah yang dipanggil pada SDK Custom Vision dan hasil panggilan tersebut.

### Tugas - tukar kod daripada pengelas kepada pengesan imej

1. Padam tiga baris kod yang mengelaskan imej dan memproses ramalan:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Alih keluar tiga baris ini.

1. Tambahkan kod berikut untuk mengesan objek dalam imej:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Kod ini memanggil `detect_image` kaedah pada peramal untuk menjalankan pengesan objek. Kemudian, kod ini mengumpulkan semua ramalan yang kebarangkaliannya melebihi ambang, lalu mencetaknya pada konsol.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Jalankan kod ini untuk mengambil imej, menghantarnya kepada pengesan objek dan mencetak objek yang dikesan. Jika anda menggunakan peranti IoT maya, pastikan imej yang sesuai ditetapkan dalam CounterFit, atau kamera web kami dipilih. Jika anda menggunakan Raspberry Pi, pastikan kamera anda menghala ke objek pada rak.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Anda mungkin perlu melaraskan `threshold` kepada nilai yang sesuai untuk imej anda.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ms/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Anda boleh menemukan kod ini dalam folder [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) atau [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Program pengira stok anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->