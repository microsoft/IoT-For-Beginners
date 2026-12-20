# Uygulama mantığınızı buluta taşıyın

![Bu derse genel bakış sunan bir sketchnote](../../../../../translated_images/tr/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.


Bu ders, şu serinin bir parçası olarak işlendi: [IoT for Beginners Projesi 2 - Dijital Tarım serisi](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) kanalında [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![IoT cihazınızı sunucusuz kodla kontrol edin](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Giriş

Son derste, bitki toprağının nemini izleme ve röle kontrolünüzü bulut tabanlı bir IoT hizmetine nasıl bağlayacağınızı öğrendiniz. Sonraki adım, rölenin zamanlamasını kontrol eden sunucu kodunu buluta taşımaktır. Bu derste, sunucusuz işlevleri kullanarak bunu nasıl yapacağınızı öğreneceksiniz.

Bu derste ele alacaklarımız:

* [Sunucusuz nedir?](#what-is-serverless)
* [Sunucusuz bir uygulama oluşturma](#create-a-serverless-application)
* [IoT Hub olay tetikleyicisi oluşturma](#create-an-iot-hub-event-trigger)
* [Sunucusuz koddan doğrudan yöntem istekleri gönderme](#send-direct-method-requests-from-serverless-code)
* [Sunucusuz kodunuzu buluta dağıtma](#deploy-your-serverless-code-to-the-cloud)

## Sunucusuz nedir?

Sunucusuz veya sunucusuz bilişim, farklı türdeki olaylara yanıt olarak bulutta çalışan küçük kod blokları oluşturmayı içerir. Olay gerçekleştiğinde kodunuz çalıştırılır ve olaya ilişkin veriler kendisine aktarılır. Bu olaylar; web istekleri, kuyruğa eklenen iletiler, veritabanındaki veri değişiklikleri veya IoT cihazlarının bir IoT hizmetine gönderdiği iletiler gibi pek çok farklı şeyden kaynaklanabilir.

![Bir IoT hizmetinden sunucusuz hizmete gönderilen ve birden fazla işlev tarafından aynı anda işlenen olaylar](../../../../../translated_images/tr/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Daha önce veritabanı tetikleyicilerini kullandıysanız, bunu bir satır ekleme gibi bir olay tarafından tetiklenen kod olarak düşünebilirsiniz.

![Aynı anda çok sayıda olay gönderildiğinde, sunucusuz hizmet bunların tümünü aynı anda işlemek için ölçeğini artırır](../../../../../translated_images/tr/serverless-scaling.f8c769adf0413fd1.webp)

Kodunuz yalnızca olay gerçekleştiğinde çalıştırılır; diğer zamanlarda kodunuzu çalışır durumda tutan hiçbir şey yoktur. Olay gerçekleşir, kodunuz yüklenir ve çalıştırılır. Bu, sunucusuz yapıyı çok ölçeklenebilir kılar: aynı anda çok sayıda olay gerçekleşirse bulut sağlayıcısı, kullanılabilir sunucuları genelinde işlevinizi ihtiyaç duyduğunuz kadar çok kez aynı anda çalıştırabilir. Bunun dezavantajı, olaylar arasında bilgi paylaşmanız gerekiyorsa bunu bellekte tutmak yerine veritabanı gibi bir yere kaydetmeniz gerekmesidir.

Kodunuz, olayla ilgili ayrıntıları parametre olarak alan bir işlev biçiminde yazılır. Bu sunucusuz işlevleri yazmak için çok çeşitli programlama dillerini kullanabilirsiniz.

> 🎓 Sunucusuz yapı, Hizmet Olarak İşlevler olarak da adlandırılır (FaaS) çünkü her olay tetikleyicisi kodda bir işlev olarak uygulanır.

Adına rağmen sunucusuz yapı aslında sunucular kullanır. Bu adlandırmanın nedeni, geliştirici olarak kodunuzu çalıştırmak için gereken sunucularla ilgilenmemeniz; tek önemsediğinizin kodunuzun bir olaya yanıt olarak çalıştırılması olmasıdır. Bulut sağlayıcısının sunucusuz *çalışma zamanı* sunucuların, ağ iletişiminin, depolamanın, CPU'nun, belleğin ve kodunuzu çalıştırmak için gereken diğer her şeyin tahsisini yönetir. Bu modelde hizmet için sunucu başına ödeme yapamazsınız, çünkü sunucu yoktur. Bunun yerine kodunuzun çalıştığı süre ve kullanılan bellek miktarı için ödeme yaparsınız.

> 💰 Sunucusuz yapı, bulutta kod çalıştırmanın en ucuz yollarından biridir. Örneğin, bu yazının yazıldığı sırada bir bulut sağlayıcısı, ücret almaya başlamadan önce tüm sunucusuz işlevlerinizin ayda toplam 1.000.000 kez çalıştırılmasına izin veriyor; sonrasında ise her 1.000.000 çalıştırma için$0,20 ABD doları alıyor. Kodunuz çalışmadığında ödeme yapmazsınız.

Bir IoT geliştiricisi olarak sunucusuz model idealdir. Bulutta barındırılan IoT hizmetinize bağlı herhangi bir IoT cihazından gönderilen iletilere yanıt olarak çağrılan bir işlev yazabilirsiniz. Kodunuz gönderilen tüm iletileri işler, ancak yalnızca gerektiğinde çalışır.

✅ MQTT üzerinden gelen iletileri dinleyen sunucu kodu olarak yazdığınız koda tekrar bakın. Bu kod sunucusuz yapı kullanılarak bulutta nasıl çalışabilir? Sunucusuz bilişimi desteklemek için kodun nasıl değiştirilmesi gerektiğini düşünüyorsunuz?

> 💁 Sunucusuz model, kod çalıştırmanın yanı sıra diğer bulut hizmetlerine de yayılıyor. Örneğin, bulutta sunucusuz fiyatlandırma modeliyle sunulan sunucusuz veritabanları vardır. Bu modelde, veritabanına yapılan sorgu veya ekleme gibi her istek için ödeme yaparsınız; ücretler genellikle isteği karşılamak için yapılan iş miktarına göre belirlenir. Örneğin, birincil anahtara göre tek bir satır seçmek, birçok tabloyu birleştirip binlerce satır döndüren karmaşık bir işlemden daha düşük maliyetlidir.

## Sunucusuz bir uygulama oluşturma

Microsoft'un sunucusuz bilişim hizmetine Azure Functions adı verilir.

![Azure Functions logosu](../../../../../translated_images/tr/azure-functions-logo.1cfc8e3204c9c44a.webp)

Aşağıdaki kısa videoda Azure Functions'a genel bir bakış sunuluyor

[![Azure Functions tanıtım videosu](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

✅ Biraz araştırma yapmak ve Azure Functions'a genel bakışı şu belgelerde okumak için zaman ayırın: [Microsoft Azure Functions belgeleri](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions yazmak için önce istediğiniz dilde bir Azure Functions uygulaması oluşturursunuz. Azure Functions varsayılan olarak Python, JavaScript, TypeScript, C#, F#, Java ve Powershell'i destekler. Bu derste Python ile Azure Functions uygulaması yazmayı öğreneceksiniz.

> 💁 Azure Functions ayrıca özel işleyicileri de destekler; böylece COBOL gibi eski diller de dahil olmak üzere HTTP isteklerini destekleyen herhangi bir dilde işlevlerinizi yazabilirsiniz.

Functions uygulamaları bir veya daha fazla *tetikleyiciden* —olaylara yanıt veren işlevlerden— oluşur. Tek bir Functions uygulamasında, ortak yapılandırmayı paylaşan birden fazla tetikleyiciniz olabilir. Örneğin, Functions uygulamanızın yapılandırma dosyasında IoT Hub bağlantı bilgilerini tanımlayabilir ve uygulamadaki tüm işlevlerin bu bilgileri kullanarak bağlanıp olayları dinlemesini sağlayabilirsiniz.

### Görev - Azure Functions araçlarını yükleme

> Bu yazının yazıldığı sırada Azure Functions kod araçları, Python projelerinde Apple Silicon üzerinde tam olarak çalışmıyor. Bunun yerine Intel tabanlı bir Mac, Windows PC veya Linux PC kullanmanız gerekecek.

Azure Functions'ın harika özelliklerinden biri, işlevleri yerel olarak çalıştırabilmenizdir. Bulutta kullanılan çalışma zamanının aynısı bilgisayarınızda da çalıştırılabilir; böylece IoT iletilerine yanıt veren kodlar yazıp bunları yerel olarak çalıştırabilirsiniz. Olaylar işlenirken kodunuzda hata ayıklaması bile yapabilirsiniz. Kodunuzdan memnun kaldığınızda buluta dağıtabilirsiniz.

Azure Functions araçları, Azure Functions Core Tools olarak bilinen bir CLI aracılığıyla sunulur.

1. Azure Functions Core Tools belgelerindeki yönergeleri izleyerek Azure Functions Core Tools'u yükleyin: [Azure Functions Core Tools belgeleri](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code için Azure Functions uzantısını yükleyin. Bu uzantı, Azure işlevleri oluşturma, hata ayıklama ve dağıtma desteği sağlar. Yükleme yönergeleri için şu belgelere bakın: [Azure Functions uzantısı belgeleri](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) bu uzantıyı VS Code'a yükleme yönergeleri için.

Azure Functions uygulamanızı buluta dağıttığınızda, uygulama dosyaları ve günlük dosyaları gibi öğeleri depolamak için az miktarda bulut depolama alanı kullanması gerekir. Functions uygulamanızı yerel olarak çalıştırdığınızda da bulut depolama alanına bağlanmanız gerekir; ancak gerçek bulut depolama alanını kullanmak yerine, [Azurite](https://github.com/Azure/Azurite)adlı bir depolama öykünücüsü kullanabilirsiniz. Bu, yerel olarak çalışır ancak bulut depolama alanı gibi davranır.

> 🎓 Azure'da Azure Functions'ın kullandığı depolama alanı, Azure Storage Hesabıdır. Bu hesaplar dosyaları, blob'ları, tablolardaki verileri veya kuyruklardaki verileri depolayabilir. Bir Functions uygulaması ve web uygulaması gibi birçok uygulama aynı depolama hesabını paylaşabilir.

1. Azurite bir Node.js uygulamasıdır; bu nedenle Node.js'i yüklemeniz gerekir. İndirme ve yükleme yönergelerini şu adreste bulabilirsiniz: [Node.js web sitesi](https://nodejs.org/). Mac kullanıyorsanız, şu kaynaktan da yükleyebilirsiniz: [Homebrew](https://formulae.brew.sh/formula/node).

1. Azurite'i şu komutu kullanarak yükleyin (`npm` Node.js'i yüklediğinizde yüklenen bir araçtır):

    ```sh
    npm install -g azurite
    ```

1. adlı bir klasör oluşturun `azurite` Azurite'in verileri depolaması için:

    ```sh
    mkdir azurite
    ```

1. Yeni klasörü parametre olarak vererek Azurite'i çalıştırın:

    ```sh
    azurite --location azurite
    ```

    Azurite depolama öykünücüsü başlayacak ve yerel Functions çalışma zamanının bağlanması için hazır olacaktır.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Görev - Azure Functions projesi oluşturma

Azure Functions CLI, yeni bir Functions uygulaması oluşturmak için kullanılabilir.

1. Functions uygulamanız için bir klasör oluşturun ve bu klasöre gidin. Adını `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. koyun. Bu klasörün içinde bir Python sanal ortamı oluşturun:

    ```sh
    python3 -m venv .venv
    ```

1. Sanal ortamı etkinleştirin:

    * Windows'ta:
        * Komut İstemi'ni veya Windows Terminal üzerinden Komut İstemi'ni kullanıyorsanız şu komutu çalıştırın:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell kullanıyorsanız şu komutu çalıştırın:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS veya Linux'ta şu komutu çalıştırın:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Bu komutlar, sanal ortamı oluşturmak için kullandığınız komutla aynı konumda çalıştırılmalıdır. `.venv` klasörünün içine girmeniz hiçbir zaman gerekmez; etkinleştirme komutunu, paket yükleme komutlarını veya kod çalıştırma komutlarını her zaman sanal ortamı oluşturduğunuz klasördeyken çalıştırmalısınız.

1. Bu klasörde bir Functions uygulaması oluşturmak için şu komutu çalıştırın:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Bu işlem geçerli klasörün içinde üç dosya oluşturur:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Dosya `local.settings.json` Functions uygulamasının kullanacağı depolama hesabına ilişkin bir ayar içerir. Bu ayar varsayılan olarak boştur, bu nedenle bir değer belirlenmesi gerekir. Azurite yerel depolama öykünücüsüne bağlanmak için bu değeri aşağıdaki şekilde ayarlayın:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Gerekli Pip paketlerini requirements dosyasını kullanarak yükleyin:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Gerekli Pip paketleri bu dosyada bulunmalıdır; böylece Functions uygulaması buluta dağıtıldığında çalışma zamanı doğru paketleri yükleyebilir.

1. Her şeyin düzgün çalıştığını sınamak için Functions çalışma zamanını başlatabilirsiniz. Bunu yapmak için şu komutu çalıştırın:

    ```sh
    func start
    ```

    Çalışma zamanının başlatıldığını ve herhangi bir işlev tetikleyicisi bulamadığını bildirdiğini göreceksiniz (tetikleyicisi).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Güvenlik duvarı bildirimi alırsanız erişim izni verin; çünkü `func` uygulamanın ağınızdan veri okuyup ağa veri yazabilmesi gerekir.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Functions uygulaması doğru şekilde başlar ve çalışan işlevleri listelerse bu uyarıları yok sayabilirsiniz. Şurada belirtildiği gibi, [Microsoft Docs Soru-Cevap'taki bu soruda](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) bu uyarı yok sayılabilir.

1. tuşuna basarak Functions uygulamasını durdurun `ctrl+c`.

1. Geçerli klasörü VS Code'da açın. Bunun için VS Code'u açıp bu klasörü açabilir veya aşağıdaki komutu çalıştırabilirsiniz:

    ```sh
    code .
    ```

    VS Code, Functions projenizi algılayacak ve şu bildirimi gösterecektir:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Bildirim](../../../../../translated_images/tr/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code terminalinde Python sanal ortamının çalıştığından emin olun. Gerekirse ortamı sonlandırıp yeniden başlatın.

## IoT Hub olay tetikleyicisi oluşturma

Functions uygulaması, sunucusuz kodunuzun iskeletidir. IoT Hub olaylarına yanıt vermek için bu uygulamaya bir IoT Hub tetikleyicisi ekleyebilirsiniz. Bu tetikleyicinin IoT Hub'a gönderilen mesaj akışına bağlanması ve mesajlara yanıt vermesi gerekir. Bu mesaj akışını almak için tetikleyicinizin IoT Hub'ın şu uç noktasına bağlanması gerekir: *Event Hub uyumlu uç nokta*.

IoT Hub, Azure Event Hubs adlı başka bir Azure hizmetini temel alır. Event Hubs, mesaj gönderip almanızı sağlayan bir hizmettir; IoT Hub ise buna IoT cihazları için özellikler ekler. IoT Hub'dan mesaj okumak için bağlanma yöntemi, Event Hubs kullanırken uygulayacağınız yöntemle aynıdır.

✅ Biraz araştırma yapın: Event Hubs'a genel bakışı şu belgede okuyun: [Azure Event Hubs belgeleri](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Temel özellikleri IoT Hub ile nasıl karşılaştırılıyor?

Bir IoT cihazının IoT Hub'a bağlanabilmesi için yalnızca izin verilen cihazların bağlanmasını sağlayan gizli bir anahtar kullanması gerekir. Mesajları okumak için bağlanırken de aynı durum geçerlidir: Kodunuzun, IoT Hub ayrıntılarının yanı sıra gizli bir anahtar içeren bir bağlantı dizesine ihtiyacı olacaktır.

> 💁 Aldığınız varsayılan bağlantı dizesi **iothubowner** izinlerine sahiptir; bu da onu kullanan her koda IoT Hub üzerinde tam yetki verir. İdeal olarak gereken en düşük izin düzeyiyle bağlanmalısınız. Bu konu sonraki derste ele alınacaktır.

Tetikleyiciniz bağlandıktan sonra, hangi cihazın gönderdiğinden bağımsız olarak IoT Hub'a gönderilen her mesaj için işlevin içindeki kod çağrılır. Mesaj, tetikleyiciye parametre olarak aktarılır.

### Görev - Event Hub uyumlu uç noktanın bağlantı dizesini alma

1. IoT Hub'ın Event Hub uyumlu uç noktasının bağlantı dizesini almak için VS Code terminalinde aşağıdaki komutu çalıştırın:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Şunu: `<hub_name>` IoT Hub'ınız için kullandığınız adla değiştirin.

1. VS Code'da `local.settings.json` dosyasını açın. Şu bölümün içine aşağıdaki ek değeri ekleyin: `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Şunu: `<connection string>` önceki adımdaki değerle değiştirin. Bunun geçerli bir JSON olması için yukarıdaki satırın sonuna virgül eklemeniz gerekir.

### Görev - olay tetikleyicisi oluşturma

Artık olay tetikleyicisini oluşturmaya hazırsınız.

1. VS Code terminalinde, şu klasörün içinden aşağıdaki komutu çalıştırın: `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Bu işlem şu adla yeni bir Function oluşturur: `iot-hub-trigger`. Tetikleyici, IoT Hub üzerindeki Event Hub uyumlu uç noktaya bağlanacağı için bir Event Hub tetikleyicisi kullanabilirsiniz. IoT Hub'a özgü bir tetikleyici yoktur.

Bu işlem, şu klasörün içinde `soil-moisture-trigger` şu adla bir klasör oluşturur: `iot-hub-trigger` . Bu klasör işlevi içerir ve içinde aşağıdaki dosyalar bulunur:

* `__init__.py` - bu, klasörü bir Python modülüne dönüştürmek için standart Python dosya adlandırma kuralını kullanan ve tetikleyiciyi içeren Python kod dosyasıdır.

    Bu dosya aşağıdaki kodu içerecektir:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Tetikleyicinin temelini şu işlev oluşturur: `main` . IoT Hub'dan gelen olaylarla çağrılan işlev budur. Bu işlevin şu adla bir parametresi vardır: `event` . Bu parametre şunu içerir: `EventHubEvent`. IoT Hub'a her mesaj gönderildiğinde bu işlev çağrılır ve mesaj şu parametre olarak aktarılır: `event`. Ayrıca önceki derste gördüğünüz açıklama bilgileriyle aynı olan özellikler de aktarılır.

    The core of this function logs the event.

* `function.json` - bu, tetikleyicinin yapılandırmasını içerir. Ana yapılandırma şu adlı bölümdedir: `bindings`. Bağlama, Azure Functions ile diğer Azure hizmetleri arasındaki bağlantıya verilen addır. Bu işlevin bir Event Hub'a giriş bağlaması vardır; Event Hub'a bağlanır ve veri alır.

    > 💁 Bir işlevin çıktısının başka bir hizmete gönderilmesi için çıkış bağlamaları da kullanabilirsiniz. Örneğin, bir veritabanına çıkış bağlaması ekleyip işlevden IoT Hub olayını döndürebilirsiniz; olay otomatik olarak veritabanına eklenir.

    ✅ Biraz araştırma yapın: Bağlamalar hakkında şu belgede bilgi edinin: [Azure Functions tetikleyici ve bağlama kavramları belgeleri](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Şu bölüm: `bindings` bağlama yapılandırmasını içerir. İlgilenmeniz gereken değerler şunlardır:

  * `"type": "eventHubTrigger"` - bu, işleve bir Event Hub'dan gelen olayları dinlemesi gerektiğini bildirir
  * `"name": "events"` - bu, Event Hub olayları için kullanılacak parametre adıdır. Python kodundaki şu işlevin parametre adıyla eşleşir: `main` .
  * `"direction": "in"` - bu bir giriş bağlamasıdır; Event Hub'dan gelen veriler işleve girer
  * `"connection": ""` - bu, bağlantı dizesinin okunacağı ayarın adını tanımlar. Yerel olarak çalıştırıldığında bu ayar şu dosyadan okunur: `local.settings.json` .

    > 💁 Bağlantı dizesi şu dosyada saklanamaz: `function.json` . Ayarlardan okunması gerekir. Bu, bağlantı dizenizi yanlışlıkla açığa çıkarmanızı önlemek içindir.

1. Şu sorun nedeniyle: [Azure Functions şablonundaki bir hata](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` içindeki şu alanın değeri yanlıştır: `cardinality` . Bu alanın değerini şundan: `many` şuna güncelleyin: `one`:

    ```json
    "cardinality": "one",
    ```

1. Şu değeri: `"connection"` şu dosyada güncelleyin: `function.json` . Değer, şu dosyaya eklediğiniz yeni değeri göstermelidir: `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Unutmayın: Bu, gerçek bağlantı dizesini içermemeli, ayarı göstermelidir.

1. Bağlantı dizesi şu değeri içerir: `eventHubName` . Bu nedenle, şu dosyada bu değerin temizlenmesi gerekir: `function.json` . Bu değeri boş bir dize olarak güncelleyin:

    ```json
    "eventHubName": "",
    ```

### Görev - olay tetikleyicisini çalıştırma

1. IoT Hub olay izleyicisinin çalışmadığından emin olun. Bu izleyici Functions uygulamasıyla aynı anda çalışıyorsa Functions uygulaması bağlanamaz ve olayları tüketemez.

    > 💁 Birden fazla uygulama, farklı *tüketici grupları*. kullanarak IoT Hub uç noktalarına bağlanabilir. Bunlar daha sonraki bir derste ele alınacaktır.

1. Functions uygulamasını çalıştırmak için VS Code terminalinde aşağıdaki komutu çalıştırın

    ```sh
    func start
    ```

    Functions uygulaması başlatılacak ve şu işlevi keşfedecektir: `iot-hub-trigger` . Ardından son bir gün içinde IoT Hub'a gönderilmiş olan tüm olayları işleyecektir.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Çıktıda her işlev çağrısı bir `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` bloğuyla çevrelenecektir; böylece her işlev çağrısında kaç mesajın işlendiğini görebilirsiniz.

1. IoT cihazınızın çalıştığından emin olun. Functions uygulamasında yeni toprak nemi mesajlarının göründüğünü göreceksiniz.

1. Functions uygulamasını durdurup yeniden başlatın. Önceki mesajları yeniden işlemediğini, yalnızca yeni mesajları işlediğini göreceksiniz.

> 💁 VS Code, Functions için hata ayıklamayı da destekler. Her kod satırının başındaki kenara tıklayarak veya imleci bir kod satırına yerleştirip şunu seçerek kesme noktaları ayarlayabilirsiniz: *Çalıştır -> Kesme noktasını aç/kapat*, ya da şu tuşa basabilirsiniz: `F9`. Hata ayıklayıcıyı şunu seçerek başlatabilirsiniz: *Çalıştır -> Hata ayıklamayı başlat*, şu tuşa basarak: `F5`veya şu bölmeyi seçip *Çalıştır ve hata ayıkla* şu düğmeye tıklayarak: **Hata ayıklamayı başlat** . Böylece işlenen olayların ayrıntılarını görebilirsiniz.

#### Sorun giderme

* Aşağıdaki hatayı alırsanız:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite'ın çalıştığını ve şu değeri: `AzureWebJobsStorage` şu dosyada: `local.settings.json` şuna ayarladığınızı kontrol edin: `UseDevelopmentStorage=true`.

* Aşağıdaki hatayı alırsanız:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Şu değeri: `cardinality` şu dosyada: `function.json` şuna ayarladığınızı kontrol edin: `one`.

* Aşağıdaki hatayı alırsanız:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Şu değeri: `eventHubName` şu dosyada: `function.json` boş bir dizeye ayarladığınızı kontrol edin.

## Sunucusuz koddan doğrudan yöntem istekleri gönderme

Functions uygulamanız şimdiye kadar Event Hub uyumlu uç noktayı kullanarak IoT Hub'dan gelen mesajları dinliyordu. Şimdi IoT cihazına komut göndermeniz gerekiyor. Bu işlem, IoT Hub'a şu araç üzerinden farklı bir bağlantı kullanılarak yapılır: *Registry Manager*. Registry Manager, IoT Hub'a hangi cihazların kayıtlı olduğunu görmenizi ve buluttan cihaza mesajlar, doğrudan yöntem istekleri göndererek veya cihaz ikizini güncelleyerek bu cihazlarla iletişim kurmanızı sağlayan bir araçtır. IoT Hub'a IoT cihazları kaydetmek, bunları güncellemek veya silmek için de kullanabilirsiniz.

Registry Manager'a bağlanmak için bir bağlantı dizesine ihtiyacınız vardır.

### Görev - Registry Manager bağlantı dizesini alma

1. Bağlantı dizesini almak için aşağıdaki komutu çalıştırın:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Şunu: `<hub_name>` IoT Hub'ınız için kullandığınız adla değiştirin.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code'da `local.settings.json` dosyasını açın. Şu bölümün içine aşağıdaki ek değeri ekleyin: `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Şunu: `<connection string>` önceki adımdaki değerle değiştirin. Bunun geçerli bir JSON olması için yukarıdaki satırın sonuna virgül eklemeniz gerekir.

### Görev - bir cihaza doğrudan yöntem isteği gönderme

1. Registry Manager SDK'sı bir Pip paketi olarak kullanılabilir. Bu pakete bağımlılığı eklemek için şu dosyaya aşağıdaki satırı ekleyin: `requirements.txt` :

    ```sh
    azure-iot-hub
    ```

1. VS Code terminalinde sanal ortamın etkinleştirildiğinden emin olun ve Pip paketlerini yüklemek için aşağıdaki komutu çalıştırın:

    ```sh
    pip install -r requirements.txt
    ```

1. Aşağıdaki içe aktarmaları şu dosyaya ekleyin: `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Bu işlem, bazı sistem kitaplıklarının yanı sıra Registry Manager ile etkileşim kurmak ve doğrudan yöntem istekleri göndermek için kullanılan kitaplıkları içe aktarır.

1. Şu yöntemin içindeki kodu kaldırın: `main` , ancak yöntemin kendisini koruyun.

1. Şu yönteme: `main` aşağıdaki kodu ekleyin:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Bu kod, IoT cihazı tarafından gönderilen JSON mesajını içeren olay gövdesini çıkarır.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Bunun altına aşağıdaki kodu ekleyin:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Bu kod, mesajdan toprak nemini alır. Ardından toprak nemini kontrol eder ve değere bağlı olarak şu doğrudan yöntemlerden biri için istek yardımcı sınıfı oluşturur: `relay_on` veya `relay_off` . Yöntem isteği bir yük gerektirmediği için boş bir JSON belgesi gönderilir.

1. Bunun altına aşağıdaki kodu ekleyin:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Bu kod, şu değeri: `REGISTRY_MANAGER_CONNECTION_STRING` şu dosyadan yükler: `local.settings.json` . Bu dosyadaki değerler ortam değişkenleri olarak kullanılabilir ve şu işlevle okunabilir: `os.environ` . Bu işlev, tüm ortam değişkenlerini içeren bir sözlük döndürür.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Aşağıya şu kodu ekleyin:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Bu kod, kayıt defteri yöneticisine doğrudan yöntem isteğini telemetriyi gönderen cihaza iletmesini söyler.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions uygulamasını çalıştırın ve IoT cihazınızın veri gönderdiğinden emin olun. İşlenen mesajları ve gönderilen doğrudan yöntem isteklerini göreceksiniz. Değerlerin değiştiğini ve rölenin açılıp kapandığını görmek için toprak nemi sensörünü toprağa sokup çıkarın.

> 💁 Bu kodu [kod/işlevler](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) klasöründe bulabilirsiniz.

## Sunucusuz kodunuzu buluta dağıtın

Kodunuz artık yerel olarak çalışıyor. Sıradaki adım, Functions App'i buluta dağıtmaktır.

### Görev - bulut kaynaklarını oluşturun

Functions uygulamanızın, IoT Hub'ınız için oluşturduğunuz Kaynak Grubunun içinde yer alan bir Azure Functions App kaynağına dağıtılması gerekir. Ayrıca, yerel olarak çalıştırdığınız benzetilmiş hesabın yerine Azure'da bir Depolama Hesabı oluşturmanız gerekir.

1. Depolama hesabı oluşturmak için şu komutu çalıştırın:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Şunu `<storage_name>` depolama hesabınız için bir adla değiştirin. Depolama hesabına erişmek için kullanılan URL'nin bir parçası olacağından bu adın dünya çapında benzersiz olması gerekir. Bu ad için yalnızca küçük harfler ve rakamlar kullanabilirsiniz; başka karakter kullanılamaz ve ad en fazla 24 karakter olabilir. Şunun gibi bir ad kullanın `sms` ve sonuna bazı rastgele kelimeler veya adınız gibi benzersiz bir tanımlayıcı ekleyin.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App oluşturmak için şu komutu çalıştırın:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Şunu `<location>` önceki derste Kaynak Grubunu oluştururken kullandığınız konumla değiştirin.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Görev - uygulama ayarlarınızı yükleyin

Functions App'inizi geliştirirken bazı ayarları `local.settings.json` IoT Hub'ınızın bağlantı dizeleri için dosyasında saklamıştınız. Kodunuzun kullanabilmesi için bunların Azure'daki Function App'inizin Uygulama Ayarlarına yazılması gerekir.

> 🎓 `local.settings.json` dosyası yalnızca yerel geliştirme ayarları içindir ve bu ayarlar GitHub gibi kaynak kodu denetim sistemlerine gönderilmemelidir. Buluta dağıtım yapıldığında Uygulama Ayarları kullanılır. Uygulama Ayarları, bulutta barındırılan anahtar/değer çiftleridir ve IoT Hub'a bağlanırken kodunuzda veya çalışma zamanı tarafından ortam değişkenlerinden okunur.

1. Function App Uygulama Ayarlarında `IOT_HUB_CONNECTION_STRING` ayarını belirlemek için şu komutu çalıştırın:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Şunu `<functions_app_name>` Functions App'iniz için kullandığınız adla değiştirin.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Yukarıdaki adımı tekrarlayın, ancak `REGISTRY_MANAGER_CONNECTION_STRING` ayarının karşılık gelen değerini şu `local.settings.json` dosyasından alın.

Bu komutları çalıştırdığınızda, işlev uygulamasının tüm Uygulama Ayarlarının bir listesini de verirler. Değerlerinizin doğru ayarlandığını kontrol etmek için bu listeyi kullanabilirsiniz.

> 💁 Şunun için önceden ayarlanmış bir değer göreceksiniz: `AzureWebJobsStorage`. `local.settings.json` dosyanızda bu, yerel depolama öykünücüsünü kullanacak şekilde ayarlanmıştı. Functions App'i oluştururken depolama hesabını parametre olarak ilettiniz ve bu değer ayara otomatik olarak atanır.

### Görev - Functions App'inizi buluta dağıtın

Functions App hazır olduğuna göre kodunuz dağıtılabilir.

1. Functions App'inizi yayımlamak için VS Code terminalinde şu komutu çalıştırın:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Şunu `<functions_app_name>` Functions App'iniz için kullandığınız adla değiştirin.

Kod paketlenip Functions App'e gönderilecek; burada dağıtılıp başlatılacaktır. Konsolda çok sayıda çıktı göreceksiniz; dağıtımın onaylandığına ve dağıtılan işlevlerin listelendiğine dair bir mesajla sona erecek. Bu durumda listede yalnızca tetikleyici bulunur.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

IoT cihazınızın çalıştığından emin olun. Toprak nemini ayarlayarak veya sensörü toprağa sokup çıkararak nem seviyelerini değiştirin. Toprak nemi değiştikçe rölenin açılıp kapandığını göreceksiniz.

---

## 🚀 Meydan Okuma

Önceki derste, röle açıkken ve kapandıktan kısa bir süre boyunca MQTT mesajlarının aboneliğini iptal ederek rölenin zamanlamasını yönettiniz. Burada bu yöntemi kullanamazsınız; IoT Hub tetikleyicinizin aboneliğini iptal edemezsiniz.

Functions App'inizde bunu ele almanın farklı yollarını düşünün.

## Ders sonu sınavı

[Ders sonu sınavı](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Gözden Geçirme ve Bireysel Çalışma

* Sunucusuz bilişim hakkında şu sayfadan bilgi edinin: [Wikipedia'daki Sunucusuz Bilişim sayfası](https://wikipedia.org/wiki/Serverless_computing)
* Azure'da sunucusuz teknolojinin kullanımına ilişkin diğer örneklerle birlikte şu yazıdan bilgi edinin: [Azure blog yazısı: IoT ihtiyaçlarınız için sunucusuz teknolojiyi kullanın](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions hakkında şu kanaldan daha fazla bilgi edinin: [Azure Functions YouTube kanalı](https://www.youtube.com/c/AzureFunctions)

## Ödev

[Röleyi elle kontrol etme ekleyin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->