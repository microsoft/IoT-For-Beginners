# Tetapkan pemasa dan berikan maklum balas lisan

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-23.f38483e1d4df4828.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Pengenalan

Pembantu pintar bukan peranti komunikasi sehala. Anda bercakap dengannya, lalu pembantu itu membalas:

"Alexa, tetapkan pemasa 3 minit"

"Baik, pemasa anda telah ditetapkan selama 3 minit"

Dalam 2 pelajaran yang lalu, anda telah belajar cara mengambil pertuturan dan menukarkannya kepada teks, kemudian mengekstrak permintaan untuk menetapkan pemasa daripada teks itu. Dalam pelajaran ini, anda akan belajar cara menetapkan pemasa pada peranti IoT, membalas pengguna dengan kata-kata lisan yang mengesahkan pemasa mereka dan memaklumkan mereka apabila pemasa tamat.

Dalam pelajaran ini, kita akan membincangkan:

* [Teks kepada pertuturan](#text-to-speech)
* [Tetapkan pemasa](#set-the-timer)
* [Tukar teks kepada pertuturan](#convert-text-to-speech)

## Teks kepada pertuturan

Teks kepada pertuturan, seperti yang tersirat pada namanya, ialah proses menukar teks kepada audio yang mengandungi teks itu sebagai kata-kata yang dituturkan. Prinsip asasnya adalah dengan memecahkan perkataan dalam teks kepada bunyi-bunyi penyusunnya (yang dikenali sebagai fonem), kemudian mencantumkan audio bagi bunyi-bunyi tersebut, sama ada dengan menggunakan audio yang telah dirakamkan atau audio yang dijana oleh model AI.

![Tiga peringkat sistem teks kepada pertuturan yang lazim](../../../../../translated_images/ms/tts-overview.193843cf3f5ee09f.webp)

Sistem teks kepada pertuturan lazimnya mempunyai 3 peringkat:

* Analisis teks
* Analisis linguistik
* Penjanaan bentuk gelombang

### Analisis teks

Analisis teks melibatkan pengambilan teks yang diberikan dan penukarannya kepada perkataan yang boleh digunakan untuk menjana pertuturan. Contohnya, jika anda menukar "Hello world", analisis teks tidak diperlukan kerana kedua-dua perkataan itu boleh ditukar kepada pertuturan. Namun, jika anda mempunyai "1234", nombor ini mungkin perlu ditukar sama ada kepada perkataan "Seribu dua ratus tiga puluh empat" atau "Satu, dua, tiga, empat", bergantung pada konteks. Bagi "Saya mempunyai 1234 biji epal", nombor itu akan disebut sebagai "Seribu dua ratus tiga puluh empat", tetapi bagi "Kanak-kanak itu mengira 1234", nombor itu akan disebut sebagai "Satu, dua, tiga, empat".

Perkataan yang terhasil berbeza bukan sahaja mengikut bahasa, tetapi juga mengikut kelainan bahasa tersebut. Contohnya, dalam bahasa Inggeris Amerika, 120 disebut "One hundred twenty", manakala dalam bahasa Inggeris British, 120 disebut "One hundred and twenty", dengan penggunaan "and" selepas ratus.

✅ Beberapa contoh lain yang memerlukan analisis teks termasuk "in" sebagai singkatan bagi inci, dan "st" sebagai singkatan bagi saint dan street. Bolehkah anda fikirkan contoh perkataan lain dalam bahasa anda yang mempunyai makna berbeza tanpa konteks?

Setelah perkataan ditentukan, perkataan tersebut dihantar untuk analisis linguistik.

### Analisis linguistik

Analisis linguistik memecahkan perkataan kepada fonem. Fonem bukan sahaja ditentukan oleh huruf yang digunakan, tetapi juga oleh huruf-huruf lain dalam perkataan itu. Contohnya, dalam bahasa Inggeris, bunyi 'a' dalam 'car' berbeza daripada bunyi 'a' dalam 'care'. Bahasa Inggeris mempunyai 44 fonem yang berbeza bagi 26 huruf dalam abjad, dan sesetengah fonem dikongsi oleh huruf yang berlainan, seperti fonem yang sama pada permulaan 'circle' dan 'serpent'.

✅ Buat sedikit kajian: Apakah fonem dalam bahasa anda?

Setelah perkataan ditukar kepada fonem, fonem ini memerlukan data tambahan untuk menyokong intonasi, iaitu pelarasan nada atau tempoh berdasarkan konteks. Contohnya, dalam bahasa Inggeris, nada yang meningkat boleh digunakan untuk menukar ayat menjadi soalan. Nada yang lebih tinggi pada perkataan terakhir menandakan soalan.

Contohnya, ayat "You have an apple" ialah pernyataan yang mengatakan bahawa anda mempunyai sebiji epal. Jika nada meningkat pada penghujung ayat, khususnya pada perkataan apple, ayat itu menjadi soalan "You have an apple?", yang bertanya sama ada anda mempunyai sebiji epal. Analisis linguistik perlu menggunakan tanda soal pada penghujung ayat untuk menentukan bahawa nada perlu ditinggikan.

Setelah fonem dijana, fonem tersebut boleh dihantar untuk penjanaan bentuk gelombang bagi menghasilkan output audio.

### Penjanaan bentuk gelombang

Sistem teks kepada pertuturan elektronik yang pertama menggunakan rakaman audio tunggal bagi setiap fonem, lalu menghasilkan suara yang sangat mendatar dan kedengaran seperti robot. Analisis linguistik akan menghasilkan fonem, yang kemudiannya dimuatkan daripada pangkalan data bunyi dan dicantumkan untuk menghasilkan audio.

✅ Buat sedikit kajian: Cari beberapa rakaman audio daripada sistem sintesis pertuturan awal. Bandingkannya dengan sintesis pertuturan moden, seperti yang digunakan dalam pembantu pintar.

Penjanaan bentuk gelombang yang lebih moden menggunakan model ML yang dibina dengan pembelajaran mendalam (rangkaian neural yang sangat besar dan berfungsi dengan cara yang serupa dengan neuron dalam otak) untuk menghasilkan suara yang lebih semula jadi dan sukar dibezakan daripada suara manusia.

> 💁 Sesetengah model ML ini boleh dilatih semula menggunakan pembelajaran pemindahan supaya kedengaran seperti orang sebenar. Ini bermakna penggunaan suara sebagai sistem keselamatan, sesuatu yang semakin banyak dicuba oleh bank, bukan lagi idea yang baik kerana sesiapa sahaja yang mempunyai rakaman suara anda selama beberapa minit boleh menyamar sebagai anda.

Model ML yang besar ini sedang dilatih untuk menggabungkan ketiga-tiga langkah menjadi pensintesis pertuturan hujung-ke-hujung.

## Tetapkan pemasa

Untuk menetapkan pemasa, peranti IoT anda perlu memanggil titik akhir REST yang anda cipta menggunakan kod tanpa pelayan, kemudian menggunakan bilangan saat yang terhasil untuk menetapkan pemasa.

### Tugasan - panggil fungsi tanpa pelayan untuk mendapatkan tempoh pemasa

Ikuti panduan yang berkaitan untuk memanggil titik akhir REST daripada peranti IoT anda dan menetapkan pemasa untuk tempoh yang diperlukan:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-set-timer.md)

## Tukar teks kepada pertuturan

Perkhidmatan pertuturan yang sama, yang anda gunakan untuk menukar pertuturan kepada teks, boleh digunakan untuk menukar teks kembali kepada pertuturan. Audio ini boleh dimainkan melalui pembesar suara pada peranti IoT anda. Teks yang hendak ditukar dihantar kepada perkhidmatan pertuturan bersama-sama jenis audio yang diperlukan (seperti kadar pensampelan), lalu data binari yang mengandungi audio akan dikembalikan.

Apabila anda menghantar permintaan ini, anda menggunakannya dengan *Speech Synthesis Markup Language* (SSML), iaitu bahasa penanda berasaskan XML untuk aplikasi sintesis pertuturan. Bahasa ini bukan sahaja menentukan teks yang hendak ditukar, tetapi juga bahasa teks dan suara yang hendak digunakan. Bahasa ini malah boleh digunakan untuk menentukan kelajuan, kelantangan dan nada bagi sebahagian atau semua perkataan dalam teks.

Contohnya, SSML ini mentakrifkan permintaan untuk menukar teks "Tempoh 3 minit 5 saat anda telah ditetapkan" kepada pertuturan menggunakan suara bahasa Inggeris British yang dipanggil `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Kebanyakan sistem teks kepada pertuturan mempunyai berbilang suara untuk bahasa yang berlainan, dengan loghat yang bersesuaian, seperti suara bahasa Inggeris British dengan loghat Inggeris dan suara bahasa Inggeris New Zealand dengan loghat New Zealand.

### Tugasan - tukar teks kepada pertuturan

Ikuti panduan yang berkaitan untuk menukar teks kepada pertuturan menggunakan peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Komputer papan tunggal - Raspberry Pi](pi-text-to-speech.md)
* [Komputer papan tunggal - Peranti maya](virtual-device-text-to-speech.md)

---

## 🚀 Cabaran

SSML mempunyai cara untuk mengubah sebutan perkataan, seperti memberikan penekanan pada perkataan tertentu, menambah jeda atau mengubah nada. Cuba beberapa cara ini dengan menghantar SSML yang berbeza daripada peranti IoT anda dan membandingkan outputnya. Anda boleh membaca lebih lanjut tentang SSML, termasuk cara mengubah sebutan perkataan, dalam [Speech Synthesis Markup Language (SSML) Spesifikasi Versi 1.1 daripada konsortium World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Ulang Kaji & Pembelajaran Kendiri

* Baca lebih lanjut tentang sintesis pertuturan di [halaman sintesis pertuturan di Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Baca lebih lanjut tentang cara penjenayah menggunakan sintesis pertuturan untuk mencuri di [rencana berita BBC tentang suara palsu yang 'membantu penjenayah siber mencuri wang'](https://www.bbc.com/news/technology-48908736)
* Ketahui lebih lanjut tentang risiko yang dihadapi pelakon suara akibat versi suara mereka yang disintesis dalam [rencana Vice tentang bagaimana saman TikTok ini menyerlahkan kesan buruk AI terhadap pelakon suara](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Tugasan

[Batalkan pemasa](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->