# Klasifikasikan imej menggunakan pengelas imej berasaskan IoT Edge - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menggunakan Pengelas Imej yang berjalan pada peranti IoT Edge.

## Gunakan pengelas IoT Edge

Peranti IoT boleh dikonfigurasikan semula untuk menggunakan pengelas imej IoT Edge. URL untuk Pengelas Imej ialah `http://<IP address or name>/image`, dengan menggantikan `<IP address or name>` dengan alamat IP atau nama hos komputer yang menjalankan IoT Edge.

Pustaka Python untuk Custom Vision hanya berfungsi dengan model yang dihoskan di awan, bukan model yang dihoskan pada IoT Edge. Ini bermakna anda perlu menggunakan REST API untuk memanggil pengelas.

### Tugas - gunakan pengelas IoT Edge

1. Buka `fruit-quality-detector` projek dalam VS Code jika belum dibuka. Jika anda menggunakan peranti IoT maya, pastikan persekitaran maya diaktifkan.

1. Buka `app.py` fail itu, kemudian alih keluar pernyataan import daripada `azure.cognitiveservices.vision.customvision.prediction` dan `msrest.authentication`.

1. Tambahkan import berikut di bahagian atas fail:

    ```python
    import requests
    ```

1. Padamkan semua kod selepas imej disimpan ke fail, bermula dari `image_file.write(image.read())` hingga akhir fail.

1. Tambahkan kod berikut di hujung fail:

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

    Gantikan `<URL>` dengan URL untuk pengelas anda.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Jalankan kod anda dengan kamera dihalakan pada buah-buahan, set imej yang sesuai atau buah-buahan yang kelihatan pada kamera web anda jika menggunakan perkakasan IoT maya. Anda akan melihat output dalam konsol:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) atau [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Program pengelas kualiti buah-buahan anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->