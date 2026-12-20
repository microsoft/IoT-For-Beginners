# Amankan tanaman Anda

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-10.829c86b80b9403bb.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Pendahuluan

Dalam beberapa pelajaran terakhir, Anda telah membuat perangkat IoT pemantau tanah dan menghubungkannya ke cloud. Namun, bagaimana jika peretas yang bekerja untuk petani saingan berhasil mengambil alih perangkat IoT Anda? Bagaimana jika mereka mengirimkan pembacaan kelembapan tanah yang tinggi agar tanaman Anda tidak pernah disiram, atau menyalakan sistem penyiraman agar terus berjalan sehingga tanaman Anda mati karena terlalu banyak air dan Anda harus mengeluarkan banyak biaya untuk air?

Dalam pelajaran ini, Anda akan mempelajari cara mengamankan perangkat IoT. Karena ini adalah pelajaran terakhir dalam proyek ini, Anda juga akan belajar cara membersihkan sumber daya cloud untuk mengurangi potensi biaya.

Dalam pelajaran ini, kita akan membahas:

* [Mengapa perangkat IoT perlu diamankan?](#why-do-you-need-to-secure-iot-devices)
* [Kriptografi](#cryptography)
* [Amankan perangkat IoT Anda](#secure-your-iot-devices)
* [Buat dan gunakan sertifikat X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Ini adalah pelajaran terakhir dalam proyek ini. Jadi, setelah menyelesaikan pelajaran dan tugas ini, jangan lupa membersihkan layanan cloud Anda. Anda akan memerlukan layanan tersebut untuk menyelesaikan tugas, jadi pastikan untuk menyelesaikannya terlebih dahulu.
>
> Lihat [panduan membersihkan proyek](../../../clean-up.md) jika perlu untuk mengetahui cara melakukannya.

## Mengapa perangkat IoT perlu diamankan?

Keamanan IoT mencakup memastikan bahwa hanya perangkat yang diharapkan yang dapat terhubung ke layanan IoT cloud Anda dan mengirimkan telemetri, serta hanya layanan cloud Anda yang dapat mengirimkan perintah ke perangkat. Data IoT juga dapat bersifat pribadi, termasuk data medis atau intim, sehingga keamanan perlu dipertimbangkan di seluruh aplikasi Anda untuk mencegah kebocoran data ini.

Jika aplikasi IoT Anda tidak aman, ada sejumlah risiko:

* Perangkat palsu dapat mengirimkan data yang salah sehingga aplikasi Anda merespons secara keliru. Misalnya, perangkat tersebut dapat terus mengirimkan pembacaan kelembapan tanah yang tinggi, sehingga sistem irigasi Anda tidak pernah menyala dan tanaman Anda mati karena kekurangan air
* Pengguna yang tidak berwenang dapat membaca data dari perangkat IoT, termasuk data pribadi atau data penting bagi bisnis
* Peretas dapat mengirimkan perintah untuk mengendalikan perangkat dengan cara yang dapat merusak perangkat atau perangkat keras yang terhubung
* Dengan terhubung ke perangkat IoT, peretas dapat menggunakannya untuk mengakses jaringan lain demi mendapatkan akses ke sistem privat
* Pengguna berniat jahat dapat mengakses data pribadi dan menggunakannya untuk pemerasan

Ini adalah skenario nyata yang sering terjadi. Beberapa contoh telah disebutkan dalam pelajaran sebelumnya, tetapi berikut beberapa contoh lainnya:

* Pada 2018, peretas menggunakan titik akses WiFi terbuka pada termostat akuarium untuk mendapatkan akses ke jaringan kasino dan mencuri data. [The Hacker News - Kasino Diretas Melalui Termometer Akuarium yang Terhubung ke Internet](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Pada 2016, Botnet Mirai melancarkan serangan denial-of-service terhadap Dyn, penyedia layanan Internet, sehingga sebagian besar Internet lumpuh. Botnet ini menggunakan malware untuk terhubung ke perangkat IoT seperti DVR dan kamera yang menggunakan nama pengguna dan kata sandi bawaan, lalu melancarkan serangan dari sana. [The Guardian - Serangan DDoS yang mengganggu internet adalah yang terbesar dalam sejarah, kata para pakar](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys memiliki basis data pengguna mainan terhubung CloudPets yang tersedia untuk umum di Internet. [Troy Hunt - Data dari boneka beruang CloudPets yang terhubung bocor dan disandera, sehingga pesan suara anak-anak terekspos](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava menandai pelari yang Anda lewati dan menampilkan rute mereka, sehingga orang asing dapat mengetahui lokasi tempat tinggal Anda. [Kim Komndo - Aplikasi kebugaran dapat mengarahkan orang asing tepat ke rumah Anda — ubah pengaturan ini](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Lakukan riset: Cari contoh peretasan IoT dan kebocoran data IoT lainnya, khususnya yang melibatkan barang pribadi seperti sikat gigi atau timbangan yang terhubung ke Internet. Pikirkan dampak yang dapat ditimbulkan peretasan ini terhadap para korban atau pelanggan.

> 💁 Keamanan adalah topik yang sangat luas, dan pelajaran ini hanya akan membahas beberapa dasar tentang menghubungkan perangkat Anda ke cloud. Topik lain yang tidak dibahas mencakup pemantauan perubahan data saat transit, peretasan perangkat secara langsung, atau perubahan konfigurasi perangkat. Peretasan IoT merupakan ancaman yang begitu besar sehingga alat seperti [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) telah dikembangkan. Alat ini mirip dengan perangkat lunak antivirus dan keamanan yang mungkin Anda miliki di komputer, tetapi dirancang untuk perangkat IoT kecil dengan daya rendah.

## Kriptografi

Saat perangkat terhubung ke layanan IoT, perangkat menggunakan ID untuk mengidentifikasi dirinya. Masalahnya, ID ini dapat dikloning — peretas dapat membuat perangkat jahat yang menggunakan ID yang sama dengan perangkat asli, tetapi mengirimkan data palsu.

![Perangkat yang valid maupun perangkat jahat dapat menggunakan ID yang sama untuk mengirimkan telemetri](../../../../../translated_images/id/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Cara mengatasinya adalah mengubah data yang dikirim menjadi format acak dengan menggunakan suatu nilai untuk mengacak data yang hanya diketahui oleh perangkat dan cloud. Proses ini disebut *enkripsi*, dan nilai yang digunakan untuk mengenkripsi data disebut *kunci enkripsi*.

![Jika enkripsi digunakan, hanya pesan terenkripsi yang akan diterima; pesan lainnya akan ditolak](../../../../../translated_images/id/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Layanan cloud kemudian dapat mengubah data kembali ke format yang dapat dibaca melalui proses yang disebut *dekripsi*, dengan menggunakan kunci enkripsi yang sama atau *kunci dekripsi*. Jika pesan terenkripsi tidak dapat didekripsi menggunakan kuncinya, berarti perangkat telah diretas dan pesan tersebut ditolak.

Teknik untuk melakukan enkripsi dan dekripsi disebut *kriptografi*.

### Kriptografi awal

Jenis kriptografi paling awal adalah sandi substitusi, yang telah ada sejak 3.500 tahun lalu. Sandi substitusi mengganti satu huruf dengan huruf lainnya. Misalnya, [sandi Caesar](https://wikipedia.org/wiki/Caesar_cipher) menggeser alfabet sebanyak jumlah tertentu, yang hanya diketahui oleh pengirim pesan terenkripsi dan penerima yang dituju.

Sandi [Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) mengembangkan metode ini dengan menggunakan kata untuk mengenkripsi teks, sehingga setiap huruf dalam teks asli digeser dengan jumlah yang berbeda, alih-alih selalu digeser dengan jumlah huruf yang sama.

Kriptografi digunakan untuk berbagai keperluan, seperti melindungi resep glasir tembikar di Mesopotamia kuno, menulis pesan cinta rahasia di India, atau merahasiakan mantra sihir Mesir kuno.

### Kriptografi modern

Kriptografi modern jauh lebih canggih sehingga lebih sulit dibobol dibandingkan metode awal. Kriptografi modern menggunakan matematika rumit untuk mengenkripsi data dengan begitu banyak kemungkinan kunci sehingga serangan brute force tidak mungkin dilakukan.

Kriptografi digunakan dalam berbagai cara untuk komunikasi yang aman. Jika Anda membaca halaman ini di GitHub, mungkin Anda melihat alamat situs webnya diawali dengan *HTTPS*, yang berarti komunikasi antara browser Anda dan server web GitHub dienkripsi. Jika seseorang dapat membaca lalu lintas Internet antara browser Anda dan GitHub, mereka tidak akan dapat membaca datanya karena data tersebut dienkripsi. Komputer Anda bahkan mungkin mengenkripsi semua data di hard drive, sehingga jika seseorang mencurinya, mereka tidak akan dapat membaca data Anda tanpa kata sandi.

> 🎓 HTTPS adalah singkatan dari HyperText Transfer Protocol **Secure**

Sayangnya, tidak semua hal aman. Beberapa perangkat tidak memiliki keamanan, sementara perangkat lainnya diamankan dengan kunci yang mudah dibobol, atau bahkan semua perangkat dengan jenis yang sama menggunakan kunci yang sama. Ada laporan tentang perangkat IoT yang sangat pribadi, yang semuanya menggunakan kata sandi yang sama untuk terhubung melalui WiFi atau Bluetooth. Jika Anda dapat terhubung ke perangkat Anda sendiri, Anda juga dapat terhubung ke perangkat orang lain. Setelah terhubung, Anda dapat mengakses data yang sangat pribadi atau mengendalikan perangkat mereka.

> 💁 Terlepas dari rumitnya kriptografi modern dan klaim bahwa memecahkan enkripsi dapat memakan waktu miliaran tahun, kemajuan komputasi kuantum telah membuka kemungkinan untuk memecahkan semua enkripsi yang diketahui dalam waktu yang sangat singkat!

### Kunci simetris dan asimetris

Enkripsi terbagi menjadi dua jenis: simetris dan asimetris.

**Simetris** enkripsi menggunakan kunci yang sama untuk mengenkripsi dan mendekripsi data. Pengirim dan penerima harus mengetahui kunci yang sama. Ini adalah jenis yang paling tidak aman karena kuncinya harus dibagikan dengan suatu cara. Agar pengirim dapat mengirim pesan terenkripsi kepada penerima, pengirim mungkin harus mengirimkan kuncinya terlebih dahulu kepada penerima.

![Enkripsi kunci simetris menggunakan kunci yang sama untuk mengenkripsi dan mendekripsi pesan](../../../../../translated_images/id/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Jika kunci dicuri saat dikirim, atau jika pengirim atau penerima diretas dan kuncinya ditemukan, enkripsi dapat dibobol.

![Enkripsi kunci simetris hanya aman jika peretas tidak mendapatkan kuncinya — jika mendapatkannya, mereka dapat menyadap dan mendekripsi pesan](../../../../../translated_images/id/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asimetris** enkripsi menggunakan 2 kunci — kunci enkripsi dan kunci dekripsi, yang disebut pasangan kunci publik/dan privat. Kunci publik digunakan untuk mengenkripsi pesan, tetapi tidak dapat digunakan untuk mendekripsinya. Kunci privat digunakan untuk mendekripsi pesan, tetapi tidak dapat digunakan untuk mengenkripsinya.

![Enkripsi asimetris menggunakan kunci yang berbeda untuk mengenkripsi dan mendekripsi. Kunci enkripsi dikirimkan kepada pengirim pesan agar mereka dapat mengenkripsi pesan sebelum mengirimkannya kepada penerima yang memiliki kunci tersebut](../../../../../translated_images/id/send-message-asymmetric.7abe327c62615b8c.webp)

Penerima membagikan kunci publiknya, lalu pengirim menggunakannya untuk mengenkripsi pesan. Setelah pesan dikirim, penerima mendekripsinya dengan kunci privat. Enkripsi asimetris lebih aman karena kunci privat dijaga kerahasiaannya oleh penerima dan tidak pernah dibagikan. Siapa pun dapat memiliki kunci publik karena kunci tersebut hanya dapat digunakan untuk mengenkripsi pesan.

Enkripsi simetris lebih cepat daripada enkripsi asimetris, sedangkan enkripsi asimetris lebih aman. Beberapa sistem menggunakan keduanya — enkripsi asimetris digunakan untuk mengenkripsi dan membagikan kunci simetris, kemudian kunci simetris digunakan untuk mengenkripsi semua data. Dengan begitu, berbagi kunci simetris antara pengirim dan penerima menjadi lebih aman, serta proses enkripsi dan dekripsi data menjadi lebih cepat.

## Amankan perangkat IoT Anda

Perangkat IoT dapat diamankan menggunakan enkripsi simetris atau asimetris. Enkripsi simetris lebih mudah, tetapi kurang aman.

### Kunci simetris

Saat menyiapkan perangkat IoT untuk berinteraksi dengan IoT Hub, Anda menggunakan string koneksi. Contoh string koneksi:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

String koneksi ini terdiri dari tiga bagian yang dipisahkan oleh titik koma. Setiap bagian berisi kunci dan nilai:

| Kunci | Nilai | Deskripsi |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL IoT Hub |
| DeviceId | `soil-moisture-sensor` | ID unik perangkat |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Kunci simetris yang diketahui oleh perangkat dan IoT Hub |

Bagian terakhir dari string koneksi ini, yaitu `SharedAccessKey`, adalah kunci simetris yang diketahui oleh perangkat dan IoT Hub. Kunci ini tidak pernah dikirim dari perangkat ke cloud atau dari cloud ke perangkat. Sebaliknya, kunci ini digunakan untuk mengenkripsi data yang dikirim atau diterima.

✅ Lakukan eksperimen. Menurut Anda, apa yang akan terjadi jika Anda mengubah bagian `SharedAccessKey` dari string koneksi saat menghubungkan perangkat IoT? Cobalah.

Saat perangkat pertama kali mencoba terhubung, perangkat mengirimkan tanda tangan akses bersama (SAS) token yang terdiri dari URL IoT Hub, stempel waktu kedaluwarsa tanda tangan akses (biasanya 1 hari sejak waktu saat ini), dan tanda tangan. Tanda tangan ini terdiri dari URL dan waktu kedaluwarsa yang dienkripsi menggunakan kunci akses bersama dari string koneksi.

IoT Hub mendekripsi tanda tangan ini menggunakan kunci akses bersama. Jika nilai hasil dekripsi cocok dengan URL dan waktu kedaluwarsa, perangkat diizinkan untuk terhubung. IoT Hub juga memverifikasi bahwa waktu saat ini belum melewati waktu kedaluwarsa, untuk mencegah perangkat jahat menangkap token SAS perangkat asli dan menggunakannya.

Ini adalah cara yang efektif untuk memverifikasi bahwa pengirim adalah perangkat yang benar. Dengan mengirimkan data yang diketahui dalam bentuk terenkripsi dan tidak terenkripsi, server dapat memverifikasi perangkat dengan memastikan bahwa hasil dekripsi data terenkripsi cocok dengan versi tidak terenkripsi yang dikirimkan. Jika cocok, berarti pengirim dan penerima memiliki kunci enkripsi simetris yang sama.

> 💁 Karena adanya waktu kedaluwarsa, perangkat IoT Anda perlu mengetahui waktu yang akurat, yang biasanya diperoleh dari server [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Jika waktunya tidak akurat, koneksi akan gagal.

Setelah terhubung, semua data yang dikirim dari perangkat ke IoT Hub, atau dari IoT Hub ke perangkat, akan dienkripsi menggunakan kunci akses bersama.

✅ Menurut Anda, apa yang akan terjadi jika beberapa perangkat menggunakan string koneksi yang sama?

> 💁 Menyimpan kunci ini di dalam kode merupakan praktik keamanan yang buruk. Jika peretas mendapatkan kode sumber Anda, mereka juga bisa mendapatkan kunci Anda. Hal ini juga lebih merepotkan saat merilis kode, karena Anda harus mengompilasi ulang kode dengan kunci yang diperbarui untuk setiap perangkat. Sebaiknya muat kunci ini dari modul keamanan perangkat keras—chip pada perangkat IoT yang menyimpan nilai terenkripsi yang dapat dibaca oleh kode Anda.
>
> Saat mempelajari IoT, sering kali lebih mudah untuk menyimpan kunci di dalam kode, seperti yang Anda lakukan pada pelajaran sebelumnya, tetapi Anda harus memastikan kunci ini tidak dimasukkan ke dalam repositori kode sumber publik.

Perangkat memiliki 2 kunci dan 2 string koneksi yang terkait. Ini memungkinkan Anda merotasi kunci—yaitu beralih dari satu kunci ke kunci lainnya jika kunci pertama disusupi, lalu membuat ulang kunci pertama.

### Sertifikat X.509

Saat Anda menggunakan enkripsi asimetris dengan kunci publik/kunci privat, Anda perlu memberikan kunci publik kepada siapa pun yang ingin mengirimkan data kepada Anda. Masalahnya, bagaimana penerima kunci Anda dapat memastikan bahwa kunci tersebut benar-benar kunci publik Anda, bukan milik orang lain yang berpura-pura menjadi Anda? Alih-alih memberikan kunci, Anda dapat memberikan kunci publik di dalam sertifikat yang telah diverifikasi oleh pihak ketiga tepercaya, yang disebut sertifikat X.509.

Sertifikat X.509 adalah dokumen digital yang berisi bagian kunci publik dari pasangan kunci publik/privat. Sertifikat ini biasanya diterbitkan oleh salah satu dari sejumlah organisasi tepercaya yang disebut [otoritas sertifikat](https://wikipedia.org/wiki/Certificate_authority) (CA), dan ditandatangani secara digital oleh CA untuk menunjukkan bahwa kunci tersebut valid dan berasal dari Anda. Anda memercayai sertifikat tersebut dan bahwa kunci publik berasal dari pihak yang disebutkan dalam sertifikat, karena Anda memercayai CA, sama seperti Anda memercayai paspor atau SIM karena memercayai negara yang menerbitkannya. Sertifikat berbayar, jadi Anda juga dapat melakukan “penandatanganan mandiri”, yaitu membuat sertifikat sendiri yang ditandatangani oleh Anda, untuk keperluan pengujian.

> 💁 Anda tidak boleh menggunakan sertifikat yang ditandatangani sendiri untuk rilis produksi.

Sertifikat ini memiliki sejumlah bidang, termasuk asal kunci publik, detail CA yang menerbitkannya, masa berlakunya, dan kunci publik itu sendiri. Sebelum menggunakan sertifikat, sebaiknya verifikasi sertifikat tersebut dengan memeriksa apakah sertifikat itu ditandatangani oleh CA yang asli.

✅ Anda dapat membaca daftar lengkap bidang dalam sertifikat di [Tutorial Microsoft tentang Memahami Sertifikat Kunci Publik X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Saat menggunakan sertifikat X.509, baik pengirim maupun penerima memiliki kunci publik dan privat masing-masing, serta sertifikat X.509 yang berisi kunci publik. Mereka kemudian bertukar sertifikat X.509 dengan cara tertentu, menggunakan kunci publik satu sama lain untuk mengenkripsi data yang dikirim, dan kunci privat masing-masing untuk mendekripsi data yang diterima.

![Alih-alih membagikan kunci publik, Anda dapat membagikan sertifikat. Pengguna sertifikat dapat memverifikasi bahwa sertifikat itu berasal dari Anda dengan memeriksanya kepada otoritas sertifikat yang menandatanganinya.](../../../../../translated_images/id/send-message-certificate.9cc576ac1e46b76e.webp)

Salah satu keuntungan besar menggunakan sertifikat X.509 adalah sertifikat tersebut dapat dibagikan antarperangkat. Anda dapat membuat satu sertifikat, mengunggahnya ke IoT Hub, lalu menggunakannya untuk semua perangkat Anda. Setiap perangkat hanya perlu mengetahui kunci privat untuk mendekripsi pesan yang diterimanya dari IoT Hub.

Sertifikat yang digunakan perangkat Anda untuk mengenkripsi pesan yang dikirim ke IoT Hub diterbitkan oleh Microsoft. Sertifikat ini sama dengan sertifikat yang digunakan banyak layanan Azure, dan terkadang sudah disertakan di dalam SDK

> 💁 Ingat, kunci publik memang bersifat publik. Kunci publik Azure hanya dapat digunakan untuk mengenkripsi data yang dikirim ke Azure, bukan untuk mendekripsinya, sehingga kunci ini dapat dibagikan di mana saja, termasuk dalam kode sumber. Misalnya, Anda dapat melihatnya di [kode sumber Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Ada banyak istilah khusus terkait sertifikat X.509. Anda dapat membaca definisi beberapa istilah yang mungkin Anda temui di [Panduan awam tentang istilah khusus sertifikat X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Membuat dan menggunakan sertifikat X.509

Langkah-langkah untuk membuat sertifikat X.509 adalah:

1. Buat kunci publik/kunci privat. Salah satu algoritma yang paling banyak digunakan untuk membuat pasangan kunci publik/privat disebut [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Kirimkan kunci publik beserta data terkait untuk ditandatangani, baik oleh CA maupun dengan penandatanganan mandiri

Azure CLI memiliki perintah untuk membuat identitas perangkat baru di IoT Hub, serta secara otomatis membuat pasangan kunci publik/privat dan membuat sertifikat yang ditandatangani sendiri.

> 💁 Jika Anda ingin melihat langkah-langkahnya secara terperinci, alih-alih menggunakan Azure CLI, Anda dapat menemukannya di [Tutorial menggunakan OpenSSL untuk membuat sertifikat yang ditandatangani sendiri dalam dokumentasi Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Tugas - membuat identitas perangkat menggunakan sertifikat X.509

1. Jalankan perintah berikut untuk mendaftarkan identitas perangkat baru, sekaligus membuat kunci dan sertifikat secara otomatis:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Ganti `<hub_name>` dengan nama yang Anda gunakan untuk IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Tugas - menggunakan sertifikat X.509 dalam kode perangkat

Ikuti panduan yang sesuai untuk menghubungkan perangkat IoT Anda ke cloud menggunakan sertifikat X.509:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-x509.md)

---

## 🚀 Tantangan

Ada beberapa cara untuk membuat, mengelola, dan menghapus layanan Azure seperti Grup Sumber Daya dan IoT Hub. Salah satunya adalah [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) - antarmuka berbasis web yang menyediakan GUI untuk mengelola layanan Azure Anda.

Kunjungi [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) dan pelajari portal tersebut. Coba buat IoT Hub menggunakan portal, lalu hapuslah.

**Petunjuk** - saat membuat layanan melalui portal, Anda tidak perlu membuat Grup Sumber Daya terlebih dahulu; Grup Sumber Daya dapat dibuat saat Anda membuat layanan. Pastikan Anda menghapusnya setelah selesai!

Anda dapat menemukan banyak dokumentasi, tutorial, dan panduan tentang Azure Portal di [dokumentasi Azure portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Tinjauan & Belajar Mandiri

* Pelajari sejarah kriptografi di halaman [Sejarah kriptografi di Wikipedia](https://wikipedia.org/wiki/History_of_cryptography).
* Pelajari sertifikat X.509 di halaman [X.509 di Wikipedia](https://wikipedia.org/wiki/X.509).

## Tugas

[Buat perangkat IoT baru](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->