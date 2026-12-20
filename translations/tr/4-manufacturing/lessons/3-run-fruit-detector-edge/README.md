# Meyve algılayıcınızı uçta çalıştırın

![Bu dersin çizimli notlarla özeti](../../../../../translated_images/tr/lesson-17.bc333c3c35ba8e42.webp)

> Çizimli notu hazırlayan: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu videoda, bu derste ele alınan konu olan görüntü sınıflandırıcılarının IoT cihazlarında çalıştırılmasına genel bir bakış sunuluyor.

[![Azure IoT Edge'de Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Giriş

Bir önceki derste, IoT cihazınızdaki kamerayla çekilen bir görüntüyü internet üzerinden bulut hizmetine göndererek görüntü sınıflandırıcınızı olgun ve olgunlaşmamış meyveleri sınıflandırmak için kullandınız. Bu çağrılar zaman alır, maliyetlidir ve kullandığınız görüntü verisinin türüne bağlı olarak gizlilikle ilgili sonuçlar doğurabilir.

Bu derste, makine öğrenimi (ML) modellerini bulutta değil, kendi ağınızda çalışan IoT cihazlarında uçta nasıl çalıştıracağınızı öğreneceksiniz. Uç bilişimin bulut bilişime kıyasla avantajlarını ve dezavantajlarını, yapay zekâ modelinizi uca nasıl dağıtacağınızı ve IoT cihazınızdan ona nasıl erişeceğinizi öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Uç bilişim](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge cihazı kaydetme](#register-an-iot-edge-device)
* [IoT Edge cihazı kurma](#set-up-an-iot-edge-device)
* [Modelinizi dışa aktarma](#export-your-model)
* [Kapsayıcınızı dağıtıma hazırlama](#prepare-your-container-for-deployment)
* [Kapsayıcınızı dağıtma](#deploy-your-container)
* [IoT Edge cihazınızı kullanma](#use-your-iot-edge-device)

## Uç bilişim

Uç bilişim, IoT verilerini, verilerin üretildiği yere mümkün olduğunca yakın konumdaki bilgisayarların işlemesini içerir. Bu işlemin bulutta yapılması yerine, bulutun ucuna, yani şirket içi ağınıza taşınmasıdır.

![Buluttaki internet hizmetlerini ve yerel ağdaki IoT cihazlarını gösteren mimari diyagram](../../../../../translated_images/tr/cloud-without-edge.b4da641f6022c95e.webp)

Şimdiye kadarki derslerde, cihazlar veri topluyor ve analiz edilmesi için buluta gönderiyordu; sunucusuz işlevler veya yapay zekâ modelleri de bulutta çalışıyordu.

![Yerel ağdaki IoT cihazlarının uç cihazlara bağlandığını ve bu uç cihazların da buluta bağlandığını gösteren mimari diyagram](../../../../../translated_images/tr/cloud-with-edge.1e26462c62c126fe.webp)

Uç bilişim, bazı bulut hizmetlerinin buluttan çıkarılıp IoT cihazlarıyla aynı ağda çalışan bilgisayarlara taşınmasını ve bulutla yalnızca gerektiğinde iletişim kurulmasını içerir. Örneğin, meyvelerin olgunluğunu analiz etmek için uç cihazlarda yapay zekâ modelleri çalıştırabilir ve buluta yalnızca olgun ve olgunlaşmamış meyve adetleri gibi analiz sonuçlarını gönderebilirsiniz.

✅ Şimdiye kadar oluşturduğunuz IoT uygulamalarını düşünün. Bu uygulamaların hangi bölümleri uca taşınabilir?

### Avantajlar

Uç bilişimin avantajları şunlardır:

1. **Hız** - uç bilişim, zamana duyarlı veriler için idealdir; çünkü işlemler internet üzerinden çağrı yapmak yerine cihazla aynı ağda gerçekleştirilir. Bu, daha yüksek hız sağlar; çünkü iç ağlar internet bağlantılarından çok daha yüksek hızlarda çalışabilir ve veriler çok daha kısa mesafeler kat eder.

    > 💁 İnternet bağlantılarında kullanılan optik kablolar verilerin ışık hızında iletilmesini sağlasa da verilerin bulut sağlayıcılarına ulaşması dünya çapında zaman alabilir. Örneğin, Avrupa'dan ABD'deki bulut hizmetlerine veri gönderiyorsanız, verinin Atlantik'i optik kabloyla geçmesi en az 28 ms sürer. Buna verinin okyanus ötesi kabloya ulaşması, elektrik sinyallerinden ışık sinyallerine ve diğer tarafta yeniden elektrik sinyallerine dönüştürülmesi, ardından optik kablodan bulut sağlayıcısına ulaşması için gereken süre dahil değildir.

    Uç bilişim ayrıca daha az ağ trafiği gerektirir ve internet bağlantısının sınırlı bant genişliğindeki tıkanıklık nedeniyle verilerinizin yavaşlama riskini azaltır.

1. **Uzaktan erişilebilirlik** - bağlantının sınırlı olduğu veya hiç olmadığı ya da bağlantıyı sürekli kullanmanın çok pahalı olduğu durumlarda uç bilişim çalışmaya devam eder. Örneğin, altyapının sınırlı olduğu insani yardım ve afet bölgelerinde ya da gelişmekte olan ülkelerde.

1. **Daha düşük maliyetler** - uç cihazda veri toplama, depolama ve analiz etme, ayrıca eylemleri tetikleme; bulut hizmetlerinin kullanımını azaltır ve IoT uygulamanızın genel maliyetini düşürebilir. Son zamanlarda, [NVIDIA'nın Jetson Nano'su](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)gibi GPU tabanlı donanımla yapay zekâ iş yüklerini çalıştırabilen cihazlar ortaya çıktı; bu cihazların fiyatı ABD$$100.

1. **Gizlilik ve güvenlik** - uç bilişimde veriler ağınızda kalır ve buluta yüklenmez. Bu, hassas ve kişisel olarak tanımlanabilir bilgiler için genellikle tercih edilir; özellikle de verilerin analiz edildikten sonra saklanması gerekmediğinden veri sızıntısı riski büyük ölçüde azalır. Tıbbi veriler ve güvenlik kamerası görüntüleri buna örnektir.

1. **Güvenli olmayan cihazları yönetme** - bilinen güvenlik açıklarına sahip olduğu için doğrudan ağınıza veya internete bağlamak istemediğiniz cihazlarınız varsa, bunları bir ağ geçidi IoT Edge cihazına bağlı ayrı bir ağa bağlayabilirsiniz. Bu uç cihaz daha sonra daha geniş ağınıza veya internete de bağlanabilir ve veri akışlarını yönetebilir.

1. **Uyumsuz cihazları destekleme** - örneğin yalnızca HTTP bağlantılarını kullanabilen veya yalnızca Bluetooth ile bağlanabilen ve IoT Hub'a bağlanamayan cihazlarınız varsa, mesajları IoT Hub'a ileten bir ağ geçidi cihazı olarak IoT Edge cihazı kullanabilirsiniz.

✅ Araştırın: Uç bilişimin başka ne gibi avantajları olabilir?

### Dezavantajlar

Uç bilişimin, bulutun tercih edilebileceği bazı dezavantajları vardır:

1. **Ölçeklenebilirlik ve esneklik** - bulut bilişim, sunucu ve diğer kaynakları ekleyip azaltarak ağ ve veri gereksinimlerine gerçek zamanlı olarak uyum sağlayabilir. Daha fazla uç bilgisayar eklemek için cihazları elle eklemek gerekir.

1. **Güvenilirlik ve dayanıklılık** - bulut bilişim, yedeklilik ve olağanüstü durum kurtarma için genellikle birden fazla konumda bulunan birden fazla sunucu sağlar. Uçta aynı düzeyde yedeklilik sağlamak büyük yatırımlar ve çok fazla yapılandırma çalışması gerektirir.

1. **Bakım** - bulut hizmeti sağlayıcıları sistem bakımı ve güncellemeleri sağlar.

✅ Araştırın: Uç bilişimin başka ne gibi dezavantajları olabilir?

Dezavantajlar, bulut kullanmanın avantajlarının tam tersidir: bulut sağlayıcılarının uzmanlığına ve ölçeğine güvenmek yerine bu cihazları kendiniz oluşturup yönetmeniz gerekir.

Risklerin bazıları, uç bilişimin doğası gereği azalır. Örneğin, bir fabrikada makinelerden veri toplayan bir uç cihazınız varsa bazı olağanüstü durum kurtarma senaryolarını düşünmeniz gerekmez. Fabrikanın elektriği kesilirse yedek bir uç cihaza ihtiyacınız olmaz; çünkü uç cihazın işlediği verileri üreten makinelerin de elektriği olmayacaktır.

IoT sistemlerinde, genellikle bulut ve uç bilişimi bir arada kullanmak; her hizmetten sistemin, müşterilerinin ve bakımını yapanların ihtiyaçlarına göre yararlanmak istersiniz.

## Azure IoT Edge

![Azure IoT Edge logosu](../../../../../translated_images/tr/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge, iş yüklerini buluttan uca taşımanıza yardımcı olabilecek bir hizmettir. Bir cihazı uç cihaz olarak kurarsınız ve buluttan bu uç cihaza kod dağıtabilirsiniz. Böylece bulutun ve ucun özelliklerini bir arada kullanabilirsiniz.

> 🎓 *İş yükleri* yapay zekâ modelleri, uygulamalar veya sunucusuz işlevler gibi bir tür iş yapan hizmetlere verilen addır.

Örneğin, bulutta bir görüntü sınıflandırıcı eğitebilir, ardından onu buluttan bir uç cihaza dağıtabilirsiniz. IoT cihazınız daha sonra görüntüleri internet üzerinden göndermek yerine sınıflandırma için uç cihaza gönderir. Modelin yeni bir sürümünü dağıtmanız gerektiğinde modeli bulutta eğitebilir ve uç cihazdaki modeli yeni sürümle güncellemek için IoT Edge'i kullanabilirsiniz.

> 🎓 IoT Edge'e dağıtılan yazılımlar *modül*. IoT Edge, varsayılan olarak IoT Hub ile iletişim kuran modülleri çalıştırır; örneğin `edgeAgent` ve `edgeHub` modülleri. Bir görüntü sınıflandırıcı dağıttığınızda, bu ek bir modül olarak dağıtılır.

IoT Edge, IoT Hub'ın içine yerleşiktir; bu nedenle uç cihazları, IoT cihazlarını yönetmek için kullandığınız aynı hizmetle ve aynı güvenlik düzeyinde yönetebilirsiniz.

IoT Edge, kodu *kapsayıcılar* aracılığıyla çalıştırır. Bunlar, bilgisayarınızdaki diğer uygulamalardan yalıtılmış olarak çalışan bağımsız uygulamalardır. Bir kapsayıcı çalıştırdığınızda, bilgisayarınızın içinde çalışan ayrı bir bilgisayar gibi davranır; kendine ait yazılımları, hizmetleri ve uygulamaları vardır. Klasör gibi öğeleri kapsayıcıyla paylaşmayı seçmediğiniz sürece kapsayıcılar genellikle bilgisayarınızdaki hiçbir şeye erişemez. Kapsayıcı daha sonra, bağlanabileceğiniz veya ağınıza açabileceğiniz bir açık bağlantı noktası üzerinden hizmet sunar.

![Bir kapsayıcıya yönlendirilen web isteği](../../../../../translated_images/tr/container-web-browser.4ee81dd4f0d8838c.webp)

Örneğin, varsayılan HTTP bağlantı noktası olan 80 numaralı bağlantı noktasında çalışan bir web sitesi içeren bir kapsayıcınız olabilir ve bu siteyi bilgisayarınızda yine 80 numaralı bağlantı noktasında kullanıma açabilirsiniz.

✅ Araştırın: Kapsayıcılar ve Docker veya Moby gibi hizmetler hakkında bilgi edinin.

Görüntü sınıflandırıcılarını indirmek ve bunları doğrudan bir cihazda çalışacak şekilde veya IoT Edge aracılığıyla kapsayıcılar olarak dağıtmak için Custom Vision'ı kullanabilirsiniz. Bir kapsayıcıda çalıştıklarında, uç nokta kapsayıcıyı çalıştıran uç cihazı gösterecek şekilde ayarlanarak bulut sürümüyle aynı REST API kullanılarak erişilebilirler.

## IoT Edge cihazı kaydetme

Bir IoT Edge cihazını kullanmak için bu cihazın IoT Hub'a kaydedilmesi gerekir.

### Görev - IoT Edge cihazı kaydetme

1. Bir IoT Hub oluşturun `fruit-quality-detector` kaynak grubu. Adını, `fruit-quality-detector`.

1. adlı bir IoT Edge cihazını kaydedin `fruit-quality-detector-edge` IoT Hub'ınızda. Bunun için kullanılan komut, uç olmayan bir cihazı kaydetmek için kullanılan komuta benzer; ancak `--edge-enabled` bayrağını iletirsiniz.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınızın adıyla değiştirin.

1. Aşağıdaki komutu kullanarak cihazınızın bağlantı dizesini alın:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınızın adıyla değiştirin.

    Take a copy of the connection string that is shown in the output.

## IoT Edge cihazı kurma

IoT Hub'ınızda uç cihaz kaydını oluşturduktan sonra uç cihazı kurabilirsiniz.

### Görev - IoT Edge Runtime'ı yükleme ve başlatma

**IoT Edge Runtime yalnızca Linux kapsayıcılarını çalıştırır.** Linux üzerinde veya Windows'ta Linux sanal makineleri kullanılarak çalıştırılabilir.

* IoT cihazınız olarak Raspberry Pi kullanıyorsanız desteklenen bir Linux sürümü çalıştırır ve IoT Edge Runtime'ı barındırabilir. IoT Edge'i yüklemek ve bağlantı dizesini ayarlamak için Microsoft Learn'deki [Linux için Azure IoT Edge'i yükleme kılavuzunu](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) izleyin.

    > 💁 Raspberry Pi OS'nin Debian Linux'un bir çeşidi olduğunu unutmayın.

* Raspberry Pi kullanmıyorsanız ancak bir Linux bilgisayarınız varsa IoT Edge Runtime'ı çalıştırabilirsiniz. IoT Edge'i yüklemek ve bağlantı dizesini ayarlamak için Microsoft Learn'deki [Linux için Azure IoT Edge'i yükleme kılavuzunu](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) izleyin.

* Windows kullanıyorsanız IoT Edge Runtime'ı bir Linux sanal makinesine, Microsoft Learn'deki [Windows cihazına ilk IoT Edge modülünüzü dağıtma hızlı başlangıç kılavuzunun IoT Edge Runtime'ı yükleme ve başlatma bölümünü](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)izleyerek yükleyebilirsiniz. Şuraya ulaştığınızda durabilirsiniz: *Modül dağıtma* bölümü.

* macOS kullanıyorsanız IoT Edge cihazınız olarak kullanmak üzere bulutta bir sanal (makine) (VM) oluşturabilirsiniz. Bunlar, bulutta oluşturup internet üzerinden erişebileceğiniz bilgisayarlardır. IoT Edge yüklü bir Linux VM oluşturabilirsiniz. Bunun nasıl yapılacağına ilişkin talimatlar için [IoT Edge çalıştıran sanal makine oluşturma kılavuzunu](vm-iotedge.md) izleyin.

## Modelinizi dışa aktarma

Sınıflandırıcıyı uçta çalıştırmak için Custom Vision'dan dışa aktarılması gerekir. Custom Vision iki tür model oluşturabilir: standart modeller ve kompakt modeller. Kompakt modeller, modelin boyutunu küçültmek için çeşitli tekniklerden yararlanır; böylece model IoT cihazlarına indirilip dağıtılabilecek kadar küçük olur.

Görüntü sınıflandırıcıyı oluştururken *Food* etki alanını kullandınız; bu, gıda görüntüleriyle eğitim için iyileştirilmiş bir model sürümüdür. Custom Vision'da projenizin etki alanını değiştirerek eğitim verilerinizi yeni etki alanıyla yeni bir model eğitmek için kullanabilirsiniz. Custom Vision'ın desteklediği tüm etki alanları hem standart hem de kompakt olarak kullanılabilir.

### Görev - modelinizi Food (compact) etki alanını kullanarak eğitin

1. Custom Vision portalını şu adresten açın: [CustomVision.ai](https://customvision.ai) ve henüz oturum açmadıysanız oturum açın. Ardından `fruit-quality-detector` projenizi açın.

1. Şunu seçin: **Settings** düğmesi (⚙ simgesi)

1. listesinde *Domains* öğesini seçin *Food (compact)*

1. Altında *Dışa Aktarma Özellikleri*, şunların seçili olduğundan *Temel platformlar (Tensorflow, CoreML, ONNX, ...)* emin olun.

1. Ayarlar sayfasının en altından **Değişiklikleri Kaydet'i**.

1. Modeli, **Eğit** düğmesini kullanarak yeniden eğitin ve *Hızlı eğitim'i*.

### Görev - modelinizi dışa aktarma

Model eğitildikten sonra bir kapsayıcı olarak dışa aktarılması gerekir.

1. Şunu seçin: **Performans** sekmesini açın ve kompakt etki alanı kullanılarak eğitilmiş en son yinelemenizi bulun.

1. Şunu seçin: **Dışa Aktar** düğmesini.

1. Şunu seçin: **DockerFile**, ve ardından uç cihazınıza uygun bir sürüm seçin:

    * IoT Edge'i Linux veya Windows bilgisayarda ya da bir Sanal Makinede çalıştırıyorsanız, *Linux* sürümünü seçin.
    * IoT Edge'i Raspberry Pi'de çalıştırıyorsanız, *ARM (Raspberry Pi 3)* sürümünü seçin.

    > 🎓 Docker, kapsayıcıları yönetmek için en popüler araçlardan biridir. DockerFile ise kapsayıcının nasıl kurulacağına ilişkin bir dizi talimattır.

1. Şunu seçin: **Dışa Aktar** Custom Vision'ın ilgili dosyaları oluşturmasını sağlayın, ardından **İndir** seçeneğiyle bunları bir zip dosyası olarak indirin.

1. Dosyaları bilgisayarınıza kaydedin, ardından klasörü açın.

## Kapsayıcınızı dağıtım için hazırlama

![Kapsayıcılar oluşturulur, ardından bir kapsayıcı kayıt defterine gönderilir ve IoT Edge kullanılarak buradan bir uç cihaza dağıtılır](../../../../../translated_images/tr/container-edge-flow.c246050dd60ceefd.webp)

Modelinizi indirdikten sonra bir kapsayıcıya dönüştürüp bir kapsayıcı kayıt defterine göndermeniz gerekir. Kapsayıcı kayıt defteri, kapsayıcıları depolayabileceğiniz çevrimiçi bir konumdur. IoT Edge daha sonra kapsayıcıyı kayıt defterinden indirip cihazınıza gönderebilir.

![Azure Container Registry logosu](../../../../../translated_images/tr/azure-container-registry-logo.09494206991d4b29.webp)

Bu derste kullanacağınız kapsayıcı kayıt defteri Azure Container Registry'dir. Bu ücretsiz bir hizmet değildir; bu nedenle tasarruf etmek için işiniz bittiğinde [projenizi temizlediğinizden](../../../clean-up.md) emin olun.

> 💁 Azure Container Registry kullanım maliyetlerini [Azure Container Registry fiyatlandırma sayfasında](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Görev - Docker'ı yükleme

Sınıflandırıcıyı oluşturup dağıtmak için [Docker'ı](https://www.docker.com/).

yalnızca IoT Edge'i yüklediğiniz cihazdan farklı bir cihazda kapsayıcınızı oluşturmayı planlıyorsanız yüklemeniz gerekir. IoT Edge'i yüklerken Docker da yüklenir.

1. Docker kapsayıcısını IoT Edge cihazınızdan farklı bir cihazda oluşturuyorsanız, Docker'ı yüklemek için [Docker yükleme sayfasındaki](https://www.docker.com/products/docker-desktop) yükleme talimatlarını izleyin. Yükleme işleminden sonra çalıştığından emin olun.

### Görev - kapsayıcı kayıt defteri kaynağı oluşturma

1. Azure Container Registry kaynağı oluşturmak için Terminalinizden veya komut isteminizden şu komutu çalıştırın:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Şunu `<Container registry name>` kullanarak kapsayıcı kayıt defteriniz için yalnızca harf ve rakamlardan oluşan benzersiz bir ad belirleyin. Adı şu değeri temel alarak oluşturun: `fruitqualitydetector`. Bu ad, kapsayıcı kayıt defterine erişmek için kullanılan URL'nin bir parçası olacağından dünya çapında benzersiz olmalıdır.

1. Şu komutla Azure Container Registry'de oturum açın:

    ```sh
    az acr login --name <Container registry name>
    ```

    Şunu `<Container registry name>` kapsayıcı kayıt defteriniz için kullandığınız adla değiştirin.

1. Şu komutla kapsayıcı kayıt defterini yönetici moduna alın; böylece bir parola oluşturabilirsiniz:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Şunu `<Container registry name>` kapsayıcı kayıt defteriniz için kullandığınız adla değiştirin.

1. Şu komutla kapsayıcı kayıt defteriniz için parolalar oluşturun:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Şunu `<Container registry name>` kapsayıcı kayıt defteriniz için kullandığınız adla değiştirin.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Görev - kapsayıcınızı oluşturma

Custom Vision'dan indirdiğiniz dosya, kapsayıcının nasıl oluşturulacağına ilişkin talimatlar içeren bir DockerFile'dı. Dosyada ayrıca kapsayıcı içinde çalıştırılarak özel görüntü işleme modelinizi ve bu modeli çağırmak için bir REST API'yi barındıracak uygulama kodu da bulunuyordu. Docker'ı kullanarak DockerFile'dan etiketli bir kapsayıcı oluşturabilir ve ardından bunu kapsayıcı kayıt defterinize gönderebilirsiniz.

> 🎓 Kapsayıcılara ad ve sürüm tanımlayan bir etiket verilir. Bir kapsayıcıyı güncellemeniz gerektiğinde, aynı etiketi ancak daha yeni bir sürümle kullanarak oluşturabilirsiniz.

1. Terminalinizi veya komut isteminizi açın ve Custom Vision'dan indirdiğiniz, açılmış model klasörüne gidin.

1. Görüntüyü oluşturup etiketlemek için şu komutu çalıştırın:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Şunu `<platform>` bu kapsayıcının çalışacağı platformla değiştirin. IoT Edge'i Raspberry Pi'de çalıştırıyorsanız bunu şu şekilde ayarlayın: `linux/armhf`, aksi hâlde bunu şu şekilde ayarlayın: `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Görev - kapsayıcınızı kapsayıcı kayıt defterinize gönderme

1. Kapsayıcınızı kapsayıcı kayıt defterinize göndermek için şu komutu kullanın:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Şunu `<Container registry name>` kapsayıcı kayıt defteriniz için kullandığınız adla değiştirin.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Gönderme işlemini doğrulamak için şu komutla kayıt defterinizdeki kapsayıcıları listeleyebilirsiniz:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Şunu `<Container registry name>` kapsayıcı kayıt defteriniz için kullandığınız adla değiştirin.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Çıktıda sınıflandırıcınız listelenir.

## Kapsayıcınızı dağıtma

Kapsayıcınız artık IoT Edge cihazınıza dağıtılabilir. Dağıtım için bir dağıtım bildirimi tanımlamanız gerekir. Bu, uç cihaza dağıtılacak modülleri listeleyen bir JSON belgesidir.

### Görev - dağıtım bildirimi oluşturma

1. Adı `deployment.json` olan yeni bir dosyayı bilgisayarınızda bir konumda oluşturun.

1. Bu dosyaya aşağıdakileri ekleyin:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Bu dosyayı [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) klasöründe bulabilirsiniz.

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Dağıtım bildiriminizin bulunduğu klasörden şu komutu çalıştırın:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınızın adıyla değiştirin.

    The image classifier module will be deployed to your edge device.

### Görev - sınıflandırıcının çalıştığını doğrulama

1. IoT Edge cihazına bağlanın:

    * IoT Edge'i çalıştırmak için Raspberry Pi kullanıyorsanız Terminalinizden SSH ile veya VS Code'da uzak bir SSH oturumu aracılığıyla bağlanın
    * IoT Edge'i Windows üzerinde bir Linux kapsayıcısında çalıştırıyorsanız, [başarılı yapılandırmayı doğrulama kılavuzundaki](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) adımları izleyerek IoT Edge cihazına bağlanın.
    * IoT Edge'i bir sanal makinede çalıştırıyorsanız, `adminUsername` ve `password` değerlerini kullanarak makineye SSH ile bağlanabilirsiniz. Bu değerleri VM'yi oluştururken belirlemiştiniz. IP adresini veya DNS adını kullanabilirsiniz:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Veya:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        İstendiğinde parolanızı girin

1. Bağlandıktan sonra IoT Edge modüllerinin listesini almak için şu komutu çalıştırın:

    ```sh
    iotedge list
    ```

    > 💁 Bu komutu şu ifadeyle çalıştırmanız gerekebilir: `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Görüntü sınıflandırıcı modülünün günlüklerini şu komutla kontrol edin:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Bu komutu şu ifadeyle çalıştırmanız gerekebilir: `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Görev - görüntü sınıflandırıcıyı test etme

1. IoT Edge aracısını çalıştıran bilgisayarın IP adresini veya ana bilgisayar adını kullanarak görüntü sınıflandırıcıyı CURL ile test edebilirsiniz. IP adresini bulun:

    * IoT Edge'in çalıştığı bilgisayarı kullanıyorsanız, ana bilgisayar adı olarak `localhost` kullanabilirsiniz.
    * Bir VM kullanıyorsanız VM'nin IP adresini veya DNS adını kullanabilirsiniz
    * Aksi takdirde IoT Edge'i çalıştıran makinenin IP adresini alabilirsiniz:
      * Windows 10'da [IP adresinizi bulma kılavuzundaki](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * adımları izleyin [macOS'ta](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux'ta [IP adresinizi bulma kılavuzunun özel IP adresinizi bulma bölümündeki adımları izleyin](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Şu curl komutunu çalıştırarak kapsayıcıyı yerel bir dosyayla test edebilirsiniz:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Şunu `<IP address or name>` IoT Edge'i çalıştıran bilgisayarın IP adresi veya ana bilgisayar adıyla değiştirin. Şunu `<file_Name>` test edilecek dosyanın adıyla değiştirin.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Burada bir tahmin anahtarı sağlamanız gerekmez; çünkü bu işlem bir Azure kaynağı kullanmıyor. Bunun yerine güvenlik, genel bir uç noktaya ve API anahtarına güvenmek yerine dahili güvenlik gereksinimlerine göre dahili ağda yapılandırılır.

## IoT Edge cihazınızı kullanma

Görüntü Sınıflandırıcınız artık bir IoT Edge cihazına dağıtıldığına göre onu IoT cihazınızdan kullanabilirsiniz.

### Görev - IoT Edge cihazınızı kullanma

IoT Edge sınıflandırıcısını kullanarak görüntüleri sınıflandırmak için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer.md)

### Modeli yeniden eğitme

IoT Edge'de görüntü sınıflandırıcıları çalıştırmanın dezavantajlarından biri, bunların Custom Vision projenize bağlı olmamasıdır. Custom Vision'daki **Tahminler** sekmesine bakarsanız Edge tabanlı sınıflandırıcı kullanılarak sınıflandırılan görüntüleri göremezsiniz.

Beklenen davranış budur; görüntüler sınıflandırma için buluta gönderilmediğinden bulutta kullanılamaz. IoT Edge kullanmanın avantajlarından biri gizliliktir: görüntülerin ağınızdan ayrılmamasını sağlar. Diğer bir avantajı da çevrimdışı çalışabilmektir; böylece cihazın internet bağlantısı olmadığında görüntüleri yüklemeye gerek kalmaz. Dezavantajı ise modelinizi geliştirmektir: görüntü sınıflandırıcıyı iyileştirip yeniden eğitmek için elle yeniden sınıflandırılabilecek görüntüleri depolamanın başka bir yolunu uygulamanız gerekir.

✅ Sınıflandırıcıyı yeniden eğitmek için görüntüleri yüklemenin yollarını düşünün.

---

## 🚀 Meydan okuma

Yapay zekâ modellerini uç cihazlarda çalıştırmak buluttakinden daha hızlı olabilir; ağ üzerinden gidip gelme mesafesi daha kısadır. Ancak modeli çalıştıran donanım buluttaki kadar güçlü olmayabileceğinden daha yavaş da olabilir.

Zaman ölçümleri yapın ve uç cihazınıza yapılan çağrının buluta yapılan çağrıdan daha hızlı mı yoksa daha yavaş mı olduğunu karşılaştırın. Farkı ya da fark olmamasını açıklayabilecek nedenleri düşünün. Özel donanımlar kullanarak yapay zekâ modellerini uçta daha hızlı çalıştırmanın yollarını araştırın.

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Gözden Geçirme ve Bireysel Çalışma

* Kapsayıcılar hakkında daha fazla bilgi edinmek için [Wikipedia'daki işletim sistemi düzeyinde sanallaştırma sayfasını](https://wikipedia.org/wiki/OS-level_virtualization)
* 5G'nin uç bilişimin yaygınlaşmasına nasıl yardımcı olabileceğine odaklanarak uç bilişim hakkında daha fazla bilgi edinmek için [NetworkWorld'deki uç bilişim nedir ve neden önemlidir? makalesini](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge'de yapay zekâ hizmetlerini çalıştırma hakkında daha fazla bilgi edinmek için [Microsoft Channel9'daki Learn Live'ın Edge üzerinde önceden oluşturulmuş bir yapay zekâ hizmetiyle dil algılama yapmak üzere Azure IoT Edge'in nasıl kullanılacağını anlatan bölümünü izleyin](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Ödev

[Uçta başka hizmetler çalıştırın](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->