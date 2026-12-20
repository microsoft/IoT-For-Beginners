# Ramalkan pertumbuhan tanaman dengan IoT

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-5.42b234299279d263.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Pengenalan

Tumbuhan memerlukan beberapa perkara untuk tumbuh — air, karbon dioksida, nutrien, cahaya dan haba. Dalam pelajaran ini, anda akan belajar cara mengira kadar pertumbuhan dan kematangan tumbuhan dengan mengukur suhu udara.

Dalam pelajaran ini, kita akan membincangkan:

* [Pertanian digital](#digital-agriculture)
* [Mengapakah suhu penting dalam pertanian?](#why-is-temperature-important-when-farming)
* [Mengukur suhu persekitaran](#measure-ambient-temperature)
* [Hari darjah pertumbuhan (GDD)](#growing-degree-days)
* [Mengira GDD menggunakan data penderia suhu](#calculate-gdd-using-temperature-sensor-data)

## Pertanian digital

Pertanian digital mengubah cara kita bertani dengan menggunakan alat untuk mengumpul, menyimpan dan menganalisis data pertanian. Kita kini berada dalam tempoh yang digambarkan oleh Forum Ekonomi Dunia sebagai 'Revolusi Perindustrian Keempat', dan kebangkitan pertanian digital dilabelkan sebagai 'Revolusi Pertanian Keempat', atau 'Pertanian 4.0'.

> 🎓 Istilah Pertanian Digital turut merangkumi keseluruhan 'rantaian nilai pertanian', iaitu perjalanan lengkap dari ladang ke meja makan. Ini termasuk menjejaki kualiti hasil pertanian semasa makanan dihantar dan diproses, sistem gudang dan e-dagang, malah aplikasi penyewaan traktor!

Perubahan ini membolehkan petani meningkatkan hasil, menggunakan kurang baja dan racun perosak serta mengurus penggunaan air dengan lebih cekap. Walaupun penggunaan utamanya di negara yang lebih kaya, harga penderia dan peranti lain semakin menurun, menjadikannya lebih mudah diakses di negara membangun.

Antara teknik yang dimungkinkan oleh pertanian digital ialah:

* Pengukuran suhu — mengukur suhu membolehkan petani meramalkan pertumbuhan dan kematangan tumbuhan.
* Penyiraman automatik — mengukur kelembapan tanah dan menghidupkan sistem pengairan apabila tanah terlalu kering, bukannya menyiram mengikut masa. Penyiraman mengikut masa boleh menyebabkan tanaman kekurangan air semasa cuaca panas dan kering, atau terlebih air ketika hujan. Dengan menyiram hanya apabila tanah memerlukannya, petani dapat mengoptimumkan penggunaan air.
* Kawalan perosak — petani boleh menggunakan kamera pada robot automatik atau dron untuk memeriksa perosak, kemudian menyembur racun perosak hanya di kawasan yang memerlukannya. Ini mengurangkan jumlah racun perosak yang digunakan dan mengurangkan aliran racun perosak ke dalam bekalan air setempat.

✅ Buat sedikit penyelidikan. Apakah teknik lain yang digunakan untuk meningkatkan hasil pertanian?

> 🎓 Istilah 'Pertanian Tepat' digunakan untuk mentakrifkan pemerhatian, pengukuran dan tindak balas terhadap tanaman berdasarkan setiap petak ladang, malah bahagian tertentu dalam sesuatu petak. Ini termasuk mengukur paras air, nutrien dan perosak serta memberikan tindak balas dengan tepat, seperti menyiram hanya sebahagian kecil daripada petak ladang.

## Mengapakah suhu penting dalam pertanian?

Apabila mempelajari tentang tumbuhan, kebanyakan pelajar diajar tentang kepentingan air, cahaya, karbon dioksida (CO<sub>2</sub>) dan nutrien. Tumbuhan juga memerlukan kehangatan untuk tumbuh — sebab itulah tumbuhan berbunga pada musim bunga apabila suhu meningkat, sebab snowdrop atau daffodil boleh bercambah lebih awal selepas tempoh panas yang singkat, dan sebab rumah panas serta rumah hijau sangat sesuai untuk membantu tumbuhan tumbuh.

> 🎓 Rumah panas dan rumah hijau mempunyai fungsi yang serupa, tetapi terdapat satu perbezaan penting. Rumah panas dipanaskan secara buatan dan membolehkan petani mengawal suhu dengan lebih tepat. Rumah hijau pula bergantung pada matahari untuk mendapatkan kehangatan dan biasanya hanya menggunakan tingkap atau bukaan lain untuk melepaskan haba.

Tumbuhan mempunyai suhu asas atau minimum, suhu optimum dan suhu maksimum, yang semuanya berdasarkan purata suhu harian.

* Suhu asas — ini ialah purata suhu harian minimum yang diperlukan untuk tumbuhan tumbuh.
* Suhu optimum — ini ialah purata suhu harian terbaik untuk mendapatkan pertumbuhan paling banyak.
* Suhu maksimum — ini ialah suhu maksimum yang boleh ditahan oleh tumbuhan. Apabila suhu melebihi nilai ini, tumbuhan akan menghentikan pertumbuhannya untuk cuba menjimatkan air dan terus hidup.

> 💁 Ini ialah suhu purata yang dipuratakan daripada suhu siang dan malam. Tumbuhan juga memerlukan suhu yang berbeza pada waktu siang dan malam untuk membantu fotosintesis dengan lebih cekap serta menjimatkan tenaga pada waktu malam.

Setiap spesies tumbuhan mempunyai nilai suhu asas, optimum dan maksimum yang berbeza. Sebab itulah sesetengah tumbuhan tumbuh subur di negara panas, manakala yang lain tumbuh subur di negara lebih sejuk.

✅ Buat sedikit penyelidikan. Bagi mana-mana tumbuhan yang ada di taman, sekolah atau taman awam setempat anda, cuba cari suhu asasnya.

![Graf yang menunjukkan kadar pertumbuhan meningkat apabila suhu meningkat, kemudian menurun apabila suhu terlalu tinggi](../../../../../translated_images/ms/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Graf di atas menunjukkan contoh graf kadar pertumbuhan berbanding suhu. Tiada pertumbuhan sehingga suhu asas dicapai. Kadar pertumbuhan meningkat sehingga suhu optimum, kemudian menurun selepas mencapai puncak ini. Pada suhu maksimum, pertumbuhan terhenti.

Bentuk graf ini berbeza-beza mengikut spesies tumbuhan. Sesetengahnya menunjukkan penurunan yang lebih mendadak apabila suhu melebihi suhu optimum, manakala sesetengahnya meningkat dengan lebih perlahan daripada suhu asas hingga suhu optimum.

> 💁 Untuk mendapatkan pertumbuhan terbaik, petani perlu mengetahui ketiga-tiga nilai suhu tersebut dan memahami bentuk graf bagi tumbuhan yang ditanam.

Jika petani dapat mengawal suhu, contohnya di rumah panas komersial, mereka boleh mengoptimumkan keadaan untuk tanaman mereka. Sebagai contoh, rumah panas komersial yang menanam tomato akan menetapkan suhu sekitar 25°C pada waktu siang dan 20°C pada waktu malam untuk mendapatkan pertumbuhan terpantas.

> 🍅 Dengan menggabungkan suhu ini dengan lampu buatan, baja dan paras CO<sub>2</sub> , penanam komersial boleh menanam dan menuai sepanjang tahun.

## Mengukur suhu persekitaran

Penderia suhu boleh digunakan bersama peranti IoT untuk mengukur suhu persekitaran.

### Tugasan — ukur suhu

Ikuti panduan yang berkaitan untuk memantau suhu menggunakan peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Komputer papan tunggal - Raspberry Pi](pi-temp.md)
* [Komputer papan tunggal - peranti maya](virtual-device-temp.md)

## Hari darjah pertumbuhan

Hari darjah pertumbuhan (juga dikenali sebagai unit darjah pertumbuhan) ialah cara mengukur pertumbuhan tumbuhan berdasarkan suhu. Dengan mengandaikan tumbuhan mendapat air, nutrien dan CO<sub>2</sub>, suhu menentukan kadar pertumbuhannya.

Hari darjah pertumbuhan, atau GDD, dikira bagi setiap hari sebagai purata suhu dalam Celsius untuk hari yang melebihi suhu asas tumbuhan. Setiap tumbuhan memerlukan jumlah GDD tertentu untuk tumbuh, berbunga atau mengeluarkan hasil dan mematangkan tanaman. Lebih banyak GDD setiap hari, lebih cepat tumbuhan itu tumbuh.

> 🇺🇸 Bagi warga Amerika, hari darjah pertumbuhan juga boleh dikira menggunakan Fahrenheit. 5 GDD<sup>C</sup> (hari darjah pertumbuhan dalam Celsius) bersamaan dengan 9 GDD<sup>F</sup> (hari darjah pertumbuhan dalam Fahrenheit).

Formula lengkap untuk GDD agak rumit, tetapi terdapat persamaan ringkas yang sering digunakan sebagai anggaran yang baik:

![GDD = T max + T min dibahagi 2, kemudian ditolak T base](../../../../../translated_images/ms/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - ini ialah bilangan hari darjah pertumbuhan
* **T<sub>maks</sub>** - ini ialah suhu maksimum harian dalam darjah Celsius
* **T<sub>min</sub>** - ini ialah suhu minimum harian dalam darjah Celsius
* **T<sub>asas</sub>** - ini ialah suhu asas tumbuhan dalam darjah Celsius

> 💁 Terdapat variasi yang mengambil kira T<sub>maks</sub> melebihi 30°C atau T<sub>min</sub> di bawah T<sub>asas</sub>, tetapi buat masa ini kita akan mengabaikannya.

### Contoh - Jagung/Jagung 🌽

Bergantung pada varietinya, jagung (atau maize) memerlukan antara 800 hingga 2,700 GDD untuk matang, dengan suhu asas 10°C.

Pada hari pertama yang suhunya melebihi suhu asas, suhu berikut telah diukur:

| Pengukuran | Suhu °C |
| :---------- | :-----: |
| Maksimum     | 16      |
| Minimum     | 12      |

Dengan memasukkan nombor ini ke dalam pengiraan kita:

* T<sub>maks</sub> = 16
* T<sub>min</sub> = 12
* T<sub>asas</sub> = 10

Ini memberikan pengiraan berikut:

![GDD = 16 + 12 dibahagi 2, kemudian ditolak 10, menghasilkan jawapan 4](../../../../../translated_images/ms/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Jagung itu menerima 4 GDD pada hari tersebut. Dengan mengandaikan varieti jagung yang memerlukan 800 hari GDD untuk matang, tanaman itu memerlukan 796 GDD lagi untuk mencapai kematangan.

✅ Buat sedikit penyelidikan. Bagi mana-mana tumbuhan yang ada di taman, sekolah atau taman awam setempat anda, cuba cari bilangan GDD yang diperlukan untuk mencapai kematangan atau mengeluarkan hasil.

## Mengira GDD menggunakan data penderia suhu

Tumbuhan tidak tumbuh mengikut tarikh yang tetap — contohnya, anda tidak boleh menanam benih dan mengetahui bahawa tumbuhan itu akan berbuah tepat 100 hari kemudian. Sebaliknya, sebagai petani, anda boleh menganggarkan tempoh yang diperlukan oleh tumbuhan untuk tumbuh, kemudian memeriksanya setiap hari untuk melihat bila tanaman sudah sedia dituai.

Hal ini memberi kesan besar kepada tenaga kerja di ladang yang luas dan berisiko menyebabkan petani terlepas pandang tanaman yang tiba-tiba sedia dituai lebih awal. Dengan mengukur suhu, petani boleh mengira GDD yang diterima oleh tumbuhan, lalu hanya perlu memeriksanya apabila hampir mencapai kematangan yang dijangkakan.

Dengan mengumpulkan data suhu menggunakan peranti IoT, petani boleh menerima pemberitahuan secara automatik apabila tumbuhan hampir matang. Seni bina biasa untuk tujuan ini ialah menggunakan peranti IoT untuk mengukur suhu, kemudian menerbitkan data telemetri ini melalui Internet menggunakan sesuatu seperti MQTT. Kod pelayan kemudian menerima data ini dan menyimpannya di suatu tempat, seperti dalam pangkalan data. Dengan ini, data boleh dianalisis kemudian, contohnya melalui tugas malam untuk mengira GDD bagi hari tersebut, menjumlahkan GDD setakat ini bagi setiap tanaman dan memberikan amaran jika tumbuhan hampir matang.

![Data telemetri dihantar ke pelayan, kemudian disimpan dalam pangkalan data](../../../../../translated_images/ms/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Kod pelayan juga boleh menambah maklumat tambahan pada data. Contohnya, peranti IoT boleh menerbitkan pengecam untuk menunjukkan peranti yang mana, dan kod pelayan boleh menggunakannya untuk mencari lokasi peranti serta tanaman yang dipantaunya. Kod itu juga boleh menambah data asas seperti waktu semasa, kerana sesetengah peranti IoT tidak mempunyai perkakasan yang diperlukan untuk menjejak waktu dengan tepat, atau memerlukan kod tambahan untuk mendapatkan waktu semasa melalui Internet.

✅ Pada pendapat anda, mengapakah suhu mungkin berbeza-beza antara petak ladang?

### Tugasan — terbitkan maklumat suhu

Ikuti panduan yang berkaitan untuk menerbitkan data suhu melalui MQTT menggunakan peranti IoT anda supaya data itu boleh dianalisis kemudian:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-temp-publish.md)

### Tugasan — tangkap dan simpan maklumat suhu

Setelah peranti IoT menerbitkan telemetri, kod pelayan boleh ditulis untuk melanggan data ini dan menyimpannya. Daripada menyimpannya dalam pangkalan data, kod pelayan akan menyimpannya dalam fail Nilai Dipisahkan Koma (CSV) fail. Fail CSV menyimpan data sebagai baris nilai dalam bentuk teks, dengan setiap nilai dipisahkan oleh koma dan setiap rekod pada baris baharu. Fail ini ialah cara yang mudah, boleh dibaca manusia dan disokong secara meluas untuk menyimpan data sebagai fail.

Fail CSV akan mempunyai dua lajur — *date* dan *temperature*. Lajur *date* ditetapkan kepada tarikh dan waktu semasa mesej diterima oleh pelayan, manakala nilai *temperature* diambil daripada mesej telemetri.

1. Ulangi langkah dalam pelajaran 4 untuk mencipta kod pelayan yang melanggan telemetri. Anda tidak perlu menambah kod untuk menerbitkan arahan.

    Langkah-langkahnya ialah:

    * Konfigurasikan dan aktifkan Persekitaran Maya Python

    * Pasang pakej pip paho-mqtt

    * Tulis kod untuk mendengar mesej MQTT yang diterbitkan pada topik telemetri

      > ⚠️ Jika perlu, rujuk [arahan dalam pelajaran 4 untuk mencipta aplikasi Python bagi menerima telemetri](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Namakan folder untuk projek ini `temperature-sensor-server`.

1. Pastikan `client_name` mencerminkan projek ini:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Tambahkan import berikut di bahagian atas fail, di bawah import yang sedia ada:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Ini mengimport pustaka untuk membaca fail, pustaka untuk berinteraksi dengan fail CSV dan pustaka untuk mengendalikan tarikh dan waktu.

1. Tambahkan kod berikut sebelum fungsi `handle_telemetry` :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Kod ini mengisytiharkan beberapa pemalar untuk nama fail yang akan ditulis dan nama pengepala lajur bagi fail CSV. Baris pertama fail CSV biasanya mengandungi pengepala lajur yang dipisahkan oleh koma.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Tambahkan kod berikut pada penghujung `handle_telemetry` fungsi:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Kod ini membuka fail CSV, kemudian menambahkan baris baharu pada penghujungnya. Baris tersebut mengandungi tarikh dan masa semasa dalam format yang mudah dibaca manusia, diikuti suhu yang diterima daripada peranti IoT. Data disimpan dalam [format ISO 8601](https://wikipedia.org/wiki/ISO_8601) dengan zon waktu, tetapi tanpa mikrosaat.

1. Jalankan kod ini dengan cara yang sama seperti sebelum ini, dan pastikan peranti IoT anda menghantar data. Fail CSV bernama `temperature.csv` akan dicipta dalam folder yang sama. Jika anda melihatnya, anda akan melihat tarikh/masa dan ukuran suhu:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Jalankan kod ini seketika untuk mengumpulkan data. Sebaik-baiknya, jalankannya sepanjang hari untuk mengumpulkan data yang mencukupi bagi pengiraan GDD.

    > 💁 Jika anda menggunakan Virtual IoT Device, pilih kotak semak rawak dan tetapkan julat untuk mengelakkan suhu yang sama diperoleh setiap kali nilai suhu dikembalikan.
    ![Pilih kotak semak rawak dan tetapkan julat](../../../../../translated_images/ms/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Jika anda mahu menjalankannya sepanjang hari, anda perlu memastikan komputer yang menjalankan kod pelayan anda tidak memasuki mod tidur, sama ada dengan menukar tetapan kuasa atau menjalankan sesuatu seperti [skrip Python ini untuk memastikan sistem kekal aktif](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Anda boleh menemui kod ini dalam folder [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Tugasan - kira GDD menggunakan data yang disimpan

Setelah pelayan mengumpulkan data suhu, GDD bagi sesuatu tumbuhan boleh dikira.

Langkah-langkah untuk melakukannya secara manual ialah:

1. Cari suhu asas bagi tumbuhan tersebut. Contohnya, suhu asas strawberi ialah 10°C.

1. Daripada `temperature.csv`, cari suhu tertinggi dan terendah bagi hari tersebut

1. Gunakan pengiraan GDD yang diberikan sebelum ini untuk mengira GDD

Contohnya, jika suhu tertinggi bagi hari tersebut ialah 25°C dan suhu terendah ialah 12°C:

![GDD = 25 + 12 dibahagikan dengan 2, kemudian tolak 10 daripada hasilnya untuk mendapatkan 8.5](../../../../../translated_images/ms/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Oleh itu, strawberi telah menerima **8.5** GDD. Strawberi memerlukan kira-kira 250 GDD untuk berbuah, jadi masih jauh lagi.

---

## 🚀 Cabaran

Tumbuhan memerlukan lebih daripada haba untuk tumbuh. Apakah perkara lain yang diperlukan?

Untuk perkara ini, cari sama ada terdapat penderia yang boleh mengukurnya. Bagaimana pula dengan penggerak untuk mengawal tahap ini? Bagaimanakah anda akan menyusun satu atau lebih peranti IoT untuk mengoptimumkan pertumbuhan tumbuhan?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Ulasan & Pembelajaran Kendiri

* Baca lebih lanjut tentang pertanian digital di [halaman Wikipedia Pertanian Digital](https://wikipedia.org/wiki/Digital_agriculture). Baca juga lebih lanjut tentang pertanian tepat di [halaman Wikipedia Pertanian Tepat](https://wikipedia.org/wiki/Precision_agriculture).
* Pengiraan hari darjah pertumbuhan penuh lebih rumit daripada pengiraan ringkas yang diberikan di sini. Baca lebih lanjut tentang persamaan yang lebih rumit dan cara menangani suhu di bawah garis dasar di [halaman Wikipedia Hari Darjah Pertumbuhan](https://wikipedia.org/wiki/Growing_degree-day).
* Makanan mungkin sukar diperoleh pada masa hadapan walaupun kita masih menggunakan kaedah pertanian yang sama. Ketahui lebih lanjut tentang teknik pertanian berteknologi tinggi dalam [video Ladang Berteknologi Tinggi Masa Depan di YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Tugasan

[Gambarkan data GDD menggunakan Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->