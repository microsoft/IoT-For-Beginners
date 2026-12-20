# Atur timer dan berikan umpan balik lisan

![Gambaran umum pelajaran dalam bentuk sketchnote](../../../../../translated_images/id/lesson-23.f38483e1d4df4828.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Pendahuluan

Asisten pintar bukanlah perangkat komunikasi satu arah. Anda berbicara kepada mereka, lalu mereka merespons:

"Alexa, atur timer selama 3 menit"

"Baik, timer Anda telah diatur selama 3 menit"

Dalam 2 pelajaran terakhir, Anda telah mempelajari cara mengambil ucapan dan mengubahnya menjadi teks, lalu mengekstrak permintaan untuk mengatur timer dari teks tersebut. Dalam pelajaran ini, Anda akan mempelajari cara mengatur timer pada perangkat IoT, merespons pengguna dengan ucapan yang mengonfirmasi timer mereka, dan memberi tahu mereka saat timer selesai.

Dalam pelajaran ini kita akan membahas:

* [Teks ke ucapan](#text-to-speech)
* [Atur timer](#set-the-timer)
* [Ubah teks menjadi ucapan](#convert-text-to-speech)

## Teks ke ucapan

Teks ke ucapan, sesuai namanya, adalah proses mengubah teks menjadi audio yang memuat teks tersebut sebagai kata-kata yang diucapkan. Prinsip dasarnya adalah memecah kata-kata dalam teks menjadi bunyi-bunyi penyusunnya (yang dikenal sebagai fonem), lalu menyambungkan audio untuk bunyi-bunyi tersebut, baik dengan menggunakan audio yang telah direkam sebelumnya maupun audio yang dihasilkan oleh model AI.

![Tiga tahap dalam sistem teks ke ucapan yang umum](../../../../../translated_images/id/tts-overview.193843cf3f5ee09f.webp)

Sistem teks ke ucapan biasanya memiliki 3 tahap:

* Analisis teks
* Analisis linguistik
* Pembuatan bentuk gelombang

### Analisis teks

Analisis teks mencakup pengambilan teks yang diberikan dan mengubahnya menjadi kata-kata yang dapat digunakan untuk menghasilkan ucapan. Misalnya, jika Anda mengubah "Hello world", tidak diperlukan analisis teks; kedua kata tersebut dapat diubah menjadi ucapan. Namun, jika teksnya "1234", angka ini mungkin perlu diubah menjadi kata-kata "One thousand, two hundred thirty four" atau "One, two, three, four", bergantung pada konteksnya. Untuk "I have 1234 apples", bentuknya adalah "One thousand, two hundred thirty four", tetapi untuk "The child counted 1234", bentuknya adalah "One, two, three, four".

Kata-kata yang dihasilkan berbeda bukan hanya menurut bahasa, tetapi juga menurut lokal bahasa tersebut. Misalnya, dalam bahasa Inggris Amerika, 120 adalah "One hundred twenty", sedangkan dalam bahasa Inggris Britania, bentuknya "One hundred and twenty", dengan penggunaan "and" setelah ratusan.

✅ Beberapa contoh lain yang memerlukan analisis teks adalah "in" sebagai bentuk singkat dari inch, serta "st" sebagai bentuk singkat dari saint dan street. Dapatkah Anda memikirkan contoh lain dalam bahasa Anda yang kata-katanya memiliki makna ambigu tanpa konteks?

Setelah kata-katanya ditentukan, kata-kata tersebut dikirim untuk dianalisis secara linguistik.

### Analisis linguistik

Analisis linguistik memecah kata-kata menjadi fonem. Fonem tidak hanya ditentukan oleh huruf yang digunakan, tetapi juga oleh huruf-huruf lain dalam kata tersebut. Misalnya, dalam bahasa Inggris, bunyi 'a' pada 'car' berbeda dengan bunyi 'a' pada 'care'. Bahasa Inggris memiliki 44 fonem berbeda untuk 26 huruf dalam alfabet; beberapa fonem digunakan oleh huruf yang berbeda, seperti fonem yang sama pada awal kata 'circle' dan 'serpent'.

✅ Lakukan riset: Apa saja fonem dalam bahasa Anda?

Setelah kata-kata diubah menjadi fonem, fonem tersebut memerlukan data tambahan untuk mendukung intonasi, yaitu penyesuaian nada atau durasi sesuai konteks. Salah satu contohnya adalah kenaikan nada dalam bahasa Inggris yang dapat mengubah kalimat menjadi pertanyaan; nada yang lebih tinggi pada kata terakhir menandakan pertanyaan.

Misalnya, kalimat "You have an apple" adalah pernyataan bahwa Anda memiliki sebuah apel. Jika nada naik di bagian akhir, meningkat pada kata apple, kalimat itu berubah menjadi pertanyaan "You have an apple?", yang menanyakan apakah Anda memiliki sebuah apel. Analisis linguistik perlu menggunakan tanda tanya di bagian akhir untuk menentukan bahwa nada harus dinaikkan.

Setelah fonem dihasilkan, fonem tersebut dapat dikirim untuk pembuatan bentuk gelombang guna menghasilkan keluaran audio.

### Pembuatan bentuk gelombang

Sistem teks ke ucapan elektronik pertama menggunakan satu rekaman audio untuk setiap fonem, sehingga menghasilkan suara yang sangat monoton dan terdengar seperti robot. Analisis linguistik menghasilkan fonem, yang kemudian dimuat dari basis data bunyi dan disambungkan untuk membuat audio.

✅ Lakukan riset: Temukan beberapa rekaman audio dari sistem sintesis ucapan awal. Bandingkan dengan sintesis ucapan modern, seperti yang digunakan pada asisten pintar.

Pembuatan bentuk gelombang yang lebih modern menggunakan model ML yang dibangun dengan pembelajaran mendalam (jaringan saraf yang sangat besar dan bekerja dengan cara yang mirip dengan neuron di otak) untuk menghasilkan suara yang lebih alami dan sulit dibedakan dari suara manusia.

> 💁 Beberapa model ML ini dapat dilatih ulang menggunakan pembelajaran transfer agar terdengar seperti orang sungguhan. Artinya, menggunakan suara sebagai sistem keamanan bukan lagi ide yang baik—sesuatu yang semakin banyak dicoba oleh bank—karena siapa pun yang memiliki rekaman suara Anda selama beberapa menit dapat menyamar sebagai Anda.

Model ML besar ini sedang dilatih untuk menggabungkan ketiga langkah tersebut menjadi sistem sintesis ucapan menyeluruh.

## Atur timer

Untuk mengatur timer, perangkat IoT Anda perlu memanggil endpoint REST yang Anda buat menggunakan kode tanpa server, lalu menggunakan jumlah detik yang dihasilkan untuk mengatur timer.

### Tugas - panggil fungsi tanpa server untuk mendapatkan durasi timer

Ikuti panduan yang sesuai untuk memanggil endpoint REST dari perangkat IoT Anda dan mengatur timer selama waktu yang diperlukan:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-set-timer.md)

## Ubah teks menjadi ucapan

Layanan ucapan yang sama dengan yang Anda gunakan untuk mengubah ucapan menjadi teks dapat digunakan untuk mengubah teks kembali menjadi ucapan, yang kemudian dapat diputar melalui pengeras suara pada perangkat IoT Anda. Teks yang akan diubah dikirim ke layanan ucapan bersama dengan jenis audio yang diperlukan (seperti laju sampel), lalu data biner yang berisi audio dikembalikan.

Saat mengirim permintaan ini, Anda mengirimkannya menggunakan *Speech Synthesis Markup Language* (SSML), yaitu bahasa markup berbasis XML untuk aplikasi sintesis ucapan. Bahasa ini menentukan bukan hanya teks yang akan diubah, tetapi juga bahasa teks dan suara yang akan digunakan, serta bahkan dapat digunakan untuk menentukan kecepatan, volume, dan nada untuk sebagian atau seluruh kata dalam teks.

Sebagai contoh, SSML ini mendefinisikan permintaan untuk mengubah teks "Your 3 minute 5 second time has been set" menjadi ucapan menggunakan suara bahasa Inggris Britania bernama `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Sebagian besar sistem teks ke ucapan memiliki beragam suara untuk berbagai bahasa, dengan aksen yang sesuai, seperti suara bahasa Inggris Britania dengan aksen Inggris dan suara bahasa Inggris Selandia Baru dengan aksen Selandia Baru.

### Tugas - ubah teks menjadi ucapan

Ikuti panduan yang sesuai untuk mengubah teks menjadi ucapan menggunakan perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Komputer papan tunggal - Raspberry Pi](pi-text-to-speech.md)
* [Komputer papan tunggal - perangkat virtual](virtual-device-text-to-speech.md)

---

## 🚀 Tantangan

SSML menyediakan cara untuk mengubah cara kata-kata diucapkan, seperti memberi penekanan pada kata tertentu, menambahkan jeda, atau mengubah nada. Cobalah beberapa cara ini dengan mengirimkan SSML yang berbeda dari perangkat IoT Anda dan membandingkan hasilnya. Anda dapat membaca lebih lanjut tentang SSML, termasuk cara mengubah cara kata-kata diucapkan, dalam [Speech Synthesis Markup Language (SSML) Spesifikasi Versi 1.1 dari konsorsium World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Tinjauan & Belajar Mandiri

* Baca lebih lanjut tentang sintesis ucapan di [halaman sintesis ucapan di Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Baca lebih lanjut tentang cara penjahat menggunakan sintesis ucapan untuk mencuri di [berita BBC tentang suara palsu yang 'membantu penjahat siber mencuri uang'](https://www.bbc.com/news/technology-48908736)
* Pelajari lebih lanjut tentang risiko yang dihadapi pengisi suara akibat versi suara mereka yang disintesis dalam [artikel Vice tentang bagaimana gugatan TikTok ini menyoroti dampak buruk AI terhadap pengisi suara](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Tugas

[Batalkan timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->