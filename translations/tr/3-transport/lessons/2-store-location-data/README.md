# Mağaza konum verileri

![Bu dersin çizimli notlarla özeti](../../../../../translated_images/tr/lesson-12.ca7f53039712a3ec.webp)

> Çizimli not: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Giriş

Önceki derste konum verilerini yakalamak için GPS sensörünü nasıl kullanacağınızı öğrendiniz. Yiyecek yüklü bir kamyonun konumunu ve yolculuğunu görselleştirmek için bu verilerin buluttaki bir IoT hizmetine gönderilmesi ve ardından bir yerde depolanması gerekir.

Bu derste IoT verilerini depolamanın farklı yollarını öğrenecek ve sunucusuz kod kullanarak IoT hizmetinizden gelen verileri nasıl depolayacağınızı göreceksiniz.

Bu derste şunları ele alacağız:

* [Yapılandırılmış ve yapılandırılmamış veriler](#structured-and-unstructured-data)
* [GPS verilerini IoT Hub'a gönderme](#send-gps-data-to-an-iot-hub)
* [Sıcak, ılık ve soğuk yollar](#hot-warm-and-cold-paths)
* [Sunucusuz kod kullanarak GPS olaylarını işleme](#handle-gps-events-using-serverless-code)
* [Azure Depolama Hesapları](#azure-storage-accounts)
* [Sunucusuz kodunuzu depolamaya bağlama](#connect-your-serverless-code-to-storage)

## Yapılandırılmış ve yapılandırılmamış veriler

Bilgisayar sistemleri verilerle çalışır ve bu veriler çok çeşitli şekil ve boyutlarda olabilir. Tek bir sayıdan büyük miktarda metne, videolara ve görsellere, hatta IoT verilerine kadar değişebilir. Veriler genellikle iki kategoriden birine ayrılabilir: *yapılandırılmış* veri ve *yapılandırılmamış* veri.

* **Yapılandırılmış veri** iyi tanımlanmış, katı bir yapıya sahip olan ve değişmeyen veridir; genellikle ilişkileri olan veri tablolarıyla eşleşir. Örneğin, bir kişinin adı, doğum tarihi ve adresi gibi bilgileri verilebilir.

* **Yapılandırılmamış veri** iyi tanımlanmış, katı bir yapısı olmayan ve sık sık yapısı değişebilen verileri de kapsayan veridir. Yazılı belgeler veya elektronik tablolar gibi belgeler buna örnektir.

✅ Biraz araştırma yapın: Yapılandırılmış ve yapılandırılmamış verilere başka örnekler düşünebiliyor musunuz?

> 💁 Ayrıca yapılandırılmış olan ancak sabit veri tablolarına uymayan yarı yapılandırılmış veriler de vardır

IoT verileri genellikle yapılandırılmamış veri olarak kabul edilir.

Büyük bir ticari çiftlikteki araç filosuna IoT cihazları eklediğinizi düşünün. Farklı araç türleri için farklı cihazlar kullanmak isteyebilirsiniz. Örneğin:

* Traktör gibi çiftlik araçlarının doğru tarlalarda çalıştığından emin olmak için GPS verilerini kullanmak istersiniz
* Yiyecekleri depolara taşıyan teslimat kamyonlarında, sürücünün güvenli araç kullandığından emin olmak için hız ve ivme verilerinin yanı sıra GPS verilerini; sürücü uyumluluğunu sağlamak içinse sürücü kimliği ve çalışma başlangıç/ve bitiş verilerini istersiniz; böylece çalışma saatlerine ilişkin yerel yasalara uyulduğundan emin olabilirsiniz
* Soğutmalı kamyonlarda, yiyeceklerin aşırı ısınıp soğuyarak taşıma sırasında bozulmadığından emin olmak için sıcaklık verilerini de istersiniz

Bu veriler sürekli değişebilir. Örneğin IoT cihazı bir kamyonun kabinindeyse, gönderdiği veriler treyler değiştikçe değişebilir; örneğin yalnızca soğutmalı bir treyler kullanıldığında sıcaklık verisi gönderebilir.

✅ Başka hangi IoT verileri yakalanabilir? Kamyonların taşıyabileceği yük türlerinin yanı sıra bakım verilerini de düşünün.

Bu veriler araçtan araca değişir, ancak tümü işlenmek üzere aynı IoT hizmetine gönderilir. IoT hizmetinin bu yapılandırılmamış verileri işleyebilmesi, aranmasına veya analiz edilmesine olanak tanıyacak şekilde depolaması ve farklı veri yapılarıyla çalışabilmesi gerekir.

### SQL ve NoSQL depolama

Veritabanları, verileri depolamanıza ve sorgulamanıza olanak tanıyan hizmetlerdir. Veritabanları SQL ve NoSQL olmak üzere iki türdedir

#### SQL veritabanları

İlk veritabanları İlişkisel Veritabanı Yönetim Sistemleriydi (RDBMS), yani ilişkisel veritabanları. Bunlar, Yapılandırılmış Sorgu Dili'nin (SQL) verileri eklemek, kaldırmak, güncellemek veya sorgulamak için kullanılmasından dolayı SQL veritabanları olarak da bilinir. Bu veritabanları, elektronik tabloya benzeyen, iyi tanımlanmış bir veri tabloları kümesi olan bir şemadan oluşur. Her tabloda adlandırılmış birden çok sütun bulunur. Veri eklediğinizde tabloya bir satır ekler ve her sütuna değer girersiniz. Bu, verileri çok katı bir yapıda tutar; sütunları boş bırakabilirsiniz, ancak yeni bir sütun eklemek istiyorsanız bunu veritabanında yapmanız ve mevcut satırlar için değerleri doldurmanız gerekir. Bu veritabanları ilişkiseldir; yani bir tablo başka bir tabloyla ilişkilendirilebilir.

![Kullanıcılar tablosundaki ID'nin satın almalar tablosundaki kullanıcı ID sütunuyla, ürünler tablosundaki ID'nin ise satın almalar tablosundaki ürün ID'siyle ilişkili olduğu ilişkisel bir veritabanı](../../../../../translated_images/tr/sql-database.be160f12bfccefd3.webp)

Örneğin, kullanıcıların kişisel bilgilerini bir tabloda saklasaydınız her kullanıcı için, kullanıcıların adını ve adresini içeren tablodaki bir satırda kullanılacak benzersiz bir dahili ID'niz olurdu. Ardından satın alımları gibi kullanıcıya ait başka bilgileri de depolamak isterseniz yeni tabloda bu kullanıcının ID'si için bir sütun bulunurdu. Bir kullanıcıya bakarken, bir tablodan kişisel bilgilerini, diğer tablodan da satın alımlarını almak için ID'sini kullanabilirsiniz.

SQL veritabanları, yapılandırılmış verileri depolamak ve verilerin şemanıza uymasını sağlamak istediğiniz durumlar için idealdir.

✅ Daha önce SQL kullanmadıysanız, biraz zaman ayırıp şu sayfadaki bilgileri okuyun: [Wikipedia'daki SQL sayfası](https://wikipedia.org/wiki/SQL).

Bilinen SQL veritabanlarından bazıları Microsoft SQL Server, MySQL ve PostgreSQL'dir.

✅ Biraz araştırma yapın: Bu SQL veritabanlarından bazıları ve özellikleri hakkında bilgi edinin.

#### NoSQL veritabanları

NoSQL veritabanları, SQL veritabanlarınınkiyle aynı katı yapıya sahip olmadıkları için NoSQL olarak adlandırılır. Belgeler gibi yapılandırılmamış verileri depolayabildiklerinden belge veritabanları olarak da bilinirler.

> 💁 Adlarına rağmen bazı NoSQL veritabanları, verileri sorgulamak için SQL kullanmanıza olanak tanır.

![NoSQL veritabanında klasörlerde bulunan belgeler](../../../../../translated_images/tr/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL veritabanlarının, verilerin nasıl depolanacağını sınırlayan önceden tanımlanmış bir şeması yoktur; bunun yerine genellikle JSON belgeleri kullanarak yapılandırılmamış verileri ekleyebilirsiniz. Bu belgeler, bilgisayarınızdaki dosyalara benzer şekilde klasörlerde düzenlenebilir. Her belgenin alanları diğer belgelerden farklı olabilir. Örneğin, çiftlik araçlarınızdan gelen IoT verilerini depoluyorsanız bazılarında ivmeölçer ve hız verileri için alanlar, bazılarında ise treylerdeki sıcaklık için alanlar bulunabilir. Taşınan ürünlerin ağırlığını izlemek için yerleşik tartıları olan bir araç gibi yeni bir kamyon türü eklediğinizde, IoT cihazınız bu yeni alanı ekleyebilir ve veritabanında herhangi bir değişiklik yapmadan depolanabilir.

Bilinen NoSQL veritabanlarından bazıları Azure CosmosDB, MongoDB ve CouchDB'dir.

✅ Biraz araştırma yapın: Bu NoSQL veritabanlarından bazıları ve özellikleri hakkında bilgi edinin.

Bu derste IoT verilerini depolamak için NoSQL depolama kullanacaksınız.

## GPS verilerini IoT Hub'a gönderme

Önceki derste, IoT cihazınıza bağlı bir GPS sensöründen GPS verilerini yakaladınız. Bu IoT verilerini bulutta depolamak için bir IoT hizmetine göndermeniz gerekir. Yine, önceki projede kullandığınız Azure IoT Hub bulut hizmetini kullanacaksınız.

![IoT cihazından IoT Hub'a GPS telemetrisi gönderme](../../../../../translated_images/tr/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Görev - GPS verilerini IoT Hub'a gönderme

1. Ücretsiz katmanı kullanarak yeni bir IoT Hub oluşturun.

    > ⚠️ Gerekirse [2. proje, 4. derste IoT Hub oluşturma yönergelerine](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) başvurabilirsiniz.

    Yeni bir Kaynak Grubu oluşturmayı unutmayın. Yeni Kaynak Grubunu şu adla adlandırın: `gps-sensor`, yeni IoT Hub'ı ise şunu temel alan benzersiz bir adla adlandırın: `gps-sensor`; örneğin `gps-sensor-<your name>`.

    > 💁 Önceki projedeki IoT Hub'ınız hâlâ duruyorsa onu yeniden kullanabilirsiniz. Başka hizmetler oluştururken bu IoT Hub'ın adını ve bulunduğu Kaynak Grubunun adını kullanmayı unutmayın.

1. IoT Hub'a yeni bir cihaz ekleyin. Cihaza şu adı verin: `gps-sensor`. Cihazın bağlantı dizesini alın.

1. Önceki adımdaki cihaz bağlantı dizesini kullanarak GPS verilerini yeni IoT Hub'a gönderecek şekilde cihaz kodunuzu güncelleyin.

    > ⚠️ Gerekirse [2. proje, 4. derste cihazınızı IoT'ye bağlama yönergelerine](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) başvurabilirsiniz.

1. GPS verilerini gönderirken aşağıdaki biçimde JSON olarak gönderin:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Günlük ileti kotanızı tüketmemek için GPS verilerini dakikada bir gönderin.

Wio Terminal kullanıyorsanız gerekli tüm kitaplıkları eklemeyi ve bir NTP sunucusu kullanarak saati ayarlamayı unutmayın. Kodunuz, son dersteki mevcut kodu kullanarak GPS konumunu göndermeden önce seri bağlantı noktasındaki tüm verileri okuduğundan da emin olmalıdır. JSON belgesini oluşturmak için aşağıdaki kodu kullanın:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Sanal IoT cihazı kullanıyorsanız sanal ortamı kullanarak gerekli tüm kitaplıkları yüklemeyi unutmayın.

Hem Raspberry Pi hem de Sanal IoT cihazı için enlem ve boylam değerlerini almak üzere önceki dersteki mevcut kodu kullanın, ardından aşağıdaki kodla bunları doğru JSON biçiminde gönderin:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Bu kodu şu klasörlerde bulabilirsiniz: [kod/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kod/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) veya [kod/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) klasörü.

Cihaz kodunuzu çalıştırın ve `az iot hub monitor-events` CLI komutunu kullanarak iletilerin IoT Hub'a ulaştığından emin olun.

## Sıcak, ılık ve soğuk yollar

Bir IoT cihazından buluta akan veriler her zaman gerçek zamanlı olarak işlenmez. Bazı verilerin gerçek zamanlı işlenmesi gerekir, diğerleri kısa süre sonra, bazılarıysa çok daha sonra işlenebilir. Verilerin farklı zamanlarda işleyen farklı hizmetlere akışına sıcak, ılık ve soğuk yollar denir.

### Sıcak yol

Sıcak yol, gerçek zamanlı veya gerçeğe yakın zamanlı olarak işlenmesi gereken verileri ifade eder. Sıcak yol verilerini; bir aracın depoya yaklaştığını veya soğutmalı bir kamyondaki sıcaklığın çok yüksek olduğunu bildiren uyarılar için kullanabilirsiniz.

Sıcak yol verilerini kullanmak için kodunuz, bulut hizmetlerinize ulaşır ulaşmaz olaylara yanıt verir.

### Ilık yol

Ilık yol, raporlama veya kısa vadeli analizler gibi amaçlarla, alındıktan kısa bir süre sonra işlenebilen verileri ifade eder. Bir önceki gün toplanan verileri kullanarak araçların kilometreleriyle ilgili günlük raporlar hazırlamak için ılık yol verilerini kullanabilirsiniz.

Ilık yol verileri, alındıktan sonra bulut hizmeti tarafından hızlıca erişilebilecek bir tür depolama alanında saklanır.

### Soğuk yol

Soğuk yol, geçmişe dönük verileri ifade eder; bu veriler uzun süreliğine saklanır ve gerektiğinde işlenir. Örneğin araçların yıllık kilometre raporlarını almak veya yakıt maliyetlerini azaltmak için en uygun rotayı bulmak üzere rotalar üzerinde analiz çalıştırmak için soğuk yolu kullanabilirsiniz.

Soğuk yol verileri, değişmeyecek büyük miktarda veriyi depolamak ve hızlıca, kolayca sorgulamak için tasarlanmış veritabanları olan veri ambarlarında saklanır. Genellikle bulut uygulamanızda her gün, hafta veya ay düzenli bir saatte çalışarak verileri ılık yol depolama alanından veri ambarına taşıyan düzenli bir işiniz olur.

✅ Bu derslerde şimdiye kadar yakaladığınız verileri düşünün. Bunlar sıcak, ılık yoksa soğuk yol verileri mi?

## Sunucusuz kod kullanarak GPS olaylarını işleme

IoT Hub'a veri akışı başladıktan sonra Event Hub uyumlu uç noktaya yayımlanan olayları dinlemek için sunucusuz kod yazabilirsiniz. Bu, ılık yoldur; bu veriler depolanacak ve yolculuk raporlaması için sonraki derste kullanılacaktır.

![IoT cihazından IoT Hub'a, ardından bir Event Hub tetikleyicisi aracılığıyla Azure Functions'a GPS telemetrisi gönderme](../../../../../translated_images/tr/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Görev - sunucusuz kod kullanarak GPS olaylarını işleme

1. Azure Functions CLI'ı kullanarak bir Azure Functions uygulaması oluşturun. Python çalışma zamanını kullanın ve uygulamayı şu adlı klasörde oluşturun: `gps-trigger`, Functions App proje adı olarak da aynı adı kullanın. Bunun için bir sanal ortam oluşturduğunuzdan emin olun.

    > ⚠️ Gerekirse [2. proje, 5. derste Azure Functions Projesi oluşturma yönergelerine](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) başvurabilirsiniz.

1. IoT Hub'ın Event Hub uyumlu uç noktasını kullanan bir IoT Hub olay tetikleyicisi ekleyin.

    > ⚠️ Gerekirse [2. proje, 5. derste IoT Hub olay tetikleyicisi oluşturma yönergelerine](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) başvurabilirsiniz.

1. Event Hub uyumlu uç noktanın bağlantı dizesini `local.settings.json` dosyasında ayarlayın ve bu girişin anahtarını `function.json` dosyasında kullanın.

1. Yerel depolama öykünücüsü olarak Azurite uygulamasını kullanın

1. GPS cihazınızdan olay aldığından emin olmak için Functions uygulamanızı çalıştırın. IoT cihazınızın da çalıştığından ve GPS verilerini gönderdiğinden emin olun.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Depolama Hesapları

![Azure Storage logosu](../../../../../translated_images/tr/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage Accounts, verileri çeşitli farklı şekillerde depolayabilen genel amaçlı bir depolama hizmetidir. Verileri blob'lar, kuyruklar, tablolar veya dosyalar olarak ve bunların tümünü aynı anda depolayabilirsiniz.

### Blob depolama

“ *Blob* ” sözcüğü ikili büyük nesneler anlamına gelir, ancak yapılandırılmamış her türlü veri için kullanılan bir terim hâline gelmiştir. IoT verilerini içeren JSON belgelerinden görüntü ve film dosyalarına kadar her tür veriyi blob depolamada saklayabilirsiniz. Blob depolama, verilerin saklanabileceği *kapsayıcılar*, olarak adlandırılan bölmeler kavramını kullanır. Bunlar, ilişkisel veritabanındaki tablolara benzer. Bu kapsayıcılarda blob'ları depolamak için bir veya daha fazla klasör bulunabilir ve tıpkı bilgisayarınızın sabit diskindeki dosyalarda olduğu gibi her klasör başka klasörler içerebilir.

Bu derste IoT verilerini depolamak için blob depolamayı kullanacaksınız.

✅ Biraz araştırma yapın: Şu konuda bilgi edinin: [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Tablo depolama

Tablo depolama, yarı yapılandırılmış verileri depolamanıza olanak tanır. Tablo depolama aslında bir NoSQL veritabanıdır; bu nedenle önceden tanımlanmış bir tablo kümesi gerektirmez. Ancak her satırı tanımlamak için benzersiz anahtarlar kullanarak verileri bir veya daha fazla tabloda depolamak üzere tasarlanmıştır.

✅ Biraz araştırma yapın: Şu konuda bilgi edinin: [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Kuyruk depolama

Kuyruk depolama, bir kuyrukta boyutu en fazla 64 KB olan iletileri saklamanıza olanak tanır. İletileri kuyruğun sonuna ekleyebilir ve başından okuyabilirsiniz. Depolama alanı olduğu sürece kuyruklarda iletiler süresiz olarak saklanır; böylece iletiler uzun süre depolanabilir ve gerektiğinde okunabilir. Örneğin, GPS verilerini işlemek için aylık bir iş çalıştırmak istiyorsanız, bir ay boyunca her gün kuyruğa ileti ekleyebilir ve ayın sonunda kuyruktaki tüm iletileri işleyebilirsiniz.

✅ Biraz araştırma yapın: Şu konuda bilgi edinin: [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Dosya depolama

Dosya depolama, dosyaların bulutta depolanmasıdır ve tüm uygulamalar veya cihazlar, sektör standardı protokolleri kullanarak bu depolamaya bağlanabilir. Dosya depolamaya dosyalar yazabilir, ardından bunu PC'nizde veya Mac'inizde sürücü olarak bağlayabilirsiniz.

✅ Biraz araştırma yapın: Şu konuda bilgi edinin: [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Sunucusuz kodunuzu depolamaya bağlama

İşlev uygulamanızın artık IoT Hub'dan gelen iletileri depolamak için blob depolamaya bağlanması gerekiyor. Bunu yapmanın 2 yolu vardır:

* İşlev kodunun içinden blob depolama Python SDK'sını kullanarak blob depolamaya bağlanın ve verileri blob olarak yazın
* İşlevin dönüş değerini blob depolamaya bağlamak ve blob'un otomatik olarak kaydedilmesini sağlamak için bir çıkış işlevi bağlaması kullanın

Bu derste, blob depolamayla nasıl etkileşim kurulacağını görmek için Python SDK'sını kullanacaksınız.

![IoT cihazından IoT Hub'a GPS telemetrisi gönderme, ardından bir olay hub'ı tetikleyicisi aracılığıyla Azure Functions'a iletme ve son olarak blob depolamaya kaydetme](../../../../../translated_images/tr/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Veriler aşağıdaki biçimde bir JSON blob'u olarak kaydedilecektir:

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

### Görev - sunucusuz kodunuzu depolamaya bağlama

1. Bir Azure Storage hesabı oluşturun. Şuna benzer bir ad verin: `gps<your name>`.

    > ⚠️ Gerekirse [2. proje, 5. dersteki depolama hesabı oluşturma yönergelerine](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  başvurabilirsiniz.

    Önceki projeden kalan bir depolama hesabınız varsa bunu yeniden kullanabilirsiniz.

    > 💁 Bu derste daha sonra Azure Functions uygulamanızı dağıtmak için aynı depolama hesabını kullanabilirsiniz.

1. Depolama hesabının bağlantı dizesini almak için aşağıdaki komutu çalıştırın:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Önceki adımda oluşturduğunuz depolama hesabının adıyla `<storage_name>` değerini değiştirin.

1. Depolama hesabınızın bağlantı dizesi için `local.settings.json` dosyasına yeni bir giriş ekleyin ve önceki adımdaki değeri kullanın. Buna şu adı verin: `STORAGE_CONNECTION_STRING`

1. Azure depolama Pip paketlerini yüklemek için `requirements.txt` dosyasına aşağıdakileri ekleyin:

    ```sh
    azure-storage-blob
    ```

    Bu dosyadaki paketleri sanal ortamınıza yükleyin.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. dosyasında, `__init__.py` için aşağıdaki içe aktarma ifadelerini ekleyin: `iot-hub-trigger`,

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    JSON'u okumak ve yazmak için `json` sistem modülü, bağlantı dizesini okumak için `os` sistem modülü, GPS okuması için benzersiz bir kimlik oluşturmak üzere `uuid` sistem modülü kullanılacaktır.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. yönteminden önce aşağıdaki yardımcı işlevi ekleyin: `main` Python blob SDK'sında, yoksa kapsayıcı oluşturmak için bir yardımcı yöntem bulunmaz. Bu kod, bağlantı dizesini

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    dosyasından `local.settings.json` yükler (veya buluta dağıtıldıktan sonra Uygulama Ayarları'ndan); ardından blob depolama hesabıyla etkileşim kurmak için bundan bir `BlobServiceClient` sınıfı oluşturur. Daha sonra blob depolama hesabındaki tüm kapsayıcıları dolaşarak belirtilen ada sahip bir kapsayıcı arar. Bulursa blob oluşturmak için kapsayıcıyla etkileşim kurabilen bir `ContainerClient` sınıfı döndürür. Bulamazsa kapsayıcıyı oluşturur ve yeni kapsayıcıya ait istemciyi döndürür.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Toprak nemi örneğinden farklı olarak bu kodda her olayı depolamak istiyoruz; bu nedenle aşağıdaki kodu `for event in events:` döngüsünün içine, `main` işlevindeki `logging` ifadesinin altına ekleyin:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Bu kod, olay meta verilerinden cihaz kimliğini alır ve bunu blob adı oluşturmak için kullanır. Blob'lar klasörlerde depolanabilir; cihaz kimliği klasör adı olarak kullanılacağından her cihazın tüm GPS olayları tek bir klasörde bulunur. Blob adı, klasör adının ardından eğik çizgilerle ayrılmış bir belge adından oluşur; Linux ve macOS yollarına benzer (ve Windows yollarına da benzer, ancak Windows ters eğik çizgi kullanır). Belge adı, Python `uuid` modülü kullanılarak oluşturulan benzersiz bir kimliktir ve dosya türü `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Bunun altına aşağıdaki kodu ekleyin:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Bu kod, `get_or_create_container` yardımcı sınıfını kullanarak kapsayıcı istemcisini alır ve ardından blob adını kullanarak bir blob istemci nesnesi alır. Bu blob istemcileri mevcut blob'lara veya bu örnekte olduğu gibi yeni bir blob'a başvurabilir.

1. Bunun ardından aşağıdaki kodu ekleyin:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Bu kod, blob depolamaya yazılacak blob'un gövdesini oluşturur. Cihaz kimliğini, telemetrinin IoT Hub'a gönderildiği zamanı ve telemetrideki GPS koordinatlarını içeren bir JSON belgesidir.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Bu kodun altına aşağıdakini ekleyin:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Bu kod, ayrıntılarıyla birlikte bir blob'un yazılmak üzere olduğunu günlüğe kaydeder ve ardından blob gövdesini yeni blob'un içeriği olarak yükler.

1. Functions uygulamasını çalıştırın. Çıktıda tüm GPS olayları için blob'ların yazıldığını göreceksiniz:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 IoT Hub olay izleyicisini aynı anda çalıştırmadığınızdan emin olun.

> 💁 Bu kodu [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) klasöründe bulabilirsiniz.

### Görev - yüklenen blob'ları doğrulama

1. Oluşturulan blob'ları görüntülemek için depolama hesaplarınızı görüntülemenize ve yönetmenize olanak tanıyan ücretsiz bir araç olan [Azure Storage Explorer'ı](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn)kullanabilir veya CLI'dan görüntüleyebilirsiniz.

    1. CLI'ı kullanmak için önce bir hesap anahtarına ihtiyacınız olacak. Bu anahtarı almak için aşağıdaki komutu çalıştırın:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Depolama hesabının adıyla `<storage_name>` değerini değiştirin.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Depolama hesabının adıyla `<storage_name>` ve `<key1>` son adımda kopyaladığınız `key1` değeriyle değiştirin.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Aşağıdaki komutu kullanarak blob'lardan birini indirin:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Depolama hesabının adıyla `<storage_name>` ve `<key1>` önceki adımda kopyaladığınız `key1` değeriyle değiştirin.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Görev - Functions uygulamanızı buluta dağıtma

İşlev uygulamanız artık çalıştığına göre buluta dağıtabilirsiniz.

1. Daha önce oluşturduğunuz depolama hesabını kullanarak yeni bir Azure Functions uygulaması oluşturun. Şuna benzer bir ad verin: `gps-sensor-` ve sonuna rastgele sözcükler veya adınız gibi benzersiz bir tanımlayıcı ekleyin.

    > ⚠️ Gerekirse [2. proje, 5. dersteki Functions uygulaması oluşturma yönergelerine](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) başvurabilirsiniz.

1. ve `IOT_HUB_CONNECTION_STRING` değerlerini Uygulama Ayarları'na `STORAGE_CONNECTION_STRING` yükleyin.

    > ⚠️ Gerekirse [2. proje, 5. dersteki Uygulama Ayarları'nı yükleme yönergelerine](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) başvurabilirsiniz.

1. Yerel Functions uygulamanızı buluta dağıtın.

    > ⚠️ Gerekirse [2. proje, 5. dersteki Functions uygulamanızı dağıtma yönergelerine](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) başvurabilirsiniz.

---

## 🚀 Meydan okuma

GPS verileri tam olarak doğru değildir ve özellikle tünellerde ve yüksek binaların olduğu bölgelerde algılanan konumlar birkaç metre, hatta daha fazla sapabilir.

Uydu navigasyonunun bunu nasıl aşabileceğini düşünün. Uydu navigasyon cihazınızda konumunuz hakkında daha iyi tahminlerde bulunmasını sağlayacak hangi veriler var?

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Gözden geçirme ve bireysel çalışma

* Yapılandırılmış veriler hakkında şu sayfada bilgi edinin: [Wikipedia'daki Veri modeli sayfası](https://wikipedia.org/wiki/Data_model)
* Yarı yapılandırılmış veriler hakkında şu sayfada bilgi edinin: [Wikipedia'daki Yarı yapılandırılmış veri sayfası](https://wikipedia.org/wiki/Semi-structured_data)
* Yapılandırılmamış veriler hakkında şu sayfada bilgi edinin: [Wikipedia'daki Yapılandırılmamış veri sayfası](https://wikipedia.org/wiki/Unstructured_data)
* Azure Storage ve farklı depolama türleri hakkında daha fazla bilgiyi şu belgelerde okuyun: [Azure Storage belgeleri](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Ödev

[İşlev bağlamalarını araştırın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->