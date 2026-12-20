# Geopagar

![Gambaran keseluruhan pelajaran ini dalam bentuk nota lakaran](../../../../../translated_images/ms/lesson-14.63980c5150ae3c15.webp)

> Nota lakaran oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Video ini memberikan gambaran keseluruhan tentang geopagar dan cara menggunakannya dalam Azure Maps, iaitu topik yang akan dibincangkan dalam pelajaran ini:

[![Pengepagar geografi dengan Azure Maps daripada rancangan Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Pengenalan

Dalam 3 pelajaran yang lalu, anda telah menggunakan IoT untuk mengesan lokasi trak yang membawa hasil pertanian dari ladang anda ke hab pemprosesan. Anda telah menangkap data GPS, menghantarnya ke awan untuk disimpan dan memaparkannya pada peta. Langkah seterusnya untuk meningkatkan kecekapan rantaian bekalan anda ialah mendapatkan amaran apabila trak hampir tiba di hab pemprosesan, supaya kru yang diperlukan untuk memunggah boleh bersedia dengan forklift dan peralatan lain sebaik sahaja kenderaan itu tiba. Dengan cara ini, mereka boleh memunggah dengan cepat dan anda tidak perlu membayar trak dan pemandunya untuk menunggu.

Dalam pelajaran ini, anda akan mempelajari tentang geopagar — kawasan geospatial yang ditetapkan seperti kawasan dalam jarak pemanduan 2 km dari hab pemprosesan — serta cara menguji sama ada koordinat GPS berada di dalam atau di luar geopagar, supaya anda dapat mengetahui sama ada penderia GPS anda telah tiba di atau meninggalkan sesuatu kawasan.

Dalam pelajaran ini, kita akan membincangkan:

* [Apakah itu geopagar](#what-are-geofences)
* [Menentukan geopagar](#defining-a-geofence)
* [Menguji titik terhadap geopagar](#testing-points-against-a-geofence)
* [Menggunakan geopagar daripada kod tanpa pelayan](#use-geofences-from-serverless-code)

> 🗑 Ini ialah pelajaran terakhir dalam projek ini. Jadi, selepas menyelesaikan pelajaran dan tugasan ini, jangan lupa untuk membersihkan perkhidmatan awan anda. Anda memerlukan perkhidmatan tersebut untuk menyelesaikan tugasan, jadi pastikan anda menyelesaikannya terlebih dahulu.
>
> Rujuk [panduan membersihkan projek anda](../../../clean-up.md) jika perlu untuk mendapatkan arahan tentang cara melakukannya.

## Apakah itu Geopagar

Geopagar ialah sempadan maya bagi kawasan geografi dunia sebenar. Geopagar boleh berbentuk bulatan yang ditakrifkan oleh titik dan jejari (contohnya bulatan selebar 100 m di sekeliling bangunan), atau poligon yang meliputi kawasan seperti zon sekolah, sempadan bandar atau kampus universiti atau pejabat.

![Beberapa contoh geopagar yang menunjukkan geopagar bulat di sekeliling kedai syarikat Microsoft dan geopagar poligon di sekeliling kampus barat Microsoft](../../../../../translated_images/ms/geofence-examples.172fbc534665769f.webp)

> 💁 Anda mungkin pernah menggunakan geopagar tanpa menyedarinya. Jika anda telah menetapkan peringatan berdasarkan lokasi menggunakan aplikasi Peringatan iOS atau Google Keep, anda telah menggunakan geopagar. Aplikasi ini akan menyediakan geopagar berdasarkan lokasi yang diberikan dan memberi amaran kepada anda apabila telefon anda memasuki geopagar tersebut.

Terdapat banyak sebab anda mungkin ingin mengetahui sama ada kenderaan berada di dalam atau di luar geopagar:

* Persediaan untuk memunggah — pemberitahuan bahawa kenderaan telah tiba di lokasi membolehkan kru bersedia untuk memunggah kenderaan, sekali gus mengurangkan masa menunggu kenderaan. Ini membolehkan pemandu membuat lebih banyak penghantaran dalam sehari dengan masa menunggu yang lebih singkat.
* Pematuhan cukai — sesetengah negara, seperti New Zealand, mengenakan cukai jalan untuk kenderaan diesel berdasarkan berat kenderaan ketika memandu di jalan awam sahaja. Penggunaan geopagar membolehkan anda menjejaki jarak perjalanan di jalan awam, berbanding jalan persendirian di lokasi seperti ladang atau kawasan pembalakan.
* Pemantauan kecurian — jika kenderaan sepatutnya berada di kawasan tertentu sahaja, seperti di ladang, tetapi keluar dari geopagar, kenderaan itu mungkin telah dicuri.
* Pematuhan lokasi — sesetengah bahagian tapak kerja, ladang atau kilang mungkin dilarang untuk kenderaan tertentu, contohnya menghalang kenderaan yang membawa baja tiruan dan racun perosak daripada memasuki ladang yang menanam hasil organik. Jika geopagar dimasuki, kenderaan itu tidak mematuhi peraturan dan pemandunya boleh dimaklumkan.

✅ Bolehkah anda fikirkan kegunaan geopagar yang lain?

Azure Maps, perkhidmatan yang anda gunakan dalam pelajaran lalu untuk memaparkan data GPS, membolehkan anda menentukan geopagar, kemudian menguji sama ada sesuatu titik berada di dalam atau di luar geopagar tersebut.

## Menentukan geopagar

Geopagar ditakrifkan menggunakan GeoJSON, sama seperti titik yang ditambahkan pada peta dalam pelajaran sebelumnya. Dalam kes ini, dan bukannya `FeatureCollection` daripada `Point` nilai, ia merupakan `FeatureCollection` yang mengandungi `Polygon`.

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

Setiap titik pada poligon ditakrifkan sebagai pasangan longitud dan latitud dalam tatasusunan, dan titik-titik ini berada dalam tatasusunan yang ditetapkan sebagai `coordinates`Dalam `Point` dalam pelajaran lalu, `coordinates` ialah tatasusunan yang mengandungi 2 nilai, latitud dan longitud, untuk `Polygon` ia merupakan tatasusunan bersarang yang mengandungi 2 nilai, longitud dan latitud.

> 💁 Ingat, GeoJSON menggunakan `longitude, latitude` untuk titik, bukannya `latitude, longitude`

Tatasusunan koordinat poligon sentiasa mempunyai 1 entri lebih banyak daripada bilangan titik pada poligon, dengan entri terakhir sama dengan entri pertama untuk menutup poligon. Contohnya, segi empat tepat mempunyai 5 titik.

![Segi empat tepat dengan koordinat](../../../../../translated_images/ms/polygon-points.302193da381cb415.webp)

Dalam imej di atas, terdapat sebuah segi empat tepat. Koordinat poligon bermula di penjuru kiri atas pada 47,-122, kemudian bergerak ke kanan ke 47,-121, turun ke 46,-121, ke kanan ke 46, -122, kemudian kembali ke atas ke titik permulaan pada 47, -122. Ini menjadikan poligon itu mempunyai 5 titik — kiri atas, kanan atas, kanan bawah, kiri bawah, kemudian kiri atas untuk menutupnya.

✅ Cuba cipta poligon GeoJSON di sekeliling rumah atau sekolah anda. Gunakan alat seperti [GeoJSON.io](https://geojson.io/).

### Tugasan — tentukan geopagar

Untuk menggunakan geopagar dalam Azure Maps, anda perlu memuat naiknya ke akaun Azure Maps anda terlebih dahulu. Setelah dimuat naik, anda akan mendapat ID unik yang boleh digunakan untuk menguji titik terhadap geopagar tersebut. Untuk memuat naik geopagar ke Azure Maps, anda perlu menggunakan API web maps. Anda boleh memanggil API web Azure Maps menggunakan alat bernama [curl](https://curl.se).

> 🎓 Curl ialah alat baris perintah untuk membuat permintaan kepada titik hujung web

1. Jika anda menggunakan Linux, macOS atau versi Windows 10 yang terkini, curl mungkin sudah dipasang. Jalankan arahan berikut daripada terminal atau baris perintah anda untuk menyemaknya:

    ```sh
    curl --version
    ```

    Jika anda tidak melihat maklumat versi curl, anda perlu memasangnya daripada [halaman muat turun curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Cipta fail GeoJSON yang mengandungi poligon. Anda akan mengujinya menggunakan penderia GPS anda, jadi cipta poligon di sekeliling lokasi semasa anda. Anda boleh menciptanya secara manual dengan mengedit contoh GeoJSON di atas atau menggunakan alat seperti [GeoJSON.io](https://geojson.io/).

    GeoJSON itu perlu mengandungi `FeatureCollection`, yang mengandungi `Feature` dengan `geometry` jenis `Polygon`.

    Anda **MESTI** juga menambahkan elemen `properties` pada aras yang sama dengan elemen `geometry` , dan elemen ini perlu mengandungi `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Jika anda menggunakan [GeoJSON.io](https://geojson.io/), anda perlu menambahkan item ini secara manual pada elemen `properties` yang kosong, sama ada selepas memuat turun fail JSON atau dalam editor JSON dalam aplikasi.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Simpan fail ini sebagai `geofence.json`, kemudian navigasi ke lokasi fail itu disimpan dalam terminal atau konsol anda.

1. Jalankan arahan curl berikut untuk mencipta GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Gantikan `<subscription_key>` dalam URL dengan kunci API untuk akaun Azure Maps anda.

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

    > 🎓 Apabila memanggil titik hujung web, anda boleh menghantar parameter kepada panggilan itu dengan menambahkan `?` diikuti pasangan nilai kunci sebagai `key=value`, dengan memisahkan pasangan nilai kunci menggunakan `&`.

1. Azure Maps tidak memproses permintaan ini serta-merta, jadi anda perlu menyemak sama ada permintaan muat naik telah selesai menggunakan URL yang diberikan dalam pengepala `location` . Buat permintaan GET ke lokasi ini untuk menyemak statusnya. Anda perlu menambahkan kunci langganan pada hujung `location` URL dengan menambahkan `&subscription-key=<subscription_key>` pada hujungnya, sambil menggantikan `<subscription_key>` dengan kunci API untuk akaun Azure Maps anda. Jalankan arahan berikut:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Gantikan `<location>` dengan nilai pengepala `location` , dan `<subscription_key>` dengan kunci API untuk akaun Azure Maps anda.

1. Semak nilai `status` dalam respons. Jika nilainya bukan `Succeeded`, tunggu seminit dan cuba lagi.

1. Setelah status menunjukkan `Succeeded`, lihat `resourceLocation` daripada respons. Ini mengandungi butiran tentang ID unik (yang dikenali sebagai UDID) untuk objek GeoJSON. UDID ialah nilai selepas `metadata/`, dan tidak termasuk `api-version`. Contohnya, jika `resourceLocation` ialah:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Maka UDID ialah `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Menguji titik terhadap geopagar

Setelah poligon dimuat naik ke Azure Maps, anda boleh menguji titik untuk mengetahui sama ada titik itu berada di dalam atau di luar geopagar. Anda melakukannya dengan membuat permintaan API web yang menyertakan UDID geopagar serta latitud dan longitud titik yang hendak diuji.

Apabila membuat permintaan ini, anda juga boleh menghantar nilai yang dipanggil `searchBuffer`. Nilai ini memberitahu API Maps tahap ketepatan yang perlu digunakan semasa memulangkan hasil. Hal ini kerana GPS tidak tepat sepenuhnya dan kadangkala lokasi boleh tersasar beberapa meter atau lebih. Nilai lalai bagi penimbal carian ialah 50 m, tetapi anda boleh menetapkan nilai antara 0 m hingga 500 m.

Apabila hasil dipulangkan daripada panggilan API, salah satu bahagiannya ialah `distance` yang diukur hingga titik terdekat pada pinggir geopagar, dengan nilai positif jika titik itu berada di luar geopagar dan nilai negatif jika berada di dalamnya. Jika jarak ini kurang daripada penimbal carian, jarak sebenar dipulangkan dalam meter; jika tidak, nilainya ialah 999 atau -999. 999 bermaksud titik itu berada di luar geopagar dengan jarak melebihi penimbal carian, manakala -999 bermaksud titik itu berada di dalam geopagar dengan jarak melebihi penimbal carian.

![Geopagar dengan penimbal carian 50 m di sekelilingnya](../../../../../translated_images/ms/search-buffer-and-distance.e6a79af3898183c7.webp)

Dalam imej di atas, geopagar itu mempunyai penimbal carian 50 m.

* Titik di tengah geopagar, jauh di dalam penimbal carian, mempunyai jarak **-999**
* Titik yang jauh di luar penimbal carian mempunyai jarak **999**
* Titik di dalam geopagar dan di dalam penimbal carian, 6 m dari geopagar, mempunyai jarak **6 m**
* Titik di luar geopagar dan di dalam penimbal carian, 39 m dari geopagar, mempunyai jarak **39 m**

Penting untuk mengetahui jarak ke pinggir geopagar dan menggabungkan maklumat ini dengan maklumat lain seperti bacaan GPS lain, kelajuan dan data jalan raya semasa membuat keputusan berdasarkan lokasi kenderaan.

Contohnya, bayangkan bacaan GPS menunjukkan kenderaan sedang memandu di sepanjang jalan yang berakhir di sebelah geopagar. Jika satu nilai GPS tidak tepat lalu meletakkan kenderaan itu di dalam geopagar, walaupun tiada laluan untuk kenderaan ke sana, nilai itu boleh diabaikan.

![Jejak GPS yang menunjukkan sebuah kenderaan melalui kampus Microsoft di lebuh raya 520, dengan bacaan GPS di sepanjang jalan kecuali satu bacaan di dalam kampus, dalam geofence](../../../../../translated_images/ms/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Dalam imej di atas, terdapat geofence yang meliputi sebahagian kampus Microsoft. Garisan merah menunjukkan sebuah trak bergerak di sepanjang lebuh raya 520, dengan bulatan yang menunjukkan bacaan GPS. Kebanyakannya tepat dan berada di sepanjang lebuh raya 520, dengan satu bacaan tidak tepat di dalam geofence. Bacaan itu tidak mungkin betul — tiada jalan yang membolehkan trak tiba-tiba menyimpang dari lebuh raya 520 ke kampus, kemudian kembali ke lebuh raya 520. Kod yang menyemak geofence ini perlu mengambil kira bacaan sebelumnya sebelum bertindak berdasarkan hasil ujian geofence.

✅ Apakah data tambahan yang perlu anda semak untuk menentukan sama ada bacaan GPS boleh dianggap tepat?

### Tugasan - uji titik terhadap geofence

1. Mulakan dengan membina URL untuk pertanyaan API web. Formatnya ialah:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Gantikan `<subscription_key>` dengan kunci API untuk akaun Azure Maps anda.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Gunakan curl untuk membuat permintaan GET ke URL ini:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Jika anda mendapat kod respons `BadRequest`, dengan ralat:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > maka GeoJSON anda tiada bahagian `properties` dengan `geometryId`. Anda perlu membetulkan GeoJSON anda, kemudian ulangi langkah di atas untuk memuat naik semula dan mendapatkan UDID baharu.

1. Respons akan mengandungi senarai `geometries`, satu bagi setiap poligon yang ditakrifkan dalam GeoJSON yang digunakan untuk mencipta geofence. Setiap geometri mempunyai 3 medan yang penting, `distance`, `nearestLat` dan `nearestLon`.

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

    * `nearestLat` dan `nearestLon` ialah latitud dan longitud bagi titik pada pinggir geofence yang paling hampir dengan lokasi yang sedang diuji.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Ulangi langkah ini beberapa kali dengan lokasi di dalam dan di luar geofence.

## Gunakan geofence daripada kod tanpa pelayan

Kini anda boleh menambah pencetus baharu pada aplikasi Functions anda untuk menguji data peristiwa GPS IoT Hub terhadap geofence.

### Kumpulan pengguna

Seperti yang anda ingat daripada pelajaran terdahulu, IoT Hub membolehkan anda memainkan semula peristiwa yang telah diterima oleh hab tetapi belum diproses. Namun, apakah yang akan berlaku jika beberapa pencetus disambungkan? Bagaimanakah sistem akan mengetahui pencetus yang telah memproses peristiwa tertentu?

Jawapannya, sistem tidak dapat mengetahuinya! Sebaliknya, anda boleh mentakrifkan beberapa sambungan berasingan untuk membaca peristiwa, dan setiap sambungan boleh menguruskan main semula mesej yang belum dibaca. Ini dipanggil *kumpulan pengguna*. Apabila anda menyambung ke titik akhir, anda boleh menentukan kumpulan pengguna yang ingin disambungkan. Setiap komponen aplikasi anda akan menyambung kepada kumpulan pengguna yang berbeza

![Satu IoT Hub dengan 3 kumpulan pengguna yang mengagihkan mesej yang sama kepada 3 aplikasi Functions yang berbeza](../../../../../translated_images/ms/consumer-groups.a3262e26fc27ba20.webp)

Secara teori, sehingga 5 aplikasi boleh menyambung kepada setiap kumpulan pengguna dan semuanya akan menerima mesej apabila mesej tiba. Amalan terbaik ialah hanya satu aplikasi mengakses setiap kumpulan pengguna untuk mengelakkan pemprosesan mesej pendua, dan memastikan semua mesej dalam baris gilir diproses dengan betul apabila dimulakan semula. Contohnya, jika anda melancarkan aplikasi Functions secara setempat sambil menjalankannya di awan, kedua-duanya akan memproses mesej, lalu menyebabkan blob pendua disimpan dalam akaun storan.

Jika anda menyemak fail `function.json` untuk pencetus IoT Hub yang anda cipta dalam pelajaran terdahulu, anda akan melihat kumpulan pengguna dalam bahagian pengikatan pencetus hab peristiwa:

```json
"consumerGroup": "$Default"
```

Apabila anda mencipta IoT Hub, anda akan mendapat kumpulan pengguna `$Default` yang dicipta secara lalai. Jika anda mahu menambah pencetus tambahan, anda boleh melakukannya menggunakan kumpulan pengguna baharu.

> 💁 Dalam pelajaran ini, anda akan menggunakan fungsi yang berbeza daripada fungsi yang digunakan untuk menyimpan data GPS bagi menguji geofence. Ini bertujuan menunjukkan cara menggunakan kumpulan pengguna dan memisahkan kod supaya lebih mudah dibaca dan difahami. Dalam aplikasi pengeluaran, terdapat banyak cara untuk mereka bentuk seni bina ini — meletakkan kedua-duanya dalam satu fungsi, menggunakan pencetus pada akaun storan untuk menjalankan fungsi yang menyemak geofence, atau menggunakan beberapa fungsi. Tiada satu cara yang 'betul'; semuanya bergantung pada bahagian lain aplikasi dan keperluan anda.

### Tugasan - cipta kumpulan pengguna baharu

1. Jalankan arahan berikut untuk mencipta kumpulan pengguna baharu yang dipanggil `geofence` untuk IoT Hub anda:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

1. Jika anda mahu melihat semua kumpulan pengguna untuk IoT Hub, jalankan arahan berikut:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda. Arahan ini akan menyenaraikan semua kumpulan pengguna.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Apabila anda menjalankan pemantau peristiwa IoT Hub dalam pelajaran terdahulu, ia menyambung kepada kumpulan pengguna `$Default` . Itulah sebabnya anda tidak boleh menjalankan pemantau peristiwa dan pencetus peristiwa secara serentak. Jika anda mahu menjalankan kedua-duanya, anda boleh menggunakan kumpulan pengguna lain untuk semua aplikasi fungsi anda dan mengekalkan `$Default` untuk pemantau peristiwa.

### Tugasan - cipta pencetus IoT Hub baharu

1. Tambahkan pencetus peristiwa IoT Hub baharu pada aplikasi fungsi `gps-trigger` anda yang dicipta dalam pelajaran terdahulu. Namakan fungsi ini `geofence-trigger`.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta pencetus peristiwa IoT Hub daripada projek 2, pelajaran 5 jika perlu](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Konfigurasikan rentetan sambungan IoT Hub dalam fail `function.json` . Fail `local.settings.json` dikongsi oleh semua pencetus dalam Function App.

1. Kemas kini nilai `consumerGroup` dalam fail `function.json` untuk merujuk kepada kumpulan pengguna `geofence` baharu:

    ```json
    "consumerGroup": "geofence"
    ```

1. Anda perlu menggunakan kunci langganan untuk akaun Azure Maps anda dalam pencetus ini, jadi tambahkan entri baharu pada fail `local.settings.json` yang dipanggil `MAPS_KEY`.

1. Jalankan Functions App untuk memastikan ia bersambung dan memproses mesej. Fungsi `iot-hub-trigger` daripada pelajaran terdahulu juga akan berjalan dan memuat naik blob ke storan.

    > Untuk mengelakkan bacaan GPS pendua dalam storan blob, anda boleh menghentikan Functions App yang sedang berjalan di awan. Untuk berbuat demikian, gunakan arahan berikut:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Gantikan `<functions_app_name>` dengan nama yang anda gunakan untuk Functions App anda.
    >
    > Anda boleh memulakannya semula kemudian dengan arahan berikut:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Gantikan `<functions_app_name>` dengan nama yang anda gunakan untuk Functions App anda.

### Tugasan - uji geofence daripada pencetus

Terdahulu dalam pelajaran ini, anda menggunakan curl untuk membuat pertanyaan kepada geofence bagi mengetahui sama ada sesuatu titik terletak di dalam atau di luar. Anda boleh membuat permintaan web yang serupa daripada dalam pencetus anda.

1. Untuk membuat pertanyaan kepada geofence, anda memerlukan UDID-nya. Tambahkan entri baharu pada fail `local.settings.json` yang dipanggil `GEOFENCE_UDID` dengan nilai ini.

1. Buka fail `__init__.py` daripada pencetus `geofence-trigger` baharu.

1. Tambahkan import berikut di bahagian atas fail:

    ```python
    import json
    import os
    import requests
    ```

    Pakej `requests` membolehkan anda membuat panggilan API web. Azure Maps tidak mempunyai SDK Python, jadi anda perlu membuat panggilan API web untuk menggunakannya daripada kod Python.

1. Tambahkan 2 baris berikut pada permulaan kaedah `main` untuk mendapatkan kunci langganan Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Di dalam gelung `for event in events` , tambahkan yang berikut untuk mendapatkan latitud dan longitud daripada setiap peristiwa:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Kod ini menukarkan JSON daripada isi peristiwa kepada kamus, kemudian mengekstrak `lat` dan `lon` daripada medan `gps` .

1. Apabila menggunakan `requests`, daripada membina URL yang panjang seperti yang anda lakukan dengan curl, anda boleh menggunakan bahagian URL sahaja dan menghantar parameter sebagai kamus. Tambahkan kod berikut untuk menentukan URL yang hendak dipanggil dan mengkonfigurasikan parameternya:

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

    Item dalam kamus `params` akan sepadan dengan pasangan nilai kunci yang anda gunakan ketika memanggil API web melalui curl.

1. Tambahkan baris kod berikut untuk memanggil API web:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Ini memanggil URL dengan parameter dan mendapatkan objek respons.

1. Tambahkan kod berikut di bawahnya:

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

    Kod ini mengandaikan terdapat 1 geometri, lalu mengekstrak jarak daripada geometri tunggal itu. Kemudian kod ini merekodkan mesej yang berbeza berdasarkan jarak tersebut.

1. Jalankan kod ini. Dalam output log, anda akan melihat sama ada koordinat GPS berada di dalam atau di luar geofence, berserta jarak jika titik itu berada dalam lingkungan 50m. Cuba kod ini dengan geofence yang berbeza berdasarkan lokasi penderia GPS anda, dan cuba gerakkan penderia itu (contohnya, dengan menambatkannya pada WiFi telefon mudah alih, atau gunakan koordinat yang berbeza pada peranti IoT maya) untuk melihat perubahan ini.

1. Apabila anda sudah bersedia, gunakan kod ini pada aplikasi Functions anda di awan. Jangan lupa untuk menggunakan Application Settings yang baharu.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk memuat naik Application Settings daripada projek 2, pelajaran 5 jika perlu](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menggunakan aplikasi Functions anda daripada projek 2, pelajaran 5 jika perlu](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Anda boleh menemukan kod ini dalam folder [kod/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Cabaran

Dalam pelajaran ini, anda menambahkan satu geofence menggunakan fail GeoJSON dengan satu poligon. Anda boleh memuat naik beberapa poligon pada masa yang sama, asalkan poligon tersebut mempunyai nilai `geometryId` yang berbeza dalam bahagian `properties` .

Cuba muat naik fail GeoJSON dengan beberapa poligon dan laraskan kod anda untuk mencari poligon yang paling hampir dengan koordinat GPS atau yang mengandungi koordinat tersebut.

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Ulasan & Pembelajaran Kendiri

* Baca lebih lanjut tentang geofence dan beberapa kegunaannya di [halaman Geofencing di Wikipedia](https://en.wikipedia.org/wiki/Geo-fence).
* Baca lebih lanjut tentang API geofencing Azure Maps dalam [dokumentasi Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Baca lebih lanjut tentang kumpulan pengguna dalam [dokumentasi Ciri dan istilah dalam Azure Event Hubs - Pengguna peristiwa di Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Tugasan

[Hantar pemberitahuan menggunakan Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->