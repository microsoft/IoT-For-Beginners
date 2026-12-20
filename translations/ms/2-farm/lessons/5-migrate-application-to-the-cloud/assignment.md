# Tambah kawalan geganti manual

## Arahan

Kod tanpa pelayan boleh dicetuskan oleh pelbagai perkara, termasuk permintaan HTTP. Anda boleh menggunakan pencetus HTTP untuk menambah penggantian manual pada kawalan geganti anda, supaya seseorang boleh menghidupkan atau mematikan geganti melalui permintaan web.

Untuk tugasan ini, anda perlu menambah dua pencetus HTTP pada Functions App anda untuk menghidupkan dan mematikan geganti, dengan menggunakan semula perkara yang telah anda pelajari dalam pelajaran ini untuk menghantar arahan kepada peranti.

Beberapa petunjuk:

* Anda boleh menambah pencetus HTTP pada Functions App sedia ada anda dengan arahan berikut:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Gantikan `<trigger name>` dengan nama untuk pencetus HTTP anda. Gunakan sesuatu seperti `relay_on` dan `relay_off`

* Pencetus HTTP boleh mempunyai kawalan akses. Secara lalai, pencetus ini memerlukan kunci API khusus fungsi dihantar bersama URL untuk menjalankannya. Untuk tugasan ini, anda boleh mengalih keluar sekatan ini supaya sesiapa sahaja boleh menjalankan fungsi tersebut. Untuk berbuat demikian, kemas kini `authLevel` tetapan dalam fail `function.json` untuk pencetus HTTP kepada yang berikut:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Anda boleh membaca lebih lanjut tentang kawalan akses ini dalam [dokumentasi kunci akses Function](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Secara lalai, pencetus HTTP menyokong permintaan GET dan POST. Ini bermakna anda boleh memanggilnya menggunakan pelayar web anda — pelayar web membuat permintaan GET.

    Apabila anda menjalankan Functions App secara setempat, anda akan melihat URL pencetus tersebut:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Tampalkan URL ke dalam pelayar anda dan tekan `return`, atau `Ctrl+click` (`Cmd+click` pada macOS) pautan dalam tetingkap terminal di VS Code untuk membukanya dalam pelayar lalai anda. Ini akan menjalankan pencetus tersebut.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Apabila anda menggunakan Functions App, URL pencetus HTTP ialah:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Di mana `<functions app name>` ialah nama Functions App anda, dan `<trigger name>` ialah nama pencetus anda.

## Rubrik

| Kriteria | Cemerlang | Memadai | Perlu Penambahbaikan |
| -------- | --------- | -------- | ----------------- |
| Cipta pencetus HTTP | Mencipta 2 pencetus dengan nama yang sesuai untuk menghidupkan dan mematikan geganti | Mencipta satu pencetus dengan nama yang sesuai | Tidak dapat mencipta sebarang pencetus |
| Kawal geganti daripada pencetus HTTP | Berjaya menyambungkan kedua-dua pencetus ke IoT Hub dan mengawal geganti dengan sewajarnya | Berjaya menyambungkan satu pencetus ke IoT Hub dan mengawal geganti dengan sewajarnya | Tidak dapat menyambungkan pencetus ke IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->