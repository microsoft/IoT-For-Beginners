# Pindahkan tanaman anda ke awan

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Pelajaran ini diajar sebagai sebahagian daripada [Siri Projek 2 IoT untuk Pemula - Pertanian Digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Sambungkan peranti anda ke awan dengan Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Kuiz pra-pelajaran

[Kuiz pra-pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Pengenalan

Dalam pelajaran yang lalu, anda telah mempelajari cara menyambungkan tanaman anda kepada broker MQTT dan mengawal geganti daripada kod pelayan yang dijalankan secara setempat. Ini membentuk teras sistem penyiraman automatik bersambung Internet yang digunakan untuk segala-galanya, daripada tanaman individu di rumah hingga ladang komersial.

Peranti IoT berkomunikasi dengan broker MQTT awam untuk menunjukkan prinsip-prinsipnya, tetapi ini bukan cara yang paling boleh dipercayai atau selamat. Dalam pelajaran ini anda akan mempelajari tentang awan dan keupayaan IoT yang disediakan oleh perkhidmatan awan awam. Anda juga akan mempelajari cara memindahkan tanaman anda daripada broker MQTT awam kepada salah satu perkhidmatan awan ini.

Dalam pelajaran ini kita akan membincangkan:

* [Apakah itu awan?](#what-is-the-cloud)
* [Cipta langganan awan](#create-a-cloud-subscription)
* [Perkhidmatan IoT awan](#cloud-iot-services)
* [Cipta perkhidmatan IoT di awan](#create-an-iot-service-in-the-cloud)
* [Berkomunikasi dengan IoT Hub](#communicate-with-iot-hub)
* [Sambungkan peranti anda kepada perkhidmatan IoT](#connect-your-device-to-the-iot-service)

## Apakah itu awan?

Sebelum adanya awan, apabila sesebuah syarikat mahu menyediakan perkhidmatan kepada pekerjanya (seperti pangkalan data atau storan fail), atau kepada orang awam (seperti laman web), mereka akan membina dan mengendalikan pusat data. Saiznya boleh merangkumi sebuah bilik dengan beberapa komputer hinggalah sebuah bangunan yang menempatkan banyak komputer. Syarikat itu akan menguruskan segala-galanya, termasuk:

* Membeli komputer
* Penyelenggaraan perkakasan
* Bekalan kuasa dan penyejukan
* Rangkaian
* Keselamatan, termasuk mengamankan bangunan dan perisian pada komputer
* Pemasangan dan kemas kini perisian

Ini boleh menjadi sangat mahal, memerlukan pelbagai pekerja mahir dan mengambil masa yang lama untuk diubah apabila perlu. Contohnya, jika kedai dalam talian perlu membuat persediaan untuk musim cuti yang sibuk, mereka perlu merancang beberapa bulan lebih awal untuk membeli lebih banyak perkakasan, mengkonfigurasikannya, memasangnya serta memasang perisian untuk menjalankan proses jualan mereka. Selepas musim cuti berakhir dan jualan kembali menurun, komputer yang telah dibayar itu akan terbiar sehingga musim sibuk yang seterusnya.

✅ Pada pendapat anda, adakah ini membolehkan syarikat bergerak dengan pantas? Jika peruncit pakaian dalam talian tiba-tiba menjadi popular kerana seorang selebriti dilihat memakai pakaian mereka, adakah mereka dapat meningkatkan kuasa pengkomputeran dengan cukup pantas untuk menampung lonjakan pesanan yang mendadak?

### Komputer milik orang lain

Awan sering disebut secara bergurau sebagai 'komputer milik orang lain'. Idea asalnya mudah - daripada membeli komputer, anda menyewa komputer milik orang lain. Pihak lain, iaitu penyedia pengkomputeran awan, akan menguruskan pusat data yang besar. Mereka bertanggungjawab membeli dan memasang perkakasan, menguruskan bekalan kuasa dan penyejukan, rangkaian, keselamatan bangunan, kemas kini perkakasan dan perisian, serta segala-galanya. Sebagai pelanggan, anda menyewa komputer yang diperlukan, menyewa lebih banyak apabila permintaan meningkat, kemudian mengurangkan jumlah sewaan apabila permintaan menurun. Pusat data awan ini terdapat di seluruh dunia.

![Pusat data awan Microsoft](../../../../../translated_images/ms/azure-region-existing.73f704604f2aa6cb.webp)
![Pengembangan terancang pusat data awan Microsoft](../../../../../translated_images/ms/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Pusat data ini boleh meliputi kawasan seluas beberapa kilometer persegi. Imej di atas diambil beberapa tahun lalu di pusat data awan Microsoft dan menunjukkan saiz awalnya serta pengembangan yang dirancang. Kawasan yang dibersihkan untuk pengembangan itu melebihi 5 kilometer persegi.

> 💁 Pusat data ini memerlukan jumlah kuasa yang begitu besar sehingga sesetengahnya mempunyai stesen janakuasa sendiri. Oleh sebab saiznya dan tahap pelaburan daripada penyedia awan, pusat data ini biasanya sangat mesra alam. Pusat data ini lebih cekap berbanding sejumlah besar pusat data kecil, kebanyakannya menggunakan tenaga boleh baharu, dan penyedia awan berusaha keras untuk mengurangkan sisa, mengurangkan penggunaan air serta menanam semula hutan bagi menggantikan hutan yang ditebang untuk menyediakan ruang bagi pembinaan pusat data. Anda boleh membaca lebih lanjut tentang usaha salah satu penyedia awan dalam bidang kemampanan di [laman kemampanan Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Buat kajian: Baca tentang perkhidmatan awan utama seperti [Azure daripada Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) atau [GCP daripada Google](https://cloud.google.com). Berapa banyak pusat data yang mereka miliki, dan di manakah lokasinya di seluruh dunia?

Penggunaan awan membantu mengurangkan kos syarikat dan membolehkan mereka menumpukan perhatian pada perkara yang mereka lakukan dengan terbaik, sementara kepakaran pengkomputeran awan diserahkan kepada penyedia. Syarikat tidak lagi perlu menyewa atau membeli ruang pusat data, membayar penyedia yang berbeza untuk sambungan dan kuasa, atau menggaji pakar. Sebaliknya, mereka boleh membayar satu bil bulanan kepada penyedia awan untuk menguruskan semuanya.

Penyedia awan kemudiannya boleh memanfaatkan ekonomi skala untuk mengurangkan kos, membeli komputer secara pukal dengan harga lebih rendah, melabur dalam peralatan untuk mengurangkan beban kerja penyelenggaraan, malah mereka bentuk dan membina perkakasan sendiri untuk menambah baik tawaran awan mereka.

### Microsoft Azure

Azure ialah awan pembangun daripada Microsoft, dan inilah awan yang akan anda gunakan untuk pelajaran ini. Video di bawah memberikan gambaran ringkas tentang Azure:

[![Video gambaran keseluruhan Azure](../../../../../translated_images/ms/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Cipta langganan awan

Untuk menggunakan perkhidmatan di awan, anda perlu mendaftar untuk mendapatkan langganan dengan penyedia awan. Untuk pelajaran ini, anda akan mendaftar untuk langganan Microsoft Azure. Jika anda sudah mempunyai langganan Azure, anda boleh melangkau tugasan ini. Butiran langganan yang diterangkan di sini adalah tepat pada masa penulisan, tetapi mungkin berubah.

> 💁 Jika anda mengikuti pelajaran ini melalui sekolah anda, anda mungkin sudah mempunyai langganan Azure. Semak dengan guru anda.

Terdapat dua jenis langganan Azure percuma yang boleh anda daftar:

* **Azure for Students** - Ini ialah langganan yang direka untuk pelajar berumur 18 tahun ke atas. Anda tidak memerlukan kad kredit untuk mendaftar, dan anda menggunakan alamat e-mel sekolah untuk mengesahkan bahawa anda seorang pelajar. Apabila mendaftar, anda akan mendapat US$100 untuk dibelanjakan pada sumber awan, berserta perkhidmatan percuma termasuk versi percuma perkhidmatan IoT. Langganan ini sah selama 12 bulan dan boleh diperbaharui setiap tahun selagi anda masih seorang pelajar.

* **Langganan percuma Azure** - Ini ialah langganan untuk sesiapa sahaja yang bukan pelajar. Anda memerlukan kad kredit untuk mendaftar langganan ini, tetapi kad anda tidak akan dikenakan caj; kad ini hanya digunakan untuk mengesahkan bahawa anda manusia sebenar, bukannya bot. Anda akan mendapat $200 kredit untuk digunakan pada mana-mana perkhidmatan dalam 30 hari pertama, serta peringkat percuma perkhidmatan Azure. Setelah kredit anda habis digunakan, kad anda tidak akan dikenakan caj melainkan anda beralih kepada langganan bayar mengikut penggunaan.

> 💁 Microsoft memang menawarkan langganan Azure for Students Starter untuk pelajar di bawah umur 18 tahun, tetapi pada masa penulisan ini, langganan tersebut tidak menyokong sebarang perkhidmatan IoT.

### Tugasan - daftar untuk mendapatkan langganan awan percuma

Jika anda pelajar berumur 18 tahun ke atas, anda boleh mendaftar untuk langganan Azure for Students. Anda perlu mengesahkan status anda menggunakan alamat e-mel sekolah. Anda boleh melakukannya melalui salah satu daripada dua cara:

* Daftar untuk pek pembangun pelajar GitHub di [education.github.com/pack](https://education.github.com/pack). Pek ini memberikan anda akses kepada pelbagai alat dan tawaran, termasuk GitHub dan Microsoft Azure. Selepas mendaftar untuk pek pembangun, anda boleh mengaktifkan tawaran Azure for Students.

* Daftar terus untuk akaun Azure for Students di [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Jika alamat e-mel sekolah anda tidak dikenali, laporkan [isu dalam repo ini](https://github.com/Microsoft/IoT-For-Beginners/issues) dan kami akan cuba menambahkannya ke dalam senarai kebenaran Azure for Students.

Jika anda bukan pelajar, atau tidak mempunyai alamat e-mel sekolah yang sah, anda boleh mendaftar untuk langganan Azure Free.

* Daftar untuk Langganan Azure Free di [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Perkhidmatan IoT awan

Broker MQTT ujian awam yang anda gunakan ialah alat yang bagus untuk pembelajaran, tetapi mempunyai beberapa kelemahan jika digunakan dalam persekitaran komersial:

* Kebolehpercayaan - ini perkhidmatan percuma tanpa sebarang jaminan dan boleh dihentikan pada bila-bila masa
* Keselamatan - perkhidmatan ini terbuka kepada umum, jadi sesiapa sahaja boleh mendengar telemetri anda atau menghantar arahan untuk mengawal perkakasan anda
* Prestasi - perkhidmatan ini direka untuk hanya beberapa mesej ujian, jadi tidak mampu mengendalikan jumlah mesej yang banyak
* Penemuan - tiada cara untuk mengetahui peranti yang disambungkan

Perkhidmatan IoT di awan menyelesaikan masalah ini. Perkhidmatan ini diselenggara oleh penyedia awan besar yang melabur banyak dalam kebolehpercayaan dan bersedia untuk menyelesaikan sebarang isu yang mungkin timbul. Ciri keselamatan terbina dalam menghalang penggodam daripada membaca data anda atau menghantar arahan berniat jahat. Perkhidmatan ini juga berprestasi tinggi, mampu mengendalikan berjuta-juta mesej setiap hari dan memanfaatkan awan untuk meningkatkan skala mengikut keperluan.

> 💁 Walaupun manfaat ini dikenakan bayaran bulanan, kebanyakan penyedia awan menawarkan versi percuma perkhidmatan IoT mereka dengan jumlah mesej harian atau bilangan peranti yang boleh disambungkan yang terhad. Versi percuma ini biasanya lebih daripada mencukupi untuk pembangun mempelajari perkhidmatan tersebut. Dalam pelajaran ini anda akan menggunakan versi percuma.

Peranti IoT bersambung kepada perkhidmatan awan sama ada menggunakan SDK peranti (pustaka yang menyediakan kod untuk menggunakan ciri-ciri perkhidmatan), atau secara langsung melalui protokol komunikasi seperti MQTT atau HTTP. SDK peranti biasanya merupakan pilihan yang paling mudah kerana SDK ini mengendalikan segala-galanya untuk anda, seperti mengetahui topik yang perlu diterbitkan atau dilanggan, serta cara mengendalikan keselamatan.

![Peranti bersambung kepada perkhidmatan menggunakan SDK peranti. Kod pelayan juga bersambung kepada perkhidmatan melalui SDK](../../../../../translated_images/ms/iot-service-connectivity.7e873847921a5d6f.webp)

Peranti anda kemudian berkomunikasi dengan bahagian lain aplikasi anda melalui perkhidmatan ini - serupa dengan cara anda menghantar telemetri dan menerima arahan melalui MQTT. Ini biasanya dilakukan menggunakan SDK perkhidmatan atau pustaka yang serupa. Mesej daripada peranti anda dihantar kepada perkhidmatan, lalu komponen lain aplikasi anda boleh membacanya, dan mesej juga boleh dihantar semula kepada peranti anda.

![Peranti tanpa kunci rahsia yang sah tidak dapat bersambung kepada perkhidmatan IoT](../../../../../translated_images/ms/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Perkhidmatan ini melaksanakan keselamatan dengan mengetahui semua peranti yang boleh bersambung dan menghantar data, sama ada dengan mendaftarkan peranti terlebih dahulu pada perkhidmatan atau dengan memberikan kunci rahsia atau sijil kepada peranti untuk digunakan bagi mendaftarkan diri pada perkhidmatan itu apabila pertama kali bersambung. Peranti yang tidak dikenali tidak dapat bersambung; jika cuba berbuat demikian, perkhidmatan akan menolak sambungan dan mengabaikan mesej yang dihantar oleh peranti tersebut.

✅ Buat kajian: Apakah keburukan perkhidmatan IoT terbuka yang membolehkan sebarang peranti atau kod bersambung? Bolehkah anda menemui contoh khusus penggodam yang mengambil kesempatan daripada keadaan ini?

Komponen lain aplikasi anda boleh bersambung kepada perkhidmatan IoT, mengetahui semua peranti yang bersambung atau berdaftar, dan berkomunikasi dengan peranti tersebut secara langsung, sama ada secara pukal atau satu demi satu.

> 💁 Perkhidmatan IoT juga melaksanakan keupayaan tambahan, dan penyedia awan mempunyai perkhidmatan serta aplikasi tambahan yang boleh disambungkan kepada perkhidmatan tersebut. Contohnya, jika anda mahu menyimpan semua mesej telemetri yang dihantar oleh semua peranti dalam pangkalan data, biasanya anda hanya perlu membuat beberapa klik dalam alat konfigurasi penyedia awan untuk menyambungkan perkhidmatan itu kepada pangkalan data dan menstrimkan data ke dalamnya.

## Cipta perkhidmatan IoT di awan

Memandangkan anda kini mempunyai langganan Azure, anda boleh mendaftar untuk perkhidmatan IoT. Perkhidmatan IoT daripada Microsoft dipanggil Azure IoT Hub.

![Logo Azure IoT Hub](../../../../../translated_images/ms/azure-iot-hub-logo.28a19de76d0a1932.webp)

Video di bawah memberikan gambaran ringkas tentang Azure IoT Hub:

[![Video gambaran keseluruhan Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Klik imej di atas untuk menonton video

✅ Luangkan sedikit masa untuk membuat kajian dan membaca gambaran keseluruhan IoT Hub dalam [dokumentasi Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Perkhidmatan awan yang tersedia dalam Azure boleh dikonfigurasikan melalui portal berasaskan web atau antara muka baris perintah (CLI). Untuk tugasan ini, anda akan menggunakan CLI.

### Tugasan - pasang Azure CLI

Untuk menggunakan Azure CLI, anda perlu memasangnya terlebih dahulu pada PC atau Mac anda.

1. Ikut arahan dalam [dokumentasi Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) untuk memasang CLI.

1. Azure CLI menyokong beberapa sambungan yang menambahkan keupayaan untuk mengurus pelbagai perkhidmatan Azure. Pasang sambungan IoT dengan menjalankan arahan berikut daripada baris perintah atau terminal anda:

    ```sh
    az extension add --name azure-iot
    ```

1. Jalankan arahan berikut daripada baris perintah atau terminal anda untuk log masuk ke langganan Azure anda melalui Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Jika anda mempunyai beberapa langganan Azure, seperti langganan yang disediakan oleh sekolah dan langganan Azure for Students anda sendiri, anda perlu memilih langganan yang ingin digunakan. Jalankan perintah berikut untuk menyenaraikan semua langganan yang boleh anda akses:

    ```sh
    az account list --output table
    ```

    Dalam output, anda akan melihat nama setiap langganan berserta `SubscriptionId`.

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

    Gantikan `<SubscriptionId>` dengan Id langganan yang ingin anda gunakan. Selepas menjalankan perintah ini, jalankan semula perintah untuk menyenaraikan akaun anda. Anda akan melihat lajur `IsDefault` ditandakan sebagai `True` untuk langganan yang baru sahaja anda tetapkan.

### Tugas - cipta kumpulan sumber

Perkhidmatan Azure, seperti tika IoT Hub, mesin maya, pangkalan data atau perkhidmatan AI, dirujuk sebagai **sumber**. Setiap sumber mesti berada dalam **Kumpulan Sumber**, pengumpulan logik bagi satu atau lebih sumber.

> 💁 Dengan menggunakan kumpulan sumber, anda boleh mengurus berbilang perkhidmatan serentak. Contohnya, setelah anda menyelesaikan semua pelajaran untuk projek ini, anda boleh memadamkan kumpulan sumber tersebut dan semua sumber di dalamnya akan dipadamkan secara automatik.

1. Terdapat beberapa pusat data Azure di seluruh dunia yang dibahagikan kepada rantau. Apabila anda mencipta sumber atau kumpulan sumber Azure, anda perlu menentukan lokasi penciptaannya. Jalankan perintah berikut untuk mendapatkan senarai lokasi:

    ```sh
    az account list-locations --output table
    ```

    Anda akan melihat senarai lokasi. Senarai ini akan panjang.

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

    Catat nilai daripada lajur `Name` bagi rantau yang paling hampir dengan anda. Anda boleh melihat rantau-rantau itu pada peta di [halaman geografi Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Jalankan perintah berikut untuk mencipta kumpulan sumber bernama `soil-moisture-sensor`. Nama kumpulan sumber mestilah unik dalam langganan anda.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Gantikan `<location>` dengan lokasi yang anda pilih dalam langkah sebelumnya.

### Tugas - cipta IoT Hub

Kini anda boleh mencipta sumber IoT Hub dalam kumpulan sumber anda.

1. Gunakan perintah berikut untuk mencipta sumber IoT Hub anda:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama untuk hab anda. Nama ini mestilah unik di seluruh dunia - iaitu, tiada IoT Hub lain yang dicipta oleh sesiapa pun boleh mempunyai nama yang sama. Nama ini digunakan dalam URL yang menuju ke hab, jadi nama tersebut perlu unik. Gunakan sesuatu seperti `soil-moisture-sensor-` dan tambahkan pengecam unik di hujungnya, seperti beberapa perkataan rawak atau nama anda.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub akan dicipta. Proses ini mungkin mengambil masa kira-kira seminit.

## Berkomunikasi dengan IoT Hub

Dalam pelajaran sebelumnya, anda menggunakan MQTT dan menghantar mesej berulang-alik pada topik yang berbeza, dengan tujuan yang berbeza bagi setiap topik. Daripada menghantar mesej melalui topik yang berbeza, IoT Hub menyediakan beberapa cara yang ditetapkan untuk peranti berkomunikasi dengan Hub, atau untuk Hub berkomunikasi dengan peranti.

> 💁 Di sebalik tabir, komunikasi antara IoT Hub dengan peranti anda ini boleh menggunakan MQTT, HTTPS atau AMQP.

* Peranti ke awan (D2C) mesej - ini ialah mesej yang dihantar daripada peranti ke IoT Hub, seperti telemetri. Mesej ini kemudiannya boleh dibaca daripada IoT Hub oleh kod aplikasi anda.

    > 🎓 Di sebalik tabir, IoT Hub menggunakan perkhidmatan Azure yang dipanggil [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Apabila anda menulis kod untuk membaca mesej yang dihantar ke hab, mesej ini sering dipanggil peristiwa.

* Awan ke peranti (C2D) mesej - ini ialah mesej yang dihantar daripada kod aplikasi, melalui IoT Hub, ke peranti IoT

* Permintaan kaedah langsung - ini ialah mesej yang dihantar daripada kod aplikasi melalui IoT Hub ke peranti IoT untuk meminta peranti melakukan sesuatu, seperti mengawal penggerak. Mesej ini memerlukan respons supaya kod aplikasi anda dapat mengetahui sama ada permintaan itu berjaya diproses.

* Kembar peranti - ini ialah dokumen JSON yang disegerakkan antara peranti dengan IoT Hub, dan digunakan untuk menyimpan tetapan atau sifat lain yang sama ada dilaporkan oleh peranti atau perlu ditetapkan pada peranti (yang dikenali sebagai yang dikehendaki) oleh IoT Hub.

IoT Hub boleh menyimpan mesej dan permintaan kaedah langsung untuk tempoh yang boleh dikonfigurasikan (secara lalai selama satu hari), jadi jika peranti atau kod aplikasi terputus sambungan, mesej yang dihantar semasa ia luar talian masih boleh diambil selepas sambungan dipulihkan. Kembar peranti disimpan secara kekal dalam IoT Hub, jadi peranti boleh menyambung semula pada bila-bila masa dan mendapatkan kembar peranti terkini.

✅ Buat sedikit kajian: Baca lebih lanjut tentang jenis mesej ini dalam [panduan komunikasi peranti ke awan](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), dan [panduan komunikasi awan ke peranti](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) dalam dokumentasi IoT Hub.

## Sambungkan peranti anda kepada perkhidmatan IoT

Setelah hab dicipta, peranti IoT anda boleh menyambung kepadanya. Hanya peranti yang berdaftar boleh menyambung kepada perkhidmatan, jadi anda perlu mendaftarkan peranti anda terlebih dahulu. Selepas mendaftar, anda boleh mendapatkan rentetan sambungan yang boleh digunakan oleh peranti untuk menyambung. Rentetan sambungan ini khusus untuk peranti dan mengandungi maklumat tentang IoT Hub, peranti serta kunci rahsia yang membolehkan peranti ini menyambung.

> 🎓 Rentetan sambungan ialah istilah umum bagi teks yang mengandungi butiran sambungan. Rentetan ini digunakan semasa menyambung kepada IoT Hub, pangkalan data dan banyak perkhidmatan lain. Biasanya, rentetan ini mengandungi pengecam perkhidmatan, seperti URL, dan maklumat keselamatan seperti kunci rahsia. Maklumat ini dihantar kepada SDK untuk menyambung kepada perkhidmatan.

> ⚠️ Rentetan sambungan hendaklah disimpan dengan selamat! Keselamatan akan dibincangkan dengan lebih terperinci dalam pelajaran akan datang.

### Tugas - daftarkan peranti IoT anda

Peranti IoT boleh didaftarkan dengan IoT Hub anda menggunakan Azure CLI.

1. Jalankan perintah berikut untuk mendaftarkan peranti:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Apabila peranti IoT anda menyambung kepada IoT Hub menggunakan SDK, peranti itu perlu menggunakan rentetan sambungan yang memberikan URL hab berserta kunci rahsia. Jalankan perintah berikut untuk mendapatkan rentetan sambungan:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

1. Simpan rentetan sambungan yang dipaparkan dalam output kerana anda akan memerlukannya kemudian.

### Tugas - sambungkan peranti IoT anda kepada awan

Ikuti panduan yang berkaitan untuk menyambungkan peranti IoT anda kepada awan:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-connect-hub.md)

### Tugas - pantau peristiwa

Buat masa ini, anda tidak akan mengemas kini kod pelayan anda. Sebaliknya, anda boleh menggunakan Azure CLI untuk memantau peristiwa daripada peranti IoT anda.

1. Pastikan peranti IoT anda sedang berjalan dan menghantar nilai telemetri kelembapan tanah

1. Jalankan perintah berikut dalam gesaan perintah atau terminal anda untuk memantau mesej yang dihantar ke IoT Hub anda:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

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

    Kandungan `payload` akan sepadan dengan mesej yang dihantar oleh peranti IoT anda.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Mesej ini mempunyai beberapa sifat yang ditambahkan secara automatik, seperti cap masa penghantarannya. Sifat ini dikenali sebagai *anotasi*. Untuk melihat semua anotasi mesej, gunakan perintah berikut:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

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

    Nilai masa dalam anotasi menggunakan [masa UNIX](https://wikipedia.org/wiki/Unix_time), yang mewakili bilangan saat sejak tengah malam pada 1<sup>hb</sup> Januari 1970.

    Exit the event monitor when you are done.

### Tugas - kawal peranti IoT anda

Anda juga boleh menggunakan Azure CLI untuk memanggil kaedah langsung pada peranti IoT anda.

1. Jalankan perintah berikut dalam gesaan perintah atau terminal anda untuk memanggil kaedah `relay_on` pada peranti IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Ulangi langkah di atas, tetapi tetapkan `--method-name` kepada `relay_off`. Anda akan melihat geganti dimatikan dan output yang sepadan daripada peranti IoT.

---

## 🚀 Cabaran

Peringkat percuma IoT Hub membenarkan 8,000 mesej sehari. Kod yang anda tulis menghantar mesej telemetri setiap 10 saat. Berapakah jumlah mesej sehari jika satu mesej dihantar setiap 10 saat?

Fikirkan tentang kekerapan ukuran kelembapan tanah patut dihantar. Bagaimanakah anda boleh mengubah kod anda supaya kekal dalam had peringkat percuma dan membuat semakan sekerap yang diperlukan tetapi tidak terlalu kerap? Bagaimana pula jika anda ingin menambah peranti kedua?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Ulasan & pembelajaran kendiri

SDK IoT Hub ialah sumber terbuka untuk Arduino dan Python. Dalam repositori kod di GitHub, terdapat beberapa contoh yang menunjukkan cara menggunakan pelbagai ciri IoT Hub.

* Jika anda menggunakan Wio Terminal, lihat [contoh Arduino di GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Jika anda menggunakan Raspberry Pi atau peranti maya, lihat [contoh Python di GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Tugasan

[Ketahui tentang perkhidmatan awan](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->