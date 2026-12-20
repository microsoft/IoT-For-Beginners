# Pindahkan logik aplikasi anda ke awan

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.


Pelajaran ini disampaikan sebagai sebahagian daripada [Siri Projek 2 - Pertanian Digital IoT untuk Pemula](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Kawal peranti IoT anda dengan kod tanpa pelayan](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Pengenalan

Dalam pelajaran lepas, anda telah mempelajari cara menyambungkan pemantauan kelembapan tanah tanaman dan kawalan geganti anda kepada perkhidmatan IoT berasaskan awan. Langkah seterusnya ialah memindahkan kod pelayan yang mengawal pemasaan geganti ke awan. Dalam pelajaran ini, anda akan mempelajari cara melakukannya menggunakan fungsi tanpa pelayan.

Dalam pelajaran ini kita akan membincangkan:

* [Apakah itu tanpa pelayan?](#what-is-serverless)
* [Cipta aplikasi tanpa pelayan](#create-a-serverless-application)
* [Cipta pencetus peristiwa IoT Hub](#create-an-iot-hub-event-trigger)
* [Hantar permintaan kaedah langsung daripada kod tanpa pelayan](#send-direct-method-requests-from-serverless-code)
* [Sebarkan kod tanpa pelayan anda ke awan](#deploy-your-serverless-code-to-the-cloud)

## Apakah itu tanpa pelayan?

Pengkomputeran tanpa pelayan melibatkan penciptaan blok kod kecil yang dijalankan di awan sebagai tindak balas kepada pelbagai jenis peristiwa. Apabila peristiwa berlaku, kod anda dijalankan dan data tentang peristiwa itu dihantar kepadanya. Peristiwa ini boleh datang daripada pelbagai perkara, termasuk permintaan web, mesej yang dimasukkan ke dalam baris gilir, perubahan pada data dalam pangkalan data atau mesej yang dihantar oleh peranti IoT kepada perkhidmatan IoT.

![Peristiwa dihantar daripada perkhidmatan IoT kepada perkhidmatan tanpa pelayan, dan semuanya diproses pada masa yang sama oleh berbilang fungsi yang dijalankan](../../../../../translated_images/ms/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Jika anda pernah menggunakan pencetus pangkalan data, anda boleh menganggap ini sebagai perkara yang sama: kod dicetuskan oleh peristiwa seperti memasukkan satu baris.

![Apabila banyak peristiwa dihantar pada masa yang sama, perkhidmatan tanpa pelayan meningkatkan kapasiti untuk menjalankan semuanya serentak](../../../../../translated_images/ms/serverless-scaling.f8c769adf0413fd1.webp)

Kod anda hanya dijalankan apabila peristiwa berlaku; tiada apa-apa yang memastikan kod anda sentiasa aktif pada masa lain. Peristiwa berlaku, kod anda dimuatkan dan dijalankan. Hal ini menjadikan pengkomputeran tanpa pelayan sangat mudah diskalakan — jika banyak peristiwa berlaku serentak, penyedia awan boleh menjalankan fungsi anda seberapa banyak kali yang diperlukan pada masa yang sama merentas mana-mana pelayan yang tersedia. Kekurangannya ialah jika anda perlu berkongsi maklumat antara peristiwa, anda perlu menyimpannya di suatu tempat seperti pangkalan data dan bukannya menyimpannya dalam memori.

Kod anda ditulis sebagai fungsi yang menerima butiran tentang peristiwa sebagai parameter. Anda boleh menggunakan pelbagai bahasa pengaturcaraan untuk menulis fungsi tanpa pelayan ini.

> 🎓 Tanpa pelayan juga dirujuk sebagai Functions as a service (FaaS) kerana setiap pencetus peristiwa dilaksanakan sebagai fungsi dalam kod.

Walaupun namanya begitu, pengkomputeran tanpa pelayan sebenarnya menggunakan pelayan. Nama ini digunakan kerana sebagai pembangun, anda tidak perlu mengambil berat tentang pelayan yang diperlukan untuk menjalankan kod anda; yang penting bagi anda hanyalah kod anda dijalankan sebagai tindak balas kepada peristiwa. Penyedia awan mempunyai *runtime* tanpa pelayan yang mengurus peruntukan pelayan, rangkaian, storan, CPU, memori dan segala-galanya yang diperlukan untuk menjalankan kod anda. Model ini bermaksud anda tidak boleh membayar per pelayan untuk perkhidmatan tersebut kerana tiada pelayan khusus. Sebaliknya, anda membayar berdasarkan tempoh kod anda berjalan dan jumlah memori yang digunakan.

> 💰 Pengkomputeran tanpa pelayan ialah salah satu cara paling murah untuk menjalankan kod di awan. Contohnya, pada masa penulisan ini, seorang penyedia awan membenarkan semua fungsi tanpa pelayan anda dilaksanakan sebanyak 1,000,000 kali sebulan secara keseluruhan sebelum mengenakan caj, dan selepas itu mereka mengenakan caj sebanyak US$0.20 bagi setiap 1,000,000 pelaksanaan. Apabila kod anda tidak berjalan, anda tidak perlu membayar.

Sebagai pembangun IoT, model tanpa pelayan sangat sesuai. Anda boleh menulis fungsi yang dipanggil sebagai tindak balas kepada mesej yang dihantar daripada mana-mana peranti IoT yang disambungkan kepada perkhidmatan IoT yang dihoskan di awan. Kod anda akan mengendalikan semua mesej yang dihantar, tetapi hanya berjalan apabila diperlukan.

✅ Lihat semula kod yang anda tulis sebagai kod pelayan untuk mendengar mesej melalui MQTT. Bagaimanakah kod ini boleh dijalankan di awan menggunakan pengkomputeran tanpa pelayan? Pada pendapat anda, bagaimanakah kod itu boleh diubah suai untuk menyokong pengkomputeran tanpa pelayan?

> 💁 Model tanpa pelayan kini turut digunakan dalam perkhidmatan awan lain selain untuk menjalankan kod. Contohnya, pangkalan data tanpa pelayan tersedia di awan dengan model harga tanpa pelayan, iaitu anda membayar bagi setiap permintaan yang dibuat terhadap pangkalan data, seperti pertanyaan atau sisipan. Harga biasanya berdasarkan jumlah kerja yang dilakukan untuk memenuhi permintaan tersebut. Contohnya, satu pilihan baris menggunakan kunci utama akan berharga lebih rendah daripada operasi rumit yang menggabungkan banyak jadual dan memulangkan beribu-ribu baris.

## Cipta aplikasi tanpa pelayan

Perkhidmatan pengkomputeran tanpa pelayan daripada Microsoft dipanggil Azure Functions.

![Logo Azure Functions](../../../../../translated_images/ms/azure-functions-logo.1cfc8e3204c9c44a.webp)

Video ringkas di bawah memberikan gambaran keseluruhan Azure Functions

[![Video gambaran keseluruhan Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Klik imej di atas untuk menonton video

✅ Luangkan sedikit masa untuk membuat kajian dan membaca gambaran keseluruhan Azure Functions dalam [dokumentasi Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Untuk menulis Azure Functions, anda bermula dengan aplikasi Azure Functions dalam bahasa pilihan anda. Secara lalai, Azure Functions menyokong Python, JavaScript, TypeScript, C#, F#, Java dan Powershell. Dalam pelajaran ini, anda akan mempelajari cara menulis aplikasi Azure Functions dalam Python.

> 💁 Azure Functions juga menyokong pengendali tersuai supaya anda boleh menulis fungsi dalam mana-mana bahasa yang menyokong permintaan HTTP, termasuk bahasa lama seperti COBOL.

Aplikasi Functions terdiri daripada satu atau lebih *pencetus* — fungsi yang bertindak balas terhadap peristiwa. Anda boleh mempunyai berbilang pencetus dalam satu aplikasi Functions, dan semuanya berkongsi konfigurasi yang sama. Contohnya, dalam fail konfigurasi aplikasi Functions, anda boleh menyimpan butiran sambungan IoT Hub anda, dan semua fungsi dalam aplikasi itu boleh menggunakannya untuk menyambung dan mendengar peristiwa.

### Tugasan - pasang peralatan Azure Functions

> Pada masa penulisan ini, alat kod Azure Functions belum berfungsi sepenuhnya pada Apple Silicon dengan projek Python. Sebaliknya, anda perlu menggunakan Mac berasaskan Intel, PC Windows atau PC Linux.

Satu ciri hebat Azure Functions ialah anda boleh menjalankannya secara setempat. Runtime yang sama seperti yang digunakan di awan boleh dijalankan pada komputer anda, membolehkan anda menulis kod yang bertindak balas terhadap mesej IoT dan menjalankannya secara setempat. Anda juga boleh menyahpepijat kod semasa peristiwa dikendalikan. Setelah berpuas hati dengan kod anda, anda boleh menyebarkannya ke awan.

Peralatan Azure Functions tersedia sebagai CLI, yang dikenali sebagai Azure Functions Core Tools.

1. Pasang alat teras Azure Functions dengan mengikuti arahan dalam [dokumentasi Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Pasang sambungan Azure Functions untuk VS Code. Sambungan ini menyediakan sokongan untuk mencipta, menyahpepijat dan menyebarkan Azure Functions. Rujuk [dokumentasi sambungan Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) untuk mendapatkan arahan pemasangan sambungan ini dalam VS Code.

Apabila anda menyebarkan aplikasi Azure Functions ke awan, aplikasi itu perlu menggunakan sedikit storan awan untuk menyimpan perkara seperti fail aplikasi dan fail log. Apabila menjalankan aplikasi Functions secara setempat, anda masih perlu menyambung ke storan awan, tetapi anda boleh menggunakan emulator storan yang dipanggil [Azurite](https://github.com/Azure/Azurite)dan bukannya storan awan sebenar. Emulator ini berjalan secara setempat tetapi bertindak seperti storan awan.

> 🎓 Dalam Azure, storan yang digunakan oleh Azure Functions ialah Azure Storage Account. Akaun ini boleh menyimpan fail, blob, data dalam jadual atau data dalam baris gilir. Anda boleh berkongsi satu akaun storan antara banyak aplikasi, seperti aplikasi Functions dan aplikasi web.

1. Azurite ialah aplikasi Node.js, jadi anda perlu memasang Node.js. Anda boleh mendapatkan arahan muat turun dan pemasangan di [laman web Node.js](https://nodejs.org/). Jika anda menggunakan Mac, anda juga boleh memasangnya melalui [Homebrew](https://formulae.brew.sh/formula/node).

1. Pasang Azurite menggunakan arahan berikut (`npm` ialah alat yang dipasang apabila anda memasang Node.js):

    ```sh
    npm install -g azurite
    ```

1. Cipta folder bernama `azurite` untuk digunakan oleh Azurite bagi menyimpan data:

    ```sh
    mkdir azurite
    ```

1. Jalankan Azurite dan berikan folder baharu ini kepadanya:

    ```sh
    azurite --location azurite
    ```

    Emulator storan Azurite akan dimulakan dan sedia untuk disambungkan kepada runtime Functions setempat.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Tugasan - cipta projek Azure Functions

CLI Azure Functions boleh digunakan untuk mencipta aplikasi Functions baharu.

1. Cipta folder untuk aplikasi Functions anda dan pergi ke folder itu. Namakannya `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Cipta persekitaran maya Python di dalam folder ini:

    ```sh
    python3 -m venv .venv
    ```

1. Aktifkan persekitaran maya:

    * Pada Windows:
        * Jika anda menggunakan Command Prompt, atau Command Prompt melalui Windows Terminal, jalankan:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jika anda menggunakan PowerShell, jalankan:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Pada macOS atau Linux, jalankan:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Arahan ini perlu dijalankan dari lokasi yang sama tempat anda menjalankan arahan untuk mencipta persekitaran maya. Anda tidak perlu pergi ke dalam folder `.venv` ; anda hendaklah sentiasa menjalankan arahan pengaktifan dan sebarang arahan untuk memasang pakej atau menjalankan kod dari folder tempat anda mencipta persekitaran maya.

1. Jalankan arahan berikut untuk mencipta aplikasi Functions dalam folder ini:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Arahan ini akan mencipta tiga fail di dalam folder semasa:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Fail `local.settings.json` mempunyai tetapan untuk akaun storan yang akan digunakan oleh aplikasi Functions. Tetapan ini secara lalai kosong, jadi nilainya perlu ditetapkan. Untuk menyambung kepada emulator storan setempat Azurite, tetapkan nilai ini seperti berikut:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Pasang pakej Pip yang diperlukan menggunakan fail requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Pakej Pip yang diperlukan perlu disenaraikan dalam fail ini supaya apabila aplikasi Functions disebarkan ke awan, runtime dapat memastikan pakej yang betul dipasang.

1. Untuk menguji sama ada semuanya berfungsi dengan betul, anda boleh memulakan runtime Functions. Jalankan arahan berikut:

    ```sh
    func start
    ```

    Anda akan melihat runtime bermula dan melaporkan bahawa ia tidak menemui sebarang fungsi kerja (pencetus).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Jika anda menerima pemberitahuan tembok api, berikan akses kerana `func` aplikasi perlu dapat membaca dan menulis pada rangkaian anda.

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
    > Anda boleh mengabaikan amaran ini selagi aplikasi Functions bermula dengan betul dan menyenaraikan fungsi yang sedang berjalan. Seperti yang dinyatakan dalam [soalan ini dalam Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) amaran itu boleh diabaikan.

1. Hentikan aplikasi Functions dengan menekan `ctrl+c`.

1. Buka folder semasa dalam VS Code, sama ada dengan membuka VS Code dan kemudian membuka folder ini, atau dengan menjalankan arahan berikut:

    ```sh
    code .
    ```

    VS Code akan mengesan projek Functions anda dan memaparkan pemberitahuan yang menyatakan:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Pemberitahuan](../../../../../translated_images/ms/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Pastikan persekitaran maya Python sedang berjalan dalam terminal VS Code. Hentikan dan mulakannya semula jika perlu.

## Cipta pencetus peristiwa IoT Hub

Aplikasi Functions ialah rangka kod tanpa pelayan anda. Untuk bertindak balas terhadap peristiwa IoT Hub, anda boleh menambahkan pencetus IoT Hub pada aplikasi ini. Pencetus ini perlu bersambung kepada strim mesej yang dihantar ke IoT Hub dan bertindak balas terhadapnya. Untuk mendapatkan strim mesej ini, pencetus anda perlu bersambung kepada *titik akhir yang serasi dengan hab peristiwa*.

IoT Hub berasaskan perkhidmatan Azure lain yang dipanggil Azure Event Hubs. Event Hubs ialah perkhidmatan yang membolehkan anda menghantar dan menerima mesej. IoT Hub memperluas perkhidmatan ini dengan menambahkan ciri untuk peranti IoT. Cara anda bersambung untuk membaca mesej daripada IoT Hub adalah sama seperti cara anda menggunakan Event Hubs.

✅ Buat kajian: Baca gambaran keseluruhan Event Hubs dalam [dokumentasi Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Bagaimanakah ciri asasnya berbanding dengan IoT Hub?

Untuk bersambung ke IoT Hub, peranti IoT perlu menggunakan kunci rahsia yang memastikan hanya peranti yang dibenarkan boleh bersambung. Perkara yang sama terpakai apabila bersambung untuk membaca mesej; kod anda memerlukan rentetan sambungan yang mengandungi kunci rahsia serta butiran IoT Hub.

> 💁 Rentetan sambungan lalai yang anda dapat mempunyai kebenaran **iothubowner** , yang memberikan kod yang menggunakannya kebenaran penuh pada IoT Hub. Sebaik-baiknya, anda patut bersambung dengan tahap kebenaran paling rendah yang diperlukan. Perkara ini akan dibincangkan dalam pelajaran seterusnya.

Setelah pencetus anda bersambung, kod di dalam fungsi akan dipanggil untuk setiap mesej yang dihantar ke IoT Hub, tanpa mengira peranti yang menghantarnya. Mesej akan dihantar kepada pencetus sebagai parameter.

### Tugas - dapatkan rentetan sambungan titik akhir yang serasi dengan Event Hub

1. Jalankan perintah berikut daripada terminal VS Code untuk mendapatkan rentetan sambungan bagi titik akhir IoT Hub yang serasi dengan Event Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

1. Dalam VS Code, buka fail `local.settings.json` . Tambahkan nilai berikut di dalam bahagian `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Gantikan `<connection string>` dengan nilai daripada langkah sebelumnya. Anda perlu menambahkan koma selepas baris di atas supaya JSON ini sah.

### Tugas - cipta pencetus peristiwa

Kini anda bersedia untuk mencipta pencetus peristiwa.

1. Jalankan perintah berikut daripada terminal VS Code, dari dalam folder `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Ini mencipta Function baharu yang dipanggil `iot-hub-trigger`. Pencetus akan bersambung ke titik akhir yang serasi dengan Event Hub pada IoT Hub, jadi anda boleh menggunakan pencetus event hub. Tiada pencetus khusus untuk IoT Hub.

Ini akan mencipta folder di dalam folder `soil-moisture-trigger` yang dipanggil `iot-hub-trigger` yang mengandungi fungsi ini. Folder ini akan mempunyai fail berikut di dalamnya:

* `__init__.py` - ini ialah fail kod Python yang mengandungi pencetus, menggunakan konvensyen nama fail Python standard untuk menjadikan folder ini modul Python.

    Fail ini akan mengandungi kod berikut:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Teras pencetus ialah fungsi `main` . Fungsi inilah yang dipanggil dengan peristiwa daripada IoT Hub. Fungsi ini mempunyai parameter yang dipanggil `event` yang mengandungi `EventHubEvent`. Setiap kali mesej dihantar ke IoT Hub, fungsi ini dipanggil dengan mesej itu sebagai `event`, berserta sifat yang sama seperti anotasi yang anda lihat dalam pelajaran lepas.

    The core of this function logs the event.

* `function.json` - ini mengandungi konfigurasi untuk pencetus. Konfigurasi utama berada dalam bahagian yang dipanggil `bindings`. Binding ialah istilah bagi sambungan antara Azure Functions dengan perkhidmatan Azure yang lain. Fungsi ini mempunyai binding input kepada event hub - fungsi ini bersambung ke event hub dan menerima data.

    > 💁 Anda juga boleh mempunyai binding output supaya output fungsi dihantar kepada perkhidmatan lain. Contohnya, anda boleh menambahkan binding output kepada pangkalan data dan mengembalikan peristiwa IoT Hub daripada fungsi; peristiwa itu akan dimasukkan secara automatik ke dalam pangkalan data.

    ✅ Buat kajian: Baca tentang binding dalam [dokumentasi konsep pencetus dan binding Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Bahagian `bindings` mengandungi konfigurasi untuk binding. Nilai yang penting ialah:

  * `"type": "eventHubTrigger"` - ini memberitahu fungsi bahawa ia perlu mendengar peristiwa daripada Event Hub
  * `"name": "events"` - ini ialah nama parameter yang digunakan untuk peristiwa Event Hub. Nama ini sepadan dengan nama parameter dalam fungsi `main` dalam kod Python.
  * `"direction": "in"` - ini ialah binding input; data daripada event hub masuk ke dalam fungsi
  * `"connection": ""` - ini menentukan nama tetapan untuk membaca rentetan sambungan. Apabila dijalankan secara setempat, tetapan ini akan dibaca daripada fail `local.settings.json` .

    > 💁 Rentetan sambungan tidak boleh disimpan dalam fail `function.json` ; rentetan itu perlu dibaca daripada tetapan. Ini bagi mengelakkan anda daripada mendedahkan rentetan sambungan secara tidak sengaja.

1. Disebabkan oleh [pepijat dalam templat Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` mempunyai nilai yang salah untuk medan `cardinality` . Kemas kini medan ini daripada `many` kepada `one`:

    ```json
    "cardinality": "one",
    ```

1. Kemas kini nilai `"connection"` dalam fail `function.json` supaya menghala kepada nilai baharu yang anda tambahkan pada fail `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Ingat - ini perlu menghala kepada tetapan, bukan mengandungi rentetan sambungan sebenar.

1. Rentetan sambungan mengandungi nilai `eventHubName` , jadi nilai untuk ini dalam fail `function.json` perlu dikosongkan. Kemas kini nilai ini kepada rentetan kosong:

    ```json
    "eventHubName": "",
    ```

### Tugas - jalankan pencetus peristiwa

1. Pastikan anda tidak menjalankan pemantau peristiwa IoT Hub. Jika pemantau ini berjalan serentak dengan aplikasi Functions, aplikasi Functions tidak akan dapat bersambung dan menggunakan peristiwa.

    > 💁 Berbilang aplikasi boleh bersambung ke titik akhir IoT Hub menggunakan *kumpulan pengguna*. Perkara ini akan dibincangkan dalam pelajaran seterusnya.

1. Untuk menjalankan aplikasi Functions, jalankan perintah berikut daripada terminal VS Code

    ```sh
    func start
    ```

    Aplikasi Functions akan dimulakan dan mengesan fungsi `iot-hub-trigger` . Aplikasi ini kemudian akan memproses sebarang peristiwa yang telah dihantar ke IoT Hub dalam tempoh sehari yang lalu.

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

    Setiap panggilan kepada fungsi akan diapit oleh blok `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` dalam output, supaya anda dapat melihat jumlah mesej yang diproses dalam setiap panggilan fungsi.

1. Pastikan peranti IoT anda sedang berjalan. Anda akan melihat mesej kelembapan tanah baharu muncul dalam aplikasi Functions.

1. Hentikan dan mulakan semula aplikasi Functions. Anda akan mendapati bahawa aplikasi itu tidak akan memproses semula mesej lama; aplikasi itu hanya akan memproses mesej baharu.

> 💁 VS Code turut menyokong penyahpepijatan Functions anda. Anda boleh menetapkan titik henti dengan mengklik pada tepi di sebelah permulaan setiap baris kod, atau meletakkan kursor pada baris kod dan memilih *Run -> Toggle breakpoint*, atau menekan `F9`. Anda boleh melancarkan penyahpepijat dengan memilih *Run -> Start debugging*, menekan `F5`, atau memilih anak tetingkap *Run and debug* dan memilih butang **Start debugging** . Dengan berbuat demikian, anda boleh melihat butiran peristiwa yang sedang diproses.

#### Penyelesaian masalah

* Jika anda mendapat ralat berikut:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Pastikan Azurite sedang berjalan dan anda telah menetapkan `AzureWebJobsStorage` dalam fail `local.settings.json` kepada `UseDevelopmentStorage=true`.

* Jika anda mendapat ralat berikut:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Pastikan anda telah menetapkan `cardinality` dalam fail `function.json` kepada `one`.

* Jika anda mendapat ralat berikut:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Pastikan anda telah menetapkan `eventHubName` dalam fail `function.json` kepada rentetan kosong.

## Hantar permintaan kaedah langsung daripada kod tanpa pelayan

Setakat ini, aplikasi Functions anda mendengar mesej daripada IoT Hub menggunakan titik akhir yang serasi dengan Event Hub. Kini anda perlu menghantar arahan kepada peranti IoT. Hal ini dilakukan dengan menggunakan sambungan lain ke IoT Hub melalui *Pengurus Pendaftaran*. Pengurus Pendaftaran ialah alat yang membolehkan anda melihat peranti yang didaftarkan dengan IoT Hub, dan berkomunikasi dengan peranti tersebut dengan menghantar mesej awan ke peranti, permintaan kaedah langsung atau mengemas kini kembar peranti. Anda juga boleh menggunakannya untuk mendaftarkan, mengemas kini atau memadam peranti IoT daripada IoT Hub.

Untuk bersambung ke Pengurus Pendaftaran, anda memerlukan rentetan sambungan.

### Tugas - dapatkan rentetan sambungan Pengurus Pendaftaran

1. Untuk mendapatkan rentetan sambungan, jalankan perintah berikut:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Dalam VS Code, buka fail `local.settings.json` . Tambahkan nilai berikut di dalam bahagian `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Gantikan `<connection string>` dengan nilai daripada langkah sebelumnya. Anda perlu menambahkan koma selepas baris di atas supaya JSON ini sah.

### Tugas - hantar permintaan kaedah langsung kepada peranti

1. SDK untuk Pengurus Pendaftaran tersedia melalui pakej Pip. Tambahkan baris berikut pada fail `requirements.txt` untuk menambahkan kebergantungan pada pakej ini:

    ```sh
    azure-iot-hub
    ```

1. Pastikan terminal VS Code mengaktifkan persekitaran maya, kemudian jalankan perintah berikut untuk memasang pakej Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Tambahkan import berikut pada fail `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Ini mengimport beberapa pustaka sistem serta pustaka untuk berinteraksi dengan Pengurus Pendaftaran dan menghantar permintaan kaedah langsung.

1. Alih keluar kod di dalam kaedah `main` , tetapi kekalkan kaedah itu sendiri.

1. Dalam kaedah `main` , tambahkan kod berikut:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Kod ini mengekstrak isi peristiwa yang mengandungi mesej JSON yang dihantar oleh peranti IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Di bawah ini, tambahkan kod berikut:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Kod ini mendapatkan kelembapan tanah daripada mesej. Kemudian kod ini memeriksa kelembapan tanah dan, bergantung pada nilainya, mencipta kelas pembantu untuk permintaan kaedah langsung bagi kaedah `relay_on` atau `relay_off` . Permintaan kaedah ini tidak memerlukan muatan, jadi dokumen JSON kosong dihantar.

1. Di bawah ini, tambahkan kod berikut:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Kod ini memuatkan `REGISTRY_MANAGER_CONNECTION_STRING` daripada fail `local.settings.json` . Nilai dalam fail ini disediakan sebagai pemboleh ubah persekitaran dan boleh dibaca menggunakan fungsi `os.environ` , iaitu fungsi yang mengembalikan kamus bagi semua pemboleh ubah persekitaran.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Tambahkan kod berikut di bawah ini:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Kod ini memberitahu pengurus pendaftaran untuk menghantar permintaan kaedah langsung kepada peranti yang menghantar telemetri.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Jalankan aplikasi Functions dan pastikan peranti IoT anda menghantar data. Anda akan melihat mesej diproses dan permintaan kaedah langsung dihantar. Gerakkan penderia kelembapan tanah keluar masuk tanah untuk melihat perubahan nilai dan geganti dihidupkan dan dimatikan

> 💁 Anda boleh menemukan kod ini dalam folder [kod/fungsi](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Sebarkan kod tanpa pelayan anda ke awan

Kod anda kini berfungsi secara setempat, jadi langkah seterusnya ialah menyebarkan Aplikasi Functions ke awan.

### Tugas - cipta sumber awan

Aplikasi Functions anda perlu disebarkan ke sumber Aplikasi Functions di Azure, yang terletak dalam Kumpulan Sumber yang anda cipta untuk IoT Hub anda. Anda juga perlu mencipta Akaun Storan di Azure untuk menggantikan akaun yang diemulasikan dan sedang berjalan secara setempat.

1. Jalankan arahan berikut untuk mencipta akaun storan:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Gantikan `<storage_name>` dengan nama untuk akaun storan anda. Nama ini mestilah unik secara global kerana ia membentuk sebahagian daripada URL yang digunakan untuk mengakses akaun storan. Anda hanya boleh menggunakan huruf kecil dan nombor untuk nama ini, tanpa aksara lain, dan panjangnya terhad kepada 24 aksara. Gunakan sesuatu seperti `sms` dan tambahkan pengecam unik pada hujungnya, seperti beberapa perkataan rawak atau nama anda.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Jalankan arahan berikut untuk mencipta Aplikasi Function:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta Kumpulan Sumber dalam pelajaran sebelumnya.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Tugas - muat naik tetapan aplikasi anda

Semasa membangunkan Aplikasi Functions, anda menyimpan beberapa tetapan dalam fail `local.settings.json` untuk rentetan sambungan IoT Hub anda. Tetapan ini perlu ditulis ke Tetapan Aplikasi dalam Aplikasi Functions anda di Azure supaya kod anda dapat menggunakannya.

> 🎓 Fail `local.settings.json` hanya untuk tetapan pembangunan setempat, dan fail ini tidak sepatutnya dimasukkan ke dalam kawalan kod sumber seperti GitHub. Apabila disebarkan ke awan, Tetapan Aplikasi digunakan. Tetapan Aplikasi ialah pasangan kunci/nilai yang dihoskan di awan dan dibaca daripada pemboleh ubah persekitaran sama ada dalam kod anda atau oleh masa jalan semasa menyambungkan kod anda ke IoT Hub.

1. Jalankan arahan berikut untuk menetapkan tetapan `IOT_HUB_CONNECTION_STRING` dalam Tetapan Aplikasi Aplikasi Functions:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Gantikan `<functions_app_name>` dengan nama yang anda gunakan untuk Aplikasi Functions anda.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Ulangi langkah di atas, tetapi tetapkan nilai `REGISTRY_MANAGER_CONNECTION_STRING` kepada nilai sepadan daripada fail `local.settings.json` anda.

Apabila anda menjalankan arahan ini, senarai semua Tetapan Aplikasi untuk aplikasi Functions juga akan dipaparkan. Anda boleh menggunakannya untuk menyemak bahawa nilai anda telah ditetapkan dengan betul.

> 💁 Anda akan melihat nilai yang telah ditetapkan untuk `AzureWebJobsStorage`. Dalam fail `local.settings.json` anda, nilai ini ditetapkan untuk menggunakan emulator storan setempat. Semasa anda mencipta Aplikasi Functions, anda memberikan akaun storan sebagai parameter, dan nilai ini ditetapkan secara automatik dalam tetapan ini.

### Tugas - sebarkan Aplikasi Functions anda ke awan

Memandangkan Aplikasi Functions sudah sedia, kod anda boleh disebarkan.

1. Jalankan arahan berikut daripada terminal VS Code untuk menerbitkan Aplikasi Functions anda:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Gantikan `<functions_app_name>` dengan nama yang anda gunakan untuk Aplikasi Functions anda.

Kod akan dibungkus dan dihantar ke Aplikasi Functions, tempat kod itu akan disebarkan dan dimulakan. Banyak output konsol akan dipaparkan, diakhiri dengan pengesahan penyebaran dan senarai fungsi yang disebarkan. Dalam kes ini, senarai itu hanya mengandungi pencetus.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Pastikan peranti IoT anda sedang berjalan. Ubah paras kelembapan dengan melaraskan kelembapan tanah atau menggerakkan penderia keluar masuk tanah. Anda akan melihat geganti dihidupkan dan dimatikan apabila kelembapan tanah berubah.

---

## 🚀 Cabaran

Dalam pelajaran sebelumnya, anda mengurus pemasaan geganti dengan menyahlanggan mesej MQTT semasa geganti dihidupkan dan untuk seketika selepas geganti dimatikan. Anda tidak boleh menggunakan kaedah ini di sini - anda tidak boleh menyahlanggan pencetus IoT Hub anda.

Fikirkan cara lain yang boleh anda gunakan untuk mengendalikan hal ini dalam Aplikasi Functions anda.

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Ulasan & Pembelajaran Kendiri

* Baca tentang pengkomputeran tanpa pelayan di [halaman Pengkomputeran Tanpa Pelayan di Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Baca tentang penggunaan tanpa pelayan di Azure, termasuk beberapa contoh lain dalam [catatan blog Azure tentang penggunaan tanpa pelayan untuk keperluan IoT anda](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Ketahui lebih lanjut tentang Azure Functions di [saluran YouTube Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Tugasan

[Tambah kawalan geganti manual](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->