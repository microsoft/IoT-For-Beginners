# Menyimpan data lokasi

![Gambaran umum pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Pendahuluan

Pada pelajaran sebelumnya, Anda telah mempelajari cara menggunakan sensor GPS untuk mengambil data lokasi. Untuk menggunakan data ini guna memvisualisasikan lokasi truk yang mengangkut makanan beserta perjalanannya, data tersebut perlu dikirim ke layanan IoT di cloud, lalu disimpan di suatu tempat.

Dalam pelajaran ini, Anda akan mempelajari berbagai cara untuk menyimpan data IoT, dan mempelajari cara menyimpan data dari layanan IoT menggunakan kode tanpa server.

Dalam pelajaran ini kita akan membahas:

* [Data terstruktur dan tidak terstruktur](#structured-and-unstructured-data)
* [Mengirim data GPS ke IoT Hub](#send-gps-data-to-an-iot-hub)
* [Jalur panas, hangat, dan dingin](#hot-warm-and-cold-paths)
* [Menangani peristiwa GPS menggunakan kode tanpa server](#handle-gps-events-using-serverless-code)
* [Akun Azure Storage](#azure-storage-accounts)
* [Menghubungkan kode tanpa server ke penyimpanan](#connect-your-serverless-code-to-storage)

## Data terstruktur dan tidak terstruktur

Sistem komputer menangani data, dan data ini memiliki beragam bentuk dan ukuran. Data dapat berupa angka tunggal, teks dalam jumlah besar, video dan gambar, hingga data IoT. Data biasanya dapat dibagi menjadi dua kategori — *terstruktur* data dan *tidak terstruktur* data.

* **Data terstruktur** adalah data dengan struktur kaku yang terdefinisi dengan baik dan tidak berubah, serta biasanya dipetakan ke tabel data yang memiliki hubungan. Salah satu contohnya adalah detail seseorang, termasuk nama, tanggal lahir, dan alamatnya.

* **Data tidak terstruktur** adalah data tanpa struktur kaku yang terdefinisi dengan baik, termasuk data yang strukturnya dapat sering berubah. Salah satu contohnya adalah dokumen, seperti dokumen tertulis atau spreadsheet.

✅ Lakukan riset: Dapatkah Anda memikirkan contoh lain data terstruktur dan tidak terstruktur?

> 💁 Ada juga data semi-terstruktur, yang terstruktur tetapi tidak cocok dimasukkan ke dalam tabel data tetap

Data IoT biasanya dianggap sebagai data tidak terstruktur.

Bayangkan Anda menambahkan perangkat IoT ke armada kendaraan untuk sebuah pertanian komersial besar. Anda mungkin ingin menggunakan perangkat yang berbeda untuk berbagai jenis kendaraan. Contohnya:

* Untuk kendaraan pertanian seperti traktor, Anda memerlukan data GPS untuk memastikan kendaraan tersebut bekerja di lahan yang benar
* Untuk truk pengiriman yang mengangkut makanan ke gudang, Anda memerlukan data GPS serta data kecepatan dan akselerasi untuk memastikan pengemudi berkendara dengan aman, serta identitas pengemudi dan data mulai/berhenti untuk memastikan kepatuhan pengemudi terhadap undang-undang setempat mengenai jam kerja
* Untuk truk berpendingin, Anda juga memerlukan data suhu untuk memastikan makanan tidak menjadi terlalu panas atau dingin dan rusak selama perjalanan

Data ini dapat terus berubah. Misalnya, jika perangkat IoT berada di kabin truk, data yang dikirimnya dapat berubah saat trailernya diganti, contohnya hanya mengirim data suhu ketika menggunakan trailer berpendingin.

✅ Data IoT apa lagi yang mungkin diambil? Pikirkan jenis muatan yang dapat dibawa truk, serta data pemeliharaan.

Data ini berbeda-beda dari satu kendaraan ke kendaraan lainnya, tetapi semuanya dikirim ke layanan IoT yang sama untuk diproses. Layanan IoT harus mampu memproses data tidak terstruktur ini dan menyimpannya dengan cara yang memungkinkan data dicari atau dianalisis, sekaligus mendukung struktur data yang berbeda-beda.

### Penyimpanan SQL vs NoSQL

Basis data adalah layanan yang memungkinkan Anda menyimpan dan mengkueri data. Basis data terbagi menjadi dua jenis — SQL dan NoSQL

#### Basis data SQL

Basis data pertama adalah Sistem Manajemen Basis Data Relasional (RDBMS), atau basis data relasional. Basis data ini juga dikenal sebagai basis data SQL, sesuai nama Structured Query Language (SQL) yang digunakan untuk berinteraksi dengannya guna menambahkan, menghapus, memperbarui, atau mengkueri data. Basis data ini terdiri atas skema — sekumpulan tabel data yang terdefinisi dengan baik, mirip dengan spreadsheet. Setiap tabel memiliki beberapa kolom bernama. Saat memasukkan data, Anda menambahkan satu baris ke tabel dan mengisi nilai di setiap kolom. Hal ini membuat struktur data sangat kaku — meskipun Anda dapat membiarkan kolom kosong, jika ingin menambahkan kolom baru, Anda harus melakukannya di basis data dan mengisi nilai untuk baris yang sudah ada. Basis data ini bersifat relasional, artinya satu tabel dapat memiliki hubungan dengan tabel lain.

![Basis data relasional dengan ID pada tabel User yang berhubungan dengan kolom ID pengguna di tabel pembelian, serta ID pada tabel produk yang berhubungan dengan ID produk di tabel pembelian](../../../../../translated_images/id/sql-database.be160f12bfccefd3.webp)

Misalnya, jika Anda menyimpan detail pribadi pengguna dalam sebuah tabel, Anda akan memiliki semacam ID unik internal untuk setiap pengguna yang digunakan pada baris berisi nama dan alamat pengguna tersebut. Jika kemudian Anda ingin menyimpan detail lain tentang pengguna itu, seperti pembeliannya, dalam tabel lain, Anda akan memiliki satu kolom di tabel baru untuk ID pengguna tersebut. Saat mencari pengguna, Anda dapat menggunakan ID mereka untuk mendapatkan detail pribadi dari satu tabel dan pembelian mereka dari tabel lainnya.

Basis data SQL ideal untuk menyimpan data terstruktur dan ketika Anda ingin memastikan data sesuai dengan skema.

✅ Jika Anda belum pernah menggunakan SQL, luangkan waktu sejenak untuk membaca tentangnya di [halaman SQL di Wikipedia](https://wikipedia.org/wiki/SQL).

Beberapa basis data SQL yang terkenal adalah Microsoft SQL Server, MySQL, dan PostgreSQL.

✅ Lakukan riset: Bacalah tentang beberapa basis data SQL ini dan kemampuannya.

#### Basis data NoSQL

Basis data NoSQL disebut NoSQL karena tidak memiliki struktur kaku seperti basis data SQL. Basis data ini juga dikenal sebagai basis data dokumen karena dapat menyimpan data tidak terstruktur seperti dokumen.

> 💁 Terlepas dari namanya, beberapa basis data NoSQL memungkinkan Anda menggunakan SQL untuk mengueri data.

![Dokumen dalam folder di basis data NoSQL](../../../../../translated_images/id/noqsl-database.62d24ccf5b73f60d.webp)

Basis data NoSQL tidak memiliki skema bawaan yang membatasi cara penyimpanan data. Sebagai gantinya, Anda dapat memasukkan data tidak terstruktur apa pun, biasanya menggunakan dokumen JSON. Dokumen ini dapat diatur ke dalam folder, mirip dengan file di komputer Anda. Setiap dokumen dapat memiliki bidang yang berbeda dari dokumen lainnya — misalnya, jika Anda menyimpan data IoT dari kendaraan pertanian, beberapa dokumen mungkin memiliki bidang untuk data akselerometer dan kecepatan, sementara yang lain mungkin memiliki bidang untuk suhu di dalam trailer. Jika Anda menambahkan jenis truk baru, seperti truk dengan timbangan bawaan untuk melacak berat hasil bumi yang diangkut, perangkat IoT Anda dapat menambahkan bidang baru ini dan data tersebut dapat disimpan tanpa perubahan apa pun pada basis data.

Beberapa basis data NoSQL yang terkenal antara lain Azure CosmosDB, MongoDB, dan CouchDB.

✅ Lakukan riset: Bacalah tentang beberapa basis data NoSQL ini dan kemampuannya.

Dalam pelajaran ini, Anda akan menggunakan penyimpanan NoSQL untuk menyimpan data IoT.

## Mengirim data GPS ke IoT Hub

Pada pelajaran sebelumnya, Anda mengambil data GPS dari sensor GPS yang terhubung ke perangkat IoT. Untuk menyimpan data IoT ini di cloud, Anda perlu mengirimkannya ke layanan IoT. Sekali lagi, Anda akan menggunakan Azure IoT Hub, layanan cloud IoT yang sama dengan yang digunakan di proyek sebelumnya.

![Mengirim telemetri GPS dari perangkat IoT ke IoT Hub](../../../../../translated_images/id/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Tugas - mengirim data GPS ke IoT Hub

1. Buat IoT Hub baru menggunakan tingkat gratis.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat IoT Hub dari proyek 2, pelajaran 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) jika diperlukan.

    Buat Resource Group baru. Beri nama Resource Group baru `gps-sensor`, dan beri IoT Hub baru nama unik berdasarkan `gps-sensor`, seperti `gps-sensor-<your name>`.

    > 💁 Jika Anda masih memiliki IoT Hub dari proyek sebelumnya, Anda dapat menggunakannya kembali. Ingatlah untuk menggunakan nama IoT Hub ini dan Resource Group tempatnya berada saat membuat layanan lain.

1. Tambahkan perangkat baru ke IoT Hub. Beri nama perangkat ini `gps-sensor`. Ambil string koneksi untuk perangkat tersebut.

1. Perbarui kode perangkat Anda untuk mengirim data GPS ke IoT Hub baru menggunakan string koneksi perangkat dari langkah sebelumnya.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk menghubungkan perangkat ke IoT dari proyek 2, pelajaran 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) jika diperlukan.

1. Kirim data GPS dalam format JSON berikut:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Kirim data GPS setiap menit agar jatah pesan harian Anda tidak habis.

Jika menggunakan Wio Terminal, ingatlah untuk menambahkan semua pustaka yang diperlukan dan mengatur waktu menggunakan server NTP. Kode Anda juga perlu memastikan bahwa semua data dari port serial telah dibaca sebelum mengirim lokasi GPS, menggunakan kode yang sudah ada dari pelajaran sebelumnya. Gunakan kode berikut untuk menyusun dokumen JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Jika menggunakan perangkat IoT Virtual, ingatlah untuk menginstal semua pustaka yang diperlukan menggunakan lingkungan virtual.

Untuk Raspberry Pi dan perangkat IoT Virtual, gunakan kode yang sudah ada dari pelajaran sebelumnya untuk mendapatkan nilai lintang dan bujur, lalu kirimkan dalam format JSON yang benar menggunakan kode berikut:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Anda dapat menemukan kode ini di folder [kode/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kode/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) atau [kode/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Jalankan kode perangkat Anda dan pastikan pesan mengalir ke IoT Hub menggunakan perintah `az iot hub monitor-events` CLI.

## Jalur panas, hangat, dan dingin

Data yang mengalir dari perangkat IoT ke cloud tidak selalu diproses secara real time. Sebagian data perlu diproses secara real time, data lainnya dapat diproses beberapa saat kemudian, dan data lainnya lagi dapat diproses jauh setelahnya. Aliran data ke berbagai layanan yang memproses data pada waktu berbeda disebut jalur panas, hangat, dan dingin.

### Jalur panas

Jalur panas mengacu pada data yang perlu diproses secara real time atau hampir real time. Data jalur panas digunakan untuk peringatan, seperti memberi tahu bahwa kendaraan mendekati depo atau suhu di dalam truk berpendingin terlalu tinggi.

Untuk menggunakan data jalur panas, kode Anda akan merespons peristiwa segera setelah diterima oleh layanan cloud.

### Jalur hangat

Jalur hangat mengacu pada data yang dapat diproses sesaat setelah diterima, misalnya untuk pelaporan atau analitik jangka pendek. Data jalur hangat dapat digunakan untuk laporan jarak tempuh kendaraan harian berdasarkan data yang dikumpulkan sehari sebelumnya.

Data jalur hangat disimpan setelah diterima oleh layanan cloud, di dalam suatu jenis penyimpanan yang dapat diakses dengan cepat.

### Jalur dingin

Jalur dingin mengacu pada data historis, yaitu data yang disimpan dalam jangka panjang untuk diproses kapan pun diperlukan. Misalnya, Anda dapat menggunakan jalur dingin untuk membuat laporan jarak tempuh tahunan kendaraan atau menjalankan analitik rute untuk menemukan rute paling optimal guna mengurangi biaya bahan bakar.

Data jalur dingin disimpan di gudang data — basis data yang dirancang untuk menyimpan data dalam jumlah besar yang tidak akan pernah berubah dan dapat dikueri dengan cepat dan mudah. Biasanya, aplikasi cloud Anda memiliki tugas terjadwal yang berjalan pada waktu tetap setiap hari, minggu, atau bulan untuk memindahkan data dari penyimpanan jalur hangat ke gudang data.

✅ Pikirkan data yang telah Anda ambil sejauh ini dalam pelajaran-pelajaran ini. Apakah data tersebut termasuk jalur panas, hangat, atau dingin?

## Menangani peristiwa GPS menggunakan kode tanpa server

Setelah data mengalir ke IoT Hub, Anda dapat menulis kode tanpa server untuk mendengarkan peristiwa yang dipublikasikan ke titik akhir yang kompatibel dengan Event Hub. Ini adalah jalur hangat — data ini akan disimpan dan digunakan dalam pelajaran berikutnya untuk membuat laporan perjalanan.

![Mengirim telemetri GPS dari perangkat IoT ke IoT Hub, lalu ke Azure Functions melalui pemicu event hub](../../../../../translated_images/id/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Tugas - menangani peristiwa GPS menggunakan kode tanpa server

1. Buat aplikasi Azure Functions menggunakan Azure Functions CLI. Gunakan runtime Python dan buat aplikasi di folder bernama `gps-trigger`, serta gunakan nama yang sama untuk nama proyek Functions App. Pastikan Anda membuat lingkungan virtual untuk menggunakannya.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat Proyek Azure Functions dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) jika diperlukan.

1. Tambahkan pemicu peristiwa IoT Hub yang menggunakan titik akhir IoT Hub yang kompatibel dengan Event Hub.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat pemicu peristiwa IoT Hub dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) jika diperlukan.

1. Atur string koneksi titik akhir yang kompatibel dengan Event Hub di `local.settings.json` file, dan gunakan kunci untuk entri tersebut di `function.json` file.

1. Gunakan aplikasi Azurite sebagai emulator penyimpanan lokal

1. Jalankan aplikasi functions Anda untuk memastikan aplikasi menerima peristiwa dari perangkat GPS. Pastikan perangkat IoT Anda juga berjalan dan mengirim data GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Akun Azure Storage

![Logo Azure Storage](../../../../../translated_images/id/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage adalah layanan penyimpanan serbaguna yang dapat menyimpan data dengan berbagai cara. Anda dapat menyimpan data sebagai blob, dalam antrean, dalam tabel, atau sebagai file, dan semuanya sekaligus.

### Penyimpanan blob

Kata *Blob* berarti objek biner besar, tetapi kini menjadi istilah untuk data tak terstruktur apa pun. Anda dapat menyimpan data apa pun di penyimpanan blob, mulai dari dokumen JSON yang berisi data IoT hingga file gambar dan film. Penyimpanan blob menggunakan konsep *kontainer*, yang merupakan wadah bernama tempat Anda dapat menyimpan data, mirip dengan tabel dalam basis data relasional. Kontainer ini dapat memiliki satu folder atau lebih untuk menyimpan blob, dan setiap folder dapat berisi folder lain, mirip dengan cara file disimpan di hard disk komputer Anda.

Anda akan menggunakan penyimpanan blob dalam pelajaran ini untuk menyimpan data IoT.

✅ Cari tahu lebih lanjut: Baca tentang [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Penyimpanan tabel

Penyimpanan tabel memungkinkan Anda menyimpan data semi-terstruktur. Penyimpanan tabel sebenarnya adalah basis data NoSQL, sehingga tidak memerlukan kumpulan tabel yang telah ditentukan sebelumnya. Namun, penyimpanan ini dirancang untuk menyimpan data dalam satu tabel atau lebih, dengan kunci unik untuk menentukan setiap baris.

✅ Cari tahu lebih lanjut: Baca tentang [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Penyimpanan antrean

Penyimpanan antrean memungkinkan Anda menyimpan pesan berukuran hingga 64 KB dalam antrean. Anda dapat menambahkan pesan ke bagian belakang antrean dan membacanya dari bagian depan. Antrean menyimpan pesan tanpa batas waktu selama masih ada ruang penyimpanan. Dengan demikian, pesan dapat disimpan dalam jangka panjang, lalu dibaca saat diperlukan. Misalnya, jika Anda ingin menjalankan tugas bulanan untuk memproses data GPS, Anda dapat menambahkannya ke antrean setiap hari selama sebulan, lalu memproses semua pesan dari antrean pada akhir bulan.

✅ Cari tahu lebih lanjut: Baca tentang [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Penyimpanan file

Penyimpanan file adalah penyimpanan file di cloud, dan aplikasi atau perangkat apa pun dapat terhubung menggunakan protokol standar industri. Anda dapat menulis file ke penyimpanan file, lalu memasangnya sebagai drive di PC atau Mac Anda.

✅ Cari tahu lebih lanjut: Baca tentang [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Hubungkan kode tanpa server Anda ke penyimpanan

Aplikasi fungsi Anda kini perlu terhubung ke penyimpanan blob untuk menyimpan pesan dari IoT Hub. Ada 2 cara untuk melakukannya:

* Di dalam kode fungsi, hubungkan ke penyimpanan blob menggunakan SDK Python untuk penyimpanan blob, lalu tulis data sebagai blob
* Gunakan pengikatan fungsi output untuk mengikat nilai yang dikembalikan fungsi ke penyimpanan blob, dan simpan blob secara otomatis

Dalam pelajaran ini, Anda akan menggunakan SDK Python untuk melihat cara berinteraksi dengan penyimpanan blob.

![Mengirim telemetri GPS dari perangkat IoT ke IoT Hub, lalu ke Azure Functions melalui pemicu event hub, kemudian menyimpannya ke penyimpanan blob](../../../../../translated_images/id/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Data akan disimpan sebagai blob JSON dengan format berikut:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Tugas - hubungkan kode tanpa server Anda ke penyimpanan

1. Buat akun Azure Storage. Beri nama seperti `gps<your name>`.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat akun penyimpanan dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  jika diperlukan.

    Jika Anda masih memiliki akun penyimpanan dari proyek sebelumnya, Anda dapat menggunakannya kembali.

    > 💁 Anda dapat menggunakan akun penyimpanan yang sama untuk menerapkan aplikasi Azure Functions nanti dalam pelajaran ini.

1. Jalankan perintah berikut untuk mendapatkan string koneksi akun penyimpanan:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Ganti `<storage_name>` dengan nama akun penyimpanan yang Anda buat pada langkah sebelumnya.

1. Tambahkan entri baru ke file `local.settings.json` untuk string koneksi akun penyimpanan Anda, menggunakan nilai dari langkah sebelumnya. Beri nama `STORAGE_CONNECTION_STRING`

1. Tambahkan kode berikut ke file `requirements.txt` untuk memasang paket Pip Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Pasang paket dari file ini di lingkungan virtual Anda.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Di file `__init__.py` untuk `iot-hub-trigger`, tambahkan pernyataan impor berikut:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modul `json` system akan digunakan untuk membaca dan menulis JSON, modul `os` system akan digunakan untuk membaca string koneksi, dan modul `uuid` system akan digunakan untuk membuat ID unik untuk pembacaan GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Sebelum metode `main` , tambahkan fungsi pembantu berikut:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    SDK blob Python tidak memiliki metode pembantu untuk membuat kontainer jika belum ada. Kode ini akan memuat string koneksi dari file `local.settings.json` atau Application Settings setelah diterapkan ke cloud (;)lalu membuat kelas `BlobServiceClient` dari string tersebut untuk berinteraksi dengan akun penyimpanan blob. Kode ini kemudian menelusuri semua kontainer di akun penyimpanan blob, mencari kontainer dengan nama yang diberikan. Jika menemukannya, kode akan mengembalikan kelas `ContainerClient` yang dapat berinteraksi dengan kontainer untuk membuat blob. Jika tidak menemukannya, kontainer akan dibuat dan klien untuk kontainer baru tersebut akan dikembalikan.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Tidak seperti data kelembapan tanah, dengan kode ini kita ingin menyimpan setiap peristiwa. Jadi, tambahkan kode berikut di dalam perulangan `for event in events:` pada fungsi `main` , di bawah pernyataan `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Kode ini mendapatkan ID perangkat dari metadata peristiwa, lalu menggunakannya untuk membuat nama blob. Blob dapat disimpan dalam folder, dan ID perangkat akan digunakan sebagai nama folder. Dengan begitu, semua peristiwa GPS dari setiap perangkat akan berada dalam satu folder. Nama blob adalah folder ini, diikuti nama dokumen yang dipisahkan dengan garis miring, seperti jalur di Linux dan macOS (serta Windows, meskipun Windows menggunakan garis miring terbalik). Nama dokumen adalah ID unik yang dibuat menggunakan modul Python `uuid` , dengan jenis file `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Tambahkan kode berikut di bawah ini:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Kode ini mendapatkan klien kontainer menggunakan kelas pembantu `get_or_create_container` , lalu mendapatkan objek klien blob menggunakan nama blob. Klien blob ini dapat merujuk ke blob yang sudah ada, atau, seperti dalam kasus ini, ke blob baru.

1. Tambahkan kode berikut setelah ini:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Kode ini menyusun isi blob yang akan ditulis ke penyimpanan blob. Isinya berupa dokumen JSON yang memuat ID perangkat, waktu telemetri dikirim ke IoT Hub, dan koordinat GPS dari telemetri.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Tambahkan kode berikut di bawah ini:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Kode ini mencatat bahwa blob akan segera ditulis beserta detailnya, lalu mengunggah isi blob sebagai konten blob baru.

1. Jalankan aplikasi Functions. Anda akan melihat blob untuk semua peristiwa GPS ditulis pada output:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Pastikan Anda tidak menjalankan pemantau peristiwa IoT Hub pada saat yang sama.

> 💁 Anda dapat menemukan kode ini di folder [kode/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Tugas - verifikasi blob yang diunggah

1. Untuk melihat blob yang dibuat, Anda dapat menggunakan [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), alat gratis yang memungkinkan Anda melihat dan mengelola akun penyimpanan, atau menggunakan CLI.

    1. Untuk menggunakan CLI, Anda perlu memiliki kunci akun terlebih dahulu. Jalankan perintah berikut untuk mendapatkan kunci ini:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Ganti `<storage_name>` dengan nama akun penyimpanan.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Ganti `<storage_name>` dengan nama akun penyimpanan, dan `<key1>` dengan nilai `key1` yang Anda salin pada langkah terakhir.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Unduh salah satu blob menggunakan perintah berikut:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Ganti `<storage_name>` dengan nama akun penyimpanan, dan `<key1>` dengan nilai `key1` yang Anda salin pada langkah sebelumnya.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Tugas - terapkan aplikasi Functions Anda ke cloud

Setelah aplikasi Functions Anda berfungsi, Anda dapat menerapkannya ke cloud.

1. Buat aplikasi Azure Functions baru menggunakan akun penyimpanan yang Anda buat sebelumnya. Beri nama seperti `gps-sensor-` dan tambahkan pengenal unik di bagian akhir, seperti beberapa kata acak atau nama Anda.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat aplikasi Functions dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) jika diperlukan.

1. Unggah nilai `IOT_HUB_CONNECTION_STRING` dan `STORAGE_CONNECTION_STRING` ke Application Settings

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk mengunggah Application Settings dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) jika diperlukan.

1. Terapkan aplikasi Functions lokal Anda ke cloud.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk menerapkan aplikasi Functions dari proyek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) jika diperlukan.

---

## 🚀 Tantangan

Data GPS tidak sepenuhnya akurat, dan lokasi yang terdeteksi dapat meleset beberapa meter, bahkan lebih, terutama di terowongan dan area dengan gedung-gedung tinggi.

Pikirkan bagaimana navigasi satelit dapat mengatasi hal ini. Data apa yang dimiliki sistem navigasi satelit Anda yang dapat membantunya membuat prediksi lokasi Anda dengan lebih baik?

## Kuis pascapelajaran

[Kuis pascapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Tinjauan & Belajar Mandiri

* Baca tentang data terstruktur di [halaman model data di Wikipedia](https://wikipedia.org/wiki/Data_model)
* Baca tentang data semi-terstruktur di [halaman data semi-terstruktur di Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Baca tentang data tak terstruktur di [halaman data tak terstruktur di Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Baca lebih lanjut tentang Azure Storage dan berbagai jenis penyimpanan di [dokumentasi Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Tugas

[Pelajari pengikatan fungsi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->