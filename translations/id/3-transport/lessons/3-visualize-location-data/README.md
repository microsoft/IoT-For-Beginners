# Visualisasikan data lokasi

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-13.a259db1485021be7.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Video ini memberikan ikhtisar tentang Azure Maps dengan IoT, layanan yang akan dibahas dalam pelajaran ini.

[![Azure Maps - Platform Lokasi Perusahaan Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Pendahuluan

Pada pelajaran sebelumnya, Anda mempelajari cara mengambil data GPS dari sensor dan menyimpannya di cloud dalam kontainer penyimpanan menggunakan kode tanpa server. Sekarang Anda akan mempelajari cara memvisualisasikan titik-titik tersebut pada peta Azure. Anda akan mempelajari cara membuat peta di halaman web, mengenal format data GeoJSON, dan cara menggunakannya untuk memplot semua titik GPS yang dikumpulkan pada peta.

Dalam pelajaran ini kita akan membahas:

* [Apa itu visualisasi data](#what-is-data-visualization)
* [Layanan peta](#map-services)
* [Membuat sumber daya Azure Maps](#create-an-azure-maps-resource)
* [Menampilkan peta di halaman web](#show-a-map-on-a-web-page)
* [Format GeoJSON](#the-geojson-format)
* [Memplot data GPS di peta menggunakan GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Pelajaran ini akan melibatkan sedikit HTML dan JavaScript. Jika Anda ingin mempelajari lebih lanjut tentang pengembangan web menggunakan HTML dan JavaScript, lihat [Pengembangan web untuk pemula](https://github.com/microsoft/Web-Dev-For-Beginners).

## Apa itu visualisasi data

Sesuai namanya, visualisasi data adalah tentang menyajikan data secara visual agar lebih mudah dipahami manusia. Biasanya visualisasi data dikaitkan dengan diagram dan grafik, tetapi bentuknya bisa berupa representasi data apa pun secara visual untuk membantu manusia bukan hanya memahami data dengan lebih baik, tetapi juga mengambil keputusan.

Sebagai contoh sederhana, dalam proyek pertanian sebelumnya Anda mengambil pengukuran kelembapan tanah. Tabel data kelembapan tanah yang diambil setiap jam pada 1 Juni 2021 mungkin akan terlihat seperti berikut:

| Tanggal             | Pembacaan |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Sebagai manusia, memahami data tersebut bisa jadi sulit. Data itu hanyalah deretan angka tanpa makna. Sebagai langkah pertama untuk memvisualisasikan data ini, Anda dapat memplotnya pada diagram garis:

![Diagram garis dari data di atas](../../../../../translated_images/id/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Visualisasi ini dapat disempurnakan lebih lanjut dengan menambahkan garis yang menunjukkan kapan sistem penyiraman otomatis diaktifkan, yaitu saat pembacaan kelembapan tanah mencapai 450:

![Diagram garis kelembapan tanah dengan garis pada angka 450](../../../../../translated_images/id/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Diagram ini dengan cepat menunjukkan tingkat kelembapan tanah, sekaligus titik-titik saat sistem penyiraman diaktifkan.

Diagram bukan satu-satunya alat untuk memvisualisasikan data. Perangkat IoT yang melacak cuaca dapat menggunakan aplikasi web atau seluler untuk memvisualisasikan kondisi cuaca dengan simbol, seperti simbol awan untuk hari berawan, awan hujan untuk hari hujan, dan sebagainya. Ada banyak cara untuk memvisualisasikan data, sebagian serius dan sebagian menyenangkan.

✅ Pikirkan cara-cara Anda pernah melihat data divisualisasikan. Metode mana yang paling jelas dan memungkinkan Anda mengambil keputusan dengan paling cepat?

Visualisasi terbaik memungkinkan manusia mengambil keputusan dengan cepat. Misalnya, deretan alat ukur yang menampilkan berbagai macam pembacaan dari mesin industri sulit dipahami, tetapi lampu merah berkedip saat terjadi masalah memungkinkan seseorang mengambil keputusan. Terkadang, visualisasi terbaik adalah lampu yang berkedip!

Saat bekerja dengan data GPS, cara visualisasi yang paling jelas mungkin adalah memplot data pada peta. Misalnya, peta yang menunjukkan truk pengiriman dapat membantu pekerja di pabrik pemrosesan mengetahui kapan truk akan tiba. Jika peta tersebut tidak hanya menampilkan gambar truk di lokasi saat ini, tetapi juga memberikan informasi tentang muatan truk, pekerja di pabrik dapat membuat perencanaan yang sesuai—jika mereka melihat truk berpendingin berada di dekatnya, mereka tahu bahwa perlu menyiapkan ruang di lemari pendingin.

## Layanan peta

Menggunakan peta merupakan kegiatan yang menarik, dan ada banyak pilihan, seperti Bing Maps, Leaflet, Open Street Maps, dan Google Maps. Dalam pelajaran ini, Anda akan mempelajari [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) serta cara layanan ini menampilkan data GPS Anda.

![Logo Azure Maps](../../../../../translated_images/id/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps adalah "kumpulan layanan geospasial dan SDK yang menggunakan data pemetaan terkini untuk memberikan konteks geografis pada aplikasi web dan seluler." Pengembang disediakan alat untuk membuat peta interaktif yang menarik dan dapat melakukan hal-hal seperti memberikan rute lalu lintas yang disarankan, menyajikan informasi tentang insiden lalu lintas, navigasi dalam ruangan, kemampuan pencarian, informasi elevasi, layanan cuaca, dan banyak lagi.

✅ Cobalah beberapa [contoh kode pemetaan](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Anda dapat menampilkan peta sebagai kanvas kosong, petak, citra satelit, citra satelit dengan jalan yang ditumpangtindihkan, berbagai jenis peta skala abu-abu, peta dengan relief berbayang untuk menunjukkan elevasi, peta tampilan malam, dan peta dengan kontras tinggi. Anda dapat memperoleh pembaruan waktu nyata pada peta dengan mengintegrasikannya dengan [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Anda dapat mengontrol perilaku dan tampilan peta dengan mengaktifkan berbagai kontrol yang memungkinkan peta merespons peristiwa seperti gerakan mencubit, menyeret, dan mengeklik. Untuk mengontrol tampilan peta, Anda dapat menambahkan lapisan yang mencakup gelembung, garis, poligon, peta panas, dan banyak lagi. Gaya peta yang Anda terapkan bergantung pada pilihan SDK Anda.

Anda dapat mengakses API Azure Maps dengan menggunakan [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)-nya, [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)-nya, atau, jika Anda sedang membuat aplikasi seluler, [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

-nya. Dalam pelajaran ini, Anda akan menggunakan Web SDK untuk menggambar peta dan menampilkan jalur lokasi GPS sensor Anda.

## Membuat sumber daya Azure Maps

Langkah pertama Anda adalah membuat akun Azure Maps.

### Tugas - membuat sumber daya Azure Maps

1. Jalankan perintah berikut dari Terminal atau Command Prompt untuk membuat sumber daya Azure Maps di `gps-sensor` grup sumber daya Anda:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Perintah ini akan membuat sumber daya Azure Maps bernama `gps-sensor`. Tingkat yang digunakan adalah `S1`, yaitu tingkat berbayar yang mencakup berbagai fitur, tetapi menyediakan kuota panggilan gratis yang cukup besar.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Anda memerlukan kunci API untuk sumber daya peta. Gunakan perintah berikut untuk mendapatkan kunci ini:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Salin `PrimaryKey` nilainya.

## Menampilkan peta di halaman web

Sekarang Anda dapat melanjutkan ke langkah berikutnya, yaitu menampilkan peta di halaman web. Kita hanya akan menggunakan satu `html` file untuk aplikasi web kecil Anda; perlu diingat bahwa di lingkungan produksi atau tim, aplikasi web Anda kemungkinan besar akan memiliki lebih banyak komponen!

### Tugas - menampilkan peta di halaman web

1. Buat file bernama index.html di folder mana pun pada komputer lokal Anda. Tambahkan markup HTML untuk menampung peta:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    Peta akan dimuat di dalam `myMap` `div`. Beberapa gaya memungkinkan peta memenuhi lebar dan tinggi halaman.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Di bawah tag pembuka `<head>` , tambahkan lembar gaya eksternal untuk mengontrol tampilan peta, dan skrip eksternal dari Web SDK untuk mengelola perilakunya:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Lembar gaya ini berisi pengaturan tampilan peta, sedangkan file skrip berisi kode untuk memuat peta. Menambahkan kode ini mirip dengan menyertakan file header C++ atau mengimpor modul Python.

1. Di bawah skrip tersebut, tambahkan blok skrip untuk meluncurkan peta.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Ganti `<subscription_key>` dengan kunci API untuk akun Azure Maps Anda.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/id/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Cara yang lebih baik untuk bekerja dengan aplikasi web secara lokal adalah memasang [http-server](https://www.npmjs.com/package/http-server). Anda memerlukan [node.js](https://nodejs.org/) dan [npm](https://www.npmjs.com/) yang telah dipasang sebelum menggunakan alat ini. Setelah alat-alat tersebut dipasang, Anda dapat membuka lokasi `index.html` file Anda lalu mengetik `http-server`. Aplikasi web akan terbuka di server web lokal [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Format GeoJSON

Setelah aplikasi web Anda tersedia dan peta ditampilkan, Anda perlu mengambil data GPS dari akun penyimpanan dan menampilkannya sebagai lapisan penanda di atas peta. Sebelum melakukannya, mari kita lihat format [GeoJSON](https://wikipedia.org/wiki/GeoJSON) yang diwajibkan oleh Azure Maps.

[GeoJSON](https://geojson.org/) adalah spesifikasi JSON standar terbuka dengan pemformatan khusus yang dirancang untuk menangani data geografis. Anda dapat mempelajarinya dengan menguji data sampel menggunakan [geojson.io](https://geojson.io), yang juga merupakan alat berguna untuk men-debug file GeoJSON.

Contoh data GeoJSON terlihat seperti ini:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

Yang sangat menarik adalah cara data tersebut disarangkan sebagai `Feature` di dalam sebuah `FeatureCollection`. Di dalam objek tersebut terdapat `geometry` dengan `coordinates` yang menunjukkan lintang dan bujur.

✅ Saat membuat GeoJSON, perhatikan urutan `latitude` dan `longitude` dalam objek tersebut, atau titik Anda tidak akan muncul di lokasi yang semestinya! GeoJSON mengharapkan urutan data `lon,lat` untuk titik, bukan `lat,lon`.

`Geometry` dapat memiliki berbagai jenis, seperti satu titik atau poligon. Dalam contoh ini, datanya berupa titik dengan dua koordinat yang ditentukan, yaitu bujur dan lintang.

✅ Azure Maps mendukung GeoJSON standar serta beberapa [fitur tambahan](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) termasuk kemampuan untuk menggambar lingkaran dan geometri lainnya.

## Memplot data GPS di peta menggunakan GeoJSON

Sekarang Anda siap menggunakan data dari penyimpanan yang dibuat pada pelajaran sebelumnya. Sebagai pengingat, data tersebut disimpan dalam sejumlah file di penyimpanan blob, jadi Anda perlu mengambil file-file itu dan menguraikannya agar Azure Maps dapat menggunakan datanya.

### Tugas - mengonfigurasi penyimpanan agar dapat diakses dari halaman web

Jika Anda melakukan panggilan ke penyimpanan untuk mengambil data, Anda mungkin terkejut melihat kesalahan muncul di konsol browser. Itu karena Anda perlu mengatur izin untuk [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) pada penyimpanan ini agar aplikasi web eksternal dapat membaca datanya.

> 🎓 CORS adalah singkatan dari "Cross-Origin Resource Sharing" dan biasanya perlu diatur secara eksplisit di Azure demi alasan keamanan. Ini mencegah situs yang tidak Anda harapkan mengakses data Anda.

1. Jalankan perintah berikut untuk mengaktifkan CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Ganti `<storage_name>` dengan nama akun penyimpanan Anda. Ganti `<key1>` dengan kunci akun untuk akun penyimpanan Anda.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Tugas - memuat data GPS dari penyimpanan

1. Ganti seluruh isi `init` fungsi dengan kode berikut:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Ganti `<storage_name>` dengan nama akun penyimpanan Anda. Ganti `<subscription_key>` dengan kunci API untuk akun Azure Maps Anda.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Tambahkan `loadJSON` fungsi ke blok skrip Anda, di bawah `init` fungsi:

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    Fungsi ini dipanggil oleh rutinitas fetch untuk mengurai data JSON dan mengonversinya agar dapat dibaca sebagai koordinat bujur dan lintang dalam format GeoJSON.
    Setelah diurai, data ditetapkan sebagai bagian dari GeoJSON `Feature`. Peta akan diinisialisasi dan gelembung-gelembung kecil akan muncul di sepanjang jalur yang digambarkan oleh data Anda:

1. Muat halaman HTML di browser Anda. Peta akan dimuat, lalu semua data GPS dari penyimpanan akan dimuat dan diplot pada peta.

    ![Peta Saint Edward State Park dekat Seattle, dengan lingkaran yang menunjukkan jalur di sekeliling tepi taman](../../../../../translated_images/id/map-path.896832e72dc696ff.webp)

> 💁 Anda dapat menemukan kode ini di folder [kode](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Tantangan

Menampilkan data statis pada peta sebagai penanda memang menyenangkan. Dapatkah Anda menyempurnakan aplikasi web ini dengan menambahkan animasi dan menampilkan jalur penanda dari waktu ke waktu, menggunakan file JSON bertanda waktu? Berikut adalah [beberapa contoh](https://azuremapscodesamples.azurewebsites.net/) penggunaan animasi pada peta.

## Kuis pascapelajaran

[Kuis pascapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Tinjauan & Belajar Mandiri

Azure Maps sangat berguna untuk bekerja dengan perangkat IoT.

* Telusuri beberapa kegunaan [dokumentasi Azure Maps di Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Perdalam pengetahuan Anda tentang pembuatan peta dan titik arah dengan [modul belajar mandiri membuat aplikasi pencari rute pertama Anda dengan Azure Maps di Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Tugas

[Terapkan aplikasi Anda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->