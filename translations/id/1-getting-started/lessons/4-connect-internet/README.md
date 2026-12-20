# Hubungkan perangkat Anda ke Internet

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-4.7344e074ea68fa54.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Pelajaran ini disampaikan sebagai bagian dari [seri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini disampaikan dalam 2 video: pelajaran berdurasi 1 jam dan sesi tanya jawab selama 1 jam yang membahas lebih dalam beberapa bagian pelajaran dan menjawab pertanyaan.

[![Pelajaran 4: Hubungkan Perangkat Anda ke Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Pelajaran 4: Hubungkan Perangkat Anda ke Internet - Sesi tanya jawab](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Pendahuluan

Huruf **I** dalam IoT adalah singkatan dari **Internet** —konektivitas dan layanan cloud yang memungkinkan banyak fitur perangkat IoT, mulai dari mengumpulkan pengukuran dari sensor yang terhubung ke perangkat hingga mengirim pesan untuk mengendalikan aktuator. Perangkat IoT biasanya terhubung ke satu layanan IoT cloud menggunakan protokol komunikasi standar, dan layanan tersebut terhubung ke bagian lain dari aplikasi IoT Anda, mulai dari layanan AI untuk membuat keputusan cerdas berdasarkan data hingga aplikasi web untuk kontrol atau pelaporan.

> 🎓 Data yang dikumpulkan dari sensor dan dikirim ke cloud disebut telemetri.

Perangkat IoT dapat menerima pesan dari cloud. Pesan tersebut sering kali berisi perintah—yaitu instruksi untuk melakukan tindakan, baik secara internal (seperti memulai ulang atau memperbarui firmware), maupun dengan menggunakan aktuator (seperti menyalakan lampu).

Pelajaran ini memperkenalkan beberapa protokol komunikasi yang dapat digunakan perangkat IoT untuk terhubung ke cloud, serta jenis data yang mungkin dikirim atau diterimanya. Anda juga akan mencoba langsung keduanya dengan menambahkan kontrol melalui Internet ke lampu tidur Anda, serta memindahkan logika kontrol LED ke kode 'server' yang dijalankan secara lokal.

Dalam pelajaran ini, kita akan membahas:

* [Protokol komunikasi](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Perintah](#commands)

## Protokol komunikasi

Ada sejumlah protokol komunikasi populer yang digunakan perangkat IoT untuk berkomunikasi dengan Internet. Protokol yang paling populer menggunakan pola pesan publikasi/dan langganan melalui suatu jenis broker. Perangkat IoT terhubung ke broker, lalu memublikasikan telemetri dan berlangganan pada perintah. Layanan cloud juga terhubung ke broker dan berlangganan semua pesan telemetri serta memublikasikan perintah untuk perangkat tertentu atau sekelompok perangkat.

![Perangkat IoT terhubung ke broker, memublikasikan telemetri, dan berlangganan perintah. Layanan cloud terhubung ke broker, berlangganan semua telemetri, dan mengirimkan perintah ke perangkat tertentu.](../../../../../translated_images/id/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT adalah protokol komunikasi paling populer untuk perangkat IoT dan dibahas dalam pelajaran ini. Protokol lainnya mencakup AMQP dan HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) adalah protokol pesan standar terbuka yang ringan dan dapat mengirim pesan antarperangkat. Protokol ini dirancang pada tahun 1999 untuk memantau jalur pipa minyak, sebelum dirilis sebagai standar terbuka 15 tahun kemudian oleh IBM.

MQTT memiliki satu broker dan beberapa klien. Semua klien terhubung ke broker, dan broker merutekan pesan ke klien yang relevan. Pesan dirutekan menggunakan topik bernama, bukan dikirim langsung ke klien tertentu. Klien dapat memublikasikan ke suatu topik, dan semua klien yang berlangganan topik tersebut akan menerima pesannya.

![Perangkat IoT yang memublikasikan telemetri pada /topik telemetri, dan layanan cloud yang berlangganan topik tersebut](../../../../../translated_images/id/mqtt.cbf7f21d9adc3e17.webp)

✅ Cari tahu lebih lanjut. Jika Anda memiliki banyak perangkat IoT, bagaimana cara memastikan broker MQTT Anda mampu menangani semua pesan tersebut?

### Hubungkan perangkat IoT Anda ke MQTT

Langkah pertama untuk menambahkan kontrol melalui Internet ke lampu tidur Anda adalah menghubungkannya ke broker MQTT.

#### Tugas

Hubungkan perangkat Anda ke broker MQTT.

Pada bagian pelajaran ini, Anda akan menghubungkan lampu tidur IoT Anda ke Internet agar dapat dikendalikan dari jarak jauh. Nantinya dalam pelajaran ini, perangkat IoT Anda akan mengirim pesan telemetri melalui MQTT ke broker MQTT publik yang berisi tingkat cahaya. Pesan ini akan diterima oleh kode server yang Anda tulis. Kode tersebut akan memeriksa tingkat cahaya dan mengirim pesan perintah kembali ke perangkat untuk memerintahkannya menyalakan atau mematikan LED.

Contoh penggunaan di dunia nyata untuk pengaturan seperti ini adalah mengumpulkan data dari beberapa sensor cahaya sebelum memutuskan untuk menyalakan lampu di lokasi dengan banyak lampu, seperti stadion. Dengan demikian, lampu tidak akan dinyalakan jika hanya satu sensor tertutup awan atau burung, sementara sensor lainnya mendeteksi cukup cahaya.

✅ Situasi lain apa yang mengharuskan data dari beberapa sensor dievaluasi sebelum mengirim perintah?

Daripada repot menyiapkan broker MQTT sebagai bagian dari tugas ini, Anda dapat menggunakan server pengujian publik yang menjalankan [Eclipse Mosquitto](https://www.mosquitto.org), yaitu broker MQTT sumber terbuka. Broker pengujian ini tersedia untuk umum di [test.mosquitto.org](https://test.mosquitto.org), dan tidak mengharuskan Anda membuat akun, sehingga cocok untuk menguji klien dan server MQTT.

> 💁 Broker pengujian ini bersifat publik dan tidak aman. Siapa pun dapat memantau apa yang Anda publikasikan, jadi jangan gunakan broker ini untuk data yang harus dirahasiakan

![Diagram alur tugas yang menunjukkan tingkat cahaya dibaca dan diperiksa, lalu LED dikendalikan](../../../../../translated_images/id/assignment-1-internet-flow.3256feab5f052fd2.webp)

Ikuti langkah yang sesuai di bawah ini untuk menghubungkan perangkat Anda ke broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-mqtt.md)

### Mendalami MQTT

Topik dapat memiliki hierarki, dan klien dapat berlangganan ke tingkat hierarki yang berbeda menggunakan karakter pengganti. Misalnya, Anda dapat mengirim pesan telemetri suhu ke topik `/telemetry/temperature` dan pesan kelembapan ke topik `/telemetry/humidity` lalu, di aplikasi cloud Anda, berlangganan ke topik `/telemetry/*` untuk menerima pesan telemetri suhu dan kelembapan sekaligus.

Pesan dapat dikirim dengan tingkat kualitas layanan (QoS), yang menentukan jaminan bahwa pesan akan diterima.

* Paling banyak sekali - pesan hanya dikirim satu kali dan klien serta broker tidak melakukan langkah tambahan untuk mengonfirmasi pengiriman (kirim dan lupakan).
* Setidaknya sekali - pengirim mencoba mengirim ulang pesan beberapa kali hingga menerima konfirmasi (pengiriman terkonfirmasi).
* Tepat sekali - pengirim dan penerima melakukan jabat tangan dua tingkat untuk memastikan hanya satu salinan pesan yang diterima (pengiriman terjamin).

✅ Situasi apa yang mungkin memerlukan pesan dengan pengiriman terjamin dibandingkan pesan kirim dan lupakan?

Meskipun namanya adalah Message Queueing (yang merupakan kepanjangan MQTT), MQTT sebenarnya tidak mendukung antrean pesan. Artinya, jika klien terputus lalu tersambung kembali, klien tidak akan menerima pesan yang dikirim selama koneksi terputus, kecuali pesan yang sudah mulai diproses menggunakan proses QoS. Pesan dapat diberi tanda retensi. Jika tanda ini diaktifkan, broker MQTT akan menyimpan pesan terakhir yang dikirim pada suatu topik dengan tanda ini, lalu mengirimkannya kepada klien mana pun yang kemudian berlangganan ke topik tersebut. Dengan begitu, klien akan selalu mendapatkan pesan terbaru.

MQTT juga mendukung fungsi keep alive yang memeriksa apakah koneksi masih aktif selama jeda panjang antarpesan.

> 🦟 [Mosquitto dari Eclipse Foundation](https://mosquitto.org) menyediakan broker MQTT gratis yang dapat Anda jalankan sendiri untuk bereksperimen dengan MQTT, serta broker MQTT publik yang dapat digunakan untuk menguji kode Anda, di-host di [test.mosquitto.org](https://test.mosquitto.org).

Koneksi MQTT dapat bersifat publik dan terbuka, atau dienkripsi dan diamankan menggunakan nama pengguna dan kata sandi, atau sertifikat.

> 💁 MQTT berkomunikasi melalui TCP/IP, protokol jaringan dasar yang sama dengan HTTP, tetapi menggunakan port berbeda. Anda juga dapat menggunakan MQTT melalui WebSocket untuk berkomunikasi dengan aplikasi web yang berjalan di browser, atau dalam situasi ketika firewall atau aturan jaringan lain memblokir koneksi MQTT standar.

## Telemetri

Kata telemetri berasal dari akar kata Yunani yang berarti mengukur dari jarak jauh. Telemetri adalah kegiatan mengumpulkan data dari sensor dan mengirimkannya ke cloud.

> 💁 Salah satu perangkat telemetri paling awal ditemukan di Prancis pada tahun 1874 dan mengirimkan informasi cuaca serta kedalaman salju secara waktu nyata dari Mont Blanc ke Paris. Perangkat ini menggunakan kabel fisik karena teknologi nirkabel belum tersedia saat itu.

Mari kita lihat kembali contoh termostat pintar dari Pelajaran 1.

![Termostat yang terhubung ke Internet dan menggunakan beberapa sensor ruangan](../../../../../translated_images/id/telemetry.21e5d8b97649d2eb.webp)

Termostat ini memiliki sensor suhu untuk mengumpulkan telemetri. Kemungkinan termostat memiliki satu sensor suhu bawaan, dan mungkin terhubung ke beberapa sensor suhu eksternal melalui protokol nirkabel seperti [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Contoh data telemetri yang dikirimnya adalah:

| Nama | Nilai | Deskripsi |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Suhu yang diukur oleh sensor suhu bawaan termostat |
| `livingroom_temperature` | 19°C | Suhu yang diukur oleh sensor suhu jarak jauh yang diberi nama `livingroom` untuk mengidentifikasi ruangan tempat sensor berada |
| `bedroom_temperature` | 21°C | Suhu yang diukur oleh sensor suhu jarak jauh yang diberi nama `bedroom` untuk mengidentifikasi ruangan tempat sensor berada |

Layanan cloud kemudian dapat menggunakan data telemetri ini untuk menentukan perintah yang akan dikirim guna mengendalikan pemanas.

### Kirim telemetri dari perangkat IoT Anda

Langkah berikutnya untuk menambahkan kontrol melalui Internet ke lampu tidur Anda adalah mengirim telemetri tingkat cahaya ke broker MQTT pada topik telemetri.

#### Tugas - kirim telemetri dari perangkat IoT Anda

Kirim telemetri tingkat cahaya ke broker MQTT.

Data dikirim dalam format JSON—singkatan dari JavaScript Object Notation, standar untuk menyandikan data dalam teks menggunakan pasangan kunci/nilai.

✅ Jika Anda belum pernah menggunakan JSON, pelajari lebih lanjut di [dokumentasi JSON.org](https://www.json.org/).

Ikuti langkah yang sesuai di bawah ini untuk mengirim telemetri dari perangkat Anda ke broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-telemetry.md)

### Terima telemetri dari broker MQTT

Mengirim telemetri tidak ada gunanya jika tidak ada pihak lain yang mendengarkannya. Telemetri tingkat cahaya memerlukan sesuatu yang mendengarkannya untuk memproses data. Kode 'server' ini adalah jenis kode yang akan Anda terapkan ke layanan cloud sebagai bagian dari aplikasi IoT yang lebih besar, tetapi di sini Anda akan menjalankan kode ini secara lokal di komputer (atau di Pi jika Anda menulis kode langsung di sana). Kode server terdiri atas aplikasi Python yang mendengarkan pesan telemetri tingkat cahaya melalui MQTT. Nantinya dalam pelajaran ini, Anda akan membuatnya membalas dengan pesan perintah yang menginstruksikan LED untuk menyala atau mati.

✅ Cari tahu lebih lanjut: Apa yang terjadi pada pesan MQTT jika tidak ada pendengar?

#### Instal Python dan VS Code

Jika Python dan VS Code belum terinstal secara lokal, Anda perlu menginstal keduanya untuk menulis kode server. Jika Anda menggunakan perangkat IoT virtual atau Raspberry Pi, Anda dapat melewati langkah ini karena keduanya seharusnya sudah terinstal dan dikonfigurasi.

##### Tugas - instal Python dan VS Code

Instal Python dan VS Code.

1. Instal Python. Lihat [halaman unduhan Python](https://www.python.org/downloads/) untuk petunjuk menginstal versi Python terbaru.

1. Instal Visual Studio Code (VS Code). Editor ini akan Anda gunakan untuk menulis kode perangkat virtual dalam Python. Lihat [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) untuk petunjuk menginstal VS Code.

    > 💁 Anda bebas menggunakan IDE Python atau editor apa pun untuk pelajaran ini jika memiliki alat pilihan, tetapi petunjuk dalam pelajaran ini didasarkan pada penggunaan VS Code.

1. Instal ekstensi VS Code Pylance. Ekstensi ini menyediakan dukungan bahasa Python untuk VS Code. Lihat [dokumentasi ekstensi Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) untuk petunjuk menginstal ekstensi ini di VS Code.

#### Konfigurasikan lingkungan virtual Python

Salah satu fitur Python yang hebat adalah kemampuannya untuk menginstal [paket pip](https://pypi.org) —paket berisi kode yang ditulis orang lain dan dipublikasikan ke Internet. Anda dapat menginstal paket pip di komputer dengan satu perintah, lalu menggunakan paket tersebut dalam kode Anda. Anda akan menggunakan pip untuk menginstal paket guna berkomunikasi melalui MQTT.

Secara default, saat Anda menginstal sebuah paket, paket tersebut tersedia di seluruh komputer Anda. Hal ini dapat menimbulkan masalah terkait versi paket—misalnya, sebuah aplikasi bergantung pada satu versi paket yang tidak lagi berfungsi setelah Anda menginstal versi baru untuk aplikasi lain. Untuk mengatasi masalah ini, Anda dapat menggunakan [lingkungan virtual Python](https://docs.python.org/3/library/venv.html), yang pada dasarnya merupakan salinan Python dalam folder khusus. Saat Anda menginstal paket pip, paket tersebut hanya akan diinstal di folder itu.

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

    > 💁 Anda harus memanggil `python3` secara eksplisit untuk membuat lingkungan virtual, untuk berjaga-jaga jika Python 2 juga terinstal selain Python 3 (versi terbaru). Jika Python 2 terinstal, memanggil `python` akan menggunakan Python 2, bukan Python 3

1. Aktifkan lingkungan virtual:

    * Di Windows:
        * Jika menggunakan Command Prompt, atau Command Prompt melalui Windows Terminal, jalankan:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jika menggunakan PowerShell, jalankan:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Di macOS atau Linux, jalankan:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Perintah-perintah ini harus dijalankan dari lokasi yang sama dengan tempat Anda menjalankan perintah untuk membuat lingkungan virtual. Anda tidak perlu masuk ke folder `.venv` , Anda harus selalu menjalankan perintah aktivasi dan perintah apa pun untuk menginstal paket atau menjalankan kode dari folder tempat Anda membuat lingkungan virtual.

1. Setelah lingkungan virtual diaktifkan, perintah `python` default akan menjalankan versi Python yang digunakan untuk membuat lingkungan virtual. Jalankan perintah berikut untuk mengetahui versinya:

    ```sh
    python --version
    ```

    Hasilnya akan serupa dengan berikut:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Gunakan versi Python yang masih didukung. Paho-MQTT 2 memerlukan Python 3.7 atau versi yang lebih baru. Jika versi Python Anda terlalu lama, instal versi yang didukung dan buat ulang lingkungan virtual ini.

1. Jalankan perintah berikut untuk menginstal paket pip [Paho-MQTT](https://pypi.org/project/paho-mqtt/), pustaka MQTT yang populer.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Paket pip ini hanya akan diinstal di lingkungan virtual dan tidak akan tersedia di luarnya.

#### Menulis kode server

Sekarang kode server dapat ditulis dengan Python.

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

1. Saat VS Code dijalankan, lingkungan virtual Python akan diaktifkan. Hal ini akan ditunjukkan di bilah status bagian bawah:

    ![VS Code yang menampilkan lingkungan virtual yang dipilih](../../../../../translated_images/id/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jika Terminal VS Code sudah berjalan saat VS Code dimulai, lingkungan virtual tidak akan aktif di dalamnya. Cara termudah adalah mematikan terminal menggunakan tombol **Matikan instans terminal yang aktif** :

    ![Tombol Matikan instans terminal yang aktif di VS Code](../../../../../translated_images/id/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Buka Terminal VS Code baru dengan memilih *Terminal -> Terminal Baru, atau tekan `` CTRL+` ``. Terminal baru akan memuat lingkungan virtual, dan perintah untuk mengaktifkannya akan terlihat di terminal. Nama lingkungan virtual (`.venv`) juga akan muncul di prompt:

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

    Ganti `<ID>` di baris 6 dengan ID unik yang Anda gunakan saat membuat kode perangkat.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Dari terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python:

    ```sh
    python app.py
    ```

    Aplikasi akan mulai mendengarkan pesan dari perangkat IoT.

1. Pastikan perangkat Anda berjalan dan mengirim pesan telemetri. Sesuaikan tingkat cahaya yang dideteksi oleh perangkat fisik atau virtual Anda. Pesan yang diterima akan dicetak di terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    File app.py di lingkungan virtual nightlight harus berjalan agar file app.py di lingkungan virtual nightlight-server dapat menerima pesan yang dikirim.

> 💁 Anda dapat menemukan kode ini di folder [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Seberapa sering telemetri harus dikirim?

Salah satu pertimbangan penting terkait telemetri adalah seberapa sering data harus diukur dan dikirim. Jawabannya: tergantung. Jika pengukuran dilakukan sering, Anda dapat merespons perubahan pengukuran dengan lebih cepat, tetapi daya dan bandwidth yang digunakan akan lebih besar, lebih banyak data dihasilkan, dan Anda memerlukan lebih banyak sumber daya cloud untuk memprosesnya. Pengukuran perlu dilakukan cukup sering, tetapi jangan terlalu sering.

Untuk termostat, pengukuran setiap beberapa menit mungkin sudah lebih dari cukup karena suhu tidak sering berubah. Jika pengukuran hanya dilakukan sekali sehari, rumah Anda bisa saja dipanaskan untuk suhu malam hari saat tengah hari yang cerah. Sebaliknya, jika pengukuran dilakukan setiap detik, ribuan pengukuran suhu yang berulang tanpa perlu akan menghabiskan kecepatan dan bandwidth Internet pengguna (sehingga menjadi masalah bagi orang dengan paket bandwidth terbatas), menggunakan lebih banyak daya—yang dapat menjadi masalah bagi perangkat bertenaga baterai seperti sensor jarak jauh—serta meningkatkan biaya sumber daya komputasi cloud penyedia untuk memproses dan menyimpan data tersebut.

Jika Anda memantau data dari mesin di pabrik yang dapat menyebabkan kerusakan parah dan kerugian pendapatan jutaan dolar jika rusak, pengukuran beberapa kali per detik mungkin diperlukan. Lebih baik membuang-buang bandwidth daripada melewatkan telemetri yang menunjukkan bahwa mesin perlu dihentikan dan diperbaiki sebelum rusak.

> 💁 Dalam situasi ini, Anda dapat mempertimbangkan penggunaan perangkat edge untuk memproses telemetri terlebih dahulu agar tidak terlalu bergantung pada Internet.

### Kehilangan konektivitas

Koneksi Internet bisa tidak andal dan gangguan sering terjadi. Apa yang sebaiknya dilakukan perangkat IoT dalam keadaan seperti ini—membuang data atau menyimpannya hingga konektivitas pulih? Sekali lagi, jawabannya tergantung.

Untuk termostat, data mungkin dapat dibuang begitu pengukuran suhu baru diperoleh. Sistem pemanas tidak memedulikan bahwa 20 menit lalu suhunya 20,5°C jika sekarang suhunya 19°C; suhu saat ini yang menentukan apakah pemanas harus menyala atau mati.

Untuk mesin, Anda mungkin ingin menyimpan datanya, terutama jika data tersebut digunakan untuk mencari tren. Ada model pembelajaran mesin yang dapat mendeteksi anomali dalam aliran data dengan meninjau data dari jangka waktu tertentu (seperti satu jam terakhir) dan menemukan data yang tidak normal. Cara ini sering digunakan untuk pemeliharaan prediktif, yaitu mencari tanda-tanda bahwa sesuatu mungkin akan segera rusak agar Anda dapat memperbaiki atau menggantinya sebelum hal itu terjadi. Anda mungkin ingin setiap bagian telemetri dari mesin dikirim agar dapat diproses untuk mendeteksi anomali. Dengan demikian, setelah perangkat IoT dapat tersambung kembali, perangkat itu akan mengirim semua telemetri yang dihasilkan selama gangguan Internet.

Perancang perangkat IoT juga harus mempertimbangkan apakah perangkat IoT tetap dapat digunakan saat terjadi gangguan Internet atau hilangnya sinyal karena lokasi. Termostat pintar seharusnya mampu mengambil keputusan terbatas untuk mengendalikan pemanas jika tidak dapat mengirim telemetri ke cloud akibat gangguan.

[![Ferrari ini rusak total karena seseorang mencoba memperbaruinya di bawah tanah, tempat tidak ada sinyal seluler](../../../../../translated_images/id/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Agar MQTT dapat menangani kehilangan konektivitas, kode perangkat dan server harus bertanggung jawab memastikan pesan terkirim jika diperlukan. Misalnya, semua pesan yang dikirim harus dibalas dengan pesan tambahan pada topik balasan. Jika tidak ada balasan, pesan tersebut harus dimasukkan ke antrean secara manual agar dapat dikirim ulang nanti.

## Perintah

Perintah adalah pesan yang dikirim dari cloud ke perangkat untuk menginstruksikannya melakukan sesuatu. Biasanya, perintah ini memberikan keluaran tertentu melalui aktuator, tetapi bisa juga berupa instruksi untuk perangkat itu sendiri, seperti memulai ulang atau mengumpulkan telemetri tambahan dan mengirimkannya sebagai respons terhadap perintah.

![Termostat yang terhubung ke Internet menerima perintah untuk menyalakan pemanas](../../../../../translated_images/id/commands.d6c06bbbb3a02cce.webp)

Termostat dapat menerima perintah dari cloud untuk menyalakan pemanas. Berdasarkan data telemetri dari semua sensor, jika layanan cloud memutuskan bahwa pemanas harus menyala, layanan tersebut akan mengirimkan perintah yang sesuai.

### Mengirim perintah ke broker MQTT

Langkah berikutnya untuk lampu malam yang dikendalikan melalui Internet ini adalah membuat kode server mengirim perintah kembali ke perangkat IoT untuk mengendalikan lampu berdasarkan tingkat cahaya yang dideteksinya.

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

    Kode ini mengirim pesan JSON ke topik perintah dengan nilai `led_on` yang diatur ke true atau false, bergantung pada apakah tingkat cahaya kurang dari 300. Jika tingkat cahaya kurang dari 300, true akan dikirim untuk menginstruksikan perangkat agar menyalakan LED.

1. Jalankan kode seperti sebelumnya

1. Sesuaikan tingkat cahaya yang dideteksi oleh perangkat fisik atau virtual Anda. Pesan yang diterima dan perintah yang dikirim akan ditampilkan di terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetri dan perintah dikirim melalui masing-masing satu topik. Artinya, telemetri dari beberapa perangkat akan muncul di topik telemetri yang sama, dan perintah untuk beberapa perangkat akan muncul di topik perintah yang sama. Jika ingin mengirim perintah ke perangkat tertentu, Anda dapat menggunakan beberapa topik yang diberi nama dengan ID perangkat unik, seperti `/commands/device1`, `/commands/device2`. Dengan begitu, perangkat dapat mendengarkan pesan yang hanya ditujukan untuknya.

> 💁 Anda dapat menemukan kode ini di folder [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Menangani perintah di perangkat IoT

Sekarang perintah dikirim dari server, Anda dapat menambahkan kode ke perangkat IoT untuk menanganinya dan mengendalikan LED.

Ikuti langkah yang sesuai di bawah ini untuk mendengarkan perintah dari broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-commands.md)

Setelah kode ini ditulis dan dijalankan, coba ubah tingkat cahaya. Amati keluaran dari server dan perangkat, serta LED saat Anda mengubah tingkat cahaya.

### Kehilangan konektivitas

Apa yang sebaiknya dilakukan layanan cloud jika perlu mengirim perintah ke perangkat IoT yang sedang offline? Sekali lagi, jawabannya tergantung.

Jika perintah terbaru menggantikan perintah sebelumnya, perintah sebelumnya mungkin dapat diabaikan. Jika layanan cloud mengirim perintah untuk menyalakan pemanas, lalu mengirim perintah untuk mematikannya, perintah untuk menyalakan pemanas dapat diabaikan dan tidak perlu dikirim ulang.

Jika perintah harus diproses secara berurutan—misalnya menggerakkan lengan robot ke atas, lalu menutup penjepit—perintah tersebut harus dikirim secara berurutan setelah konektivitas pulih.

✅ Bagaimana perangkat atau kode server dapat memastikan perintah selalu dikirim dan ditangani secara berurutan melalui MQTT jika diperlukan?

---

## 🚀 Tantangan

Tantangan dalam tiga pelajaran terakhir adalah membuat daftar sebanyak mungkin perangkat IoT yang ada di rumah, sekolah, atau tempat kerja Anda, menentukan apakah perangkat tersebut menggunakan mikrokontroler, komputer papan tunggal, atau bahkan gabungan keduanya, serta memikirkan sensor dan aktuator yang digunakannya.

Untuk perangkat-perangkat ini, pikirkan pesan apa yang mungkin dikirim atau diterimanya. Telemetri apa yang dikirim? Pesan atau perintah apa yang mungkin diterima? Menurut Anda, apakah perangkat tersebut aman?

## Kuis pascapelajaran

[Kuis pascapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Tinjauan & Belajar Mandiri

Baca lebih lanjut tentang MQTT di [halaman Wikipedia MQTT](https://wikipedia.org/wiki/MQTT).

Coba jalankan broker MQTT sendiri menggunakan [Mosquitto](https://www.mosquitto.org) dan hubungkan ke broker tersebut dari perangkat IoT dan kode server Anda.

> 💁 Tip - secara default, Mosquitto tidak mengizinkan koneksi anonim (yaitu koneksi tanpa nama pengguna dan kata sandi), dan tidak mengizinkan koneksi dari luar komputer tempatnya berjalan.
> Anda dapat memperbaikinya dengan [`mosquitto.conf` file konfigurasi](https://www.mosquitto.org/man/mosquitto-conf-5.html) dengan isi berikut:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Tugas

[Bandingkan dan bedakan MQTT dengan protokol komunikasi lainnya](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->