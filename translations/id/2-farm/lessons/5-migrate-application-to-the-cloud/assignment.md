# Tambahkan kontrol relai manual

## Petunjuk

Kode tanpa server dapat dipicu oleh banyak hal, termasuk permintaan HTTP. Anda dapat menggunakan pemicu HTTP untuk menambahkan pengesampingan manual pada kontrol relai, sehingga seseorang dapat menyalakan atau mematikan relai melalui permintaan web.

Untuk tugas ini, Anda perlu menambahkan dua pemicu HTTP ke Functions App Anda untuk menyalakan dan mematikan relai, dengan menggunakan kembali hal-hal yang telah Anda pelajari dalam pelajaran ini untuk mengirim perintah ke perangkat.

Beberapa petunjuk:

* Anda dapat menambahkan pemicu HTTP ke Functions App yang sudah ada dengan perintah berikut:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Ganti `<trigger name>` dengan nama pemicu HTTP Anda. Gunakan nama seperti `relay_on` dan `relay_off`

* Pemicu HTTP dapat memiliki kontrol akses. Secara default, pemicu ini memerlukan kunci API khusus fungsi yang disertakan bersama URL untuk menjalankannya. Untuk tugas ini, Anda dapat menghapus batasan ini agar siapa pun dapat menjalankan fungsi tersebut. Untuk melakukannya, perbarui `authLevel` pengaturan di file `function.json` untuk pemicu HTTP menjadi seperti berikut:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Anda dapat membaca lebih lanjut tentang kontrol akses ini di [dokumentasi kunci akses fungsi](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Secara default, pemicu HTTP mendukung permintaan GET dan POST. Artinya, Anda dapat memanggilnya menggunakan browser web—browser web mengirim permintaan GET.

    Saat menjalankan Functions App secara lokal, Anda akan melihat URL pemicunya:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Tempelkan URL ke browser Anda lalu tekan `return`, atau `Ctrl+click` (`Cmd+click` di macOS) klik tautan di jendela terminal di VS Code untuk membukanya di browser default Anda. Tindakan ini akan menjalankan pemicunya.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Saat Functions App diterapkan, URL pemicu HTTP akan menjadi:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Di sini, `<functions app name>` adalah nama Functions App Anda, dan `<trigger name>` adalah nama pemicu Anda.

## Rubrik penilaian

| Kriteria | Sangat Baik | Memadai | Perlu Perbaikan |
| -------- | --------- | -------- | ----------------- |
| Membuat pemicu HTTP | Membuat 2 pemicu untuk menyalakan dan mematikan relai, dengan nama yang sesuai | Membuat satu pemicu dengan nama yang sesuai | Tidak dapat membuat pemicu apa pun |
| Mengontrol relai dari pemicu HTTP | Berhasil menghubungkan kedua pemicu ke IoT Hub dan mengontrol relai dengan tepat | Berhasil menghubungkan satu pemicu ke IoT Hub dan mengontrol relai dengan tepat | Tidak dapat menghubungkan pemicu ke IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->