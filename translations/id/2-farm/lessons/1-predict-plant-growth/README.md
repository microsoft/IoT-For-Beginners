# Memprediksi pertumbuhan tanaman dengan IoT

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-5.42b234299279d263.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Pendahuluan

Tanaman membutuhkan beberapa hal untuk tumbuh—air, karbon dioksida, nutrisi, cahaya, dan panas. Dalam pelajaran ini, Anda akan mempelajari cara menghitung laju pertumbuhan dan kematangan tanaman dengan mengukur suhu udara.

Dalam pelajaran ini kita akan membahas:

* [Pertanian digital](#digital-agriculture)
* [Mengapa suhu penting dalam bertani?](#why-is-temperature-important-when-farming)
* [Mengukur suhu lingkungan](#measure-ambient-temperature)
* [Hari derajat pertumbuhan (GDD)](#growing-degree-days)
* [Menghitung GDD menggunakan data sensor suhu](#calculate-gdd-using-temperature-sensor-data)

## Pertanian digital

Pertanian digital mengubah cara kita bertani dengan menggunakan alat untuk mengumpulkan, menyimpan, dan menganalisis data pertanian. Saat ini kita berada dalam periode yang disebut 'Revolusi Industri Keempat' oleh Forum Ekonomi Dunia, dan berkembangnya pertanian digital disebut sebagai 'Revolusi Pertanian Keempat', atau 'Pertanian 4.0'.

> 🎓 Istilah Pertanian Digital juga mencakup seluruh 'rantai nilai pertanian', yaitu seluruh perjalanan dari ladang hingga meja makan. Ini mencakup pelacakan kualitas hasil panen selama pengiriman dan pemrosesan makanan, sistem pergudangan dan e-commerce, bahkan aplikasi penyewaan traktor!

Perubahan ini memungkinkan petani meningkatkan hasil panen, menggunakan lebih sedikit pupuk dan pestisida, serta menghemat penggunaan air. Meskipun terutama digunakan di negara-negara yang lebih makmur, harga sensor dan perangkat lainnya perlahan turun sehingga semakin mudah dijangkau di negara berkembang.

Beberapa teknik yang dimungkinkan oleh pertanian digital adalah:

* Pengukuran suhu - mengukur suhu memungkinkan petani memprediksi pertumbuhan dan kematangan tanaman.
* Penyiraman otomatis - mengukur kelembapan tanah dan menyalakan sistem irigasi saat tanah terlalu kering, alih-alih menyiram berdasarkan jadwal. Penyiraman terjadwal dapat menyebabkan tanaman kekurangan air selama periode panas dan kering, atau kelebihan air saat hujan. Dengan menyiram hanya saat tanah membutuhkannya, petani dapat mengoptimalkan penggunaan air.
* Pengendalian hama - petani dapat menggunakan kamera pada robot otomatis atau drone untuk memeriksa hama, lalu mengaplikasikan pestisida hanya di area yang diperlukan. Dengan demikian, penggunaan pestisida berkurang dan aliran pestisida ke sumber air setempat dapat diminimalkan.

✅ Lakukan riset. Teknik lain apa yang digunakan untuk meningkatkan hasil pertanian?

> 🎓 Istilah 'Pertanian Presisi' digunakan untuk menjelaskan pengamatan, pengukuran, dan penanganan tanaman per bidang, atau bahkan pada bagian-bagian bidang tertentu. Ini mencakup pengukuran tingkat air, nutrisi, dan hama, serta penanganan yang tepat, misalnya hanya menyiram sebagian kecil ladang.

## Mengapa suhu penting dalam bertani?

Saat mempelajari tanaman, kebanyakan siswa diajarkan tentang pentingnya air, cahaya, karbon dioksida (CO<sub>2</sub>) dan nutrisi. Tanaman juga membutuhkan kehangatan untuk tumbuh—itulah sebabnya tanaman bermekaran pada musim semi saat suhu meningkat, mengapa bunga snowdrop atau daffodil dapat tumbuh lebih awal setelah periode hangat yang singkat, dan mengapa rumah kaca berpemanas dan rumah kaca sangat baik untuk membantu tanaman tumbuh.

> 🎓 Rumah kaca berpemanas dan rumah kaca memiliki fungsi serupa, tetapi dengan perbedaan penting. Rumah kaca berpemanas menggunakan pemanas buatan dan memungkinkan petani mengendalikan suhu dengan lebih akurat, sedangkan rumah kaca mengandalkan matahari untuk menghangatkan dan biasanya hanya menggunakan jendela atau bukaan lain untuk mengeluarkan panas.

Tanaman memiliki suhu dasar atau minimum, suhu optimal, dan suhu maksimum, yang semuanya didasarkan pada suhu rata-rata harian.

* Suhu dasar - ini adalah suhu rata-rata harian minimum yang diperlukan agar tanaman tumbuh.
* Suhu optimal - ini adalah suhu rata-rata harian terbaik untuk memperoleh pertumbuhan maksimal.
* Suhu maksimum - ini adalah suhu tertinggi yang dapat ditahan tanaman. Di atas suhu ini, tanaman akan menghentikan pertumbuhannya untuk menghemat air dan tetap hidup.

> 💁 Ini adalah suhu rata-rata yang dihitung dari suhu siang dan malam. Tanaman juga membutuhkan suhu yang berbeda pada siang dan malam hari agar dapat berfotosintesis dengan lebih efisien dan menghemat energi pada malam hari.

Setiap spesies tanaman memiliki nilai suhu dasar, optimal, dan maksimum yang berbeda. Itulah sebabnya beberapa tanaman tumbuh subur di negara yang panas, sedangkan yang lainnya di negara yang lebih dingin.

✅ Lakukan riset. Cari tahu apakah Anda dapat menemukan suhu dasar untuk tanaman apa pun yang ada di kebun, sekolah, atau taman setempat.

![Grafik yang menunjukkan laju pertumbuhan meningkat seiring naiknya suhu, lalu menurun saat suhu terlalu tinggi](../../../../../translated_images/id/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Grafik di atas menunjukkan contoh grafik laju pertumbuhan terhadap suhu. Hingga mencapai suhu dasar, tidak ada pertumbuhan. Laju pertumbuhan meningkat hingga suhu optimal, lalu menurun setelah mencapai puncaknya. Pada suhu maksimum, pertumbuhan berhenti.

Bentuk grafik ini berbeda-beda untuk setiap spesies tanaman. Beberapa tanaman mengalami penurunan yang lebih tajam di atas suhu optimal, sedangkan yang lain mengalami peningkatan yang lebih lambat dari suhu dasar hingga suhu optimal.

> 💁 Agar tanaman tumbuh sebaik mungkin, petani perlu mengetahui ketiga nilai suhu tersebut dan memahami bentuk grafik untuk tanaman yang mereka tanam.

Jika petani dapat mengendalikan suhu, misalnya di rumah kaca berpemanas komersial, mereka dapat menyesuaikannya agar optimal bagi tanaman. Misalnya, rumah kaca berpemanas komersial yang menanam tomat akan mengatur suhu sekitar 25°C pada siang hari dan 20°C pada malam hari untuk memperoleh pertumbuhan tercepat.

> 🍅 Dengan menggabungkan suhu ini dengan lampu buatan, pupuk, dan kadar CO<sub>2</sub> ₂, petani komersial dapat menanam dan memanen sepanjang tahun.

## Mengukur suhu lingkungan

Sensor suhu dapat digunakan dengan perangkat IoT untuk mengukur suhu lingkungan.

### Tugas - mengukur suhu

Ikuti panduan yang sesuai untuk memantau suhu menggunakan perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Komputer papan tunggal - Raspberry Pi](pi-temp.md)
* [Komputer papan tunggal - perangkat virtual](virtual-device-temp.md)

## Hari derajat pertumbuhan

Hari derajat pertumbuhan (juga dikenal sebagai satuan derajat pertumbuhan) adalah cara untuk mengukur pertumbuhan tanaman berdasarkan suhu. Dengan asumsi tanaman mendapat cukup air, nutrisi, dan CO<sub>2</sub>, suhu menentukan laju pertumbuhan.

Hari derajat pertumbuhan, atau GDD, dihitung setiap hari sebagai suhu rata-rata dalam Celsius untuk satu hari, dikurangi suhu dasar tanaman. Setiap tanaman memerlukan jumlah GDD tertentu untuk tumbuh, berbunga, atau menghasilkan dan mematangkan panen. Semakin banyak GDD setiap hari, semakin cepat tanaman tumbuh.

> 🇺🇸 Bagi warga Amerika, hari derajat pertumbuhan juga dapat dihitung menggunakan Fahrenheit. 5 GDD<sup>C</sup> (hari derajat pertumbuhan dalam Celsius) setara dengan 9 GDD<sup>F</sup> (hari derajat pertumbuhan dalam Fahrenheit).

Rumus lengkap GDD agak rumit, tetapi ada persamaan sederhana yang sering digunakan sebagai perkiraan yang cukup baik:

![GDD = T maks + T min dibagi 2, lalu dikurangi T dasar](../../../../../translated_images/id/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - ini adalah jumlah hari derajat pertumbuhan
* **T<sub>maks</sub>** - ini adalah suhu maksimum harian dalam derajat Celsius
* **T<sub>min</sub>** - ini adalah suhu minimum harian dalam derajat Celsius
* **T<sub>dasar</sub>** - ini adalah suhu dasar tanaman dalam derajat Celsius

> 💁 Ada beberapa variasi yang menangani T<sub>maks</sub> di atas 30°C atau T<sub>min</sub> di bawah T<sub>dasar</sub>, tetapi untuk saat ini kita akan mengabaikannya.

### Contoh - jagung/Jagung 🌽

Tergantung varietasnya, jagung (atau maize) membutuhkan antara 800 dan 2.700 GDD untuk matang, dengan suhu dasar 10°C.

Pada hari pertama saat suhu melebihi suhu dasar, suhu berikut diukur:

| Pengukuran | Suhu °C |
| :---------- | :-----: |
| Maksimum     | 16      |
| Minimum     | 12      |

Memasukkan angka-angka ini ke dalam perhitungan:

* T<sub>maks</sub> = 16
* T<sub>min</sub> = 12
* T<sub>dasar</sub> = 10

Hasil perhitungannya adalah:

![GDD = 16 + 12 dibagi 2, lalu dikurangi 10, sehingga hasilnya 4](../../../../../translated_images/id/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Jagung memperoleh 4 GDD pada hari itu. Dengan asumsi varietas jagung tersebut membutuhkan 800 hari GDD untuk matang, masih diperlukan 796 GDD lagi hingga matang.

✅ Lakukan riset. Cari tahu apakah Anda dapat menemukan jumlah GDD yang diperlukan agar tanaman apa pun yang ada di kebun, sekolah, atau taman setempat matang atau menghasilkan panen.

## Menghitung GDD menggunakan data sensor suhu

Tanaman tidak tumbuh berdasarkan tanggal yang pasti—misalnya, Anda tidak dapat menanam benih dan mengetahui bahwa tanaman itu akan berbuah tepat 100 hari kemudian. Sebagai gantinya, sebagai petani Anda dapat memperkirakan berapa lama tanaman akan tumbuh, lalu memeriksanya setiap hari untuk mengetahui kapan tanaman siap dipanen.

Hal ini berdampak besar pada kebutuhan tenaga kerja di pertanian berskala besar dan berisiko membuat petani melewatkan panen yang matang lebih awal dari perkiraan. Dengan mengukur suhu, petani dapat menghitung GDD yang telah diterima tanaman sehingga mereka hanya perlu memeriksa tanaman saat waktu kematangannya sudah dekat.

Dengan mengumpulkan data suhu menggunakan perangkat IoT, petani dapat menerima pemberitahuan secara otomatis saat tanaman hampir matang. Arsitektur yang umum digunakan adalah perangkat IoT mengukur suhu, lalu mengirimkan data telemetri ini melalui Internet menggunakan sesuatu seperti MQTT. Kode server kemudian menerima data ini dan menyimpannya di suatu tempat, misalnya dalam basis data. Dengan demikian, data tersebut dapat dianalisis kemudian, misalnya melalui tugas malam hari untuk menghitung GDD hari itu, menjumlahkan GDD setiap tanaman hingga saat ini, dan memberikan peringatan jika tanaman hampir matang.

![Data telemetri dikirim ke server lalu disimpan ke basis data](../../../../../translated_images/id/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Kode server juga dapat menambahkan informasi tambahan ke data tersebut. Misalnya, perangkat IoT dapat mengirimkan pengenal untuk menunjukkan perangkat yang digunakan, lalu kode server dapat menggunakannya untuk mencari lokasi perangkat dan mengetahui tanaman apa yang dipantaunya. Kode tersebut juga dapat menambahkan data dasar seperti waktu saat ini, karena beberapa perangkat IoT tidak memiliki perangkat keras yang diperlukan untuk melacak waktu secara akurat, atau memerlukan kode tambahan untuk membaca waktu saat ini melalui Internet.

✅ Menurut Anda, mengapa suhu di setiap ladang mungkin berbeda?

### Tugas - mengirimkan informasi suhu

Ikuti panduan yang sesuai untuk mengirimkan data suhu melalui MQTT menggunakan perangkat IoT Anda agar data tersebut dapat dianalisis kemudian:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-temp-publish.md)

### Tugas - menangkap dan menyimpan informasi suhu

Setelah perangkat IoT mengirimkan telemetri, kode server dapat dibuat untuk berlangganan data ini dan menyimpannya. Alih-alih menyimpannya ke basis data, kode server akan menyimpannya ke file Comma Separated Values (CSV) file. File CSV menyimpan data sebagai baris nilai dalam bentuk teks, dengan setiap nilai dipisahkan koma dan setiap rekaman berada di baris baru. File ini merupakan cara yang praktis, mudah dibaca manusia, dan didukung secara luas untuk menyimpan data sebagai berkas.

File CSV akan memiliki dua kolom - *tanggal* dan *suhu*. Kolom *tanggal* diisi dengan tanggal dan waktu saat pesan diterima oleh server, sedangkan kolom *suhu* diisi dari pesan telemetri.

1. Ulangi langkah-langkah dalam pelajaran 4 untuk membuat kode server yang berlangganan telemetri. Anda tidak perlu menambahkan kode untuk mengirimkan perintah.

    Langkah-langkahnya adalah:

    * Mengonfigurasi dan mengaktifkan Lingkungan Virtual Python

    * Memasang paket pip paho-mqtt

    * Menulis kode untuk mendengarkan pesan MQTT yang dikirimkan pada topik telemetri

      > ⚠️ Jika perlu, Anda dapat merujuk ke [petunjuk dalam pelajaran 4 untuk membuat aplikasi Python yang menerima telemetri](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Beri nama folder untuk proyek ini `temperature-sensor-server`.

1. Pastikan `client_name` mencerminkan proyek ini:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Tambahkan impor berikut di bagian atas berkas, di bawah impor yang sudah ada:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Ini mengimpor pustaka untuk membaca berkas, pustaka untuk berinteraksi dengan berkas CSV, dan pustaka untuk membantu menangani tanggal dan waktu.

1. Tambahkan kode berikut sebelum fungsi `handle_telemetry` :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Kode ini mendeklarasikan beberapa konstanta untuk nama berkas yang akan ditulis dan nama header kolom untuk berkas CSV. Baris pertama berkas CSV biasanya berisi header kolom yang dipisahkan koma.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Tambahkan kode berikut di akhir `handle_telemetry` fungsi:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Kode ini membuka file CSV, lalu menambahkan baris baru di bagian akhir. Baris tersebut berisi tanggal dan waktu saat ini dalam format yang mudah dibaca manusia, diikuti suhu yang diterima dari perangkat IoT. Data disimpan dalam [format ISO 8601](https://wikipedia.org/wiki/ISO_8601) dengan zona waktu, tetapi tanpa mikrodetik.

1. Jalankan kode ini dengan cara yang sama seperti sebelumnya, pastikan perangkat IoT Anda mengirimkan data. File CSV bernama `temperature.csv` akan dibuat di folder yang sama. Jika Anda membukanya, Anda akan melihat tanggal/waktu dan pengukuran suhu:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Jalankan kode ini selama beberapa waktu untuk mengumpulkan data. Idealnya, jalankan selama satu hari penuh agar mendapatkan cukup data untuk penghitungan GDD.

    > 💁 Jika Anda menggunakan Virtual IoT Device, pilih kotak centang acak dan atur rentang agar suhu yang sama tidak diperoleh setiap kali nilai suhu dikembalikan.
    ![Pilih kotak centang acak dan atur rentang](../../../../../translated_images/id/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Jika Anda ingin menjalankan ini selama satu hari penuh, pastikan komputer yang menjalankan kode server Anda tidak masuk ke mode tidur, baik dengan mengubah pengaturan daya atau menjalankan sesuatu seperti [skrip Python ini untuk menjaga sistem tetap aktif](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Anda dapat menemukan kode ini di folder [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Tugas - menghitung GDD menggunakan data yang tersimpan

Setelah server mengumpulkan data suhu, GDD untuk suatu tanaman dapat dihitung.

Langkah-langkah untuk melakukannya secara manual adalah:

1. Cari suhu dasar tanaman tersebut. Sebagai contoh, suhu dasar stroberi adalah 10°C.

1. Dari `temperature.csv`, cari suhu tertinggi dan terendah untuk hari tersebut

1. Gunakan penghitungan GDD yang dijelaskan sebelumnya untuk menghitung GDD

Sebagai contoh, jika suhu tertinggi hari itu adalah 25°C dan suhu terendahnya 12°C:

![GDD = 25 ditambah 12, lalu dibagi 2, kemudian kurangi hasilnya dengan 10 sehingga diperoleh 8,5](../../../../../translated_images/id/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Dengan demikian, stroberi telah menerima **8.5** GDD. Stroberi membutuhkan sekitar 250 GDD untuk berbuah, jadi masih perlu waktu cukup lama.

---

## 🚀 Tantangan

Tanaman membutuhkan lebih dari sekadar panas untuk tumbuh. Apa lagi yang dibutuhkan?

Untuk hal-hal tersebut, cari tahu apakah ada sensor yang dapat mengukurnya. Bagaimana dengan aktuator untuk mengendalikan tingkatnya? Bagaimana Anda akan merangkai satu atau lebih perangkat IoT untuk mengoptimalkan pertumbuhan tanaman?

## Kuis pascakuliahan

[Kuis pascakuliahan](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Tinjauan & Belajar Mandiri

* Baca lebih lanjut tentang pertanian digital di [halaman Wikipedia Pertanian Digital](https://wikipedia.org/wiki/Digital_agriculture). Baca juga lebih lanjut tentang pertanian presisi di [halaman Wikipedia Pertanian Presisi](https://wikipedia.org/wiki/Precision_agriculture).
* Penghitungan hari derajat tumbuh secara lengkap lebih rumit daripada versi sederhana yang diberikan di sini. Baca lebih lanjut tentang persamaan yang lebih rumit dan cara menangani suhu di bawah batas dasar di [halaman Wikipedia Growing Degree Day](https://wikipedia.org/wiki/Growing_degree-day).
* Makanan mungkin akan langka di masa depan meskipun kita masih menggunakan metode pertanian yang sama. Pelajari lebih lanjut tentang teknik pertanian berteknologi tinggi dalam [video Hi-Tech Farms of Future di YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Tugas

[Visualisasikan data GDD menggunakan Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->