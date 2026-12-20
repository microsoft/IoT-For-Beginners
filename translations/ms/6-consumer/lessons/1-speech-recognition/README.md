# Mengecam pertuturan dengan peranti IoT

![Gambaran keseluruhan pelajaran ini dalam bentuk nota lakaran](../../../../../translated_images/ms/lesson-21.e34de51354d6606f.webp)

> Nota lakaran oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Video ini memberikan gambaran keseluruhan tentang perkhidmatan pertuturan Azure, iaitu topik yang akan dibincangkan dalam pelajaran ini:

[![Cara mula menggunakan sumber Speech Cognitive Services anda daripada saluran YouTube Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Pengenalan

'Alexa, tetapkan pemasa 12 minit'

'Alexa, status pemasa'

'Alexa, tetapkan pemasa 8 minit bernama kukus brokoli'

Peranti pintar semakin meluas digunakan. Bukan sekadar pembesar suara pintar seperti HomePod, Echo dan Google Home, malah ia terbina dalam telefon, jam tangan, malah lampu dan termostat kita.

> 💁 Saya mempunyai sekurang-kurangnya 19 peranti di rumah yang mempunyai pembantu suara, dan itu hanya yang saya tahu!

Kawalan suara meningkatkan kebolehcapaian dengan membolehkan individu yang pergerakannya terhad berinteraksi dengan peranti. Sama ada kecacatan kekal seperti dilahirkan tanpa lengan, kecacatan sementara seperti lengan patah, atau tangan yang penuh dengan barang belian atau anak kecil, keupayaan mengawal rumah dengan suara dan bukannya tangan membuka dunia akses yang lebih luas. Menjerit 'Hei Siri, tutup pintu garaj saya' sambil menukar lampin bayi dan mengurus anak kecil yang nakal boleh menjadi peningkatan kecil tetapi berkesan dalam kehidupan.

Antara kegunaan pembantu suara yang paling popular ialah menetapkan pemasa, terutamanya pemasa dapur. Keupayaan menetapkan berbilang pemasa hanya dengan suara sangat membantu di dapur — tidak perlu berhenti menguli doh, mengacau sup atau membersihkan inti ladu daripada tangan untuk menggunakan pemasa fizikal.

Dalam pelajaran ini, anda akan mempelajari cara membina keupayaan pengecaman suara ke dalam peranti IoT. Anda akan mempelajari tentang mikrofon sebagai sensor, cara menangkap audio daripada mikrofon yang disambungkan kepada peranti IoT dan cara menggunakan AI untuk menukar perkara yang didengar kepada teks. Sepanjang projek ini yang selebihnya, anda akan membina pemasa dapur pintar yang boleh menetapkan pemasa menggunakan suara anda dalam pelbagai bahasa.

Dalam pelajaran ini kita akan membincangkan:

* [Mikrofon](#microphones)
* [Menangkap audio daripada peranti IoT anda](#capture-audio-from-your-iot-device)
* [Pertuturan kepada teks](#speech-to-text)
* [Menukar pertuturan kepada teks](#convert-speech-to-text)

## Mikrofon

Mikrofon ialah sensor analog yang menukar gelombang bunyi kepada isyarat elektrik. Getaran udara menyebabkan komponen dalam mikrofon bergerak sedikit, lalu menghasilkan perubahan kecil pada isyarat elektrik. Perubahan ini kemudiannya dikuatkan untuk menghasilkan output elektrik.

### Jenis mikrofon

Mikrofon terdiri daripada pelbagai jenis:

* Dinamik - Mikrofon dinamik mempunyai magnet yang dilekatkan pada diafragma bergerak yang bergerak di dalam gegelung wayar lalu menghasilkan arus elektrik. Ini bertentangan dengan kebanyakan pembesar suara, yang menggunakan arus elektrik untuk menggerakkan magnet dalam gegelung wayar, lalu menggerakkan diafragma untuk menghasilkan bunyi. Ini bermakna pembesar suara boleh digunakan sebagai mikrofon dinamik, dan mikrofon dinamik boleh digunakan sebagai pembesar suara. Dalam peranti seperti interkom, yang penggunanya sama ada mendengar atau bercakap tetapi bukan kedua-duanya sekali, satu peranti boleh berfungsi sebagai pembesar suara dan mikrofon.

    Mikrofon dinamik tidak memerlukan kuasa untuk berfungsi; isyarat elektrik dihasilkan sepenuhnya daripada mikrofon itu sendiri.

    ![Patti Smith menyanyi ke dalam Shure SM58 (jenis kardioid dinamik) mikrofon](../../../../../translated_images/ms/dynamic-mic.8babac890a2d80df.webp)

* Pita - Mikrofon pita serupa dengan mikrofon dinamik, kecuali mikrofon ini menggunakan pita logam dan bukannya diafragma. Pita ini bergerak dalam medan magnet lalu menghasilkan arus elektrik. Seperti mikrofon dinamik, mikrofon pita tidak memerlukan kuasa untuk berfungsi.

    ![Edmund Lowe, pelakon Amerika, berdiri di hadapan mikrofon radio (dilabelkan untuk (NBC) Blue Network), sambil memegang skrip, 1942](../../../../../translated_images/ms/ribbon-mic.eacc8e092c7441ca.webp)

* Kondenser - Mikrofon kondenser mempunyai diafragma logam nipis dan plat belakang logam yang tetap. Elektrik dikenakan pada kedua-duanya dan apabila diafragma bergetar, cas statik antara plat berubah lalu menghasilkan isyarat. Mikrofon kondenser memerlukan kuasa untuk berfungsi — yang dipanggil *Kuasa hantu*.

    ![Mikrofon kondenser diafragma kecil C451B oleh AKG Acoustics](../../../../../translated_images/ms/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS - Mikrofon sistem mikroelektromekanikal, atau MEMS, ialah mikrofon pada cip. Mikrofon ini mempunyai diafragma sensitif tekanan yang diukir pada cip silikon dan berfungsi seperti mikrofon kondenser. Mikrofon ini boleh bersaiz sangat kecil dan disepadukan ke dalam litar.

    ![Mikrofon MEMS pada papan litar](../../../../../translated_images/ms/mems-microphone.80574019e1f5e4d9.webp)

    Dalam imej di atas, cip berlabel **KIRI** ialah mikrofon MEMS, dengan diafragma kecil yang lebarnya kurang daripada satu milimeter.

✅ Buat sedikit kajian: Apakah mikrofon yang ada di sekeliling anda — sama ada dalam komputer, telefon, set kepala atau peranti lain? Apakah jenis mikrofon tersebut?

### Audio digital

Audio ialah isyarat analog yang membawa maklumat terperinci. Untuk menukar isyarat ini kepada digital, audio perlu disampel beribu-ribu kali sesaat.

> 🎓 Persampelan ialah proses menukar isyarat audio kepada nilai digital yang mewakili isyarat pada masa tertentu.

![Carta garis yang menunjukkan isyarat dengan titik diskret pada sela tetap](../../../../../translated_images/ms/sampling.6f4fadb3f2d9dfe7.webp)

Audio digital disampel menggunakan Modulasi Kod Denyut, atau PCM. PCM melibatkan pembacaan voltan isyarat dan pemilihan nilai diskret terdekat dengan voltan itu berdasarkan saiz yang ditetapkan.

> 💁 Anda boleh menganggap PCM sebagai versi sensor bagi modulasi lebar denyut, atau PWM (PWM telah dibincangkan dalam [pelajaran 3 projek permulaan](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM melibatkan penukaran isyarat analog kepada digital, manakala PWM melibatkan penukaran isyarat digital kepada analog.

Sebagai contoh, kebanyakan perkhidmatan penstriman muzik menawarkan audio 16-bit atau 24-bit. Ini bermakna voltan ditukar kepada nilai yang sesuai dengan integer 16-bit atau 24-bit. Audio 16-bit memuatkan nilai dalam julat -32,768 hingga 32,767, manakala 24-bit berada dalam julat −8,388,608 hingga 8,388,607. Semakin banyak bit, semakin hampir sampel itu dengan bunyi yang sebenarnya didengar oleh telinga kita.

> 💁 Anda mungkin pernah mendengar tentang audio 8-bit, yang sering dirujuk sebagai LoFi. Audio ini disampel menggunakan hanya 8 bit, jadi julatnya ialah -128 hingga 127. Audio komputer yang pertama terhad kepada 8 bit disebabkan oleh keterbatasan perkakasan, maka audio ini sering ditemui dalam permainan retro.

Sampel ini diambil beribu-ribu kali sesaat, menggunakan kadar sampel yang ditakrifkan dengan jelas dan diukur dalam KHz (ribuan bacaan sesaat). Perkhidmatan penstriman muzik menggunakan 48KHz untuk kebanyakan audio, tetapi sesetengah audio 'tanpa kehilangan' menggunakan sehingga 96KHz atau bahkan 192KHz. Semakin tinggi kadar sampel, semakin hampir audio itu dengan yang asal, sehingga tahap tertentu. Terdapat perdebatan tentang sama ada manusia dapat membezakan perbezaannya melebihi 48KHz.

✅ Buat sedikit kajian: Jika anda menggunakan perkhidmatan penstriman muzik, apakah kadar sampel dan saiz yang digunakannya? Jika anda menggunakan CD, apakah kadar sampel dan saiz audio CD?

Terdapat beberapa format berbeza untuk data audio. Anda mungkin pernah mendengar tentang fail mp3 — data audio yang dimampatkan supaya saiznya lebih kecil tanpa kehilangan kualiti. Audio yang tidak dimampatkan sering disimpan sebagai fail WAV — fail dengan maklumat pengepala sebanyak 44 bait, diikuti data audio mentah. Pengepala mengandungi maklumat seperti kadar sampel (contohnya 16000 untuk 16KHz) dan saiz sampel (16 untuk 16-bit), serta bilangan saluran. Selepas pengepala, fail WAV mengandungi data audio mentah.

> 🎓 Saluran merujuk kepada bilangan strim audio berbeza yang membentuk audio itu. Contohnya, audio stereo dengan saluran kiri dan kanan mempunyai 2 saluran. Bunyi keliling 7.1 untuk sistem teater rumah pula mempunyai 8 saluran.

### Saiz data audio

Data audio agak besar. Sebagai contoh, menangkap audio 16-bit tanpa pemampatan pada 16KHz (kadar yang cukup baik untuk digunakan dengan model pertuturan kepada teks), memerlukan 32KB data bagi setiap saat audio:

* 16-bit bermaksud 2 bait bagi setiap sampel (1 bait ialah 8 bit).
* 16KHz ialah 16,000 sampel sesaat.
* 16,000 x 2 bait = 32,000 bait sesaat.

Ini kedengaran seperti jumlah data yang kecil, tetapi jika anda menggunakan mikropengawal dengan memori yang terhad, jumlah ini boleh menjadi besar. Contohnya, Wio Terminal mempunyai memori 192KB, yang perlu menyimpan kod program dan pemboleh ubah. Walaupun kod program anda sangat kecil, anda tidak dapat menangkap audio melebihi 5 saat.

Mikropengawal boleh mengakses storan tambahan seperti kad SD atau memori kilat. Apabila membina peranti IoT yang menangkap audio, anda perlu memastikan bukan sahaja storan tambahan tersedia, malah kod anda menulis audio yang ditangkap daripada mikrofon terus ke storan itu. Apabila menghantarnya ke awan, strimkan data daripada storan ke permintaan web. Dengan cara ini, anda boleh mengelakkan kehabisan memori akibat cuba menyimpan keseluruhan blok data audio dalam memori pada satu-satu masa.

## Menangkap audio daripada peranti IoT anda

Peranti IoT anda boleh disambungkan kepada mikrofon untuk menangkap audio yang sedia ditukar kepada teks. Peranti itu juga boleh disambungkan kepada pembesar suara untuk mengeluarkan audio. Dalam pelajaran seterusnya, pembesar suara akan digunakan untuk memberikan maklum balas audio, tetapi adalah berguna untuk menyediakan pembesar suara sekarang bagi menguji mikrofon.

### Tugasan - konfigurasikan mikrofon dan pembesar suara anda

Ikuti panduan yang berkaitan untuk mengkonfigurasikan mikrofon dan pembesar suara bagi peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [Komputer papan tunggal - Raspberry Pi](pi-microphone.md)
* [Komputer papan tunggal - peranti maya](virtual-device-microphone.md)

### Tugasan - menangkap audio

Ikuti panduan yang berkaitan untuk menangkap audio pada peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [Komputer papan tunggal - Raspberry Pi](pi-audio.md)
* [Komputer papan tunggal - peranti maya](virtual-device-audio.md)

## Pertuturan kepada teks

Pertuturan kepada teks, atau pengecaman pertuturan, melibatkan penggunaan AI untuk menukar perkataan dalam isyarat audio kepada teks.

### Model pengecaman pertuturan

Untuk menukar pertuturan kepada teks, sampel daripada isyarat audio dikumpulkan dan dimasukkan ke dalam model pembelajaran mesin yang berasaskan rangkaian neural berulang (RNN). Ini ialah sejenis model pembelajaran mesin yang boleh menggunakan data terdahulu untuk membuat keputusan tentang data yang diterima. Contohnya, RNN boleh mengesan satu blok sampel audio sebagai bunyi 'Hel', dan apabila menerima satu lagi blok yang dianggapnya sebagai bunyi 'lo', ia boleh menggabungkannya dengan bunyi sebelumnya, mendapati bahawa 'Hello' ialah perkataan yang sah lalu memilihnya sebagai hasil.

Model ML sentiasa menerima data dengan saiz yang sama setiap kali. Pengelas imej yang anda bina dalam pelajaran terdahulu mengubah saiz imej kepada saiz tetap dan memprosesnya. Begitu juga dengan model pertuturan; model ini perlu memproses cebisan audio yang bersaiz tetap. Model pertuturan perlu dapat menggabungkan output daripada berbilang ramalan untuk mendapatkan jawapan, supaya dapat membezakan antara 'Hi' dengan 'Highway', atau 'flock' dengan 'floccinaucinihilipilification'.

Model pertuturan juga cukup canggih untuk memahami konteks dan boleh membetulkan perkataan yang dikesan apabila lebih banyak bunyi diproses. Contohnya, jika anda berkata "I went to the shops to get two bananas and an apple too", anda menggunakan tiga perkataan yang bunyinya sama tetapi ejaannya berbeza — to, two dan too. Model pertuturan dapat memahami konteks dan menggunakan ejaan perkataan yang sesuai.

> 💁 Sesetengah perkhidmatan pertuturan membolehkan penyesuaian supaya berfungsi dengan lebih baik dalam persekitaran bising seperti kilang, atau dengan perkataan khusus industri seperti nama bahan kimia. Penyesuaian ini dilatih dengan memberikan sampel audio dan transkripsi, serta berfungsi menggunakan pembelajaran pemindahan, sama seperti cara anda melatih pengelas imej menggunakan hanya beberapa imej dalam pelajaran terdahulu.

### Privasi

Apabila menggunakan pertuturan kepada teks dalam peranti IoT pengguna, privasi amat penting. Peranti ini mendengar audio secara berterusan, jadi sebagai pengguna, anda tidak mahu semua perkara yang anda katakan dihantar ke awan dan ditukar kepada teks. Hal ini bukan sahaja menggunakan banyak lebar jalur Internet, malah turut menimbulkan implikasi privasi yang besar, terutamanya apabila sesetengah pembuat peranti pintar memilih audio secara rawak untuk [disahkan oleh manusia dengan membandingkannya dengan teks yang dijana bagi membantu menambah baik model mereka](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Anda hanya mahu peranti pintar anda menghantar audio ke awan untuk diproses apabila anda menggunakannya, bukannya apabila peranti itu mendengar audio di rumah anda, yang mungkin merangkumi mesyuarat sulit atau interaksi intim. Kebanyakan peranti pintar berfungsi menggunakan *kata bangun*, frasa kunci seperti "Alexa", "Hei Siri" atau "OK Google" yang menyebabkan peranti 'terjaga' dan mendengar perkara yang anda katakan sehingga mengesan jeda dalam pertuturan anda, menandakan bahawa anda telah selesai bercakap dengan peranti itu.

> Pengesanan kata bangun juga dirujuk sebagai *Pengesanan kata kunci* atau *Pengecaman kata kunci*.

Kata bangun ini dikesan pada peranti, bukan di awan. Peranti pintar ini mempunyai model AI kecil yang dijalankan pada peranti untuk mendengar kata bangun. Apabila kata itu dikesan, peranti mula menstrim audio ke awan untuk pengecaman. Model ini sangat khusus dan hanya mendengar kata bangun.

> 💁 Sesetengah syarikat teknologi menambahkan lebih banyak ciri privasi pada peranti mereka dan melakukan sebahagian penukaran pertuturan kepada teks pada peranti. Apple telah mengumumkan bahawa sebagai sebahagian daripada kemas kini iOS dan macOS 2021, mereka akan menyokong penukaran pertuturan kepada teks pada peranti dan dapat mengendalikan banyak permintaan tanpa perlu menggunakan awan. Ini dapat dilakukan kerana peranti mereka mempunyai pemproses berkuasa yang boleh menjalankan model ML.

✅ Apakah implikasi privasi dan etika yang anda fikirkan berkenaan penyimpanan audio yang dihantar ke awan? Patutkah audio ini disimpan, dan jika ya, bagaimana? Pada pendapat anda, adakah penggunaan rakaman untuk penguatkuasaan undang-undang berbaloi dengan kehilangan privasi?

Pengesanan kata bangun biasanya menggunakan teknik yang dikenali sebagai TinyML, iaitu penukaran model ML supaya boleh dijalankan pada mikropengawal. Model ini bersaiz kecil dan menggunakan kuasa yang sangat sedikit untuk beroperasi.

Untuk mengelakkan kerumitan melatih dan menggunakan model kata bangun, pemasa pintar yang anda bina dalam pelajaran ini akan menggunakan butang untuk menghidupkan pengecaman pertuturan.

> 💁 Jika anda ingin mencuba mencipta model pengesanan kata bangun untuk dijalankan pada Wio Terminal atau Raspberry Pi, lihat tutorial ini tentang [membalas suara anda oleh Edge Impulse](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Jika anda ingin menggunakan komputer anda untuk melakukannya, anda boleh mencuba [panduan mula pantas untuk Custom Keyword dalam dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Tukar pertuturan kepada teks

![Logo perkhidmatan pertuturan](../../../../../translated_images/ms/azure-speech-logo.a1f08c4befb0159f.webp)

Sama seperti pengelasan imej dalam projek terdahulu, terdapat perkhidmatan AI sedia terbina yang boleh mengambil pertuturan sebagai fail audio dan menukarkannya kepada teks. Salah satu perkhidmatan tersebut ialah Speech Service, sebahagian daripada Cognitive Services, iaitu perkhidmatan AI sedia terbina yang boleh anda gunakan dalam aplikasi anda.

### Tugas - konfigurasi sumber AI pertuturan

1. Cipta Kumpulan Sumber untuk projek ini yang bernama `smart-timer`

1. Gunakan arahan berikut untuk mencipta sumber pertuturan percuma:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta Kumpulan Sumber.

1. Anda memerlukan kunci API untuk mengakses sumber pertuturan daripada kod anda. Jalankan arahan berikut untuk mendapatkan kunci:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Salin salah satu kunci tersebut.

### Tugas - tukar pertuturan kepada teks

Ikuti panduan yang berkaitan untuk menukar pertuturan kepada teks pada peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Komputer papan tunggal - Raspberry Pi](pi-speech-to-text.md)
* [Komputer papan tunggal - peranti maya](virtual-device-speech-to-text.md)

---

## 🚀 Cabaran

Pengecaman pertuturan telah wujud sejak sekian lama dan terus bertambah baik. Kaji keupayaan semasa dan bandingkan perkembangannya dari semasa ke semasa, termasuk ketepatan transkripsi mesin berbanding manusia.

Apakah yang anda fikirkan tentang masa depan pengecaman pertuturan?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Ulasan & Pembelajaran Kendiri

* Baca tentang pelbagai jenis mikrofon dan cara mikrofon berfungsi dalam [artikel apakah perbezaan antara mikrofon dinamik dengan kondenser di Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Baca lebih lanjut tentang Speech Service dalam Cognitive Services di [dokumentasi Speech Service di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Baca tentang pengesanan kata kunci di [dokumentasi pengecaman kata kunci di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Tugasan

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->