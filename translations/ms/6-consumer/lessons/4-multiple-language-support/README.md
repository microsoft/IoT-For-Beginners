# Menyokong berbilang bahasa

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-24.4246968ed058510a.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk versi yang lebih besar.

Video ini memberikan gambaran keseluruhan tentang perkhidmatan pertuturan Azure, merangkumi pertuturan kepada teks dan teks kepada pertuturan daripada pelajaran terdahulu, serta penterjemahan pertuturan, topik yang dibincangkan dalam pelajaran ini:

[![Mengecam pertuturan dengan beberapa baris Python daripada Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Pengenalan

Dalam 3 pelajaran yang lalu, anda telah mempelajari cara menukar pertuturan kepada teks, memahami bahasa dan menukar teks kepada pertuturan, semuanya dikuasakan oleh AI. Satu lagi bidang komunikasi manusia yang boleh dibantu oleh AI ialah penterjemahan bahasa — menukar daripada satu bahasa kepada bahasa lain, seperti daripada bahasa Inggeris kepada bahasa Perancis.

Dalam pelajaran ini, anda akan mempelajari cara menggunakan AI untuk menterjemah teks, supaya pemasa pintar anda dapat berinteraksi dengan pengguna dalam berbilang bahasa.

Dalam pelajaran ini, kita akan membincangkan:

* [Menterjemah teks](#translate-text)
* [Perkhidmatan penterjemahan](#translation-services)
* [Mencipta sumber penterjemah](#create-a-translator-resource)
* [Menyokong berbilang bahasa dalam aplikasi dengan penterjemahan](#support-multiple-languages-in-applications-with-translations)
* [Menterjemah teks menggunakan perkhidmatan AI](#translate-text-using-an-ai-service)

> 🗑 Ini ialah pelajaran terakhir dalam projek ini, jadi selepas menyiapkan pelajaran dan tugasan ini, jangan lupa untuk membersihkan perkhidmatan awan anda. Anda memerlukan perkhidmatan tersebut untuk menyiapkan tugasan, jadi pastikan anda menyelesaikannya terlebih dahulu.
>
> Rujuk [panduan untuk membersihkan projek anda](../../../clean-up.md) jika perlu, bagi mendapatkan arahan tentang cara melakukannya.

## Menterjemah teks

Penterjemahan teks telah menjadi masalah sains komputer yang dikaji selama lebih 70 tahun, dan hanya kini, hasil kemajuan dalam AI dan kuasa pengkomputeran, hampir dapat diselesaikan sehingga hasilnya hampir setanding dengan penterjemah manusia.

> 💁 Asal-usulnya boleh dijejaki lebih jauh lagi, kepada [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), ahli kriptografi Arab abad ke-9 yang membangunkan teknik untuk penterjemahan bahasa

### Terjemahan mesin

Penterjemahan teks bermula sebagai teknologi yang dikenali sebagai Terjemahan Mesin (MT), yang boleh menterjemah antara pasangan bahasa yang berbeza. MT berfungsi dengan menggantikan perkataan dalam satu bahasa dengan perkataan dalam bahasa lain, serta menambahkan teknik untuk memilih cara yang betul bagi menterjemah frasa atau bahagian ayat apabila terjemahan perkataan demi perkataan yang mudah tidak membawa maksud yang betul.

> 🎓 Apabila penterjemah menyokong penterjemahan antara satu bahasa dengan bahasa lain, bahasa tersebut dikenali sebagai *pasangan bahasa*. Alat yang berbeza menyokong pasangan bahasa yang berbeza, dan sokongan ini mungkin tidak lengkap. Contohnya, penterjemah mungkin menyokong bahasa Inggeris kepada bahasa Sepanyol sebagai satu pasangan bahasa, dan bahasa Sepanyol kepada bahasa Itali sebagai pasangan bahasa lain, tetapi tidak bahasa Inggeris kepada bahasa Itali.

Contohnya, menterjemah "Hello world" daripada bahasa Inggeris kepada bahasa Perancis boleh dilakukan dengan penggantian — "Bonjour" untuk "Hello" dan "le monde" untuk "world" — lalu menghasilkan terjemahan yang betul, iaitu "Bonjour le monde".

Penggantian tidak berkesan apabila bahasa yang berbeza menggunakan cara yang berlainan untuk menyatakan perkara yang sama. Contohnya, ayat bahasa Inggeris "My name is Jim" diterjemahkan menjadi "Je m'appelle Jim" dalam bahasa Perancis — secara harfiah, "Saya memanggil diri saya Jim". "Je" ialah bahasa Perancis untuk "I", "moi" bermaksud saya, tetapi digabungkan dengan kata kerja kerana kata kerja itu bermula dengan huruf vokal, lalu menjadi "m'"; "appelle" bermaksud memanggil, dan "Jim" tidak diterjemahkan kerana ia nama, bukannya perkataan yang boleh diterjemahkan. Susunan perkataan juga menjadi masalah — penggantian mudah bagi "Je m'appelle Jim" menjadi "Saya diri saya memanggil Jim", dengan susunan perkataan yang berbeza daripada bahasa Inggeris.

> 💁 Sesetengah perkataan tidak pernah diterjemahkan — nama saya tetap Jim tanpa mengira bahasa yang digunakan untuk memperkenalkan saya. Apabila menterjemah kepada bahasa yang menggunakan abjad berbeza, atau huruf yang berbeza untuk bunyi yang berbeza, perkataan boleh *ditransliterasikan*, iaitu dengan memilih huruf atau aksara yang menghasilkan bunyi yang sesuai agar bunyinya sama seperti perkataan asal.

Idiom juga menjadi masalah dalam penterjemahan. Idiom ialah frasa yang mempunyai maksud yang difahami, tetapi berbeza daripada tafsiran langsung perkataannya. Contohnya, idiom bahasa Inggeris "I've got ants in my pants" tidak merujuk secara harfiah kepada semut di dalam pakaian, tetapi bermaksud gelisah. Jika anda menterjemahkannya ke dalam bahasa Jerman, pendengar akan keliru kerana versi bahasa Jermannya ialah "Saya ada lebah di bahagian bawah badan saya".

> 💁 Perbezaan tempat menambahkan kerumitan yang berlainan. Bagi idiom "ants in your pants", dalam bahasa Inggeris Amerika, "pants" merujuk kepada pakaian luar, manakala dalam bahasa Inggeris British, "pants" ialah pakaian dalam.

✅ Jika anda bertutur dalam berbilang bahasa, fikirkan beberapa frasa yang tidak dapat diterjemahkan secara langsung

Sistem terjemahan mesin bergantung pada pangkalan data peraturan yang besar, yang menerangkan cara menterjemah frasa dan idiom tertentu, bersama kaedah statistik untuk memilih terjemahan yang sesuai daripada beberapa pilihan. Kaedah statistik ini menggunakan pangkalan data yang sangat besar bagi karya yang diterjemahkan oleh manusia ke dalam berbilang bahasa untuk memilih terjemahan yang paling berkemungkinan tepat, suatu teknik yang dipanggil *terjemahan mesin statistik*. Sebahagian daripadanya menggunakan perwakilan perantaraan bagi bahasa, yang membolehkan sesuatu bahasa diterjemahkan kepada bahasa perantaraan, kemudian daripada bahasa perantaraan kepada bahasa lain. Dengan cara ini, penambahan bahasa baharu hanya memerlukan penterjemahan kepada dan daripada bahasa perantaraan, bukan kepada dan daripada semua bahasa lain.

### Penterjemahan neural

Penterjemahan neural menggunakan kuasa AI untuk menterjemah, biasanya dengan menterjemah seluruh ayat menggunakan satu model. Model ini dilatih menggunakan set data besar yang telah diterjemahkan oleh manusia, seperti halaman web, buku dan dokumentasi Pertubuhan Bangsa-Bangsa Bersatu.

Model penterjemahan neural biasanya lebih kecil daripada model terjemahan mesin kerana tidak memerlukan pangkalan data frasa dan idiom yang besar. Perkhidmatan AI moden yang menyediakan penterjemahan sering menggabungkan pelbagai teknik, termasuk terjemahan mesin statistik dan penterjemahan neural

Tiada terjemahan yang sepadan sepenuhnya bagi mana-mana pasangan bahasa. Model penterjemahan yang berbeza akan menghasilkan keputusan yang sedikit berbeza bergantung pada data yang digunakan untuk melatih model tersebut. Terjemahan juga tidak selalunya simetri — jika anda menterjemah ayat daripada satu bahasa kepada bahasa lain, kemudian menterjemahkannya kembali kepada bahasa asal, hasilnya mungkin berupa ayat yang sedikit berbeza.

✅ Cuba gunakan penterjemah dalam talian yang berbeza seperti [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), atau aplikasi terjemahan Apple. Bandingkan terjemahan beberapa ayat. Cuba juga menterjemahkannya menggunakan satu aplikasi, kemudian menterjemahkannya kembali menggunakan aplikasi lain.

## Perkhidmatan penterjemahan

Terdapat beberapa perkhidmatan AI yang boleh digunakan dalam aplikasi anda untuk menterjemah pertuturan dan teks.

### Perkhidmatan Speech Cognitive Services

![Logo perkhidmatan Speech](../../../../../translated_images/ms/azure-speech-logo.a1f08c4befb0159f.webp)

Perkhidmatan Speech yang telah anda gunakan dalam beberapa pelajaran yang lalu mempunyai keupayaan penterjemahan untuk pengecaman pertuturan. Apabila mengecam pertuturan, anda boleh meminta bukan sahaja teks pertuturan dalam bahasa yang sama, tetapi juga dalam bahasa lain.

> 💁 Ciri ini hanya tersedia melalui Speech SDK; REST API tidak mempunyai fungsi penterjemahan terbina dalam.

### Perkhidmatan Translator Cognitive Services

![Logo perkhidmatan Translator](../../../../../translated_images/ms/azure-translator-logo.c6ed3a4a433edfd2.webp)

Perkhidmatan Translator ialah perkhidmatan penterjemahan khusus yang boleh menterjemah teks daripada satu bahasa kepada satu atau lebih bahasa sasaran. Selain menterjemah, perkhidmatan ini menyokong pelbagai ciri tambahan, termasuk menapis kata-kata kesat. Anda juga boleh memberikan terjemahan khusus untuk perkataan atau ayat tertentu, mengendalikan istilah yang tidak mahu diterjemahkan, atau menggunakan terjemahan tertentu yang telah diketahui umum.

Contohnya, apabila menterjemah ayat "I have a Raspberry Pi", yang merujuk kepada komputer papan tunggal, ke dalam bahasa lain seperti bahasa Perancis, anda tentu mahu mengekalkan nama "Raspberry Pi" tanpa menterjemahkannya, lalu menghasilkan "J’ai un Raspberry Pi" dan bukannya "J’ai une pi aux framboises".

## Mencipta sumber penterjemah

Untuk pelajaran ini, anda memerlukan sumber Translator. Anda akan menggunakan REST API untuk menterjemah teks.

### Tugasan - cipta sumber penterjemah

1. Daripada terminal atau gesaan arahan anda, jalankan arahan berikut untuk mencipta sumber Translator dalam `smart-timer` kumpulan sumber anda.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta Kumpulan Sumber.

1. Dapatkan kunci untuk perkhidmatan Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Salin salah satu kunci.

## Menyokong berbilang bahasa dalam aplikasi dengan penterjemahan

Dalam dunia yang ideal, keseluruhan aplikasi anda sepatutnya memahami sebanyak mungkin bahasa yang berbeza, daripada mendengar pertuturan, memahami bahasa, hinggalah memberikan respons dalam bentuk pertuturan. Usaha ini besar, jadi perkhidmatan penterjemahan boleh mempercepatkan masa yang diperlukan untuk menyediakan aplikasi anda.

![Seni bina pemasa pintar yang menterjemah bahasa Jepun kepada bahasa Inggeris, memprosesnya dalam bahasa Inggeris, kemudian menterjemahkannya kembali kepada bahasa Jepun](../../../../../translated_images/ms/translated-smart-timer.08ac20057fdc5c37.webp)

Bayangkan anda membina pemasa pintar yang menggunakan bahasa Inggeris dari awal hingga akhir, memahami pertuturan bahasa Inggeris dan menukarkannya kepada teks, menjalankan pemahaman bahasa dalam bahasa Inggeris, menyediakan respons dalam bahasa Inggeris dan membalas dengan pertuturan bahasa Inggeris. Jika anda mahu menambahkan sokongan bahasa Jepun, anda boleh bermula dengan menterjemah pertuturan bahasa Jepun kepada teks bahasa Inggeris, kemudian mengekalkan bahagian teras aplikasi yang sama, dan seterusnya menterjemah teks respons kepada bahasa Jepun sebelum menyebut respons itu. Ini membolehkan anda menambahkan sokongan bahasa Jepun dengan cepat, dan anda boleh mengembangkan aplikasi itu kemudian supaya menyokong bahasa Jepun sepenuhnya dari awal hingga akhir.

> 💁 Kelemahan bergantung pada terjemahan mesin ialah bahasa dan budaya yang berbeza mempunyai cara tersendiri untuk menyatakan perkara yang sama, jadi terjemahannya mungkin tidak sepadan dengan ungkapan yang anda jangkakan.

Terjemahan mesin juga membuka peluang untuk aplikasi dan peranti yang boleh menterjemah kandungan ciptaan pengguna semasa kandungan itu dihasilkan. Karya fiksyen sains sering menampilkan 'penterjemah universal', iaitu peranti yang boleh menterjemah bahasa asing kepada bahasa yang (biasanya) digunakan di Amerika. Jika anda tidak mengambil kira bahagian bahasa asing, peranti ini lebih merupakan fakta sains berbanding fiksyen sains. Aplikasi dan peranti yang menyediakan penterjemahan pertuturan dan teks bertulis secara masa nyata, menggunakan gabungan perkhidmatan pertuturan dan penterjemahan, sudah pun tersedia.

Salah satu contohnya ialah aplikasi telefon mudah alih [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , yang ditunjukkan dalam video ini:

[![Ciri langsung Microsoft Translator beraksi](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Klik imej di atas untuk menonton video

Bayangkan anda mempunyai peranti seperti ini, terutamanya ketika melancong atau berinteraksi dengan orang yang bahasanya tidak anda ketahui. Peranti penterjemahan automatik di lapangan terbang atau hospital akan meningkatkan kebolehcapaian dengan ketara, yang amat diperlukan.

✅ Buat sedikit kajian: Adakah terdapat peranti IoT penterjemahan yang boleh didapati secara komersial? Bagaimana pula dengan keupayaan penterjemahan terbina dalam peranti pintar?

> 👽 Walaupun tiada penterjemah universal sebenar yang membolehkan kita bercakap dengan makhluk asing, [Microsoft Translator memang menyokong bahasa Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Menterjemah teks menggunakan perkhidmatan AI

Anda boleh menggunakan perkhidmatan AI untuk menambahkan keupayaan penterjemahan ini pada pemasa pintar anda.

### Tugasan - menterjemah teks menggunakan perkhidmatan AI

Ikuti panduan yang berkaitan untuk menterjemah teks pada peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Komputer papan tunggal - Raspberry Pi](pi-translate-speech.md)
* [Komputer papan tunggal - peranti maya](virtual-device-translate-speech.md)

---

## 🚀 Cabaran

Bagaimanakah terjemahan mesin boleh memberi manfaat kepada aplikasi IoT lain selain peranti pintar? Fikirkan pelbagai cara penterjemahan boleh membantu, bukan sahaja dengan pertuturan tetapi juga dengan teks.

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Ulasan & Pembelajaran Kendiri

* Baca lebih lanjut tentang terjemahan mesin di [halaman terjemahan mesin di Wikipedia](https://wikipedia.org/wiki/Machine_translation)
* Baca lebih lanjut tentang terjemahan mesin neural di [halaman terjemahan mesin neural di Wikipedia](https://wikipedia.org/wiki/Neural_machine_translation)
* Lihat senarai bahasa yang disokong oleh perkhidmatan pertuturan Microsoft dalam dokumentasi [sokongan bahasa dan suara untuk perkhidmatan Speech di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Tugasan

[Bina penterjemah universal](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->