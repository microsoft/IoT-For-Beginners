# Simpan data lokasi

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk versi yang lebih besar.

## Kuiz sebelum pelajaran

[Kuiz sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Pengenalan

Dalam pelajaran yang lalu, anda telah belajar cara menggunakan sensor GPS untuk menangkap data lokasi. Untuk menggunakan data ini bagi memvisualisasikan lokasi trak yang membawa muatan makanan dan perjalanannya, data tersebut perlu dihantar kepada perkhidmatan IoT di awan, kemudian disimpan di suatu tempat.

Dalam pelajaran ini, anda akan mempelajari pelbagai cara untuk menyimpan data IoT dan cara menyimpan data daripada perkhidmatan IoT anda menggunakan kod tanpa pelayan.

Dalam pelajaran ini, kita akan membincangkan:

* [Data berstruktur dan tidak berstruktur](#structured-and-unstructured-data)
* [Hantar data GPS ke IoT Hub](#send-gps-data-to-an-iot-hub)
* [Laluan panas, suam dan sejuk](#hot-warm-and-cold-paths)
* [Kendalikan peristiwa GPS menggunakan kod tanpa pelayan](#handle-gps-events-using-serverless-code)
* [Akaun Storan Azure](#azure-storage-accounts)
* [Sambungkan kod tanpa pelayan anda kepada storan](#connect-your-serverless-code-to-storage)

## Data berstruktur dan tidak berstruktur

Sistem komputer mengendalikan data, dan data ini hadir dalam pelbagai bentuk dan saiz. Data boleh terdiri daripada nombor tunggal, teks dalam jumlah besar, video dan imej, hinggalah data IoT. Data biasanya boleh dibahagikan kepada salah satu daripada dua kategori - *berstruktur* data dan *tidak berstruktur* data.

* **Data berstruktur** ialah data dengan struktur tegar yang ditakrifkan dengan baik, yang tidak berubah dan biasanya dipetakan kepada jadual data yang mempunyai hubungan. Contohnya ialah butiran peribadi seseorang, termasuk nama, tarikh lahir dan alamatnya.

* **Data tidak berstruktur** ialah data tanpa struktur tegar yang ditakrifkan dengan baik, termasuk data yang strukturnya boleh kerap berubah. Contohnya ialah dokumen seperti dokumen bertulis atau hamparan.

✅ Buat sedikit kajian: Bolehkah anda fikirkan contoh lain bagi data berstruktur dan tidak berstruktur?

> 💁 Terdapat juga data separa berstruktur yang berstruktur tetapi tidak sesuai dengan jadual data tetap

Data IoT biasanya dianggap sebagai data tidak berstruktur.

Bayangkan anda menambahkan peranti IoT pada armada kenderaan untuk sebuah ladang komersial yang besar. Anda mungkin mahu menggunakan peranti berlainan untuk jenis kenderaan yang berlainan. Contohnya:

* Bagi kenderaan ladang seperti traktor, anda mahukan data GPS untuk memastikan kenderaan itu bekerja di ladang yang betul
* Bagi trak penghantaran yang mengangkut makanan ke gudang, anda mahukan data GPS serta data kelajuan dan pecutan untuk memastikan pemandu memandu dengan selamat, serta identiti pemandu dan data mula/dan henti untuk memastikan pematuhan pemandu terhadap undang-undang tempatan tentang waktu bekerja
* Bagi trak berpendingin, anda juga mahukan data suhu untuk memastikan makanan tidak menjadi terlalu panas atau sejuk lalu rosak semasa dalam perjalanan

Data ini boleh berubah secara berterusan. Contohnya, jika peranti IoT berada di dalam kabin trak, data yang dihantarnya mungkin berubah apabila treler ditukar. Misalnya, peranti itu hanya menghantar data suhu apabila treler berpendingin digunakan.

✅ Apakah data IoT lain yang mungkin ditangkap? Fikirkan jenis muatan yang boleh dibawa oleh trak, serta data penyelenggaraan.

Data ini berbeza-beza antara kenderaan, tetapi semuanya dihantar kepada perkhidmatan IoT yang sama untuk diproses. Perkhidmatan IoT perlu dapat memproses data tidak berstruktur ini dan menyimpannya dengan cara yang membolehkan data itu dicari atau dianalisis, sambil menyokong struktur data yang berbeza-beza.

### Storan SQL berbanding NoSQL

Pangkalan data ialah perkhidmatan yang membolehkan anda menyimpan dan membuat pertanyaan terhadap data. Pangkalan data terbahagi kepada dua jenis - SQL dan NoSQL

#### Pangkalan data SQL

Pangkalan data yang pertama ialah Sistem Pengurusan Pangkalan Data Hubungan (RDBMS), atau pangkalan data hubungan. Pangkalan data ini juga dikenali sebagai pangkalan data SQL, sempena Bahasa Pertanyaan Berstruktur (SQL) yang digunakan untuk berinteraksi dengannya bagi menambah, membuang, mengemas kini atau membuat pertanyaan terhadap data. Pangkalan data ini terdiri daripada skema - set jadual data yang ditakrifkan dengan baik, serupa dengan hamparan. Setiap jadual mempunyai berbilang lajur bernama. Apabila anda memasukkan data, anda menambah satu baris pada jadual dengan meletakkan nilai dalam setiap lajur. Ini memastikan data kekal dalam struktur yang sangat tegar - walaupun anda boleh membiarkan lajur kosong, jika anda mahu menambah lajur baharu, anda perlu melakukannya pada pangkalan data dan mengisi nilai untuk baris sedia ada. Pangkalan data ini bersifat hubungan - iaitu satu jadual boleh mempunyai hubungan dengan jadual yang lain.

![Pangkalan data hubungan yang memadankan ID dalam jadual User dengan lajur ID pengguna dalam jadual purchases, dan ID dalam jadual products dengan ID produk dalam jadual purchases](../../../../../translated_images/ms/sql-database.be160f12bfccefd3.webp)

Contohnya, jika anda menyimpan butiran peribadi pengguna dalam sebuah jadual, anda akan mempunyai sejenis ID unik dalaman bagi setiap pengguna yang digunakan dalam satu baris jadual yang mengandungi nama dan alamat pengguna tersebut. Jika anda kemudian mahu menyimpan butiran lain tentang pengguna itu, seperti pembeliannya, dalam jadual lain, anda akan mempunyai satu lajur dalam jadual baharu untuk ID pengguna tersebut. Apabila anda mencari pengguna, anda boleh menggunakan ID mereka untuk mendapatkan butiran peribadi daripada satu jadual dan pembelian mereka daripada jadual yang lain.

Pangkalan data SQL sesuai untuk menyimpan data berstruktur dan apabila anda mahu memastikan data sepadan dengan skema anda.

✅ Jika anda belum pernah menggunakan SQL, luangkan sedikit masa untuk membacanya di [halaman SQL di Wikipedia](https://wikipedia.org/wiki/SQL).

Antara pangkalan data SQL yang terkenal ialah Microsoft SQL Server, MySQL dan PostgreSQL.

✅ Buat sedikit kajian: Baca tentang beberapa pangkalan data SQL ini dan keupayaannya.

#### Pangkalan data NoSQL

Pangkalan data NoSQL dinamakan NoSQL kerana strukturnya tidak setegar pangkalan data SQL. Pangkalan data ini juga dikenali sebagai pangkalan data dokumen kerana boleh menyimpan data tidak berstruktur seperti dokumen.

> 💁 Walaupun namanya begitu, sesetengah pangkalan data NoSQL membolehkan anda menggunakan SQL untuk membuat pertanyaan terhadap data.

![Dokumen dalam folder dalam pangkalan data NoSQL](../../../../../translated_images/ms/noqsl-database.62d24ccf5b73f60d.webp)

Pangkalan data NoSQL tidak mempunyai skema pratakrif yang mengehadkan cara data disimpan. Sebaliknya, anda boleh memasukkan sebarang data tidak berstruktur, biasanya menggunakan dokumen JSON. Dokumen ini boleh disusun ke dalam folder, seperti fail pada komputer anda. Setiap dokumen boleh mempunyai medan yang berbeza daripada dokumen lain - contohnya, jika anda menyimpan data IoT daripada kenderaan ladang anda, sesetengah dokumen mungkin mempunyai medan untuk data pecutan dan kelajuan, manakala yang lain mungkin mempunyai medan untuk suhu dalam treler. Jika anda menambah jenis trak baharu, seperti trak yang mempunyai penimbang terbina dalam untuk menjejak berat hasil yang dibawa, peranti IoT anda boleh menambah medan baharu ini dan data itu boleh disimpan tanpa sebarang perubahan pada pangkalan data.

Antara pangkalan data NoSQL yang terkenal termasuk Azure CosmosDB, MongoDB dan CouchDB.

✅ Buat sedikit kajian: Baca tentang beberapa pangkalan data NoSQL ini dan keupayaannya.

Dalam pelajaran ini, anda akan menggunakan storan NoSQL untuk menyimpan data IoT.

## Hantar data GPS ke IoT Hub

Dalam pelajaran yang lalu, anda menangkap data GPS daripada sensor GPS yang disambungkan kepada peranti IoT anda. Untuk menyimpan data IoT ini di awan, anda perlu menghantarnya kepada perkhidmatan IoT. Sekali lagi, anda akan menggunakan Azure IoT Hub, iaitu perkhidmatan awan IoT yang sama seperti yang digunakan dalam projek sebelumnya.

![Menghantar telemetri GPS daripada peranti IoT ke IoT Hub](../../../../../translated_images/ms/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Tugasan - hantar data GPS ke IoT Hub

1. Cipta IoT Hub baharu menggunakan peringkat percuma.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta IoT Hub daripada projek 2, pelajaran 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) jika perlu.

    Ingat untuk mencipta Resource Group baharu. Namakan Resource Group baharu itu `gps-sensor`, dan berikan nama unik berdasarkan `gps-sensor`kepada IoT Hub baharu, seperti `gps-sensor-<your name>`.

    > 💁 Jika anda masih mempunyai IoT Hub daripada projek sebelumnya, anda boleh menggunakannya semula. Ingat untuk menggunakan nama IoT Hub ini dan Resource Group tempatnya berada semasa mencipta perkhidmatan lain.

1. Tambahkan peranti baharu pada IoT Hub. Namakan peranti ini `gps-sensor`. Dapatkan rentetan sambungan untuk peranti itu.

1. Kemas kini kod peranti anda untuk menghantar data GPS ke IoT Hub baharu menggunakan rentetan sambungan peranti daripada langkah sebelumnya.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menyambungkan peranti anda kepada IoT daripada projek 2, pelajaran 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) jika perlu.

1. Apabila menghantar data GPS, hantarkannya sebagai JSON dalam format berikut:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Hantar data GPS setiap minit supaya anda tidak menggunakan semua kuota mesej harian.

Jika anda menggunakan Wio Terminal, ingat untuk menambah semua pustaka yang diperlukan dan menetapkan masa menggunakan pelayan NTP. Kod anda juga perlu memastikan bahawa semua data daripada port bersiri telah dibaca sebelum menghantar lokasi GPS, dengan menggunakan kod sedia ada daripada pelajaran yang lalu. Gunakan kod berikut untuk membina dokumen JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Jika anda menggunakan peranti IoT Maya, ingat untuk memasang semua pustaka yang diperlukan menggunakan persekitaran maya.

Bagi Raspberry Pi dan peranti IoT Maya, gunakan kod sedia ada daripada pelajaran yang lalu untuk mendapatkan nilai latitud dan longitud, kemudian hantarkannya dalam format JSON yang betul menggunakan kod berikut:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Anda boleh mendapatkan kod ini dalam folder [kod/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kod/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) atau [kod/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Jalankan kod peranti anda dan pastikan mesej mengalir masuk ke IoT Hub menggunakan `az iot hub monitor-events` arahan CLI.

## Laluan panas, suam dan sejuk

Data yang mengalir daripada peranti IoT ke awan tidak semestinya diproses dalam masa nyata. Sesetengah data perlu diproses dalam masa nyata, data lain boleh diproses tidak lama kemudian, manakala data yang lain boleh diproses jauh kemudian. Aliran data ke perkhidmatan berbeza yang memproses data pada masa berlainan dikenali sebagai laluan panas, suam dan sejuk.

### Laluan panas

Laluan panas merujuk kepada data yang perlu diproses dalam masa nyata atau hampir masa nyata. Anda akan menggunakan data laluan panas untuk amaran, seperti menerima amaran bahawa kenderaan sedang menghampiri depoh atau suhu dalam trak berpendingin terlalu tinggi.

Untuk menggunakan data laluan panas, kod anda akan bertindak balas terhadap peristiwa sebaik sahaja perkhidmatan awan anda menerimanya.

### Laluan suam

Laluan suam merujuk kepada data yang boleh diproses seketika selepas diterima, contohnya untuk pelaporan atau analisis jangka pendek. Anda akan menggunakan data laluan suam untuk laporan harian tentang jarak perjalanan kenderaan, berdasarkan data yang dikumpulkan pada hari sebelumnya.

Data laluan suam disimpan sebaik sahaja diterima oleh perkhidmatan awan, dalam sejenis storan yang boleh diakses dengan pantas.

### Laluan sejuk

Laluan sejuk merujuk kepada data sejarah, iaitu data disimpan untuk jangka panjang dan diproses apabila diperlukan. Contohnya, anda boleh menggunakan laluan sejuk untuk mendapatkan laporan jarak perjalanan tahunan kenderaan atau menjalankan analisis laluan bagi mencari laluan paling optimum untuk mengurangkan kos bahan api.

Data laluan sejuk disimpan dalam gudang data - pangkalan data yang direka untuk menyimpan sejumlah besar data yang tidak akan berubah dan boleh dibuat pertanyaan terhadapnya dengan pantas dan mudah. Biasanya, anda akan mempunyai tugas berkala dalam aplikasi awan anda yang dijalankan pada waktu tetap setiap hari, minggu atau bulan untuk memindahkan data daripada storan laluan suam ke dalam gudang data.

✅ Fikirkan tentang data yang telah anda tangkap setakat ini dalam pelajaran-pelajaran ini. Adakah data itu daripada laluan panas, suam atau sejuk?

## Kendalikan peristiwa GPS menggunakan kod tanpa pelayan

Setelah data mengalir masuk ke IoT Hub, anda boleh menulis kod tanpa pelayan untuk mendengar peristiwa yang diterbitkan ke titik akhir yang serasi dengan Event Hub. Inilah laluan suam - data ini akan disimpan dan digunakan dalam pelajaran seterusnya untuk melaporkan perjalanan.

![Menghantar telemetri GPS daripada peranti IoT ke IoT Hub, kemudian ke Azure Functions melalui pencetus event hub](../../../../../translated_images/ms/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Tugasan - kendalikan peristiwa GPS menggunakan kod tanpa pelayan

1. Cipta aplikasi Azure Functions menggunakan Azure Functions CLI. Gunakan masa jalan Python dan cipta aplikasi itu dalam folder bernama `gps-trigger`, serta gunakan nama yang sama untuk nama projek Functions App. Pastikan anda mencipta persekitaran maya untuk digunakan bagi tujuan ini.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta Projek Azure Functions daripada projek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) jika perlu.

1. Tambahkan pencetus peristiwa IoT Hub yang menggunakan titik akhir IoT Hub yang serasi dengan Event Hub.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta pencetus peristiwa IoT Hub daripada projek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) jika perlu.

1. Tetapkan rentetan sambungan titik akhir yang serasi dengan Event Hub dalam fail `local.settings.json` , dan gunakan kunci untuk entri itu dalam fail `function.json` .

1. Gunakan aplikasi Azurite sebagai emulator storan setempat

1. Jalankan aplikasi functions anda untuk memastikan aplikasi itu menerima peristiwa daripada peranti GPS anda. Pastikan peranti IoT anda juga sedang berjalan dan menghantar data GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Akaun Azure Storage

![Logo Azure Storage](../../../../../translated_images/ms/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts ialah perkhidmatan storan serba guna yang boleh menyimpan data dalam pelbagai cara. Anda boleh menyimpan data sebagai blob, dalam baris gilir, dalam jadual atau sebagai fail, semuanya pada masa yang sama.

### Storan blob

Perkataan *Blob* bermaksud objek binari besar, tetapi istilah ini kini digunakan untuk sebarang data tidak berstruktur. Anda boleh menyimpan apa-apa data dalam storan blob, daripada dokumen JSON yang mengandungi data IoT hingga fail imej dan filem. Storan blob mempunyai konsep *bekas*, yang dinamakan seperti baldi, tempat anda boleh menyimpan data, serupa dengan jadual dalam pangkalan data hubungan. Bekas ini boleh mempunyai satu atau lebih folder untuk menyimpan blob, dan setiap folder boleh mengandungi folder lain, serupa dengan cara fail disimpan pada cakera keras komputer anda.

Anda akan menggunakan storan blob dalam pelajaran ini untuk menyimpan data IoT.

✅ Buat sedikit kajian: Baca tentang [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Storan jadual

Storan jadual membolehkan anda menyimpan data separa berstruktur. Storan jadual sebenarnya ialah pangkalan data NoSQL, jadi ia tidak memerlukan set jadual yang ditakrifkan terlebih dahulu, tetapi direka untuk menyimpan data dalam satu atau lebih jadual, dengan kunci unik untuk mengenal pasti setiap baris.

✅ Buat sedikit kajian: Baca tentang [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Storan baris gilir

Storan baris gilir membolehkan anda menyimpan mesej bersaiz sehingga 64KB dalam baris gilir. Anda boleh menambah mesej di hujung baris gilir dan membacanya dari hadapan. Baris gilir menyimpan mesej selama-lamanya selagi masih terdapat ruang storan, jadi mesej boleh disimpan untuk jangka masa panjang, kemudian dibaca apabila diperlukan. Contohnya, jika anda mahu menjalankan tugas bulanan untuk memproses data GPS, anda boleh menambahkannya ke baris gilir setiap hari selama sebulan, kemudian pada penghujung bulan memproses semua mesej daripada baris gilir.

✅ Buat sedikit kajian: Baca tentang [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Storan fail

Storan fail ialah penyimpanan fail di awan, dan mana-mana aplikasi atau peranti boleh bersambung menggunakan protokol piawaian industri. Anda boleh menulis fail ke storan fail, kemudian melekapkannya sebagai pemacu pada PC atau Mac anda.

✅ Buat sedikit kajian: Baca tentang [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Sambungkan kod tanpa pelayan anda kepada storan

Aplikasi fungsi anda kini perlu bersambung kepada storan blob untuk menyimpan mesej daripada IoT Hub. Terdapat 2 cara untuk berbuat demikian:

* Dalam kod fungsi, sambung kepada storan blob menggunakan SDK Python storan blob dan tulis data sebagai blob
* Gunakan pengikatan fungsi output untuk mengikat nilai pulangan fungsi kepada storan blob dan menyimpan blob secara automatik

Dalam pelajaran ini, anda akan menggunakan SDK Python untuk melihat cara berinteraksi dengan storan blob.

![Menghantar telemetri GPS daripada peranti IoT ke IoT Hub, kemudian ke Azure Functions melalui pencetus hab peristiwa, lalu menyimpannya ke storan blob](../../../../../translated_images/ms/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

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

### Tugas - sambungkan kod tanpa pelayan anda kepada storan

1. Cipta akaun Azure Storage. Namakannya sesuatu seperti `gps<your name>`.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta akaun storan daripada projek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  jika perlu.

    Jika anda masih mempunyai akaun storan daripada projek sebelumnya, anda boleh menggunakannya semula.

    > 💁 Anda boleh menggunakan akaun storan yang sama untuk menggunakan aplikasi Azure Functions anda kemudian dalam pelajaran ini.

1. Jalankan arahan berikut untuk mendapatkan rentetan sambungan bagi akaun storan:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Gantikan `<storage_name>` dengan nama akaun storan yang anda cipta dalam langkah sebelumnya.

1. Tambahkan entri baharu pada fail `local.settings.json` untuk rentetan sambungan akaun storan anda, menggunakan nilai daripada langkah sebelumnya. Namakannya `STORAGE_CONNECTION_STRING`

1. Tambahkan yang berikut pada fail `requirements.txt` untuk memasang pakej Azure storage Pip:

    ```sh
    azure-storage-blob
    ```

    Pasang pakej daripada fail ini dalam persekitaran maya anda.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Dalam fail `__init__.py` untuk `iot-hub-trigger`, tambahkan pernyataan import berikut:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modul `json` akan digunakan untuk membaca dan menulis JSON, modul `os` akan digunakan untuk membaca rentetan sambungan, modul `uuid` akan digunakan untuk menjana ID unik bagi bacaan GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Sebelum kaedah `main` , tambahkan fungsi pembantu berikut:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    SDK blob Python tidak mempunyai kaedah pembantu untuk mencipta bekas jika bekas itu belum wujud. Kod ini akan memuatkan rentetan sambungan daripada fail `local.settings.json` atau Tetapan Aplikasi selepas digunakan ke awan (Kemudian ia akan mencipta kelas)daripadanya untuk berinteraksi dengan akaun storan blob. Seterusnya, kod akan mengulangi semua bekas bagi akaun storan blob, mencari bekas yang mempunyai nama yang diberikan. Jika ditemui, kod akan mengembalikan kelas `BlobServiceClient` yang boleh berinteraksi dengan bekas untuk mencipta blob. Jika tidak ditemui, bekas akan dicipta dan klien untuk bekas baharu itu akan dikembalikan. `ContainerClient` Berbeza dengan data kelembapan tanah, dengan kod ini kita mahu menyimpan setiap peristiwa. Oleh itu, tambahkan kod berikut di dalam gelung

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. dalam fungsi `for event in events:` , di bawah pernyataan `main` : `logging` Kod ini mendapatkan ID peranti daripada metadata peristiwa, kemudian menggunakannya untuk mencipta nama blob. Blob boleh disimpan dalam folder, dan ID peranti akan digunakan sebagai nama folder, supaya setiap peranti mempunyai semua peristiwa GPS dalam satu folder. Nama blob terdiri daripada folder ini, diikuti dengan nama dokumen yang dipisahkan menggunakan garis miring ke hadapan, serupa dengan laluan Linux dan macOS

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    serta Windows, tetapi Windows menggunakan garis miring ke belakang (. Nama dokumen ialah ID unik yang dijana menggunakan modul Python), dengan jenis fail `uuid` . `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Tambahkan kod berikut di bawah ini:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Kod ini mendapatkan klien bekas menggunakan kelas pembantu `get_or_create_container` , kemudian mendapatkan objek klien blob menggunakan nama blob. Klien blob ini boleh merujuk kepada blob sedia ada atau, seperti dalam kes ini, blob baharu.

1. Tambahkan kod berikut selepas ini:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Kod ini membina isi blob yang akan ditulis ke storan blob. Ia ialah dokumen JSON yang mengandungi ID peranti, masa telemetri dihantar ke IoT Hub dan koordinat GPS daripada telemetri.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Tambahkan yang berikut di bawah kod ini:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Kod ini merekodkan bahawa blob akan ditulis berserta butirannya, kemudian memuat naik isi blob sebagai kandungan blob baharu.

1. Jalankan aplikasi Functions. Anda akan melihat blob ditulis untuk semua peristiwa GPS dalam output:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Pastikan anda tidak menjalankan pemantau peristiwa IoT Hub pada masa yang sama.

> 💁 Anda boleh menemui kod ini dalam folder [kod/fungsi](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Tugas - sahkan blob yang dimuat naik

1. Untuk melihat blob yang dicipta, anda boleh menggunakan [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), alat percuma yang membolehkan anda melihat dan mengurus akaun storan, atau menggunakan CLI.

    1. Untuk menggunakan CLI, anda perlu mendapatkan kunci akaun terlebih dahulu. Jalankan arahan berikut untuk mendapatkan kunci ini:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Gantikan `<storage_name>` dengan nama akaun storan.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Gantikan `<storage_name>` dengan nama akaun storan, dan `<key1>` dengan nilai `key1` yang anda salin dalam langkah terakhir.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Muat turun salah satu blob menggunakan arahan berikut:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Gantikan `<storage_name>` dengan nama akaun storan, dan `<key1>` dengan nilai `key1` yang anda salin dalam langkah terdahulu.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Tugas - gunakan aplikasi Functions anda ke awan

Memandangkan aplikasi Function anda kini berfungsi, anda boleh menggunakannya ke awan.

1. Cipta aplikasi Azure Functions baharu menggunakan akaun storan yang anda cipta sebelum ini. Namakannya sesuatu seperti `gps-sensor-` dan tambahkan pengecam unik di hujungnya, seperti beberapa perkataan rawak atau nama anda.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta aplikasi Functions daripada projek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) jika perlu.

1. Muat naik nilai `IOT_HUB_CONNECTION_STRING` dan `STORAGE_CONNECTION_STRING` ke Tetapan Aplikasi

    > ⚠️ Anda boleh merujuk kepada [arahan untuk memuat naik Tetapan Aplikasi daripada projek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) jika perlu.

1. Gunakan aplikasi Functions setempat anda ke awan.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menggunakan aplikasi Functions anda daripada projek 2, pelajaran 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) jika perlu.

---

## 🚀 Cabaran

Data GPS tidak begitu tepat, dan lokasi yang dikesan mungkin tersasar beberapa meter atau lebih, terutamanya di dalam terowong dan kawasan yang mempunyai bangunan tinggi.

Fikirkan bagaimana navigasi satelit boleh mengatasi masalah ini? Apakah data yang dimiliki oleh sistem navigasi satelit anda yang membolehkannya membuat ramalan yang lebih baik tentang lokasi anda?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Ulasan & Pembelajaran Kendiri

* Baca tentang data berstruktur di [halaman model data di Wikipedia](https://wikipedia.org/wiki/Data_model)
* Baca tentang data separa berstruktur di [halaman data separa berstruktur di Wikipedia](https://wikipedia.org/wiki/Semi-structured_data)
* Baca tentang data tidak berstruktur di [halaman data tidak berstruktur di Wikipedia](https://wikipedia.org/wiki/Unstructured_data)
* Baca lebih lanjut tentang Azure Storage dan pelbagai jenis storan dalam [dokumentasi Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Tugasan

[Kaji pengikatan fungsi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->