# Cetuskan pengesanan kualiti buah daripada penderia

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Pengenalan

Aplikasi IoT bukan sekadar satu peranti yang merakam data dan menghantarnya ke awan; lazimnya, beberapa peranti bekerja bersama-sama untuk mengumpulkan data daripada dunia fizikal menggunakan penderia, membuat keputusan berdasarkan data tersebut dan berinteraksi semula dengan dunia fizikal melalui penggerak atau visualisasi.

Dalam pelajaran ini, anda akan mempelajari lebih lanjut tentang seni bina aplikasi IoT yang kompleks, termasuk penggunaan berbilang penderia dan berbilang perkhidmatan awan untuk menganalisis serta menyimpan data, dan cara menunjukkan respons melalui penggerak. Anda akan mempelajari cara mereka bentuk prototaip sistem kawalan kualiti buah, termasuk menggunakan penderia jarak untuk mencetuskan aplikasi IoT dan memahami seni bina prototaip ini.

Dalam pelajaran ini, kita akan membincangkan:

* [Mereka bentuk seni bina aplikasi IoT yang kompleks](#architect-complex-iot-applications)
* [Mereka bentuk sistem kawalan kualiti buah](#design-a-fruit-quality-control-system)
* [Mencetuskan pemeriksaan kualiti buah daripada penderia](#trigger-fruit-quality-checking-from-a-sensor)
* [Data yang digunakan untuk pengesan kualiti buah](#data-used-for-a-fruit-quality-detector)
* [Menggunakan peranti pembangun untuk mensimulasikan berbilang peranti IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Beralih ke pengeluaran](#moving-to-production)

> 🗑 Ini ialah pelajaran terakhir dalam projek ini. Jadi, selepas melengkapkan pelajaran ini dan tugasan, jangan lupa untuk membersihkan perkhidmatan awan anda. Anda memerlukan perkhidmatan tersebut untuk melengkapkan tugasan, jadi pastikan anda menyelesaikannya terlebih dahulu.
>
> Rujuk [panduan membersihkan projek anda](../../../clean-up.md) jika perlu untuk mendapatkan arahan tentang cara melakukannya.

## Mereka bentuk seni bina aplikasi IoT yang kompleks

Aplikasi IoT terdiri daripada banyak komponen. Ini merangkumi pelbagai jenis perkara dan pelbagai perkhidmatan internet.

Aplikasi IoT boleh dihuraikan sebagai *benda* (peranti) yang menghantar data untuk menghasilkan *wawasan*. Wawasan ini *wawasan* menghasilkan *tindakan* untuk menambah baik perniagaan atau proses. Contohnya, enjin (benda itu) menghantar data suhu. Data ini digunakan untuk menilai sama ada enjin berfungsi seperti yang dijangkakan (wawasan itu). Wawasan ini digunakan untuk mengutamakan jadual penyelenggaraan enjin secara proaktif (tindakan itu).

* Benda yang berbeza mengumpulkan cebisan data yang berbeza.
* Perkhidmatan IoT memberikan wawasan berdasarkan data tersebut, kadangkala dengan menambah data daripada sumber tambahan.
* Wawasan ini mendorong tindakan, termasuk mengawal penggerak dalam peranti atau memvisualisasikan data.

### Seni bina IoT rujukan

![Seni bina IoT rujukan](../../../../../translated_images/ms/iot-reference-architecture.2278b98b55c6d4e8.webp)

Rajah di atas menunjukkan seni bina IoT rujukan.

> 🎓 Seni bina *rujukan* ialah contoh seni bina yang boleh anda jadikan rujukan semasa mereka bentuk sistem baharu. Dalam hal ini, jika anda membina sistem IoT baharu, anda boleh mengikuti seni bina rujukan ini dan menggantikan peranti serta perkhidmatan dengan pilihan anda sendiri jika sesuai.

* **Benda** ialah peranti yang mengumpulkan data daripada penderia, dan mungkin berinteraksi dengan perkhidmatan pinggir untuk mentafsir data tersebut, seperti pengelas imej untuk mentafsir data imej. Data daripada peranti dihantar ke perkhidmatan IoT.
* **Wawasan** diperoleh daripada aplikasi tanpa pelayan atau analitik yang dijalankan pada data tersimpan.
* **Tindakan** boleh berupa arahan yang dihantar kepada peranti atau visualisasi data yang membolehkan manusia membuat keputusan.

![Seni bina IoT rujukan](../../../../../translated_images/ms/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Rajah di atas menunjukkan beberapa komponen dan perkhidmatan yang telah dibincangkan dalam pelajaran setakat ini serta cara komponen dan perkhidmatan itu dihubungkan dalam seni bina IoT rujukan.

* **Benda** - anda telah menulis kod peranti untuk mengumpulkan data daripada penderia dan menganalisis imej menggunakan Custom Vision yang dijalankan dalam awan dan pada peranti pinggir. Data ini dihantar ke IoT Hub.
* **Wawasan** - anda telah menggunakan Azure Functions untuk memberikan respons kepada mesej yang dihantar ke IoT Hub, dan menyimpan data untuk analisis kemudian dalam Azure Storage.
* **Tindakan** - anda telah mengawal penggerak berdasarkan keputusan yang dibuat dalam awan dan arahan yang dihantar kepada peranti, serta memvisualisasikan data menggunakan Azure Maps.


✅ Fikirkan tentang peranti IoT lain yang pernah anda gunakan, seperti perkakas rumah pintar. Apakah benda, wawasan dan tindakan yang terlibat dalam peranti itu dan perisiannya?

Corak ini boleh diskalakan mengikut keperluan, sama ada besar atau kecil, dengan menambah lebih banyak peranti dan perkhidmatan.

### Data dan keselamatan

Semasa menentukan seni bina sistem anda, anda perlu sentiasa mempertimbangkan data dan keselamatan.

* Apakah data yang dihantar dan diterima oleh peranti anda?
* Bagaimanakah data itu patut dilindungi dan dijaga?
* Bagaimanakah akses kepada peranti dan perkhidmatan awan patut dikawal?

✅ Fikirkan tentang keselamatan data bagi mana-mana peranti IoT yang anda miliki. Berapa banyak data itu bersifat peribadi dan patut dirahsiakan, sama ada semasa dihantar atau disimpan? Data apakah yang tidak patut disimpan?

## Mereka bentuk sistem kawalan kualiti buah

Sekarang, mari kita gunakan idea tentang benda, wawasan dan tindakan ini pada pengesan kualiti buah kita untuk mereka bentuk aplikasi hujung ke hujung yang lebih besar.

Bayangkan anda ditugaskan untuk membina pengesan kualiti buah yang akan digunakan di kilang pemprosesan. Buah bergerak di atas sistem tali sawat, dan pekerja kini meluangkan masa memeriksa buah dengan tangan serta mengasingkan buah yang belum masak apabila buah itu tiba. Untuk mengurangkan kos, pemilik kilang mahukan sistem automatik.

✅ Salah satu trend yang muncul seiring dengan peningkatan IoT (dan teknologi secara umum) ialah pekerjaan manual digantikan oleh mesin. Buat kajian: Berapa banyak pekerjaan dianggarkan akan hilang akibat IoT? Berapa banyak pekerjaan baharu akan diwujudkan untuk membina peranti IoT?

Anda perlu membina sistem yang mengesan buah sebaik sahaja buah tiba di atas tali sawat, kemudian mengambil gambarnya dan memeriksanya menggunakan model AI yang dijalankan pada peranti pinggir. Hasilnya kemudian dihantar ke awan untuk disimpan, dan jika buah itu belum masak, pemberitahuan akan diberikan supaya buah tersebut boleh diasingkan.

|   |   |
| - | - |
| **Benda** | Pengesan buah yang tiba di atas tali sawat<br>Kamera untuk mengambil gambar dan mengelaskan buah<br>Peranti pinggir yang menjalankan pengelas<br>Peranti untuk memberikan pemberitahuan tentang buah yang belum masak |
| **Wawasan** | Memutuskan untuk memeriksa tahap kemasakan buah<br>Menyimpan hasil pengelasan tahap kemasakan<br>Menentukan sama ada amaran tentang buah yang belum masak perlu diberikan |
| **Tindakan** | Menghantar arahan kepada peranti untuk mengambil gambar buah dan memeriksanya menggunakan pengelas imej<br>Menghantar arahan kepada peranti untuk memberikan amaran bahawa buah itu belum masak |

### Membuat prototaip aplikasi anda

![Seni bina IoT rujukan untuk pemeriksaan kualiti buah](../../../../../translated_images/ms/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Rajah di atas menunjukkan seni bina rujukan untuk aplikasi prototaip ini.

* Peranti IoT dengan penderia jarak mengesan ketibaan buah. Peranti ini menghantar mesej ke awan untuk memaklumkan bahawa buah telah dikesan.
* Aplikasi tanpa pelayan dalam awan menghantar arahan kepada peranti lain untuk mengambil gambar dan mengelaskan imej tersebut.
* Peranti IoT dengan kamera mengambil gambar dan menghantarnya kepada pengelas imej yang dijalankan pada peranti pinggir. Hasilnya kemudian dihantar ke awan.
* Aplikasi tanpa pelayan dalam awan menyimpan maklumat ini untuk dianalisis kemudian bagi mengetahui peratusan buah yang belum masak. Jika buah belum masak, aplikasi itu menghantar arahan kepada peranti IoT lain untuk memaklumkan pekerja kilang melalui LED bahawa terdapat buah yang belum masak.

> 💁 Seluruh aplikasi IoT ini boleh dilaksanakan pada satu peranti sahaja, dengan semua logik untuk memulakan pengelasan imej dan mengawal LED terbina di dalamnya. Aplikasi ini boleh menggunakan IoT Hub hanya untuk menjejaki bilangan buah belum masak yang dikesan dan mengkonfigurasi peranti. Dalam pelajaran ini, aplikasi tersebut dikembangkan untuk menunjukkan konsep aplikasi IoT berskala besar.

Untuk prototaip ini, anda akan melaksanakan semua fungsi pada satu peranti. Jika anda menggunakan mikropengawal, anda akan menggunakan peranti pinggir yang berasingan untuk menjalankan pengelas imej. Anda telah pun mempelajari kebanyakan perkara yang diperlukan untuk membina sistem ini.

## Mencetuskan pemeriksaan kualiti buah daripada penderia

Peranti IoT memerlukan sejenis pencetus untuk menunjukkan apabila buah sedia dikelaskan. Salah satu cara untuk mencetuskannya ialah mengukur jarak ke penderia bagi menentukan apabila buah berada di lokasi yang betul pada tali sawat.

![Penderia jarak memancarkan pancaran laser ke objek seperti pisang dan mengukur tempoh masa sehingga pancaran itu dipantulkan semula](../../../../../translated_images/ms/proximity-sensor.f5cd752c77fb62fe.webp)

Penderia jarak boleh digunakan untuk mengukur jarak antara penderia dengan objek. Biasanya, penderia ini memancarkan pancaran sinaran elektromagnet seperti pancaran laser atau cahaya inframerah, kemudian mengesan sinaran yang dipantulkan daripada objek. Tempoh masa antara pancaran laser dihantar dengan isyarat dipantulkan semula boleh digunakan untuk mengira jarak ke penderia.

> 💁 Anda mungkin pernah menggunakan penderia jarak tanpa menyedarinya. Kebanyakan telefon pintar akan mematikan skrin apabila anda mendekatkannya ke telinga supaya cuping telinga anda tidak menamatkan panggilan secara tidak sengaja. Fungsi ini menggunakan penderia jarak yang mengesan objek berhampiran skrin semasa panggilan dan menyahdayakan fungsi sentuh sehingga telefon berada pada jarak tertentu.

### Tugasan - cetuskan pengesanan kualiti buah menggunakan penderia jarak

Ikuti panduan yang berkaitan untuk menggunakan penderia jarak bagi mengesan objek dengan peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Komputer papan tunggal - Raspberry Pi](pi-proximity.md)
* [Komputer papan tunggal - peranti maya](virtual-device-proximity.md)

## Data yang digunakan untuk pengesan kualiti buah

Pengesan buah prototaip ini mempunyai beberapa komponen yang saling berkomunikasi.

![Komponen yang saling berkomunikasi](../../../../../translated_images/ms/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Penderia jarak yang mengukur jarak ke buah dan menghantar maklumat ini ke IoT Hub
* Arahan untuk mengawal kamera yang dihantar daripada IoT Hub ke peranti kamera
* Hasil pengelasan imej yang dihantar ke IoT Hub
* Arahan untuk mengawal LED bagi memberikan amaran apabila buah belum masak, yang dihantar daripada IoT Hub ke peranti dengan LED

Sebaiknya, tentukan struktur mesej ini terlebih dahulu sebelum anda membina aplikasi.

> 💁 Hampir setiap pembangun berpengalaman pernah menghabiskan masa berjam-jam, berhari-hari malah berminggu-minggu untuk mencari pepijat yang berpunca daripada perbezaan antara data yang dihantar dengan data yang dijangkakan.

Contohnya, jika anda menghantar maklumat suhu, bagaimanakah anda akan mentakrifkan JSON? Anda boleh mempunyai medan bernama `temperature`, atau menggunakan singkatan lazim `temp`.

```json
{
    "temperature": 20.7
}
```

berbanding dengan:

```json
{
    "temp": 20.7
}
```

Anda juga perlu mempertimbangkan unit - adakah suhu dalam °C atau °F? Jika anda mengukur suhu menggunakan peranti pengguna dan unit paparan ditukar, anda perlu memastikan unit yang dihantar ke awan kekal konsisten.

✅ Buat kajian: Bagaimanakah masalah unit menyebabkan $125 million Mars Climate Orbiter terhempas?

Fikirkan tentang data yang dihantar untuk pengesan kualiti buah. Bagaimanakah anda akan mentakrifkan setiap mesej? Di manakah anda akan menganalisis data dan membuat keputusan tentang data yang perlu dihantar?

Contohnya, mencetuskan pengelasan imej menggunakan penderia jarak. Peranti IoT mengukur jarak, tetapi di manakah keputusan dibuat? Adakah peranti menentukan bahawa buah sudah cukup dekat lalu menghantar mesej untuk meminta IoT Hub mencetuskan pengelasan? Atau adakah peranti menghantar ukuran jarak dan membiarkan IoT Hub membuat keputusan?

Jawapan kepada soalan seperti ini ialah - bergantung pada keadaan. Setiap kes penggunaan berbeza, sebab itulah sebagai pembangun IoT, anda perlu memahami sistem yang sedang dibina, cara sistem itu digunakan dan data yang dikesan.

* Jika keputusan dibuat oleh IoT Hub, anda perlu menghantar berbilang ukuran jarak.
* Jika anda menghantar terlalu banyak mesej, kos IoT Hub dan jumlah lebar jalur yang diperlukan oleh peranti IoT anda akan meningkat (terutamanya di kilang yang mempunyai berjuta-juta peranti). Hal ini juga boleh memperlahankan peranti anda.
* Jika anda membuat keputusan pada peranti, anda perlu menyediakan cara untuk mengkonfigurasi peranti itu bagi melaraskan mesin dengan lebih halus.

## Menggunakan peranti pembangun untuk mensimulasikan berbilang peranti IoT

Untuk membina prototaip, anda perlu menjadikan kit pembangunan IoT anda berfungsi seperti berbilang peranti, menghantar telemetri dan memberikan respons kepada arahan.

### Mensimulasikan berbilang peranti IoT pada Raspberry Pi atau perkakasan IoT maya

Apabila menggunakan komputer papan tunggal seperti Raspberry Pi, anda boleh menjalankan berbilang aplikasi serentak. Ini bermakna anda boleh mensimulasikan berbilang peranti IoT dengan mencipta beberapa aplikasi, satu untuk setiap 'peranti IoT'. Contohnya, anda boleh melaksanakan setiap peranti sebagai fail Python yang berasingan dan menjalankannya dalam sesi terminal yang berlainan.

> 💁 Ambil perhatian bahawa sesetengah perkakasan tidak akan berfungsi apabila diakses serentak oleh berbilang aplikasi.

### Mensimulasikan berbilang peranti pada mikropengawal

Mikropengawal lebih sukar digunakan untuk mensimulasikan berbilang peranti. Tidak seperti komputer papan tunggal, anda tidak boleh menjalankan berbilang aplikasi serentak; anda perlu memasukkan semua logik bagi setiap peranti IoT yang berasingan ke dalam satu aplikasi.

Beberapa cadangan untuk memudahkan proses ini:

* Cipta satu atau lebih kelas bagi setiap peranti IoT — contohnya, kelas yang dipanggil `DistanceSensor`, `ClassifierCamera`, `LEDController`. Setiap kelas boleh mempunyai `setup` dan `loop` yang dipanggil oleh fungsi utama `setup` serta `loop` .
* Kendalikan perintah di satu tempat dan halakannya kepada kelas peranti yang berkaitan mengikut keperluan.
* Dalam fungsi utama `loop` , anda perlu mempertimbangkan pemasaan bagi setiap peranti yang berbeza. Contohnya, jika anda mempunyai satu kelas peranti yang perlu memproses setiap 10 saat dan satu lagi yang perlu memproses setiap 1 saat, maka dalam fungsi utama `loop` gunakan kelewatan 1 saat. Setiap panggilan `loop` akan mencetuskan kod yang berkaitan untuk peranti yang perlu memproses setiap saat. Gunakan pembilang untuk mengira setiap lelaran dan proses peranti yang satu lagi apabila pembilang mencapai 10 (kemudian tetapkan semula pembilang).

## Beralih kepada pengeluaran

Prototaip ini akan menjadi asas bagi sistem pengeluaran akhir. Antara perbezaan apabila anda beralih kepada pengeluaran ialah:

* Komponen tahan lasak — menggunakan perkakasan yang direka untuk menahan gangguan, haba, getaran dan tekanan di kilang.
* Menggunakan komunikasi dalaman — sesetengah komponen akan berkomunikasi secara langsung tanpa perlu melalui awan, dan hanya menghantar data ke awan untuk disimpan. Cara pelaksanaannya bergantung pada persediaan kilang, sama ada melalui komunikasi langsung atau dengan menjalankan sebahagian perkhidmatan IoT di pinggir rangkaian menggunakan peranti get laluan.
* Pilihan konfigurasi — setiap kilang dan kes penggunaan berbeza, jadi perkakasan perlu boleh dikonfigurasikan. Contohnya, penderia jarak mungkin perlu mengesan buah yang berlainan pada jarak yang berbeza. Daripada menetapkan jarak untuk mencetuskan pengelasan secara tetap dalam kod, anda tentu mahu jarak itu boleh dikonfigurasikan melalui awan, contohnya dengan menggunakan kembar peranti
* Penyingkiran buah secara automatik — peranti automatik akan mengeluarkan buah yang belum masak, bukan sekadar menyalakan LED sebagai amaran.

✅ Buat sedikit kajian: Apakah cara lain yang membezakan peranti pengeluaran daripada kit pembangun?

---

## 🚀 Cabaran

Dalam pelajaran ini, anda telah mempelajari beberapa konsep yang perlu diketahui tentang cara mereka bentuk seni bina sistem IoT. Fikirkan semula projek-projek terdahulu. Bagaimanakah projek tersebut sesuai dengan seni bina rujukan yang ditunjukkan di atas?

Pilih salah satu projek setakat ini dan fikirkan reka bentuk penyelesaian yang lebih rumit dengan menggabungkan berbilang keupayaan yang melangkaui perkara yang dibincangkan dalam projek-projek tersebut. Lukis seni binanya dan fikirkan semua peranti serta perkhidmatan yang diperlukan.

Contohnya — peranti penjejakan kenderaan yang menggabungkan GPS dengan penderia untuk memantau perkara seperti suhu dalam trak berpendingin, waktu enjin dihidupkan dan dimatikan serta identiti pemandu. Apakah peranti yang terlibat, perkhidmatan yang terlibat, data yang dihantar, serta pertimbangan keselamatan dan privasi?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Ulasan & Kajian Kendiri

* Baca lebih lanjut tentang seni bina IoT dalam [dokumentasi seni bina rujukan Azure IoT di Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Baca lebih lanjut tentang kembar peranti dalam [dokumentasi memahami dan menggunakan kembar peranti dalam IoT Hub di Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Baca tentang OPC-UA, protokol komunikasi mesin-ke-mesin yang digunakan dalam automasi industri, di [halaman OPC-UA di Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Tugasan

[Bina pengesan kualiti buah](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->