# Memicu deteksi kualitas buah dari sensor

![Gambaran umum pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis pra-pelajaran

[Kuis pra-pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Pendahuluan

Aplikasi IoT bukan hanya satu perangkat yang menangkap data dan mengirimkannya ke cloud; lebih sering, aplikasi terdiri dari beberapa perangkat yang bekerja sama untuk menangkap data dari dunia fisik menggunakan sensor, mengambil keputusan berdasarkan data tersebut, dan berinteraksi kembali dengan dunia fisik melalui aktuator atau visualisasi.

Dalam pelajaran ini, Anda akan mempelajari lebih lanjut tentang perancangan arsitektur aplikasi IoT yang kompleks, yang menggabungkan beberapa sensor dan layanan cloud untuk menganalisis serta menyimpan data, lalu menampilkan respons melalui aktuator. Anda akan belajar merancang prototipe sistem kendali kualitas buah, termasuk menggunakan sensor jarak untuk memicu aplikasi IoT dan memahami arsitektur prototipe tersebut.

Dalam pelajaran ini, kita akan membahas:

* [Merancang arsitektur aplikasi IoT yang kompleks](#architect-complex-iot-applications)
* [Merancang sistem kendali kualitas buah](#design-a-fruit-quality-control-system)
* [Memicu pemeriksaan kualitas buah dari sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Data yang digunakan untuk pendeteksi kualitas buah](#data-used-for-a-fruit-quality-detector)
* [Menggunakan perangkat pengembang untuk menyimulasikan beberapa perangkat IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Beralih ke produksi](#moving-to-production)

> 🗑 Ini adalah pelajaran terakhir dalam proyek ini. Setelah menyelesaikan pelajaran dan tugas ini, jangan lupa membersihkan layanan cloud Anda. Anda masih memerlukan layanan tersebut untuk menyelesaikan tugas, jadi pastikan untuk menyelesaikannya terlebih dahulu.
>
> Lihat [panduan membersihkan proyek Anda](../../../clean-up.md) jika diperlukan untuk mengetahui cara melakukannya.

## Merancang arsitektur aplikasi IoT yang kompleks

Aplikasi IoT terdiri dari banyak komponen. Komponen tersebut mencakup beragam perangkat dan layanan internet.

Aplikasi IoT dapat dijelaskan sebagai *perangkat* (perangkat) yang mengirimkan data sehingga menghasilkan *wawasan*. Wawasan *ini* menghasilkan *tindakan* untuk meningkatkan bisnis atau proses. Contohnya adalah mesin (perangkat) yang mengirimkan data suhu. Data ini digunakan untuk mengevaluasi apakah mesin beroperasi sesuai harapan (wawasan). Wawasan tersebut digunakan untuk memprioritaskan jadwal pemeliharaan mesin secara proaktif (tindakan).

* Perangkat yang berbeda mengumpulkan potongan data yang berbeda.
* Layanan IoT menghasilkan wawasan dari data tersebut, terkadang dengan menambahkan data dari sumber lain.
* Wawasan ini mendorong tindakan, termasuk mengendalikan aktuator dalam perangkat atau memvisualisasikan data.

### Arsitektur referensi IoT

![Arsitektur referensi IoT](../../../../../translated_images/id/iot-reference-architecture.2278b98b55c6d4e8.webp)

Diagram di atas menunjukkan arsitektur referensi IoT.

> 🎓 Sebuah *arsitektur referensi* adalah contoh arsitektur yang dapat Anda jadikan acuan saat merancang sistem baru. Dalam hal ini, jika Anda membangun sistem IoT baru, Anda dapat mengikuti arsitektur referensi tersebut dan mengganti perangkat serta layanan dengan yang sesuai.

* **Perangkat** adalah perangkat yang mengumpulkan data dari sensor, dan mungkin berinteraksi dengan layanan edge untuk menafsirkan data tersebut, misalnya pengklasifikasi gambar untuk menafsirkan data gambar. Data dari perangkat dikirim ke layanan IoT.
* **Wawasan** diperoleh dari aplikasi tanpa server atau dari analitik yang dijalankan pada data tersimpan.
* **Tindakan** dapat berupa perintah yang dikirim ke perangkat atau visualisasi data yang membantu manusia mengambil keputusan.

![Arsitektur referensi IoT](../../../../../translated_images/id/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Diagram di atas menunjukkan beberapa komponen dan layanan yang telah dibahas dalam pelajaran sebelumnya, serta bagaimana semuanya terhubung dalam arsitektur referensi IoT.

* **Perangkat** - Anda telah menulis kode perangkat untuk menangkap data dari sensor dan menganalisis gambar menggunakan Custom Vision, baik yang berjalan di cloud maupun di perangkat edge. Data ini dikirim ke IoT Hub.
* **Wawasan** - Anda telah menggunakan Azure Functions untuk merespons pesan yang dikirim ke IoT Hub dan menyimpan data untuk dianalisis nanti di Azure Storage.
* **Tindakan** - Anda telah mengendalikan aktuator berdasarkan keputusan yang dibuat di cloud dan perintah yang dikirim ke perangkat, serta memvisualisasikan data menggunakan Azure Maps.


✅ Pikirkan perangkat IoT lain yang pernah Anda gunakan, seperti peralatan rumah pintar. Apa saja perangkat, wawasan, dan tindakan yang terlibat dalam perangkat dan perangkat lunaknya?

Pola ini dapat diperluas sesuai kebutuhan, baik dalam skala besar maupun kecil, dengan menambahkan lebih banyak perangkat dan layanan.

### Data dan keamanan

Saat menentukan arsitektur sistem, Anda harus terus mempertimbangkan data dan keamanan.

* Data apa yang dikirim dan diterima perangkat Anda?
* Bagaimana data tersebut sebaiknya diamankan dan dilindungi?
* Bagaimana akses ke perangkat dan layanan cloud sebaiknya dikendalikan?

✅ Pikirkan keamanan data dari perangkat IoT yang Anda miliki. Seberapa banyak data tersebut bersifat pribadi dan harus dijaga kerahasiaannya, baik saat dikirim maupun disimpan? Data apa yang sebaiknya tidak disimpan?

## Merancang sistem kendali kualitas buah

Sekarang, mari terapkan gagasan tentang perangkat, wawasan, dan tindakan ini pada pendeteksi kualitas buah kita untuk merancang aplikasi menyeluruh yang lebih besar.

Bayangkan Anda mendapat tugas membuat pendeteksi kualitas buah untuk digunakan di pabrik pengolahan. Buah bergerak di atas sistem ban berjalan. Saat ini, karyawan menghabiskan waktu untuk memeriksa buah dengan tangan dan menyingkirkan buah yang belum matang saat buah itu tiba. Untuk mengurangi biaya, pemilik pabrik menginginkan sistem otomatis.

✅ Salah satu tren seiring meningkatnya penggunaan IoT (dan teknologi secara umum) adalah pekerjaan manual yang digantikan oleh mesin. Lakukan riset: Berapa banyak pekerjaan yang diperkirakan akan hilang akibat IoT? Berapa banyak pekerjaan baru yang akan tercipta untuk membuat perangkat IoT?

Anda perlu membangun sistem yang mendeteksi buah saat tiba di ban berjalan, lalu memotretnya dan memeriksanya menggunakan model AI yang berjalan di edge. Hasilnya kemudian dikirim ke cloud untuk disimpan. Jika buah belum matang, notifikasi akan diberikan agar buah tersebut dapat disingkirkan.

|   |   |
| - | - |
| **Perangkat** | Pendeteksi buah yang tiba di ban berjalan<br>Kamera untuk memotret dan mengklasifikasikan buah<br>Perangkat edge yang menjalankan pengklasifikasi<br>Perangkat untuk memberi tahu bahwa ada buah yang belum matang |
| **Wawasan** | Memutuskan untuk memeriksa kematangan buah<br>Menyimpan hasil klasifikasi tingkat kematangan<br>Menentukan apakah perlu memberi peringatan tentang buah yang belum matang |
| **Tindakan** | Mengirim perintah ke perangkat untuk memotret buah dan memeriksanya dengan pengklasifikasi gambar<br>Mengirim perintah ke perangkat untuk memberi tahu bahwa buah belum matang |

### Membuat prototipe aplikasi

![Arsitektur referensi IoT untuk pemeriksaan kualitas buah](../../../../../translated_images/id/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Diagram di atas menunjukkan arsitektur referensi untuk aplikasi prototipe ini.

* Perangkat IoT dengan sensor jarak mendeteksi kedatangan buah. Perangkat ini mengirim pesan ke cloud untuk memberi tahu bahwa buah telah terdeteksi.
* Aplikasi tanpa server di cloud mengirim perintah ke perangkat lain untuk mengambil foto dan mengklasifikasikan gambar.
* Perangkat IoT dengan kamera mengambil gambar dan mengirimkannya ke pengklasifikasi gambar yang berjalan di edge. Hasilnya kemudian dikirim ke cloud.
* Aplikasi tanpa server di cloud menyimpan informasi ini untuk dianalisis nanti guna mengetahui persentase buah yang belum matang. Jika buah belum matang, aplikasi mengirim perintah ke perangkat IoT lain untuk memberi tahu pekerja pabrik melalui LED.

> 💁 Seluruh aplikasi IoT ini dapat diterapkan pada satu perangkat, dengan semua logika untuk memulai klasifikasi gambar dan mengendalikan LED terpasang di dalamnya. IoT Hub dapat digunakan hanya untuk melacak jumlah buah yang belum matang yang terdeteksi dan mengonfigurasi perangkat. Dalam pelajaran ini, aplikasi diperluas untuk mendemonstrasikan konsep aplikasi IoT berskala besar.

Untuk prototipe ini, Anda akan menerapkan semuanya pada satu perangkat. Jika menggunakan mikrokontroler, Anda akan memakai perangkat edge terpisah untuk menjalankan pengklasifikasi gambar. Anda sudah mempelajari sebagian besar hal yang diperlukan untuk membuatnya.

## Memicu pemeriksaan kualitas buah dari sensor

Perangkat IoT memerlukan semacam pemicu untuk menunjukkan kapan buah siap diklasifikasikan. Salah satu pemicunya adalah mengukur kapan buah berada di posisi yang tepat pada ban berjalan dengan mengukur jaraknya dari sensor.

![Sensor jarak memancarkan sinar laser ke benda seperti pisang dan mengukur waktu hingga sinar tersebut dipantulkan kembali](../../../../../translated_images/id/proximity-sensor.f5cd752c77fb62fe.webp)

Sensor jarak dapat digunakan untuk mengukur jarak antara sensor dan benda. Biasanya sensor memancarkan berkas radiasi elektromagnetik seperti sinar laser atau cahaya inframerah, lalu mendeteksi radiasi yang dipantulkan oleh benda. Waktu antara pemancaran sinar laser dan pantulan sinyal dapat digunakan untuk menghitung jarak benda dari sensor.

> 💁 Anda mungkin pernah menggunakan sensor jarak tanpa menyadarinya. Sebagian besar ponsel cerdas akan mematikan layar saat didekatkan ke telinga agar daun telinga tidak sengaja mengakhiri panggilan. Fitur ini bekerja dengan sensor jarak yang mendeteksi benda di dekat layar selama panggilan dan menonaktifkan kemampuan sentuh hingga ponsel berada pada jarak tertentu.

### Tugas - memicu deteksi kualitas buah menggunakan sensor jarak

Ikuti panduan yang sesuai untuk menggunakan sensor jarak pada perangkat IoT Anda guna mendeteksi benda:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Komputer papan tunggal - Raspberry Pi](pi-proximity.md)
* [Komputer papan tunggal - perangkat virtual](virtual-device-proximity.md)

## Data yang digunakan untuk pendeteksi kualitas buah

Prototipe pendeteksi buah memiliki beberapa komponen yang saling berkomunikasi.

![Komponen-komponen yang saling berkomunikasi](../../../../../translated_images/id/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Sensor jarak yang mengukur jarak ke buah dan mengirimkan hasilnya ke IoT Hub
* Perintah dari IoT Hub ke perangkat kamera untuk mengendalikan kamera
* Hasil klasifikasi gambar yang dikirim ke IoT Hub
* Perintah dari IoT Hub ke perangkat dengan LED untuk mengendalikan LED sebagai peringatan bahwa buah belum matang

Sebaiknya tentukan struktur pesan-pesan ini sejak awal, sebelum Anda mengembangkan aplikasi.

> 💁 Hampir setiap pengembang berpengalaman pernah menghabiskan waktu berjam-jam, berhari-hari, atau bahkan berminggu-minggu untuk mencari bug yang disebabkan oleh perbedaan antara data yang dikirim dan data yang diharapkan.

Misalnya - jika Anda mengirim informasi suhu, bagaimana Anda menentukan format JSON-nya? Anda dapat memiliki bidang bernama `temperature`atau menggunakan singkatan umum `temp`.

```json
{
    "temperature": 20.7
}
```

dibandingkan dengan:

```json
{
    "temp": 20.7
}
```

Anda juga harus mempertimbangkan satuan - apakah suhu dinyatakan dalam °C atau °F? Jika Anda mengukur suhu menggunakan perangkat konsumen dan satuan tampilannya diubah, Anda harus memastikan satuan yang dikirim ke cloud tetap konsisten.

✅ Cari tahu: Bagaimana masalah satuan menyebabkan $125 juta Mars Climate Orbiter jatuh?

Pikirkan data yang dikirim untuk pendeteksi kualitas buah. Bagaimana Anda akan menentukan format setiap pesan? Di mana Anda akan menganalisis data dan memutuskan data apa yang akan dikirim?

Misalnya - memicu klasifikasi gambar menggunakan sensor jarak. Perangkat IoT mengukur jarak, tetapi di mana keputusan dibuat? Apakah perangkat memutuskan bahwa buah sudah cukup dekat lalu mengirim pesan untuk meminta IoT Hub memicu klasifikasi? Atau perangkat mengirim pengukuran jarak dan membiarkan IoT Hub mengambil keputusan?

Jawaban atas pertanyaan seperti ini adalah - tergantung. Setiap kasus penggunaan berbeda. Karena itu, sebagai pengembang IoT, Anda perlu memahami sistem yang sedang dibangun, cara penggunaannya, dan data yang dideteksi.

* Jika keputusan dibuat oleh IoT Hub, Anda perlu mengirim beberapa pengukuran jarak.
* Jika Anda mengirim terlalu banyak pesan, biaya IoT Hub dan jumlah bandwidth yang dibutuhkan perangkat IoT Anda akan meningkat (terutama di pabrik dengan jutaan perangkat). Hal ini juga dapat memperlambat perangkat Anda.
* Jika keputusan dibuat pada perangkat, Anda perlu menyediakan cara untuk mengonfigurasi perangkat agar dapat menyetel mesin dengan tepat.

## Menggunakan perangkat pengembang untuk menyimulasikan beberapa perangkat IoT

Untuk membuat prototipe, Anda memerlukan kit pengembangan IoT agar dapat berfungsi seperti beberapa perangkat, mengirim telemetri dan merespons perintah.

### Menyimulasikan beberapa perangkat IoT di Raspberry Pi atau perangkat keras IoT virtual

Saat menggunakan komputer papan tunggal seperti Raspberry Pi, Anda dapat menjalankan beberapa aplikasi sekaligus. Artinya, Anda dapat menyimulasikan beberapa perangkat IoT dengan membuat beberapa aplikasi, satu untuk setiap 'perangkat IoT'. Misalnya, Anda dapat menerapkan setiap perangkat sebagai file Python terpisah dan menjalankannya di sesi terminal yang berbeda.

> 💁 Perlu diketahui bahwa beberapa perangkat keras tidak akan berfungsi jika diakses oleh beberapa aplikasi yang berjalan secara bersamaan.

### Menyimulasikan beberapa perangkat di mikrokontroler

Mikrokontroler lebih sulit digunakan untuk menyimulasikan beberapa perangkat. Berbeda dengan komputer papan tunggal, mikrokontroler tidak dapat menjalankan beberapa aplikasi sekaligus. Anda harus menyertakan semua logika untuk setiap perangkat IoT terpisah dalam satu aplikasi.

Beberapa saran untuk mempermudah proses ini:

* Buat satu kelas atau lebih untuk setiap perangkat IoT—misalnya kelas yang disebut `DistanceSensor`, `ClassifierCamera`, `LEDController`. Masing-masing dapat memiliki `setup` dan `loop` metode yang dipanggil oleh fungsi utama `setup` dan `loop` fungsi.
* Tangani perintah di satu tempat, lalu arahkan perintah tersebut ke kelas perangkat yang sesuai sesuai kebutuhan.
* Dalam fungsi utama `loop` , Anda perlu mempertimbangkan waktu untuk setiap perangkat yang berbeda. Misalnya, jika Anda memiliki satu kelas perangkat yang perlu memproses setiap 10 detik dan kelas perangkat lainnya yang perlu memproses setiap 1 detik, maka dalam fungsi utama `loop` pemanggilan `loop` memicu kode terkait untuk perangkat yang perlu memproses setiap detik. Gunakan penghitung untuk menghitung setiap perulangan, lalu proses perangkat lainnya saat penghitung mencapai 10 (kemudian atur ulang penghitung).

## Beralih ke produksi

Prototipe akan menjadi dasar sistem produksi akhir. Beberapa perbedaan saat beralih ke produksi antara lain:

* Komponen yang tangguh — menggunakan perangkat keras yang dirancang agar tahan terhadap gangguan, panas, getaran, dan tekanan di pabrik.
* Menggunakan komunikasi internal — beberapa komponen akan berkomunikasi secara langsung sehingga tidak perlu melewati cloud, dan hanya mengirimkan data ke cloud untuk disimpan. Cara penerapannya bergantung pada pengaturan pabrik, baik melalui komunikasi langsung maupun dengan menjalankan sebagian layanan IoT di edge menggunakan perangkat gateway.
* Opsi konfigurasi — setiap pabrik dan kasus penggunaan berbeda, sehingga perangkat keras perlu dapat dikonfigurasi. Misalnya, sensor jarak mungkin perlu mendeteksi buah yang berbeda pada jarak yang berbeda. Alih-alih menetapkan jarak pemicu klasifikasi secara permanen di dalam kode, Anda sebaiknya membuatnya dapat dikonfigurasi melalui cloud, misalnya dengan menggunakan device twin.
* Pengeluaran buah secara otomatis — alih-alih menggunakan LED untuk memberi tahu bahwa buah belum matang, perangkat otomatis akan mengeluarkannya.

✅ Lakukan riset: Dalam hal apa lagi perangkat produksi akan berbeda dari kit pengembang?

---

## 🚀 Tantangan

Dalam pelajaran ini, Anda telah mempelajari beberapa konsep yang perlu diketahui untuk merancang arsitektur sistem IoT. Ingat kembali proyek-proyek sebelumnya. Bagaimana proyek-proyek tersebut sesuai dengan arsitektur referensi yang ditampilkan di atas?

Pilih salah satu proyek sejauh ini dan pikirkan rancangan solusi yang lebih rumit, yang menggabungkan beberapa kemampuan di luar yang dibahas dalam proyek-proyek tersebut. Gambarlah arsitekturnya dan pikirkan semua perangkat serta layanan yang akan Anda perlukan.

Contohnya — perangkat pelacak kendaraan yang menggabungkan GPS dengan sensor untuk memantau hal-hal seperti suhu di truk berpendingin, waktu mesin menyala dan mati, serta identitas pengemudi. Perangkat apa saja yang terlibat, layanan apa saja yang terlibat, data apa yang dikirimkan, serta apa saja pertimbangan keamanan dan privasinya?

## Kuis setelah kuliah

[Kuis setelah kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Tinjauan & Belajar Mandiri

* Baca lebih lanjut tentang arsitektur IoT di [dokumentasi arsitektur referensi Azure IoT di Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Baca lebih lanjut tentang device twin di [dokumentasi memahami dan menggunakan device twin di IoT Hub di Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Baca tentang OPC-UA, protokol komunikasi mesin-ke-mesin yang digunakan dalam otomasi industri, di [halaman OPC-UA di Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Tugas

[Buat pendeteksi kualitas buah](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->