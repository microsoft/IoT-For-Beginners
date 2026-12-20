# Pastikan tumbuhan anda selamat

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-10.829c86b80b9403bb.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

## Kuiz sebelum pelajaran

[Kuiz sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Pengenalan

Dalam beberapa pelajaran yang lalu, anda telah mencipta peranti IoT pemantauan tanah dan menyambungkannya ke awan. Tetapi bagaimana jika penggodam yang bekerja untuk petani pesaing berjaya mengambil alih kawalan peranti IoT anda? Bagaimana jika mereka menghantar bacaan kelembapan tanah yang tinggi supaya tumbuhan anda tidak disiram, atau menghidupkan sistem penyiraman anda sepanjang masa sehingga tumbuhan anda mati akibat terlalu banyak air dan menyebabkan anda menanggung kos air yang sangat tinggi?

Dalam pelajaran ini, anda akan mempelajari cara melindungi peranti IoT. Memandangkan ini ialah pelajaran terakhir untuk projek ini, anda juga akan mempelajari cara membersihkan sumber awan anda bagi mengurangkan sebarang kos yang mungkin dikenakan.

Dalam pelajaran ini, kita akan membincangkan:

* [Mengapakah anda perlu melindungi peranti IoT?](#why-do-you-need-to-secure-iot-devices)
* [Kriptografi](#cryptography)
* [Lindungi peranti IoT anda](#secure-your-iot-devices)
* [Jana dan gunakan sijil X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Ini ialah pelajaran terakhir dalam projek ini. Jadi, selepas melengkapkan pelajaran ini dan tugasan, jangan lupa untuk membersihkan perkhidmatan awan anda. Anda memerlukan perkhidmatan tersebut untuk melengkapkan tugasan, jadi pastikan anda menyelesaikannya terlebih dahulu.
>
> Rujuk [panduan membersihkan projek anda](../../../clean-up.md) jika perlu untuk mendapatkan arahan tentang cara melakukannya.

## Mengapakah anda perlu melindungi peranti IoT?

Keselamatan IoT merangkumi usaha memastikan hanya peranti yang dijangka boleh menyambung ke perkhidmatan IoT awan anda dan menghantar data telemetri kepadanya, dan hanya perkhidmatan awan anda boleh menghantar arahan kepada peranti anda. Data IoT juga boleh bersifat peribadi, termasuk data perubatan atau intim, jadi keseluruhan aplikasi anda perlu mengambil kira aspek keselamatan untuk mengelakkan data ini daripada bocor.

Jika aplikasi IoT anda tidak selamat, terdapat beberapa risiko:

* Peranti palsu boleh menghantar data yang tidak betul, menyebabkan aplikasi anda bertindak balas dengan cara yang salah. Contohnya, peranti itu boleh menghantar bacaan kelembapan tanah yang tinggi secara berterusan, menyebabkan sistem pengairan anda tidak pernah dihidupkan lalu tumbuhan anda mati akibat kekurangan air
* Pengguna yang tidak dibenarkan boleh membaca data daripada peranti IoT, termasuk data peribadi atau data penting untuk perniagaan
* Penggodam boleh menghantar arahan untuk mengawal peranti dengan cara yang boleh menyebabkan kerosakan pada peranti atau perkakasan yang disambungkan
* Dengan menyambung kepada peranti IoT, penggodam boleh menggunakannya untuk mengakses rangkaian lain dan mendapatkan akses kepada sistem peribadi
* Pengguna berniat jahat boleh mengakses data peribadi dan menggunakannya untuk memeras ugut

Situasi ini benar-benar berlaku di dunia nyata, dan kerap terjadi. Beberapa contoh telah diberikan dalam pelajaran terdahulu, tetapi berikut ialah beberapa lagi:

* Pada tahun 2018, penggodam menggunakan titik akses WiFi terbuka pada termostat tangki ikan untuk mendapatkan akses kepada rangkaian kasino dan mencuri data. [The Hacker News - Kasino Digodam Melalui Termometer Tangki Ikan yang Disambungkan ke Internet](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Pada tahun 2016, Botnet Mirai melancarkan serangan penafian perkhidmatan terhadap Dyn, penyedia perkhidmatan Internet, lalu melumpuhkan sebahagian besar Internet. Botnet ini menggunakan perisian hasad untuk menyambung kepada peranti IoT seperti DVR dan kamera yang menggunakan nama pengguna dan kata laluan lalai, kemudian melancarkan serangan. [The Guardian - Serangan DDoS yang mengganggu Internet ialah serangan terbesar seumpamanya dalam sejarah, menurut pakar](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys mempunyai pangkalan data pengguna mainan bersambung CloudPets yang boleh diakses secara terbuka melalui Internet. [Troy Hunt - Data daripada beruang teddy CloudPets yang disambungkan bocor dan diminta wang tebusan, mendedahkan mesej suara kanak-kanak](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava menandakan pelari yang anda lalui dan menunjukkan laluan mereka, sekali gus membolehkan orang yang tidak dikenali mengetahui lokasi rumah anda. [Kim Komndo - Aplikasi kecergasan boleh membawa orang yang tidak dikenali terus ke rumah anda — tukar tetapan ini](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Buat sedikit kajian: Cari lebih banyak contoh penggodaman IoT dan kebocoran data IoT, terutamanya yang melibatkan barangan peribadi seperti berus gigi atau penimbang yang disambungkan ke Internet. Fikirkan kesan penggodaman ini terhadap mangsa atau pelanggan.

> 💁 Keselamatan ialah topik yang sangat luas, dan pelajaran ini hanya akan menyentuh beberapa asas tentang cara menyambungkan peranti anda ke awan. Topik lain yang tidak akan dibincangkan termasuk pemantauan perubahan data semasa penghantaran, penggodaman peranti secara langsung atau perubahan pada konfigurasi peranti. Penggodaman IoT merupakan ancaman yang begitu besar sehingga alat seperti [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) telah dibangunkan. Alat ini serupa dengan alat antivirus dan keselamatan yang mungkin anda gunakan pada komputer, tetapi direka khas untuk peranti IoT yang kecil dan berkuasa rendah.

## Kriptografi

Apabila peranti menyambung kepada perkhidmatan IoT, peranti itu menggunakan ID untuk mengenal pasti dirinya. Masalahnya, ID ini boleh diklon — penggodam boleh menyediakan peranti berniat jahat yang menggunakan ID yang sama seperti peranti sebenar tetapi menghantar data palsu.

![Peranti yang sah dan berniat jahat boleh menggunakan ID yang sama untuk menghantar data telemetri](../../../../../translated_images/ms/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Cara mengatasinya ialah menukar data yang dihantar kepada format yang disulitkan, menggunakan suatu nilai untuk menyulitkan data yang hanya diketahui oleh peranti dan awan. Proses ini dipanggil *penyulitan*, dan nilai yang digunakan untuk menyulitkan data dipanggil *kunci penyulitan*.

![Jika penyulitan digunakan, hanya mesej yang disulitkan akan diterima; mesej lain akan ditolak](../../../../../translated_images/ms/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Perkhidmatan awan kemudiannya boleh menukar data kembali kepada format yang boleh dibaca melalui proses yang dipanggil *penyahsulitan*, dengan menggunakan sama ada kunci penyulitan yang sama atau *kunci penyahsulitan*. Jika mesej yang disulitkan tidak dapat dinyahsulit menggunakan kunci tersebut, ini bermakna peranti telah digodam dan mesej itu akan ditolak.

Teknik untuk melakukan penyulitan dan penyahsulitan dipanggil *kriptografi*.

### Kriptografi awal

Jenis kriptografi yang terawal ialah sifir penggantian, yang bermula sejak 3,500 tahun lalu. Sifir penggantian melibatkan penggantian satu huruf dengan huruf yang lain. Contohnya, [sifir Caesar](https://wikipedia.org/wiki/Caesar_cipher) melibatkan peralihan abjad mengikut jumlah yang ditetapkan. Hanya penghantar mesej yang disulitkan dan penerima yang dituju mengetahui bilangan huruf yang perlu dialihkan.

Sifir [Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) mengembangkan kaedah ini dengan menggunakan perkataan untuk menyulitkan teks, supaya setiap huruf dalam teks asal dialihkan sebanyak jumlah yang berbeza, dan bukannya sentiasa mengalihkannya dengan bilangan huruf yang sama.

Kriptografi digunakan untuk pelbagai tujuan, seperti melindungi resipi sayu tembikar di Mesopotamia purba, menulis nota cinta rahsia di India atau merahsiakan jampi sihir Mesir purba.

### Kriptografi moden

Kriptografi moden jauh lebih canggih, menjadikannya lebih sukar untuk dipecahkan berbanding kaedah awal. Kriptografi moden menggunakan matematik yang rumit untuk menyulitkan data dengan begitu banyak kemungkinan kunci sehingga serangan cuba jaya tidak dapat dilakukan.

Kriptografi digunakan dalam pelbagai cara untuk komunikasi yang selamat. Jika anda membaca halaman ini di GitHub, anda mungkin menyedari alamat laman web bermula dengan *HTTPS*, yang bermaksud komunikasi antara pelayar anda dengan pelayan web GitHub disulitkan. Jika seseorang dapat membaca trafik Internet yang mengalir antara pelayar anda dengan GitHub, mereka tidak akan dapat membaca data tersebut kerana data itu disulitkan. Komputer anda mungkin juga menyulitkan semua data pada cakera keras anda, supaya jika seseorang mencurinya, mereka tidak akan dapat membaca sebarang data anda tanpa kata laluan anda.

> 🎓 HTTPS ialah singkatan bagi HyperText Transfer Protocol **Secure**

Malangnya, bukan semuanya selamat. Sesetengah peranti langsung tiada keselamatan, manakala yang lain dilindungi menggunakan kunci yang mudah dipecahkan, atau kadangkala semua peranti daripada jenis yang sama menggunakan kunci yang sama. Pernah dilaporkan bahawa peranti IoT yang sangat peribadi semuanya menggunakan kata laluan yang sama untuk disambungkan melalui WiFi atau Bluetooth. Jika anda boleh menyambung kepada peranti anda sendiri, anda juga boleh menyambung kepada peranti orang lain. Selepas disambungkan, anda mungkin dapat mengakses data yang sangat peribadi atau mengawal peranti mereka.

> 💁 Walaupun kriptografi moden rumit dan terdapat dakwaan bahawa pemecahan penyulitan boleh mengambil masa berbilion tahun, kemunculan pengkomputeran kuantum telah membuka kemungkinan untuk memecahkan semua penyulitan yang diketahui dalam masa yang sangat singkat!

### Kunci simetri dan asimetri

Penyulitan terbahagi kepada dua jenis — simetri dan asimetri.

**Simetri** menggunakan kunci yang sama untuk menyulitkan dan menyahsulit data. Penghantar dan penerima perlu mengetahui kunci yang sama. Ini ialah jenis yang paling kurang selamat kerana kunci tersebut perlu dikongsi dengan cara tertentu. Untuk menghantar mesej yang disulitkan kepada penerima, penghantar mungkin perlu menghantar kunci itu terlebih dahulu kepada penerima.

![Penyulitan kunci simetri menggunakan kunci yang sama untuk menyulitkan dan menyahsulit mesej](../../../../../translated_images/ms/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Jika kunci dicuri semasa penghantaran, atau jika penghantar atau penerima digodam lalu kunci itu ditemui, penyulitan tersebut boleh dipecahkan.

![Penyulitan kunci simetri hanya selamat jika penggodam tidak memperoleh kuncinya — jika mereka memperolehnya, mereka boleh memintas dan menyahsulit mesej](../../../../../translated_images/ms/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asimetri** menggunakan 2 kunci — kunci penyulitan dan kunci penyahsulitan, yang dikenali sebagai pasangan kunci awam/dan peribadi. Kunci awam digunakan untuk menyulitkan mesej, tetapi tidak boleh digunakan untuk menyahsulitnya. Kunci peribadi pula digunakan untuk menyahsulit mesej, tetapi tidak boleh digunakan untuk menyulitkannya.

![Penyulitan asimetri menggunakan kunci yang berlainan untuk menyulitkan dan menyahsulit. Kunci penyulitan dihantar kepada setiap penghantar mesej supaya mereka boleh menyulitkan mesej sebelum menghantarnya kepada penerima yang memiliki kunci tersebut](../../../../../translated_images/ms/send-message-asymmetric.7abe327c62615b8c.webp)

Penerima berkongsi kunci awam mereka, dan penghantar menggunakannya untuk menyulitkan mesej. Setelah mesej dihantar, penerima menyahsulitnya menggunakan kunci peribadi mereka. Penyulitan asimetri lebih selamat kerana kunci peribadi disimpan secara rahsia oleh penerima dan tidak pernah dikongsi. Sesiapa sahaja boleh memiliki kunci awam kerana kunci itu hanya boleh digunakan untuk menyulitkan mesej.

Penyulitan simetri lebih pantas daripada penyulitan asimetri, manakala penyulitan asimetri lebih selamat. Sesetengah sistem menggunakan kedua-duanya — penyulitan asimetri digunakan untuk menyulitkan dan berkongsi kunci simetri, kemudian kunci simetri digunakan untuk menyulitkan semua data. Cara ini menjadikan perkongsian kunci simetri antara penghantar dan penerima lebih selamat, serta mempercepat proses penyulitan dan penyahsulitan data.

## Lindungi peranti IoT anda

Peranti IoT boleh dilindungi menggunakan penyulitan simetri atau asimetri. Kaedah simetri lebih mudah, tetapi kurang selamat.

### Kunci simetri

Semasa menyediakan peranti IoT anda untuk berinteraksi dengan IoT Hub, anda menggunakan rentetan sambungan. Contoh rentetan sambungan:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Rentetan sambungan ini terdiri daripada tiga bahagian yang dipisahkan oleh tanda koma bertitik. Setiap bahagian mengandungi kunci dan nilai:

| Kunci | Nilai | Penerangan |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL IoT Hub |
| DeviceId | `soil-moisture-sensor` | ID unik peranti |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Kunci simetri yang diketahui oleh peranti dan IoT Hub |

Bahagian terakhir rentetan sambungan ini, `SharedAccessKey`, ialah kunci simetri yang diketahui oleh peranti dan IoT Hub. Kunci ini tidak pernah dihantar daripada peranti ke awan atau daripada awan ke peranti. Sebaliknya, kunci ini digunakan untuk menyulitkan data yang dihantar atau diterima.

✅ Jalankan satu eksperimen. Apakah yang anda fikir akan berlaku jika anda menukar bahagian `SharedAccessKey` dalam rentetan sambungan semasa menyambungkan peranti IoT anda? Cuba lakukannya.

Apabila peranti mula-mula cuba menyambung, peranti itu menghantar tandatangan akses kongsi (SAS) yang terdiri daripada URL IoT Hub, cap masa apabila tandatangan akses akan tamat tempoh (biasanya 1 hari dari masa semasa), dan tandatangan. Tandatangan ini terdiri daripada URL dan masa tamat tempoh yang disulitkan dengan kunci akses kongsi daripada rentetan sambungan.

IoT Hub menyahsulit tandatangan ini dengan kunci akses kongsi. Jika nilai yang dinyahsulit sepadan dengan URL dan masa tamat tempoh, peranti dibenarkan untuk menyambung. IoT Hub turut mengesahkan bahawa masa semasa masih sebelum masa tamat tempoh, bagi menghalang peranti berniat jahat daripada menangkap token SAS peranti sebenar dan menggunakannya.

Ini ialah cara yang berkesan untuk mengesahkan bahawa penghantar ialah peranti yang betul. Dengan menghantar data yang diketahui dalam bentuk yang dinyahsulit dan disulitkan, pelayan boleh mengesahkan peranti dengan memastikan hasil penyahsulitan data yang disulitkan sepadan dengan versi yang dinyahsulit dan dihantar. Jika kedua-duanya sepadan, penghantar dan penerima mempunyai kunci penyulitan simetri yang sama.

> 💁 Disebabkan adanya masa tamat tempoh, peranti IoT anda perlu mengetahui masa yang tepat, yang biasanya diperoleh daripada pelayan [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Jika masa itu tidak tepat, sambungan akan gagal.

Selepas sambungan diwujudkan, semua data yang dihantar daripada peranti ke IoT Hub atau daripada IoT Hub ke peranti akan disulitkan menggunakan kunci akses kongsi.

✅ Apakah yang anda fikir akan berlaku jika berbilang peranti berkongsi rentetan sambungan yang sama?

> 💁 Menyimpan kunci ini dalam kod ialah amalan keselamatan yang tidak baik. Jika penggodam mendapat kod sumber anda, mereka boleh mendapatkan kunci anda. Ia juga lebih sukar apabila mengeluarkan kod kerana anda perlu menyusun semula kod dengan kunci yang dikemas kini untuk setiap peranti. Lebih baik memuatkan kunci ini daripada modul keselamatan perkakasan — cip pada peranti IoT yang menyimpan nilai yang disulitkan dan boleh dibaca oleh kod anda.
>
> Semasa mempelajari IoT, biasanya lebih mudah untuk meletakkan kunci dalam kod, seperti yang anda lakukan dalam pelajaran terdahulu, tetapi anda mesti memastikan kunci ini tidak dimasukkan ke dalam kawalan kod sumber awam.

Peranti mempunyai 2 kunci dan 2 rentetan sambungan yang sepadan. Ini membolehkan anda memutarkan kunci — iaitu bertukar daripada satu kunci kepada kunci yang lain jika kunci pertama terjejas, kemudian menjana semula kunci pertama.

### Sijil X.509

Apabila anda menggunakan penyulitan asimetri dengan pasangan kunci awam dan/persendirian, anda perlu memberikan kunci awam anda kepada sesiapa sahaja yang mahu menghantar data kepada anda. Masalahnya ialah, bagaimana penerima kunci anda boleh memastikan bahawa kunci itu benar-benar kunci awam anda, dan bukannya milik orang lain yang menyamar sebagai anda? Daripada memberikan kunci, anda boleh memberikan kunci awam anda dalam sijil yang telah disahkan oleh pihak ketiga yang dipercayai, yang dipanggil sijil X.509.

Sijil X.509 ialah dokumen digital yang mengandungi bahagian kunci awam daripada pasangan kunci awam dan/persendirian. Biasanya, sijil ini dikeluarkan oleh salah satu daripada beberapa organisasi dipercayai yang dikenali sebagai [pihak berkuasa pensijilan](https://wikipedia.org/wiki/Certificate_authority) (PA), dan ditandatangani secara digital oleh PA untuk menunjukkan bahawa kunci itu sah dan berasal daripada anda. Anda mempercayai sijil itu dan bahawa kunci awam tersebut milik pihak yang dinyatakan dalam sijil, kerana anda mempercayai PA, sama seperti anda mempercayai pasport atau lesen memandu kerana anda mempercayai negara yang mengeluarkannya. Sijil memerlukan bayaran, jadi anda juga boleh ‘menandatangani sendiri’, iaitu mencipta sijil sendiri yang ditandatangani oleh anda, untuk tujuan pengujian.

> 💁 Anda tidak sepatutnya menggunakan sijil yang ditandatangani sendiri untuk keluaran produksi.

Sijil ini mempunyai beberapa medan, termasuk pihak asal kunci awam itu, butiran PA yang mengeluarkannya, tempoh sahnya dan kunci awam itu sendiri. Sebelum menggunakan sijil, amalan yang baik ialah mengesahkannya dengan memeriksa bahawa sijil itu ditandatangani oleh PA asal.

✅ Anda boleh membaca senarai lengkap medan dalam sijil dalam [Tutorial Microsoft tentang Memahami Sijil Kunci Awam X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Apabila menggunakan sijil X.509, pengirim dan penerima masing-masing mempunyai kunci awam dan persendirian sendiri, serta sijil X.509 yang mengandungi kunci awam. Kemudian, mereka bertukar-tukar sijil X.509 dengan suatu cara, menggunakan kunci awam masing-masing untuk menyulitkan data yang dihantar, dan kunci persendirian sendiri untuk menyahsulit data yang diterima.

![Daripada berkongsi kunci awam, anda boleh berkongsi sijil. Pengguna sijil boleh mengesahkan bahawa sijil itu berasal daripada anda dengan menyemak dengan pihak berkuasa sijil yang menandatanganinya.](../../../../../translated_images/ms/send-message-certificate.9cc576ac1e46b76e.webp)

Satu kelebihan besar menggunakan sijil X.509 ialah sijil itu boleh dikongsi antara peranti. Anda boleh mencipta satu sijil, memuat naiknya ke IoT Hub dan menggunakannya untuk semua peranti anda. Setiap peranti hanya perlu mengetahui kunci persendirian untuk menyahsulit mesej yang diterima daripada IoT Hub.

Sijil yang digunakan oleh peranti anda untuk menyulitkan mesej yang dihantarnya ke IoT Hub diterbitkan oleh Microsoft. Sijil ini sama dengan sijil yang digunakan oleh banyak perkhidmatan Azure dan kadangkala terbina dalam SDK

> 💁 Ingat, kunci awam memang bersifat awam. Kunci awam Azure hanya boleh digunakan untuk menyulitkan data yang dihantar ke Azure, bukan untuk menyahsulitnya, jadi kunci itu boleh dikongsi di mana-mana sahaja, termasuk dalam kod sumber. Sebagai contoh, anda boleh melihatnya dalam [kod sumber Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Terdapat banyak istilah teknikal berkaitan sijil X.509. Anda boleh membaca takrif beberapa istilah yang mungkin anda temui dalam [Panduan mudah tentang istilah teknikal sijil X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Menjana dan menggunakan sijil X.509

Langkah-langkah untuk menjana sijil X.509 ialah:

1. Cipta pasangan kunci awam dan/persendirian. Salah satu algoritma yang paling banyak digunakan untuk menjana pasangan kunci awam dan/persendirian dipanggil [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Serahkan kunci awam bersama data berkaitan untuk ditandatangani, sama ada oleh PA atau dengan menandatangani sendiri

Azure CLI mempunyai arahan untuk mencipta identiti peranti baharu dalam IoT Hub serta menjana pasangan kunci awam dan/persendirian secara automatik dan mencipta sijil yang ditandatangani sendiri.

> 💁 Jika anda mahu melihat langkah-langkahnya dengan terperinci, dan bukannya menggunakan Azure CLI, anda boleh mendapatkannya dalam [Tutorial menggunakan OpenSSL untuk mencipta sijil yang ditandatangani sendiri dalam dokumentasi Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Tugasan - cipta identiti peranti menggunakan sijil X.509

1. Jalankan arahan berikut untuk mendaftarkan identiti peranti baharu sambil menjana kunci dan sijil secara automatik:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Gantikan `<hub_name>` dengan nama yang anda gunakan untuk IoT Hub anda.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Tugasan - gunakan sijil X.509 dalam kod peranti anda

Ikuti panduan yang berkaitan untuk menyambungkan peranti IoT anda ke awan menggunakan sijil X.509:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-x509.md)

---

## 🚀 Cabaran

Terdapat beberapa cara untuk mencipta, mengurus dan memadam perkhidmatan Azure seperti Kumpulan Sumber dan IoT Hub. Salah satu caranya ialah [Portal Azure](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) - antara muka berasaskan web yang menyediakan GUI untuk mengurus perkhidmatan Azure anda.

Pergi ke [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) dan terokai portal itu. Cuba lihat sama ada anda boleh mencipta IoT Hub menggunakan portal, kemudian memadamkannya.

**Petunjuk** - apabila mencipta perkhidmatan melalui portal, anda tidak perlu mencipta Kumpulan Sumber terlebih dahulu; Kumpulan Sumber boleh dicipta semasa anda mencipta perkhidmatan. Pastikan anda memadamkannya apabila selesai!

Anda boleh mendapatkan banyak dokumentasi, tutorial dan panduan tentang Portal Azure dalam [dokumentasi Portal Azure](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Ulasan & Pembelajaran Kendiri

* Baca tentang sejarah kriptografi di [halaman Sejarah kriptografi di Wikipedia](https://wikipedia.org/wiki/History_of_cryptography).
* Baca tentang sijil X.509 di [halaman X.509 di Wikipedia](https://wikipedia.org/wiki/X.509).

## Tugasan

[Bina peranti IoT baharu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->