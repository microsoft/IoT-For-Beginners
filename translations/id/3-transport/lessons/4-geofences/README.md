# Geofence

![Ikhtisar pelajaran dalam bentuk sketchnote](../../../../../translated_images/id/lesson-14.63980c5150ae3c15.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Video ini memberikan ikhtisar tentang geofence dan cara menggunakannya di Azure Maps. Topik-topik ini akan dibahas dalam pelajaran ini:

[![Geofencing dengan Azure Maps dari acara Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Pendahuluan

Dalam 3 pelajaran terakhir, Anda telah menggunakan IoT untuk melacak truk yang mengangkut hasil bumi dari pertanian Anda ke pusat pengolahan. Anda telah merekam data GPS, mengirimkannya ke cloud untuk disimpan, dan menampilkannya pada peta. Langkah berikutnya untuk meningkatkan efisiensi rantai pasokan Anda adalah mendapatkan peringatan saat truk akan tiba di pusat pengolahan, agar kru yang bertugas membongkar muatan dapat bersiap dengan forklift dan peralatan lainnya segera setelah kendaraan tiba. Dengan begitu, mereka dapat membongkar muatan dengan cepat, dan Anda tidak perlu membayar truk serta pengemudinya untuk menunggu.

Dalam pelajaran ini, Anda akan mempelajari geofence—wilayah geospasial yang ditentukan, seperti area dalam jarak tempuh 2 menit berkendara dari pusat pengolahan—serta cara menguji apakah koordinat GPS berada di dalam atau di luar geofence, sehingga Anda dapat mengetahui apakah sensor GPS Anda telah tiba di atau meninggalkan suatu area.

Dalam pelajaran ini kita akan membahas:

* [Apa itu geofence](#what-are-geofences)
* [Menentukan geofence](#defining-a-geofence)
* [Menguji titik terhadap geofence](#testing-points-against-a-geofence)
* [Menggunakan geofence dari kode tanpa server](#use-geofences-from-serverless-code)

> 🗑 Ini adalah pelajaran terakhir dalam proyek ini. Jadi, setelah menyelesaikan pelajaran dan tugas, jangan lupa membersihkan layanan cloud Anda. Anda akan memerlukan layanan tersebut untuk menyelesaikan tugas, jadi pastikan untuk menyelesaikannya terlebih dahulu.
>
> Lihat [panduan membersihkan proyek Anda](../../../clean-up.md) jika perlu untuk mengetahui cara melakukannya.

## Apa itu Geofence

Geofence adalah batas virtual untuk wilayah geografis di dunia nyata. Geofence dapat berupa lingkaran yang ditentukan oleh sebuah titik dan radius (misalnya, lingkaran selebar 100 m di sekitar sebuah bangunan), atau poligon yang mencakup area seperti zona sekolah, batas kota, atau kampus universitas maupun kantor.

![Beberapa contoh geofence yang menunjukkan geofence melingkar di sekitar toko perusahaan Microsoft dan geofence poligon di sekitar kampus barat Microsoft](../../../../../translated_images/id/geofence-examples.172fbc534665769f.webp)

> 💁 Anda mungkin pernah menggunakan geofence tanpa menyadarinya. Jika Anda pernah mengatur pengingat berdasarkan lokasi menggunakan aplikasi Pengingat di iOS atau Google Keep, berarti Anda telah menggunakan geofence. Aplikasi-aplikasi ini akan membuat geofence berdasarkan lokasi yang diberikan dan memberi tahu Anda saat ponsel memasuki geofence tersebut.

Ada banyak alasan mengapa Anda ingin mengetahui apakah kendaraan berada di dalam atau di luar geofence:

* Persiapan pembongkaran muatan - menerima pemberitahuan bahwa kendaraan telah tiba di lokasi memungkinkan kru bersiap untuk membongkar muatan, sehingga mengurangi waktu tunggu kendaraan. Hal ini memungkinkan pengemudi melakukan lebih banyak pengiriman dalam sehari dengan waktu tunggu yang lebih singkat.
* Kepatuhan pajak - beberapa negara, seperti Selandia Baru, mengenakan pajak jalan untuk kendaraan diesel berdasarkan berat kendaraan hanya saat berkendara di jalan umum. Dengan geofence, Anda dapat melacak jarak tempuh di jalan umum, bukan di jalan pribadi pada lokasi seperti pertanian atau area penebangan.
* Pemantauan pencurian - jika kendaraan seharusnya hanya berada di area tertentu, seperti di pertanian, lalu keluar dari geofence, kendaraan itu mungkin telah dicuri.
* Kepatuhan lokasi - beberapa bagian di lokasi kerja, pertanian, atau pabrik mungkin tidak boleh dimasuki kendaraan tertentu. Misalnya, kendaraan yang mengangkut pupuk buatan dan pestisida harus dijauhkan dari ladang yang menanam hasil bumi organik. Jika geofence dimasuki, berarti kendaraan tidak mematuhi aturan dan pengemudinya dapat diberi tahu.

✅ Dapatkah Anda memikirkan kegunaan geofence lainnya?

Azure Maps, layanan yang Anda gunakan pada pelajaran sebelumnya untuk menampilkan data GPS, memungkinkan Anda menentukan geofence, lalu menguji apakah suatu titik berada di dalam atau di luar geofence tersebut.

## Menentukan geofence

Geofence ditentukan menggunakan GeoJSON, sama seperti titik yang ditambahkan ke peta pada pelajaran sebelumnya. Dalam hal ini, alih-alih berupa sebuah `FeatureCollection` yang berisi `Point` nilainya, bentuknya adalah sebuah `FeatureCollection` yang berisi `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Setiap titik pada poligon ditentukan sebagai pasangan bujur dan lintang dalam sebuah larik, dan titik-titik ini berada dalam larik yang ditetapkan sebagai `coordinates`Dalam sebuah `Point` pada pelajaran sebelumnya, `coordinates` berupa larik yang berisi 2 nilai, lintang dan bujur, untuk sebuah `Polygon` bentuknya adalah larik-larik yang masing-masing berisi 2 nilai, bujur dan lintang.

> 💁 Ingat, GeoJSON menggunakan `longitude, latitude` untuk titik, bukan `latitude, longitude`

Larik koordinat poligon selalu memiliki 1 entri lebih banyak daripada jumlah titik pada poligon, dengan entri terakhir sama dengan entri pertama untuk menutup poligon. Misalnya, persegi panjang memiliki 5 titik.

![Sebuah persegi panjang dengan koordinat](../../../../../translated_images/id/polygon-points.302193da381cb415.webp)

Pada gambar di atas, terdapat sebuah persegi panjang. Koordinat poligon dimulai dari kiri atas pada 47,-122, lalu bergerak ke kanan ke 47,-121, kemudian ke bawah ke 46,-121, lalu ke kanan ke 46, -122, kemudian kembali ke atas ke titik awal pada 47, -122. Dengan demikian, poligon memiliki 5 titik - kiri atas, kanan atas, kanan bawah, kiri bawah, lalu kembali ke kiri atas untuk menutupnya.

✅ Cobalah membuat poligon GeoJSON di sekitar rumah atau sekolah Anda. Gunakan alat seperti [GeoJSON.io](https://geojson.io/).

### Tugas - menentukan geofence

Untuk menggunakan geofence di Azure Maps, geofence tersebut harus diunggah terlebih dahulu ke akun Azure Maps Anda. Setelah diunggah, Anda akan mendapatkan ID unik yang dapat digunakan untuk menguji suatu titik terhadap geofence tersebut. Untuk mengunggah geofence ke Azure Maps, Anda perlu menggunakan API web maps. Anda dapat memanggil API web Azure Maps menggunakan alat bernama [curl](https://curl.se).

> 🎓 Curl adalah alat baris perintah untuk membuat permintaan ke endpoint web

1. Jika Anda menggunakan Linux, macOS, atau versi Windows 10 yang lebih baru, kemungkinan curl sudah terpasang. Jalankan perintah berikut dari terminal atau baris perintah untuk memeriksanya:

    ```sh
    curl --version
    ```

    Jika informasi versi curl tidak muncul, Anda perlu menginstalnya dari [halaman unduhan curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Buat file GeoJSON yang berisi poligon. Anda akan mengujinya menggunakan sensor GPS, jadi buat poligon di sekitar lokasi Anda saat ini. Anda dapat membuatnya secara manual dengan mengedit contoh GeoJSON di atas, atau menggunakan alat seperti [GeoJSON.io](https://geojson.io/).

    GeoJSON tersebut harus berisi sebuah `FeatureCollection`, yang berisi sebuah `Feature` dengan sebuah `geometry` bertipe `Polygon`.

    Anda **WAJIB** menambahkan sebuah `properties` elemen pada tingkat yang sama dengan elemen `geometry` , dan elemen ini harus berisi sebuah `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Jika Anda menggunakan [GeoJSON.io](https://geojson.io/), Anda harus menambahkan item ini secara manual ke elemen `properties` yang kosong, baik setelah mengunduh file JSON maupun di editor JSON dalam aplikasi.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Simpan file ini sebagai `geofence.json`, lalu buka lokasi penyimpanannya di terminal atau konsol.

1. Jalankan perintah curl berikut untuk membuat GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Ganti `<subscription_key>` pada URL dengan kunci API akun Azure Maps Anda.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Saat memanggil endpoint web, Anda dapat meneruskan parameter ke panggilan dengan menambahkan `?` diikuti pasangan kunci-nilai sebagai `key=value`, dengan memisahkan pasangan kunci-nilai menggunakan `&`.

1. Azure Maps tidak langsung memprosesnya, jadi Anda perlu memeriksa apakah permintaan pengunggahan telah selesai dengan menggunakan URL yang tercantum di header `location` . Buat permintaan GET ke lokasi ini untuk melihat statusnya. Anda perlu menambahkan kunci langganan di akhir `location` URL dengan menambahkan `&subscription-key=<subscription_key>` di bagian akhir, ganti `<subscription_key>` dengan kunci API akun Azure Maps Anda. Jalankan perintah berikut:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Ganti `<location>` dengan nilai dari header `location` , dan `<subscription_key>` dengan kunci API akun Azure Maps Anda.

1. Periksa nilai `status` dalam respons. Jika nilainya bukan `Succeeded`, tunggu sebentar lalu coba lagi.

1. Setelah statusnya menjadi `Succeeded`, lihat `resourceLocation` dari respons. Bagian ini berisi detail tentang ID unik (yang dikenal sebagai UDID) untuk objek GeoJSON. UDID adalah nilai setelah `metadata/`, dan tidak termasuk `api-version`. Misalnya, jika `resourceLocation` bernilai:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Maka UDID-nya adalah `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Menguji titik terhadap geofence

Setelah poligon diunggah ke Azure Maps, Anda dapat menguji suatu titik untuk mengetahui apakah titik tersebut berada di dalam atau di luar geofence. Caranya adalah dengan membuat permintaan API web, menyertakan UDID geofence, serta garis lintang dan bujur titik yang akan diuji.

Saat membuat permintaan ini, Anda juga dapat meneruskan nilai bernama `searchBuffer`. Nilai ini memberi tahu Maps API tingkat keakuratan yang harus digunakan saat mengembalikan hasil. Alasannya, GPS tidak sepenuhnya akurat, dan terkadang lokasi dapat meleset beberapa meter atau lebih. Nilai default untuk buffer pencarian adalah 50 m, tetapi Anda dapat menetapkan nilai dari 0 m hingga 500 m.

Saat hasil dikembalikan dari panggilan API, salah satu bagian hasilnya adalah `distance` yang diukur hingga titik terdekat di tepi geofence, dengan nilai positif jika titik berada di luar geofence dan nilai negatif jika berada di dalam geofence. Jika jarak ini kurang dari buffer pencarian, jarak sebenarnya dikembalikan dalam meter; jika tidak, nilainya adalah 999 atau -999. Nilai 999 berarti titik berada di luar geofence dengan jarak lebih dari buffer pencarian, sedangkan -999 berarti titik berada di dalam geofence dengan jarak lebih dari buffer pencarian.

![Geofence dengan buffer pencarian 50 m di sekelilingnya](../../../../../translated_images/id/search-buffer-and-distance.e6a79af3898183c7.webp)

Pada gambar di atas, geofence memiliki buffer pencarian 50 m.

* Titik di tengah geofence, jauh di dalam buffer pencarian, memiliki jarak sebesar **-999**
* Titik yang jauh di luar buffer pencarian memiliki jarak sebesar **999**
* Titik di dalam geofence dan di dalam buffer pencarian, berjarak 6 m dari geofence, memiliki jarak sebesar **6 m**
* Titik di luar geofence dan di dalam buffer pencarian, berjarak 39 m dari geofence, memiliki jarak sebesar **39 m**

Penting untuk mengetahui jarak ke tepi geofence, dan menggabungkan informasi ini dengan informasi lain seperti pembacaan GPS lainnya, kecepatan, dan data jalan saat mengambil keputusan berdasarkan lokasi kendaraan.

Misalnya, bayangkan pembacaan GPS menunjukkan bahwa kendaraan melaju di sepanjang jalan yang berakhir di dekat geofence. Jika satu nilai GPS tidak akurat dan menunjukkan kendaraan berada di dalam geofence, meskipun tidak ada akses kendaraan, nilai tersebut dapat diabaikan.

![Jejak GPS yang menunjukkan kendaraan melewati kampus Microsoft di jalan 520, dengan pembacaan GPS di sepanjang jalan kecuali satu pembacaan di kampus, di dalam geofence](../../../../../translated_images/id/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Pada gambar di atas, terdapat geofence di sebagian area kampus Microsoft. Garis merah menunjukkan truk yang melaju di jalan 520, dengan lingkaran yang menunjukkan pembacaan GPS. Sebagian besar pembacaan ini akurat dan berada di sepanjang jalan 520, dengan satu pembacaan tidak akurat di dalam geofence. Pembacaan itu tidak mungkin benar—tidak ada jalan yang memungkinkan truk tiba-tiba menyimpang dari jalan 520 menuju kampus, lalu kembali ke jalan 520. Kode yang memeriksa geofence ini perlu mempertimbangkan pembacaan sebelumnya sebelum bertindak berdasarkan hasil pengujian geofence.

✅ Data tambahan apa yang perlu Anda periksa untuk mengetahui apakah suatu pembacaan GPS dapat dianggap benar?

### Tugas - menguji titik terhadap geofence

1. Mulailah dengan menyusun URL untuk kueri web API. Formatnya adalah:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Ganti `<subscription_key>` dengan kunci API untuk akun Azure Maps Anda.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Gunakan curl untuk mengirim permintaan GET ke URL ini:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Jika Anda mendapatkan kode respons `BadRequest`, dengan kesalahan:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > maka GeoJSON Anda tidak memiliki bagian `properties` yang berisi `geometryId`. Anda perlu memperbaiki GeoJSON, lalu mengulangi langkah-langkah di atas untuk mengunggah ulang dan mendapatkan UDID baru.

1. Respons akan berisi daftar `geometries`, satu untuk setiap poligon yang ditentukan dalam GeoJSON yang digunakan untuk membuat geofence. Setiap geometri memiliki 3 bidang yang penting, `distance`, `nearestLat` dan `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` serta `nearestLon` adalah garis lintang dan garis bujur suatu titik di tepi geofence yang paling dekat dengan lokasi yang sedang diuji.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Ulangi proses ini beberapa kali dengan lokasi di dalam dan di luar geofence.

## Menggunakan geofence dari kode tanpa server

Kini Anda dapat menambahkan pemicu baru ke aplikasi Functions untuk menguji data peristiwa GPS IoT Hub terhadap geofence.

### Grup konsumen

Seperti yang Anda ingat dari pelajaran sebelumnya, IoT Hub memungkinkan Anda memutar ulang peristiwa yang telah diterima oleh hub tetapi belum diproses. Namun, apa yang terjadi jika beberapa pemicu terhubung? Bagaimana IoT Hub mengetahui pemicu mana yang telah memproses peristiwa tertentu?

Jawabannya: tidak bisa! Sebagai gantinya, Anda dapat menentukan beberapa koneksi terpisah untuk membaca peristiwa, dan masing-masing dapat mengelola pemutaran ulang pesan yang belum dibaca. Ini disebut *grup konsumen*. Saat terhubung ke endpoint, Anda dapat menentukan grup konsumen yang ingin digunakan. Setiap komponen aplikasi Anda akan terhubung ke grup konsumen yang berbeda

![Satu IoT Hub dengan 3 grup konsumen yang mendistribusikan pesan yang sama ke 3 aplikasi Functions yang berbeda](../../../../../translated_images/id/consumer-groups.a3262e26fc27ba20.webp)

Secara teori, hingga 5 aplikasi dapat terhubung ke setiap grup konsumen, dan semuanya akan menerima pesan saat pesan tersebut tiba. Praktik terbaiknya adalah hanya mengizinkan satu aplikasi mengakses setiap grup konsumen untuk menghindari pemrosesan pesan duplikat dan memastikan semua pesan dalam antrean diproses dengan benar saat dimulai ulang. Misalnya, jika Anda meluncurkan aplikasi Functions secara lokal sekaligus menjalankannya di cloud, keduanya akan memproses pesan sehingga blob duplikat tersimpan di akun penyimpanan.

Jika Anda memeriksa berkas `function.json` untuk pemicu IoT Hub yang dibuat pada pelajaran sebelumnya, Anda akan melihat grup konsumen di bagian pengikatan pemicu event hub:

```json
"consumerGroup": "$Default"
```

Saat membuat IoT Hub, Anda akan mendapatkan grup konsumen `$Default` yang dibuat secara default. Jika ingin menambahkan pemicu tambahan, Anda dapat menambahkannya menggunakan grup konsumen baru.

> 💁 Dalam pelajaran ini, Anda akan menggunakan fungsi yang berbeda untuk menguji geofence dari fungsi yang digunakan untuk menyimpan data GPS. Tujuannya adalah menunjukkan cara menggunakan grup konsumen dan memisahkan kode agar lebih mudah dibaca dan dipahami. Dalam aplikasi produksi, ada banyak cara untuk merancang arsitekturnya—menempatkan keduanya dalam satu fungsi, menggunakan pemicu pada akun penyimpanan untuk menjalankan fungsi yang memeriksa geofence, atau menggunakan beberapa fungsi. Tidak ada satu cara yang 'benar'; semuanya bergantung pada bagian lain aplikasi dan kebutuhan Anda.

### Tugas - membuat grup konsumen baru

1. Jalankan perintah berikut untuk membuat grup konsumen baru bernama `geofence` untuk IoT Hub Anda:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

1. Jika ingin melihat semua grup konsumen untuk IoT Hub, jalankan perintah berikut:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub. Perintah ini akan mencantumkan semua grup konsumen.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Saat Anda menjalankan pemantau peristiwa IoT Hub pada pelajaran sebelumnya, pemantau tersebut terhubung ke grup konsumen `$Default` . Itulah sebabnya Anda tidak dapat menjalankan pemantau peristiwa dan pemicu peristiwa secara bersamaan. Jika ingin menjalankan keduanya, Anda dapat menggunakan grup konsumen lain untuk semua aplikasi fungsi Anda, dan mempertahankan `$Default` untuk pemantau peristiwa.

### Tugas - membuat pemicu IoT Hub baru

1. Tambahkan pemicu peristiwa IoT Hub baru ke aplikasi fungsi `gps-trigger` yang Anda buat pada pelajaran sebelumnya. Beri nama fungsi ini `geofence-trigger`.

    > ⚠️ Jika perlu, Anda dapat merujuk ke [petunjuk untuk membuat pemicu peristiwa IoT Hub dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Konfigurasikan string koneksi IoT Hub di berkas `function.json` . `local.settings.json` dibagikan oleh semua pemicu di Function App.

1. Perbarui nilai `consumerGroup` di berkas `function.json` agar merujuk ke `geofence` grup konsumen yang baru:

    ```json
    "consumerGroup": "geofence"
    ```

1. Anda perlu menggunakan kunci langganan untuk akun Azure Maps Anda dalam pemicu ini, jadi tambahkan entri baru ke berkas `local.settings.json` bernama `MAPS_KEY`.

1. Jalankan Functions App untuk memastikan aplikasi terhubung dan memproses pesan. Fungsi `iot-hub-trigger` dari pelajaran sebelumnya juga akan berjalan dan mengunggah blob ke penyimpanan.

    > Untuk menghindari pembacaan GPS duplikat di penyimpanan blob, Anda dapat menghentikan Functions App yang sedang berjalan di cloud. Untuk melakukannya, gunakan perintah berikut:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Ganti `<functions_app_name>` dengan nama yang Anda gunakan untuk Functions App.
    >
    > Anda dapat memulainya kembali nanti dengan perintah berikut:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Ganti `<functions_app_name>` dengan nama yang Anda gunakan untuk Functions App.

### Tugas - menguji geofence dari pemicu

Sebelumnya dalam pelajaran ini, Anda menggunakan curl untuk membuat kueri geofence guna mengetahui apakah suatu titik berada di dalam atau di luar. Anda dapat membuat permintaan web serupa dari dalam pemicu.

1. Untuk membuat kueri geofence, Anda memerlukan UDID-nya. Tambahkan entri baru ke berkas `local.settings.json` bernama `GEOFENCE_UDID` dengan nilai ini.

1. Buka berkas `__init__.py` dari pemicu `geofence-trigger` yang baru.

1. Tambahkan impor berikut di bagian atas berkas:

    ```python
    import json
    import os
    import requests
    ```

    Paket `requests` memungkinkan Anda melakukan panggilan web API. Azure Maps tidak memiliki SDK Python, jadi Anda perlu melakukan panggilan web API untuk menggunakannya dari kode Python.

1. Tambahkan 2 baris berikut di awal metode `main` untuk mendapatkan kunci langganan Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Di dalam perulangan `for event in events` , tambahkan kode berikut untuk mendapatkan garis lintang dan garis bujur dari setiap peristiwa:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Kode ini mengubah JSON dari isi peristiwa menjadi kamus, lalu mengambil nilai `lat` dan `lon` dari bidang `gps` .

1. Saat menggunakan `requests`, alih-alih menyusun URL panjang seperti yang Anda lakukan dengan curl, Anda cukup menggunakan bagian URL dan meneruskan parameternya sebagai kamus. Tambahkan kode berikut untuk menentukan URL yang akan dipanggil dan mengonfigurasi parameternya:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Item dalam kamus `params` akan cocok dengan pasangan nilai kunci yang Anda gunakan saat memanggil web API melalui curl.

1. Tambahkan baris kode berikut untuk memanggil web API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Kode ini memanggil URL dengan parameter dan mendapatkan objek respons.

1. Tambahkan kode berikut di bawahnya:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Kode ini mengasumsikan terdapat 1 geometri, lalu mengambil jarak dari geometri tersebut. Kode kemudian mencatat pesan yang berbeda berdasarkan jarak.

1. Jalankan kode ini. Pada keluaran log, Anda akan melihat apakah koordinat GPS berada di dalam atau di luar geofence, beserta jaraknya jika titik tersebut berada dalam jarak 50 m. Coba kode ini dengan geofence berbeda berdasarkan lokasi sensor GPS Anda; cobalah memindahkan sensor (misalnya dengan menambatkannya ke WiFi dari ponsel, atau menggunakan koordinat berbeda pada perangkat IoT virtual) untuk melihat perubahan ini.

1. Jika sudah siap, sebarkan kode ini ke aplikasi Functions di cloud. Jangan lupa untuk menyebarkan Application Settings yang baru.

    > ⚠️ Jika perlu, Anda dapat merujuk ke [petunjuk untuk mengunggah Application Settings dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Jika perlu, Anda dapat merujuk ke [petunjuk untuk menyebarkan aplikasi Functions dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Anda dapat menemukan kode ini di folder [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Tantangan

Dalam pelajaran ini, Anda menambahkan satu geofence menggunakan berkas GeoJSON dengan satu poligon. Anda dapat mengunggah beberapa poligon sekaligus, asalkan masing-masing memiliki nilai `geometryId` yang berbeda di bagian `properties` .

Coba unggah berkas GeoJSON dengan beberapa poligon dan sesuaikan kode Anda untuk mengetahui poligon mana yang paling dekat dengan atau mencakup koordinat GPS.

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Tinjauan & Belajar Mandiri

* Pelajari lebih lanjut tentang geofence dan beberapa kasus penggunaannya di [halaman Geofencing di Wikipedia](https://en.wikipedia.org/wiki/Geo-fence).
* Pelajari lebih lanjut tentang API geofencing Azure Maps di [dokumentasi Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Pelajari lebih lanjut tentang grup konsumen di [dokumentasi Fitur dan terminologi di Azure Event Hubs - Konsumen peristiwa di Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Tugas

[Mengirim notifikasi menggunakan Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->