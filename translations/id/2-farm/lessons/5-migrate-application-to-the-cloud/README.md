# Migrasikan logika aplikasi Anda ke cloud

![Gambaran umum pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.


Pelajaran ini diajarkan sebagai bagian dari [seri IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Kendalikan perangkat IoT Anda dengan kode tanpa server](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Kuis prapelajaran

[Kuis prapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Pendahuluan

Pada pelajaran sebelumnya, Anda telah mempelajari cara menghubungkan pemantauan kelembapan tanah tanaman dan kendali relay ke layanan IoT berbasis cloud. Langkah berikutnya adalah memindahkan kode server yang mengendalikan pengaturan waktu relay ke cloud. Dalam pelajaran ini, Anda akan mempelajari cara melakukannya menggunakan fungsi tanpa server.

Dalam pelajaran ini, kita akan membahas:

* [Apa itu tanpa server?](#what-is-serverless)
* [Membuat aplikasi tanpa server](#create-a-serverless-application)
* [Membuat pemicu peristiwa IoT Hub](#create-an-iot-hub-event-trigger)
* [Mengirim permintaan metode langsung dari kode tanpa server](#send-direct-method-requests-from-serverless-code)
* [Menerapkan kode tanpa server ke cloud](#deploy-your-serverless-code-to-the-cloud)

## Apa itu tanpa server?

Komputasi tanpa server melibatkan pembuatan blok-blok kode kecil yang dijalankan di cloud sebagai respons terhadap berbagai jenis peristiwa. Saat peristiwa terjadi, kode Anda dijalankan dan diberi data tentang peristiwa tersebut. Peristiwa ini dapat berasal dari banyak hal, termasuk permintaan web, pesan yang dimasukkan ke antrean, perubahan data dalam basis data, atau pesan yang dikirim ke layanan IoT oleh perangkat IoT.

![Peristiwa yang dikirim dari layanan IoT ke layanan tanpa server, semuanya diproses secara bersamaan oleh beberapa fungsi yang berjalan](../../../../../translated_images/id/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Jika Anda pernah menggunakan pemicu basis data, Anda dapat menganggap ini sebagai hal yang sama: kode dipicu oleh suatu peristiwa, seperti penyisipan baris.

![Saat banyak peristiwa dikirim secara bersamaan, layanan tanpa server meningkatkan kapasitasnya untuk menjalankan semuanya pada saat yang sama](../../../../../translated_images/id/serverless-scaling.f8c769adf0413fd1.webp)

Kode Anda hanya dijalankan saat peristiwa terjadi; di waktu lainnya tidak ada yang membuat kode Anda tetap aktif. Peristiwa terjadi, lalu kode Anda dimuat dan dijalankan. Hal ini membuat komputasi tanpa server sangat mudah diskalakan: jika banyak peristiwa terjadi secara bersamaan, penyedia cloud dapat menjalankan fungsi Anda sebanyak yang diperlukan pada saat yang sama di server mana pun yang tersedia. Kekurangannya, jika Anda perlu berbagi informasi antarperistiwa, Anda harus menyimpannya di suatu tempat seperti basis data, bukan menyimpannya di memori.

Kode Anda ditulis sebagai fungsi yang menerima detail tentang peristiwa sebagai parameter. Anda dapat menggunakan berbagai bahasa pemrograman untuk menulis fungsi tanpa server ini.

> 🎓 Komputasi tanpa server juga disebut Functions as a Service (FaaS) karena setiap pemicu peristiwa diterapkan sebagai fungsi dalam kode.

Terlepas dari namanya, komputasi tanpa server sebenarnya menggunakan server. Penamaan ini digunakan karena sebagai pengembang, Anda tidak perlu memikirkan server yang diperlukan untuk menjalankan kode; yang penting bagi Anda hanyalah kode dijalankan sebagai respons terhadap suatu peristiwa. Penyedia cloud memiliki *runtime* tanpa server yang mengelola penyediaan server, jaringan, penyimpanan, CPU, memori, dan segala hal lain yang diperlukan untuk menjalankan kode Anda. Dengan model ini, Anda tidak membayar layanan per server karena tidak ada server khusus. Sebagai gantinya, Anda membayar berdasarkan lama kode berjalan dan jumlah memori yang digunakan.

> 💰 Komputasi tanpa server adalah salah satu cara termurah untuk menjalankan kode di cloud. Misalnya, saat tulisan ini dibuat, salah satu penyedia cloud mengizinkan semua fungsi tanpa server Anda dijalankan dengan total gabungan 1.000.000 kali per bulan sebelum mulai mengenakan biaya. Setelah itu, biayanya adalah US$0.20 untuk setiap 1.000.000 eksekusi. Saat kode Anda tidak berjalan, Anda tidak perlu membayar.

Sebagai pengembang IoT, model tanpa server sangat ideal. Anda dapat menulis fungsi yang dipanggil sebagai respons terhadap pesan yang dikirim dari perangkat IoT mana pun yang terhubung ke layanan IoT yang dihosting di cloud. Kode Anda akan menangani semua pesan yang dikirim, tetapi hanya berjalan saat diperlukan.

✅ Tinjau kembali kode yang Anda tulis sebagai kode server untuk mendengarkan pesan melalui MQTT. Bagaimana kode ini dapat berjalan di cloud dengan model tanpa server? Menurut Anda, bagaimana kode tersebut perlu diubah agar mendukung komputasi tanpa server?

> 💁 Model tanpa server mulai diterapkan pada layanan cloud lainnya selain untuk menjalankan kode. Misalnya, basis data tanpa server tersedia di cloud dengan model harga tanpa server, yaitu Anda membayar setiap permintaan yang dilakukan ke basis data, seperti kueri atau penyisipan. Biasanya, harga ditentukan berdasarkan jumlah pekerjaan untuk memenuhi permintaan tersebut. Contohnya, satu perintah select untuk satu baris menggunakan kunci utama akan lebih murah daripada operasi rumit yang menggabungkan banyak tabel dan mengembalikan ribuan baris.

## Membuat aplikasi tanpa server

Layanan komputasi tanpa server dari Microsoft disebut Azure Functions.

![Logo Azure Functions](../../../../../translated_images/id/azure-functions-logo.1cfc8e3204c9c44a.webp)

Video singkat di bawah ini memberikan gambaran umum tentang Azure Functions

[![Video gambaran umum Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Klik gambar di atas untuk menonton video

✅ Luangkan waktu untuk mencari informasi dan membaca gambaran umum Azure Functions di [dokumentasi Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Untuk menulis Azure Functions, Anda memulai dengan aplikasi Azure Functions dalam bahasa pilihan Anda. Secara bawaan, Azure Functions mendukung Python, JavaScript, TypeScript, C#, F#, Java, dan Powershell. Dalam pelajaran ini, Anda akan mempelajari cara menulis aplikasi Azure Functions dengan Python.

> 💁 Azure Functions juga mendukung handler kustom, sehingga Anda dapat menulis fungsi dalam bahasa apa pun yang mendukung permintaan HTTP, termasuk bahasa lama seperti COBOL.

Aplikasi Functions terdiri atas satu atau beberapa *pemicu* —fungsi yang merespons peristiwa. Anda dapat memiliki beberapa pemicu dalam satu aplikasi Functions, dan semuanya menggunakan konfigurasi bersama. Misalnya, dalam file konfigurasi aplikasi Functions, Anda dapat menyimpan detail koneksi IoT Hub, lalu semua fungsi di dalam aplikasi dapat menggunakannya untuk terhubung dan mendengarkan peristiwa.

### Tugas - memasang alat Azure Functions

> Saat tulisan ini dibuat, alat kode Azure Functions belum berfungsi sepenuhnya pada Apple Silicon untuk proyek Python. Anda perlu menggunakan Mac berbasis Intel, PC Windows, atau PC Linux.

Salah satu keunggulan Azure Functions adalah Anda dapat menjalankannya secara lokal. Runtime yang sama dengan yang digunakan di cloud dapat dijalankan di komputer Anda. Dengan demikian, Anda dapat menulis kode yang merespons pesan IoT dan menjalankannya secara lokal. Anda bahkan dapat men-debug kode saat peristiwa ditangani. Setelah puas dengan kode Anda, kode tersebut dapat diterapkan ke cloud.

Alat Azure Functions tersedia sebagai CLI yang dikenal sebagai Azure Functions Core Tools.

1. Pasang Azure Functions Core Tools dengan mengikuti petunjuk di [dokumentasi Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Pasang ekstensi Azure Functions untuk VS Code. Ekstensi ini menyediakan dukungan untuk membuat, men-debug, dan menerapkan Azure Functions. Lihat [dokumentasi ekstensi Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) untuk petunjuk memasang ekstensi ini di VS Code.

Saat menerapkan aplikasi Azure Functions ke cloud, aplikasi tersebut memerlukan sedikit penyimpanan cloud untuk menyimpan hal-hal seperti file aplikasi dan file log. Saat menjalankan aplikasi Functions secara lokal, Anda tetap perlu terhubung ke penyimpanan cloud. Namun, alih-alih menggunakan penyimpanan cloud sungguhan, Anda dapat menggunakan emulator penyimpanan bernama [Azurite](https://github.com/Azure/Azurite). Emulator ini berjalan secara lokal, tetapi berfungsi seperti penyimpanan cloud.

> 🎓 Di Azure, penyimpanan yang digunakan Azure Functions adalah Azure Storage Account. Akun ini dapat menyimpan file, blob, data dalam tabel, atau data dalam antrean. Anda dapat berbagi satu akun penyimpanan di antara banyak aplikasi, seperti aplikasi Functions dan aplikasi web.

1. Azurite adalah aplikasi Node.js, jadi Anda perlu memasang Node.js. Petunjuk untuk mengunduh dan memasangnya tersedia di [situs web Node.js](https://nodejs.org/). Jika Anda menggunakan Mac, Anda juga dapat memasangnya dari [Homebrew](https://formulae.brew.sh/formula/node).

1. Pasang Azurite menggunakan perintah berikut (`npm` adalah alat yang dipasang saat Anda memasang Node.js):

    ```sh
    npm install -g azurite
    ```

1. Buat folder bernama `azurite` untuk digunakan Azurite menyimpan data:

    ```sh
    mkdir azurite
    ```

1. Jalankan Azurite dengan meneruskan folder baru ini:

    ```sh
    azurite --location azurite
    ```

    Emulator penyimpanan Azurite akan dimulai dan siap dihubungkan ke runtime Functions lokal.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Tugas - membuat proyek Azure Functions

CLI Azure Functions dapat digunakan untuk membuat aplikasi Functions baru.

1. Buat folder untuk aplikasi Functions Anda, lalu buka folder tersebut. Beri nama `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Buat lingkungan virtual Python di dalam folder ini:

    ```sh
    python3 -m venv .venv
    ```

1. Aktifkan lingkungan virtual:

    * Di Windows:
        * Jika menggunakan Command Prompt, atau Command Prompt melalui Windows Terminal, jalankan:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jika menggunakan PowerShell, jalankan:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Di macOS atau Linux, jalankan:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Perintah-perintah ini harus dijalankan dari lokasi yang sama dengan lokasi Anda menjalankan perintah untuk membuat lingkungan virtual. Anda tidak perlu masuk ke folder `.venv` ; Anda harus selalu menjalankan perintah aktivasi, serta perintah untuk memasang paket atau menjalankan kode, dari folder tempat Anda membuat lingkungan virtual.

1. Jalankan perintah berikut untuk membuat aplikasi Functions di folder ini:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Perintah ini akan membuat tiga file di dalam folder saat ini:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. File `local.settings.json` berisi pengaturan akun penyimpanan yang akan digunakan aplikasi Functions. Nilai bawaannya adalah kosong, jadi perlu diatur. Untuk terhubung ke emulator penyimpanan lokal Azurite, atur nilainya seperti berikut:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Pasang paket Pip yang diperlukan menggunakan file requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Paket Pip yang diperlukan harus tercantum dalam file ini agar saat aplikasi Functions diterapkan ke cloud, runtime dapat memastikan paket yang benar dipasang.

1. Untuk menguji apakah semuanya berfungsi dengan benar, Anda dapat memulai runtime Functions. Jalankan perintah berikut:

    ```sh
    func start
    ```

    Anda akan melihat runtime dimulai dan melaporkan bahwa runtime tidak menemukan fungsi pekerjaan apa pun (pemicu).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Jika muncul pemberitahuan firewall, izinkan akses karena aplikasi `func` harus dapat membaca dan menulis ke jaringan Anda.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Anda dapat mengabaikan peringatan ini selama aplikasi Functions dimulai dengan benar dan menampilkan daftar fungsi yang berjalan. Seperti yang disebutkan dalam [pertanyaan ini di Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) peringatan tersebut dapat diabaikan.

1. Hentikan aplikasi Functions dengan menekan `ctrl+c`.

1. Buka folder saat ini di VS Code, baik dengan membuka VS Code lalu membuka folder ini, maupun dengan menjalankan perintah berikut:

    ```sh
    code .
    ```

    VS Code akan mendeteksi proyek Functions Anda dan menampilkan notifikasi yang berbunyi:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Notifikasi](../../../../../translated_images/id/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Pastikan lingkungan virtual Python sedang berjalan di terminal VS Code. Hentikan lalu mulai ulang jika perlu.

## Buat pemicu peristiwa IoT Hub

Aplikasi Functions adalah kerangka untuk kode serverless Anda. Untuk merespons peristiwa IoT Hub, Anda dapat menambahkan pemicu IoT Hub ke aplikasi ini. Pemicu ini perlu terhubung ke aliran pesan yang dikirim ke IoT Hub dan merespons pesan tersebut. Untuk mendapatkan aliran pesan ini, pemicu Anda perlu terhubung ke *endpoint yang kompatibel dengan event hub*.

IoT Hub didasarkan pada layanan Azure lain yang disebut Azure Event Hubs. Event Hubs adalah layanan yang memungkinkan Anda mengirim dan menerima pesan. IoT Hub memperluas layanan ini dengan menambahkan fitur untuk perangkat IoT. Cara Anda terhubung untuk membaca pesan dari IoT Hub sama dengan cara yang digunakan jika Anda memakai Event Hubs.

✅ Lakukan riset: Baca ringkasan Event Hubs di [dokumentasi Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Bagaimana perbandingan fitur dasarnya dengan IoT Hub?

Agar perangkat IoT dapat terhubung ke IoT Hub, perangkat tersebut harus menggunakan kunci rahasia yang memastikan hanya perangkat yang diizinkan yang dapat terhubung. Hal yang sama berlaku saat menghubungkan untuk membaca pesan. Kode Anda akan memerlukan string koneksi yang berisi kunci rahasia beserta detail IoT Hub.

> 💁 String koneksi default yang Anda dapatkan memiliki izin **iothubowner** , yang memberikan izin penuh pada IoT Hub kepada kode apa pun yang menggunakannya. Sebaiknya Anda terhubung dengan tingkat izin serendah mungkin yang diperlukan. Hal ini akan dibahas pada pelajaran berikutnya.

Setelah pemicu Anda terhubung, kode di dalam fungsi akan dipanggil untuk setiap pesan yang dikirim ke IoT Hub, terlepas dari perangkat yang mengirimkannya. Pesan akan diteruskan ke pemicu sebagai parameter.

### Tugas - dapatkan string koneksi endpoint yang kompatibel dengan Event Hub

1. Jalankan perintah berikut dari terminal VS Code untuk mendapatkan string koneksi endpoint IoT Hub yang kompatibel dengan Event Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

1. Di VS Code, buka file `local.settings.json` . Tambahkan nilai berikut di dalam bagian `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Ganti `<connection string>` dengan nilai dari langkah sebelumnya. Anda perlu menambahkan koma setelah baris di atas agar JSON ini valid.

### Tugas - buat pemicu peristiwa

Sekarang Anda siap membuat pemicu peristiwa.

1. Jalankan perintah berikut dari terminal VS Code di dalam folder `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Perintah ini membuat Function baru bernama `iot-hub-trigger`. Pemicu akan terhubung ke endpoint IoT Hub yang kompatibel dengan Event Hub, sehingga Anda dapat menggunakan pemicu event hub. Tidak ada pemicu khusus untuk IoT Hub.

Perintah ini akan membuat folder di dalam folder `soil-moisture-trigger` bernama `iot-hub-trigger` yang berisi fungsi ini. Folder ini akan berisi file-file berikut:

* `__init__.py` - ini adalah file kode Python yang berisi pemicu, menggunakan konvensi penamaan file Python standar untuk mengubah folder ini menjadi modul Python.

    File ini akan berisi kode berikut:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Inti pemicunya adalah fungsi `main` . Fungsi inilah yang dipanggil dengan peristiwa dari IoT Hub. Fungsi ini memiliki parameter bernama `event` yang berisi sebuah `EventHubEvent`. Setiap kali pesan dikirim ke IoT Hub, fungsi ini dipanggil dengan pesan tersebut sebagai `event`, beserta properti yang sama dengan anotasi yang Anda lihat pada pelajaran sebelumnya.

    The core of this function logs the event.

* `function.json` - ini berisi konfigurasi untuk pemicu. Konfigurasi utamanya berada di bagian bernama `bindings`. Binding adalah istilah untuk koneksi antara Azure Functions dan layanan Azure lainnya. Fungsi ini memiliki binding input ke event hub - fungsi ini terhubung ke event hub dan menerima data.

    > 💁 Anda juga dapat memiliki binding output agar output suatu fungsi dikirim ke layanan lain. Misalnya, Anda dapat menambahkan binding output ke database dan mengembalikan peristiwa IoT Hub dari fungsi tersebut; peristiwa itu akan otomatis dimasukkan ke database.

    ✅ Lakukan riset: Pelajari binding di [dokumentasi konsep pemicu dan binding Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Bagian `bindings` mencakup konfigurasi binding. Nilai yang perlu diperhatikan adalah:

  * `"type": "eventHubTrigger"` - ini memberi tahu fungsi bahwa fungsi perlu mendengarkan peristiwa dari Event Hub
  * `"name": "events"` - ini adalah nama parameter yang digunakan untuk peristiwa Event Hub. Nama ini sama dengan nama parameter pada `main` fungsi di kode Python.
  * `"direction": "in"` - ini adalah binding input; data dari event hub masuk ke dalam fungsi
  * `"connection": ""` - ini menentukan nama pengaturan tempat string koneksi dibaca. Saat dijalankan secara lokal, pengaturan ini akan dibaca dari file `local.settings.json` .

    > 💁 String koneksi tidak dapat disimpan di file `function.json` , melainkan harus dibaca dari pengaturan. Tujuannya agar string koneksi Anda tidak terekspos secara tidak sengaja.

1. Karena [ada bug pada templat Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), nilai pada `function.json` untuk bidang `cardinality` tidak benar. Ubah bidang ini dari `many` menjadi `one`:

    ```json
    "cardinality": "one",
    ```

1. Ubah nilai `"connection"` di file `function.json` agar mengarah ke nilai baru yang Anda tambahkan ke file `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Ingat - ini harus mengarah ke pengaturan, bukan berisi string koneksi yang sebenarnya.

1. String koneksi berisi nilai `eventHubName` , jadi nilai untuk ini di file `function.json` harus dikosongkan. Ubah nilai ini menjadi string kosong:

    ```json
    "eventHubName": "",
    ```

### Tugas - jalankan pemicu peristiwa

1. Pastikan Anda tidak sedang menjalankan pemantau peristiwa IoT Hub. Jika pemantau ini berjalan bersamaan dengan aplikasi Functions, aplikasi Functions tidak akan dapat terhubung dan menggunakan peristiwa.

    > 💁 Beberapa aplikasi dapat terhubung ke endpoint IoT Hub menggunakan *grup konsumen*. Hal ini akan dibahas pada pelajaran berikutnya.

1. Untuk menjalankan aplikasi Functions, jalankan perintah berikut dari terminal VS Code

    ```sh
    func start
    ```

    Aplikasi Functions akan dimulai dan menemukan fungsi `iot-hub-trigger` . Aplikasi kemudian akan memproses peristiwa apa pun yang telah dikirim ke IoT Hub dalam satu hari terakhir.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Setiap pemanggilan fungsi akan diapit oleh blok `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` pada output, sehingga Anda dapat melihat jumlah pesan yang diproses dalam setiap pemanggilan fungsi.

1. Pastikan perangkat IoT Anda berjalan. Anda akan melihat pesan kelembapan tanah baru muncul di aplikasi Functions.

1. Hentikan lalu mulai ulang aplikasi Functions. Anda akan melihat bahwa aplikasi tidak akan memproses ulang pesan sebelumnya, tetapi hanya memproses pesan baru.

> 💁 VS Code juga mendukung proses debug Functions. Anda dapat menetapkan titik henti dengan mengeklik tepi di samping awal setiap baris kode, atau menempatkan kursor pada baris kode lalu memilih *Jalankan -> Alihkan titik henti*, atau menekan `F9`. Anda dapat meluncurkan debugger dengan memilih *Jalankan -> Mulai proses debug*, menekan `F5`, atau memilih panel *Jalankan dan debug* lalu memilih tombol **Mulai proses debug** . Dengan demikian, Anda dapat melihat detail peristiwa yang sedang diproses.

#### Pemecahan masalah

* Jika Anda mendapatkan kesalahan berikut:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Pastikan Azurite berjalan dan Anda telah menetapkan `AzureWebJobsStorage` di file `local.settings.json` ke `UseDevelopmentStorage=true`.

* Jika Anda mendapatkan kesalahan berikut:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Pastikan Anda telah menetapkan `cardinality` di file `function.json` ke `one`.

* Jika Anda mendapatkan kesalahan berikut:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Pastikan Anda telah menetapkan `eventHubName` di file `function.json` ke string kosong.

## Kirim permintaan metode langsung dari kode serverless

Sejauh ini, aplikasi Functions Anda mendengarkan pesan dari IoT Hub menggunakan endpoint yang kompatibel dengan Event Hub. Sekarang Anda perlu mengirim perintah ke perangkat IoT. Caranya adalah dengan menggunakan koneksi berbeda ke IoT Hub melalui *Registry Manager*. Registry Manager adalah alat yang memungkinkan Anda melihat perangkat yang terdaftar di IoT Hub dan berkomunikasi dengan perangkat tersebut dengan mengirim pesan dari cloud ke perangkat, permintaan metode langsung, atau memperbarui perangkat twin. Anda juga dapat menggunakannya untuk mendaftarkan, memperbarui, atau menghapus perangkat IoT dari IoT Hub.

Untuk terhubung ke Registry Manager, Anda memerlukan string koneksi.

### Tugas - dapatkan string koneksi Registry Manager

1. Untuk mendapatkan string koneksi, jalankan perintah berikut:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Di VS Code, buka file `local.settings.json` . Tambahkan nilai berikut di dalam bagian `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Ganti `<connection string>` dengan nilai dari langkah sebelumnya. Anda perlu menambahkan koma setelah baris di atas agar JSON ini valid.

### Tugas - kirim permintaan metode langsung ke perangkat

1. SDK untuk Registry Manager tersedia melalui paket Pip. Tambahkan baris berikut ke file `requirements.txt` untuk menambahkan dependensi pada paket ini:

    ```sh
    azure-iot-hub
    ```

1. Pastikan terminal VS Code telah mengaktifkan lingkungan virtual, lalu jalankan perintah berikut untuk memasang paket Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Tambahkan impor berikut ke file `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Ini mengimpor beberapa pustaka sistem, serta pustaka untuk berinteraksi dengan Registry Manager dan mengirim permintaan metode langsung.

1. Hapus kode dari dalam metode `main` , tetapi biarkan metodenya tetap ada.

1. Di dalam metode `main` , tambahkan kode berikut:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Kode ini mengekstrak isi peristiwa yang berisi pesan JSON yang dikirim oleh perangkat IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Di bawah bagian ini, tambahkan kode berikut:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Kode ini mengambil kelembapan tanah dari pesan. Kode tersebut kemudian memeriksa kelembapan tanah dan, bergantung pada nilainya, membuat kelas pembantu untuk permintaan metode langsung untuk `relay_on` atau `relay_off` metode langsung. Permintaan metode tersebut tidak memerlukan payload, jadi dokumen JSON kosong akan dikirim.

1. Di bawah bagian ini, tambahkan kode berikut:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Kode ini memuat `REGISTRY_MANAGER_CONNECTION_STRING` dari file `local.settings.json` . Nilai dalam file ini tersedia sebagai variabel lingkungan, dan dapat dibaca menggunakan fungsi `os.environ` , yaitu fungsi yang mengembalikan kamus berisi semua variabel lingkungan.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Tambahkan kode berikut di bawah ini:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Kode ini memberi tahu pengelola registri untuk mengirim permintaan metode langsung ke perangkat yang mengirim telemetri.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Jalankan aplikasi Functions, dan pastikan perangkat IoT Anda mengirim data. Anda akan melihat pesan diproses dan permintaan metode langsung dikirim. Gerakkan sensor kelembapan tanah keluar masuk tanah untuk melihat nilainya berubah dan relai menyala serta mati

> 💁 Anda dapat menemukan kode ini di folder [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Terapkan kode tanpa server Anda ke cloud

Kode Anda kini berfungsi secara lokal, jadi langkah berikutnya adalah menerapkan Functions App ke cloud.

### Tugas - membuat sumber daya cloud

Aplikasi Functions Anda perlu diterapkan ke sumber daya Functions App di Azure, yang berada di dalam Resource Group yang Anda buat untuk IoT Hub. Anda juga perlu membuat Storage Account di Azure untuk menggantikan akun yang diemulasikan dan berjalan secara lokal.

1. Jalankan perintah berikut untuk membuat storage account:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Ganti `<storage_name>` dengan nama untuk storage account Anda. Nama ini harus unik secara global karena menjadi bagian dari URL yang digunakan untuk mengakses storage account. Nama ini hanya boleh menggunakan huruf kecil dan angka, tanpa karakter lain, dan panjangnya dibatasi hingga 24 karakter. Gunakan nama seperti `sms` lalu tambahkan pengenal unik di bagian akhir, seperti beberapa kata acak atau nama Anda.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Jalankan perintah berikut untuk membuat Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat Resource Group pada pelajaran sebelumnya.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Tugas - mengunggah pengaturan aplikasi

Saat mengembangkan Functions App, Anda menyimpan beberapa pengaturan di file `local.settings.json` untuk string koneksi IoT Hub Anda. Pengaturan ini perlu ditulis ke Application Settings di Functions App Anda di Azure agar dapat digunakan oleh kode Anda.

> 🎓 File `local.settings.json` hanya digunakan untuk pengaturan pengembangan lokal, dan file ini tidak boleh dimasukkan ke kontrol kode sumber seperti GitHub. Saat diterapkan ke cloud, Application Settings digunakan. Application Settings adalah pasangan kunci/nilai yang dihosting di cloud dan dibaca dari variabel lingkungan, baik dalam kode Anda maupun oleh runtime saat menghubungkan kode Anda ke IoT Hub.

1. Jalankan perintah berikut untuk menetapkan pengaturan `IOT_HUB_CONNECTION_STRING` di Application Settings Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Ganti `<functions_app_name>` dengan nama yang Anda gunakan untuk Functions App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Ulangi langkah di atas, tetapi tetapkan nilai `REGISTRY_MANAGER_CONNECTION_STRING` ke nilai yang sesuai dari file `local.settings.json` Anda.

Saat menjalankan perintah ini, daftar semua Application Settings untuk function app juga akan ditampilkan. Anda dapat menggunakannya untuk memeriksa apakah nilai-nilai Anda telah ditetapkan dengan benar.

> 💁 Anda akan melihat bahwa nilai untuk `AzureWebJobsStorage`sudah ditetapkan. Di file `local.settings.json` Anda, nilai ini ditetapkan untuk menggunakan emulator penyimpanan lokal. Saat membuat Functions App, Anda meneruskan storage account sebagai parameter, dan nilai ini otomatis ditetapkan di pengaturan tersebut.

### Tugas - menerapkan Functions App ke cloud

Kini Functions App siap, kode Anda dapat diterapkan.

1. Jalankan perintah berikut dari terminal VS Code untuk menerbitkan Functions App Anda:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Ganti `<functions_app_name>` dengan nama yang Anda gunakan untuk Functions App.

Kode akan dikemas dan dikirim ke Functions App, tempat kode tersebut akan diterapkan dan dijalankan. Akan ada banyak keluaran konsol, yang diakhiri dengan konfirmasi penerapan dan daftar fungsi yang diterapkan. Dalam kasus ini, daftar tersebut hanya akan berisi pemicu.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Pastikan perangkat IoT Anda berjalan. Ubah tingkat kelembapan dengan menyesuaikan kelembapan tanah, atau menggerakkan sensor keluar masuk tanah. Anda akan melihat relai menyala dan mati saat kelembapan tanah berubah.

---

## 🚀 Tantangan

Pada pelajaran sebelumnya, Anda mengatur waktu kerja relai dengan berhenti berlangganan pesan MQTT saat relai menyala dan untuk beberapa saat setelah relai dimatikan. Anda tidak dapat menggunakan metode ini di sini - Anda tidak dapat berhenti berlangganan pemicu IoT Hub.

Pikirkan berbagai cara untuk menangani hal ini di Functions App Anda.

## Kuis pascapelajaran

[Kuis pascapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Tinjauan & Belajar Mandiri

* Pelajari komputasi tanpa server di [halaman Komputasi Tanpa Server di Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Baca tentang penggunaan komputasi tanpa server di Azure, termasuk beberapa contoh lainnya, di [artikel blog Go serverless for your IoT needs Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Pelajari lebih lanjut tentang Azure Functions di [kanal YouTube Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Tugas

[Tambahkan kontrol relai manual](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->