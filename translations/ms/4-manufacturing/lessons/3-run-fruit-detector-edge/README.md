# Jalankan pengesan buah anda pada pinggir

![Gambaran keseluruhan pelajaran ini dalam bentuk nota lakaran](../../../../../translated_images/ms/lesson-17.bc333c3c35ba8e42.webp)

> Nota lakaran oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Video ini memberikan gambaran keseluruhan tentang cara menjalankan pengelas imej pada peranti IoT, iaitu topik yang dibincangkan dalam pelajaran ini.

[![Custom Vision AI pada Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Pengenalan

Dalam pelajaran lepas, anda menggunakan pengelas imej untuk mengelaskan buah masak dan belum masak dengan menghantar imej yang ditangkap oleh kamera pada peranti IoT anda melalui internet ke perkhidmatan awan. Panggilan ini mengambil masa, memerlukan wang dan, bergantung pada jenis data imej yang anda gunakan, boleh membawa implikasi terhadap privasi.

Dalam pelajaran ini anda akan mempelajari cara menjalankan model pembelajaran mesin (ML) pada pinggir - pada peranti IoT yang berjalan pada rangkaian anda sendiri dan bukannya dalam awan. Anda akan mempelajari kelebihan dan kekurangan pengkomputeran pinggir berbanding pengkomputeran awan, cara menggunakan model AI anda pada pinggir dan cara mengaksesnya daripada peranti IoT anda.

Dalam pelajaran ini kita akan membincangkan:

* [Pengkomputeran pinggir](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Daftarkan peranti IoT Edge](#register-an-iot-edge-device)
* [Sediakan peranti IoT Edge](#set-up-an-iot-edge-device)
* [Eksport model anda](#export-your-model)
* [Sediakan kontena anda untuk penggunaan](#prepare-your-container-for-deployment)
* [Gunakan kontena anda](#deploy-your-container)
* [Gunakan peranti IoT Edge anda](#use-your-iot-edge-device)

## Pengkomputeran pinggir

Pengkomputeran pinggir melibatkan penggunaan komputer yang memproses data IoT sedekat mungkin dengan tempat data itu dijana. Daripada pemprosesan ini dilakukan dalam awan, ia dipindahkan ke pinggir awan - rangkaian dalaman anda.

![Gambar rajah seni bina yang menunjukkan perkhidmatan internet dalam awan dan peranti IoT pada rangkaian setempat](../../../../../translated_images/ms/cloud-without-edge.b4da641f6022c95e.webp)

Dalam pelajaran setakat ini, anda telah menggunakan peranti yang mengumpulkan data dan menghantarnya ke awan untuk dianalisis, dengan menjalankan fungsi tanpa pelayan atau model AI dalam awan.

![Gambar rajah seni bina yang menunjukkan peranti IoT pada rangkaian setempat yang bersambung kepada peranti pinggir, dan peranti pinggir tersebut bersambung ke awan](../../../../../translated_images/ms/cloud-with-edge.1e26462c62c126fe.webp)

Pengkomputeran pinggir melibatkan pemindahan sebahagian perkhidmatan awan keluar dari awan ke komputer yang berjalan pada rangkaian yang sama dengan peranti IoT, dan hanya berkomunikasi dengan awan jika perlu. Contohnya, anda boleh menjalankan model AI pada peranti pinggir untuk menganalisis kematangan buah, dan hanya menghantar hasil analisis kembali ke awan, seperti bilangan buah masak berbanding buah yang belum masak.

✅ Fikirkan tentang aplikasi IoT yang telah anda bina setakat ini. Bahagian manakah yang boleh dipindahkan ke pinggir?

### Kelebihan

Kelebihan pengkomputeran pinggir ialah:

1. **Kelajuan** - pengkomputeran pinggir sesuai untuk data yang sensitif terhadap masa kerana tindakan dilakukan pada rangkaian yang sama dengan peranti, bukannya membuat panggilan melalui internet. Ini membolehkan kelajuan yang lebih tinggi kerana rangkaian dalaman boleh beroperasi jauh lebih pantas daripada sambungan internet, dan data bergerak pada jarak yang lebih pendek.

    > 💁 Walaupun kabel optik yang digunakan untuk sambungan internet membolehkan data bergerak pada kelajuan cahaya, data boleh mengambil masa untuk bergerak merentasi dunia ke penyedia awan. Contohnya, jika anda menghantar data dari Eropah ke perkhidmatan awan di AS, data mengambil sekurang-kurangnya 28 ms untuk merentasi Atlantik melalui kabel optik. Ini belum mengambil kira masa yang diperlukan untuk membawa data ke kabel transatlantik, menukar isyarat elektrik kepada isyarat cahaya dan menukarkannya semula di hujung satu lagi, kemudian menghantarnya dari kabel optik ke penyedia awan.

    Pengkomputeran pinggir juga memerlukan kurang trafik rangkaian, sekali gus mengurangkan risiko data anda menjadi perlahan akibat kesesakan pada lebar jalur sambungan internet yang terhad.

1. **Kebolehcapaian di lokasi terpencil** - pengkomputeran pinggir berfungsi apabila sambungan anda terhad atau tiada, atau apabila sambungan terlalu mahal untuk digunakan secara berterusan. Contohnya, ketika bekerja di kawasan bencana kemanusiaan yang mempunyai infrastruktur terhad atau di negara membangun.

1. **Kos yang lebih rendah** - melaksanakan pengumpulan, penyimpanan dan analisis data serta mencetuskan tindakan pada peranti pinggir mengurangkan penggunaan perkhidmatan awan, yang boleh mengurangkan kos keseluruhan aplikasi IoT anda. Sejak kebelakangan ini, semakin banyak peranti direka untuk pengkomputeran pinggir, seperti papan pemecut AI [Jetson Nano daripada NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), yang boleh menjalankan beban kerja AI menggunakan perkakasan berasaskan GPU pada peranti yang berharga kurang daripada AS$100.

1. **Privasi dan keselamatan** - dengan pengkomputeran pinggir, data kekal pada rangkaian anda dan tidak dimuat naik ke awan. Ini sering diutamakan untuk maklumat sensitif dan maklumat yang boleh mengenal pasti individu, terutamanya kerana data tidak perlu disimpan selepas dianalisis, sekali gus mengurangkan risiko kebocoran data dengan ketara. Contohnya termasuk data perubatan dan rakaman kamera keselamatan.

1. **Mengendalikan peranti yang tidak selamat** - jika anda mempunyai peranti dengan kelemahan keselamatan yang diketahui dan anda tidak mahu menyambungkannya secara langsung ke rangkaian anda atau internet, anda boleh menyambungkannya pada rangkaian berasingan kepada peranti IoT Edge yang bertindak sebagai get laluan. Peranti pinggir ini juga boleh mempunyai sambungan ke rangkaian anda yang lebih luas atau internet, dan mengurus aliran data dua hala.

1. **Sokongan untuk peranti yang tidak serasi** - jika anda mempunyai peranti yang tidak dapat bersambung ke IoT Hub, contohnya peranti yang hanya boleh bersambung menggunakan sambungan HTTP atau peranti yang hanya mempunyai Bluetooth untuk bersambung, anda boleh menggunakan peranti IoT Edge sebagai peranti get laluan untuk memajukan mesej ke IoT Hub.

✅ Buat sedikit kajian: Apakah kelebihan lain yang mungkin ada pada pengkomputeran pinggir?

### Kekurangan

Pengkomputeran pinggir mempunyai kekurangan, dan awan mungkin menjadi pilihan yang lebih baik dalam keadaan berikut:

1. **Skala dan fleksibiliti** - pengkomputeran awan boleh menyesuaikan diri dengan keperluan rangkaian dan data dalam masa nyata dengan menambah atau mengurangkan pelayan dan sumber lain. Untuk menambah komputer pinggir, lebih banyak peranti perlu ditambah secara manual.

1. **Kebolehpercayaan dan daya tahan** - pengkomputeran awan menyediakan berbilang pelayan, selalunya di beberapa lokasi, untuk redundansi dan pemulihan bencana. Untuk mendapatkan tahap redundansi yang sama pada pinggir, pelaburan yang besar dan banyak kerja konfigurasi diperlukan.

1. **Penyelenggaraan** - penyedia perkhidmatan awan menyediakan penyelenggaraan dan kemas kini sistem.

✅ Buat sedikit kajian: Apakah kekurangan lain yang mungkin ada pada pengkomputeran pinggir?

Kekurangan ini sebenarnya bertentangan dengan kelebihan penggunaan awan - anda perlu membina dan mengurus peranti ini sendiri, dan bukannya bergantung pada kepakaran dan skala penyedia awan.

Sesetengah risiko dikurangkan oleh sifat pengkomputeran pinggir itu sendiri. Contohnya, jika anda mempunyai peranti pinggir yang berjalan di kilang untuk mengumpulkan data daripada mesin, anda tidak perlu memikirkan sesetengah senario pemulihan bencana. Jika bekalan elektrik ke kilang terputus, anda tidak memerlukan peranti pinggir sandaran kerana mesin yang menjana data untuk diproses oleh peranti pinggir juga tidak mempunyai bekalan elektrik.

Untuk sistem IoT, anda selalunya memerlukan gabungan pengkomputeran awan dan pinggir, dengan memanfaatkan setiap perkhidmatan berdasarkan keperluan sistem, pelanggan dan penyelenggaranya.

## Azure IoT Edge

![Logo Azure IoT Edge](../../../../../translated_images/ms/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge ialah perkhidmatan yang boleh membantu anda memindahkan beban kerja keluar dari awan ke pinggir. Anda menyediakan peranti sebagai peranti pinggir dan boleh menggunakan kod pada peranti pinggir itu dari awan. Ini membolehkan anda menggabungkan keupayaan awan dan pinggir.

> 🎓 *Beban kerja* ialah istilah untuk sebarang perkhidmatan yang melakukan sesuatu tugas, seperti model AI, aplikasi atau fungsi tanpa pelayan.

Contohnya, anda boleh melatih pengelas imej dalam awan, kemudian menggunakannya pada peranti pinggir dari awan. Peranti IoT anda kemudian menghantar imej ke peranti pinggir untuk pengelasan, dan bukannya menghantar imej melalui internet. Jika anda perlu menggunakan lelaran baharu model tersebut, anda boleh melatihnya dalam awan dan menggunakan IoT Edge untuk mengemas kini model pada peranti pinggir kepada lelaran baharu itu.

> 🎓 Perisian yang digunakan pada IoT Edge dikenali sebagai *modul*. Secara lalai, IoT Edge menjalankan modul yang berkomunikasi dengan IoT Hub, seperti modul `edgeAgent` dan `edgeHub` . Apabila anda menggunakan pengelas imej, ia digunakan sebagai modul tambahan.

IoT Edge terbina dalam IoT Hub, jadi anda boleh mengurus peranti pinggir menggunakan perkhidmatan yang sama seperti yang anda gunakan untuk mengurus peranti IoT, dengan tahap keselamatan yang sama.

IoT Edge menjalankan kod daripada *kontena* - aplikasi kendiri yang dijalankan secara terasing daripada aplikasi lain pada komputer anda. Apabila anda menjalankan kontena, ia bertindak seperti komputer berasingan yang berjalan di dalam komputer anda, dengan perisian, perkhidmatan dan aplikasinya sendiri. Kebanyakan masa, kontena tidak dapat mengakses apa-apa pada komputer anda melainkan anda memilih untuk berkongsi sesuatu seperti folder dengan kontena itu. Kontena kemudian mendedahkan perkhidmatan melalui port terbuka yang boleh anda sambungkan atau dedahkan kepada rangkaian anda.

![Permintaan web yang dialihkan ke kontena](../../../../../translated_images/ms/container-web-browser.4ee81dd4f0d8838c.webp)

Contohnya, anda boleh mempunyai kontena dengan laman web yang berjalan pada port 80, iaitu port HTTP lalai, dan kemudian mendedahkannya daripada komputer anda juga pada port 80.

✅ Buat sedikit kajian: Baca tentang kontena dan perkhidmatan seperti Docker atau Moby.

Anda boleh menggunakan Custom Vision untuk memuat turun pengelas imej dan menggunakannya sebagai kontena, sama ada berjalan terus pada peranti atau digunakan melalui IoT Edge. Setelah berjalan dalam kontena, pengelas tersebut boleh diakses menggunakan REST API yang sama seperti versi awan, tetapi dengan titik akhir yang menghala ke peranti Edge yang menjalankan kontena itu.

## Daftarkan peranti IoT Edge

Untuk menggunakan peranti IoT Edge, peranti itu perlu didaftarkan dalam IoT Hub.

### Tugas - daftarkan peranti IoT Edge

1. Cipta IoT Hub dalam kumpulan sumber `fruit-quality-detector` . Berikannya nama unik berdasarkan `fruit-quality-detector`.

1. Daftarkan peranti IoT Edge bernama `fruit-quality-detector-edge` dalam IoT Hub anda. Perintah untuk melakukannya serupa dengan yang digunakan untuk mendaftarkan peranti bukan pinggir, kecuali anda memberikan bendera `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama IoT Hub anda.

1. Dapatkan rentetan sambungan untuk peranti anda menggunakan perintah berikut:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama IoT Hub anda.

    Take a copy of the connection string that is shown in the output.

## Sediakan peranti IoT Edge

Setelah anda mendaftarkan peranti pinggir dalam IoT Hub anda, anda boleh menyediakan peranti pinggir tersebut.

### Tugas - Pasang dan mulakan IoT Edge Runtime

**Masa jalan IoT Edge hanya menjalankan kontena Linux.** Ia boleh dijalankan pada Linux atau pada Windows menggunakan Mesin Maya Linux.

* Jika anda menggunakan Raspberry Pi sebagai peranti IoT anda, peranti ini menjalankan versi Linux yang disokong dan boleh mengehoskan masa jalan IoT Edge. Ikuti [panduan memasang Azure IoT Edge untuk Linux dalam Microsoft docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) untuk memasang IoT Edge dan menetapkan rentetan sambungan.

    > 💁 Ingat, Raspberry Pi OS ialah varian Debian Linux.

* Jika anda tidak menggunakan Raspberry Pi tetapi mempunyai komputer Linux, anda boleh menjalankan masa jalan IoT Edge. Ikuti [panduan memasang Azure IoT Edge untuk Linux dalam Microsoft docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) untuk memasang IoT Edge dan menetapkan rentetan sambungan.

* Jika anda menggunakan Windows, anda boleh memasang masa jalan IoT Edge dalam Mesin Maya Linux dengan mengikuti [bahagian pemasangan dan permulaan masa jalan IoT Edge dalam panduan mula pantas menggunakan modul IoT Edge pertama anda pada peranti Windows dalam Microsoft docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Anda boleh berhenti apabila sampai ke bahagian *Deploy a module* .

* Jika anda menggunakan macOS, anda boleh mencipta mesin maya (VM) dalam awan untuk digunakan sebagai peranti IoT Edge anda. Ini ialah komputer yang boleh anda cipta dalam awan dan akses melalui internet. Anda boleh mencipta VM Linux yang telah dipasang IoT Edge. Ikuti [panduan mencipta mesin maya yang menjalankan IoT Edge](vm-iotedge.md) untuk mendapatkan arahan tentang cara melakukannya.

## Eksport model anda

Untuk menjalankan pengelas pada pinggir, ia perlu dieksport daripada Custom Vision. Custom Vision boleh menjana dua jenis model - model standard dan model padat. Model padat menggunakan pelbagai teknik untuk mengurangkan saiz model, menjadikannya cukup kecil untuk dimuat turun dan digunakan pada peranti IoT.

Apabila anda mencipta pengelas imej, anda menggunakan domain *Food* , iaitu versi model yang dioptimumkan untuk latihan menggunakan imej makanan. Dalam Custom Vision, anda menukar domain projek anda dan menggunakan data latihan anda untuk melatih model baharu dengan domain baharu tersebut. Semua domain yang disokong oleh Custom Vision tersedia dalam versi standard dan padat.

### Tugas - latih model anda menggunakan Food (padat) sebagai domain

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai) dan log masuk jika anda belum membukanya. Kemudian buka projek `fruit-quality-detector` anda.

1. Pilih butang **Settings** tersebut (ikon ⚙)

1. Dalam senarai *Domains* , pilih *Food (compact)*

1. Di bawah *Keupayaan Eksport*, pastikan *Platform asas (Tensorflow, CoreML, ONNX, ...)* dipilih.

1. Di bahagian bawah halaman Settings, pilih **Simpan Perubahan**.

1. Latih semula model dengan butang **Latih** dengan memilih *Latihan pantas*.

### Tugasan - eksport model anda

Setelah model dilatih, model itu perlu dieksport sebagai bekas.

1. Pilih tab **Prestasi** dan cari lelaran terbaharu anda yang dilatih menggunakan domain padat.

1. Pilih butang **Eksport** di bahagian atas.

1. Pilih **DockerFile**, kemudian pilih versi yang sepadan dengan peranti edge anda:

    * Jika anda menjalankan IoT Edge pada komputer Linux, komputer Windows atau Mesin Maya, pilih versi *Linux* .
    * Jika anda menjalankan IoT Edge pada Raspberry Pi, pilih versi *ARM (Raspberry Pi 3)* .

    > 🎓 Docker ialah salah satu alat yang paling popular untuk mengurus bekas, dan DockerFile ialah set arahan tentang cara menyediakan bekas tersebut.

1. Pilih **Eksport** untuk meminta Custom Vision mencipta fail yang berkaitan, kemudian **Muat Turun** untuk memuat turunnya dalam fail zip.

1. Simpan fail itu ke komputer anda, kemudian nyahzip folder tersebut.

## Sediakan bekas anda untuk pelaksanaan

![Bekas dibina, kemudian dihantar ke pendaftaran bekas, lalu dilaksanakan pada peranti edge daripada pendaftaran bekas menggunakan IoT Edge](../../../../../translated_images/ms/container-edge-flow.c246050dd60ceefd.webp)

Selepas memuat turun model anda, model itu perlu dibina menjadi bekas, kemudian dihantar ke pendaftaran bekas — lokasi dalam talian tempat anda boleh menyimpan bekas. IoT Edge kemudian boleh memuat turun bekas daripada pendaftaran itu dan menghantarnya ke peranti anda.

![Logo Azure Container Registry](../../../../../translated_images/ms/azure-container-registry-logo.09494206991d4b29.webp)

Pendaftaran bekas yang akan anda gunakan untuk pelajaran ini ialah Azure Container Registry. Perkhidmatan ini tidak percuma, jadi untuk menjimatkan wang, pastikan anda [membersihkan projek anda](../../../clean-up.md) setelah selesai.

> 💁 Anda boleh melihat kos penggunaan Azure Container Registry pada [halaman harga Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Tugasan - pasang Docker

Untuk membina dan melaksanakan pengelas, anda mungkin perlu memasang [Docker](https://www.docker.com/).

Anda hanya perlu melakukan ini jika anda merancang untuk membina bekas anda pada peranti yang berbeza daripada peranti tempat anda memasang IoT Edge — Docker dipasang untuk anda sebagai sebahagian daripada pemasangan IoT Edge.

1. Jika anda membina bekas Docker pada peranti yang berbeza daripada peranti IoT Edge anda, ikut arahan pemasangan Docker pada [halaman pemasangan Docker](https://www.docker.com/products/docker-desktop) untuk memasang Docker Desktop atau enjin Docker. Pastikan ia berjalan selepas pemasangan.

### Tugasan - cipta sumber pendaftaran bekas

1. Jalankan arahan berikut daripada Terminal atau gesaan arahan anda untuk mencipta sumber Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Gantikan `<Container registry name>` dengan nama unik untuk pendaftaran bekas anda, menggunakan huruf dan nombor sahaja. Gunakan nama `fruitqualitydetector`sebagai asas. Nama ini menjadi sebahagian daripada URL untuk mengakses pendaftaran bekas, jadi nama itu mestilah unik di seluruh dunia.

1. Log masuk ke Azure Container Registry dengan arahan berikut:

    ```sh
    az acr login --name <Container registry name>
    ```

    Gantikan `<Container registry name>` dengan nama yang anda gunakan untuk pendaftaran bekas anda.

1. Tetapkan pendaftaran bekas kepada mod pentadbir supaya anda boleh menjana kata laluan dengan arahan berikut:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Gantikan `<Container registry name>` dengan nama yang anda gunakan untuk pendaftaran bekas anda.

1. Jana kata laluan untuk pendaftaran bekas anda dengan arahan berikut:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Gantikan `<Container registry name>` dengan nama yang anda gunakan untuk pendaftaran bekas anda.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Tugasan - bina bekas anda

Fail yang anda muat turun daripada Custom Vision ialah DockerFile yang mengandungi arahan tentang cara membina bekas, bersama kod aplikasi yang akan dijalankan di dalam bekas untuk menjadi hos model Custom Vision anda, serta REST API untuk memanggilnya. Anda boleh menggunakan Docker untuk membina bekas bertag daripada DockerFile, kemudian menghantarnya ke pendaftaran bekas anda.

> 🎓 Bekas diberikan tag yang menetapkan nama dan versinya. Apabila anda perlu mengemas kini bekas, anda boleh membinanya dengan tag yang sama tetapi versi yang lebih baharu.

1. Buka terminal atau gesaan arahan anda dan pergi ke model yang telah dinyahzip dan dimuat turun daripada Custom Vision.

1. Jalankan arahan berikut untuk membina dan menandakan imej:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Gantikan `<platform>` dengan platform tempat bekas ini akan dijalankan. Jika anda menjalankan IoT Edge pada Raspberry Pi, tetapkan nilai ini kepada `linux/armhf`, jika tidak, tetapkan kepada `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Tugasan - hantar bekas anda ke pendaftaran bekas

1. Gunakan arahan berikut untuk menghantar bekas anda ke pendaftaran bekas:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Gantikan `<Container registry name>` dengan nama yang anda gunakan untuk pendaftaran bekas anda.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Untuk mengesahkan penghantaran, anda boleh menyenaraikan bekas dalam pendaftaran anda dengan arahan berikut:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Gantikan `<Container registry name>` dengan nama yang anda gunakan untuk pendaftaran bekas anda.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Anda akan melihat pengelas anda disenaraikan dalam output.

## Laksanakan bekas anda

Bekas anda kini boleh dilaksanakan pada peranti IoT Edge anda. Untuk melaksanakannya, anda perlu menentukan manifes pelaksanaan — dokumen JSON yang menyenaraikan modul yang akan dilaksanakan pada peranti edge.

### Tugasan - cipta manifes pelaksanaan

1. Cipta fail baharu bernama `deployment.json` di suatu tempat pada komputer anda.

1. Tambahkan perkara berikut pada fail ini:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Anda boleh menemui fail ini dalam folder [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Daripada folder yang mengandungi manifes pelaksanaan anda, jalankan arahan berikut:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama IoT Hub anda.

    The image classifier module will be deployed to your edge device.

### Tugasan - sahkan pengelas sedang berjalan

1. Sambungkan ke peranti edge IoT:

    * Jika anda menggunakan Raspberry Pi untuk menjalankan IoT Edge, sambungkan menggunakan ssh daripada terminal anda atau melalui sesi SSH jauh dalam VS Code
    * Jika anda menjalankan IoT Edge dalam bekas Linux pada Windows, ikut langkah dalam [panduan mengesahkan konfigurasi berjaya](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) untuk menyambung ke peranti IoT Edge.
    * Jika anda menjalankan IoT Edge pada mesin maya, anda boleh menggunakan SSH untuk menyambung ke mesin itu dengan `adminUsername` dan `password` yang anda tetapkan semasa mencipta VM, serta menggunakan alamat IP atau nama DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Atau:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Masukkan kata laluan anda apabila diminta

1. Setelah disambungkan, jalankan arahan berikut untuk mendapatkan senarai modul IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Anda mungkin perlu menjalankan arahan ini dengan `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Semak log untuk modul Image classifier dengan arahan berikut:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Anda mungkin perlu menjalankan arahan ini dengan `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Tugasan - uji pengelas imej

1. Anda boleh menggunakan CURL untuk menguji pengelas imej menggunakan alamat IP atau nama hos komputer yang menjalankan ejen IoT Edge. Cari alamat IP:

    * Jika anda menggunakan mesin yang sama dengan mesin tempat IoT Edge berjalan, anda boleh menggunakan `localhost` sebagai nama hos.
    * Jika anda menggunakan VM, anda boleh menggunakan alamat IP atau nama DNS VM
    * Jika tidak, anda boleh mendapatkan alamat IP mesin yang menjalankan IoT Edge:
      * Pada Windows 10, ikut panduan [mencari alamat IP anda](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Pada macOS, ikut panduan [cara mencari alamat IP anda pada Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Pada Linux, ikut bahagian tentang mencari alamat IP peribadi anda dalam [panduan cara mencari alamat IP anda dalam Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Anda boleh menguji bekas menggunakan fail setempat dengan menjalankan arahan curl berikut:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Gantikan `<IP address or name>` dengan alamat IP atau nama hos komputer yang menjalankan IoT Edge. Gantikan `<file_Name>` dengan nama fail yang hendak diuji.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Anda tidak perlu memberikan kunci ramalan di sini kerana ini tidak menggunakan sumber Azure. Sebaliknya, keselamatan akan dikonfigurasikan pada rangkaian dalaman berdasarkan keperluan keselamatan dalaman, dan bukannya bergantung pada titik akhir awam dan kunci API.

## Gunakan peranti IoT Edge anda

Kini setelah Image Classifier anda dilaksanakan pada peranti IoT Edge, anda boleh menggunakannya daripada peranti IoT anda.

### Tugasan - gunakan peranti IoT Edge anda

Ikuti panduan yang berkaitan untuk mengelaskan imej menggunakan pengelas IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer.md)

### Latih semula model

Salah satu kelemahan menjalankan pengelas imej pada IoT Edge ialah pengelas tersebut tidak disambungkan kepada projek Custom Vision anda. Jika anda melihat tab **Ramalan** dalam Custom Vision, anda tidak akan melihat imej yang dikelaskan menggunakan pengelas berasaskan Edge.

Inilah tingkah laku yang dijangka — imej tidak dihantar ke awan untuk pengelasan, jadi imej tersebut tidak akan tersedia di awan. Salah satu kelebihan menggunakan IoT Edge ialah privasi, yang memastikan imej tidak meninggalkan rangkaian anda. Selain itu, anda boleh bekerja di luar talian tanpa perlu memuat naik imej apabila peranti tidak mempunyai sambungan internet. Kelemahannya ialah penambahbaikan model anda — anda perlu melaksanakan cara lain untuk menyimpan imej supaya imej itu boleh dikelaskan semula secara manual bagi menambah baik dan melatih semula pengelas imej.

✅ Fikirkan cara untuk memuat naik imej bagi melatih semula pengelas.

---

## 🚀 Cabaran

Menjalankan model AI pada peranti edge boleh menjadi lebih pantas berbanding di awan — laluan rangkaiannya lebih pendek. Model itu juga boleh menjadi lebih perlahan kerana perkakasan yang menjalankannya mungkin tidak sekuat perkakasan awan.

Lakukan beberapa pengukuran masa dan bandingkan sama ada panggilan kepada peranti edge anda lebih pantas atau lebih perlahan berbanding panggilan kepada awan. Fikirkan sebab yang dapat menjelaskan perbezaan itu, atau sebab tiada perbezaan. Buat kajian tentang cara menjalankan model AI dengan lebih pantas pada edge menggunakan perkakasan khusus.

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Ulang kaji & pembelajaran kendiri

* Baca lebih lanjut tentang bekas pada [halaman pemayaan peringkat OS di Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Baca lebih lanjut tentang pengkomputeran edge, dengan penekanan pada cara 5G boleh membantu mengembangkan pengkomputeran edge dalam [artikel apakah itu pengkomputeran edge dan mengapa ia penting? di NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Ketahui lebih lanjut tentang menjalankan perkhidmatan AI dalam IoT Edge dengan menonton [episod Learn Live di Microsoft Channel9 tentang cara menggunakan Azure IoT Edge pada perkhidmatan AI siap bina pada Edge untuk mengesan bahasa](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Tugasan

[Jalankan perkhidmatan lain pada edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->