# Jalankan detektor buah Anda di edge

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Video ini memberikan ikhtisar tentang cara menjalankan pengklasifikasi gambar pada perangkat IoT, topik yang dibahas dalam pelajaran ini.

[![Custom Vision AI di Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Pendahuluan

Pada pelajaran sebelumnya, Anda menggunakan pengklasifikasi gambar untuk mengklasifikasikan buah yang matang dan belum matang, dengan mengirimkan gambar yang diambil oleh kamera pada perangkat IoT melalui internet ke layanan cloud. Panggilan ini membutuhkan waktu, memerlukan biaya, dan bergantung pada jenis data gambar yang Anda gunakan, dapat menimbulkan implikasi privasi.

Dalam pelajaran ini, Anda akan mempelajari cara menjalankan model pembelajaran mesin (ML) di edge — pada perangkat IoT yang berjalan di jaringan Anda sendiri, bukan di cloud. Anda akan mempelajari manfaat dan kekurangan komputasi edge dibandingkan komputasi cloud, cara menerapkan model AI ke edge, dan cara mengaksesnya dari perangkat IoT Anda.

Dalam pelajaran ini kita akan membahas:

* [Komputasi edge](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Mendaftarkan perangkat IoT Edge](#register-an-iot-edge-device)
* [Menyiapkan perangkat IoT Edge](#set-up-an-iot-edge-device)
* [Mengekspor model](#export-your-model)
* [Menyiapkan kontainer untuk deployment](#prepare-your-container-for-deployment)
* [Melakukan deployment kontainer](#deploy-your-container)
* [Menggunakan perangkat IoT Edge](#use-your-iot-edge-device)

## Komputasi edge

Komputasi edge berarti komputer memproses data IoT sedekat mungkin dengan tempat data tersebut dihasilkan. Alih-alih memprosesnya di cloud, pemrosesan dipindahkan ke edge cloud — jaringan internal Anda.

![Diagram arsitektur yang menunjukkan layanan internet di cloud dan perangkat IoT di jaringan lokal](../../../../../translated_images/id/cloud-without-edge.b4da641f6022c95e.webp)

Dalam pelajaran-pelajaran sejauh ini, Anda memiliki perangkat yang mengumpulkan data dan mengirimkannya ke cloud untuk dianalisis, menjalankan fungsi tanpa server atau model AI di cloud.

![Diagram arsitektur yang menunjukkan perangkat IoT di jaringan lokal terhubung ke perangkat edge, dan perangkat edge tersebut terhubung ke cloud](../../../../../translated_images/id/cloud-with-edge.1e26462c62c126fe.webp)

Komputasi edge berarti memindahkan sebagian layanan cloud keluar dari cloud ke komputer yang berjalan di jaringan yang sama dengan perangkat IoT, dan hanya berkomunikasi dengan cloud jika diperlukan. Misalnya, Anda dapat menjalankan model AI di perangkat edge untuk menganalisis tingkat kematangan buah, lalu hanya mengirimkan analitik kembali ke cloud, seperti jumlah buah yang matang dibandingkan dengan yang belum matang.

✅ Pikirkan aplikasi IoT yang telah Anda buat sejauh ini. Bagian mana yang dapat dipindahkan ke edge?

### Keunggulan

Keunggulan komputasi edge adalah:

1. **Kecepatan** - komputasi edge ideal untuk data yang sensitif terhadap waktu karena tindakan dilakukan di jaringan yang sama dengan perangkat, alih-alih melakukan panggilan melalui internet. Ini memungkinkan kecepatan yang lebih tinggi karena jaringan internal dapat berjalan jauh lebih cepat daripada koneksi internet, dan data menempuh jarak yang jauh lebih pendek.

    > 💁 Meskipun kabel optik yang digunakan untuk koneksi internet memungkinkan data bergerak dengan kecepatan cahaya, data dapat memerlukan waktu untuk menempuh perjalanan ke penyedia cloud di seluruh dunia. Misalnya, jika Anda mengirim data dari Eropa ke layanan cloud di AS, data membutuhkan waktu setidaknya 28 ms untuk melintasi Atlantik melalui kabel optik. Ini belum memperhitungkan waktu yang diperlukan untuk mencapai kabel transatlantik, mengubah sinyal listrik menjadi sinyal cahaya dan mengubahnya kembali di sisi lain, lalu mengirim data dari kabel optik ke penyedia cloud.

    Komputasi edge juga membutuhkan lebih sedikit lalu lintas jaringan, sehingga mengurangi risiko data Anda melambat akibat kemacetan pada bandwidth terbatas yang tersedia untuk koneksi internet.

1. **Akses jarak jauh** - komputasi edge tetap berfungsi saat konektivitas terbatas atau tidak tersedia, atau saat konektivitas terlalu mahal untuk digunakan terus-menerus. Misalnya, saat bekerja di wilayah terdampak bencana kemanusiaan dengan infrastruktur terbatas, atau di negara berkembang.

1. **Biaya lebih rendah** - melakukan pengumpulan, penyimpanan, dan analisis data serta memicu tindakan di perangkat edge mengurangi penggunaan layanan cloud, sehingga dapat mengurangi biaya keseluruhan aplikasi IoT Anda. Belakangan ini, jumlah perangkat yang dirancang untuk komputasi edge meningkat, seperti papan akselerator AI seperti [Jetson Nano dari NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), yang dapat menjalankan beban kerja AI menggunakan perangkat keras berbasis GPU pada perangkat dengan harga kurang dari US$100.

1. **Privasi dan keamanan** - dengan komputasi edge, data tetap berada di jaringan Anda dan tidak diunggah ke cloud. Hal ini sering kali lebih disukai untuk informasi sensitif dan informasi pengenal pribadi, terutama karena data tidak perlu disimpan setelah dianalisis, sehingga sangat mengurangi risiko kebocoran data. Contohnya termasuk data medis dan rekaman kamera keamanan.

1. **Menangani perangkat yang tidak aman** - jika Anda memiliki perangkat dengan celah keamanan yang diketahui dan tidak ingin menghubungkannya langsung ke jaringan atau internet, Anda dapat menghubungkannya ke jaringan terpisah dengan perangkat IoT Edge gateway. Perangkat edge ini juga dapat terhubung ke jaringan yang lebih luas atau internet, serta mengelola aliran data bolak-balik.

1. **Dukungan untuk perangkat yang tidak kompatibel** - jika Anda memiliki perangkat yang tidak dapat terhubung ke IoT Hub, misalnya perangkat yang hanya dapat terhubung menggunakan koneksi HTTP atau perangkat yang hanya memiliki Bluetooth untuk terhubung, Anda dapat menggunakan perangkat IoT Edge sebagai perangkat gateway untuk meneruskan pesan ke IoT Hub.

✅ Cari tahu lebih lanjut: Keunggulan lain apa yang mungkin dimiliki komputasi edge?

### Kekurangan

Komputasi edge juga memiliki kekurangan, sehingga cloud mungkin menjadi pilihan yang lebih baik:

1. **Skala dan fleksibilitas** - komputasi cloud dapat menyesuaikan kebutuhan jaringan dan data secara real time dengan menambah atau mengurangi server dan sumber daya lainnya. Untuk menambah komputer edge, Anda harus menambahkan perangkat secara manual.

1. **Keandalan dan ketahanan** - komputasi cloud menyediakan banyak server, sering kali di beberapa lokasi, untuk redundansi dan pemulihan bencana. Untuk mendapatkan tingkat redundansi yang sama di edge diperlukan investasi besar dan banyak pekerjaan konfigurasi.

1. **Pemeliharaan** - penyedia layanan cloud menyediakan pemeliharaan dan pembaruan sistem.

✅ Cari tahu lebih lanjut: Kekurangan lain apa yang mungkin dimiliki komputasi edge?

Kekurangannya pada dasarnya adalah kebalikan dari keunggulan penggunaan cloud — Anda harus membangun dan mengelola sendiri perangkat-perangkat ini, alih-alih mengandalkan keahlian dan skala penyedia cloud.

Beberapa risiko dikurangi oleh sifat dasar komputasi edge. Misalnya, jika Anda memiliki perangkat edge di pabrik yang mengumpulkan data dari mesin, Anda tidak perlu memikirkan beberapa skenario pemulihan bencana. Jika listrik di pabrik padam, Anda tidak memerlukan perangkat edge cadangan karena mesin yang menghasilkan data untuk diproses perangkat edge juga tidak akan mendapat aliran listrik.

Untuk sistem IoT, Anda biasanya akan menggabungkan komputasi cloud dan edge, memanfaatkan masing-masing layanan sesuai kebutuhan sistem, pelanggan, dan pengelolanya.

## Azure IoT Edge

![Logo Azure IoT Edge](../../../../../translated_images/id/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge adalah layanan yang dapat membantu Anda memindahkan beban kerja dari cloud ke edge. Anda menyiapkan sebuah perangkat sebagai perangkat edge, lalu dari cloud Anda dapat menerapkan kode ke perangkat edge tersebut. Dengan demikian, Anda dapat menggabungkan kemampuan cloud dan edge.

> 🎓 *Beban kerja* adalah istilah untuk layanan apa pun yang melakukan suatu pekerjaan, seperti model AI, aplikasi, atau fungsi tanpa server.

Misalnya, Anda dapat melatih pengklasifikasi gambar di cloud, lalu menerapkannya dari cloud ke perangkat edge. Perangkat IoT Anda kemudian mengirimkan gambar ke perangkat edge untuk diklasifikasikan, alih-alih mengirim gambar melalui internet. Jika Anda perlu menerapkan iterasi model yang baru, Anda dapat melatihnya di cloud dan menggunakan IoT Edge untuk memperbarui model di perangkat edge ke iterasi yang baru tersebut.

> 🎓 Perangkat lunak yang di-deploy ke IoT Edge dikenal sebagai *modul*. Secara default, IoT Edge menjalankan modul yang berkomunikasi dengan IoT Hub, seperti modul `edgeAgent` dan `edgeHub` . Saat Anda men-deploy pengklasifikasi gambar, pengklasifikasi tersebut di-deploy sebagai modul tambahan.

IoT Edge terintegrasi dengan IoT Hub, sehingga Anda dapat mengelola perangkat edge menggunakan layanan yang sama dengan yang digunakan untuk mengelola perangkat IoT, dengan tingkat keamanan yang sama.

IoT Edge menjalankan kode dari *kontainer* - aplikasi mandiri yang dijalankan secara terisolasi dari aplikasi lain di komputer Anda. Saat Anda menjalankan kontainer, kontainer tersebut bertindak seperti komputer terpisah yang berjalan di dalam komputer Anda, dengan perangkat lunak, layanan, dan aplikasinya sendiri. Umumnya, kontainer tidak dapat mengakses apa pun di komputer Anda kecuali Anda memilih untuk berbagi sesuatu, seperti folder, dengan kontainer tersebut. Kontainer kemudian menyediakan layanan melalui port terbuka yang dapat Anda hubungkan atau tampilkan ke jaringan Anda.

![Permintaan web yang dialihkan ke kontainer](../../../../../translated_images/id/container-web-browser.4ee81dd4f0d8838c.webp)

Misalnya, Anda dapat memiliki kontainer yang menjalankan situs web di port 80, yaitu port HTTP default, lalu mengeksposnya dari komputer Anda juga pada port 80.

✅ Cari tahu lebih lanjut: Pelajari kontainer dan layanan seperti Docker atau Moby.

Anda dapat menggunakan Custom Vision untuk mengunduh pengklasifikasi gambar dan men-deploy-nya sebagai kontainer, baik dengan menjalankannya langsung di perangkat maupun melalui IoT Edge. Setelah berjalan di dalam kontainer, pengklasifikasi tersebut dapat diakses menggunakan REST API yang sama dengan versi cloud, tetapi dengan endpoint yang mengarah ke perangkat Edge yang menjalankan kontainer.

## Mendaftarkan perangkat IoT Edge

Untuk menggunakan perangkat IoT Edge, perangkat tersebut harus didaftarkan di IoT Hub.

### Tugas - mendaftarkan perangkat IoT Edge

1. Buat IoT Hub di `fruit-quality-detector` grup sumber daya. Beri nama unik yang didasarkan pada `fruit-quality-detector`.

1. Daftarkan perangkat IoT Edge bernama `fruit-quality-detector-edge` di IoT Hub Anda. Perintah untuk melakukannya mirip dengan perintah yang digunakan untuk mendaftarkan perangkat non-edge, kecuali Anda meneruskan flag `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama IoT Hub Anda.

1. Dapatkan string koneksi untuk perangkat Anda menggunakan perintah berikut:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama IoT Hub Anda.

    Take a copy of the connection string that is shown in the output.

## Menyiapkan perangkat IoT Edge

Setelah membuat pendaftaran perangkat edge di IoT Hub, Anda dapat menyiapkan perangkat edge tersebut.

### Tugas - Menginstal dan memulai IoT Edge Runtime

**IoT Edge runtime hanya menjalankan kontainer Linux.** Runtime ini dapat dijalankan di Linux, atau di Windows menggunakan Mesin Virtual Linux.

* Jika Anda menggunakan Raspberry Pi sebagai perangkat IoT, perangkat tersebut menjalankan versi Linux yang didukung dan dapat meng-host IoT Edge runtime. Ikuti panduan [menginstal Azure IoT Edge untuk Linux di Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) untuk menginstal IoT Edge dan menetapkan string koneksi.

    > 💁 Ingat, Raspberry Pi OS adalah varian Debian Linux.

* Jika Anda tidak menggunakan Raspberry Pi, tetapi memiliki komputer Linux, Anda dapat menjalankan IoT Edge runtime. Ikuti panduan [menginstal Azure IoT Edge untuk Linux di Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) untuk menginstal IoT Edge dan menetapkan string koneksi.

* Jika Anda menggunakan Windows, Anda dapat menginstal IoT Edge runtime di Mesin Virtual Linux dengan mengikuti bagian [menginstal dan memulai IoT Edge runtime pada panduan mulai cepat untuk men-deploy modul IoT Edge pertama Anda ke perangkat Windows di Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Anda dapat berhenti saat mencapai bagian *Men-deploy modul* .

* Jika Anda menggunakan macOS, Anda dapat membuat mesin virtual (VM) di cloud untuk digunakan sebagai perangkat IoT Edge. Mesin virtual ini adalah komputer yang dapat Anda buat di cloud dan akses melalui internet. Anda dapat membuat VM Linux yang telah terinstal IoT Edge. Ikuti panduan [membuat mesin virtual yang menjalankan IoT Edge](vm-iotedge.md) untuk petunjuk cara melakukannya.

## Mengekspor model

Untuk menjalankan pengklasifikasi di edge, model harus diekspor dari Custom Vision. Custom Vision dapat menghasilkan dua jenis model — model standar dan model ringkas. Model ringkas menggunakan berbagai teknik untuk mengurangi ukuran model agar cukup kecil untuk diunduh dan di-deploy pada perangkat IoT.

Saat membuat pengklasifikasi gambar, Anda menggunakan domain *Food* , yaitu versi model yang dioptimalkan untuk pelatihan menggunakan gambar makanan. Di Custom Vision, Anda dapat mengubah domain proyek dan menggunakan data pelatihan untuk melatih model baru dengan domain baru tersebut. Semua domain yang didukung oleh Custom Vision tersedia sebagai model standar dan ringkas.

### Tugas - latih model Anda menggunakan domain (ringkas) Food

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai) dan masuk jika Anda belum membukanya. Kemudian buka `fruit-quality-detector` proyek Anda.

1. Pilih tombol **Pengaturan** ( (ikon ⚙)

1. Di daftar *Domain* , pilih *Food (ringkas)*

1. Di bagian *Ekspor Kemampuan*, pastikan *Platform dasar (Tensorflow, CoreML, ONNX, ...)* dipilih.

1. Di bagian bawah halaman Pengaturan, pilih **Simpan Perubahan**.

1. Latih ulang model dengan tombol **Latih** dengan memilih *Pelatihan cepat*.

### Tugas - ekspor model Anda

Setelah model dilatih, model perlu diekspor sebagai kontainer.

1. Pilih tab **Performa** dan temukan iterasi terbaru Anda yang dilatih menggunakan domain ringkas.

1. Pilih tombol **Ekspor** di bagian atas.

1. Pilih **DockerFile**, lalu pilih versi yang sesuai dengan perangkat edge Anda:

    * Jika Anda menjalankan IoT Edge di komputer Linux, komputer Windows, atau Mesin Virtual, pilih versi *Linux* .
    * Jika Anda menjalankan IoT Edge di Raspberry Pi, pilih versi *ARM (Raspberry Pi 3)* .

    > 🎓 Docker adalah salah satu alat paling populer untuk mengelola kontainer, dan DockerFile adalah sekumpulan petunjuk tentang cara menyiapkan kontainer.

1. Pilih **Ekspor** agar Custom Vision membuat file yang sesuai, lalu **Unduh** untuk mengunduhnya dalam file zip.

1. Simpan file ke komputer Anda, lalu ekstrak foldernya.

## Siapkan kontainer untuk deployment

![Kontainer dibuat lalu didorong ke registri kontainer, kemudian di-deploy dari registri kontainer ke perangkat edge menggunakan IoT Edge](../../../../../translated_images/id/container-edge-flow.c246050dd60ceefd.webp)

Setelah mengunduh model, model tersebut perlu dibuat menjadi kontainer, lalu didorong ke registri kontainer—lokasi daring tempat Anda dapat menyimpan kontainer. IoT Edge kemudian dapat mengunduh kontainer dari registri dan mendorongnya ke perangkat Anda.

![Logo Azure Container Registry](../../../../../translated_images/id/azure-container-registry-logo.09494206991d4b29.webp)

Registri kontainer yang akan Anda gunakan untuk pelajaran ini adalah Azure Container Registry. Layanan ini tidak gratis, jadi untuk menghemat biaya, pastikan Anda [membersihkan proyek Anda](../../../clean-up.md) setelah selesai.

> 💁 Anda dapat melihat biaya penggunaan Azure Container Registry di [halaman harga Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Tugas - instal Docker

Untuk membuat dan men-deploy pengklasifikasi, Anda mungkin perlu menginstal [Docker](https://www.docker.com/).

Anda hanya perlu melakukannya jika berencana membuat kontainer di perangkat yang berbeda dari perangkat tempat Anda menginstal IoT Edge—Docker sudah diinstal saat Anda menginstal IoT Edge.

1. Jika Anda membuat kontainer Docker di perangkat yang berbeda dari perangkat IoT Edge, ikuti petunjuk instalasi Docker di [halaman instalasi Docker](https://www.docker.com/products/docker-desktop) untuk menginstal Docker Desktop atau mesin Docker. Pastikan Docker berjalan setelah instalasi.

### Tugas - buat sumber daya registri kontainer

1. Jalankan perintah berikut dari Terminal atau command prompt untuk membuat sumber daya Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Ganti `<Container registry name>` dengan nama unik untuk registri kontainer Anda, hanya menggunakan huruf dan angka. Gunakan `fruitqualitydetector`sebagai dasar nama ini. Nama ini menjadi bagian dari URL untuk mengakses registri kontainer, sehingga harus unik secara global.

1. Masuk ke Azure Container Registry dengan perintah berikut:

    ```sh
    az acr login --name <Container registry name>
    ```

    Ganti `<Container registry name>` dengan nama yang Anda gunakan untuk registri kontainer.

1. Atur registri kontainer ke mode admin agar Anda dapat membuat kata sandi dengan perintah berikut:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Ganti `<Container registry name>` dengan nama yang Anda gunakan untuk registri kontainer.

1. Buat kata sandi untuk registri kontainer dengan perintah berikut:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Ganti `<Container registry name>` dengan nama yang Anda gunakan untuk registri kontainer.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Tugas - buat kontainer Anda

Yang Anda unduh dari Custom Vision adalah DockerFile berisi petunjuk tentang cara membuat kontainer, beserta kode aplikasi yang akan dijalankan di dalam kontainer untuk meng-host model Custom Vision Anda dan REST API untuk memanggilnya. Anda dapat menggunakan Docker untuk membuat kontainer bertag dari DockerFile, lalu mendorongnya ke registri kontainer.

> 🎓 Kontainer diberi tag yang menentukan nama dan versinya. Saat Anda perlu memperbarui kontainer, Anda dapat membuatnya dengan tag yang sama tetapi versi yang lebih baru.

1. Buka terminal atau command prompt, lalu buka direktori model hasil ekstraksi yang Anda unduh dari Custom Vision.

1. Jalankan perintah berikut untuk membuat dan memberi tag pada image:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Ganti `<platform>` dengan platform tempat kontainer ini akan dijalankan. Jika Anda menjalankan IoT Edge di Raspberry Pi, atur ke `linux/armhf`, jika tidak, atur ke `linux/amd64`.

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

### Tugas - dorong kontainer ke registri kontainer

1. Gunakan perintah berikut untuk mendorong kontainer ke registri kontainer:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Ganti `<Container registry name>` dengan nama yang Anda gunakan untuk registri kontainer.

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

1. Untuk memverifikasi bahwa kontainer berhasil didorong, Anda dapat mencantumkan kontainer di registri dengan perintah berikut:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Ganti `<Container registry name>` dengan nama yang Anda gunakan untuk registri kontainer.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Pengklasifikasi Anda akan terlihat di output.

## Deploy kontainer Anda

Kontainer Anda kini dapat di-deploy ke perangkat IoT Edge. Untuk melakukan deployment, Anda perlu menentukan manifes deployment—dokumen JSON yang mencantumkan modul-modul yang akan di-deploy ke perangkat edge.

### Tugas - buat manifes deployment

1. Buat file baru bernama `deployment.json` di suatu tempat di komputer Anda.

1. Tambahkan konten berikut ke file ini:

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

    > 💁 Anda dapat menemukan file ini di folder [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Dari folder yang berisi manifes deployment, jalankan perintah berikut:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama IoT Hub Anda.

    The image classifier module will be deployed to your edge device.

### Tugas - verifikasi bahwa pengklasifikasi berjalan

1. Sambungkan ke perangkat IoT Edge:

    * Jika Anda menggunakan Raspberry Pi untuk menjalankan IoT Edge, sambungkan menggunakan ssh dari terminal atau melalui sesi SSH jarak jauh di VS Code
    * Jika Anda menjalankan IoT Edge dalam kontainer Linux di Windows, ikuti langkah-langkah dalam [panduan memverifikasi konfigurasi berhasil](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) untuk menyambungkan ke perangkat IoT Edge.
    * Jika Anda menjalankan IoT Edge di mesin virtual, Anda dapat menggunakan SSH untuk masuk ke mesin tersebut dengan `adminUsername` dan `password` yang Anda tetapkan saat membuat VM, serta menggunakan alamat IP atau nama DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Atau:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Masukkan kata sandi saat diminta

1. Setelah tersambung, jalankan perintah berikut untuk mendapatkan daftar modul IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Anda mungkin perlu menjalankan perintah ini dengan `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Periksa log modul pengklasifikasi gambar dengan perintah berikut:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Anda mungkin perlu menjalankan perintah ini dengan `sudo`.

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

### Tugas - uji pengklasifikasi gambar

1. Anda dapat menggunakan CURL untuk menguji pengklasifikasi gambar dengan alamat IP atau nama host komputer yang menjalankan agen IoT Edge. Temukan alamat IP:

    * Jika Anda menggunakan mesin yang sama dengan tempat IoT Edge berjalan, Anda dapat menggunakan `localhost` sebagai nama host.
    * Jika menggunakan VM, Anda dapat menggunakan alamat IP atau nama DNS VM
    * Jika tidak, Anda dapat memperoleh alamat IP mesin yang menjalankan IoT Edge:
      * Di Windows 10, ikuti panduan [menemukan alamat IP Anda](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Di macOS, ikuti panduan [cara menemukan alamat IP Anda di Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Di Linux, ikuti bagian tentang cara menemukan alamat IP privat Anda dalam panduan [cara menemukan alamat IP Anda di Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Anda dapat menguji kontainer menggunakan file lokal dengan menjalankan perintah curl berikut:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Ganti `<IP address or name>` dengan alamat IP atau nama host komputer yang menjalankan IoT Edge. Ganti `<file_Name>` dengan nama file yang akan diuji.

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

    > 💁 Anda tidak perlu memberikan kunci prediksi di sini, karena ini tidak menggunakan sumber daya Azure. Sebagai gantinya, keamanan akan dikonfigurasi di jaringan internal berdasarkan kebutuhan keamanan internal, bukan dengan mengandalkan titik akhir publik dan kunci API.

## Gunakan perangkat IoT Edge Anda

Setelah Pengklasifikasi Gambar di-deploy ke perangkat IoT Edge, Anda dapat menggunakannya dari perangkat IoT Anda.

### Tugas - gunakan perangkat IoT Edge Anda

Ikuti panduan yang sesuai untuk mengklasifikasikan gambar menggunakan pengklasifikasi IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer.md)

### Pelatihan ulang model

Salah satu kekurangan menjalankan pengklasifikasi gambar di IoT Edge adalah perangkat tersebut tidak terhubung ke proyek Custom Vision Anda. Jika Anda melihat tab **Prediksi** di Custom Vision, gambar yang diklasifikasikan menggunakan pengklasifikasi berbasis Edge tidak akan terlihat.

Perilaku ini memang diharapkan—gambar tidak dikirim ke cloud untuk diklasifikasikan, sehingga tidak akan tersedia di cloud. Salah satu kelebihan menggunakan IoT Edge adalah privasi, karena gambar tidak meninggalkan jaringan Anda. Kelebihan lainnya adalah kemampuan bekerja secara offline, tanpa perlu mengunggah gambar saat perangkat tidak memiliki koneksi internet. Kekurangannya adalah peningkatan model—Anda perlu menerapkan cara lain untuk menyimpan gambar agar dapat diklasifikasikan ulang secara manual guna meningkatkan dan melatih ulang pengklasifikasi gambar.

✅ Pikirkan cara untuk mengunggah gambar guna melatih ulang pengklasifikasi.

---

## 🚀 Tantangan

Menjalankan model AI di perangkat edge bisa lebih cepat daripada di cloud—jarak jaringan yang harus ditempuh lebih pendek. Namun, prosesnya juga bisa lebih lambat karena perangkat keras yang menjalankan model mungkin tidak sekuat perangkat keras cloud.

Lakukan beberapa pengukuran waktu dan bandingkan apakah permintaan ke perangkat edge Anda lebih cepat atau lebih lambat daripada permintaan ke cloud. Pikirkan alasan yang dapat menjelaskan perbedaan tersebut, atau mengapa tidak ada perbedaan. Teliti cara menjalankan model AI lebih cepat di edge menggunakan perangkat keras khusus.

## Kuis pascakelas

[Kuis pascakelas](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Tinjauan & Belajar Mandiri

* Baca lebih lanjut tentang kontainer di [halaman virtualisasi tingkat OS di Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Baca lebih lanjut tentang komputasi edge, khususnya tentang bagaimana 5G dapat membantu memperluas komputasi edge, di artikel [apa itu komputasi edge dan mengapa hal itu penting? di NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Pelajari lebih lanjut tentang menjalankan layanan AI di IoT Edge dengan menonton [episode Learn Live di Microsoft Channel9 tentang cara menggunakan Azure IoT Edge pada layanan AI siap pakai di Edge untuk melakukan deteksi bahasa](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Tugas

[Jalankan layanan lain di edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->