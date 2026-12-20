# Memahami bahasa

![Gambaran umum pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-22.6148ea28500d9e00.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Pendahuluan

Pada pelajaran sebelumnya, Anda mengubah ucapan menjadi teks. Agar dapat digunakan untuk memprogram timer pintar, kode Anda perlu memahami apa yang dikatakan. Anda bisa berasumsi bahwa pengguna akan mengucapkan frasa tetap, seperti "Setel timer 3 menit", lalu mengurai ungkapan tersebut untuk mengetahui berapa lama timer harus berjalan. Namun, cara ini tidak terlalu ramah pengguna. Jika pengguna mengatakan "Setel timer selama 3 menit", Anda atau saya akan memahami maksudnya, tetapi kode Anda tidak akan memahaminya karena mengharapkan frasa tertentu.

Di sinilah pemahaman bahasa berperan, dengan menggunakan model AI untuk menafsirkan teks dan mengembalikan detail yang diperlukan. Misalnya, model dapat menerima "Setel timer 3 menit" dan "Setel timer selama 3 menit", lalu memahami bahwa timer perlu disetel selama 3 menit.

Dalam pelajaran ini, Anda akan mempelajari model pemahaman bahasa, cara membuat dan melatihnya, serta cara menggunakannya dari kode Anda.

Dalam pelajaran ini, kita akan membahas:

* [Pemahaman bahasa](#language-understanding)
* [Membuat model pemahaman bahasa](#create-a-language-understanding-model)
* [Intent dan entitas](#intents-and-entities)
* [Menggunakan model pemahaman bahasa](#use-the-language-understanding-model)

## Pemahaman bahasa

Manusia telah menggunakan bahasa untuk berkomunikasi selama ratusan ribu tahun. Kita berkomunikasi menggunakan kata-kata, suara, atau tindakan, dan memahami apa yang dikatakan—baik makna kata-kata, suara, atau tindakan tersebut maupun konteksnya. Kita memahami ketulusan dan sarkasme, sehingga kata-kata yang sama dapat memiliki arti berbeda bergantung pada nada suara kita.

✅ Pikirkan beberapa percakapan yang baru-baru ini Anda lakukan. Seberapa banyak bagian percakapan yang akan sulit dipahami komputer karena membutuhkan konteks?

Pemahaman bahasa, yang juga disebut pemahaman bahasa alami, merupakan bagian dari bidang kecerdasan buatan yang disebut pemrosesan bahasa alami (atau NLP), dan berkaitan dengan pemahaman bacaan serta upaya memahami detail kata atau kalimat. Jika Anda menggunakan asisten suara seperti Alexa atau Siri, berarti Anda pernah menggunakan layanan pemahaman bahasa. Layanan AI yang bekerja di balik layar ini mengubah "Alexa, putar album terbaru Taylor Swift" menjadi putri saya menari-nari di ruang keluarga mengikuti lagu-lagu favoritnya.

> 💁 Komputer, terlepas dari segala kemajuannya, masih harus menempuh perjalanan panjang sebelum benar-benar memahami teks. Saat kita membahas pemahaman bahasa oleh komputer, yang dimaksud bukanlah sesuatu yang mendekati kemampuan komunikasi manusia. Sebaliknya, maksudnya adalah mengambil sejumlah kata dan mengekstrak detail penting.

Sebagai manusia, kita memahami bahasa tanpa benar-benar memikirkannya. Jika saya meminta orang lain untuk "memutar album terbaru Taylor Swift", mereka akan langsung memahami maksud saya. Bagi komputer, hal ini lebih sulit. Komputer harus mengambil kata-kata yang telah diubah dari ucapan menjadi teks, lalu menentukan informasi berikut:

* Musik perlu diputar
* Musik tersebut dibawakan oleh artis Taylor Swift
* Musik yang dimaksud adalah sebuah album utuh yang terdiri dari beberapa lagu dalam urutan tertentu
* Taylor Swift memiliki banyak album, jadi album-album itu perlu diurutkan secara kronologis dan yang dimaksud adalah album yang paling baru dirilis

✅ Pikirkan beberapa kalimat lain yang pernah Anda ucapkan saat mengajukan permintaan, seperti memesan kopi atau meminta anggota keluarga mengambilkan sesuatu. Cobalah menguraikannya menjadi bagian-bagian informasi yang perlu diekstrak komputer agar dapat memahami kalimat tersebut.

Model pemahaman bahasa adalah model AI yang dilatih untuk mengekstrak detail tertentu dari bahasa, lalu dilatih untuk tugas tertentu menggunakan transfer learning, sama seperti saat Anda melatih model Custom Vision menggunakan sejumlah kecil gambar. Anda dapat mengambil sebuah model, lalu melatihnya menggunakan teks yang ingin dipahaminya.

## Membuat model pemahaman bahasa

![Logo LUIS](../../../../../translated_images/id/luis-logo.5cb4f3e88c020ee6.webp)

Anda dapat membuat model pemahaman bahasa menggunakan LUIS, layanan pemahaman bahasa dari Microsoft yang merupakan bagian dari Cognitive Services.

### Tugas - membuat sumber daya penulisan

Untuk menggunakan LUIS, Anda perlu membuat sumber daya penulisan.

1. Gunakan perintah berikut untuk membuat sumber daya penulisan di `smart-timer` grup sumber daya Anda:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat Grup Sumber Daya.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > pilih wilayah lain.

    This will create a free-tier LUIS authoring resource.

### Tugas - membuat aplikasi pemahaman bahasa

1. Buka portal LUIS di [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) melalui browser Anda, lalu masuk menggunakan akun yang sama dengan yang Anda gunakan untuk Azure.

1. Ikuti petunjuk pada dialog untuk memilih langganan Azure Anda, lalu pilih `smart-timer-luis-authoring` sumber daya yang baru saja Anda buat.

1. Dari daftar *Conversation apps* , pilih tombol **New app** untuk membuat aplikasi baru. Beri nama aplikasi baru `smart-timer`, lalu atur *Culture* ke bahasa Anda.

    > 💁 Tersedia kolom untuk sumber daya prediksi. Anda dapat membuat sumber daya kedua khusus untuk prediksi, tetapi sumber daya penulisan gratis mengizinkan 1.000 prediksi per bulan, yang seharusnya cukup untuk pengembangan. Jadi, Anda dapat membiarkan kolom ini kosong.

1. Baca panduan yang muncul setelah Anda membuat aplikasi untuk memahami langkah-langkah yang perlu dilakukan guna melatih model pemahaman bahasa. Tutup panduan setelah selesai.

## Intent dan entitas

Pemahaman bahasa didasarkan pada *intent* dan *entitas*. Intent adalah maksud dari kata-kata, misalnya memutar musik, menyetel timer, atau memesan makanan. Entitas adalah hal yang dirujuk oleh intent, seperti album, durasi timer, atau jenis makanan. Setiap kalimat yang ditafsirkan oleh model harus memiliki setidaknya satu intent dan dapat memiliki satu entitas atau lebih.

Beberapa contoh:

| Kalimat                                            | Intent           | Entitas                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Putar album terbaru Taylor Swift"             | *putar musik*     | *album terbaru Taylor Swift*         |
| "Setel timer 3 menit"                              | *setel timer*    | *3 menit*                                |
| "Batalkan timer saya"                                   | *batalkan timer* | Tidak ada                                       |
| "Pesan 3 pizza nanas ukuran besar dan salad caesar" | *pesan makanan*     | *3 pizza nanas ukuran besar*, *salad caesar* |

✅ Dari kalimat-kalimat yang Anda pikirkan sebelumnya, apa intent dan entitas apa saja yang ada dalam kalimat tersebut?

Untuk melatih LUIS, pertama-tama Anda menentukan entitas. Entitas ini dapat berupa daftar istilah tetap atau dipelajari dari teks. Misalnya, Anda dapat memberikan daftar tetap makanan yang tersedia di menu, beserta variasi (atau sinonim) untuk setiap kata, seperti *terung* dan *aubergine* sebagai variasi dari *aubergine*. LUIS juga memiliki entitas bawaan yang dapat digunakan, seperti angka dan lokasi.

Untuk menyetel timer, Anda dapat menggunakan satu entitas berupa entitas angka bawaan untuk waktu, dan entitas lainnya untuk satuannya, seperti menit dan detik. Setiap satuan dapat memiliki beberapa variasi untuk mencakup bentuk tunggal dan jamak—seperti minute dan minutes.

Setelah entitas ditentukan, Anda membuat intent. Model mempelajari intent ini berdasarkan contoh kalimat yang Anda berikan (yang dikenal sebagai ujaran). Misalnya, untuk intent *set timer* , Anda dapat memberikan kalimat berikut:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Selanjutnya, beri tahu LUIS bagian kalimat mana yang dipetakan ke entitas:

![Kalimat setel timer selama 1 menit dan 12 detik yang diuraikan menjadi entitas](../../../../../translated_images/id/sentence-as-intent-entities.301401696f992259.webp)

Kalimat `set a timer for 1 minute and 12 seconds` memiliki intent `set timer`. Kalimat tersebut juga memiliki 2 entitas dengan masing-masing 2 nilai:

|            | waktu | satuan   |
| ---------- | ---: | ------ |
| 1 menit   | 1    | menit |
| 12 detik | 12   | detik |

Untuk melatih model yang baik, Anda memerlukan beragam contoh kalimat untuk mencakup berbagai cara seseorang mungkin meminta hal yang sama.

> 💁 Seperti model AI lainnya, semakin banyak data yang digunakan untuk pelatihan dan semakin akurat datanya, semakin baik model tersebut.

✅ Pikirkan berbagai cara untuk meminta hal yang sama dan mengharapkan manusia memahaminya.

### Tugas - menambahkan entitas ke model pemahaman bahasa

Untuk timer, Anda perlu menambahkan 2 entitas—satu untuk satuan waktu (menit atau detik), dan satu lagi untuk jumlah menit atau detik.

Petunjuk untuk menggunakan portal LUIS dapat ditemukan di [dokumentasi Quickstart: Build your app in LUIS portal di Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Dari portal LUIS, pilih tab *Entities* dan tambahkan entitas bawaan *number* dengan memilih tombol **Add prebuilt entity** , lalu memilih *number* dari daftar.

1. Buat entitas baru untuk satuan waktu menggunakan tombol **Create** . Beri nama entitas tersebut `time unit` dan atur jenisnya menjadi *List*. Tambahkan nilai untuk `minute` dan `second` ke daftar *Normalized values* , lalu tambahkan bentuk tunggal dan jamak ke daftar *synonyms* . Tekan `return` setelah menambahkan setiap sinonim untuk memasukkannya ke daftar.

    | Nilai yang dinormalisasi | Sinonim        |
    | ---------------- | --------------- |
    | menit           | menit, menit-menit |
    | detik           | detik, detik-detik |

### Tugas - menambahkan intent ke model pemahaman bahasa

1. Dari tab *Intents* , pilih tombol **Create** untuk membuat intent baru. Beri nama intent ini `set timer`.

1. Di bagian contoh, masukkan berbagai cara untuk menyetel timer menggunakan menit, detik, serta gabungan menit dan detik. Contohnya:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Variasikan penggunaan angka yang ditulis dengan kata dan angka numerik agar model belajar menangani keduanya.

1. Saat Anda memasukkan setiap contoh, LUIS akan mulai mendeteksi entitas, lalu menggarisbawahi dan memberi label pada entitas yang ditemukan.

    ![Contoh dengan angka dan satuan waktu yang digarisbawahi oleh LUIS](../../../../../translated_images/id/luis-intent-examples.25716580b2d2723c.webp)

### Tugas - melatih dan menguji model

1. Setelah entitas dan intent dikonfigurasi, Anda dapat melatih model menggunakan tombol **Train** di menu atas. Pilih tombol ini, dan model akan dilatih dalam beberapa detik. Tombol akan berwarna abu-abu selama pelatihan dan dapat digunakan kembali setelah pelatihan selesai.

1. Pilih tombol **Test** di menu atas untuk menguji model pemahaman bahasa. Masukkan teks seperti `set a timer for 5 minutes and 4 seconds` lalu tekan return. Kalimat tersebut akan muncul dalam kotak di bawah kotak teks tempat Anda mengetikkannya, dan di bawahnya akan ditampilkan *intent teratas*, atau intent yang terdeteksi dengan probabilitas tertinggi. Intent ini seharusnya adalah `set timer`. Nama intent akan diikuti oleh probabilitas bahwa intent yang terdeteksi benar.

1. Pilih opsi **Inspect** untuk melihat perincian hasil. Anda akan melihat intent dengan skor tertinggi beserta persentase probabilitasnya, serta daftar entitas yang terdeteksi.

1. Tutup panel *Test* setelah selesai menguji.

### Tugas - menerbitkan model

Untuk menggunakan model ini dari kode, Anda perlu menerbitkannya. Saat menerbitkan dari LUIS, Anda dapat menerbitkannya ke lingkungan staging untuk pengujian atau lingkungan produk untuk rilis penuh. Untuk pelajaran ini, lingkungan staging sudah memadai.

1. Dari portal LUIS, pilih tombol **Publish** di menu atas.

1. Pastikan *Staging slot* dipilih, lalu pilih **Done**. Anda akan melihat pemberitahuan saat aplikasi diterbitkan.

1. Anda dapat mengujinya menggunakan curl. Untuk menyusun perintah curl, Anda memerlukan tiga nilai: endpoint, ID aplikasi (App ID) dan kunci API. Nilai-nilai ini dapat diakses dari tab **MANAGE** yang dapat dipilih dari menu atas.

    1. Dari bagian *Settings* , salin App ID

    1. Dari bagian *Azure Resources* , pilih *Authoring Resource*, dan salin *Primary Key* serta *Endpoint URL*

1. Jalankan perintah curl berikut di command prompt atau terminal Anda:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Ganti `<endpoint url>` dengan Endpoint URL dari bagian *Azure Resources* . en

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Keluaran dari pemanggilan ini berupa dokumen JSON yang merinci kueri, intent teratas, dan daftar entitas yang dikelompokkan berdasarkan jenisnya.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    JSON di atas berasal dari kueri menggunakan `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Gunakan model pemahaman bahasa

Setelah dipublikasikan, model LUIS dapat dipanggil dari kode. Pada pelajaran sebelumnya, Anda telah menggunakan IoT Hub untuk menangani komunikasi dengan layanan cloud, mengirim telemetri, dan mendengarkan perintah. Proses ini sangat asinkron—setelah telemetri dikirim, kode Anda tidak menunggu respons, dan jika layanan cloud sedang tidak aktif, Anda tidak akan mengetahuinya.

Untuk timer pintar, kita ingin mendapatkan respons seketika agar dapat memberi tahu pengguna bahwa timer telah diatur atau memberi peringatan bahwa layanan cloud tidak tersedia. Untuk melakukannya, perangkat IoT kita akan langsung memanggil endpoint web, alih-alih mengandalkan IoT Hub.

Alih-alih memanggil LUIS dari perangkat IoT, Anda dapat menggunakan kode tanpa server dengan jenis pemicu yang berbeda—pemicu HTTP. Dengan demikian, aplikasi fungsi Anda dapat mendengarkan permintaan REST dan meresponsnya. Fungsi ini akan menjadi endpoint REST yang dapat dipanggil oleh perangkat Anda.

> 💁 Meskipun Anda dapat memanggil LUIS secara langsung dari perangkat IoT, lebih baik menggunakan sesuatu seperti kode tanpa server. Dengan begitu, saat Anda ingin mengubah aplikasi LUIS yang dipanggil, misalnya ketika melatih model yang lebih baik atau model dalam bahasa lain, Anda hanya perlu memperbarui kode cloud, bukan menerapkan ulang kode ke ribuan atau bahkan jutaan perangkat IoT.

### Tugas - membuat aplikasi fungsi tanpa server

1. Buat aplikasi Azure Functions bernama `smart-timer-trigger`, lalu buka aplikasi tersebut di VS Code

1. Tambahkan pemicu HTTP bernama `speech-trigger` ke aplikasi ini menggunakan perintah berikut dari terminal VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Perintah ini akan membuat pemicu HTTP bernama `text-to-timer`.

1. Uji pemicu HTTP dengan menjalankan aplikasi fungsi. Saat berjalan, endpoint akan tercantum dalam keluaran:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Uji dengan memuat [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL di browser Anda.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Tugas - menggunakan model pemahaman bahasa

1. SDK untuk LUIS tersedia melalui paket Pip. Tambahkan baris berikut ke file `requirements.txt` untuk menambahkan dependensi pada paket ini:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Pastikan terminal VS Code mengaktifkan lingkungan virtual, lalu jalankan perintah berikut untuk memasang paket Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Jika Anda mendapatkan kesalahan, Anda mungkin perlu memutakhirkan pip dengan perintah berikut:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Tambahkan entri baru ke file `local.settings.json` untuk Kunci API LUIS, URL Endpoint, dan ID Aplikasi dari tab **KELOLA** di portal LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Ganti `<endpoint url>` dengan URL Endpoint dari bagian *Sumber Daya Azure* di bagian **KELOLA** tab. Nilainya akan berupa `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Tambahkan impor berikut ke file `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Ini mengimpor beberapa pustaka sistem, serta pustaka untuk berinteraksi dengan LUIS.

1. Hapus isi `main` metode, lalu tambahkan kode berikut:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Kode ini memuat nilai yang Anda tambahkan ke file `local.settings.json` untuk aplikasi LUIS, membuat objek kredensial dengan kunci API Anda, lalu membuat objek klien LUIS untuk berinteraksi dengan aplikasi LUIS Anda.

1. Pemicu HTTP ini akan dipanggil dengan teks yang akan dipahami dalam format JSON, dengan teks di properti bernama `text`. Kode berikut mengambil nilai dari isi permintaan HTTP dan mencatatnya ke konsol. Tambahkan kode ini ke fungsi `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Prediksi diminta dari LUIS dengan mengirimkan permintaan prediksi—dokumen JSON yang berisi teks untuk diprediksi. Buat permintaan ini dengan kode berikut:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Permintaan ini kemudian dapat dikirim ke LUIS menggunakan slot staging tempat aplikasi Anda dipublikasikan:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Respons prediksi berisi intent teratas—intent dengan skor prediksi tertinggi—beserta entitasnya. Jika intent teratas adalah `set timer`, entitas dapat dibaca untuk mengetahui waktu yang diperlukan bagi timer:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entitas `number` akan berupa larik angka. Misalnya, jika Anda mengatakan *"Atur timer empat menit 17 detik."*, maka larik `number` akan berisi 2 bilangan bulat—4 dan 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Kode ini juga menentukan jumlah total waktu timer dalam detik. Nilai ini akan diisi berdasarkan nilai dari entitas.

1. Entitas tidak saling terhubung, tetapi kita dapat membuat beberapa asumsi tentangnya. Entitas akan mengikuti urutan saat diucapkan, sehingga posisi dalam larik dapat digunakan untuk menentukan angka mana yang sesuai dengan satuan waktu tertentu. Contohnya:

    * *"Atur timer 30 detik"* - ini akan memiliki satu angka, `30`, dan satu satuan waktu, `second` sehingga angka tersebut akan cocok dengan satuan waktu itu.
    * *"Atur timer 2 menit dan 30 detik"* - ini akan memiliki dua angka, `2` dan `30`, serta dua satuan waktu, `minute` dan `second` sehingga angka pertama akan digunakan untuk satuan waktu pertama (2 menit), dan angka kedua untuk satuan waktu kedua (30 detik).

    Kode berikut menghitung jumlah item dalam entitas angka, lalu menggunakannya untuk mengambil item pertama dari setiap larik, kemudian item kedua, dan seterusnya. Tambahkan kode ini di dalam blok `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Untuk *"Atur timer empat menit 17 detik."*, kode ini akan melakukan perulangan dua kali, sehingga menghasilkan nilai berikut:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Di dalam perulangan ini, gunakan angka dan satuan waktu untuk menghitung total waktu timer, dengan menambahkan 60 detik untuk setiap menit dan jumlah detik untuk satuan detik.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Di luar perulangan melalui entitas ini, catat total waktu timer:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Jumlah detik harus dikembalikan dari fungsi sebagai respons HTTP. Di akhir blok `if` , tambahkan kode berikut:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Kode ini membuat payload yang berisi jumlah total detik untuk timer, mengubahnya menjadi string JSON, lalu mengembalikannya sebagai hasil HTTP dengan kode status 200, yang berarti pemanggilan berhasil.

1. Terakhir, di luar blok `if` , tangani kondisi ketika intent tidak dikenali dengan mengembalikan kode kesalahan:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 adalah kode status untuk *tidak ditemukan*.

1. Jalankan aplikasi fungsi dan uji dengan curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Ganti `<text>` dengan teks permintaan Anda, misalnya `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    Pemanggilan curl akan menghasilkan keluaran berikut:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Jumlah detik untuk timer terdapat dalam nilai `"seconds"` .

> 💁 Anda dapat menemukan kode ini di folder [kode/fungsi](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Tugas - membuat fungsi Anda tersedia untuk perangkat IoT

1. Agar perangkat IoT dapat memanggil endpoint REST Anda, perangkat tersebut perlu mengetahui URL-nya. Saat mengaksesnya sebelumnya, Anda menggunakan `localhost`, yang merupakan pintasan untuk mengakses endpoint REST di mesin lokal Anda. Agar perangkat IoT dapat mengaksesnya, Anda perlu memublikasikan fungsi ke cloud atau mendapatkan alamat IP untuk mengaksesnya secara lokal.

    > ⚠️ Jika Anda menggunakan Wio Terminal, lebih mudah menjalankan aplikasi fungsi secara lokal karena ada dependensi pustaka yang membuat aplikasi fungsi tidak dapat diterapkan dengan cara yang sama seperti sebelumnya. Jalankan aplikasi fungsi secara lokal dan akses melalui alamat IP komputer Anda. Jika ingin menerapkannya ke cloud, informasi tentang caranya akan diberikan pada pelajaran berikutnya.

    * Publikasikan aplikasi Functions—ikuti petunjuk di pelajaran sebelumnya untuk memublikasikan aplikasi fungsi Anda ke cloud. Setelah dipublikasikan, URL-nya adalah `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, dengan `<APP_NAME>` sebagai nama aplikasi fungsi Anda. Pastikan juga untuk memublikasikan pengaturan lokal Anda.

      Saat menggunakan pemicu HTTP, pemicu tersebut secara default diamankan dengan kunci aplikasi fungsi. Untuk mendapatkan kunci ini, jalankan perintah berikut:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Salin nilai entri `default` dari bagian `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Kunci ini harus ditambahkan sebagai parameter kueri ke URL, sehingga URL akhirnya menjadi `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, dengan `<APP_NAME>` sebagai nama aplikasi fungsi Anda, dan  `<FUNCTION_KEY>` sebagai kunci fungsi default Anda.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Uji endpoint dengan mengaksesnya menggunakan curl.

---

## 🚀 Tantangan

Ada banyak cara untuk meminta hal yang sama, seperti menyetel timer. Pikirkan berbagai cara untuk melakukannya, lalu gunakan cara-cara tersebut sebagai contoh di aplikasi LUIS Anda. Uji cara-cara ini untuk melihat seberapa baik model Anda menangani berbagai cara meminta timer.

## Kuis setelah kuliah

[Kuis setelah kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Tinjauan & Belajar Mandiri

* Baca selengkapnya tentang LUIS dan kemampuannya di [Pemahaman Bahasa (LUIS) halaman dokumentasi di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Baca selengkapnya tentang pemahaman bahasa di [halaman pemahaman bahasa alami di Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Baca selengkapnya tentang pemicu HTTP di [dokumentasi pemicu HTTP Azure Functions di Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Tugas

[Batalkan timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->