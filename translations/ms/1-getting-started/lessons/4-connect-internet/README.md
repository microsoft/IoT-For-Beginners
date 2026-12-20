# Sambungkan peranti anda ke Internet

![Gambaran keseluruhan pelajaran ini dalam bentuk nota lakaran](../../../../../translated_images/ms/lesson-4.7344e074ea68fa54.webp)

> Nota lakaran oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk versi yang lebih besar.

Pelajaran ini disampaikan sebagai sebahagian daripada [siri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini disampaikan dalam 2 video — pelajaran selama 1 jam dan sesi waktu pejabat selama 1 jam yang membincangkan bahagian tertentu dengan lebih mendalam serta menjawab soalan.

[![Pelajaran 4: Sambungkan Peranti anda ke Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Pelajaran 4: Sambungkan Peranti anda ke Internet - Sesi waktu pejabat](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Pengenalan

Huruf **I** dalam IoT bermaksud **Internet** — ketersambungan awan dan perkhidmatan yang membolehkan banyak ciri peranti IoT, daripada mengumpulkan ukuran daripada penderia yang disambungkan kepada peranti hinggalah menghantar mesej untuk mengawal penggerak. Peranti IoT biasanya bersambung kepada satu perkhidmatan IoT awan menggunakan protokol komunikasi standard, dan perkhidmatan itu disambungkan kepada bahagian lain aplikasi IoT anda, daripada perkhidmatan AI untuk membuat keputusan pintar berdasarkan data anda hinggalah aplikasi web untuk kawalan atau pelaporan.

> 🎓 Data yang dikumpulkan daripada penderia dan dihantar ke awan dipanggil telemetri.

Peranti IoT boleh menerima mesej daripada awan. Selalunya mesej tersebut mengandungi arahan — iaitu petunjuk untuk melakukan tindakan sama ada secara dalaman (seperti but semula atau mengemas kini perisian tegar), atau menggunakan penggerak (seperti menghidupkan lampu).

Pelajaran ini memperkenalkan beberapa protokol komunikasi yang boleh digunakan oleh peranti IoT untuk bersambung ke awan, serta jenis data yang mungkin dihantar atau diterimanya. Anda juga akan mencuba kedua-duanya secara langsung dengan menambahkan kawalan Internet pada lampu malam anda dan memindahkan logik kawalan LED ke kod 'pelayan' yang dijalankan secara setempat.

Dalam pelajaran ini kita akan membincangkan:

* [Protokol komunikasi](#communication-protocols)
* [Pengangkutan Telemetri Baris Gilir Mesej (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Arahan](#commands)

## Protokol komunikasi

Terdapat beberapa protokol komunikasi popular yang digunakan oleh peranti IoT untuk berkomunikasi dengan Internet. Protokol yang paling popular berasaskan pemesejan terbitkan//langgan melalui sejenis broker. Peranti IoT bersambung kepada broker, menerbitkan telemetri dan melanggan arahan. Perkhidmatan awan juga bersambung kepada broker, melanggan semua mesej telemetri dan menerbitkan arahan sama ada kepada peranti tertentu atau kumpulan peranti.

![Peranti IoT bersambung kepada broker, menerbitkan telemetri dan melanggan arahan. Perkhidmatan awan bersambung kepada broker, melanggan semua telemetri dan menghantar arahan kepada peranti tertentu.](../../../../../translated_images/ms/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT ialah protokol komunikasi paling popular untuk peranti IoT dan dibincangkan dalam pelajaran ini. Protokol lain termasuk AMQP dan HTTP/HTTPS.

## Pengangkutan Telemetri Baris Gilir Mesej (MQTT)

[MQTT](http://mqtt.org) ialah protokol pemesejan standard terbuka yang ringan dan boleh menghantar mesej antara peranti. Protokol ini direka pada tahun 1999 untuk memantau saluran paip minyak, sebelum dikeluarkan sebagai standard terbuka 15 tahun kemudian oleh IBM.

MQTT mempunyai satu broker dan berbilang klien. Semua klien bersambung kepada broker, dan broker menghalakan mesej kepada klien yang berkaitan. Mesej dihalakan menggunakan topik bernama dan bukannya dihantar terus kepada klien individu. Klien boleh menerbitkan kepada sesuatu topik, dan mana-mana klien yang melanggan topik tersebut akan menerima mesej itu.

![Peranti IoT menerbitkan telemetri pada /topik telemetri, dan perkhidmatan awan melanggan topik itu](../../../../../translated_images/ms/mqtt.cbf7f21d9adc3e17.webp)

✅ Buat sedikit kajian. Jika anda mempunyai banyak peranti IoT, bagaimana anda boleh memastikan broker MQTT anda mampu mengendalikan semua mesej?

### Sambungkan peranti IoT anda kepada MQTT

Langkah pertama untuk menambahkan kawalan Internet pada lampu malam anda ialah menyambungkannya kepada broker MQTT.

#### Tugasan

Sambungkan peranti anda kepada broker MQTT.

Dalam bahagian pelajaran ini, anda akan menyambungkan lampu malam IoT anda ke Internet supaya ia boleh dikawal dari jauh. Kemudian dalam pelajaran ini, peranti IoT anda akan menghantar mesej telemetri melalui MQTT kepada broker MQTT awam yang mengandungi tahap cahaya, dan mesej itu akan diterima oleh kod pelayan yang akan anda tulis. Kod ini akan menyemak tahap cahaya dan menghantar mesej arahan kembali kepada peranti untuk memberitahunya supaya menghidupkan atau mematikan LED.

Contoh penggunaan sebenar bagi persediaan sedemikian ialah mengumpulkan data daripada berbilang penderia cahaya sebelum memutuskan untuk menghidupkan lampu di lokasi yang mempunyai banyak lampu, seperti stadium. Ini dapat menghalang lampu daripada dihidupkan jika hanya satu penderia terlindung oleh awan atau burung, sedangkan penderia lain mengesan cahaya yang mencukupi.

✅ Apakah situasi lain yang memerlukan data daripada berbilang penderia dinilai sebelum arahan dihantar?

Daripada mengurus kerumitan menyediakan broker MQTT sebagai sebahagian daripada tugasan ini, anda boleh menggunakan pelayan ujian awam yang menjalankan [Eclipse Mosquitto](https://www.mosquitto.org), iaitu broker MQTT sumber terbuka. Broker ujian ini tersedia secara umum di [test.mosquitto.org](https://test.mosquitto.org), dan tidak memerlukan akaun, menjadikannya alat yang hebat untuk menguji klien dan pelayan MQTT.

> 💁 Broker ujian ini bersifat awam dan tidak selamat. Sesiapa sahaja boleh mendengar perkara yang anda terbitkan, jadi jangan gunakannya untuk sebarang data yang perlu dirahsiakan

![Carta alir tugasan yang menunjukkan tahap cahaya dibaca dan diperiksa, serta LED mula dikawal](../../../../../translated_images/ms/assignment-1-internet-flow.3256feab5f052fd2.webp)

Ikuti langkah yang berkaitan di bawah untuk menyambungkan peranti anda kepada broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-mqtt.md)

### Penerokaan MQTT dengan lebih mendalam

Topik boleh mempunyai hierarki, dan klien boleh melanggan aras hierarki yang berbeza menggunakan kad bebas. Contohnya, anda boleh menghantar mesej telemetri suhu kepada topik `/telemetry/temperature` dan mesej kelembapan kepada topik `/telemetry/humidity` , kemudian melanggan topik `/telemetry/*` dalam aplikasi awan anda untuk menerima mesej telemetri suhu dan kelembapan.

Mesej boleh dihantar dengan tahap kualiti perkhidmatan (QoS), yang menentukan jaminan penerimaan mesej.

* Paling banyak sekali — mesej dihantar sekali sahaja dan klien serta broker tidak mengambil langkah tambahan untuk mengesahkan penghantaran (hantar dan lupakan).
* Sekurang-kurangnya sekali — pengirim mencuba menghantar semula mesej berulang kali sehingga pengesahan diterima (penghantaran yang disahkan).
* Tepat sekali — pengirim dan penerima melakukan jabat tangan dua peringkat untuk memastikan hanya satu salinan mesej diterima (penghantaran terjamin).

✅ Dalam situasi apakah mesej penghantaran terjamin mungkin diperlukan berbanding mesej hantar dan lupakan?

Walaupun namanya ialah Message Queueing (huruf awal dalam MQTT), protokol ini sebenarnya tidak menyokong baris gilir mesej. Ini bermakna jika klien terputus sambungan lalu bersambung semula, klien itu tidak akan menerima mesej yang dihantar semasa terputus sambungan, kecuali mesej yang telah mula diproses menggunakan proses QoS. Mesej boleh ditetapkan dengan bendera retained. Jika ditetapkan, broker MQTT akan menyimpan mesej terakhir yang dihantar pada topik dengan bendera ini, lalu menghantarnya kepada mana-mana klien yang melanggan topik itu kemudian. Dengan cara ini, klien akan sentiasa menerima mesej terkini.

MQTT juga menyokong fungsi keep alive yang memeriksa sama ada sambungan masih aktif semasa jeda yang panjang antara mesej.

> 🦟 [Mosquitto daripada Eclipse Foundation](https://mosquitto.org) menyediakan broker MQTT percuma yang boleh anda jalankan sendiri untuk bereksperimen dengan MQTT, serta broker MQTT awam yang boleh digunakan untuk menguji kod anda, dihoskan di [test.mosquitto.org](https://test.mosquitto.org).

Sambungan MQTT boleh bersifat awam dan terbuka, atau disulitkan dan dilindungi menggunakan nama pengguna dan kata laluan, atau sijil.

> 💁 MQTT berkomunikasi melalui TCP/IP, iaitu protokol rangkaian asas yang sama seperti HTTP, tetapi pada port yang berbeza. Anda juga boleh menggunakan MQTT melalui websockets untuk berkomunikasi dengan aplikasi web yang berjalan dalam pelayar, atau dalam situasi apabila tembok api atau peraturan rangkaian lain menyekat sambungan MQTT standard.

## Telemetri

Perkataan telemetri berasal daripada akar kata Yunani yang bermaksud mengukur dari jauh. Telemetri ialah proses mengumpulkan data daripada penderia dan menghantarnya ke awan.

> 💁 Salah satu peranti telemetri terawal dicipta di Perancis pada tahun 1874 dan menghantar maklumat cuaca serta kedalaman salji secara masa nyata dari Mont Blanc ke Paris. Peranti ini menggunakan wayar fizikal kerana teknologi tanpa wayar belum tersedia pada masa itu.

Mari kita lihat semula contoh termostat pintar daripada Pelajaran 1.

![Termostat bersambung Internet yang menggunakan berbilang penderia bilik](../../../../../translated_images/ms/telemetry.21e5d8b97649d2eb.webp)

Termostat ini mempunyai penderia suhu untuk mengumpulkan telemetri. Kemungkinan besar, satu penderia suhu terbina dalam dan ia mungkin bersambung kepada berbilang penderia suhu luaran melalui protokol tanpa wayar seperti [Bluetooth Tenaga Rendah](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Contoh data telemetri yang dihantarnya ialah:

| Nama | Nilai | Penerangan |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Suhu yang diukur oleh penderia suhu terbina dalam pada termostat |
| `livingroom_temperature` | 19°C | Suhu yang diukur oleh penderia suhu jauh yang dinamakan `livingroom` untuk mengenal pasti bilik tempatnya berada |
| `bedroom_temperature` | 21°C | Suhu yang diukur oleh penderia suhu jauh yang dinamakan `bedroom` untuk mengenal pasti bilik tempatnya berada |

Perkhidmatan awan kemudiannya boleh menggunakan data telemetri ini untuk membuat keputusan tentang arahan yang perlu dihantar bagi mengawal pemanasan.

### Hantar telemetri daripada peranti IoT anda

Langkah seterusnya untuk menambahkan kawalan Internet pada lampu malam anda ialah menghantar telemetri tahap cahaya kepada broker MQTT melalui topik telemetri.

#### Tugasan - hantar telemetri daripada peranti IoT anda

Hantar telemetri tahap cahaya kepada broker MQTT.

Data dihantar dalam bentuk berkod JSON — singkatan bagi JavaScript Object Notation, iaitu standard untuk mengekod data dalam teks menggunakan pasangan kunci/nilai.

✅ Jika anda belum pernah menemui JSON, anda boleh mengetahui lebih lanjut mengenainya dalam dokumentasi [JSON.org](https://www.json.org/).

Ikuti langkah yang berkaitan di bawah untuk menghantar telemetri daripada peranti anda kepada broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-telemetry.md)

### Terima telemetri daripada broker MQTT

Tiada gunanya menghantar telemetri jika tiada apa-apa di hujung sana untuk mendengarnya. Telemetri tahap cahaya memerlukan sesuatu yang mendengarnya untuk memproses data. Kod 'pelayan' ini ialah jenis kod yang akan anda gunakan pada perkhidmatan awan sebagai sebahagian daripada aplikasi IoT yang lebih besar, tetapi di sini anda akan menjalankan kod ini secara setempat pada komputer anda (atau pada Pi anda jika anda menulis kod terus di situ). Kod pelayan terdiri daripada aplikasi Python yang mendengar mesej telemetri tahap cahaya melalui MQTT. Kemudian dalam pelajaran ini, anda akan menjadikannya membalas dengan mesej arahan yang mengarahkan LED supaya dihidupkan atau dimatikan.

✅ Buat sedikit kajian: Apakah yang berlaku kepada mesej MQTT jika tiada pendengar?

#### Pasang Python dan VS Code

Jika Python dan VS Code belum dipasang secara setempat, anda perlu memasang kedua-duanya untuk menulis kod pelayan. Jika anda menggunakan peranti IoT maya atau bekerja pada Raspberry Pi, anda boleh melangkau langkah ini kerana kedua-duanya sepatutnya sudah dipasang dan dikonfigurasikan.

##### Tugasan - pasang Python dan VS Code

Pasang Python dan VS Code.

1. Pasang Python. Rujuk [halaman muat turun Python](https://www.python.org/downloads/) untuk mendapatkan arahan memasang versi Python terkini.

1. Pasang Visual Studio Code (VS Code). Inilah editor yang akan anda gunakan untuk menulis kod peranti maya dalam Python. Rujuk [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) untuk mendapatkan arahan memasang VS Code.

    > 💁 Anda boleh menggunakan mana-mana IDE atau editor Python yang anda suka untuk pelajaran ini, tetapi arahan dalam pelajaran akan berdasarkan penggunaan VS Code.

1. Pasang sambungan VS Code Pylance. Sambungan ini menyediakan sokongan bahasa Python untuk VS Code. Rujuk [dokumentasi sambungan Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) untuk mendapatkan arahan memasang sambungan ini dalam VS Code.

#### Konfigurasikan persekitaran maya Python

Salah satu ciri hebat Python ialah keupayaan untuk memasang [pakej pip](https://pypi.org) — pakej kod yang ditulis oleh orang lain dan diterbitkan di Internet. Anda boleh memasang pakej pip pada komputer dengan satu arahan, kemudian menggunakan pakej itu dalam kod anda. Anda akan menggunakan pip untuk memasang pakej bagi berkomunikasi melalui MQTT.

Secara lalai, apabila anda memasang pakej, pakej itu tersedia di seluruh komputer anda. Ini boleh menyebabkan masalah dengan versi pakej — contohnya, satu aplikasi bergantung pada satu versi pakej yang rosak apabila anda memasang versi baharu untuk aplikasi lain. Untuk mengatasi masalah ini, anda boleh menggunakan satu [persekitaran maya Python](https://docs.python.org/3/library/venv.html), iaitu salinan Python dalam folder khusus. Apabila anda memasang pakej pip, pakej tersebut hanya akan dipasang dalam folder itu.

##### Tugas - konfigurasi persekitaran maya Python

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

    > 💁 Anda perlu memanggil `python3` secara khusus untuk mencipta persekitaran maya, sekiranya anda memasang Python 2 selain Python 3 (versi terkini). Jika anda memasang Python2, memanggil `python` akan menggunakan Python 2 dan bukannya Python 3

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

    > 💁 Arahan ini hendaklah dijalankan dari lokasi yang sama dengan tempat anda menjalankan arahan untuk mencipta persekitaran maya. Anda tidak perlu beralih ke dalam `.venv` folder. Anda hendaklah sentiasa menjalankan arahan pengaktifan serta sebarang arahan untuk memasang pakej atau menjalankan kod dari folder tempat anda mencipta persekitaran maya.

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

Kod pelayan kini boleh ditulis dalam Python.

##### Tugas - tulis kod pelayan

Tulis kod pelayan.

1. Daripada terminal atau baris perintah anda, jalankan arahan berikut dalam persekitaran maya untuk mencipta fail Python bernama `app.py`:

    * Dalam Windows, jalankan:

        ```cmd
        type nul > app.py
        ```

    * Dalam macOS atau Linux, jalankan:

        ```cmd
        touch app.py
        ```

1. Buka folder semasa dalam VS Code:

    ```sh
    code .
    ```

1. Apabila VS Code dilancarkan, persekitaran maya Python akan diaktifkan. Perkara ini akan dipaparkan dalam bar status di bahagian bawah:

    ![VS Code memaparkan persekitaran maya yang dipilih](../../../../../translated_images/ms/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jika VS Code Terminal sudah berjalan semasa VS Code dimulakan, persekitaran maya tidak akan diaktifkan di dalamnya. Cara paling mudah ialah menutup terminal menggunakan butang **Tutup tika terminal yang aktif** :

    ![Butang Tutup tika terminal yang aktif dalam VS Code](../../../../../translated_images/ms/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Lancarkan VS Code Terminal baharu dengan memilih *Terminal -> Terminal Baharu, atau tekan `` CTRL+` ``. Terminal baharu akan memuatkan persekitaran maya, dan panggilan untuk mengaktifkannya akan dipaparkan dalam terminal. Nama persekitaran maya (`.venv`) juga akan dipaparkan pada gesaan:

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

1. Pastikan peranti anda sedang berjalan dan menghantar mesej telemetri. Laraskan tahap cahaya yang dikesan oleh peranti fizikal atau maya anda. Mesej yang diterima akan dicetak pada terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Fail app.py dalam persekitaran maya nightlight perlu berjalan supaya fail app.py dalam persekitaran maya nightlight-server dapat menerima mesej yang dihantar.

> 💁 Anda boleh menemui kod ini dalam folder [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Berapa kerapkah telemetri patut dihantar?

Satu perkara penting yang perlu dipertimbangkan tentang telemetri ialah kekerapan data perlu diukur dan dihantar. Jawapannya bergantung pada keadaan. Jika anda kerap mengukur, anda boleh bertindak balas dengan lebih pantas terhadap perubahan ukuran, tetapi anda menggunakan lebih banyak kuasa dan lebar jalur, menjana lebih banyak data serta memerlukan lebih banyak sumber awan untuk memprosesnya. Anda perlu mengukur dengan cukup kerap, tetapi tidak terlalu kerap.

Bagi termostat, mengukur setiap beberapa minit mungkin sudah lebih daripada mencukupi kerana suhu tidak banyak berubah. Jika anda hanya mengukur sekali sehari, anda mungkin memanaskan rumah pada suhu malam ketika hari cerah. Sebaliknya, jika anda mengukur setiap saat, anda akan memperoleh beribu-ribu ukuran suhu berulang yang tidak diperlukan, sekali gus menggunakan kelajuan dan lebar jalur Internet pengguna (— satu masalah bagi mereka yang mempunyai pelan lebar jalur terhad), menggunakan lebih banyak kuasa yang boleh menjadi masalah bagi peranti berkuasa bateri seperti penderia jauh, serta meningkatkan kos sumber pengkomputeran awan penyedia untuk memproses dan menyimpan data tersebut.

Jika anda memantau data daripada mesin di kilang yang boleh menyebabkan kerosakan dahsyat dan kehilangan hasil berjuta-juta dolar jika rosak, pengukuran beberapa kali sesaat mungkin diperlukan. Lebih baik membazirkan lebar jalur daripada terlepas telemetri yang menunjukkan bahawa mesin perlu dihentikan dan dibaiki sebelum rosak.

> 💁 Dalam keadaan ini, anda boleh mempertimbangkan penggunaan peranti pinggir untuk memproses telemetri terlebih dahulu bagi mengurangkan kebergantungan pada Internet.

### Kehilangan sambungan

Sambungan Internet boleh menjadi tidak boleh diharap dan gangguan sering berlaku. Apakah yang patut dilakukan oleh peranti IoT dalam keadaan ini — kehilangan data atau menyimpannya sehingga sambungan dipulihkan? Sekali lagi, jawapannya bergantung pada keadaan.

Bagi termostat, data mungkin boleh dibuang sebaik sahaja ukuran suhu baharu diperoleh. Sistem pemanasan tidak mengambil kira bahawa 20 minit yang lalu suhunya 20.5°C jika suhu sekarang 19°C; suhu semasa yang menentukan sama ada pemanasan perlu dihidupkan atau dimatikan.

Bagi mesin, anda mungkin mahu menyimpan data, khususnya jika data itu digunakan untuk mencari trend. Terdapat model pembelajaran mesin yang boleh mengesan anomali dalam strim data dengan meneliti data daripada tempoh masa yang ditetapkan (seperti satu jam yang lalu) dan mengenal pasti data yang luar biasa. Hal ini sering digunakan untuk penyelenggaraan ramalan, iaitu mencari petunjuk bahawa sesuatu mungkin akan rosak tidak lama lagi supaya anda boleh membaiki atau menggantikannya sebelum perkara itu berlaku. Anda mungkin mahu setiap cebisan telemetri daripada mesin dihantar untuk diproses bagi mengesan anomali. Dengan itu, sebaik sahaja peranti IoT dapat menyambung semula, ia akan menghantar semua telemetri yang dijana semasa gangguan Internet.

Pereka bentuk peranti IoT juga patut mempertimbangkan sama ada peranti IoT boleh digunakan ketika gangguan Internet atau kehilangan isyarat akibat lokasi. Termostat pintar sepatutnya boleh membuat beberapa keputusan terhad untuk mengawal pemanasan jika ia tidak dapat menghantar telemetri ke awan kerana gangguan.

[![Ferrari ini rosak sepenuhnya kerana seseorang cuba menaik tarafnya di bawah tanah, tempat tiada liputan selular](../../../../../translated_images/ms/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Untuk MQTT mengendalikan kehilangan sambungan, kod peranti dan pelayan perlu bertanggungjawab memastikan penghantaran mesej jika diperlukan. Contohnya, setiap mesej yang dihantar boleh diwajibkan menerima balasan melalui mesej tambahan pada topik balasan. Jika tiada balasan, mesej tersebut dimasukkan ke dalam baris gilir secara manual untuk dihantar semula kemudian.

## Arahan

Arahan ialah mesej yang dihantar oleh awan kepada peranti untuk mengarahkannya melakukan sesuatu. Selalunya, arahan ini melibatkan pemberian output melalui sejenis penggerak, tetapi arahan itu juga boleh ditujukan kepada peranti itu sendiri, seperti memulakan semula atau mengumpulkan telemetri tambahan dan menghantarnya sebagai respons kepada arahan tersebut.

![Termostat yang disambungkan ke Internet menerima arahan untuk menghidupkan pemanasan](../../../../../translated_images/ms/commands.d6c06bbbb3a02cce.webp)

Termostat boleh menerima arahan daripada awan untuk menghidupkan pemanasan. Berdasarkan data telemetri daripada semua penderia, jika perkhidmatan awan memutuskan bahawa pemanasan patut dihidupkan, perkhidmatan itu akan menghantar arahan yang berkaitan.

### Hantar arahan kepada broker MQTT

Langkah seterusnya untuk lampu malam yang dikawal melalui Internet ialah memastikan kod pelayan menghantar arahan kembali kepada peranti IoT untuk mengawal lampu berdasarkan tahap cahaya yang dikesannya.

1. Buka kod pelayan dalam VS Code

1. Tambahkan baris berikut selepas pengisytiharan `client_telemetry_topic` untuk menentukan topik bagi penghantaran arahan:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Tambahkan kod berikut pada penghujung fungsi `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Kod ini menghantar mesej JSON ke topik arahan dengan nilai `led_on` ditetapkan kepada true atau false bergantung pada sama ada tahap cahaya kurang daripada 300. Jika tahap cahaya kurang daripada 300, true dihantar untuk mengarahkan peranti menghidupkan LED.

1. Jalankan kod seperti sebelum ini

1. Laraskan tahap cahaya yang dikesan oleh peranti fizikal atau maya anda. Mesej yang diterima dan arahan yang dihantar akan ditulis pada terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetri dan arahan dihantar pada satu topik setiap satunya. Ini bermakna telemetri daripada berbilang peranti akan muncul pada topik telemetri yang sama, manakala arahan kepada berbilang peranti akan muncul pada topik arahan yang sama. Jika anda mahu menghantar arahan kepada peranti tertentu, anda boleh menggunakan berbilang topik yang dinamakan dengan ID peranti unik, seperti `/commands/device1`, `/commands/device2`. Dengan cara itu, peranti boleh mendengar mesej yang ditujukan khusus kepadanya.

> 💁 Anda boleh menemui kod ini dalam folder [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Kendalikan arahan pada peranti IoT

Memandangkan arahan kini dihantar daripada pelayan, anda boleh menambahkan kod pada peranti IoT untuk mengendalikannya dan mengawal LED.

Ikuti langkah yang berkaitan di bawah untuk mendengar arahan daripada broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-commands.md)

Setelah kod ini ditulis dan dijalankan, cuba ubah tahap cahaya. Perhatikan output daripada pelayan dan peranti, serta LED semasa anda mengubah tahap cahaya.

### Kehilangan sambungan

Apakah yang patut dilakukan oleh perkhidmatan awan jika perlu menghantar arahan kepada peranti IoT yang di luar talian? Sekali lagi, jawapannya bergantung pada keadaan.

Jika arahan terkini menggantikan arahan terdahulu, arahan terdahulu mungkin boleh diabaikan. Jika perkhidmatan awan menghantar arahan untuk menghidupkan pemanasan, kemudian menghantar arahan untuk mematikannya, arahan menghidupkan pemanasan boleh diabaikan dan tidak perlu dihantar semula.

Jika arahan perlu diproses mengikut turutan, seperti menggerakkan lengan robot ke atas, kemudian menutup pencengkam, arahan tersebut perlu dihantar mengikut turutan selepas sambungan dipulihkan.

✅ Bagaimanakah kod peranti atau pelayan boleh memastikan arahan sentiasa dihantar dan dikendalikan mengikut turutan melalui MQTT jika diperlukan?

---

## 🚀 Cabaran

Cabaran dalam tiga pelajaran yang lalu adalah untuk menyenaraikan sebanyak mungkin peranti IoT yang terdapat di rumah, sekolah atau tempat kerja anda, menentukan sama ada peranti tersebut berasaskan mikropengawal, komputer papan tunggal atau gabungan kedua-duanya, serta memikirkan penderia dan penggerak yang digunakan.

Bagi peranti ini, fikirkan mesej yang mungkin dihantar atau diterimanya. Apakah telemetri yang dihantar? Apakah mesej atau arahan yang mungkin diterima? Adakah anda rasa peranti itu selamat?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ulasan & Pembelajaran Kendiri

Baca lebih lanjut tentang MQTT di [halaman Wikipedia MQTT](https://wikipedia.org/wiki/MQTT).

Cuba jalankan broker MQTT sendiri menggunakan [Mosquitto](https://www.mosquitto.org) dan sambungkannya kepada kod peranti IoT dan pelayan anda.

> 💁 Petua - secara lalai, Mosquitto tidak membenarkan sambungan tanpa nama (iaitu sambungan tanpa nama pengguna dan kata laluan), dan tidak membenarkan sambungan dari luar komputer tempat ia dijalankan.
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