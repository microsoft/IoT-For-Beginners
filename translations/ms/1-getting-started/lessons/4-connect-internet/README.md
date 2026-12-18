# Sambungkan peranti anda ke Internet

![Gambaran keseluruhan pelajaran ini dalam bentuk nota sketsa](../../../../../translated_images/ms/lesson-4.7344e074ea68fa54.webp)

> Nota sketsa oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Pelajaran ini diajar sebagai sebahagian daripada [siri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini diajar dalam 2 video — pelajaran selama 1 jam dan sesi waktu pejabat selama 1 jam yang menyelami bahagian tertentu dengan lebih mendalam serta menjawab soalan.

[![Pelajaran 4: Sambungkan Peranti anda ke Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Pelajaran 4: Sambungkan Peranti anda ke Internet - Sesi waktu pejabat](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Pengenalan

Huruf **I** dalam IoT bermaksud **Internet** — kesalinghubungan awan dan perkhidmatan yang membolehkan banyak ciri peranti IoT, daripada mengumpulkan ukuran daripada penderia yang disambungkan kepada peranti, hinggalah menghantar mesej untuk mengawal penggerak. Peranti IoT biasanya bersambung kepada satu perkhidmatan IoT awan menggunakan protokol komunikasi standard, dan perkhidmatan itu disambungkan kepada bahagian lain aplikasi IoT anda, daripada perkhidmatan AI untuk membuat keputusan pintar berdasarkan data anda hinggalah aplikasi web untuk kawalan atau pelaporan.

> 🎓 Data yang dikumpulkan daripada penderia dan dihantar ke awan dipanggil telemetri.

Peranti IoT boleh menerima mesej daripada awan. Selalunya mesej mengandungi arahan — iaitu arahan untuk melakukan tindakan sama ada secara dalaman (seperti but semula atau mengemas kini perisian tegar), atau menggunakan penggerak (seperti menghidupkan lampu).

Pelajaran ini memperkenalkan beberapa protokol komunikasi yang boleh digunakan oleh peranti IoT untuk bersambung ke awan, serta jenis data yang mungkin dihantar atau diterima. Anda juga akan mencubanya secara langsung, dengan menambahkan kawalan Internet pada lampu malam anda dan memindahkan logik kawalan LED ke kod 'pelayan' yang dijalankan secara setempat.

Dalam pelajaran ini kita akan membincangkan:

* [Protokol komunikasi](#communication-protocols)
* [Pengangkutan Telemetri Baris Gilir Mesej (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Arahan](#commands)

## Protokol komunikasi

Terdapat beberapa protokol komunikasi popular yang digunakan oleh peranti IoT untuk berkomunikasi dengan Internet. Protokol yang paling popular berasaskan pemesejan terbit/langgan melalui sejenis broker. Peranti IoT bersambung kepada broker lalu menerbitkan telemetri dan melanggan arahan. Perkhidmatan awan juga bersambung kepada broker, melanggan semua mesej telemetri dan menerbitkan arahan sama ada kepada peranti tertentu atau kumpulan peranti.

![Peranti IoT bersambung kepada broker, menerbitkan telemetri dan melanggan arahan. Perkhidmatan awan bersambung kepada broker, melanggan semua telemetri dan menghantar arahan kepada peranti tertentu.](../../../../../translated_images/ms/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT ialah protokol komunikasi paling popular untuk peranti IoT dan dibincangkan dalam pelajaran ini. Protokol lain termasuk AMQP dan HTTP/HTTPS.

## Pengangkutan Telemetri Baris Gilir Mesej (MQTT)

[MQTT](http://mqtt.org) ialah protokol pemesejan standard terbuka yang ringan dan boleh menghantar mesej antara peranti. Protokol ini direka pada tahun 1999 untuk memantau saluran paip minyak, sebelum dikeluarkan sebagai standard terbuka 15 tahun kemudian oleh IBM.

MQTT mempunyai satu broker dan berbilang klien. Semua klien bersambung kepada broker, dan broker menghalakan mesej kepada klien yang berkenaan. Mesej dihalakan menggunakan topik bernama, bukannya dihantar secara langsung kepada klien individu. Klien boleh menerbitkan kepada sesuatu topik, dan mana-mana klien yang melanggan topik itu akan menerima mesej tersebut.

![Peranti IoT menerbitkan telemetri pada /topik telemetri, dan perkhidmatan awan melanggan topik tersebut](../../../../../translated_images/ms/mqtt.cbf7f21d9adc3e17.webp)

✅ Buat sedikit penyelidikan. Jika anda mempunyai banyak peranti IoT, bagaimana anda boleh memastikan broker MQTT anda dapat mengendalikan semua mesej?

### Sambungkan peranti IoT anda kepada MQTT

Langkah pertama untuk menambahkan kawalan Internet pada lampu malam anda ialah menyambungkannya kepada broker MQTT.

#### Tugasan

Sambungkan peranti anda kepada broker MQTT.

Dalam bahagian pelajaran ini, anda akan menyambungkan lampu malam IoT anda ke Internet supaya ia boleh dikawal dari jauh. Kemudian dalam pelajaran ini, peranti IoT anda akan menghantar mesej telemetri melalui MQTT kepada broker MQTT awam yang mengandungi aras cahaya. Mesej ini akan diterima oleh kod pelayan yang akan anda tulis. Kod ini akan memeriksa aras cahaya dan menghantar mesej arahan kembali kepada peranti untuk menyuruhnya menghidupkan atau mematikan LED.

Contoh kes penggunaan sebenar bagi persediaan sebegini ialah mengumpulkan data daripada berbilang penderia cahaya sebelum memutuskan untuk menghidupkan lampu di lokasi yang mempunyai banyak lampu, seperti stadium. Ini dapat mengelakkan lampu daripada dihidupkan jika hanya satu penderia terlindung oleh awan atau burung, sedangkan penderia lain mengesan cahaya yang mencukupi.

✅ Apakah situasi lain yang memerlukan data daripada berbilang penderia dinilai sebelum arahan dihantar?

Daripada menangani kerumitan menyediakan broker MQTT sebagai sebahagian daripada tugasan ini, anda boleh menggunakan pelayan ujian awam yang menjalankan [Eclipse Mosquitto](https://www.mosquitto.org), iaitu broker MQTT sumber terbuka. Broker ujian ini tersedia kepada umum di [test.mosquitto.org](https://test.mosquitto.org), dan tidak memerlukan akaun, menjadikannya alat yang hebat untuk menguji klien dan pelayan MQTT.

> 💁 Broker ujian ini terbuka kepada umum dan tidak selamat. Sesiapa sahaja mungkin dapat mendengar perkara yang anda terbitkan, jadi broker ini tidak patut digunakan dengan sebarang data yang perlu dirahsiakan

![Carta alir tugasan yang menunjukkan aras cahaya dibaca dan diperiksa, lalu LED dikawal](../../../../../translated_images/ms/assignment-1-internet-flow.3256feab5f052fd2.webp)

Ikuti langkah yang berkaitan di bawah untuk menyambungkan peranti anda kepada broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-mqtt.md)

### Menyelami MQTT dengan lebih mendalam

Topik boleh mempunyai hierarki, dan klien boleh melanggan tahap hierarki yang berbeza menggunakan kad bebas. Contohnya, anda boleh menghantar mesej telemetri suhu kepada topik `/telemetry/temperature` dan mesej kelembapan kepada topik `/telemetry/humidity` , kemudian melanggan topik `/telemetry/*` dalam aplikasi awan anda untuk menerima kedua-dua mesej telemetri suhu dan kelembapan.

Mesej boleh dihantar dengan tahap kualiti perkhidmatan (QoS), yang menentukan jaminan penerimaan mesej.

* Paling banyak sekali - mesej dihantar sekali sahaja dan klien serta broker tidak mengambil langkah tambahan untuk mengesahkan penghantaran (hantar dan lupakan).
* Sekurang-kurangnya sekali - pengirim mencuba semula menghantar mesej beberapa kali sehingga pengesahan diterima (penghantaran yang disahkan).
* Tepat sekali - pengirim dan penerima melakukan jabat tangan dua peringkat untuk memastikan hanya satu salinan mesej diterima (penghantaran terjamin).

✅ Dalam situasi apakah mesej penghantaran terjamin diperlukan berbanding mesej hantar dan lupakan?

Walaupun namanya Pengangkutan Baris Gilir Mesej (huruf awal dalam MQTT), protokol ini sebenarnya tidak menyokong baris gilir mesej. Ini bermakna jika klien terputus sambungan lalu bersambung semula, klien itu tidak akan menerima mesej yang dihantar semasa terputus sambungan, kecuali mesej yang telah mula diproses menggunakan proses QoS. Mesej boleh ditetapkan dengan bendera retained. Jika ditetapkan, broker MQTT akan menyimpan mesej terakhir yang dihantar pada sesuatu topik dengan bendera ini, lalu menghantarnya kepada mana-mana klien yang melanggan topik itu kemudian. Dengan cara ini, klien akan sentiasa mendapat mesej terkini.

MQTT juga menyokong fungsi keep alive yang memeriksa sama ada sambungan masih aktif semasa tempoh panjang tanpa mesej.

> 🦟 [Mosquitto daripada Eclipse Foundation](https://mosquitto.org) menyediakan broker MQTT percuma yang boleh anda jalankan sendiri untuk mencuba MQTT, serta broker MQTT awam yang boleh digunakan untuk menguji kod anda, dihoskan di [test.mosquitto.org](https://test.mosquitto.org).

Sambungan MQTT boleh terbuka kepada umum, atau disulitkan dan dilindungi menggunakan nama pengguna dan kata laluan, atau sijil.

> 💁 MQTT berkomunikasi melalui TCP/IP, iaitu protokol rangkaian asas yang sama seperti HTTP, tetapi pada port yang berbeza. Anda juga boleh menggunakan MQTT melalui websockets untuk berkomunikasi dengan aplikasi web yang berjalan dalam pelayar, atau dalam situasi apabila tembok api atau peraturan rangkaian lain menyekat sambungan MQTT standard.

## Telemetri

Perkataan telemetri berasal daripada akar kata Greek yang bermaksud mengukur dari jauh. Telemetri ialah tindakan mengumpulkan data daripada penderia dan menghantarnya ke awan.

> 💁 Salah satu peranti telemetri terawal dicipta di Perancis pada tahun 1874 dan menghantar data cuaca masa nyata serta kedalaman salji dari Mont Blanc ke Paris. Peranti itu menggunakan wayar fizikal kerana teknologi tanpa wayar belum tersedia pada masa itu.

Mari kita lihat semula contoh termostat pintar daripada Pelajaran 1.

![Termostat yang disambungkan ke Internet menggunakan berbilang penderia bilik](../../../../../translated_images/ms/telemetry.21e5d8b97649d2eb.webp)

Termostat itu mempunyai penderia suhu untuk mengumpulkan telemetri. Kemungkinan besar termostat itu mempunyai satu penderia suhu terbina dalam, dan mungkin bersambung kepada beberapa penderia suhu luaran melalui protokol tanpa wayar seperti [Bluetooth Tenaga Rendah](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Contoh data telemetri yang mungkin dihantar ialah:

| Nama | Nilai | Perihalan |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Suhu yang diukur oleh penderia suhu terbina dalam termostat |
| `livingroom_temperature` | 19°C | Suhu yang diukur oleh penderia suhu jauh yang telah dinamakan `livingroom` untuk mengenal pasti bilik tempat penderia itu berada |
| `bedroom_temperature` | 21°C | Suhu yang diukur oleh penderia suhu jauh yang telah dinamakan `bedroom` untuk mengenal pasti bilik tempat penderia itu berada |

Perkhidmatan awan kemudiannya boleh menggunakan data telemetri ini untuk membuat keputusan tentang arahan yang perlu dihantar bagi mengawal pemanasan.

### Hantar telemetri daripada peranti IoT anda

Langkah seterusnya untuk menambahkan kawalan Internet pada lampu malam anda ialah menghantar telemetri aras cahaya kepada broker MQTT pada topik telemetri.

#### Tugasan - hantar telemetri daripada peranti IoT anda

Hantar telemetri aras cahaya kepada broker MQTT.

Data dihantar dalam bentuk JSON — singkatan bagi JavaScript Object Notation, iaitu standard untuk mengekod data dalam teks menggunakan pasangan/kunci-nilai.

✅ Jika anda belum pernah menggunakan JSON, anda boleh mengetahui lebih lanjut mengenainya dalam [dokumentasi JSON.org](https://www.json.org/).

Ikuti langkah yang berkaitan di bawah untuk menghantar telemetri daripada peranti anda kepada broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-telemetry.md)

### Terima telemetri daripada broker MQTT

Tidak ada gunanya menghantar telemetri jika tiada apa-apa di hujung sana yang mendengarnya. Telemetri aras cahaya memerlukan sesuatu yang mendengarnya untuk memproses data. Kod 'pelayan' ini ialah jenis kod yang akan anda gunakan pada perkhidmatan awan sebagai sebahagian daripada aplikasi IoT yang lebih besar, tetapi di sini anda akan menjalankan kod ini secara setempat pada komputer anda (atau pada Pi anda jika anda menulis kod secara langsung di situ). Kod pelayan ini terdiri daripada aplikasi Python yang mendengar mesej telemetri aras cahaya melalui MQTT. Kemudian dalam pelajaran ini, anda akan membuatnya membalas dengan mesej arahan yang menyuruh LED dihidupkan atau dimatikan.

✅ Buat sedikit penyelidikan: Apakah yang berlaku kepada mesej MQTT jika tiada pendengar?

#### Pasang Python dan VS Code

Jika Python dan VS Code belum dipasang secara setempat, anda perlu memasang kedua-duanya untuk menulis kod pelayan. Jika anda menggunakan peranti IoT maya atau bekerja pada Raspberry Pi, anda boleh melangkau langkah ini kerana kedua-duanya sepatutnya sudah dipasang dan dikonfigurasikan.

##### Tugasan - pasang Python dan VS Code

Pasang Python dan VS Code.

1. Pasang Python. Rujuk [halaman muat turun Python](https://www.python.org/downloads/) untuk mendapatkan arahan memasang versi Python terkini.

1. Pasang Visual Studio Code (VS Code). Editor ini akan digunakan untuk menulis kod peranti maya anda dalam Python. Rujuk [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) untuk mendapatkan arahan memasang VS Code.

    > 💁 Anda boleh menggunakan mana-mana IDE atau editor Python untuk pelajaran ini jika anda mempunyai alat pilihan, tetapi arahan dalam pelajaran ini berdasarkan penggunaan VS Code.

1. Pasang sambungan Pylance VS Code. Sambungan ini untuk VS Code menyediakan sokongan bahasa Python. Rujuk [dokumentasi sambungan Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) untuk mendapatkan arahan memasang sambungan ini dalam VS Code.

#### Konfigurasikan persekitaran maya Python

Salah satu ciri Python yang hebat ialah keupayaan untuk memasang [pakej pip](https://pypi.org) — pakej kod yang ditulis oleh orang lain dan diterbitkan di Internet. Anda boleh memasang pakej pip pada komputer anda dengan satu arahan, kemudian menggunakan pakej itu dalam kod anda. Anda akan menggunakan pip untuk memasang pakej bagi berkomunikasi melalui MQTT.

Secara lalai, apabila anda memasang pakej, pakej itu tersedia di seluruh komputer anda. Ini boleh menyebabkan masalah dengan versi pakej—contohnya, apabila satu aplikasi bergantung pada versi pakej yang rosak selepas anda memasang versi baharu untuk aplikasi lain. Untuk mengatasi masalah ini, anda boleh menggunakan persekitaran [maya Python](https://docs.python.org/3/library/venv.html), yang pada asasnya ialah salinan Python dalam folder khusus. Apabila anda memasang pakej pip, pakej itu hanya dipasang dalam folder tersebut.

##### Tugasan - konfigurasikan persekitaran maya Python

Konfigurasikan persekitaran maya Python dan pasang pakej pip MQTT.

1. Daripada terminal atau baris perintah anda, jalankan arahan berikut di lokasi pilihan anda untuk mencipta dan beralih ke direktori baharu:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Sekarang jalankan arahan berikut untuk mencipta persekitaran maya dalam `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Anda perlu memanggil `python3` secara jelas untuk mencipta persekitaran maya, sekiranya Python 2 turut dipasang selain Python 3 (versi terkini). Jika Python 2 dipasang, memanggil `python` akan menggunakan Python 2 dan bukannya Python 3

1. Aktifkan persekitaran maya:

    * Pada Windows:
        * Jika anda menggunakan Command Prompt, atau Command Prompt melalui Windows Terminal, jalankan:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jika anda menggunakan PowerShell, jalankan:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Pada macOS atau Linux, jalankan:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Arahan ini perlu dijalankan dari lokasi yang sama dengan lokasi anda menjalankan arahan untuk mencipta persekitaran maya. Anda tidak perlu beralih ke dalam folder `.venv` . Anda hendaklah sentiasa menjalankan arahan pengaktifan dan sebarang arahan untuk memasang pakej atau menjalankan kod dari folder tempat anda mencipta persekitaran maya.

1. Setelah persekitaran maya diaktifkan, arahan lalai `python` akan menjalankan versi Python yang digunakan untuk mencipta persekitaran maya. Jalankan arahan berikut untuk mendapatkan versinya:

    ```sh
    python --version
    ```

    Outputnya akan serupa dengan yang berikut:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Gunakan versi Python yang masih disokong. Paho-MQTT 2 memerlukan Python 3.7 atau lebih baharu. Jika versi Python anda terlalu lama, pasang versi yang disokong dan cipta semula persekitaran maya ini.

1. Jalankan arahan berikut untuk memasang pakej pip bagi [Paho-MQTT](https://pypi.org/project/paho-mqtt/), pustaka MQTT yang popular.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Pakej pip ini hanya akan dipasang dalam persekitaran maya dan tidak akan tersedia di luarnya.

#### Tulis kod pelayan

Kini kod pelayan boleh ditulis dalam Python.

##### Tugasan - tulis kod pelayan

Tulis kod pelayan.

1. Daripada terminal atau baris perintah anda, jalankan arahan berikut dalam persekitaran maya untuk mencipta fail Python bernama `app.py`:

    * Pada Windows, jalankan:

        ```cmd
        type nul > app.py
        ```

    * Pada macOS atau Linux, jalankan:

        ```cmd
        touch app.py
        ```

1. Buka folder semasa dalam VS Code:

    ```sh
    code .
    ```

1. Apabila VS Code dilancarkan, persekitaran maya Python akan diaktifkan. Perkara ini akan dipaparkan dalam bar status di bahagian bawah:

    ![VS Code memaparkan persekitaran maya yang dipilih](../../../../../translated_images/ms/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jika Terminal VS Code sudah berjalan semasa VS Code dimulakan, persekitaran maya tidak akan diaktifkan di dalamnya. Cara paling mudah ialah menutup terminal menggunakan butang **Tutup tika terminal yang aktif** :

    ![Butang Tutup tika terminal yang aktif dalam VS Code](../../../../../translated_images/ms/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Lancarkan Terminal VS Code baharu dengan memilih *Terminal -> Terminal Baharu, atau menekan `` CTRL+` ``. Terminal baharu akan memuatkan persekitaran maya, dan arahan pengaktifan akan dipaparkan dalam terminal. Nama persekitaran maya (`.venv`) juga akan dipaparkan dalam gesaan:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Buka fail `app.py` daripada penjelajah VS Code dan tambahkan kod berikut:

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

    Gantikan `<ID>` pada baris 6 dengan ID unik yang anda gunakan semasa mencipta kod peranti anda.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Daripada terminal VS Code, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python app.py
    ```

    Aplikasi akan mula mendengar mesej daripada peranti IoT.

1. Pastikan peranti anda sedang berjalan dan menghantar mesej telemetri. Laraskan aras cahaya yang dikesan oleh peranti fizikal atau maya anda. Mesej yang diterima akan dicetak pada terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Fail app.py dalam persekitaran maya nightlight perlu dijalankan supaya fail app.py dalam persekitaran maya nightlight-server dapat menerima mesej yang dihantar.

> 💁 Anda boleh menemukan kod ini dalam folder [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Berapa kerapkah telemetri patut dihantar?

Satu perkara penting yang perlu dipertimbangkan tentang telemetri ialah kekerapan data perlu diukur dan dihantar. Jawapannya bergantung pada keadaan. Jika anda mengukur dengan kerap, anda boleh bertindak balas dengan lebih pantas terhadap perubahan ukuran, tetapi anda menggunakan lebih banyak kuasa dan lebar jalur, menjana lebih banyak data serta memerlukan lebih banyak sumber awan untuk memprosesnya. Anda perlu mengukur dengan cukup kerap, tetapi tidak terlalu kerap.

Bagi termostat, mengukur setiap beberapa minit mungkin sudah lebih daripada mencukupi kerana suhu tidak banyak berubah. Jika anda hanya mengukur sekali sehari, rumah anda mungkin dipanaskan berdasarkan suhu waktu malam pada tengah hari yang cerah. Sebaliknya, jika anda mengukur setiap saat, anda akan mendapat beribu-ribu ukuran suhu pendua yang tidak diperlukan, yang akan menggunakan kelajuan dan lebar jalur Internet pengguna (— masalah bagi mereka yang mempunyai pelan lebar jalur terhad), menggunakan lebih banyak kuasa yang boleh menjadi masalah bagi peranti berkuasa bateri seperti penderia jarak jauh, serta meningkatkan kos sumber pengkomputeran awan penyedia untuk memproses dan menyimpan data tersebut.

Jika anda memantau data daripada mesin di kilang yang boleh menyebabkan kerosakan dahsyat dan kehilangan hasil berjuta-juta dolar sekiranya rosak, pengukuran beberapa kali sesaat mungkin diperlukan. Lebih baik membazirkan lebar jalur daripada terlepas telemetri yang menunjukkan bahawa mesin perlu dihentikan dan dibaiki sebelum rosak.

> 💁 Dalam situasi ini, anda boleh mempertimbangkan penggunaan peranti pinggir untuk memproses telemetri terlebih dahulu bagi mengurangkan kebergantungan pada Internet.

### Kehilangan sambungan

Sambungan Internet boleh menjadi tidak boleh diharap dan gangguan kerap berlaku. Apakah yang patut dilakukan oleh peranti IoT dalam keadaan ini—kehilangan data atau menyimpannya sehingga sambungan pulih? Sekali lagi, jawapannya bergantung pada keadaan.

Bagi termostat, data mungkin boleh dibuang sebaik sahaja ukuran suhu baharu diambil. Sistem pemanas tidak mengambil kira bahawa suhu 20 minit yang lalu ialah 20.5°C jika suhu sekarang 19°C. Suhu semasa yang menentukan sama ada pemanas perlu dihidupkan atau dimatikan.

Bagi mesin, anda mungkin mahu menyimpan data, terutamanya jika data itu digunakan untuk mencari corak. Terdapat model pembelajaran mesin yang boleh mengesan anomali dalam strim data dengan meneliti data daripada tempoh masa yang ditetapkan (seperti sejam yang lalu) dan mengenal pasti data yang tidak normal. Kaedah ini sering digunakan untuk penyelenggaraan ramalan, iaitu mencari petunjuk bahawa sesuatu mungkin akan rosak tidak lama lagi supaya anda boleh membaiki atau menggantikannya sebelum itu berlaku. Anda mungkin mahu setiap cebisan telemetri daripada mesin dihantar untuk pemprosesan pengesanan anomali. Oleh itu, apabila peranti IoT dapat menyambung semula, peranti itu akan menghantar semua telemetri yang dijana semasa gangguan Internet.

Pereka bentuk peranti IoT juga perlu mempertimbangkan sama ada peranti IoT boleh digunakan semasa gangguan Internet atau kehilangan isyarat akibat lokasi. Termostat pintar sepatutnya dapat membuat keputusan terhad untuk mengawal pemanasan jika ia tidak dapat menghantar telemetri ke awan akibat gangguan.

[![Ferrari ini rosak sepenuhnya kerana seseorang cuba menaik tarafnya di bawah tanah, tempat tiada liputan selular](../../../../../translated_images/ms/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Untuk membolehkan MQTT menangani kehilangan sambungan, kod peranti dan pelayan perlu bertanggungjawab memastikan mesej dihantar jika perlu. Contohnya, semua mesej yang dihantar boleh diwajibkan menerima balasan melalui mesej tambahan pada topik balasan. Jika tiada balasan, mesej tersebut perlu diletakkan dalam baris gilir secara manual untuk dihantar semula kemudian.

## Arahan

Arahan ialah mesej yang dihantar oleh awan kepada peranti untuk mengarahkannya melakukan sesuatu. Selalunya arahan ini melibatkan pemberian sejenis output melalui penggerak, tetapi arahan juga boleh ditujukan kepada peranti itu sendiri, seperti memulakan semula atau mengumpulkan telemetri tambahan dan mengembalikannya sebagai respons kepada arahan.

![Termostat yang disambungkan ke Internet menerima arahan untuk menghidupkan pemanas](../../../../../translated_images/ms/commands.d6c06bbbb3a02cce.webp)

Termostat boleh menerima arahan daripada awan untuk menghidupkan pemanas. Berdasarkan data telemetri daripada semua penderia, jika perkhidmatan awan memutuskan bahawa pemanas patut dihidupkan, perkhidmatan itu akan menghantar arahan yang berkaitan.

### Hantar arahan kepada broker MQTT

Langkah seterusnya untuk lampu malam kita yang dikawal melalui Internet ialah membolehkan kod pelayan menghantar arahan kembali kepada peranti IoT untuk mengawal lampu berdasarkan aras cahaya yang dikesan.

1. Buka kod pelayan dalam VS Code

1. Tambahkan baris berikut selepas pengisytiharan `client_telemetry_topic` untuk menentukan topik yang akan digunakan bagi menghantar arahan:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Tambahkan kod berikut pada penghujung fungsi `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Kod ini menghantar mesej JSON kepada topik arahan dengan nilai `led_on` ditetapkan kepada true atau false, bergantung pada sama ada cahaya kurang daripada 300 atau tidak. Jika cahaya kurang daripada 300, true dihantar untuk mengarahkan peranti menghidupkan LED.

1. Jalankan kod seperti sebelum ini

1. Laraskan aras cahaya yang dikesan oleh peranti fizikal atau maya anda. Mesej yang diterima dan arahan yang dihantar akan ditulis pada terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetri dan arahan dihantar masing-masing pada satu topik sahaja. Ini bermakna telemetri daripada berbilang peranti akan muncul pada topik telemetri yang sama, dan arahan kepada berbilang peranti akan muncul pada topik arahan yang sama. Jika anda mahu menghantar arahan kepada peranti tertentu, anda boleh menggunakan berbilang topik yang dinamakan dengan ID peranti unik, seperti `/commands/device1`, `/commands/device2`. Dengan cara itu, peranti boleh mendengar mesej yang ditujukan khusus kepadanya sahaja.

> 💁 Anda boleh menemukan kod ini dalam folder [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Kendalikan arahan pada peranti IoT

Kini arahan dihantar daripada pelayan. Anda boleh menambahkan kod pada peranti IoT untuk mengendalikannya dan mengawal LED.

Ikuti langkah yang berkaitan di bawah untuk mendengar arahan daripada broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-commands.md)

Selepas kod ini ditulis dan dijalankan, cuba ubah aras cahaya. Perhatikan output daripada pelayan dan peranti, serta LED semasa anda mengubah aras cahaya.

### Kehilangan sambungan

Apakah yang patut dilakukan oleh perkhidmatan awan jika ia perlu menghantar arahan kepada peranti IoT yang berada di luar talian? Sekali lagi, jawapannya bergantung pada keadaan.

Jika arahan terkini menggantikan arahan terdahulu, arahan terdahulu mungkin boleh diabaikan. Jika perkhidmatan awan menghantar arahan untuk menghidupkan pemanas, kemudian menghantar arahan untuk mematikannya, arahan untuk menghidupkan pemanas boleh diabaikan dan tidak perlu dihantar semula.

Jika arahan perlu diproses mengikut turutan, seperti menggerakkan lengan robot ke atas, kemudian menutup pencengkam, arahan tersebut perlu dihantar mengikut turutan sebaik sahaja sambungan pulih.

✅ Bagaimanakah kod peranti atau pelayan boleh memastikan arahan sentiasa dihantar dan dikendalikan mengikut turutan melalui MQTT jika perlu?

---

## 🚀 Cabaran

Cabaran dalam tiga pelajaran yang lalu ialah menyenaraikan sebanyak mungkin peranti IoT yang terdapat di rumah, sekolah atau tempat kerja anda, menentukan sama ada peranti itu dibina menggunakan mikropengawal atau komputer papan tunggal, atau gabungan kedua-duanya, dan memikirkan penderia serta penggerak yang digunakan.

Bagi peranti ini, fikirkan mesej yang mungkin dihantar atau diterimanya. Apakah telemetri yang dihantarnya? Apakah mesej atau arahan yang mungkin diterimanya? Adakah anda fikir peranti itu selamat?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ulasan & Pembelajaran Kendiri

Baca lebih lanjut tentang MQTT di [halaman Wikipedia MQTT](https://wikipedia.org/wiki/MQTT).

Cuba jalankan broker MQTT sendiri menggunakan [Mosquitto](https://www.mosquitto.org) dan sambungkannya daripada peranti IoT dan kod pelayan anda.

> 💁 Petua - secara lalai Mosquitto tidak membenarkan sambungan tanpa nama (iaitu sambungan tanpa nama pengguna dan kata laluan), dan tidak membenarkan sambungan dari luar komputer tempat ia dijalankan.
> Anda boleh membetulkannya dengan [`mosquitto.conf` fail konfigurasi](https://www.mosquitto.org/man/mosquitto-conf-5.html) yang mengandungi perkara berikut:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Tugasan

[Bandingkan dan bezakan MQTT dengan protokol komunikasi lain](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->