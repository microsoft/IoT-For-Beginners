# Penjejakan lokasi

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

## Kuiz prakuliah

[Kuiz prakuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Pengenalan

Proses utama untuk membawa makanan daripada petani kepada pengguna melibatkan pemuatan kotak hasil pertanian ke dalam trak, kapal, kapal terbang atau kenderaan pengangkutan komersial yang lain, kemudian menghantar makanan itu ke suatu tempat — sama ada terus kepada pelanggan atau ke hab pusat atau gudang untuk diproses. Keseluruhan proses dari ladang hingga kepada pengguna ini merupakan sebahagian daripada proses yang dipanggil *rantaian bekalan*. Video di bawah daripada W. P. Carey School of Business di Arizona State University menerangkan dengan lebih lanjut tentang konsep rantaian bekalan dan cara ia diuruskan.

[![Apakah itu Pengurusan Rantaian Bekalan? Video daripada W. P. Carey School of Business di Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Klik imej di atas untuk menonton video

Penambahan peranti IoT boleh meningkatkan rantaian bekalan anda dengan ketara, membolehkan anda mengurus lokasi barang, merancang pengangkutan dan pengendalian barang dengan lebih baik, serta bertindak balas dengan lebih pantas terhadap masalah.

Apabila mengurus sekumpulan kenderaan seperti trak, mengetahui lokasi setiap kenderaan pada masa tertentu amat berguna. Kenderaan boleh dipasang dengan penderia GPS yang menghantar lokasinya kepada sistem IoT, lalu membolehkan pemilik menentukan lokasinya dengan tepat, melihat laluan yang telah dilaluinya dan mengetahui masa kenderaan itu akan tiba di destinasi. Kebanyakan kenderaan beroperasi di luar liputan Wi-Fi, jadi mereka menggunakan rangkaian selular untuk menghantar data seperti ini. Ada kalanya penderia GPS terbina dalam peranti IoT yang lebih kompleks seperti buku log elektronik. Peranti ini menjejaki tempoh trak berada dalam perjalanan bagi memastikan pemandu mematuhi undang-undang tempatan tentang waktu bekerja.

Dalam pelajaran ini, anda akan belajar cara menjejaki lokasi kenderaan menggunakan Sistem Penentududukan Global (GPS) sensor.

Dalam pelajaran ini, kita akan membincangkan:

* [Kenderaan bersambung](#connected-vehicles)
* [Koordinat geospatial](#geospatial-coordinates)
* [Sistem Penentududukan Global (GPS)](#global-positioning-systems-gps)
* [Membaca data penderia GPS](#read-gps-sensor-data)
* [Data GPS NMEA](#nmea-gps-data)
* [Menyahkod data penderia GPS](#decode-gps-sensor-data)

## Kenderaan bersambung

IoT sedang mengubah cara barangan diangkut dengan mewujudkan kumpulan *kenderaan bersambung*. Kenderaan ini bersambung dengan sistem IT pusat yang melaporkan maklumat tentang lokasinya dan data penderia yang lain. Kumpulan kenderaan bersambung memberikan pelbagai manfaat:

* Penjejakan lokasi — anda boleh menentukan lokasi kenderaan dengan tepat pada bila-bila masa, sekali gus membolehkan anda:

  * Menerima makluman apabila kenderaan hampir tiba di destinasi supaya pasukan dapat bersedia untuk memunggah barang
  * Mengesan lokasi kenderaan yang dicuri
  * Menggabungkan data lokasi dan laluan dengan maklumat kesesakan lalu lintas supaya kenderaan boleh diubah laluannya ketika dalam perjalanan
  * Mematuhi peraturan cukai. Sesetengah negara mengenakan caj kepada kenderaan berdasarkan jarak perjalanan di jalan raya awam (seperti di [New Zealand, melalui RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), jadi mengetahui sama ada kenderaan berada di jalan raya awam atau jalan persendirian memudahkan pengiraan cukai yang perlu dibayar.
  * Mengetahui lokasi untuk menghantar pasukan penyelenggaraan sekiranya berlaku kerosakan

* Telemetri pemandu — memastikan pemandu mematuhi had laju, mengambil selekoh pada kelajuan yang sesuai, membrek awal dan dengan cekap, serta memandu dengan selamat. Kenderaan bersambung juga boleh dilengkapi kamera untuk merakam insiden. Maklumat ini boleh dikaitkan dengan insurans, sekali gus memberikan kadar yang lebih rendah kepada pemandu yang baik.

* Pematuhan waktu pemandu — memastikan pemandu hanya memandu dalam tempoh yang dibenarkan oleh undang-undang, berdasarkan masa enjin dihidupkan dan dimatikan.

Manfaat-manfaat ini boleh digabungkan — contohnya, pematuhan waktu pemandu boleh digabungkan dengan penjejakan lokasi untuk mengubah laluan pemandu jika mereka tidak dapat sampai ke destinasi dalam tempoh pemanduan yang dibenarkan. Manfaat ini juga boleh digabungkan dengan telemetri khusus kenderaan yang lain, seperti data suhu daripada trak kawalan suhu, agar laluan kenderaan boleh diubah jika laluan semasa akan menyebabkan barang tidak dapat dikekalkan pada suhu yang ditetapkan.

> 🎓 Logistik ialah proses mengangkut barangan dari satu tempat ke tempat lain, contohnya dari ladang ke pasar raya melalui satu atau lebih gudang. Seorang petani membungkus tomato ke dalam kotak yang dimuatkan ke dalam trak, dihantar ke gudang pusat, kemudian dimuatkan ke dalam trak kedua yang mungkin membawa pelbagai jenis hasil pertanian untuk dihantar ke pasar raya.

Komponen teras penjejakan kenderaan ialah GPS — penderia yang boleh menentukan lokasi dengan tepat di mana-mana sahaja di Bumi. Dalam pelajaran ini, anda akan belajar menggunakan penderia GPS, bermula dengan mempelajari cara mentakrifkan lokasi di Bumi.

## Koordinat geospatial

Koordinat geospatial digunakan untuk mentakrifkan titik pada permukaan Bumi, sama seperti koordinat digunakan untuk melukis pada piksel di skrin komputer atau menentukan kedudukan jahitan dalam sulaman silang. Satu titik ditentukan dengan sepasang koordinat. Contohnya, Kampus Microsoft di Redmond, Washington, AS terletak pada 47.6423109, -122.1390293.

### Latitud dan longitud

Bumi berbentuk sfera — bulatan tiga dimensi. Oleh itu, titik ditakrifkan dengan membahagikan sfera kepada 360 darjah, sama seperti geometri bulatan. Latitud mengukur bilangan darjah dari utara ke selatan, manakala longitud mengukur bilangan darjah dari timur ke barat.

> 💁 Tiada siapa yang benar-benar mengetahui sebab asal bulatan dibahagikan kepada 360 darjah. Halaman Wikipedia tentang [sudut (darjah) darjah](https://wikipedia.org/wiki/Degree_(angle)) menerangkan beberapa sebab yang mungkin.

![Garis latitud dari 90° di Kutub Utara, 45° di pertengahan antara Kutub Utara dengan khatulistiwa, 0° di khatulistiwa, -45° di pertengahan antara khatulistiwa dengan Kutub Selatan, dan -90° di Kutub Selatan](../../../../../translated_images/ms/latitude-lines.11d8d91dfb2014a5.webp)

Latitud diukur menggunakan garis yang mengelilingi Bumi dan selari dengan khatulistiwa, lalu membahagikan Hemisfera Utara dan Hemisfera Selatan kepada 90° setiap satu. Khatulistiwa berada pada 0°, Kutub Utara pada 90° (juga dikenali sebagai 90° Utara), dan Kutub Selatan pada -90° atau 90° Selatan.

Longitud diukur berdasarkan bilangan darjah ke arah timur dan barat. Titik asal longitud 0° dipanggil *Meridian Pangkal*, dan ditakrifkan pada tahun 1884 sebagai garis dari Kutub Utara ke Kutub Selatan yang melalui [Balai Cerap Diraja British di Greenwich, England](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Garis longitud dari -180° di sebelah barat Meridian Pangkal, ke 0° pada Meridian Pangkal, hingga 180° di sebelah timur Meridian Pangkal](../../../../../translated_images/ms/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Meridian ialah garis lurus khayalan yang merentang dari Kutub Utara ke Kutub Selatan, membentuk separuh bulatan.

Untuk mengukur longitud sesuatu titik, ukur bilangan darjah mengelilingi khatulistiwa dari Meridian Pangkal ke meridian yang melalui titik itu. Longitud bermula pada -180° atau 180° Barat, melalui 0° di Meridian Pangkal, hingga 180° atau 180° Timur. 180° dan -180° merujuk titik yang sama, iaitu antimeridian atau meridian ke-180. Meridian ini terletak di sebelah bertentangan Bumi daripada Meridian Pangkal.

> 💁 Antimeridian tidak patut dikelirukan dengan Garis Tarikh Antarabangsa. Kedua-duanya terletak lebih kurang di kedudukan yang sama, tetapi Garis Tarikh Antarabangsa bukan garis lurus dan berubah-ubah untuk disesuaikan dengan sempadan geopolitik.

✅ Buat sedikit kajian: Cuba cari latitud dan longitud lokasi anda sekarang.

### Darjah, minit dan saat berbanding darjah perpuluhan

Secara tradisional, ukuran darjah latitud dan longitud dibuat menggunakan sistem nombor seksagesimal atau asas 60. Sistem nombor ini digunakan oleh orang Babylon Purba yang mula-mula mengukur dan merekod masa serta jarak. Anda mungkin menggunakan sistem seksagesimal setiap hari tanpa menyedarinya — membahagikan jam kepada 60 minit dan minit kepada 60 saat.

Longitud dan latitud diukur dalam darjah, minit dan saat; satu minit bersamaan/1/60 darjah, dan satu saat bersamaan 1//60 minit.

Contohnya, di khatulistiwa:

* 1° latitud bersamaan **111.3 kilometer**
* 1 minit latitud bersamaan 111.3/60 = **1.855 kilometer**
* 1 saat latitud bersamaan 1.855/60 = **0.031 kilometer**

Simbol untuk minit ialah tanda petik tunggal, manakala simbol untuk saat ialah tanda petik berganda. Contohnya, 2 darjah, 17 minit dan 43 saat ditulis sebagai 2°17'43". Pecahan saat ditulis dalam bentuk perpuluhan; contohnya, setengah saat ialah 0°0'0.5".

Komputer tidak menggunakan asas 60, jadi apabila data GPS digunakan dalam kebanyakan sistem komputer, koordinat ini dinyatakan sebagai darjah perpuluhan. Contohnya, 2°17'43" bersamaan 2.295277. Simbol darjah biasanya digugurkan.

Koordinat bagi sesuatu titik sentiasa diberikan sebagai `latitude, longitude`, jadi contoh Kampus Microsoft yang dinyatakan sebelum ini pada 47.6423109,-122.117198 mempunyai:

* Latitud 47.6423109 (47.6423109 darjah ke utara khatulistiwa)
* Longitud -122.1390293 (122.1390293 darjah ke barat Meridian Pangkal).

![Kampus Microsoft pada 47.6423109,-122.117198](../../../../../translated_images/ms/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Sistem Penentududukan Global (GPS)

Sistem GPS menggunakan berbilang satelit yang mengorbit Bumi untuk menentukan lokasi anda. Anda mungkin pernah menggunakan sistem GPS tanpa menyedarinya — untuk mencari lokasi anda pada aplikasi peta di telefon, seperti Apple Maps atau Google Maps; untuk melihat lokasi kenderaan anda dalam aplikasi e-hailing seperti Uber atau Lyft; atau semasa menggunakan navigasi satelit (navigasi satelit) di dalam kereta anda.

> 🎓 Satelit dalam sistem 'navigasi satelit' ialah satelit GPS!

Sistem GPS berfungsi dengan menggunakan sejumlah satelit yang menghantar isyarat bersama-sama kedudukan semasa setiap satelit dan cap masa yang tepat. Isyarat ini dihantar melalui gelombang radio dan dikesan oleh antena dalam penderia GPS. Penderia GPS akan mengesan isyarat ini dan menggunakan masa semasa untuk mengukur tempoh yang diambil oleh isyarat untuk sampai dari satelit ke penderia. Oleh sebab kelajuan gelombang radio adalah tetap, penderia GPS boleh menggunakan cap masa yang dihantar untuk mengira jarak antara penderia dengan satelit. Dengan menggabungkan data daripada sekurang-kurangnya 3 satelit dengan kedudukan yang dihantar, penderia GPS dapat menentukan lokasinya dengan tepat di Bumi.

> 💁 Penderia GPS memerlukan antena untuk mengesan gelombang radio. Antena yang terbina dalam trak dan kereta dengan GPS terbina dalam diletakkan untuk mendapatkan isyarat yang baik, biasanya pada cermin depan atau bumbung. Jika anda menggunakan sistem GPS berasingan seperti telefon pintar atau peranti IoT, pastikan antena yang terbina dalam sistem GPS atau telefon mempunyai pandangan langit yang jelas, misalnya dengan memasangnya pada cermin depan.

![Dengan mengetahui jarak dari penderia ke berbilang satelit, lokasi dapat dikira](../../../../../translated_images/ms/gps-satellites.04acf1148fe25fbf.webp)

Satelit GPS mengelilingi Bumi dan tidak berada pada titik tetap di atas penderia, jadi data lokasi merangkumi altitud dari aras laut serta latitud dan longitud.

GPS dahulunya mempunyai batasan ketepatan yang dikuatkuasakan oleh tentera AS, dengan ketepatan dihadkan kepada kira-kira 5 meter. Batasan ini ditarik balik pada tahun 2000, membolehkan ketepatan 30 sentimeter. Ketepatan ini tidak sentiasa dapat dicapai disebabkan gangguan pada isyarat.

✅ Jika anda mempunyai telefon pintar, buka aplikasi peta dan lihat sejauh mana ketepatan lokasi anda. Telefon anda mungkin memerlukan sedikit masa untuk mengesan berbilang satelit agar lokasi yang lebih tepat dapat diperoleh.

> 💁 Satelit mempunyai jam atom yang amat tepat, tetapi jam itu tersasar sebanyak 38 mikrosaat (0.0000038 saat) sehari berbanding jam atom di Bumi. Hal ini berlaku kerana masa menjadi perlahan apabila kelajuan meningkat, seperti yang diramalkan oleh teori kerelatifan khas dan umum Einstein — satelit bergerak lebih pantas daripada putaran Bumi. Kesan hanyutan ini telah digunakan untuk membuktikan ramalan teori kerelatifan khas dan umum, dan perlu diambil kira dalam reka bentuk sistem GPS. Masa benar-benar berlalu dengan lebih perlahan pada satelit GPS.

Sistem GPS telah dibangunkan dan dilancarkan oleh beberapa negara dan kesatuan politik, termasuk AS, Rusia, Jepun, India, EU dan China. Penderia GPS moden boleh bersambung dengan kebanyakan sistem ini untuk mendapatkan penentuan lokasi yang lebih pantas dan tepat.

> 🎓 Kumpulan satelit dalam setiap sistem yang dilancarkan dikenali sebagai konstelasi.

## Membaca data penderia GPS

Kebanyakan penderia GPS menghantar data GPS melalui UART.

> ⚠️ UART telah dibincangkan dalam [projek 2, pelajaran 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Rujuk semula pelajaran itu jika perlu.

Anda boleh menggunakan penderia GPS pada peranti IoT anda untuk mendapatkan data GPS.

### Tugasan — sambungkan penderia GPS dan baca data GPS

Ikuti panduan yang berkaitan untuk membaca data GPS menggunakan peranti IoT anda:

* [Arduino — Wio Terminal](wio-terminal-gps-sensor.md)
* [Komputer papan tunggal — Raspberry Pi](pi-gps-sensor.md)
* [Komputer papan tunggal — peranti maya](virtual-device-gps-sensor.md)

## Data GPS NMEA

Apabila anda menjalankan kod anda, anda mungkin melihat output yang kelihatan seperti tulisan yang tidak bermakna. Sebenarnya, ini ialah data GPS standard dan setiap bahagiannya mempunyai makna.

Penderia GPS mengeluarkan data menggunakan mesej NMEA, mengikut piawaian NMEA 0183. NMEA ialah akronim bagi [Persatuan Elektronik Marin Kebangsaan](https://www.nmea.org), sebuah organisasi perdagangan yang berpangkalan di AS dan menetapkan piawaian komunikasi antara peralatan elektronik marin.

> 💁 Piawaian ini bersifat proprietari dan dijual pada harga sekurang-kurangnya US$2,000, tetapi maklumat yang mencukupi tentangnya tersedia dalam domain awam sehingga kebanyakan piawaian ini telah direkayasa balik dan boleh digunakan dalam kod sumber terbuka serta kod bukan komersial yang lain.

Mesej ini berasaskan teks. Setiap mesej terdiri daripada satu *ayat* yang bermula dengan satu `$` aksara, diikuti 2 aksara untuk menunjukkan sumber mesej (cth. GP untuk sistem GPS AS, GN untuk GLONASS, sistem GPS Rusia), dan 3 aksara untuk menunjukkan jenis mesej. Baki mesej terdiri daripada medan yang dipisahkan dengan koma dan diakhiri dengan aksara baris baharu.

Antara jenis mesej yang boleh diterima ialah:

| Jenis | Perihalan |
| ---- | ----------- |
| GGA | Data penentuan kedudukan GPS, termasuk latitud, longitud dan altitud penderia GPS, serta bilangan satelit yang berada dalam pandangan untuk mengira penentuan kedudukan ini. |
| ZDA | Tarikh dan masa semasa, termasuk zon waktu tempatan |
| GSV | Butiran satelit yang berada dalam pandangan - ditakrifkan sebagai satelit yang isyaratnya dapat dikesan oleh penderia GPS |

> 💁 Data GPS merangkumi cap masa, jadi peranti IoT anda boleh mendapatkan masa daripada penderia GPS jika perlu, dan bukannya bergantung pada pelayan NTP atau jam masa nyata dalaman.

Mesej GGA menyertakan lokasi semasa menggunakan format `(dd)dmm.mmmm` tersebut, bersama satu aksara untuk menunjukkan arah. Format `d` tersebut menyatakan darjah, manakala `m` ialah minit, dengan saat dinyatakan sebagai perpuluhan minit. Contohnya, 2°17'43" akan menjadi 217.716666667 - 2 darjah, 17.716666667 minit.

Aksara arah boleh berupa `N` atau `S` untuk latitud bagi menunjukkan utara atau selatan, dan `E` atau `W` untuk longitud bagi menunjukkan timur atau barat. Contohnya, latitud 2°17'43" akan mempunyai aksara arah `N`, manakala -2°17'43" akan mempunyai aksara arah `S`.

Sebagai contoh - ayat NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Bahagian latitud ialah `4738.538654,N`, yang ditukarkan kepada 47.6423109 dalam darjah perpuluhan. `4738.538654` ialah 47.6423109, dan arahnya ialah `N` (utara), jadi latitudnya positif.

* Bahagian longitud ialah `12208.341758,W`, yang ditukarkan kepada -122.1390293 dalam darjah perpuluhan. `12208.341758` ialah 122.1390293°, dan arahnya ialah `W` (barat), jadi longitudnya negatif.

## Nyahkod data penderia GPS

Daripada menggunakan data NMEA mentah, lebih baik nyahkodkannya kepada format yang lebih berguna. Terdapat beberapa pustaka sumber terbuka yang boleh membantu anda mengekstrak data berguna daripada mesej NMEA mentah.

### Tugasan - nyahkod data penderia GPS

Ikuti panduan yang berkaitan untuk menyahkod data penderia GPS menggunakan peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-gps-decode.md)

---

## 🚀 Cabaran

Tulis penyahkod NMEA anda sendiri! Daripada bergantung pada pustaka pihak ketiga untuk menyahkod ayat NMEA, bolehkah anda menulis penyahkod sendiri untuk mengekstrak latitud dan longitud daripada ayat NMEA?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Ulang kaji & Pembelajaran Kendiri

* Baca lebih lanjut tentang Koordinat Geospatial di [halaman Sistem koordinat geografi di Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Ketahui lebih lanjut tentang Meridian Perdana pada jasad samawi selain Bumi di [halaman Meridian Perdana di Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Kaji pelbagai sistem GPS yang digunakan oleh kerajaan dan kesatuan politik di seluruh dunia seperti EU, Jepun, Rusia, India dan AS.

## Tugasan

[Kaji data GPS yang lain](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->