# Migrasikan tanaman Anda ke cloud

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Pelajaran ini disampaikan sebagai bagian dari [seri Proyek 2 - Pertanian Digital IoT untuk Pemula](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Hubungkan perangkat Anda ke cloud dengan Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Pendahuluan

Pada pelajaran sebelumnya, Anda mempelajari cara menghubungkan tanaman Anda ke broker MQTT dan mengendalikan relai menggunakan kode server yang berjalan secara lokal. Inilah inti dari sistem penyiraman otomatis yang terhubung ke internet, yang digunakan untuk segala hal, mulai dari tanaman di rumah hingga pertanian komersial.

Perangkat IoT berkomunikasi dengan broker MQTT publik untuk mendemonstrasikan prinsip-prinsipnya, tetapi ini bukan cara yang paling andal atau aman. Dalam pelajaran ini, Anda akan mempelajari cloud dan kemampuan IoT yang disediakan oleh layanan cloud publik. Anda juga akan mempelajari cara memigrasikan tanaman Anda dari broker MQTT publik ke salah satu layanan cloud tersebut.

Dalam pelajaran ini kita akan membahas:

* [Apa itu cloud?](#what-is-the-cloud)
* [Membuat langganan cloud](#create-a-cloud-subscription)
* [Layanan IoT cloud](#cloud-iot-services)
* [Membuat layanan IoT di cloud](#create-an-iot-service-in-the-cloud)
* [Berkomunikasi dengan IoT Hub](#communicate-with-iot-hub)
* [Menghubungkan perangkat Anda ke layanan IoT](#connect-your-device-to-the-iot-service)

## Apa itu cloud?

Sebelum era cloud, ketika sebuah perusahaan ingin menyediakan layanan bagi karyawannya (seperti basis data atau penyimpanan file), atau bagi masyarakat umum (seperti situs web), mereka akan membangun dan menjalankan pusat data. Pusat data ini bisa berupa ruangan dengan beberapa komputer, hingga gedung yang menampung banyak komputer. Perusahaan akan mengelola semuanya, termasuk:

* Membeli komputer
* Pemeliharaan perangkat keras
* Listrik dan pendinginan
* Jaringan
* Keamanan, termasuk mengamankan gedung dan perangkat lunak di komputer
* Instalasi dan pembaruan perangkat lunak

Hal ini bisa sangat mahal, membutuhkan beragam karyawan terampil, dan prosesnya bisa sangat lambat saat perlu melakukan perubahan. Misalnya, jika toko daring perlu bersiap menghadapi musim liburan yang ramai, mereka harus merencanakan beberapa bulan sebelumnya untuk membeli perangkat keras tambahan, mengonfigurasinya, menginstalnya, dan memasang perangkat lunak untuk menjalankan proses penjualan. Setelah musim liburan berakhir dan penjualan kembali menurun, komputer yang sudah mereka bayar akan menganggur hingga musim ramai berikutnya.

✅ Menurut Anda, apakah hal ini memungkinkan perusahaan bergerak cepat? Jika sebuah peritel pakaian daring tiba-tiba menjadi populer karena seorang selebritas terlihat mengenakan pakaiannya, apakah mereka dapat meningkatkan daya komputasi dengan cukup cepat untuk menangani lonjakan pesanan yang tiba-tiba?

### Komputer milik orang lain

Cloud sering kali, dengan nada bercanda, disebut sebagai 'komputer milik orang lain'. Gagasan awalnya sederhana: alih-alih membeli komputer, Anda menyewa komputer milik orang lain. Pihak lain, yaitu penyedia komputasi cloud, akan mengelola pusat data berskala besar. Mereka bertanggung jawab membeli dan memasang perangkat keras, mengelola listrik dan pendinginan, jaringan, keamanan gedung, pembaruan perangkat keras dan perangkat lunak, semuanya. Sebagai pelanggan, Anda menyewa komputer yang dibutuhkan, menyewa lebih banyak saat permintaan melonjak, lalu mengurangi jumlah yang disewa saat permintaan turun. Pusat data cloud ini tersebar di seluruh dunia.

![Pusat data cloud Microsoft](../../../../../translated_images/id/azure-region-existing.73f704604f2aa6cb.webp)
![Rencana perluasan pusat data cloud Microsoft](../../../../../translated_images/id/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Pusat data ini dapat mencakup area beberapa kilometer persegi. Gambar di atas diambil beberapa tahun lalu di sebuah pusat data cloud Microsoft, dan menunjukkan ukuran awalnya beserta perluasan yang direncanakan. Area yang telah dibersihkan untuk perluasan itu mencakup lebih dari 5 kilometer persegi.

> 💁 Pusat data ini membutuhkan daya listrik dalam jumlah sangat besar, sehingga beberapa di antaranya memiliki pembangkit listrik sendiri. Karena ukurannya dan besarnya investasi dari penyedia cloud, pusat data ini biasanya sangat ramah lingkungan. Pusat data ini lebih efisien daripada banyak pusat data kecil, sebagian besar menggunakan energi terbarukan, dan penyedia cloud berupaya keras mengurangi limbah, menghemat penggunaan air, serta menanam kembali hutan untuk menggantikan hutan yang ditebang demi menyediakan ruang bagi pembangunan pusat data. Anda dapat membaca lebih lanjut tentang upaya keberlanjutan salah satu penyedia cloud di [situs keberlanjutan Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Lakukan riset: Bacalah tentang layanan cloud utama seperti [Azure dari Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) atau [GCP dari Google](https://cloud.google.com). Berapa banyak pusat data yang mereka miliki, dan di mana lokasinya di dunia?

Penggunaan cloud membantu perusahaan menekan biaya dan memungkinkan mereka berfokus pada keahlian utama mereka, sementara keahlian komputasi cloud ditangani oleh penyedia. Perusahaan tidak lagi perlu menyewa atau membeli ruang pusat data, membayar berbagai penyedia untuk konektivitas dan listrik, atau mempekerjakan para ahli. Sebagai gantinya, mereka dapat membayar satu tagihan bulanan kepada penyedia cloud untuk mengurus semuanya.

Penyedia cloud kemudian dapat memanfaatkan skala ekonominya untuk menekan biaya, membeli komputer dalam jumlah besar dengan harga lebih rendah, berinvestasi pada alat untuk mengurangi beban kerja pemeliharaan, bahkan merancang dan membangun perangkat keras sendiri demi meningkatkan penawaran cloud mereka.

### Microsoft Azure

Azure adalah cloud pengembang dari Microsoft, dan inilah cloud yang akan Anda gunakan dalam pelajaran ini. Video di bawah ini memberikan ikhtisar singkat tentang Azure:

[![Video ikhtisar Azure](../../../../../translated_images/id/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Membuat langganan cloud

Untuk menggunakan layanan di cloud, Anda perlu mendaftar langganan dari penyedia cloud. Untuk pelajaran ini, Anda akan mendaftar langganan Microsoft Azure. Jika Anda sudah memiliki langganan Azure, Anda dapat melewati tugas ini. Detail langganan yang dijelaskan di sini akurat pada saat tulisan ini dibuat, tetapi dapat berubah.

> 💁 Jika Anda mengakses pelajaran ini melalui sekolah, Anda mungkin sudah memiliki langganan Azure. Tanyakan kepada guru Anda.

Ada dua jenis langganan Azure gratis yang dapat Anda daftarkan:

* **Azure untuk Siswa** - Langganan ini dirancang untuk siswa berusia 18 tahun ke atas. Anda tidak memerlukan kartu kredit untuk mendaftar, dan Anda menggunakan alamat email sekolah untuk memverifikasi bahwa Anda seorang siswa. Saat mendaftar, Anda akan mendapatkan US$$100 untuk dibelanjakan pada sumber daya cloud, serta layanan gratis termasuk versi gratis layanan IoT. Langganan ini berlaku selama 12 bulan, dan dapat diperpanjang setiap tahun selama Anda masih menjadi siswa.

* **Langganan gratis Azure** - Langganan ini ditujukan bagi siapa pun yang bukan siswa. Anda memerlukan kartu kredit untuk mendaftar langganan, tetapi kartu Anda tidak akan ditagih; kartu tersebut hanya digunakan untuk memverifikasi bahwa Anda manusia sungguhan, bukan bot. Anda akan mendapatkan kredit sebesar US$ $200 untuk digunakan pada layanan apa pun dalam 30 hari pertama, serta tingkat gratis layanan Azure. Setelah kredit habis, kartu Anda tidak akan dikenai tagihan kecuali jika Anda beralih ke langganan bayar sesuai pemakaian.

> 💁 Microsoft memang menawarkan langganan Azure for Students Starter bagi siswa di bawah 18 tahun, tetapi pada saat tulisan ini dibuat, langganan tersebut tidak mendukung layanan IoT apa pun.

### Tugas - mendaftar langganan cloud gratis

Jika Anda siswa berusia 18 tahun ke atas, Anda dapat mendaftar langganan Azure for Students. Anda perlu melakukan verifikasi menggunakan alamat email sekolah. Ada dua cara untuk melakukannya:

* Daftar untuk paket pengembang pelajar GitHub di [education.github.com/pack](https://education.github.com/pack). Paket ini memberi Anda akses ke berbagai alat dan penawaran, termasuk GitHub dan Microsoft Azure. Setelah mendaftar paket pengembang, Anda dapat mengaktifkan penawaran Azure for Students.

* Daftar langsung untuk akun Azure for Students di [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Jika alamat email sekolah Anda tidak dikenali, buat [laporan masalah di repositori ini](https://github.com/Microsoft/IoT-For-Beginners/issues) dan kami akan melihat apakah alamat tersebut dapat ditambahkan ke daftar yang diizinkan untuk Azure for Students.

Jika Anda bukan siswa, atau tidak memiliki alamat email sekolah yang valid, Anda dapat mendaftar langganan Azure Free.

* Daftar untuk Langganan Azure Free di [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Layanan IoT cloud

Broker MQTT publik untuk pengujian yang Anda gunakan merupakan alat yang bagus untuk belajar, tetapi memiliki sejumlah kekurangan jika digunakan dalam lingkungan komersial:

* Keandalan - layanan ini gratis tanpa jaminan, dan dapat dihentikan kapan saja
* Keamanan - layanan ini bersifat publik, sehingga siapa pun dapat mendengarkan telemetri Anda atau mengirim perintah untuk mengendalikan perangkat keras Anda
* Kinerja - layanan ini dirancang hanya untuk beberapa pesan pengujian, sehingga tidak akan mampu menangani pesan dalam jumlah besar
* Penemuan - tidak ada cara untuk mengetahui perangkat apa saja yang terhubung

Layanan IoT di cloud mengatasi masalah ini. Layanan ini dikelola oleh penyedia cloud besar yang berinvestasi besar-besaran dalam keandalan dan siap menangani masalah apa pun yang mungkin muncul. Keamanan sudah terintegrasi untuk mencegah peretas membaca data Anda atau mengirim perintah berbahaya. Layanan ini juga berkinerja tinggi, mampu menangani jutaan pesan setiap hari, serta memanfaatkan cloud untuk menyesuaikan skala sesuai kebutuhan.

> 💁 Meskipun Anda membayar biaya bulanan untuk mendapatkan keunggulan ini, sebagian besar penyedia cloud menawarkan versi gratis layanan IoT mereka dengan jumlah pesan per hari atau jumlah perangkat yang dapat terhubung secara terbatas. Versi gratis ini biasanya sudah lebih dari cukup bagi pengembang untuk mempelajari layanan tersebut. Dalam pelajaran ini Anda akan menggunakan versi gratis.

Perangkat IoT terhubung ke layanan cloud menggunakan SDK perangkat (pustaka yang menyediakan kode untuk menggunakan fitur layanan tersebut), atau secara langsung melalui protokol komunikasi seperti MQTT atau HTTP. SDK perangkat biasanya merupakan pilihan termudah karena SDK menangani semuanya untuk Anda, misalnya mengetahui topik yang perlu dipublikasikan atau diikuti, serta cara menangani keamanan.

![Perangkat terhubung ke layanan menggunakan SDK perangkat. Kode server juga terhubung ke layanan melalui SDK](../../../../../translated_images/id/iot-service-connectivity.7e873847921a5d6f.webp)

Perangkat Anda kemudian berkomunikasi dengan bagian lain aplikasi melalui layanan ini - serupa dengan cara Anda mengirim telemetri dan menerima perintah melalui MQTT. Biasanya komunikasi ini menggunakan SDK layanan atau pustaka serupa. Pesan dikirim dari perangkat Anda ke layanan, tempat komponen lain dari aplikasi dapat membacanya, dan pesan juga dapat dikirim kembali ke perangkat Anda.

![Perangkat tanpa kunci rahasia yang valid tidak dapat terhubung ke layanan IoT](../../../../../translated_images/id/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Layanan ini menerapkan keamanan dengan mengenali semua perangkat yang dapat terhubung dan mengirim data. Caranya adalah dengan mendaftarkan perangkat terlebih dahulu di layanan, atau memberikan kunci rahasia atau sertifikat kepada perangkat agar dapat mendaftarkan dirinya ke layanan saat pertama kali terhubung. Perangkat yang tidak dikenal tidak dapat terhubung; jika mencoba, layanan akan menolak koneksi dan mengabaikan pesan yang dikirimnya.

✅ Lakukan riset: Apa risiko memiliki layanan IoT terbuka yang memungkinkan perangkat atau kode apa pun untuk terhubung? Dapatkah Anda menemukan contoh spesifik peretas yang memanfaatkan hal ini?

Komponen lain dari aplikasi Anda dapat terhubung ke layanan IoT, mengetahui semua perangkat yang terhubung atau terdaftar, dan berkomunikasi langsung dengan perangkat tersebut secara massal maupun satu per satu.

> 💁 Layanan IoT juga menyediakan kemampuan tambahan, dan penyedia cloud memiliki layanan serta aplikasi tambahan yang dapat dihubungkan ke layanan tersebut. Misalnya, jika Anda ingin menyimpan semua pesan telemetri yang dikirim oleh semua perangkat ke dalam basis data, biasanya Anda hanya perlu beberapa klik di alat konfigurasi penyedia cloud untuk menghubungkan layanan ke basis data dan mengalirkan data ke dalamnya.

## Membuat layanan IoT di cloud

Sekarang setelah memiliki langganan Azure, Anda dapat mendaftar layanan IoT. Layanan IoT dari Microsoft bernama Azure IoT Hub.

![Logo Azure IoT Hub](../../../../../translated_images/id/azure-iot-hub-logo.28a19de76d0a1932.webp)

Video di bawah ini memberikan ikhtisar singkat tentang Azure IoT Hub:

[![Video ikhtisar Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Klik gambar di atas untuk menonton video

✅ Luangkan waktu untuk melakukan riset dan membaca ikhtisar IoT Hub di [dokumentasi Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Layanan cloud yang tersedia di Azure dapat dikonfigurasi melalui portal berbasis web, atau melalui antarmuka baris perintah (CLI). Untuk tugas ini, Anda akan menggunakan CLI.

### Tugas - menginstal Azure CLI

Untuk menggunakan Azure CLI, Anda harus menginstalnya terlebih dahulu di PC atau Mac Anda.

1. Ikuti petunjuk dalam [dokumentasi Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) untuk menginstal CLI.

1. Azure CLI mendukung sejumlah ekstensi yang menambahkan kemampuan untuk mengelola berbagai layanan Azure. Instal ekstensi IoT dengan menjalankan perintah berikut dari baris perintah atau terminal Anda:

    ```sh
    az extension add --name azure-iot
    ```

1. Jalankan perintah berikut dari baris perintah atau terminal Anda untuk masuk ke langganan Azure melalui Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Jika Anda memiliki beberapa langganan Azure, seperti langganan yang disediakan sekolah dan langganan Azure for Students pribadi, Anda perlu memilih langganan yang ingin digunakan. Jalankan perintah berikut untuk mencantumkan semua langganan yang dapat Anda akses:

    ```sh
    az account list --output table
    ```

    Pada output, Anda akan melihat nama setiap langganan beserta `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Untuk memilih langganan yang ingin digunakan, gunakan perintah berikut:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Ganti `<SubscriptionId>` dengan Id langganan yang ingin Anda gunakan. Setelah menjalankan perintah ini, jalankan kembali perintah untuk mencantumkan akun Anda. Anda akan melihat bahwa kolom `IsDefault` akan ditandai sebagai `True` untuk langganan yang baru saja Anda tetapkan.

### Tugas - membuat grup sumber daya

Layanan Azure, seperti instans IoT Hub, mesin virtual, basis data, atau layanan AI, disebut **sumber daya**. Setiap sumber daya harus berada di dalam sebuah **Grup Sumber Daya**, yaitu pengelompokan logis dari satu atau beberapa sumber daya.

> 💁 Dengan menggunakan grup sumber daya, Anda dapat mengelola beberapa layanan sekaligus. Misalnya, setelah menyelesaikan semua pelajaran dalam proyek ini, Anda dapat menghapus grup sumber daya tersebut, dan semua sumber daya di dalamnya akan otomatis dihapus.

1. Ada beberapa pusat data Azure di seluruh dunia yang dibagi menjadi beberapa wilayah. Saat membuat sumber daya atau grup sumber daya Azure, Anda harus menentukan lokasi pembuatannya. Jalankan perintah berikut untuk mendapatkan daftar lokasi:

    ```sh
    az account list-locations --output table
    ```

    Anda akan melihat daftar lokasi. Daftar ini akan panjang.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Catat nilai dari kolom `Name` untuk wilayah yang paling dekat dengan Anda. Anda dapat melihat wilayah-wilayah tersebut di peta pada halaman [Geografi Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Jalankan perintah berikut untuk membuat grup sumber daya bernama `soil-moisture-sensor`. Nama grup sumber daya harus unik dalam langganan Anda.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Ganti `<location>` dengan lokasi yang Anda pilih pada langkah sebelumnya.

### Tugas - membuat IoT Hub

Sekarang Anda dapat membuat sumber daya IoT Hub di grup sumber daya Anda.

1. Gunakan perintah berikut untuk membuat sumber daya IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama untuk hub Anda. Nama ini harus unik secara global—artinya, tidak ada IoT Hub lain yang dibuat siapa pun yang boleh menggunakan nama yang sama. Nama ini digunakan dalam URL yang mengarah ke hub, jadi harus unik. Gunakan nama seperti `soil-moisture-sensor-` dan tambahkan pengenal unik di bagian akhir, misalnya beberapa kata acak atau nama Anda.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub akan dibuat. Proses ini mungkin memerlukan waktu sekitar satu menit.

## Berkomunikasi dengan IoT Hub

Pada pelajaran sebelumnya, Anda menggunakan MQTT dan mengirim pesan bolak-balik dengan topik yang berbeda, yang masing-masing memiliki tujuan berbeda. Alih-alih mengirim pesan melalui topik yang berbeda, IoT Hub memiliki sejumlah cara komunikasi yang telah ditentukan agar perangkat dapat berkomunikasi dengan Hub, atau Hub dapat berkomunikasi dengan perangkat.

> 💁 Di balik layar, komunikasi antara IoT Hub dan perangkat Anda ini dapat menggunakan MQTT, HTTPS, atau AMQP.

* Dari perangkat ke cloud (D2C) pesan - pesan ini dikirim dari perangkat ke IoT Hub, seperti telemetri. Kode aplikasi Anda kemudian dapat membacanya dari IoT Hub.

    > 🎓 Di balik layar, IoT Hub menggunakan layanan Azure bernama [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Saat Anda menulis kode untuk membaca pesan yang dikirim ke hub, pesan tersebut sering disebut peristiwa.

* Dari cloud ke perangkat (C2D) pesan - pesan ini dikirim dari kode aplikasi, melalui IoT Hub, ke perangkat IoT

* Permintaan metode langsung - pesan ini dikirim dari kode aplikasi melalui IoT Hub ke perangkat IoT untuk meminta perangkat melakukan sesuatu, seperti mengendalikan aktuator. Pesan ini memerlukan respons agar kode aplikasi Anda dapat mengetahui apakah permintaan berhasil diproses.

* Kembar perangkat - dokumen JSON ini disinkronkan antara perangkat dan IoT Hub, serta digunakan untuk menyimpan pengaturan atau properti lainnya yang dilaporkan oleh perangkat atau perlu ditetapkan pada perangkat (yang disebut sebagai properti yang diinginkan) oleh IoT Hub.

IoT Hub dapat menyimpan pesan dan permintaan metode langsung selama jangka waktu yang dapat dikonfigurasi (yang secara default adalah satu hari), sehingga jika perangkat atau kode aplikasi kehilangan koneksi, pesan yang dikirim saat koneksi terputus tetap dapat diambil setelah tersambung kembali. Kembar perangkat disimpan secara permanen di IoT Hub, sehingga perangkat dapat tersambung kembali kapan saja dan mendapatkan kembar perangkat terbaru.

✅ Cari tahu lebih lanjut: Pelajari lebih lanjut tentang jenis pesan ini dalam panduan [Komunikasi perangkat ke cloud](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), dan panduan [Komunikasi cloud ke perangkat](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) di dokumentasi IoT Hub.

## Menghubungkan perangkat ke layanan IoT

Setelah hub dibuat, perangkat IoT Anda dapat terhubung dengannya. Hanya perangkat yang terdaftar yang dapat terhubung ke layanan, jadi Anda perlu mendaftarkan perangkat terlebih dahulu. Saat mendaftar, Anda dapat memperoleh string koneksi yang dapat digunakan perangkat untuk terhubung. String koneksi ini khusus untuk perangkat dan berisi informasi tentang IoT Hub, perangkat, serta kunci rahasia yang memungkinkan perangkat tersebut terhubung.

> 🎓 String koneksi adalah istilah umum untuk teks yang berisi detail koneksi. String ini digunakan saat terhubung ke IoT Hub, basis data, dan banyak layanan lainnya. Biasanya, string ini terdiri dari pengenal layanan, seperti URL, dan informasi keamanan, seperti kunci rahasia. Informasi ini diteruskan ke SDK untuk terhubung ke layanan.

> ⚠️ String koneksi harus dijaga keamanannya! Keamanan akan dibahas lebih terperinci dalam pelajaran mendatang.

### Tugas - mendaftarkan perangkat IoT

Perangkat IoT dapat didaftarkan ke IoT Hub menggunakan Azure CLI.

1. Jalankan perintah berikut untuk mendaftarkan perangkat:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Saat perangkat IoT terhubung ke IoT Hub menggunakan SDK, perangkat tersebut perlu menggunakan string koneksi yang memberikan URL hub beserta kunci rahasia. Jalankan perintah berikut untuk mendapatkan string koneksi:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

1. Simpan string koneksi yang ditampilkan pada output karena Anda akan membutuhkannya nanti.

### Tugas - menghubungkan perangkat IoT ke cloud

Ikuti panduan yang sesuai untuk menghubungkan perangkat IoT ke cloud:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-connect-hub.md)

### Tugas - memantau peristiwa

Untuk saat ini, Anda tidak akan memperbarui kode server. Sebagai gantinya, Anda dapat menggunakan Azure CLI untuk memantau peristiwa dari perangkat IoT.

1. Pastikan perangkat IoT Anda berjalan dan mengirimkan nilai telemetri kelembapan tanah

1. Jalankan perintah berikut di prompt perintah atau terminal untuk memantau pesan yang dikirim ke IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Isi dari `payload` akan sama dengan pesan yang dikirim oleh perangkat IoT Anda.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Sejumlah properti, seperti stempel waktu pengiriman, secara otomatis dilampirkan pada pesan ini. Properti ini disebut *anotasi*. Untuk melihat semua anotasi pesan, gunakan perintah berikut:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Nilai waktu dalam anotasi menggunakan format [waktu UNIX](https://wikipedia.org/wiki/Unix_time), yang menunjukkan jumlah detik sejak tengah malam tanggal 1<sup>Januari</sup> 1970.

    Exit the event monitor when you are done.

### Tugas - mengendalikan perangkat IoT

Anda juga dapat menggunakan Azure CLI untuk memanggil metode langsung pada perangkat IoT.

1. Jalankan perintah berikut di prompt perintah atau terminal untuk memanggil metode `relay_on` pada perangkat IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Ulangi langkah di atas, tetapi tetapkan `--method-name` menjadi `relay_off`. Anda akan melihat relai mati dan output yang sesuai dari perangkat IoT.

---

## 🚀 Tantangan

Tingkat gratis IoT Hub memungkinkan 8.000 pesan per hari. Kode yang Anda tulis mengirim pesan telemetri setiap 10 detik. Berapa jumlah pesan per hari jika satu pesan dikirim setiap 10 detik?

Pikirkan seberapa sering pengukuran kelembapan tanah perlu dikirim. Bagaimana Anda dapat mengubah kode agar tetap dalam batas tingkat gratis dan melakukan pemeriksaan sesering yang diperlukan, tetapi tidak terlalu sering? Bagaimana jika Anda ingin menambahkan perangkat kedua?

## Kuis setelah kuliah

[Kuis setelah kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Tinjauan & Belajar Mandiri

SDK IoT Hub bersifat sumber terbuka untuk Arduino maupun Python. Dalam repositori kode di GitHub terdapat sejumlah contoh yang menunjukkan cara menggunakan berbagai fitur IoT Hub.

* Jika Anda menggunakan Wio Terminal, lihat [Contoh Arduino di GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Jika Anda menggunakan Raspberry Pi atau perangkat virtual, lihat [Contoh Python di GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Tugas

[Pelajari tentang layanan cloud](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->