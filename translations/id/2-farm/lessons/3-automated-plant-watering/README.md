# Penyiraman tanaman otomatis

![Gambaran umum pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Pelajaran ini disampaikan sebagai bagian dari [seri IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Penyiraman tanaman otomatis berbasis IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Pendahuluan

Pada pelajaran sebelumnya, Anda mempelajari cara memantau kelembapan tanah. Dalam pelajaran ini, Anda akan mempelajari cara membangun komponen inti sistem penyiraman otomatis yang merespons kelembapan tanah. Anda juga akan mempelajari tentang pengaturan waktu—bagaimana sensor dapat membutuhkan waktu untuk merespons perubahan, dan aktuator dapat membutuhkan waktu untuk mengubah sifat yang diukur oleh sensor.

Dalam pelajaran ini, kita akan membahas:

* [Mengendalikan perangkat berdaya tinggi dari perangkat IoT berdaya rendah](#control-high-power-devices-from-a-low-power-iot-device)
* [Mengendalikan relai](#control-a-relay)
* [Mengendalikan tanaman Anda melalui MQTT](#control-a-relay)
* [Pengaturan waktu sensor dan aktuator](#sensor-and-actuator-timing)
* [Menambahkan pengaturan waktu ke server kontrol tanaman](#add-timing-to-your-plant-control-server)

## Mengendalikan perangkat berdaya tinggi dari perangkat IoT berdaya rendah

Perangkat IoT menggunakan tegangan rendah. Tegangan ini cukup untuk sensor dan aktuator berdaya rendah seperti LED, tetapi terlalu rendah untuk mengendalikan perangkat keras yang lebih besar, seperti pompa air untuk irigasi. Bahkan pompa kecil yang mungkin Anda gunakan untuk tanaman hias di rumah menarik arus terlalu besar untuk kit pengembangan IoT dan dapat merusak papan.

> 🎓 Arus, yang diukur dalam Ampere (A), adalah jumlah listrik yang mengalir melalui suatu rangkaian. Tegangan memberikan dorongan, sedangkan arus adalah jumlah yang didorong. Anda dapat membaca lebih lanjut tentang arus di [halaman arus listrik di Wikipedia](https://wikipedia.org/wiki/Electric_current).

Solusinya adalah menghubungkan pompa ke catu daya eksternal, lalu menggunakan aktuator untuk menyalakan pompa, seperti halnya Anda menyalakan lampu. Dibutuhkan sedikit sekali daya (dalam bentuk energi di tubuh Anda) bagi jari Anda untuk menggerakkan sakelar, dan tindakan ini menghubungkan lampu ke listrik jaringan yang bertegangan 110v/240v.

![Sakelar lampu menyalakan lampu](../../../../../translated_images/id/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Listrik jaringan](https://wikipedia.org/wiki/Mains_electricity) mengacu pada listrik yang disalurkan ke rumah dan tempat usaha melalui infrastruktur nasional di banyak wilayah di dunia.

✅ Perangkat IoT biasanya dapat menyediakan tegangan 3.3V atau 5V, dengan arus kurang dari 1 ampere (1A) arus. Bandingkan dengan listrik jaringan yang biasanya bertegangan 230V (120V di Amerika Utara dan 100V di Jepang), dan dapat memasok daya untuk perangkat yang menarik arus 30A.

Ada sejumlah aktuator yang dapat melakukan hal ini, termasuk perangkat mekanis yang dapat dipasang pada sakelar yang sudah ada dan menirukan jari yang menyalakannya. Jenis yang paling populer adalah relai.

### Relai

Relai adalah sakelar elektromekanis yang mengubah sinyal listrik menjadi gerakan mekanis untuk mengaktifkan sakelar. Komponen inti relai adalah elektromagnet.

> 🎓 [Elektromagnet](https://wikipedia.org/wiki/Electromagnet) adalah magnet yang terbentuk ketika listrik dialirkan melalui kumparan kawat. Saat listrik dinyalakan, kumparan menjadi bermagnet. Saat listrik dimatikan, kumparan kehilangan kemagnetannya.

![Saat aktif, elektromagnet menghasilkan medan magnet yang menyalakan sakelar untuk rangkaian keluaran](../../../../../translated_images/id/relay-on.4db16a0fd6b66926.webp)

Pada relai, rangkaian kontrol memberi daya pada elektromagnet. Saat elektromagnet aktif, ia menarik tuas yang menggerakkan sakelar, menutup sepasang kontak dan melengkapi rangkaian keluaran.

![Saat nonaktif, elektromagnet tidak menghasilkan medan magnet sehingga sakelar untuk rangkaian keluaran mati](../../../../../translated_images/id/relay-off.c34a178a2960fecd.webp)

Saat rangkaian kontrol mati, elektromagnet nonaktif, melepaskan tuas dan membuka kontak sehingga rangkaian keluaran mati. Relai adalah aktuator digital—sinyal tinggi mengaktifkan relai, sedangkan sinyal rendah menonaktifkannya.

Rangkaian keluaran dapat digunakan untuk memberi daya pada perangkat keras tambahan, seperti sistem irigasi. Perangkat IoT dapat mengaktifkan relai, melengkapi rangkaian keluaran yang memberi daya pada sistem irigasi, sehingga tanaman tersiram. Perangkat IoT kemudian dapat menonaktifkan relai, memutus daya ke sistem irigasi dan menghentikan aliran air.

![Relai diaktifkan, menyalakan pompa yang mengalirkan air ke tanaman](../../../../../images/strawberry-pump.gif)

Dalam video di atas, relai diaktifkan. LED pada relai menyala untuk menandakan bahwa relai aktif (beberapa papan relai memiliki LED yang menunjukkan apakah relai aktif atau nonaktif), dan daya dialirkan ke pompa sehingga pompa menyala dan memompa air ke tanaman.

> 💁 Relai juga dapat digunakan untuk beralih di antara dua rangkaian keluaran, bukan hanya menyalakan dan mematikan satu rangkaian. Saat tuas bergerak, sakelar berpindah dari melengkapi satu rangkaian keluaran ke rangkaian keluaran lainnya. Biasanya, keduanya berbagi sambungan daya umum atau sambungan ground umum.

✅ Lakukan riset: Ada beberapa jenis relai yang memiliki perbedaan, misalnya apakah rangkaian kontrol mengaktifkan atau menonaktifkan relai saat daya diberikan, atau apakah ada beberapa rangkaian keluaran. Cari tahu tentang berbagai jenis ini.

Saat tuas bergerak, biasanya Anda dapat mendengar bunyi klik yang jelas ketika tuas bersentuhan dengan elektromagnet.

> 💁 Relai dapat disambungkan dengan cara yang membuat sambungan tersebut justru memutus daya ke relai, sehingga relai mati. Hal ini kemudian mengalirkan daya kembali ke relai sehingga relai menyala lagi, dan seterusnya. Akibatnya, relai berbunyi klik dengan sangat cepat dan menghasilkan dengungan. Beginilah cara kerja beberapa bel listrik pertama yang digunakan pada bel pintu.

### Daya relai

Elektromagnet tidak memerlukan banyak daya untuk aktif dan menarik tuas. Elektromagnet dapat dikendalikan menggunakan keluaran 3.3V atau 5V dari kit pengembangan IoT. Rangkaian keluaran dapat mengalirkan daya yang jauh lebih besar, bergantung pada relainya, termasuk tegangan listrik jaringan atau bahkan tingkat daya yang lebih tinggi untuk keperluan industri. Dengan demikian, kit pengembangan IoT dapat mengendalikan sistem irigasi, mulai dari pompa kecil untuk satu tanaman hingga sistem industri raksasa untuk seluruh lahan pertanian komersial.

![Relai Grove dengan label rangkaian kontrol, rangkaian keluaran, dan relai](../../../../../translated_images/id/grove-relay-labelled.293e068f5c3c2a19.webp)

Gambar di atas menunjukkan relai Grove. Rangkaian kontrol terhubung ke perangkat IoT dan mengaktifkan atau menonaktifkan relai menggunakan 3.3V atau 5V. Rangkaian keluaran memiliki dua terminal; salah satunya dapat menjadi terminal daya atau ground. Rangkaian keluaran dapat menangani hingga 250V pada 10A, cukup untuk berbagai perangkat yang menggunakan listrik jaringan. Anda dapat memperoleh relai yang mampu menangani tingkat daya yang lebih tinggi.

![Pompa yang disambungkan melalui relai](../../../../../translated_images/id/pump-wired-to-relay.66c5cfc0d8918990.webp)

Pada gambar di atas, daya disalurkan ke pompa melalui relai. Sebuah kabel merah menghubungkan terminal +5V pada catu daya USB ke salah satu terminal rangkaian keluaran relai, dan kabel merah lainnya menghubungkan terminal rangkaian keluaran yang lain ke pompa. Kabel hitam menghubungkan pompa ke ground pada catu daya USB. Saat relai aktif, rangkaian menjadi lengkap dan mengalirkan 5V ke pompa sehingga pompa menyala.

## Mengendalikan relai

Anda dapat mengendalikan relai dari kit pengembangan IoT Anda.

### Tugas - mengendalikan relai

Ikuti panduan yang sesuai untuk mengendalikan relai menggunakan perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Komputer papan tunggal - Raspberry Pi](pi-relay.md)
* [Komputer papan tunggal - Perangkat virtual](virtual-device-relay.md)

## Mengendalikan tanaman Anda melalui MQTT

Sejauh ini, relai Anda dikendalikan langsung oleh perangkat IoT berdasarkan satu pembacaan kelembapan tanah. Dalam sistem irigasi komersial, logika kontrol akan dipusatkan sehingga dapat menentukan penyiraman berdasarkan data dari beberapa sensor, dan memungkinkan konfigurasi diubah di satu tempat. Untuk menyimulasikan hal ini, Anda dapat mengendalikan relai melalui MQTT.

### Tugas - mengendalikan relai melalui MQTT

1. Tambahkan pustaka MQTT yang sesuai/paket pip dan kode ke `soil-moisture-sensor` proyek Anda untuk terhubung ke MQTT. Beri ID klien nama `soilmoisturesensor_client` yang diawali dengan ID Anda.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk terhubung ke MQTT di proyek 1, pelajaran 4 jika diperlukan](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Tambahkan kode perangkat yang sesuai untuk mengirim telemetri dengan pengaturan kelembapan tanah. Untuk pesan telemetri, beri nama properti `soil_moisture`.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk mengirim telemetri ke MQTT di proyek 1, pelajaran 4 jika diperlukan](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Buat kode server lokal untuk berlangganan telemetri dan mengirim perintah untuk mengendalikan relai di folder bernama `soil-moisture-sensor-server`. Beri nama properti dalam pesan perintah `relay_on`, dan atur ID klien sebagai `soilmoisturesensor_server` yang diawali dengan ID Anda. Gunakan struktur yang sama dengan kode server yang Anda tulis untuk proyek 1, pelajaran 4 karena nanti Anda akan menambahkan kode ini dalam pelajaran ini.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk mengirim telemetri ke MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) dan [mengirim perintah melalui MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) di proyek 1, pelajaran 4 jika diperlukan.

1. Tambahkan kode perangkat yang sesuai untuk mengendalikan relai dari perintah yang diterima, menggunakan properti `relay_on` dari pesan. Kirim true untuk `relay_on` jika `soil_moisture` lebih besar dari 450; jika tidak, kirim false, sama seperti logika yang Anda tambahkan sebelumnya untuk perangkat IoT.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk merespons perintah dari MQTT di proyek 1, pelajaran 4 jika diperlukan](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Anda dapat menemukan kode ini di folder [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Pastikan kode berjalan di perangkat dan server lokal Anda, lalu uji dengan mengubah tingkat kelembapan tanah, baik dengan mengubah nilai yang dikirim oleh sensor virtual maupun dengan mengubah tingkat kelembapan tanah dengan menambahkan air atau mengeluarkan sensor dari tanah.

## Pengaturan waktu sensor dan aktuator

Pada pelajaran 3, Anda membuat lampu malam—LED yang langsung menyala saat sensor cahaya mendeteksi tingkat cahaya rendah. Sensor cahaya mendeteksi perubahan tingkat cahaya secara instan, dan perangkat dapat merespons dengan cepat; satu-satunya batasan adalah durasi penundaan dalam fungsi `loop` atau `while True:` loop. Sebagai pengembang IoT, Anda tidak selalu dapat mengandalkan putaran umpan balik secepat itu.

### Pengaturan waktu untuk kelembapan tanah

Jika pada pelajaran sebelumnya Anda menggunakan sensor fisik untuk mengukur kelembapan tanah, Anda mungkin memperhatikan bahwa pembacaan kelembapan tanah membutuhkan beberapa detik untuk turun setelah tanaman disiram. Ini bukan karena sensornya lambat, melainkan karena air membutuhkan waktu untuk meresap melalui tanah.

> 💁 Jika Anda menyiram terlalu dekat dengan sensor, Anda mungkin melihat pembacaannya turun dengan cepat lalu naik kembali—ini terjadi karena air di dekat sensor menyebar ke seluruh tanah sehingga kelembapan tanah di dekat sensor berkurang.

![Pengukuran kelembapan tanah sebesar 658 tidak berubah saat penyiraman; nilainya baru turun menjadi 320 setelah air meresap melalui tanah](../../../../../translated_images/id/soil-moisture-travel.a0e31af222cf1438.webp)

Pada diagram di atas, pembacaan kelembapan tanah menunjukkan 658. Tanaman disiram, tetapi pembacaan ini tidak langsung berubah karena air belum mencapai sensor. Penyiraman bahkan dapat selesai sebelum air mencapai sensor dan nilai pembacaan turun untuk mencerminkan tingkat kelembapan yang baru.

Jika Anda menulis kode untuk mengendalikan sistem irigasi melalui relai berdasarkan tingkat kelembapan tanah, Anda perlu memperhitungkan jeda ini dan menerapkan pengaturan waktu yang lebih cerdas pada perangkat IoT Anda.

✅ Luangkan waktu sejenak untuk memikirkan cara melakukannya.

### Mengendalikan pengaturan waktu sensor dan aktuator

Bayangkan Anda ditugaskan membangun sistem irigasi untuk sebuah lahan pertanian. Berdasarkan jenis tanah, tingkat kelembapan tanah ideal bagi tanaman yang dibudidayakan diketahui sesuai dengan pembacaan tegangan analog 400-450.

Anda dapat memprogram perangkat dengan cara yang sama seperti lampu malam—selama sensor membaca nilai di atas 450, aktifkan relai untuk menyalakan pompa. Masalahnya, air membutuhkan waktu untuk mengalir dari pompa, menembus tanah, lalu mencapai sensor. Sensor akan menghentikan aliran air saat mendeteksi tingkat 450, tetapi nilai kelembapan akan terus turun karena air yang dipompa terus meresap melalui tanah. Akibatnya, air terbuang dan akar berisiko rusak.

✅ Ingat—terlalu banyak air dapat sama buruknya bagi tanaman dengan terlalu sedikit air, sekaligus memboroskan sumber daya yang berharga.

Solusi yang lebih baik adalah memahami bahwa ada jeda antara aktuator menyala dan perubahan pada properti yang dibaca sensor. Artinya, sensor tidak hanya perlu menunggu sebentar sebelum mengukur nilai lagi, tetapi aktuator juga perlu dimatikan sebentar sebelum pengukuran sensor berikutnya dilakukan.

Berapa lama relai harus menyala setiap kali? Sebaiknya berhati-hati dan hanya menyalakan relai sebentar, lalu menunggu air meresap, kemudian memeriksa kembali tingkat kelembapan. Bagaimanapun, Anda selalu bisa menyalakannya lagi untuk menambahkan lebih banyak air, tetapi Anda tidak bisa menghilangkan air dari tanah.

> 💁 Pengaturan waktu seperti ini sangat spesifik terhadap perangkat IoT yang Anda buat, properti yang Anda ukur, serta sensor dan aktuator yang digunakan.

![Tanaman stroberi yang terhubung ke sumber air melalui pompa, dengan pompa yang terhubung ke relai. Relai dan sensor kelembapan tanah di tanaman tersebut sama-sama terhubung ke Raspberry Pi](../../../../../translated_images/id/strawberry-with-pump.b410fc72ac6aabad.webp)

Sebagai contoh, saya memiliki tanaman stroberi dengan sensor kelembapan tanah dan pompa yang dikendalikan oleh relai. Saya mengamati bahwa setelah air ditambahkan, pembacaan kelembapan tanah membutuhkan waktu sekitar 20 detik untuk stabil. Artinya, saya perlu mematikan relai dan menunggu 20 detik sebelum memeriksa tingkat kelembapan. Saya lebih memilih airnya terlalu sedikit daripada terlalu banyak—saya selalu bisa menyalakan pompa lagi, tetapi saya tidak bisa mengeluarkan air dari tanaman.

![Langkah 1, lakukan pengukuran. Langkah 2, tambahkan air. Langkah 3, tunggu air meresap ke dalam tanah. Langkah 4, lakukan pengukuran lagi](../../../../../translated_images/id/soil-moisture-delay.865f3fae206db01d.webp)

Artinya, proses terbaik adalah siklus penyiraman seperti berikut:

* Nyalakan pompa selama 5 detik
* Tunggu 20 detik
* Periksa kelembapan tanah
* Jika tingkat kelembapannya masih di atas nilai yang saya inginkan, ulangi langkah-langkah di atas

Lima detik mungkin terlalu lama bagi pompa, terutama jika tingkat kelembapan hanya sedikit di atas batas yang diperlukan. Cara terbaik untuk menentukan durasi yang tepat adalah mencobanya, lalu menyesuaikannya setelah memperoleh data sensor melalui umpan balik yang berkelanjutan. Ini bahkan dapat menghasilkan pengaturan waktu yang lebih terperinci, seperti menyalakan pompa selama 1 detik untuk setiap 100 satuan di atas tingkat kelembapan tanah yang diperlukan, alih-alih menggunakan durasi tetap 5 detik.

✅ Lakukan riset: Apakah ada pertimbangan waktu lainnya? Bisakah tanaman disiram kapan saja saat kelembapan tanah terlalu rendah, atau ada waktu tertentu dalam sehari yang baik dan buruk untuk menyiram tanaman?

> 💁 Prakiraan cuaca juga dapat dipertimbangkan saat mengendalikan sistem penyiraman otomatis untuk tanaman di luar ruangan. Jika hujan diperkirakan akan turun, penyiraman dapat ditunda sampai hujan reda. Saat itu, tanah mungkin sudah cukup lembap sehingga tidak perlu disiram. Ini jauh lebih efisien daripada membuang-buang air dengan menyiram tepat sebelum hujan.

## Tambahkan pengaturan waktu ke server pengendali tanaman Anda

Kode server dapat dimodifikasi untuk mengatur waktu siklus penyiraman dan menunggu hingga tingkat kelembapan tanah berubah. Logika server untuk mengatur waktu relai adalah:

1. Pesan telemetri diterima
1. Periksa tingkat kelembapan tanah
1. Jika sudah sesuai, jangan lakukan apa pun. Jika pembacaannya terlalu tinggi (yang berarti kelembapan tanah terlalu rendah) maka:
    1. Kirim perintah untuk menyalakan relai
    1. Tunggu selama 5 detik
    1. Kirim perintah untuk mematikan relai
    1. Tunggu selama 20 detik agar tingkat kelembapan tanah stabil

Siklus penyiraman, yaitu proses dari penerimaan pesan telemetri hingga siap memproses tingkat kelembapan tanah lagi, membutuhkan waktu sekitar 25 detik. Kita mengirimkan tingkat kelembapan tanah setiap 10 detik, sehingga terjadi tumpang tindih: sebuah pesan diterima saat server sedang menunggu tingkat kelembapan tanah stabil, dan hal ini dapat memulai siklus penyiraman lain.

Ada dua cara untuk mengatasi hal ini:

* Ubah kode perangkat IoT agar hanya mengirim telemetri setiap menit. Dengan begitu, siklus penyiraman akan selesai sebelum pesan berikutnya dikirim
* Berhenti berlangganan telemetri selama siklus penyiraman

Opsi pertama tidak selalu merupakan solusi yang baik untuk lahan pertanian yang luas. Petani mungkin ingin merekam tingkat kelembapan tanah saat tanah sedang disiram untuk dianalisis nanti, misalnya untuk mengetahui aliran air di berbagai area lahan agar penyiraman dapat diarahkan dengan lebih tepat. Opsi kedua lebih baik—kode cukup mengabaikan telemetri saat tidak dapat menggunakannya, tetapi telemetri tetap tersedia bagi layanan lain yang mungkin berlangganan.

> 💁 Data IoT tidak hanya dikirim dari satu perangkat ke satu layanan. Sebaliknya, banyak perangkat dapat mengirim data ke broker, dan banyak layanan dapat menerima data dari broker tersebut. Sebagai contoh, satu layanan dapat menerima data kelembapan tanah dan menyimpannya dalam basis data untuk dianalisis nanti. Layanan lain juga dapat menerima telemetri yang sama untuk mengendalikan sistem irigasi.

### Tugas - tambahkan pengaturan waktu ke server pengendali tanaman Anda

Perbarui kode server Anda agar relai menyala selama 5 detik, lalu tunggu 20 detik.

1. Buka `soil-moisture-sensor-server` folder di VS Code jika belum terbuka. Pastikan lingkungan virtual sudah diaktifkan.

1. Buka `app.py` berkas

1. Tambahkan kode berikut ke `app.py` berkas, di bawah impor yang sudah ada:

    ```python
    import threading
    ```

    Pernyataan ini mengimpor `threading` dari pustaka Python. threading memungkinkan Python menjalankan kode lain sambil menunggu.

1. Tambahkan kode berikut sebelum `handle_telemetry` fungsi yang menangani pesan telemetri yang diterima oleh kode server:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Ini menentukan berapa lama relai harus menyala (`water_time`), dan berapa lama harus menunggu sebelum memeriksa kelembapan tanah (`wait_time`).

1. Tambahkan kode berikut di bawah kode ini:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Kode ini mendefinisikan fungsi bernama `send_relay_command` yang mengirim perintah melalui MQTT untuk mengendalikan relai. Telemetri dibuat sebagai kamus, lalu dikonversi menjadi string JSON. Nilai yang diteruskan ke `state` menentukan apakah relai harus menyala atau mati.

1. Setelah fungsi `send_relay_code` , tambahkan kode berikut:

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

    Kode ini mendefinisikan fungsi untuk mengendalikan relai berdasarkan pengaturan waktu yang diperlukan. Fungsi ini dimulai dengan berhenti berlangganan telemetri agar pesan kelembapan tanah tidak diproses saat penyiraman berlangsung. Selanjutnya, fungsi mengirim perintah untuk menyalakan relai. Kemudian fungsi menunggu selama `water_time` sebelum mengirim perintah untuk mematikan relai. Terakhir, fungsi menunggu agar tingkat kelembapan tanah stabil selama `wait_time` detik. Setelah itu, fungsi berlangganan kembali ke telemetri.

1. Ubah fungsi `handle_telemetry` menjadi seperti berikut:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Kode ini memeriksa tingkat kelembapan tanah. Jika nilainya lebih besar dari 450, tanah perlu disiram, jadi kode memanggil fungsi `control_relay` . Fungsi ini dijalankan pada thread terpisah, di latar belakang.

1. Pastikan perangkat IoT Anda sedang berjalan, lalu jalankan kode ini. Ubah tingkat kelembapan tanah dan amati apa yang terjadi pada relai—relai seharusnya menyala selama 5 detik, lalu tetap mati setidaknya selama 20 detik, dan hanya menyala lagi jika tingkat kelembapan tanah belum mencukupi.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Cara yang baik untuk menguji ini dalam sistem irigasi simulasi adalah menggunakan tanah kering, lalu menuangkan air secara manual saat relai menyala. Berhentilah menuangkan air saat relai mati.

> 💁 Anda dapat menemukan kode ini di folder [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Jika Anda ingin menggunakan pompa untuk membuat sistem irigasi sungguhan, Anda dapat menggunakan [pompa air 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) dengan [catu daya terminal USB](https://www.adafruit.com/product/3628). Pastikan daya ke atau dari pompa terhubung melalui relai.

---

## 🚀 Tantangan

Dapatkah Anda memikirkan perangkat IoT atau perangkat listrik lainnya yang memiliki masalah serupa, yaitu perlu waktu hingga hasil kerja aktuator memengaruhi sensor? Mungkin ada beberapa perangkat seperti ini di rumah atau sekolah Anda.

* Properti apa yang diukur perangkat tersebut?
* Berapa lama waktu yang dibutuhkan hingga properti tersebut berubah setelah aktuator digunakan?
* Apakah tidak masalah jika properti tersebut berubah melampaui nilai yang diperlukan?
* Bagaimana cara mengembalikannya ke nilai yang diperlukan jika dibutuhkan?

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Tinjauan & Belajar Mandiri

* Baca lebih lanjut tentang relai, termasuk penggunaannya dalam sejarah sentral telepon, di [halaman Wikipedia tentang relai](https://wikipedia.org/wiki/Relay).

## Tugas

[Buat siklus penyiraman yang lebih efisien](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->