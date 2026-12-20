# Mengenali ucapan dengan perangkat IoT

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-21.e34de51354d6606f.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Video ini memberikan ikhtisar tentang layanan ucapan Azure, topik yang akan dibahas dalam pelajaran ini:

[![Cara mulai menggunakan sumber daya Speech Cognitive Services Anda dari kanal YouTube Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Pendahuluan

'Alexa, setel timer 12 menit'

'Alexa, status timer'

'Alexa, setel timer 8 menit bernama kukus brokoli'

Perangkat pintar semakin banyak digunakan. Bukan hanya speaker pintar seperti HomePod, Echo, dan Google Home, tetapi juga perangkat yang tertanam di ponsel, jam tangan, bahkan lampu dan termostat kita.

> 💁 Setidaknya ada 19 perangkat di rumah saya yang memiliki asisten suara, dan itu hanya yang saya ketahui!

Kontrol suara meningkatkan aksesibilitas dengan memungkinkan orang dengan keterbatasan gerak berinteraksi dengan perangkat. Mulai dari disabilitas permanen seperti terlahir tanpa lengan, hingga disabilitas sementara seperti lengan yang patah, atau ketika tangan kita penuh dengan barang belanjaan atau sedang mengurus anak kecil, kemampuan mengendalikan rumah dengan suara alih-alih tangan membuka peluang akses yang lebih luas. Berteriak 'Hai Siri, tutup pintu garasi' sambil mengganti popok bayi dan menghadapi balita yang sulit diatur dapat menjadi peningkatan kecil, tetapi efektif, dalam kehidupan.

Salah satu kegunaan asisten suara yang paling populer adalah menyetel timer, khususnya timer dapur. Kemampuan menyetel beberapa timer hanya dengan suara sangat membantu di dapur—tak perlu berhenti menguleni adonan, mengaduk sup, atau membersihkan isian pangsit dari tangan untuk menggunakan timer fisik.

Dalam pelajaran ini, Anda akan mempelajari cara menambahkan pengenalan suara ke perangkat IoT. Anda akan belajar tentang mikrofon sebagai sensor, cara menangkap audio dari mikrofon yang terhubung ke perangkat IoT, dan cara menggunakan AI untuk mengubah apa yang didengar menjadi teks. Selama sisa proyek ini, Anda akan membuat timer dapur pintar yang dapat menyetel timer menggunakan suara Anda dalam beberapa bahasa.

Dalam pelajaran ini, kita akan membahas:

* [Mikrofon](#microphones)
* [Menangkap audio dari perangkat IoT Anda](#capture-audio-from-your-iot-device)
* [Ucapan ke teks](#speech-to-text)
* [Mengubah ucapan menjadi teks](#convert-speech-to-text)

## Mikrofon

Mikrofon adalah sensor analog yang mengubah gelombang suara menjadi sinyal listrik. Getaran di udara menyebabkan komponen dalam mikrofon bergerak sedikit, dan gerakan ini menimbulkan perubahan kecil pada sinyal listrik. Perubahan tersebut kemudian diperkuat untuk menghasilkan keluaran listrik.

### Jenis mikrofon

Mikrofon tersedia dalam berbagai jenis:

* Dinamis - Mikrofon dinamis memiliki magnet yang terpasang pada diafragma bergerak. Diafragma ini bergerak di dalam kumparan kawat dan menghasilkan arus listrik. Prinsipnya berlawanan dengan kebanyakan pengeras suara, yang menggunakan arus listrik untuk menggerakkan magnet di dalam kumparan kawat, menggerakkan diafragma untuk menghasilkan suara. Artinya, pengeras suara dapat digunakan sebagai mikrofon dinamis, dan mikrofon dinamis dapat digunakan sebagai pengeras suara. Pada perangkat seperti interkom, yang penggunanya bergantian mendengarkan atau berbicara, tetapi tidak melakukan keduanya sekaligus, satu perangkat dapat berfungsi sebagai pengeras suara sekaligus mikrofon.

    Mikrofon dinamis tidak memerlukan daya untuk berfungsi; sinyal listrik sepenuhnya dihasilkan oleh mikrofon.

    ![Patti Smith bernyanyi menggunakan Shure SM58 (jenis kardioid dinamis) mikrofon](../../../../../translated_images/id/dynamic-mic.8babac890a2d80df.webp)

* Pita - Mikrofon pita mirip dengan mikrofon dinamis, tetapi menggunakan pita logam alih-alih diafragma. Pita ini bergerak di dalam medan magnet dan menghasilkan arus listrik. Seperti mikrofon dinamis, mikrofon pita tidak memerlukan daya untuk berfungsi.

    ![Edmund Lowe, aktor Amerika, berdiri di depan mikrofon radio (berlabel (NBC) Blue Network), sambil memegang naskah, 1942](../../../../../translated_images/id/ribbon-mic.eacc8e092c7441ca.webp)

* Kondensor - Mikrofon kondensor memiliki diafragma logam tipis dan pelat belakang logam tetap. Listrik dialirkan ke keduanya dan saat diafragma bergetar, muatan statis di antara pelat berubah sehingga menghasilkan sinyal. Mikrofon kondensor memerlukan daya untuk berfungsi—disebut *Daya phantom*.

    ![Mikrofon kondensor diafragma kecil C451B buatan AKG Acoustics](../../../../../translated_images/id/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS - Mikrofon sistem mikroelektromekanis, atau MEMS, adalah mikrofon pada sebuah cip. Mikrofon ini memiliki diafragma peka tekanan yang diukir pada cip silikon dan bekerja mirip dengan mikrofon kondensor. Mikrofon ini dapat berukuran sangat kecil dan diintegrasikan ke dalam sirkuit.

    ![Mikrofon MEMS pada papan sirkuit](../../../../../translated_images/id/mems-microphone.80574019e1f5e4d9.webp)

    Pada gambar di atas, cip berlabel **LEFT** adalah mikrofon MEMS, dengan diafragma kecil yang lebarnya kurang dari satu milimeter.

✅ Lakukan riset: Mikrofon apa saja yang ada di sekitar Anda—di komputer, ponsel, headset, atau perangkat lainnya? Apa jenis mikrofon tersebut?

### Audio digital

Audio adalah sinyal analog yang membawa informasi dengan detail sangat tinggi. Untuk mengubah sinyal ini menjadi digital, audio harus disampel ribuan kali setiap detik.

> 🎓 Sampling adalah proses mengubah sinyal audio menjadi nilai digital yang mewakili sinyal pada titik waktu tersebut.

![Grafik garis yang menunjukkan sinyal dengan titik-titik terpisah pada interval tetap](../../../../../translated_images/id/sampling.6f4fadb3f2d9dfe7.webp)

Audio digital disampel menggunakan Pulse Code Modulation, atau PCM. PCM dilakukan dengan membaca tegangan sinyal dan memilih nilai diskret terdekat dengan tegangan tersebut berdasarkan ukuran yang telah ditentukan.

> 💁 Anda dapat menganggap PCM sebagai versi sensor dari modulasi lebar pulsa, atau PWM (PWM telah dibahas pada [pelajaran 3 dari proyek pengantar](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM mengubah sinyal analog menjadi digital, sedangkan PWM mengubah sinyal digital menjadi analog.

Sebagai contoh, sebagian besar layanan musik streaming menawarkan audio 16-bit atau 24-bit. Artinya, tegangan diubah menjadi nilai yang dapat direpresentasikan dengan bilangan bulat 16-bit atau 24-bit. Audio 16-bit menyimpan nilai dalam rentang -32.768 hingga 32.767, sedangkan 24-bit berada dalam rentang −8.388.608 hingga 8.388.607. Semakin banyak bit, semakin mendekati sampel tersebut dengan apa yang sebenarnya didengar telinga kita.

> 💁 Anda mungkin pernah mendengar audio 8-bit, yang sering disebut LoFi. Audio ini disampel hanya menggunakan 8-bit, sehingga nilainya berkisar dari -128 hingga 127. Audio komputer pertama terbatas pada 8 bit karena keterbatasan perangkat keras, sehingga audio ini sering dijumpai dalam gim retro.

Sampel ini diambil ribuan kali per detik, menggunakan laju sampel yang ditetapkan dengan jelas dan diukur dalam KHz (ribuan pembacaan per detik). Layanan musik streaming menggunakan 48KHz untuk sebagian besar audio, tetapi beberapa audio 'lossless' menggunakan hingga 96KHz atau bahkan 192KHz. Semakin tinggi laju sampel, semakin mendekati audio aslinya, sampai batas tertentu. Masih diperdebatkan apakah manusia dapat membedakan audio di atas 48KHz.

✅ Lakukan riset: Jika Anda menggunakan layanan musik streaming, berapa laju sampel dan ukuran yang digunakannya? Jika Anda menggunakan CD, berapa laju sampel dan ukuran audio CD?

Ada berbagai format data audio. Anda mungkin pernah mendengar file mp3—data audio yang dikompresi agar ukurannya lebih kecil tanpa kehilangan kualitas. Audio yang tidak dikompresi sering disimpan sebagai file WAV—file ini memiliki informasi header sepanjang 44 byte, diikuti data audio mentah. Header tersebut berisi informasi seperti laju sampel (misalnya 16000 untuk 16KHz) dan ukuran sampel (16 untuk 16-bit), serta jumlah kanal. Setelah header, file WAV berisi data audio mentah.

> 🎓 Kanal mengacu pada jumlah aliran audio berbeda yang membentuk audio tersebut. Misalnya, audio stereo dengan kanal kiri dan kanan memiliki 2 kanal. Untuk suara surround 7.1 pada sistem home theater, jumlahnya 8 kanal.

### Ukuran data audio

Data audio berukuran relatif besar. Sebagai contoh, merekam audio 16-bit tanpa kompresi pada 16KHz (laju yang cukup baik untuk digunakan dengan model ucapan ke teks)membutuhkan data sebesar 32KB untuk setiap detik audio:

* 16-bit berarti 2 byte per sampel (1 byte adalah 8 bit).
* 16KHz berarti 16.000 sampel per detik.
* 16.000 x 2 byte = 32.000 byte per detik.

Jumlah ini terdengar kecil, tetapi jika Anda menggunakan mikrokontroler dengan memori terbatas, jumlah ini bisa sangat besar. Misalnya, Wio Terminal memiliki memori 192KB, yang harus digunakan untuk menyimpan kode program dan variabel. Sekalipun kode program Anda sangat kecil, Anda tidak dapat merekam audio lebih dari 5 detik.

Mikrokontroler dapat mengakses penyimpanan tambahan, seperti kartu SD atau memori flash. Saat membuat perangkat IoT yang merekam audio, Anda perlu memastikan bahwa perangkat memiliki penyimpanan tambahan dan kode Anda menulis audio yang direkam dari mikrofon langsung ke penyimpanan tersebut. Saat mengirimnya ke cloud, alirkan data dari penyimpanan ke permintaan web. Dengan begitu, Anda dapat menghindari kehabisan memori akibat mencoba menyimpan seluruh blok data audio sekaligus di dalam memori.

## Menangkap audio dari perangkat IoT Anda

Perangkat IoT Anda dapat dihubungkan ke mikrofon untuk menangkap audio, yang siap diubah menjadi teks. Perangkat tersebut juga dapat dihubungkan ke pengeras suara untuk mengeluarkan audio. Pada pelajaran selanjutnya, pengeras suara akan digunakan untuk memberikan umpan balik audio, tetapi ada baiknya menyiapkannya sekarang untuk menguji mikrofon.

### Tugas - mengonfigurasi mikrofon dan pengeras suara

Ikuti panduan yang sesuai untuk mengonfigurasi mikrofon dan pengeras suara pada perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [Komputer papan tunggal - Raspberry Pi](pi-microphone.md)
* [Komputer papan tunggal - perangkat virtual](virtual-device-microphone.md)

### Tugas - menangkap audio

Ikuti panduan yang sesuai untuk menangkap audio pada perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [Komputer papan tunggal - Raspberry Pi](pi-audio.md)
* [Komputer papan tunggal - perangkat virtual](virtual-device-audio.md)

## Ucapan ke teks

Ucapan ke teks, atau pengenalan ucapan, menggunakan AI untuk mengubah kata-kata dalam sinyal audio menjadi teks.

### Model pengenalan ucapan

Untuk mengubah ucapan menjadi teks, sampel dari sinyal audio dikelompokkan lalu dimasukkan ke model pembelajaran mesin yang didasarkan pada jaringan saraf berulang (RNN). Ini adalah jenis model pembelajaran mesin yang dapat menggunakan data sebelumnya untuk mengambil keputusan tentang data yang masuk. Sebagai contoh, RNN dapat mengenali satu blok sampel audio sebagai bunyi 'Hel', lalu ketika menerima blok berikutnya yang dianggapnya berbunyi 'lo', RNN dapat menggabungkannya dengan bunyi sebelumnya, mendapati bahwa 'Hello' adalah kata yang valid, lalu memilihnya sebagai hasil.

Model ML selalu menerima data dengan ukuran yang sama setiap kali. Pengklasifikasi gambar yang Anda buat dalam pelajaran sebelumnya mengubah ukuran gambar ke ukuran tetap lalu memprosesnya. Begitu pula dengan model ucapan: model tersebut harus memproses potongan audio berukuran tetap. Model ucapan harus dapat menggabungkan keluaran dari beberapa prediksi untuk memperoleh jawaban, sehingga dapat membedakan 'Hi' dan 'Highway', atau 'flock' dan 'floccinaucinihilipilification'.

Model ucapan juga cukup canggih untuk memahami konteks dan memperbaiki kata-kata yang dikenali seiring diprosesnya lebih banyak bunyi. Misalnya, jika Anda mengatakan "I went to the shops to get two bananas and an apple too", Anda menggunakan tiga kata yang terdengar sama tetapi ejaannya berbeda—'to', 'two', dan 'too'. Model ucapan dapat memahami konteks dan menggunakan ejaan kata yang tepat.

> 💁 Beberapa layanan ucapan dapat disesuaikan agar bekerja lebih baik di lingkungan bising seperti pabrik, atau dengan kata-kata khusus industri seperti nama bahan kimia. Penyesuaian ini dilatih menggunakan sampel audio dan transkripsi, serta bekerja dengan pembelajaran transfer, sama seperti saat Anda melatih pengklasifikasi gambar hanya dengan beberapa gambar dalam pelajaran sebelumnya.

### Privasi

Saat menggunakan ucapan ke teks pada perangkat IoT konsumen, privasi sangatlah penting. Perangkat ini terus-menerus mendengarkan audio, jadi sebagai konsumen Anda tentu tidak ingin semua yang Anda ucapkan dikirim ke cloud dan diubah menjadi teks. Hal ini bukan hanya akan menggunakan banyak bandwidth Internet, tetapi juga menimbulkan implikasi privasi yang serius, terutama ketika beberapa pembuat perangkat pintar secara acak memilih audio untuk [divalidasi oleh manusia dengan membandingkannya dengan teks yang dihasilkan guna membantu menyempurnakan model mereka](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Anda hanya ingin perangkat pintar mengirim audio ke cloud untuk diproses saat Anda menggunakannya, bukan saat perangkat menangkap audio di rumah Anda, yang mungkin mencakup rapat pribadi atau interaksi intim. Kebanyakan perangkat pintar bekerja dengan *kata pemicu*, frasa kunci seperti "Alexa", "Hai Siri", atau "OK Google" yang membuat perangkat 'bangun' dan mendengarkan apa yang Anda ucapkan sampai mendeteksi jeda dalam ucapan Anda, yang menandakan bahwa Anda telah selesai berbicara dengan perangkat.

> 🎓 Deteksi kata pemicu juga disebut sebagai *Deteksi kata kunci* atau *Pengenalan kata kunci*.

Kata pemicu ini dideteksi di perangkat, bukan di cloud. Perangkat pintar ini memiliki model AI kecil yang berjalan di perangkat dan mendengarkan kata pemicu. Saat kata tersebut terdeteksi, perangkat mulai mengalirkan audio ke cloud untuk dikenali. Model ini sangat khusus dan hanya mendengarkan kata pemicu.

> 💁 Beberapa perusahaan teknologi menambahkan lebih banyak privasi pada perangkat mereka dengan melakukan sebagian konversi ucapan ke teks di perangkat. Apple mengumumkan bahwa sebagai bagian dari pembaruan iOS dan macOS 2021, mereka akan mendukung konversi ucapan ke teks di perangkat dan dapat menangani banyak permintaan tanpa perlu menggunakan cloud. Ini dimungkinkan berkat prosesor canggih di perangkat mereka yang dapat menjalankan model ML.

✅ Menurut Anda, apa implikasi privasi dan etis dari penyimpanan audio yang dikirim ke cloud? Haruskah audio ini disimpan, dan jika ya, bagaimana caranya? Menurut Anda, apakah penggunaan rekaman untuk penegakan hukum merupakan kompromi yang sepadan dengan hilangnya privasi?

Deteksi kata pemicu biasanya menggunakan teknik yang dikenal sebagai TinyML, yaitu mengonversi model ML agar dapat berjalan di mikrokontroler. Ukuran model ini kecil dan hanya mengonsumsi sedikit daya untuk beroperasi.

Untuk menghindari kerumitan dalam melatih dan menggunakan model kata pemicu, pengatur waktu pintar yang Anda buat dalam pelajaran ini akan menggunakan tombol untuk mengaktifkan pengenalan ucapan.

> 💁 Jika Anda ingin mencoba membuat model deteksi kata pemicu untuk dijalankan di Wio Terminal atau Raspberry Pi, lihat tutorial [merespons suara Anda oleh Edge Impulse](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Jika Anda ingin menggunakan komputer untuk melakukannya, Anda dapat mencoba panduan memulai cepat [memulai dengan Custom Keyword di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Mengonversi ucapan menjadi teks

![Logo layanan ucapan](../../../../../translated_images/id/azure-speech-logo.a1f08c4befb0159f.webp)

Sama seperti klasifikasi gambar dalam proyek sebelumnya, tersedia layanan AI siap pakai yang dapat menerima ucapan sebagai file audio dan mengonversinya menjadi teks. Salah satu layanan tersebut adalah Speech Service, bagian dari Cognitive Services, layanan AI siap pakai yang dapat Anda gunakan di aplikasi.

### Tugas - mengonfigurasi sumber daya AI ucapan

1. Buat Grup Sumber Daya untuk proyek ini dengan nama `smart-timer`

1. Gunakan perintah berikut untuk membuat sumber daya ucapan gratis:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat Grup Sumber Daya.

1. Anda memerlukan kunci API untuk mengakses sumber daya ucapan dari kode Anda. Jalankan perintah berikut untuk mendapatkan kunci:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Salin salah satu kuncinya.

### Tugas - mengonversi ucapan menjadi teks

Ikuti panduan yang sesuai untuk mengonversi ucapan menjadi teks di perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Komputer papan tunggal - Raspberry Pi](pi-speech-to-text.md)
* [Komputer papan tunggal - perangkat virtual](virtual-device-speech-to-text.md)

---

## 🚀 Tantangan

Pengenalan ucapan telah ada sejak lama dan terus berkembang. Teliti kemampuan terkini dan bandingkan perkembangannya dari waktu ke waktu, termasuk perbandingan akurasi transkripsi mesin dengan transkripsi manusia.

Menurut Anda, bagaimana masa depan pengenalan ucapan?

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Tinjauan & Belajar Mandiri

* Baca tentang berbagai jenis mikrofon dan cara kerjanya di artikel [apa perbedaan mikrofon dinamis dan kondensor di Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Baca selengkapnya tentang layanan ucapan Cognitive Services di [dokumentasi layanan ucapan di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Baca tentang deteksi kata kunci di [dokumentasi pengenalan kata kunci di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Tugas

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->