# Memahami bahasa

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-22.6148ea28500d9e00.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk versi yang lebih besar.

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Pengenalan

Dalam pelajaran yang lalu, anda menukar pertuturan kepada teks. Untuk menggunakan ini bagi memprogramkan pemasa pintar, kod anda perlu memahami perkara yang dikatakan. Anda boleh mengandaikan bahawa pengguna akan menyebut frasa tetap, seperti "Tetapkan pemasa 3 minit", kemudian menghurai ungkapan itu untuk mendapatkan tempoh pemasa yang diperlukan, tetapi ini tidak begitu mesra pengguna. Jika pengguna berkata "Tetapkan pemasa selama 3 minit", anda atau saya akan memahami maksudnya, tetapi kod anda tidak akan memahaminya kerana kod itu menjangkakan frasa tetap.

Di sinilah pemahaman bahasa memainkan peranan, dengan menggunakan model AI untuk mentafsir teks dan memulangkan butiran yang diperlukan. Contohnya, model boleh menerima kedua-dua "Tetapkan pemasa 3 minit" dan "Tetapkan pemasa selama 3 minit", lalu memahami bahawa pemasa selama 3 minit diperlukan.

Dalam pelajaran ini, anda akan mempelajari model pemahaman bahasa, cara mencipta dan melatihnya, serta cara menggunakannya daripada kod anda.

Dalam pelajaran ini, kita akan membincangkan:

* [Pemahaman bahasa](#language-understanding)
* [Mencipta model pemahaman bahasa](#create-a-language-understanding-model)
* [Niat dan entiti](#intents-and-entities)
* [Menggunakan model pemahaman bahasa](#use-the-language-understanding-model)

## Pemahaman bahasa

Manusia telah menggunakan bahasa untuk berkomunikasi selama ratusan ribu tahun. Kita berkomunikasi melalui perkataan, bunyi atau tindakan dan memahami perkara yang disampaikan, termasuk makna perkataan, bunyi atau tindakan itu serta konteksnya. Kita memahami keikhlasan dan sindiran, yang membolehkan perkataan yang sama membawa maksud berbeza bergantung pada nada suara kita.

✅ Fikirkan beberapa perbualan yang anda lalui baru-baru ini. Berapa banyak bahagian perbualan itu yang sukar difahami oleh komputer kerana memerlukan konteks?

Pemahaman bahasa, yang juga dikenali sebagai pemahaman bahasa semula jadi, ialah sebahagian daripada bidang kecerdasan buatan yang dipanggil pemprosesan bahasa semula jadi (atau NLP), dan berkaitan dengan pemahaman bacaan serta usaha memahami butiran perkataan atau ayat. Jika anda menggunakan pembantu suara seperti Alexa atau Siri, anda pernah menggunakan perkhidmatan pemahaman bahasa. Perkhidmatan AI di sebalik tabir ini menukar "Alexa, mainkan album terkini Taylor Swift" kepada anak perempuan saya menari-nari di ruang tamu sambil mendengar lagu kegemarannya.

> 💁 Komputer, walaupun telah mengalami banyak kemajuan, masih jauh daripada benar-benar memahami teks. Apabila kita merujuk kepada pemahaman bahasa oleh komputer, kita tidak bermaksud sesuatu yang hampir setanding dengan komunikasi manusia. Sebaliknya, kita bermaksud mengambil beberapa perkataan dan mengekstrak butiran penting daripadanya.

Sebagai manusia, kita memahami bahasa tanpa benar-benar memikirkannya. Jika saya meminta manusia lain untuk "memainkan album terkini Taylor Swift", mereka akan secara naluri mengetahui maksud saya. Bagi komputer, perkara ini lebih sukar. Komputer perlu mengambil perkataan yang ditukar daripada pertuturan kepada teks dan menentukan maklumat berikut:

* Muzik perlu dimainkan
* Muzik itu daripada artis Taylor Swift
* Muzik khusus itu ialah sebuah album lengkap yang mengandungi berbilang lagu mengikut susunan
* Taylor Swift mempunyai banyak album, jadi album tersebut perlu disusun mengikut urutan kronologi dan album yang paling baru diterbitkan ialah album yang dikehendaki

✅ Fikirkan beberapa ayat lain yang pernah anda ucapkan semasa membuat permintaan, seperti memesan kopi atau meminta ahli keluarga menghulurkan sesuatu kepada anda. Cuba pecahkan ayat tersebut kepada maklumat yang perlu diekstrak oleh komputer untuk memahaminya.

Model pemahaman bahasa ialah model AI yang dilatih untuk mengekstrak butiran tertentu daripada bahasa, kemudian dilatih untuk tugas khusus menggunakan pembelajaran pemindahan, sama seperti cara anda melatih model Custom Vision menggunakan set imej yang kecil. Anda boleh mengambil model, kemudian melatihnya menggunakan teks yang anda mahu model itu fahami.

## Mencipta model pemahaman bahasa

![Logo LUIS](../../../../../translated_images/ms/luis-logo.5cb4f3e88c020ee6.webp)

Anda boleh mencipta model pemahaman bahasa menggunakan LUIS, perkhidmatan pemahaman bahasa daripada Microsoft yang merupakan sebahagian daripada Cognitive Services.

### Tugasan - mencipta sumber pengarangan

Untuk menggunakan LUIS, anda perlu mencipta sumber pengarangan.

1. Gunakan arahan berikut untuk mencipta sumber pengarangan dalam `smart-timer` kumpulan sumber anda:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta Kumpulan Sumber.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > pilih rantau yang lain.

    This will create a free-tier LUIS authoring resource.

### Tugasan - mencipta aplikasi pemahaman bahasa

1. Buka portal LUIS di [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) dalam pelayar anda, kemudian log masuk menggunakan akaun yang sama yang anda gunakan untuk Azure.

1. Ikut arahan dalam dialog untuk memilih langganan Azure anda, kemudian pilih `smart-timer-luis-authoring` sumber yang baru anda cipta.

1. Daripada senarai *Conversation apps* , pilih butang **New app** untuk mencipta aplikasi baharu. Namakan aplikasi baharu itu `smart-timer`, dan tetapkan *Culture* kepada bahasa anda.

    > 💁 Terdapat medan untuk sumber ramalan. Anda boleh mencipta sumber kedua khusus untuk ramalan, tetapi sumber pengarangan percuma membenarkan 1,000 ramalan sebulan, yang sepatutnya mencukupi untuk pembangunan. Jadi, anda boleh membiarkan medan ini kosong.

1. Baca panduan yang dipaparkan selepas anda mencipta aplikasi untuk memahami langkah-langkah yang perlu diambil bagi melatih model pemahaman bahasa. Tutup panduan ini apabila anda selesai.

## Niat dan entiti

Pemahaman bahasa berasaskan *niat* dan *entiti*. Niat ialah tujuan perkataan, contohnya memainkan muzik, menetapkan pemasa atau memesan makanan. Entiti ialah perkara yang dirujuk oleh niat itu, seperti album, tempoh pemasa atau jenis makanan. Setiap ayat yang ditafsirkan oleh model perlu mempunyai sekurang-kurangnya satu niat dan, secara pilihan, satu atau lebih entiti.

Beberapa contoh:

| Ayat                                            | Niat           | Entiti                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Mainkan album terkini Taylor Swift"             | *mainkan muzik*     | *album terkini Taylor Swift*         |
| "Tetapkan pemasa 3 minit"                              | *tetapkan pemasa*    | *3 minit*                                |
| "Batalkan pemasa saya"                                   | *batalkan pemasa* | Tiada                                       |
| "Pesan 3 piza nanas besar dan salad caesar" | *pesan makanan*     | *3 piza nanas besar*, *salad caesar* |

✅ Bagi ayat yang anda fikirkan tadi, apakah niatnya dan apakah entiti yang terkandung dalam ayat itu?

Untuk melatih LUIS, mula-mula tetapkan entiti. Entiti ini boleh berupa senarai istilah tetap atau dipelajari daripada teks. Contohnya, anda boleh menyediakan senarai tetap makanan yang tersedia daripada menu anda, berserta variasi (atau sinonim) bagi setiap perkataan, seperti *terung* dan *aubergine* sebagai variasi bagi *aubergine*. LUIS juga mempunyai entiti terbina dalam yang boleh digunakan, seperti nombor dan lokasi.

Untuk menetapkan pemasa, anda boleh menggunakan satu entiti yang memanfaatkan entiti nombor terbina dalam bagi tempoh masa, dan satu lagi entiti bagi unit, seperti minit dan saat. Setiap unit boleh mempunyai beberapa variasi untuk merangkumi bentuk tunggal dan jamak, seperti minit dan minit-minit.

Selepas entiti ditakrifkan, anda mencipta niat. Model mempelajari niat ini berdasarkan contoh ayat yang anda berikan (yang dikenali sebagai ujaran). Contohnya, bagi niat *tetapkan pemasa* , anda boleh memberikan ayat berikut:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Kemudian, beritahu LUIS bahagian ayat yang dipadankan dengan entiti:

![Ayat tetapkan pemasa selama 1 minit dan 12 saat yang dipecahkan kepada entiti](../../../../../translated_images/ms/sentence-as-intent-entities.301401696f992259.webp)

Ayat `set a timer for 1 minute and 12 seconds` mempunyai niat `set timer`. Ayat itu juga mempunyai 2 entiti dengan 2 nilai setiap satu:

|            | masa | unit   |
| ---------- | ---: | ------ |
| 1 minit   | 1    | minit |
| 12 saat | 12   | saat |

Untuk melatih model yang baik, anda memerlukan pelbagai contoh ayat yang berbeza bagi merangkumi banyak cara seseorang mungkin meminta perkara yang sama.

> 💁 Seperti mana-mana model AI, semakin banyak data dan semakin tepat data yang anda gunakan untuk latihan, semakin baik model itu.

✅ Fikirkan pelbagai cara anda boleh meminta perkara yang sama dan mengharapkan manusia memahaminya.

### Tugasan - menambah entiti pada model pemahaman bahasa

Bagi pemasa, anda perlu menambah 2 entiti - satu untuk unit masa (minit atau saat)dan satu lagi untuk bilangan minit atau saat.

Anda boleh mendapatkan arahan untuk menggunakan portal LUIS dalam dokumentasi [Quickstart: Build your app in LUIS portal di Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Daripada portal LUIS, pilih tab *Entities* dan tambahkan entiti terbina dalam *number* dengan memilih butang **Add prebuilt entity** , kemudian pilih *number* daripada senarai.

1. Cipta entiti baharu untuk unit masa menggunakan butang **Create** . Namakan entiti itu `time unit` dan tetapkan jenisnya kepada *List*. Tambahkan nilai untuk `minute` dan `second` ke dalam senarai *Normalized values* , kemudian tambahkan bentuk tunggal dan jamak ke dalam senarai *synonyms* . Tekan `return` selepas menambah setiap sinonim untuk memasukkannya ke dalam senarai.

    | Nilai ternormal | Sinonim        |
    | ---------------- | --------------- |
    | minit           | minit, minit-minit |
    | saat           | saat, saat-saat |

### Tugasan - menambah niat pada model pemahaman bahasa

1. Daripada tab *Intents* , pilih butang **Create** untuk mencipta niat baharu. Namakan niat ini `set timer`.

1. Dalam contoh, masukkan pelbagai cara untuk menetapkan pemasa menggunakan minit, saat dan gabungan minit dengan saat. Contohnya:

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

    Pelbagaikan penggunaan nombor dalam bentuk perkataan dan angka supaya model belajar mengendalikan kedua-duanya.

1. Semasa anda memasukkan setiap contoh, LUIS akan mula mengesan entiti, serta menggariskan dan melabelkan entiti yang ditemuinya.

    ![Contoh dengan nombor dan unit masa yang digariskan oleh LUIS](../../../../../translated_images/ms/luis-intent-examples.25716580b2d2723c.webp)

### Tugasan - melatih dan menguji model

1. Selepas entiti dan niat dikonfigurasikan, anda boleh melatih model menggunakan butang **Train** pada menu atas. Pilih butang ini dan model sepatutnya selesai dilatih dalam beberapa saat. Butang itu akan dikelabukan semasa latihan dan diaktifkan semula selepas latihan selesai.

1. Pilih butang **Test** daripada menu atas untuk menguji model pemahaman bahasa. Masukkan teks seperti `set a timer for 5 minutes and 4 seconds` dan tekan Return. Ayat itu akan dipaparkan dalam kotak di bawah kotak teks tempat anda menaipnya, dan di bawahnya akan terdapat *niat teratas*, atau niat yang dikesan dengan kebarangkalian tertinggi. Niat ini sepatutnya ialah `set timer`. Nama niat itu akan diikuti dengan kebarangkalian bahawa niat yang dikesan itu betul.

1. Pilih pilihan **Inspect** untuk melihat pecahan hasilnya. Anda akan melihat niat dengan skor tertinggi berserta peratusan kebarangkaliannya, serta senarai entiti yang dikesan.

1. Tutup anak tetingkap *Test* setelah selesai menguji.

### Tugasan - menerbitkan model

Untuk menggunakan model ini daripada kod, anda perlu menerbitkannya. Apabila menerbitkan daripada LUIS, anda boleh menerbitkan kepada persekitaran pementasan untuk ujian atau persekitaran produk untuk keluaran penuh. Dalam pelajaran ini, persekitaran pementasan sudah memadai.

1. Daripada portal LUIS, pilih butang **Publish** daripada menu atas.

1. Pastikan *Staging slot* dipilih, kemudian pilih **Done**. Anda akan melihat pemberitahuan apabila aplikasi diterbitkan.

1. Anda boleh mengujinya menggunakan curl. Untuk membina arahan curl, anda memerlukan tiga nilai - titik akhir, ID aplikasi (App ID) dan kunci API. Nilai ini boleh diakses daripada tab **MANAGE** yang boleh dipilih daripada menu atas.

    1. Daripada bahagian *Settings* , salin App ID

    1. Daripada bahagian *Azure Resources* , pilih *Authoring Resource*, dan salin *Primary Key* serta *Endpoint URL*

1. Jalankan arahan curl berikut dalam command prompt atau terminal anda:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Gantikan `<endpoint url>` dengan Endpoint URL daripada bahagian *Azure Resources* .‌

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Output panggilan ini ialah dokumen JSON yang memperincikan pertanyaan, niat teratas dan senarai entiti yang dipecahkan mengikut jenis.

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

    JSON di atas diperoleh daripada pertanyaan menggunakan `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Gunakan model pemahaman bahasa

Selepas diterbitkan, model LUIS boleh dipanggil daripada kod. Dalam pelajaran sebelum ini, anda telah menggunakan IoT Hub untuk mengendalikan komunikasi dengan perkhidmatan awan, menghantar telemetri dan mendengar arahan. Proses ini sangat tak segerak — selepas telemetri dihantar, kod anda tidak menunggu respons, dan jika perkhidmatan awan tidak berfungsi, anda tidak akan mengetahuinya.

Untuk pemasa pintar, kita mahukan respons serta-merta supaya kita boleh memberitahu pengguna bahawa pemasa telah ditetapkan, atau memaklumkan mereka bahawa perkhidmatan awan tidak tersedia. Untuk melakukan ini, peranti IoT kita akan memanggil titik akhir web secara terus, dan bukannya bergantung pada IoT Hub.

Daripada memanggil LUIS daripada peranti IoT, anda boleh menggunakan kod tanpa pelayan dengan jenis pencetus yang berbeza — pencetus HTTP. Ini membolehkan aplikasi fungsi anda mendengar permintaan REST dan memberikan respons kepadanya. Fungsi ini akan menjadi titik akhir REST yang boleh dipanggil oleh peranti anda.

> 💁 Walaupun anda boleh memanggil LUIS secara terus daripada peranti IoT, lebih baik menggunakan sesuatu seperti kod tanpa pelayan. Dengan cara ini, apabila anda mahu menukar aplikasi LUIS yang dipanggil, contohnya apabila anda melatih model yang lebih baik atau melatih model dalam bahasa lain, anda hanya perlu mengemas kini kod awan anda dan bukannya menggunakan semula kod pada berkemungkinan beribu-ribu atau berjuta-juta peranti IoT.

### Tugasan - cipta aplikasi fungsi tanpa pelayan

1. Cipta aplikasi Azure Functions bernama `smart-timer-trigger`, dan buka aplikasi ini dalam VS Code

1. Tambahkan pencetus HTTP bernama `speech-trigger` pada aplikasi ini menggunakan arahan berikut dalam terminal VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Ini akan mencipta pencetus HTTP bernama `text-to-timer`.

1. Uji pencetus HTTP dengan menjalankan aplikasi fungsi. Apabila aplikasi berjalan, anda akan melihat titik akhir disenaraikan dalam output:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Uji ini dengan memuatkan [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL dalam pelayar anda.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Tugasan - gunakan model pemahaman bahasa

1. SDK untuk LUIS tersedia melalui pakej Pip. Tambahkan baris berikut pada fail `requirements.txt` untuk menambahkan kebergantungan pada pakej ini:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Pastikan terminal VS Code mengaktifkan persekitaran maya, kemudian jalankan arahan berikut untuk memasang pakej Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Jika anda mendapat ralat, anda mungkin perlu menaik taraf pip menggunakan arahan berikut:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Tambahkan entri baharu pada fail `local.settings.json` untuk Kunci API LUIS, URL Titik Akhir dan ID Aplikasi anda daripada tab **MANAGE** dalam portal LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Gantikan `<endpoint url>` dengan URL Titik Akhir daripada bahagian *Azure Resources* dalam bahagian **MANAGE** tab. Nilainya ialah `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Tambahkan import berikut pada fail `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Ini mengimport beberapa pustaka sistem, serta pustaka untuk berinteraksi dengan LUIS.

1. Padam kandungan `main` kaedah, kemudian tambahkan kod berikut:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Ini memuatkan nilai yang anda tambahkan pada fail `local.settings.json` untuk aplikasi LUIS anda, mencipta objek kelayakan dengan kunci API anda, kemudian mencipta objek klien LUIS untuk berinteraksi dengan aplikasi LUIS anda.

1. Pencetus HTTP ini akan dipanggil dengan teks yang perlu difahami dihantar sebagai JSON, dengan teks itu dalam sifat bernama `text`. Kod berikut mengekstrak nilai daripada isi permintaan HTTP dan merekodkannya pada konsol. Tambahkan kod ini pada fungsi `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Ramalan diminta daripada LUIS dengan menghantar permintaan ramalan — dokumen JSON yang mengandungi teks untuk diramalkan. Ciptanya menggunakan kod berikut:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Permintaan ini kemudiannya boleh dihantar kepada LUIS menggunakan slot pementasan tempat aplikasi anda diterbitkan:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Respons ramalan mengandungi niat teratas — niat dengan skor ramalan tertinggi — bersama-sama dengan entiti. Jika niat teratas ialah `set timer`, entiti boleh dibaca untuk mendapatkan tempoh masa yang diperlukan bagi pemasa:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entiti `number` ialah tatasusunan nombor. Contohnya, jika anda berkata *"Tetapkan pemasa selama empat minit 17 saat."*, maka tatasusunan `number` akan mengandungi 2 integer - 4 dan 17.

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

    Kod ini turut mentakrifkan kiraan jumlah masa pemasa dalam saat. Nilai ini akan diisi daripada nilai dalam entiti.

1. Entiti tidak dipautkan, tetapi kita boleh membuat beberapa andaian mengenainya. Entiti akan mengikut turutan pertuturan, jadi kedudukan dalam tatasusunan boleh digunakan untuk menentukan nombor yang sepadan dengan unit masa tertentu. Contohnya:

    * *"Tetapkan pemasa selama 30 saat"* - ini akan mempunyai satu nombor, `30`, dan satu unit masa, `second` jadi nombor tunggal itu akan sepadan dengan unit masa tunggal.
    * *"Tetapkan pemasa selama 2 minit dan 30 saat"* - ini akan mempunyai dua nombor, `2` dan `30`, serta dua unit masa, `minute` dan `second` jadi nombor pertama adalah untuk unit masa pertama (2 minit), dan nombor kedua untuk unit masa kedua (30 saat).

    Kod berikut mendapatkan kiraan item dalam entiti nombor dan menggunakannya untuk mengekstrak item pertama daripada setiap tatasusunan, kemudian item kedua dan seterusnya. Tambahkan ini di dalam blok `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Bagi *"Tetapkan pemasa selama empat minit 17 saat."*, gelung ini akan berulang dua kali, lalu memberikan nilai berikut:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Di dalam gelung ini, gunakan nombor dan unit masa untuk mengira jumlah masa bagi pemasa, dengan menambah 60 saat bagi setiap minit dan bilangan saat bagi sebarang saat.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Di luar gelung ini yang mengulangi entiti, rekodkan jumlah masa bagi pemasa:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Bilangan saat perlu dikembalikan daripada fungsi sebagai respons HTTP. Di hujung blok `if` , tambahkan yang berikut:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Kod ini mencipta muatan yang mengandungi jumlah bilangan saat bagi pemasa, menukarkannya kepada rentetan JSON dan mengembalikannya sebagai hasil HTTP dengan kod status 200, yang bermaksud panggilan itu berjaya.

1. Akhir sekali, di luar blok `if` , kendalikan keadaan apabila niat tidak dikenali dengan mengembalikan kod ralat:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 ialah kod status bagi *tidak ditemukan*.

1. Jalankan aplikasi fungsi dan uji menggunakan curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Gantikan `<text>` dengan teks permintaan anda, contohnya `set a 2 minutes 27 second timer`.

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

    Panggilan curl akan mengembalikan yang berikut:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Bilangan saat bagi pemasa terdapat dalam nilai `"seconds"` .

> 💁 Anda boleh menemui kod ini dalam folder [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Tugasan - jadikan fungsi anda tersedia kepada peranti IoT

1. Untuk membolehkan peranti IoT anda memanggil titik akhir REST, peranti itu perlu mengetahui URL tersebut. Semasa anda mengaksesnya sebelum ini, anda menggunakan `localhost`, iaitu jalan pintas untuk mengakses titik akhir REST pada mesin tempatan anda. Untuk membolehkan peranti IoT anda mengaksesnya, anda perlu sama ada menerbitkannya ke awan atau mendapatkan alamat IP anda supaya peranti boleh mengaksesnya secara setempat.

    > ⚠️ Jika anda menggunakan Wio Terminal, lebih mudah untuk menjalankan aplikasi fungsi secara setempat kerana terdapat kebergantungan pada pustaka yang bermakna anda tidak boleh menggunakan aplikasi fungsi dengan cara yang sama seperti sebelum ini. Jalankan aplikasi fungsi secara setempat dan aksesnya melalui alamat IP komputer anda. Jika anda mahu menerbitkannya ke awan, maklumat tentang cara melakukannya akan diberikan dalam pelajaran kemudian.

    * Terbitkan aplikasi Functions - ikut arahan dalam pelajaran terdahulu untuk menerbitkan aplikasi fungsi anda ke awan. Selepas diterbitkan, URL tersebut ialah `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, dengan `<APP_NAME>` ialah nama aplikasi fungsi anda. Pastikan anda turut menerbitkan tetapan setempat anda.

      Apabila menggunakan pencetus HTTP, pencetus tersebut dilindungi secara lalai dengan kunci aplikasi fungsi. Untuk mendapatkan kunci ini, jalankan arahan berikut:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Salin nilai entri `default` daripada bahagian `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Kunci ini perlu ditambahkan sebagai parameter pertanyaan pada URL, jadi URL akhirnya ialah `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, dengan `<APP_NAME>` ialah nama aplikasi fungsi anda, dan  `<FUNCTION_KEY>` ialah kunci fungsi lalai anda.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Uji titik akhir dengan mengaksesnya menggunakan curl.

---

## 🚀 Cabaran

Terdapat banyak cara untuk meminta perkara yang sama, seperti menetapkan pemasa. Fikirkan cara yang berbeza untuk melakukannya dan gunakannya sebagai contoh dalam aplikasi LUIS anda. Uji cara-cara ini untuk melihat sejauh mana model anda dapat mengendalikan pelbagai cara untuk meminta pemasa.

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Ulasan & Pembelajaran Kendiri

* Baca lebih lanjut tentang LUIS dan keupayaannya di [Pemahaman Bahasa (LUIS) halaman dokumentasi di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Baca lebih lanjut tentang pemahaman bahasa di [halaman pemahaman bahasa semula jadi di Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Baca lebih lanjut tentang pencetus HTTP dalam [dokumentasi pencetus HTTP Azure Functions di Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Tugasan

[Batalkan pemasa](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->