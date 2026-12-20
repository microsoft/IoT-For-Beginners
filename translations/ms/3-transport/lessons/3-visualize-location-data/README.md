# Visualisasikan data lokasi

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-13.a259db1485021be7.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Video ini memberikan gambaran keseluruhan tentang Azure Maps dengan IoT, perkhidmatan yang akan dibincangkan dalam pelajaran ini.

[![Azure Maps - Platform Lokasi Perusahaan Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Pengenalan

Dalam pelajaran lepas, anda telah mempelajari cara mendapatkan data GPS daripada penderia anda untuk disimpan dalam bekas storan awan menggunakan kod tanpa pelayan. Kini anda akan mengetahui cara memvisualisasikan titik tersebut pada peta Azure. Anda akan mempelajari cara mencipta peta pada halaman web, tentang format data GeoJSON dan cara menggunakannya untuk memplot semua titik GPS yang dikumpulkan pada peta anda.

Dalam pelajaran ini, kita akan membincangkan:

* [Apakah itu visualisasi data](#what-is-data-visualization)
* [Perkhidmatan peta](#map-services)
* [Cipta sumber Azure Maps](#create-an-azure-maps-resource)
* [Paparkan peta pada halaman web](#show-a-map-on-a-web-page)
* [Format GeoJSON](#the-geojson-format)
* [Plot data GPS pada Peta menggunakan GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Pelajaran ini melibatkan sedikit HTML dan JavaScript. Jika anda ingin mengetahui lebih lanjut tentang pembangunan web menggunakan HTML dan JavaScript, lihat [Pembangunan web untuk pemula](https://github.com/microsoft/Web-Dev-For-Beginners).

## Apakah itu visualisasi data

Seperti namanya, visualisasi data ialah cara menggambarkan data supaya lebih mudah difahami oleh manusia. Ia biasanya dikaitkan dengan carta dan graf, tetapi merangkumi sebarang cara menggambarkan data secara visual untuk membantu manusia bukan sahaja memahami data dengan lebih baik, malah membuat keputusan.

Sebagai contoh mudah - dalam projek ladang sebelum ini, anda merekodkan bacaan kelembapan tanah. Jadual data kelembapan tanah yang direkodkan setiap jam pada 1 Jun 2021 mungkin kelihatan seperti berikut:

| Tarikh             | Bacaan |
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

Sebagai manusia, data itu mungkin sukar difahami. Ia hanya deretan nombor tanpa sebarang makna. Sebagai langkah pertama untuk memvisualisasikan data ini, data tersebut boleh diplot pada carta garis:

![Carta garis bagi data di atas](../../../../../translated_images/ms/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Carta ini boleh ditambah baik lagi dengan menambahkan garis yang menunjukkan masa sistem penyiraman automatik dihidupkan apabila bacaan kelembapan tanah mencapai 450:

![Carta garis kelembapan tanah dengan garis pada 450](../../../../../translated_images/ms/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Carta ini dengan pantas menunjukkan bukan sahaja tahap kelembapan tanah, malah titik masa sistem penyiraman dihidupkan.

Carta bukan satu-satunya alat untuk memvisualisasikan data. Peranti IoT yang menjejak cuaca boleh mempunyai aplikasi web atau aplikasi mudah alih yang memvisualisasikan keadaan cuaca menggunakan simbol, seperti simbol awan untuk hari mendung, awan hujan untuk hari hujan dan sebagainya. Terdapat pelbagai cara untuk memvisualisasikan data, ada yang serius dan ada yang menyeronokkan.

✅ Fikirkan cara anda pernah melihat data divisualisasikan. Kaedah manakah yang paling jelas dan membolehkan anda membuat keputusan dengan paling pantas?

Visualisasi terbaik membolehkan manusia membuat keputusan dengan pantas. Contohnya, deretan tolok yang memaparkan pelbagai bacaan daripada jentera industri sukar diproses, tetapi lampu merah berkelip apabila berlaku masalah membolehkan seseorang membuat keputusan. Kadangkala visualisasi terbaik ialah lampu yang berkelip!

Apabila bekerja dengan data GPS, cara visualisasi yang paling jelas mungkin dengan memplot data pada peta. Contohnya, peta yang menunjukkan trak penghantaran boleh membantu pekerja di loji pemprosesan melihat bila trak akan tiba. Jika peta ini bukan sahaja menunjukkan gambar trak di lokasi semasa, tetapi turut memberikan gambaran tentang muatan trak, pekerja di loji boleh membuat persediaan sewajarnya - jika mereka melihat trak berpendingin berdekatan, mereka tahu untuk menyediakan ruang di dalam peti sejuk.

## Perkhidmatan peta

Menggunakan peta ialah aktiviti yang menarik, dan terdapat banyak pilihan seperti Bing Maps, Leaflet, Open Street Maps dan Google Maps. Dalam pelajaran ini, anda akan mempelajari tentang [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) dan cara perkhidmatan ini memaparkan data GPS anda.

![Logo Azure Maps](../../../../../translated_images/ms/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps ialah "koleksi perkhidmatan geospatial dan SDK yang menggunakan data pemetaan terkini untuk menyediakan konteks geografi kepada aplikasi web dan mudah alih." Pembangun diberikan alat untuk mencipta peta interaktif yang menarik dan boleh melakukan pelbagai perkara seperti menyediakan laluan trafik yang disyorkan, memberikan maklumat tentang insiden trafik, navigasi dalaman, keupayaan carian, maklumat ketinggian, perkhidmatan cuaca dan banyak lagi.

✅ Cuba beberapa [contoh kod pemetaan](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Anda boleh memaparkan peta sebagai kanvas kosong, jubin, imej satelit, imej satelit dengan jalan bertindih, pelbagai jenis peta skala kelabu, peta dengan relief berbayang untuk menunjukkan ketinggian, peta paparan malam dan peta kontras tinggi. Anda boleh mendapatkan kemas kini masa nyata pada peta dengan menyepadukannya dengan [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Anda boleh mengawal tingkah laku dan rupa peta dengan mendayakan pelbagai kawalan supaya peta bertindak balas terhadap peristiwa seperti cubit, seret dan klik. Untuk mengawal rupa peta, anda boleh menambahkan lapisan yang merangkumi gelembung, garis, poligon, peta haba dan banyak lagi. Gaya peta yang anda gunakan bergantung pada pilihan SDK anda.

Anda boleh mengakses API Azure Maps dengan menggunakan [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)nya, atau, jika anda sedang membina aplikasi mudah alih, [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

nya. Dalam pelajaran ini, anda akan menggunakan SDK web untuk melukis peta dan memaparkan laluan lokasi GPS penderia anda.

## Cipta sumber Azure Maps

Langkah pertama anda ialah mencipta akaun Azure Maps.

### Tugasan - cipta sumber Azure Maps

1. Jalankan perintah berikut daripada Terminal atau Command Prompt anda untuk mencipta sumber Azure Maps dalam `gps-sensor` kumpulan sumber anda:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Perintah ini akan mencipta sumber Azure Maps bernama `gps-sensor`. Tahap yang digunakan ialah `S1`, iaitu tahap berbayar yang merangkumi pelbagai ciri, tetapi turut menawarkan sejumlah besar panggilan secara percuma.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Anda memerlukan kunci API untuk sumber peta. Gunakan perintah berikut untuk mendapatkan kunci ini:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Salin `PrimaryKey` nilai tersebut.

## Paparkan peta pada halaman web

Kini anda boleh mengambil langkah seterusnya, iaitu memaparkan peta pada halaman web. Kita hanya akan menggunakan satu `html` fail untuk aplikasi web kecil anda; ingat bahawa dalam persekitaran produksi atau pasukan, aplikasi web anda mungkin mempunyai lebih banyak komponen!

### Tugasan - paparkan peta pada halaman web

1. Cipta fail bernama index.html dalam folder di suatu tempat pada komputer setempat anda. Tambahkan penanda HTML untuk memaparkan peta:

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

    Peta akan dimuatkan dalam `myMap` `div`. Beberapa gaya membolehkannya memenuhi lebar dan tinggi halaman.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Di bawah tag pembuka `<head>` , tambahkan helaian gaya luaran untuk mengawal paparan peta dan skrip luaran daripada Web SDK untuk mengurus tingkah lakunya:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Helaian gaya ini mengandungi tetapan rupa peta, manakala fail skrip mengandungi kod untuk memuatkan peta. Menambahkan kod ini serupa dengan menyertakan fail pengepala C++ atau mengimport modul Python.

1. Di bawah skrip itu, tambahkan blok skrip untuk melancarkan peta.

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

    Gantikan `<subscription_key>` dengan kunci API untuk akaun Azure Maps anda.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/ms/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Cara yang lebih baik untuk bekerja dengan aplikasi web secara setempat adalah dengan memasang [http-server](https://www.npmjs.com/package/http-server). Anda memerlukan [node.js](https://nodejs.org/) dan [npm](https://www.npmjs.com/) dipasang sebelum menggunakan alat ini. Setelah alat tersebut dipasang, anda boleh pergi ke lokasi `index.html` fail anda dan taip `http-server`. Aplikasi web akan dibuka pada pelayan web setempat [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Format GeoJSON

Kini setelah aplikasi web anda tersedia dan memaparkan peta, anda perlu mengeluarkan data GPS daripada akaun storan anda dan memaparkannya sebagai lapisan penanda di atas peta. Sebelum berbuat demikian, mari kita lihat format [GeoJSON](https://wikipedia.org/wiki/GeoJSON) yang diperlukan oleh Azure Maps.

[GeoJSON](https://geojson.org/) ialah spesifikasi JSON standard terbuka dengan pemformatan khas yang direka untuk mengendalikan data khusus geografi. Anda boleh mempelajarinya dengan menguji data sampel menggunakan [geojson.io](https://geojson.io), yang juga merupakan alat berguna untuk menyahpepijat fail GeoJSON.

Contoh data GeoJSON kelihatan seperti berikut:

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

Perkara yang sangat menarik ialah cara data itu disusun secara bersarang sebagai `Feature` dalam `FeatureCollection`. Dalam objek itu, anda boleh menemui `geometry` dengan `coordinates` yang menunjukkan latitud dan longitud.

✅ Semasa membina geoJSON anda, berikan perhatian kepada susunan `latitude` dan `longitude` dalam objek, jika tidak titik anda tidak akan muncul di tempat yang sepatutnya! GeoJSON menjangkakan data dalam susunan `lon,lat` untuk titik, bukannya `lat,lon`.

`Geometry` boleh mempunyai jenis yang berbeza, seperti satu titik atau poligon. Dalam contoh ini, ia ialah titik dengan dua koordinat yang dinyatakan, iaitu longitud dan latitud.

✅ Azure Maps menyokong GeoJSON standard serta beberapa [ciri yang dipertingkatkan](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) termasuk keupayaan untuk melukis bulatan dan geometri lain.

## Plot data GPS pada Peta menggunakan GeoJSON

Kini anda bersedia untuk menggunakan data daripada storan yang anda bina dalam pelajaran sebelum ini. Sebagai peringatan, data itu disimpan sebagai beberapa fail dalam storan blob, jadi anda perlu mendapatkan fail tersebut dan menghurai kandungannya supaya Azure Maps dapat menggunakan data itu.

### Tugasan - konfigurasikan storan supaya boleh diakses daripada halaman web

Jika anda membuat panggilan kepada storan untuk mendapatkan data, anda mungkin terkejut melihat ralat muncul dalam konsol pelayar anda. Hal ini kerana anda perlu menetapkan kebenaran untuk [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) pada storan ini supaya aplikasi web luaran boleh membaca datanya.

> 🎓 CORS ialah singkatan bagi "Perkongsian Sumber Rentas Asal" dan biasanya perlu ditetapkan secara jelas dalam Azure atas sebab keselamatan. CORS menghalang tapak yang tidak dijangka daripada mengakses data anda.

1. Jalankan perintah berikut untuk mendayakan CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Gantikan `<storage_name>` dengan nama akaun storan anda. Gantikan `<key1>` dengan kunci akaun untuk akaun storan anda.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Tugas - muatkan data GPS daripada storan

1. Gantikan seluruh kandungan fungsi `init` dengan kod berikut:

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

    Gantikan `<storage_name>` dengan nama akaun storan anda. Gantikan `<subscription_key>` dengan kunci API untuk akaun Azure Maps anda.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Tambahkan fungsi `loadJSON` pada blok skrip anda, di bawah fungsi `init` :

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

    Fungsi ini dipanggil oleh rutin fetch untuk menghuraikan data JSON dan menukarkannya supaya boleh dibaca sebagai koordinat longitud dan latitud dalam format geoJSON.
    Selepas dihuraikan, data ditetapkan sebagai sebahagian daripada `Feature`. Peta akan dimulakan dan gelembung kecil akan muncul di sepanjang laluan yang diplot oleh data anda:

1. Muatkan halaman HTML dalam pelayar anda. Peta akan dimuatkan, kemudian semua data GPS daripada storan akan dimuatkan dan diplot pada peta.

    ![Peta Taman Negeri Saint Edward berhampiran Seattle, dengan bulatan yang menunjukkan laluan di sepanjang pinggir taman](../../../../../translated_images/ms/map-path.896832e72dc696ff.webp)

> 💁 Anda boleh menemukan kod ini dalam folder [kod](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Cabaran

Memaparkan data statik pada peta sebagai penanda memang berguna. Bolehkah anda menambah baik aplikasi web ini dengan menambahkan animasi dan menunjukkan laluan penanda dari semasa ke semasa menggunakan fail json bercap masa? Berikut ialah [beberapa contoh](https://azuremapscodesamples.azurewebsites.net/) penggunaan animasi dalam peta.

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Ulang Kaji & Pembelajaran Kendiri

Azure Maps amat berguna untuk bekerja dengan peranti IoT.

* Kaji beberapa kegunaan dalam dokumentasi [Azure Maps di Microsoft docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Perdalam pengetahuan anda tentang pembuatan peta dan titik laluan dengan modul pembelajaran kendiri [cipta aplikasi pencarian laluan pertama anda dengan Azure Maps di Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Tugasan

[Gunakan aplikasi anda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->