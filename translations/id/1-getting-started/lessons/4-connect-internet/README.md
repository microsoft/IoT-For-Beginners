# Hubungkan perangkat Anda ke Internet

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-4.7344e074ea68fa54.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Pelajaran ini diajarkan sebagai bagian dari [seri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini diajarkan dalam 2 video: pelajaran selama 1 jam dan sesi tanya jawab selama 1 jam yang membahas lebih dalam beberapa bagian pelajaran dan menjawab pertanyaan.

[![Pelajaran 4: Hubungkan Perangkat Anda ke Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Pelajaran 4: Hubungkan Perangkat Anda ke Internet - Sesi tanya jawab](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Pendahuluan

Huruf **I** dalam IoT berarti **Internet** - konektivitas dan layanan cloud yang memungkinkan banyak fitur perangkat IoT, mulai dari mengumpulkan pengukuran dari sensor yang terhubung ke perangkat hingga mengirim pesan untuk mengendalikan aktuator. Perangkat IoT biasanya terhubung ke satu layanan cloud IoT menggunakan protokol komunikasi standar, dan layanan tersebut terhubung ke bagian lain aplikasi IoT Anda, mulai dari layanan AI untuk mengambil keputusan cerdas berdasarkan data hingga aplikasi web untuk kontrol atau pelaporan.

> 🎓 Data yang dikumpulkan dari sensor dan dikirim ke cloud disebut telemetri.

Perangkat IoT dapat menerima pesan dari cloud. Pesan tersebut sering kali berisi perintah, yaitu instruksi untuk melakukan tindakan, baik secara internal (seperti memulai ulang atau memperbarui firmware), maupun dengan menggunakan aktuator (seperti menyalakan lampu).

Pelajaran ini memperkenalkan beberapa protokol komunikasi yang dapat digunakan perangkat IoT untuk terhubung ke cloud, serta jenis data yang mungkin dikirim atau diterimanya. Anda juga akan mencoba langsung keduanya dengan menambahkan kontrol melalui internet ke lampu malam Anda, lalu memindahkan logika kontrol LED ke kode 'server' yang berjalan secara lokal.

Dalam pelajaran ini kita akan membahas:

* [Protokol komunikasi](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Perintah](#commands)

## Protokol komunikasi

Ada sejumlah protokol komunikasi populer yang digunakan perangkat IoT untuk berkomunikasi dengan Internet. Protokol yang paling populer menggunakan model pesan publish/subscribe melalui semacam broker. Perangkat IoT terhubung ke broker, lalu memublikasikan telemetri dan berlangganan perintah. Layanan cloud juga terhubung ke broker, berlangganan semua pesan telemetri, dan memublikasikan perintah ke perangkat tertentu atau ke sekelompok perangkat.

![Perangkat IoT terhubung ke broker, memublikasikan telemetri, dan berlangganan perintah. Layanan cloud terhubung ke broker, berlangganan semua telemetri, dan mengirim perintah ke perangkat tertentu.](../../../../../translated_images/id/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT adalah protokol komunikasi paling populer untuk perangkat IoT dan dibahas dalam pelajaran ini. Protokol lainnya mencakup AMQP dan HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) adalah protokol pesan standar terbuka yang ringan dan dapat mengirim pesan antarperangkat. Protokol ini dirancang pada tahun 1999 untuk memantau jaringan pipa minyak, sebelum dirilis sebagai standar terbuka 15 tahun kemudian oleh IBM.

MQTT memiliki satu broker dan banyak klien. Semua klien terhubung ke broker, dan broker merutekan pesan ke klien yang relevan. Pesan dirutekan menggunakan topik bernama, bukan dikirim langsung ke klien tertentu. Klien dapat memublikasikan ke suatu topik, dan semua klien yang berlangganan topik tersebut akan menerima pesannya.

![Perangkat IoT yang memublikasikan telemetri pada /topik telemetri, dan layanan cloud yang berlangganan topik tersebut](../../../../../translated_images/id/mqtt.cbf7f21d9adc3e17.webp)

✅ Lakukan riset. Jika Anda memiliki banyak perangkat IoT, bagaimana cara memastikan broker MQTT Anda mampu menangani semua pesan?

### Hubungkan perangkat IoT Anda ke MQTT

Langkah pertama untuk menambahkan kontrol melalui Internet ke lampu malam Anda adalah menghubungkannya ke broker MQTT.

#### Tugas

Hubungkan perangkat Anda ke broker MQTT.

Pada bagian pelajaran ini, Anda akan menghubungkan lampu malam IoT ke internet agar dapat dikendalikan dari jarak jauh. Nanti dalam pelajaran ini, perangkat IoT Anda akan mengirim pesan telemetri berisi tingkat cahaya melalui MQTT ke broker MQTT publik, lalu pesan itu akan diterima oleh kode server yang akan Anda tulis. Kode ini akan memeriksa tingkat cahaya dan mengirim pesan perintah kembali ke perangkat untuk menyalakan atau mematikan LED.

Contoh penggunaan di dunia nyata untuk pengaturan seperti ini adalah mengumpulkan data dari beberapa sensor cahaya sebelum memutuskan untuk menyalakan lampu di lokasi dengan banyak lampu, seperti stadion. Ini dapat mencegah lampu menyala jika hanya satu sensor tertutup awan atau burung, sementara sensor lainnya mendeteksi cahaya yang cukup.

✅ Situasi lain apa yang mengharuskan data dari beberapa sensor dievaluasi sebelum mengirim perintah?

Daripada menghadapi kerumitan menyiapkan broker MQTT sebagai bagian dari tugas ini, Anda dapat menggunakan server uji publik yang menjalankan [Eclipse Mosquitto](https://www.mosquitto.org), broker MQTT sumber terbuka. Broker uji ini tersedia untuk umum di [test.mosquitto.org](https://test.mosquitto.org), dan tidak memerlukan akun, sehingga menjadi alat yang bagus untuk menguji klien dan server MQTT.

> 💁 Broker uji ini bersifat publik dan tidak aman. Siapa pun dapat memantau apa yang Anda publikasikan, jadi jangan gunakan untuk data yang harus dirahasiakan

![Diagram alur tugas yang menunjukkan tingkat cahaya dibaca dan diperiksa, lalu LED dikendalikan](../../../../../translated_images/id/assignment-1-internet-flow.3256feab5f052fd2.webp)

Ikuti langkah yang sesuai di bawah ini untuk menghubungkan perangkat Anda ke broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-mqtt.md)

### Mendalami MQTT

Topik dapat memiliki hierarki, dan klien dapat berlangganan ke tingkat hierarki yang berbeda menggunakan karakter pengganti. Misalnya, Anda dapat mengirim pesan telemetri suhu ke `/telemetry/temperature` topik dan pesan kelembapan ke `/telemetry/humidity` topik, lalu berlangganan ke topik `/telemetry/*` di aplikasi cloud Anda untuk menerima pesan telemetri suhu dan kelembapan.

Pesan dapat dikirim dengan tingkat kualitas layanan (QoS), yang menentukan jaminan penerimaan pesan.

* Paling banyak sekali - pesan hanya dikirim satu kali dan klien serta broker tidak melakukan langkah tambahan untuk mengonfirmasi pengiriman (kirim dan lupakan).
* Paling sedikit sekali - pengirim mencoba mengirim ulang pesan beberapa kali hingga menerima konfirmasi (pengiriman terkonfirmasi).
* Tepat satu kali - pengirim dan penerima melakukan jabat tangan dua tahap untuk memastikan hanya satu salinan pesan yang diterima (pengiriman terjamin).

✅ Dalam situasi apa pesan dengan pengiriman terjamin mungkin diperlukan daripada pesan kirim dan lupakan?

Meskipun namanya Message Queueing (singkatan dalam MQTT), MQTT sebenarnya tidak mendukung antrean pesan. Artinya, jika klien terputus lalu tersambung kembali, klien tidak akan menerima pesan yang dikirim selama terputus, kecuali pesan yang pemrosesannya telah dimulai menggunakan proses QoS. Pesan dapat diberi tanda retensi. Jika tanda ini diaktifkan, broker MQTT akan menyimpan pesan terakhir yang dikirim pada topik dengan tanda tersebut, dan mengirimkannya ke klien mana pun yang kemudian berlangganan ke topik itu. Dengan begitu, klien akan selalu mendapatkan pesan terbaru.

MQTT juga mendukung fungsi keep alive yang memeriksa apakah koneksi masih aktif selama jeda panjang antar pesan.

> 🦟 [Mosquitto dari Eclipse Foundation](https://mosquitto.org) menyediakan broker MQTT gratis yang dapat Anda jalankan sendiri untuk bereksperimen dengan MQTT, serta broker MQTT publik yang dapat digunakan untuk menguji kode Anda, tersedia di [test.mosquitto.org](https://test.mosquitto.org).

Koneksi MQTT dapat bersifat publik dan terbuka, atau dienkripsi dan diamankan menggunakan nama pengguna dan kata sandi, atau sertifikat.

> 💁 MQTT berkomunikasi melalui TCP/IP, protokol jaringan dasar yang sama dengan HTTP, tetapi menggunakan port yang berbeda. Anda juga dapat menggunakan MQTT melalui websocket untuk berkomunikasi dengan aplikasi web yang berjalan di browser, atau dalam situasi ketika firewall atau aturan jaringan lain memblokir koneksi MQTT standar.

## Telemetri

Kata telemetri berasal dari akar kata Yunani yang berarti mengukur dari jarak jauh. Telemetri adalah kegiatan mengumpulkan data dari sensor dan mengirimkannya ke cloud.

> 💁 Salah satu perangkat telemetri paling awal ditemukan di Prancis pada tahun 1874 dan mengirimkan data cuaca serta kedalaman salju secara waktu nyata dari Mont Blanc ke Paris. Perangkat ini menggunakan kabel fisik karena teknologi nirkabel belum tersedia saat itu.

Mari kita tinjau kembali contoh termostat pintar dari Pelajaran 1.

![Termostat yang terhubung ke Internet dan menggunakan beberapa sensor ruangan](../../../../../translated_images/id/telemetry.21e5d8b97649d2eb.webp)

Termostat memiliki sensor suhu untuk mengumpulkan telemetri. Kemungkinan besar, termostat memiliki satu sensor suhu bawaan dan dapat terhubung ke beberapa sensor suhu eksternal melalui protokol nirkabel seperti [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Contoh data telemetri yang mungkin dikirimnya:

| Nama | Nilai | Deskripsi |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Suhu yang diukur oleh sensor suhu bawaan termostat |
| `livingroom_temperature` | 19°C | Suhu yang diukur oleh sensor suhu jarak jauh yang diberi nama `livingroom` untuk mengidentifikasi ruangan tempatnya berada |
| `bedroom_temperature` | 21°C | Suhu yang diukur oleh sensor suhu jarak jauh yang diberi nama `bedroom` untuk mengidentifikasi ruangan tempatnya berada |

Layanan cloud kemudian dapat menggunakan data telemetri ini untuk mengambil keputusan tentang perintah yang akan dikirim guna mengendalikan pemanas.

### Kirim telemetri dari perangkat IoT Anda

Langkah berikutnya untuk menambahkan kontrol melalui Internet ke lampu malam Anda adalah mengirim telemetri tingkat cahaya ke broker MQTT pada topik telemetri.

#### Tugas - kirim telemetri dari perangkat IoT Anda

Kirim telemetri tingkat cahaya ke broker MQTT.

Data dikirim dalam format JSON - singkatan dari JavaScript Object Notation, standar untuk mengodekan data dalam teks menggunakan pasangan/kunci-nilai.

✅ Jika Anda belum pernah menggunakan JSON, pelajari lebih lanjut di [dokumentasi JSON.org](https://www.json.org/).

Ikuti langkah yang sesuai di bawah ini untuk mengirim telemetri dari perangkat Anda ke broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-telemetry.md)

### Terima telemetri dari broker MQTT

Mengirim telemetri tidak ada gunanya jika tidak ada yang mendengarkannya di sisi lain. Telemetri tingkat cahaya memerlukan sesuatu yang mendengarkannya untuk memproses data. Kode 'server' ini adalah jenis kode yang akan Anda terapkan ke layanan cloud sebagai bagian dari aplikasi IoT yang lebih besar, tetapi di sini Anda akan menjalankannya secara lokal di komputer Anda (atau di Pi Anda jika Anda menulis kode langsung di sana). Kode server ini terdiri dari aplikasi Python yang mendengarkan pesan telemetri tingkat cahaya melalui MQTT. Nanti dalam pelajaran ini, Anda akan membuatnya membalas dengan pesan perintah berisi instruksi untuk menyalakan atau mematikan LED.

✅ Lakukan riset: Apa yang terjadi pada pesan MQTT jika tidak ada yang mendengarkan?

#### Instal Python dan VS Code

Jika Python dan VS Code belum terinstal secara lokal, Anda perlu menginstal keduanya untuk menulis kode server. Jika Anda menggunakan perangkat IoT virtual atau bekerja dengan Raspberry Pi, Anda dapat melewati langkah ini karena keduanya seharusnya sudah terinstal dan dikonfigurasi.

##### Tugas - instal Python dan VS Code

Instal Python dan VS Code.

1. Instal Python. Lihat [halaman unduhan Python](https://www.python.org/downloads/) untuk petunjuk menginstal versi Python terbaru.

1. Instal Visual Studio Code (VS Code). Ini adalah editor yang akan Anda gunakan untuk menulis kode perangkat virtual dengan Python. Lihat [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) untuk petunjuk menginstal VS Code.

    > 💁 Anda bebas menggunakan IDE atau editor Python apa pun untuk pelajaran ini jika memiliki alat pilihan, tetapi petunjuk dalam pelajaran ini didasarkan pada penggunaan VS Code.

1. Instal ekstensi Pylance untuk VS Code. Ekstensi ini menyediakan dukungan bahasa Python untuk VS Code. Lihat [dokumentasi ekstensi Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) untuk petunjuk menginstal ekstensi ini di VS Code.

#### Konfigurasikan lingkungan virtual Python

Salah satu fitur Python yang hebat adalah kemampuan untuk menginstal [paket pip](https://pypi.org) - paket ini adalah kumpulan kode yang ditulis orang lain dan dipublikasikan di Internet. Anda dapat menginstal paket pip di komputer dengan satu perintah, lalu menggunakan paket tersebut dalam kode Anda. Anda akan menggunakan pip untuk menginstal paket guna berkomunikasi melalui MQTT.

Secara default, saat Anda menginstal sebuah paket, paket tersebut tersedia di seluruh komputer, dan hal ini dapat menyebabkan masalah versi paket—misalnya, satu aplikasi bergantung pada versi paket yang rusak saat Anda menginstal versi baru untuk aplikasi lain. Untuk mengatasi masalah ini, Anda dapat menggunakan [lingkungan virtual Python](https://docs.python.org/3/library/venv.html), yang pada dasarnya merupakan salinan Python dalam folder khusus. Saat Anda menginstal paket pip, paket tersebut hanya akan diinstal ke folder itu.

##### Tugas - mengonfigurasi lingkungan virtual Python

Konfigurasikan lingkungan virtual Python dan instal paket pip MQTT.

1. Dari terminal atau baris perintah, jalankan perintah berikut di lokasi pilihan Anda untuk membuat dan masuk ke direktori baru:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Sekarang jalankan perintah berikut untuk membuat lingkungan virtual di folder `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Anda harus memanggil `python3` secara eksplisit untuk membuat lingkungan virtual, untuk berjaga-jaga jika Anda juga menginstal Python 2 selain Python 3 (versi terbaru). Jika Python2 terinstal, memanggil `python` akan menggunakan Python 2, bukan Python 3

1. Aktifkan lingkungan virtual:

    * Di Windows:
        * Jika Anda menggunakan Command Prompt, atau Command Prompt melalui Windows Terminal, jalankan:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jika Anda menggunakan PowerShell, jalankan:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Di macOS atau Linux, jalankan:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Perintah-perintah ini harus dijalankan dari lokasi yang sama dengan lokasi Anda menjalankan perintah untuk membuat lingkungan virtual. Anda tidak perlu masuk ke folder `.venv` , Anda harus selalu menjalankan perintah aktivasi dan perintah apa pun untuk menginstal paket atau menjalankan kode dari folder tempat Anda membuat lingkungan virtual.

1. Setelah lingkungan virtual diaktifkan, perintah `python` default akan menjalankan versi Python yang digunakan untuk membuat lingkungan virtual. Jalankan perintah berikut untuk mengetahui versinya:

    ```sh
    python --version
    ```

    Hasilnya akan serupa dengan berikut ini:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Gunakan versi Python yang masih didukung. Paho-MQTT 2 memerlukan Python 3.7 atau yang lebih baru. Jika versi Python Anda terlalu lama, instal versi yang didukung dan buat ulang lingkungan virtual ini.

1. Jalankan perintah berikut untuk menginstal paket pip [Paho-MQTT](https://pypi.org/project/paho-mqtt/), pustaka MQTT yang populer.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Paket pip ini hanya akan diinstal di lingkungan virtual dan tidak akan tersedia di luarnya.

#### Menulis kode server

Sekarang kode server dapat ditulis dalam Python.

##### Tugas - menulis kode server

Tulis kode server.

1. Dari terminal atau baris perintah, jalankan perintah berikut di dalam lingkungan virtual untuk membuat file Python bernama `app.py`:

    * Di Windows, jalankan:

        ```cmd
        type nul > app.py
        ```

    * Di macOS atau Linux, jalankan:

        ```cmd
        touch app.py
        ```

1. Buka folder saat ini di VS Code:

    ```sh
    code .
    ```

1. Saat VS Code diluncurkan, lingkungan virtual Python akan diaktifkan. Hal ini akan ditampilkan di bilah status bagian bawah:

    ![VS Code menampilkan lingkungan virtual yang dipilih](../../../../../translated_images/id/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jika Terminal VS Code sudah berjalan saat VS Code dimulai, lingkungan virtual belum akan aktif di dalamnya. Cara termudah adalah menghentikan terminal menggunakan tombol **Hentikan instans terminal yang aktif** :

    ![Tombol Hentikan instans terminal yang aktif di VS Code](../../../../../translated_images/id/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Buka Terminal VS Code baru dengan memilih *Terminal -> Terminal Baru, atau menekan `` CTRL+` ``. Terminal baru akan memuat lingkungan virtual, dan perintah untuk mengaktifkannya akan ditampilkan di terminal. Nama lingkungan virtual (`.venv`) juga akan tercantum di prompt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Buka file `app.py` dari penjelajah VS Code dan tambahkan kode berikut:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Ganti `<ID>` pada baris 6 dengan ID unik yang Anda gunakan saat membuat kode perangkat.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Dari terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python app.py
    ```

    Aplikasi akan mulai mendengarkan pesan dari perangkat IoT.

1. Pastikan perangkat Anda berjalan dan mengirim pesan telemetri. Sesuaikan tingkat cahaya yang terdeteksi oleh perangkat fisik atau virtual Anda. Pesan yang diterima akan dicetak di terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    File app.py di lingkungan virtual nightlight harus tetap berjalan agar file app.py di lingkungan virtual nightlight-server dapat menerima pesan yang dikirim.

> 💁 Anda dapat menemukan kode ini di folder [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Seberapa sering telemetri harus dikirim?

Salah satu hal penting yang perlu dipertimbangkan terkait telemetri adalah seberapa sering data harus diukur dan dikirim. Jawabannya bergantung pada situasi. Jika Anda sering mengukur, Anda dapat merespons perubahan pengukuran dengan lebih cepat, tetapi penggunaan daya dan bandwidth akan meningkat, lebih banyak data akan dihasilkan, dan Anda memerlukan lebih banyak sumber daya cloud untuk memprosesnya. Pengukuran harus cukup sering, tetapi jangan terlalu sering.

Untuk termostat, mengukur setiap beberapa menit mungkin sudah lebih dari cukup karena suhu tidak sering berubah. Jika Anda hanya mengukur sekali sehari, rumah Anda bisa saja dipanaskan berdasarkan suhu malam hari saat tengah hari yang cerah. Sebaliknya, jika Anda mengukur setiap detik, Anda akan memiliki ribuan pengukuran suhu berulang yang tidak diperlukan dan menghabiskan kecepatan serta bandwidth Internet pengguna (—masalah bagi orang yang memiliki paket bandwidth terbatas), menggunakan lebih banyak daya yang dapat menjadi masalah bagi perangkat bertenaga baterai seperti sensor jarak jauh, serta meningkatkan biaya sumber daya komputasi cloud penyedia untuk memproses dan menyimpan data tersebut.

Jika Anda memantau data dari mesin di pabrik yang kerusakannya dapat menyebabkan kerusakan parah dan hilangnya pendapatan jutaan dolar, pengukuran beberapa kali per detik mungkin diperlukan. Lebih baik membuang-buang bandwidth daripada melewatkan telemetri yang menandakan bahwa mesin perlu dihentikan dan diperbaiki sebelum rusak.

> 💁 Dalam situasi ini, Anda dapat mempertimbangkan penggunaan perangkat edge untuk memproses telemetri terlebih dahulu sehingga mengurangi ketergantungan pada Internet.

### Kehilangan konektivitas

Koneksi Internet bisa tidak andal dan gangguan sering terjadi. Apa yang sebaiknya dilakukan perangkat IoT dalam keadaan seperti ini—kehilangan data atau menyimpannya sampai konektivitas pulih? Sekali lagi, jawabannya bergantung pada situasi.

Untuk termostat, data mungkin dapat dibuang segera setelah pengukuran suhu baru diambil. Sistem pemanas tidak memedulikan bahwa 20 menit yang lalu suhunya 20,5°C jika sekarang suhunya 19°C; suhu saat ini yang menentukan apakah pemanas harus menyala atau mati.

Untuk mesin, Anda mungkin ingin menyimpan data, terutama jika data tersebut digunakan untuk mencari tren. Ada model pembelajaran mesin yang dapat mendeteksi anomali dalam aliran data dengan meninjau data dari periode waktu tertentu (seperti satu jam terakhir) dan menemukan data yang tidak normal. Cara ini sering digunakan untuk pemeliharaan prediktif, yakni mencari indikasi bahwa sesuatu mungkin segera rusak agar Anda dapat memperbaiki atau menggantinya sebelum hal itu terjadi. Anda mungkin ingin mengirim setiap data telemetri mesin agar dapat diproses untuk mendeteksi anomali. Dengan demikian, setelah perangkat IoT dapat tersambung kembali, perangkat tersebut akan mengirim semua telemetri yang dihasilkan selama gangguan Internet.

Perancang perangkat IoT juga harus mempertimbangkan apakah perangkat IoT tetap dapat digunakan saat terjadi gangguan Internet atau kehilangan sinyal akibat lokasi. Termostat pintar seharusnya dapat mengambil beberapa keputusan terbatas untuk mengendalikan pemanas jika tidak dapat mengirim telemetri ke cloud karena gangguan.

[![Ferrari ini rusak total karena seseorang mencoba memutakhirkannya di bawah tanah, tempat tidak ada sinyal seluler](../../../../../translated_images/id/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Agar MQTT dapat menangani hilangnya konektivitas, kode perangkat dan server harus bertanggung jawab memastikan pengiriman pesan jika diperlukan. Misalnya, setiap pesan yang dikirim harus dibalas dengan pesan tambahan pada topik balasan. Jika tidak ada balasan, pesan dapat diantrekan secara manual agar dikirim ulang nanti.

## Perintah

Perintah adalah pesan yang dikirim dari cloud ke perangkat untuk menginstruksikan perangkat melakukan sesuatu. Biasanya, perintah ini memberikan keluaran melalui aktuator, tetapi juga dapat berupa instruksi untuk perangkat itu sendiri, seperti memulai ulang atau mengumpulkan telemetri tambahan dan mengirimkannya sebagai tanggapan terhadap perintah.

![Termostat yang terhubung ke Internet menerima perintah untuk menyalakan pemanas](../../../../../translated_images/id/commands.d6c06bbbb3a02cce.webp)

Termostat dapat menerima perintah dari cloud untuk menyalakan pemanas. Berdasarkan data telemetri dari semua sensor, jika layanan cloud memutuskan bahwa pemanas harus menyala, layanan tersebut akan mengirimkan perintah yang sesuai.

### Mengirim perintah ke broker MQTT

Langkah berikutnya untuk lampu malam yang dikendalikan melalui Internet adalah membuat kode server mengirim perintah kembali ke perangkat IoT untuk mengendalikan lampu berdasarkan tingkat cahaya yang terdeteksi.

1. Buka kode server di VS Code

1. Tambahkan baris berikut setelah deklarasi `client_telemetry_topic` untuk menentukan topik tujuan pengiriman perintah:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Tambahkan kode berikut di akhir fungsi `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Kode ini mengirim pesan JSON ke topik perintah dengan nilai `led_on` yang diatur ke true atau false, bergantung pada apakah tingkat cahaya kurang dari 300. Jika tingkat cahaya kurang dari 300, true akan dikirim untuk menginstruksikan perangkat menyalakan LED.

1. Jalankan kode seperti sebelumnya

1. Sesuaikan tingkat cahaya yang terdeteksi oleh perangkat fisik atau virtual Anda. Pesan yang diterima dan perintah yang dikirim akan ditampilkan di terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetri dan perintah dikirim melalui satu topik masing-masing. Artinya, telemetri dari beberapa perangkat akan muncul pada topik telemetri yang sama, dan perintah untuk beberapa perangkat akan muncul pada topik perintah yang sama. Jika ingin mengirim perintah ke perangkat tertentu, Anda dapat menggunakan beberapa topik yang namanya memuat ID perangkat unik, seperti `/commands/device1`, `/commands/device2`. Dengan begitu, perangkat dapat mendengarkan pesan yang hanya ditujukan untuknya.

> 💁 Anda dapat menemukan kode ini di folder [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Menangani perintah di perangkat IoT

Kini setelah perintah dikirim dari server, Anda dapat menambahkan kode ke perangkat IoT untuk menanganinya dan mengendalikan LED.

Ikuti langkah yang sesuai di bawah ini untuk mendengarkan perintah dari broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-commands.md)

Setelah kode ini ditulis dan dijalankan, cobalah mengubah tingkat cahaya. Amati keluaran dari server dan perangkat, serta LED saat Anda mengubah tingkat cahaya.

### Kehilangan konektivitas

Apa yang sebaiknya dilakukan layanan cloud jika perlu mengirim perintah ke perangkat IoT yang sedang luring? Sekali lagi, jawabannya bergantung pada situasi.

Jika perintah terbaru menggantikan perintah sebelumnya, perintah sebelumnya mungkin dapat diabaikan. Jika layanan cloud mengirim perintah untuk menyalakan pemanas, lalu mengirim perintah untuk mematikannya, perintah untuk menyalakan pemanas dapat diabaikan dan tidak perlu dikirim ulang.

Jika perintah harus diproses secara berurutan—misalnya, menggerakkan lengan robot ke atas, lalu menutup penjepit—perintah tersebut harus dikirim secara berurutan setelah konektivitas pulih.

✅ Jika diperlukan, bagaimana perangkat atau kode server dapat memastikan bahwa perintah selalu dikirim dan ditangani secara berurutan melalui MQTT?

---

## 🚀 Tantangan

Tantangan dalam tiga pelajaran terakhir adalah membuat daftar sebanyak mungkin perangkat IoT yang ada di rumah, sekolah, atau tempat kerja Anda, menentukan apakah perangkat tersebut dibuat menggunakan mikrokontroler atau komputer papan tunggal, atau bahkan gabungan keduanya, serta memikirkan sensor dan aktuator yang digunakan.

Untuk perangkat-perangkat ini, pikirkan pesan apa yang mungkin dikirim atau diterima. Telemetri apa yang dikirim? Pesan atau perintah apa yang mungkin diterima? Menurut Anda, apakah perangkat tersebut aman?

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Tinjauan & Belajar Mandiri

Baca lebih lanjut tentang MQTT di [halaman Wikipedia MQTT](https://wikipedia.org/wiki/MQTT).

Coba jalankan broker MQTT sendiri menggunakan [Mosquitto](https://www.mosquitto.org) dan hubungkan ke broker tersebut dari perangkat IoT dan kode server Anda.

> 💁 Tip - secara default, Mosquitto tidak mengizinkan koneksi anonim (yaitu koneksi tanpa nama pengguna dan kata sandi), dan tidak mengizinkan koneksi dari luar komputer tempatnya berjalan.
> Anda dapat memperbaikinya dengan sebuah [`mosquitto.conf` file konfigurasi](https://www.mosquitto.org/man/mosquitto-conf-5.html) dengan pengaturan berikut:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Tugas

[Bandingkan MQTT dengan protokol komunikasi lainnya, serta uraikan perbedaannya](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->