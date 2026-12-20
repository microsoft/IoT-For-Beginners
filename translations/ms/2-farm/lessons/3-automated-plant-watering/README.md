# Penyiraman tumbuhan automatik

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Pelajaran ini disampaikan sebagai sebahagian daripada [siri IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Penyiraman tumbuhan automatik berasaskan IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Pengenalan

Dalam pelajaran lepas, anda belajar cara memantau kelembapan tanah. Dalam pelajaran ini, anda akan belajar cara membina komponen utama sistem penyiraman automatik yang bertindak balas terhadap kelembapan tanah. Anda juga akan belajar tentang pemasaan — bagaimana sensor mungkin mengambil masa untuk bertindak balas terhadap perubahan, dan bagaimana penggerak mungkin mengambil masa untuk mengubah sifat yang diukur oleh sensor.

Dalam pelajaran ini, kita akan membincangkan:

* [Mengawal peranti berkuasa tinggi daripada peranti IoT berkuasa rendah](#control-high-power-devices-from-a-low-power-iot-device)
* [Mengawal geganti](#control-a-relay)
* [Mengawal tumbuhan anda melalui MQTT](#control-a-relay)
* [Pemasaan sensor dan penggerak](#sensor-and-actuator-timing)
* [Menambahkan pemasaan pada pelayan kawalan tumbuhan anda](#add-timing-to-your-plant-control-server)

## Mengawal peranti berkuasa tinggi daripada peranti IoT berkuasa rendah

Peranti IoT menggunakan voltan rendah. Voltan ini mencukupi untuk sensor dan penggerak berkuasa rendah seperti LED, tetapi terlalu rendah untuk mengawal perkakasan yang lebih besar, seperti pam air yang digunakan untuk pengairan. Malah pam kecil yang boleh digunakan untuk tumbuhan di rumah menggunakan arus yang terlalu tinggi untuk kit pembangunan IoT dan akan menyebabkan papan itu terbakar.

> 🎓 Arus, diukur dalam Ampere (A), ialah jumlah elektrik yang mengalir melalui litar. Voltan memberikan tolakan, manakala arus ialah jumlah yang ditolak. Anda boleh membaca lebih lanjut tentang arus di [halaman arus elektrik di Wikipedia](https://wikipedia.org/wiki/Electric_current).

Penyelesaiannya adalah dengan menyambungkan pam kepada bekalan kuasa luaran, kemudian menggunakan penggerak untuk menghidupkan pam, sama seperti cara anda menghidupkan lampu. Hanya sedikit kuasa diperlukan (dalam bentuk tenaga dalam badan anda) untuk jari anda menggerakkan suis, lalu menyambungkan lampu kepada elektrik sesalur yang beroperasi pada 110v/240v.

![Suis lampu menghidupkan bekalan kuasa kepada lampu](../../../../../translated_images/ms/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Elektrik sesalur](https://wikipedia.org/wiki/Mains_electricity) merujuk kepada elektrik yang dibekalkan kepada rumah dan perniagaan melalui infrastruktur kebangsaan di banyak tempat di dunia.

✅ Peranti IoT biasanya boleh membekalkan 3.3V atau 5V, pada arus kurang daripada 1 amp (1A) arus. Bandingkan dengan elektrik sesalur, yang biasanya pada 230V (120V di Amerika Utara dan 100V di Jepun), dan boleh membekalkan kuasa kepada peranti yang menggunakan arus 30A.

Terdapat beberapa jenis penggerak yang boleh melakukan hal ini, termasuk peranti mekanikal yang boleh dipasang pada suis sedia ada untuk meniru jari yang menghidupkannya. Jenis yang paling popular ialah geganti.

### Geganti

Geganti ialah suis elektromekanikal yang menukar isyarat elektrik kepada pergerakan mekanikal untuk menghidupkan suis. Komponen utama geganti ialah elektromagnet.

> 🎓 [Elektromagnet](https://wikipedia.org/wiki/Electromagnet) ialah magnet yang terhasil apabila elektrik dialirkan melalui gegelung wayar. Apabila elektrik dihidupkan, gegelung itu menjadi bermagnet. Apabila elektrik dimatikan, gegelung itu kehilangan sifat kemagnetannya.

![Apabila dihidupkan, elektromagnet menghasilkan medan magnet yang menghidupkan suis bagi litar output](../../../../../translated_images/ms/relay-on.4db16a0fd6b66926.webp)

Dalam geganti, litar kawalan membekalkan kuasa kepada elektromagnet. Apabila elektromagnet dihidupkan, ia menarik tuil yang menggerakkan suis, menutup sepasang sentuhan dan melengkapkan litar output.

![Apabila dimatikan, elektromagnet tidak menghasilkan medan magnet, lalu mematikan suis bagi litar output](../../../../../translated_images/ms/relay-off.c34a178a2960fecd.webp)

Apabila litar kawalan dimatikan, elektromagnet turut dimatikan, melepaskan tuil dan membuka sentuhan, lalu mematikan litar output. Geganti ialah penggerak digital — isyarat tinggi kepada geganti akan menghidupkannya, manakala isyarat rendah akan mematikannya.

Litar output boleh digunakan untuk membekalkan kuasa kepada perkakasan tambahan, seperti sistem pengairan. Peranti IoT boleh menghidupkan geganti, melengkapkan litar output yang membekalkan kuasa kepada sistem pengairan, lalu menyiram tumbuhan. Kemudian, peranti IoT boleh mematikan geganti, memutuskan kuasa kepada sistem pengairan dan menghentikan aliran air.

![Geganti dihidupkan, lalu menghidupkan pam yang menghantar air kepada tumbuhan](../../../../../images/strawberry-pump.gif)

Dalam video di atas, geganti dihidupkan. LED pada geganti menyala untuk menunjukkan bahawa geganti dihidupkan (sesetengah papan geganti mempunyai LED untuk menunjukkan sama ada geganti dihidupkan atau dimatikan), dan kuasa dibekalkan kepada pam, lalu menghidupkannya dan mengepam air kepada tumbuhan.

> 💁 Geganti juga boleh digunakan untuk bertukar antara dua litar output, bukannya menghidupkan dan mematikan satu litar. Apabila tuil bergerak, suis beralih daripada melengkapkan satu litar output kepada melengkapkan litar output yang lain, biasanya dengan berkongsi sambungan kuasa atau sambungan bumi yang sama.

✅ Buat sedikit kajian: Terdapat pelbagai jenis geganti, dengan perbezaan seperti sama ada litar kawalan menghidupkan atau mematikan geganti apabila kuasa dibekalkan, atau sama ada geganti mempunyai berbilang litar output. Ketahui tentang jenis-jenis ini.

Apabila tuil bergerak, biasanya anda boleh mendengar bunyi klik yang jelas apabila tuil bersentuhan dengan elektromagnet.

> 💁 Geganti boleh disambungkan dengan cara yang menyebabkan sambungan itu sebenarnya memutuskan kuasa kepada geganti, lalu mematikannya. Kemudian, kuasa kembali mengalir kepada geganti dan menghidupkannya semula, dan seterusnya. Ini menyebabkan geganti berbunyi klik dengan sangat pantas sehingga menghasilkan bunyi berdengung. Beginilah cara sesetengah pembaz elektrik terawal yang digunakan dalam loceng pintu elektrik berfungsi.

### Kuasa geganti

Elektromagnet tidak memerlukan banyak kuasa untuk diaktifkan dan menarik tuil; ia boleh dikawal menggunakan output 3.3V atau 5V daripada kit pembangunan IoT. Litar output boleh membawa kuasa yang jauh lebih tinggi, bergantung pada geganti, termasuk voltan sesalur atau tahap kuasa yang lebih tinggi untuk kegunaan industri. Dengan cara ini, kit pembangunan IoT boleh mengawal sistem pengairan, daripada pam kecil untuk satu tumbuhan hinggalah sistem industri gergasi untuk seluruh ladang komersial.

![Geganti Grove dengan label bagi litar kawalan, litar output dan geganti](../../../../../translated_images/ms/grove-relay-labelled.293e068f5c3c2a19.webp)

Imej di atas menunjukkan geganti Grove. Litar kawalan disambungkan kepada peranti IoT dan menghidupkan atau mematikan geganti menggunakan 3.3V atau 5V. Litar output mempunyai dua terminal; mana-mana satu boleh menjadi sambungan kuasa atau bumi. Litar output boleh mengendalikan sehingga 250V pada 10A, cukup untuk pelbagai peranti berkuasa sesalur. Anda juga boleh mendapatkan geganti yang mampu mengendalikan tahap kuasa yang lebih tinggi.

![Pam yang disambungkan melalui geganti](../../../../../translated_images/ms/pump-wired-to-relay.66c5cfc0d8918990.webp)

Dalam imej di atas, kuasa dibekalkan kepada pam melalui geganti. Wayar merah menyambungkan terminal +5V bekalan kuasa USB kepada satu terminal litar output geganti, dan satu lagi wayar merah menyambungkan terminal litar output yang satu lagi kepada pam. Wayar hitam menyambungkan pam kepada bumi pada bekalan kuasa USB. Apabila geganti dihidupkan, litar dilengkapkan dan 5V dibekalkan kepada pam, lalu menghidupkannya.

## Mengawal geganti

Anda boleh mengawal geganti daripada kit pembangunan IoT anda.

### Tugasan - kawal geganti

Ikuti panduan yang berkaitan untuk mengawal geganti menggunakan peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Komputer papan tunggal - Raspberry Pi](pi-relay.md)
* [Komputer papan tunggal - peranti maya](virtual-device-relay.md)

## Mengawal tumbuhan anda melalui MQTT

Setakat ini, geganti anda dikawal terus oleh peranti IoT berdasarkan satu bacaan kelembapan tanah. Dalam sistem pengairan komersial, logik kawalan akan dipusatkan agar keputusan tentang penyiraman boleh dibuat menggunakan data daripada berbilang sensor, dan sebarang konfigurasi boleh diubah di satu tempat. Untuk mensimulasikan perkara ini, anda boleh mengawal geganti melalui MQTT.

### Tugasan - kawal geganti melalui MQTT

1. Tambahkan pustaka MQTT yang berkaitan/pakej pip dan kod pada `soil-moisture-sensor` projek anda untuk menyambung kepada MQTT. Namakan ID klien sebagai `soilmoisturesensor_client` dengan awalan ID anda.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menyambung kepada MQTT dalam projek 1, pelajaran 4 jika perlu](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Tambahkan kod peranti yang berkaitan untuk menghantar telemetri dengan tetapan kelembapan tanah. Untuk mesej telemetri, namakan sifat itu `soil_moisture`.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menghantar telemetri kepada MQTT dalam projek 1, pelajaran 4 jika perlu](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Cipta kod pelayan setempat untuk melanggan telemetri dan menghantar arahan bagi mengawal geganti dalam folder bernama `soil-moisture-sensor-server`. Namakan sifat dalam mesej arahan itu `relay_on`, dan tetapkan ID klien sebagai `soilmoisturesensor_server` dengan awalan ID anda. Kekalkan struktur yang sama seperti kod pelayan yang anda tulis untuk projek 1, pelajaran 4 kerana anda akan menambahkan kod ini kemudian dalam pelajaran ini.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menghantar telemetri kepada MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) dan [menghantar arahan melalui MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) dalam projek 1, pelajaran 4 jika perlu.

1. Tambahkan kod peranti yang berkaitan untuk mengawal geganti daripada arahan yang diterima, menggunakan `relay_on` sifat daripada mesej itu. Hantar true jika `relay_on` adalah `soil_moisture` lebih besar daripada 450; jika tidak, hantar false, sama seperti logik yang anda tambahkan pada peranti IoT sebelum ini.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk bertindak balas terhadap arahan daripada MQTT dalam projek 1, pelajaran 4 jika perlu](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Anda boleh menemukan kod ini dalam folder [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Pastikan kod berjalan pada peranti dan pelayan setempat anda, kemudian uji dengan mengubah tahap kelembapan tanah, sama ada dengan mengubah nilai yang dihantar oleh sensor maya, atau dengan mengubah tahap kelembapan tanah dengan menambahkan air atau mengeluarkan sensor daripada tanah.

## Pemasaan sensor dan penggerak

Dalam pelajaran 3, anda membina lampu malam — LED yang menyala sebaik sahaja sensor cahaya mengesan tahap cahaya yang rendah. Sensor cahaya mengesan perubahan tahap cahaya serta-merta, dan peranti dapat bertindak balas dengan pantas, hanya dibatasi oleh tempoh kelewatan dalam `loop` fungsi atau `while True:` gelung. Sebagai pembangun IoT, anda tidak boleh sentiasa mengharapkan gelung maklum balas yang sepantas itu.

### Pemasaan kelembapan tanah

Jika anda mengikuti pelajaran lepas tentang kelembapan tanah menggunakan sensor fizikal, anda mungkin menyedari bahawa bacaan kelembapan tanah mengambil masa beberapa saat untuk menurun selepas anda menyiram tumbuhan. Ini bukan kerana sensor itu perlahan, tetapi kerana air mengambil masa untuk meresap melalui tanah.

> 💁 Jika anda menyiram terlalu dekat dengan sensor, anda mungkin melihat bacaan menurun dengan cepat, kemudian meningkat semula — ini disebabkan air berhampiran sensor merebak ke seluruh tanah, lalu mengurangkan kelembapan tanah di kawasan sensor.

![Bacaan kelembapan tanah 658 tidak berubah semasa penyiraman; bacaan hanya menurun kepada 320 selepas air meresap melalui tanah](../../../../../translated_images/ms/soil-moisture-travel.a0e31af222cf1438.webp)

Dalam rajah di atas, bacaan kelembapan tanah menunjukkan 658. Tumbuhan disiram, tetapi bacaan ini tidak berubah serta-merta kerana air masih belum sampai kepada sensor. Penyiraman mungkin selesai sebelum air sampai kepada sensor dan nilainya menurun untuk menggambarkan tahap kelembapan baharu.

Jika anda menulis kod untuk mengawal sistem pengairan melalui geganti berdasarkan tahap kelembapan tanah, anda perlu mengambil kira kelewatan ini dan memasukkan pemasaan yang lebih bijak ke dalam peranti IoT anda.

✅ Luangkan masa sejenak untuk memikirkan cara anda boleh melakukannya.

### Mengawal pemasaan sensor dan penggerak

Bayangkan anda ditugaskan untuk membina sistem pengairan bagi sebuah ladang. Berdasarkan jenis tanah, tahap kelembapan tanah yang ideal untuk tumbuhan yang ditanam didapati sepadan dengan bacaan voltan analog 400-450.

Anda boleh memprogram peranti dengan cara yang sama seperti lampu malam — selagi sensor membaca nilai melebihi 450, hidupkan geganti untuk menghidupkan pam. Masalahnya, air mengambil masa untuk mengalir dari pam, meresap melalui tanah dan sampai kepada sensor. Sensor akan menghentikan aliran air apabila mengesan bacaan 450, tetapi bacaan akan terus menurun sementara air yang dipam terus meresap melalui tanah. Kesannya, air dibazirkan dan akar berisiko rosak.

✅ Ingat — terlalu banyak air boleh sama memudaratkan tumbuhan seperti terlalu sedikit air, dan membazirkan sumber yang berharga.

Penyelesaian yang lebih baik ialah memahami bahawa terdapat kelewatan antara penggerak dihidupkan dengan perubahan pada sifat yang dibaca oleh sensor. Ini bermakna sensor bukan sahaja perlu menunggu seketika sebelum mengukur nilai itu sekali lagi, malah penggerak juga perlu dimatikan seketika sebelum pengukuran sensor seterusnya dibuat.

Berapa lamakah geganti patut dihidupkan setiap kali? Lebih baik mengambil langkah berjaga-jaga dan menghidupkan geganti untuk tempoh yang singkat sahaja, kemudian menunggu air meresap, sebelum memeriksa semula tahap kelembapan. Lagipun, anda sentiasa boleh menghidupkannya semula untuk menambah air, tetapi anda tidak boleh mengeluarkan air daripada tanah.

> 💁 Kawalan pemasaan seperti ini sangat khusus kepada peranti IoT yang anda bina, sifat yang anda ukur serta sensor dan penggerak yang digunakan.

![Pokok strawberi yang disambungkan kepada air melalui pam, dengan pam disambungkan kepada geganti. Geganti dan sensor kelembapan tanah dalam pasu pokok itu kedua-duanya disambungkan kepada Raspberry Pi](../../../../../translated_images/ms/strawberry-with-pump.b410fc72ac6aabad.webp)

Sebagai contoh, saya mempunyai pokok strawberi dengan sensor kelembapan tanah dan pam yang dikawal oleh geganti. Saya mendapati bahawa apabila saya menambah air, bacaan kelembapan tanah mengambil masa kira-kira 20 saat untuk menjadi stabil. Ini bermakna saya perlu mematikan geganti dan menunggu selama 20 saat sebelum memeriksa tahap kelembapan. Saya lebih rela air terlalu sedikit daripada terlalu banyak — saya sentiasa boleh menghidupkan semula pam, tetapi saya tidak boleh mengeluarkan air daripada pokok.

![Langkah 1, ambil ukuran. Langkah 2, tambah air. Langkah 3, tunggu air meresap ke dalam tanah. Langkah 4, ambil semula ukuran](../../../../../translated_images/ms/soil-moisture-delay.865f3fae206db01d.webp)

Ini bermakna proses terbaik ialah kitaran penyiraman yang lebih kurang seperti berikut:

* Hidupkan pam selama 5 saat
* Tunggu 20 saat
* Periksa kelembapan tanah
* Jika tahapnya masih melebihi nilai yang diperlukan, ulangi langkah di atas

5 saat mungkin terlalu lama untuk pam, terutamanya jika tahap kelembapan hanya sedikit melebihi nilai yang diperlukan. Cara terbaik untuk menentukan pemasaan yang sesuai adalah dengan mencubanya, kemudian membuat pelarasan apabila anda mempunyai data sensor, menggunakan gelung maklum balas yang berterusan. Ini malah boleh menghasilkan pemasaan yang lebih terperinci, seperti menghidupkan pam selama 1s bagi setiap 100 unit melebihi kelembapan tanah yang diperlukan, dan bukannya menggunakan tempoh tetap selama 5 saat.

✅ Buat sedikit penyelidikan: Adakah terdapat pertimbangan pemasaan yang lain? Bolehkah tumbuhan disiram pada bila-bila masa apabila kelembapan tanah terlalu rendah, atau adakah waktu tertentu dalam sehari yang sesuai atau tidak sesuai untuk menyiram tumbuhan?

> 💁 Ramalan cuaca juga boleh diambil kira apabila mengawal sistem penyiraman automatik untuk tanaman luar. Jika hujan dijangka turun, penyiraman boleh ditangguhkan sehingga hujan berhenti. Pada masa itu, tanah mungkin sudah cukup lembap dan tidak perlu disiram. Ini jauh lebih cekap daripada membazirkan air dengan menyiram sebelum hujan.

## Tambahkan pemasaan pada pelayan kawalan tumbuhan anda

Kod pelayan boleh diubah suai untuk menambah kawalan pemasaan kitaran penyiraman dan menunggu tahap kelembapan tanah berubah. Logik pelayan untuk mengawal pemasaan geganti adalah seperti berikut:

1. Mesej telemetri diterima
1. Periksa tahap kelembapan tanah
1. Jika nilainya sesuai, jangan lakukan apa-apa. Jika bacaannya terlalu tinggi (bermaksud kelembapan tanah terlalu rendah) maka:
    1. Hantar arahan untuk menghidupkan geganti
    1. Tunggu selama 5 saat
    1. Hantar arahan untuk mematikan geganti
    1. Tunggu selama 20 saat agar tahap kelembapan tanah menjadi stabil

Kitaran penyiraman, iaitu proses daripada menerima mesej telemetri hingga bersedia untuk memproses tahap kelembapan tanah sekali lagi, mengambil masa kira-kira 25 saat. Kami menghantar tahap kelembapan tanah setiap 10 saat, jadi terdapat pertindihan apabila mesej diterima semasa pelayan sedang menunggu tahap kelembapan tanah menjadi stabil. Hal ini boleh memulakan satu lagi kitaran penyiraman.

Terdapat dua pilihan untuk mengatasi masalah ini:

* Ubah kod peranti IoT supaya telemetri hanya dihantar setiap minit. Dengan cara ini, kitaran penyiraman akan selesai sebelum mesej seterusnya dihantar
* Nyahlanggan telemetri semasa kitaran penyiraman

Pilihan pertama tidak semestinya penyelesaian yang baik untuk ladang yang besar. Petani mungkin mahu merekodkan tahap kelembapan tanah semasa tanah sedang disiram untuk dianalisis kemudian, contohnya untuk mengetahui aliran air di kawasan ladang yang berbeza supaya penyiraman yang lebih bersasar dapat dilakukan. Pilihan kedua lebih baik — kod hanya mengabaikan telemetri apabila ia tidak dapat menggunakannya, tetapi telemetri itu masih tersedia untuk perkhidmatan lain yang mungkin melanggannya.

> 💁 Data IoT bukan sahaja dihantar daripada satu peranti kepada satu perkhidmatan. Sebaliknya, banyak peranti boleh menghantar data kepada broker dan banyak perkhidmatan boleh mendengar data daripada broker tersebut. Contohnya, satu perkhidmatan boleh mendengar data kelembapan tanah dan menyimpannya dalam pangkalan data untuk dianalisis kemudian. Perkhidmatan lain juga boleh mendengar telemetri yang sama untuk mengawal sistem pengairan.

### Tugasan - tambahkan pemasaan pada pelayan kawalan tumbuhan anda

Kemas kini kod pelayan anda supaya geganti berjalan selama 5 saat, kemudian tunggu selama 20 saat.

1. Buka `soil-moisture-sensor-server` folder dalam VS Code jika belum dibuka. Pastikan persekitaran maya telah diaktifkan.

1. Buka fail `app.py` tersebut

1. Tambahkan kod berikut pada fail `app.py` di bawah import sedia ada:

    ```python
    import threading
    ```

    Pernyataan ini mengimport `threading` daripada pustaka Python. threading membolehkan Python melaksanakan kod lain semasa menunggu.

1. Tambahkan kod berikut sebelum fungsi `handle_telemetry` yang mengendalikan mesej telemetri yang diterima oleh kod pelayan:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Ini menetapkan tempoh untuk menghidupkan geganti (`water_time`), dan tempoh menunggu selepas itu sebelum memeriksa kelembapan tanah (`wait_time`).

1. Di bawah kod ini, tambahkan yang berikut:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Kod ini mentakrifkan fungsi yang dipanggil `send_relay_command` yang menghantar arahan melalui MQTT untuk mengawal geganti. Telemetri dibentuk sebagai kamus, kemudian ditukar menjadi rentetan JSON. Nilai yang dihantar kepada `state` menentukan sama ada geganti patut dihidupkan atau dimatikan.

1. Selepas fungsi `send_relay_code` tambahkan kod berikut:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Ini mentakrifkan fungsi untuk mengawal geganti berdasarkan pemasaan yang diperlukan. Fungsi ini bermula dengan menyahlanggan telemetri supaya mesej kelembapan tanah tidak diproses semasa penyiraman berlangsung. Seterusnya, fungsi ini menghantar arahan untuk menghidupkan geganti. Kemudian, fungsi ini menunggu selama `water_time` sebelum menghantar arahan untuk mematikan geganti. Akhir sekali, fungsi ini menunggu sehingga tahap kelembapan tanah menjadi stabil selama `wait_time` saat. Kemudian, fungsi ini melanggan semula telemetri.

1. Ubah fungsi `handle_telemetry` kepada yang berikut:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Kod ini memeriksa tahap kelembapan tanah. Jika nilainya lebih tinggi daripada 450, tanah perlu disiram, jadi kod ini memanggil fungsi `control_relay` . Fungsi ini dijalankan pada utas yang berasingan di latar belakang.

1. Pastikan peranti IoT anda sedang berjalan, kemudian jalankan kod ini. Ubah tahap kelembapan tanah dan perhatikan apa yang berlaku pada geganti — geganti sepatutnya dihidupkan selama 5 saat, kemudian kekal dimatikan selama sekurang-kurangnya 20 saat. Geganti hanya akan dihidupkan semula jika tahap kelembapan tanah tidak mencukupi.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Cara yang baik untuk menguji sistem ini dalam sistem pengairan simulasi adalah dengan menggunakan tanah kering, kemudian menuang air secara manual semasa geganti dihidupkan. Berhenti menuang apabila geganti dimatikan.

> 💁 Anda boleh menemui kod ini dalam folder [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Jika anda ingin menggunakan pam untuk membina sistem pengairan sebenar, anda boleh menggunakan [pam air 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) dengan [bekalan kuasa terminal USB](https://www.adafruit.com/product/3628). Pastikan bekalan kuasa ke atau dari pam disambungkan melalui geganti.

---

## 🚀 Cabaran

Bolehkah anda fikirkan peranti IoT atau peranti elektrik lain yang mempunyai masalah serupa, iaitu mengambil masa untuk kesan penggerak sampai kepada sensor? Anda mungkin mempunyai beberapa peranti seperti ini di rumah atau sekolah.

* Apakah sifat yang diukur oleh peranti itu?
* Berapa lamakah masa yang diambil untuk sifat itu berubah selepas penggerak digunakan?
* Adakah tidak mengapa jika sifat itu berubah melepasi nilai yang diperlukan?
* Bagaimanakah sifat itu boleh dikembalikan kepada nilai yang diperlukan jika perlu?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Ulasan & Pembelajaran Kendiri

* Baca lebih lanjut tentang geganti, termasuk penggunaannya dalam sejarah pertukaran telefon, di [halaman Wikipedia tentang geganti](https://wikipedia.org/wiki/Relay).

## Tugasan

[Bina kitaran penyiraman yang lebih cekap](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->