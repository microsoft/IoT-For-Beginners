# Mendukung beberapa bahasa

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-24.4246968ed058510a.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk versi yang lebih besar.

Video ini memberikan ikhtisar tentang layanan Azure Speech, mencakup speech-to-text dan text-to-speech dari pelajaran sebelumnya, serta menerjemahkan ucapan, topik yang dibahas dalam pelajaran ini:

[![Mengenali ucapan dengan beberapa baris Python dari Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Pendahuluan

Dalam 3 pelajaran terakhir, Anda telah mempelajari cara mengonversi ucapan menjadi teks, pemahaman bahasa, dan mengonversi teks menjadi ucapan, semuanya didukung oleh AI. Bidang komunikasi manusia lainnya yang dapat dibantu AI adalah penerjemahan bahasa—mengonversi dari satu bahasa ke bahasa lain, seperti dari bahasa Inggris ke bahasa Prancis.

Dalam pelajaran ini, Anda akan mempelajari cara menggunakan AI untuk menerjemahkan teks, sehingga pengatur waktu pintar Anda dapat berinteraksi dengan pengguna dalam beberapa bahasa.

Dalam pelajaran ini kita akan membahas:

* [Menerjemahkan teks](#translate-text)
* [Layanan penerjemahan](#translation-services)
* [Membuat sumber daya penerjemah](#create-a-translator-resource)
* [Mendukung beberapa bahasa dalam aplikasi dengan terjemahan](#support-multiple-languages-in-applications-with-translations)
* [Menerjemahkan teks menggunakan layanan AI](#translate-text-using-an-ai-service)

> 🗑 Ini adalah pelajaran terakhir dalam proyek ini, jadi setelah menyelesaikan pelajaran dan tugas, jangan lupa menghapus layanan cloud Anda. Anda akan memerlukan layanan tersebut untuk menyelesaikan tugas, jadi pastikan untuk menyelesaikannya terlebih dahulu.
>
> Lihat [panduan membersihkan proyek Anda](../../../clean-up.md) jika perlu untuk mendapatkan petunjuk tentang cara melakukannya.

## Menerjemahkan teks

Penerjemahan teks telah menjadi masalah ilmu komputer yang diteliti selama lebih dari 70 tahun. Kini, berkat kemajuan AI dan daya komputasi, masalah ini hampir terpecahkan hingga hasilnya hampir sebagus penerjemah manusia.

> 💁 Asal-usulnya dapat ditelusuri lebih jauh lagi, hingga [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), seorang kriptografer Arab abad ke-9 yang mengembangkan teknik untuk penerjemahan bahasa

### Penerjemahan mesin

Penerjemahan teks bermula sebagai teknologi yang dikenal sebagai Penerjemahan Mesin (MT), yang dapat menerjemahkan di antara pasangan bahasa yang berbeda. MT bekerja dengan mengganti kata dalam satu bahasa dengan kata dalam bahasa lain, serta menambahkan teknik untuk memilih cara menerjemahkan frasa atau bagian kalimat yang tepat ketika terjemahan kata demi kata tidak masuk akal.

> 🎓 Saat penerjemah mendukung penerjemahan dari satu bahasa ke bahasa lain, pasangan tersebut dikenal sebagai *pasangan bahasa*. Alat yang berbeda mendukung pasangan bahasa yang berbeda, dan dukungan ini mungkin tidak lengkap. Misalnya, penerjemah mungkin mendukung pasangan bahasa Inggris ke Spanyol dan Spanyol ke Italia, tetapi tidak mendukung bahasa Inggris ke Italia.

Misalnya, menerjemahkan "Hello world" dari bahasa Inggris ke bahasa Prancis dapat dilakukan dengan substitusi—"Bonjour" untuk "Hello", dan "le monde" untuk "world"—sehingga menghasilkan terjemahan yang benar, "Bonjour le monde".

Substitusi tidak berfungsi ketika bahasa yang berbeda menggunakan cara yang berbeda untuk menyatakan hal yang sama. Misalnya, kalimat bahasa Inggris "My name is Jim" diterjemahkan menjadi "Je m'appelle Jim" dalam bahasa Prancis—secara harfiah berarti "Saya menyebut diri saya Jim". "Je" adalah bahasa Prancis untuk "I", "moi" berarti saya, tetapi digabungkan dengan kata kerja karena kata kerja tersebut diawali huruf vokal, sehingga menjadi "m'"; "appelle" berarti memanggil, dan "Jim" tidak diterjemahkan karena merupakan nama, bukan kata yang dapat diterjemahkan. Urutan kata juga menjadi masalah—substitusi sederhana untuk "Je m'appelle Jim" menjadi "Saya diri sendiri memanggil Jim", dengan urutan kata yang berbeda dari bahasa Inggris.

> 💁 Beberapa kata tidak pernah diterjemahkan—nama saya tetap Jim terlepas dari bahasa yang digunakan untuk memperkenalkan saya. Saat menerjemahkan ke bahasa yang menggunakan alfabet berbeda, atau menggunakan huruf yang berbeda untuk bunyi yang berbeda, kata-kata dapat *ditransliterasikan*, yaitu dengan memilih huruf atau karakter yang menghasilkan bunyi yang sesuai agar terdengar sama dengan kata yang diberikan.

Idiom juga menjadi masalah dalam penerjemahan. Ini adalah frasa yang maknanya dipahami secara berbeda dari penafsiran langsung kata-katanya. Misalnya, idiom bahasa Inggris "I've got ants in my pants" tidak secara harfiah berarti ada semut di pakaian Anda, melainkan berarti gelisah. Jika diterjemahkan ke bahasa Jerman, pendengarnya akan kebingungan karena versi bahasa Jermannya adalah "Saya punya lebah di pantat saya".

> 💁 Perbedaan lokal juga menambah kerumitan. Dalam idiom "ants in your pants", dalam bahasa Inggris Amerika "pants" berarti pakaian luar, sedangkan dalam bahasa Inggris Britania, "pants" berarti pakaian dalam.

✅ Jika Anda menguasai beberapa bahasa, pikirkan beberapa ungkapan yang tidak dapat diterjemahkan secara langsung

Sistem penerjemahan mesin mengandalkan basis data besar berisi aturan yang menjelaskan cara menerjemahkan frasa dan idiom tertentu, beserta metode statistik untuk memilih terjemahan yang sesuai dari beberapa kemungkinan. Metode statistik ini menggunakan basis data sangat besar berisi karya-karya yang diterjemahkan manusia ke berbagai bahasa untuk memilih terjemahan yang paling mungkin; teknik ini disebut *penerjemahan mesin statistik*. Beberapa sistem ini menggunakan representasi perantara bahasa, sehingga satu bahasa dapat diterjemahkan ke bahasa perantara, lalu dari bahasa perantara ke bahasa lain. Dengan cara ini, penambahan bahasa melibatkan penerjemahan ke dan dari bahasa perantara, bukan ke dan dari semua bahasa lainnya.

### Penerjemahan neural

Penerjemahan neural memanfaatkan kekuatan AI untuk menerjemahkan, biasanya dengan menerjemahkan seluruh kalimat menggunakan satu model. Model ini dilatih dengan kumpulan data besar yang telah diterjemahkan manusia, seperti halaman web, buku, dan dokumen Perserikatan Bangsa-Bangsa.

Model penerjemahan neural biasanya lebih kecil daripada model penerjemahan mesin karena tidak memerlukan basis data besar berisi frasa dan idiom. Layanan AI modern yang menyediakan penerjemahan sering kali menggabungkan beberapa teknik, yaitu penerjemahan mesin statistik dan penerjemahan neural

Tidak ada terjemahan 1:1 untuk pasangan bahasa mana pun. Model penerjemahan yang berbeda akan menghasilkan keluaran yang sedikit berbeda, bergantung pada data yang digunakan untuk melatih model. Terjemahan tidak selalu simetris—jika Anda menerjemahkan kalimat dari satu bahasa ke bahasa lain, lalu menerjemahkannya kembali ke bahasa pertama, hasilnya mungkin sedikit berbeda.

✅ Cobalah berbagai penerjemah daring seperti [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), atau aplikasi Apple Translate. Bandingkan terjemahan beberapa kalimat. Coba juga menerjemahkan ke satu bahasa, lalu menerjemahkannya kembali menggunakan bahasa lain.

## Layanan penerjemahan

Ada sejumlah layanan AI yang dapat digunakan dari aplikasi Anda untuk menerjemahkan ucapan dan teks.

### Layanan Speech dari Cognitive Services

![Logo layanan Speech](../../../../../translated_images/id/azure-speech-logo.a1f08c4befb0159f.webp)

Layanan Speech yang telah Anda gunakan selama beberapa pelajaran terakhir memiliki kemampuan penerjemahan untuk pengenalan ucapan. Saat mengenali ucapan, Anda dapat meminta bukan hanya teks ucapan dalam bahasa yang sama, tetapi juga dalam bahasa lain.

> 💁 Fitur ini hanya tersedia melalui Speech SDK; REST API tidak memiliki fitur penerjemahan bawaan.

### Layanan Translator dari Cognitive Services

![Logo layanan Translator](../../../../../translated_images/id/azure-translator-logo.c6ed3a4a433edfd2.webp)

Layanan Translator adalah layanan penerjemahan khusus yang dapat menerjemahkan teks dari satu bahasa ke satu atau beberapa bahasa target. Selain menerjemahkan, layanan ini mendukung berbagai fitur tambahan, termasuk menyamarkan kata-kata kasar. Layanan ini juga memungkinkan Anda memberikan terjemahan tertentu untuk kata atau kalimat tertentu, menangani istilah yang tidak ingin diterjemahkan, atau menggunakan terjemahan baku tertentu.

Misalnya, saat menerjemahkan kalimat "I have a Raspberry Pi" ke bahasa lain seperti bahasa Prancis, dengan merujuk pada komputer papan tunggal tersebut, Anda tentu ingin mempertahankan nama "Raspberry Pi" tanpa menerjemahkannya, sehingga hasilnya "J’ai un Raspberry Pi", bukan "J’ai une pi aux framboises".

## Membuat sumber daya penerjemah

Untuk pelajaran ini, Anda memerlukan sumber daya Translator. Anda akan menggunakan REST API untuk menerjemahkan teks.

### Tugas - membuat sumber daya penerjemah

1. Dari terminal atau command prompt, jalankan perintah berikut untuk membuat sumber daya penerjemah di `smart-timer` grup sumber daya Anda.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat Resource Group.

1. Dapatkan kunci untuk layanan penerjemah:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Salin salah satu kunci.

## Mendukung beberapa bahasa dalam aplikasi dengan terjemahan

Dalam dunia ideal, seluruh aplikasi Anda seharusnya memahami sebanyak mungkin bahasa yang berbeda, mulai dari mendengarkan ucapan, memahami bahasa, hingga merespons dengan ucapan. Ini membutuhkan banyak pekerjaan, sehingga layanan penerjemahan dapat mempercepat waktu peluncuran aplikasi Anda.

![Arsitektur pengatur waktu pintar yang menerjemahkan bahasa Jepang ke bahasa Inggris, memprosesnya dalam bahasa Inggris, lalu menerjemahkannya kembali ke bahasa Jepang](../../../../../translated_images/id/translated-smart-timer.08ac20057fdc5c37.webp)

Bayangkan Anda sedang membangun pengatur waktu pintar yang menggunakan bahasa Inggris dari awal hingga akhir: memahami ucapan bahasa Inggris dan mengubahnya menjadi teks, menjalankan pemahaman bahasa dalam bahasa Inggris, menyusun respons dalam bahasa Inggris, lalu menjawab dengan ucapan bahasa Inggris. Jika ingin menambahkan dukungan bahasa Jepang, Anda dapat memulai dengan menerjemahkan ucapan bahasa Jepang menjadi teks bahasa Inggris, lalu mempertahankan bagian inti aplikasi tetap sama, kemudian menerjemahkan teks respons ke bahasa Jepang sebelum mengucapkannya. Dengan demikian, Anda dapat menambahkan dukungan bahasa Jepang dengan cepat, lalu memperluasnya menjadi dukungan bahasa Jepang sepenuhnya dari awal hingga akhir.

> 💁 Kekurangan mengandalkan penerjemahan mesin adalah setiap bahasa dan budaya memiliki cara berbeda untuk menyampaikan hal yang sama, sehingga terjemahannya mungkin tidak sesuai dengan ungkapan yang Anda harapkan.

Penerjemahan mesin juga membuka peluang bagi aplikasi dan perangkat yang dapat menerjemahkan konten buatan pengguna saat konten tersebut dibuat. Fiksi ilmiah sering menampilkan 'penerjemah universal', yaitu perangkat yang dapat menerjemahkan bahasa alien ke dalam (biasanya) bahasa Inggris Amerika. Perangkat ini lebih mendekati fakta ilmiah daripada fiksi ilmiah, jika bagian aliennya diabaikan. Sudah ada aplikasi dan perangkat yang menyediakan penerjemahan ucapan dan teks tertulis secara waktu nyata, menggunakan kombinasi layanan ucapan dan penerjemahan.

Salah satu contohnya adalah aplikasi ponsel [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) yang diperagakan dalam video ini:

[![Fitur langsung Microsoft Translator sedang digunakan](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Klik gambar di atas untuk menonton video

Bayangkan jika Anda memiliki perangkat seperti itu, terutama saat bepergian atau berinteraksi dengan orang yang bahasanya tidak Anda pahami. Perangkat penerjemahan otomatis di bandara atau rumah sakit akan sangat meningkatkan aksesibilitas.

✅ Lakukan riset: Apakah ada perangkat IoT penerjemah yang tersedia secara komersial? Bagaimana dengan kemampuan penerjemahan bawaan pada perangkat pintar?

> 👽 Meskipun belum ada penerjemah universal sungguhan yang memungkinkan kita berbicara dengan alien, [Microsoft Translator mendukung bahasa Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Menerjemahkan teks menggunakan layanan AI

Anda dapat menggunakan layanan AI untuk menambahkan kemampuan penerjemahan ini ke pengatur waktu pintar Anda.

### Tugas - menerjemahkan teks menggunakan layanan AI

Ikuti panduan yang sesuai untuk mengonversi dan menerjemahkan teks di perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Komputer papan tunggal - Raspberry Pi](pi-translate-speech.md)
* [Komputer papan tunggal - perangkat virtual](virtual-device-translate-speech.md)

---

## 🚀 Tantangan

Bagaimana penerjemahan mesin dapat bermanfaat bagi aplikasi IoT lain di luar perangkat pintar? Pikirkan berbagai cara penerjemahan dapat membantu, tidak hanya untuk kata-kata lisan, tetapi juga teks.

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Tinjauan & Belajar Mandiri

* Baca lebih lanjut tentang penerjemahan mesin di [halaman penerjemahan mesin di Wikipedia](https://wikipedia.org/wiki/Machine_translation)
* Baca lebih lanjut tentang penerjemahan mesin neural di [halaman penerjemahan mesin neural di Wikipedia](https://wikipedia.org/wiki/Neural_machine_translation)
* Lihat daftar bahasa yang didukung untuk layanan Microsoft Speech di [dokumentasi dukungan bahasa dan suara untuk layanan Speech di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Tugas

[Buat penerjemah universal](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->