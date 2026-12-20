# Kelaskan imej - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menghantar imej yang ditangkap oleh kamera kepada perkhidmatan Custom Vision untuk mengelaskannya.

## Hantar imej kepada Custom Vision

Perkhidmatan Custom Vision mempunyai SDK Python yang boleh anda gunakan untuk mengelaskan imej.

### Tugas - hantar imej kepada Custom Vision

1. Buka `fruit-quality-detector` folder dalam VS Code. Jika anda menggunakan peranti IoT maya, pastikan persekitaran maya sedang berjalan dalam terminal.

1. SDK Python untuk menghantar imej kepada Custom Vision tersedia sebagai pakej Pip. Pasangkannya dengan perintah berikut:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Tambahkan pernyataan import berikut di bahagian atas `app.py` fail:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Ini memuatkan beberapa modul daripada pustaka Custom Vision, satu untuk mengesahkan dengan kunci ramalan, dan satu lagi untuk menyediakan kelas klien ramalan yang boleh memanggil Custom Vision.

1. Tambahkan kod berikut pada penghujung fail:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Gantikan `<prediction_url>` dengan URL yang anda salin daripada dialog *URL Ramalan* itu sebelum ini dalam pelajaran ini. Gantikan `<prediction key>` dengan kunci ramalan yang anda salin daripada dialog yang sama.

1. URL ramalan yang diberikan oleh dialog *URL Ramalan* itu direka untuk digunakan apabila memanggil titik akhir REST secara langsung. SDK Python menggunakan bahagian URL di tempat yang berbeza. Tambahkan kod berikut untuk memisahkan URL ini kepada bahagian yang diperlukan:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Ini memisahkan URL dan mengekstrak titik akhir bagi `https://<location>.api.cognitive.microsoft.com`, ID projek dan nama lelaran yang diterbitkan.

1. Cipta objek peramal untuk melakukan ramalan dengan kod berikut:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Kedua-dua objek `prediction_credentials` membungkus kunci ramalan. Objek ini kemudiannya digunakan untuk mencipta objek klien ramalan yang menunjuk ke titik akhir.

1. Hantar imej kepada Custom Vision dengan kod berikut:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Ini mengembalikan imej ke permulaan, kemudian menghantarnya kepada klien ramalan.

1. Akhir sekali, paparkan hasilnya dengan kod berikut:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Kod ini akan menggelung melalui semua ramalan yang telah dikembalikan dan memaparkannya dalam terminal. Kebarangkalian yang dikembalikan ialah nombor titik apung dari 0 hingga 1, dengan 0 bermaksud kebarangkalian 0% untuk sepadan dengan tag tersebut, dan 1 bermaksud kebarangkalian 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Jalankan kod anda dengan kamera menghala ke buah-buahan, set imej yang sesuai atau buah-buahan yang kelihatan pada kamera web anda jika menggunakan perkakasan IoT maya. Anda akan melihat output dalam konsol:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Anda akan dapat melihat imej yang diambil serta nilai-nilai ini dalam tab **Ramalan** dalam Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ms/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Anda boleh menemukan kod ini dalam folder [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) atau [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Program pengelas kualiti buah-buahan anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->