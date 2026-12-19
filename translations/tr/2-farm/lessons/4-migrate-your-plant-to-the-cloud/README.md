# Bitkinizi buluta taşıyın

![Bu dersin sketchnote özeti](../../../../../translated_images/tr/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

Bu ders, şu programın bir parçası olarak anlatılmıştır: [IoT for Beginners Projesi 2 - Dijital Tarım serisi](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) — [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Cihazınızı Azure IoT Hub ile buluta bağlayın](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Giriş

Bir önceki derste bitkinizi bir MQTT aracısına nasıl bağlayacağınızı öğrendiniz ve yerel olarak çalışan bazı sunucu kodlarıyla bir röleyi kontrol ettiniz. Bu, evdeki tek tek bitkilerden ticari çiftliklere kadar kullanılan, internete bağlı otomatik bir sulama sisteminin temelini oluşturur.

IoT cihazı, ilkeleri göstermek amacıyla herkese açık bir MQTT aracısıyla iletişim kuruyordu; ancak bu yöntem en güvenilir veya güvenli yöntem değildir. Bu derste bulut ve genel bulut hizmetlerinin sunduğu IoT özellikleri hakkında bilgi edineceksiniz. Ayrıca bitkinizi herkese açık MQTT aracısından bu bulut hizmetlerinden birine nasıl taşıyacağınızı da öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Bulut nedir?](#what-is-the-cloud)
* [Bulut aboneliği oluşturma](#create-a-cloud-subscription)
* [Bulut IoT hizmetleri](#cloud-iot-services)
* [Bulutta IoT hizmeti oluşturma](#create-an-iot-service-in-the-cloud)
* [IoT Hub ile iletişim kurma](#communicate-with-iot-hub)
* [Cihazınızı IoT hizmetine bağlama](#connect-your-device-to-the-iot-service)

## Bulut nedir?

Buluttan önce, bir şirket çalışanlarına hizmet sunmak istediğinde (veritabanları veya dosya depolama gibi)ya da halka açık hizmetler sunmak istediğinde (web siteleri gibi)bir veri merkezi kurup işletirdi. Bu, az sayıda bilgisayarın bulunduğu bir odadan çok sayıda bilgisayarın yer aldığı bir binaya kadar değişebilirdi. Şirket, aşağıdakiler de dahil olmak üzere her şeyi yönetirdi:

* Bilgisayar satın alma
* Donanım bakımı
* Elektrik ve soğutma
* Ağ oluşturma
* Binanın ve bilgisayarlardaki yazılımların güvenliğini sağlamak da dahil olmak üzere güvenlik
* Yazılım yükleme ve güncelleme

Bu, çok pahalı olabilir, çok çeşitli becerilere sahip çalışanlar gerektirebilir ve ihtiyaç duyulduğunda değişiklik yapmayı çok yavaş hâle getirebilirdi. Örneğin, çevrimiçi bir mağazanın yoğun bir tatil sezonuna hazırlanması gerekiyorsa, daha fazla donanım satın almak, yapılandırmak ve satış süreçlerini çalıştıracak yazılımları yüklemek için aylar öncesinden plan yapması gerekirdi. Tatil sezonu sona erip satışlar yeniden düşünce, bir sonraki yoğun sezona kadar boşta duran ve parasını ödedikleri bilgisayarlarla baş başa kalırlardı.

✅ Sizce bu, şirketlerin hızlı hareket etmesini sağlar mıydı? Çevrimiçi bir giyim mağazası, bir ünlünün kıyafetlerini giydiği görüldüğü için aniden popülerleşseydi, siparişlerdeki ani artışı karşılamak için işlem gücünü yeterince hızlı artırabilir miydi?

### Başkasının bilgisayarı

Bulut, çoğu zaman şakayla karışık olarak “başkasının bilgisayarı” diye anılır. İlk fikir basitti: Bilgisayar satın almak yerine başkasının bilgisayarını kiralamak. Bulut bilişim sağlayıcısı olan bu başkası, devasa veri merkezlerini yönetirdi. Donanımı satın alıp kurmaktan elektrik ve soğutmayı yönetmeye, ağ iletişiminden bina güvenliğine, donanım ve yazılım güncellemelerine kadar her şeyden sorumlu olurdu. Müşteri olarak ihtiyacınız olan bilgisayarları kiralar, talep arttığında daha fazlasını kiralar, talep düştüğünde ise kiraladığınız bilgisayar sayısını azaltırdınız. Bu bulut veri merkezleri dünyanın dört bir yanındadır.

![Bir Microsoft bulut veri merkezi](../../../../../translated_images/tr/azure-region-existing.73f704604f2aa6cb.webp)
![Genişletilmesi planlanan bir Microsoft bulut veri merkezi](../../../../../translated_images/tr/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Bu veri merkezleri birkaç kilometrekare büyüklüğünde olabilir. Yukarıdaki görseller birkaç yıl önce bir Microsoft bulut veri merkezinde çekildi ve başlangıçtaki alanı ve planlanan genişlemeyi gösteriyor. Genişleme için temizlenen alan 5 kilometrekareden fazladır.

> 💁 Bu veri merkezleri o kadar çok elektrik gerektirir ki bazılarının kendi elektrik santralleri vardır. Boyutları ve bulut sağlayıcılarının yaptığı yatırımlar sayesinde genellikle çevre dostudurlar. Çok sayıda küçük veri merkezinden daha verimli çalışırlar, çoğunlukla yenilenebilir enerji kullanırlar ve bulut sağlayıcıları atıkları azaltmak, su kullanımını kısmak ve veri merkezlerine yer açmak için kesilen ağaçların yerine yeni ormanlar dikmek üzere yoğun çaba gösterir. Bir bulut sağlayıcısının sürdürülebilirlik için neler yaptığı hakkında daha fazla bilgiyi şu adreste okuyabilirsiniz: [Azure sürdürülebilirlik sitesi](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Araştırma yapın: Şu büyük bulut sağlayıcıları hakkında bilgi edinin: [Microsoft Azure](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) veya [Google GCP](https://cloud.google.com). Kaç veri merkezleri var ve dünyanın neresindeler?

Bulutu kullanmak şirketlerin maliyetlerini düşürür ve bulut bilişim uzmanlığını sağlayıcının eline bırakarak kendi en iyi yaptıkları işe odaklanmalarını sağlar. Şirketlerin artık veri merkezi alanı kiralaması veya satın alması, bağlantı ve elektrik için farklı sağlayıcılara ödeme yapması ya da uzmanlar istihdam etmesi gerekmez. Bunun yerine, her şeyin yönetilmesi için bulut sağlayıcısına tek bir aylık fatura ödeyebilirler.

Bulut sağlayıcısı da ölçek ekonomilerinden yararlanarak maliyetleri düşürebilir; bilgisayarları toplu olarak daha ucuza satın alabilir, bakım iş yükünü azaltacak araçlara yatırım yapabilir, hatta bulut hizmetlerini geliştirmek için kendi donanımını tasarlayıp üretebilir.

### Microsoft Azure

Azure, Microsoft'un geliştiricilere yönelik bulut platformudur ve bu derslerde kullanacağınız bulut hizmetidir. Aşağıdaki video Azure'a kısa bir genel bakış sunuyor:

[![Azure'a genel bakış videosu](../../../../../translated_images/tr/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Bulut aboneliği oluşturma

Bulut hizmetlerini kullanmak için bir bulut sağlayıcısında abonelik açmanız gerekir. Bu ders için Microsoft Azure aboneliği açacaksınız. Zaten bir Azure aboneliğiniz varsa bu görevi atlayabilirsiniz. Burada açıklanan abonelik ayrıntıları yazım sırasında geçerlidir, ancak değişebilir.

> 💁 Bu derslere okulunuz aracılığıyla erişiyorsanız, zaten kullanabileceğiniz bir Azure aboneliğiniz olabilir. Öğretmeninize danışın.

Kaydolabileceğiniz iki farklı ücretsiz Azure aboneliği türü vardır:

* **Azure for Students** - Bu abonelik 18 yaş ve üzeri öğrenciler için tasarlanmıştır. Kaydolmak için kredi kartına ihtiyacınız yoktur ve öğrenci olduğunuzu doğrulamak için okul e-posta adresinizi kullanırsınız. Kaydolduğunuzda bulut kaynaklarında harcayabileceğiniz ABD$$100 ve IoT hizmetinin ücretsiz bir sürümü de dahil olmak üzere ücretsiz hizmetler alırsınız. Bu abonelik 12 ay geçerlidir ve öğrenci olduğunuz sürece her yıl yenileyebilirsiniz.

* **Azure ücretsiz aboneliği** - Bu abonelik öğrenci olmayan herkes içindir. Aboneliğe kaydolmak için kredi kartı gerekir ancak kartınızdan ücret alınmaz; kart yalnızca gerçek bir kişi olduğunuzu, bot olmadığınızı doğrulamak için kullanılır. Şu kadar kredi alırsınız: $200; bunu ilk 30 gün içinde herhangi bir hizmette kullanabilirsiniz. Azure hizmetlerinin ücretsiz katmanları da sunulur. Krediniz tükendiğinde, kullandıkça öde aboneliğine geçmediğiniz sürece kartınızdan ücret alınmaz.

> 💁 Microsoft, 18 yaşından küçük öğrenciler için Azure for Students Starter aboneliği de sunuyor; ancak bu metnin yazıldığı sırada bu abonelik hiçbir IoT hizmetini desteklemiyor.

### Görev - ücretsiz bulut aboneliğine kaydolun

18 yaş ve üzeri bir öğrenciyseniz Azure for Students aboneliğine kaydolabilirsiniz. Okul e-posta adresinizle doğrulama yapmanız gerekir. Bunu iki şekilde yapabilirsiniz:

* Şu adresten GitHub öğrenci geliştirici paketine kaydolun: [education.github.com/pack](https://education.github.com/pack). Bu paket, GitHub ve Microsoft Azure da dahil olmak üzere çeşitli araç ve fırsatlara erişmenizi sağlar. Geliştirici paketine kaydolduktan sonra Azure for Students teklifini etkinleştirebilirsiniz.

* Azure for Students hesabına doğrudan şu adresten kaydolun: [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Okul e-posta adresiniz tanınmazsa, lütfen bu depoda bir [sorun bildirin](https://github.com/Microsoft/IoT-For-Beginners/issues) ; Azure for Students izin verilenler listesine eklenip eklenemeyeceğine bakarız.

Öğrenci değilseniz veya geçerli bir okul e-posta adresiniz yoksa Azure Ücretsiz aboneliğine kaydolabilirsiniz.

* Azure Ücretsiz Aboneliğine şu adresten kaydolun: [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Bulut IoT hizmetleri

Kullandığınız herkese açık test MQTT aracısı öğrenmek için harika bir araçtır; ancak ticari kullanım için bir araç olarak bir dizi dezavantajı vardır:

* Güvenilirlik - ücretsiz bir hizmettir, hiçbir garanti sunmaz ve herhangi bir zamanda kapatılabilir
* Güvenlik - herkese açıktır; dolayısıyla herkes telemetrinizi dinleyebilir veya donanımınızı kontrol etmek için komut gönderebilir
* Performans - yalnızca birkaç test mesajı için tasarlanmıştır; bu nedenle çok sayıda mesaj gönderilmesini kaldıramaz
* Cihaz keşfi - hangi cihazların bağlı olduğunu öğrenmenin bir yolu yoktur

Buluttaki IoT hizmetleri bu sorunları çözer. Güvenilirliğe büyük yatırımlar yapan ve ortaya çıkabilecek sorunları çözmeye hazır büyük bulut sağlayıcıları tarafından yönetilirler. Bilgisayar korsanlarının verilerinizi okumasını veya izinsiz komutlar göndermesini önlemek için güvenlik özellikleri yerleşik olarak bulunur. Ayrıca yüksek performanslıdırlar; bulutun gerektiğinde ölçeklenebilme özelliğinden yararlanarak her gün milyonlarca mesajı işleyebilirler.

> 💁 Bu avantajlar için aylık ücret ödeseniz de çoğu bulut sağlayıcısı, günlük mesaj sayısı veya bağlanabilecek cihaz sayısı sınırlı olan ücretsiz bir IoT hizmeti sürümü sunar. Bu ücretsiz sürüm, genellikle bir geliştiricinin hizmeti öğrenmesi için fazlasıyla yeterlidir. Bu derste ücretsiz sürümü kullanacaksınız.

IoT cihazları, bir cihaz SDK'sı kullanarak (hizmetin özellikleriyle çalışmak için kod sağlayan bir kitaplık)veya MQTT ya da HTTP gibi bir iletişim protokolü aracılığıyla doğrudan bir bulut hizmetine bağlanır. Cihaz SDK'sı genellikle en kolay seçenektir; çünkü hangi konulara yayımlama veya abone olma ve güvenliği nasıl yönetme gibi her şeyi sizin yerinize halleder.

![Cihazlar, bir cihaz SDK'sı kullanarak hizmete bağlanır. Sunucu kodu da bir SDK aracılığıyla hizmete bağlanır](../../../../../translated_images/tr/iot-service-connectivity.7e873847921a5d6f.webp)

Cihazınız daha sonra bu hizmet üzerinden uygulamanızın diğer bölümleriyle iletişim kurar; bu, MQTT üzerinden telemetri gönderip komut almanıza benzer. Bu iletişim genellikle bir hizmet SDK'sı veya benzer bir kitaplık kullanılarak gerçekleştirilir. Mesajlar cihazınızdan hizmete gider ve burada uygulamanızın diğer bileşenleri bunları okuyabilir; ardından cihaza mesajlar geri gönderilebilir.

![Geçerli bir gizli anahtarı olmayan cihazlar IoT hizmetine bağlanamaz](../../../../../translated_images/tr/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Bu hizmetler, bağlanıp veri gönderebilen tüm cihazları tanıyarak güvenliği sağlar. Bunun için cihazlar hizmete önceden kaydedilebilir veya cihazlara, ilk bağlandıklarında kendilerini hizmete kaydetmek üzere kullanabilecekleri gizli anahtarlar ya da sertifikalar verilebilir. Bilinmeyen cihazlar bağlanamaz; bağlanmaya çalışırlarsa hizmet bağlantıyı reddeder ve gönderdikleri mesajları yok sayar.

✅ Araştırma yapın: Herhangi bir cihazın veya kodun bağlanabildiği açık bir IoT hizmetine sahip olmanın sakıncası nedir? Bilgisayar korsanlarının bundan yararlandığı somut örnekler bulabilir misiniz?

Uygulamanızın diğer bileşenleri IoT hizmetine bağlanarak bağlı veya kayıtlı tüm cihazları öğrenebilir ve bu cihazlarla toplu olarak ya da tek tek doğrudan iletişim kurabilir.

> 💁 IoT hizmetleri ek özellikler de sunar; bulut sağlayıcılarının hizmete bağlanabilen başka hizmet ve uygulamaları da vardır. Örneğin, tüm cihazların gönderdiği telemetri mesajlarını bir veritabanında saklamak istiyorsanız, hizmeti bir veritabanına bağlamak ve verileri oraya aktarmak genellikle bulut sağlayıcısının yapılandırma aracında birkaç tıklamayla yapılabilir.

## Bulutta IoT hizmeti oluşturma

Artık bir Azure aboneliğiniz olduğuna göre bir IoT hizmetine kaydolabilirsiniz. Microsoft'un IoT hizmetinin adı Azure IoT Hub'dır.

![Azure IoT Hub logosu](../../../../../translated_images/tr/azure-iot-hub-logo.28a19de76d0a1932.webp)

Aşağıdaki video Azure IoT Hub'a kısa bir genel bakış sunuyor:

[![Azure IoT Hub'a genel bakış videosu](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

✅ Biraz araştırma yapıp şu adresteki IoT Hub genel bakışını okuyun: [Microsoft IoT Hub belgeleri](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Azure'da sunulan bulut hizmetleri web tabanlı bir portal veya komut satırı arayüzü üzerinden yapılandırılabilir (CLI). Bu görev için CLI kullanacaksınız.

### Görev - Azure CLI'yi yükleme

Azure CLI'yi kullanmak için önce PC'nize veya Mac'inize yüklemeniz gerekir.

1. Azure CLI belgelerindeki [talimatları izleyerek](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) CLI'yi yükleyin.

1. Azure CLI, çok çeşitli Azure hizmetlerini yönetme özellikleri ekleyen bir dizi uzantıyı destekler. Komut satırınızdan veya terminalinizden aşağıdaki komutu çalıştırarak IoT uzantısını yükleyin:

    ```sh
    az extension add --name azure-iot
    ```

1. Azure CLI üzerinden Azure aboneliğinizde oturum açmak için komut satırınızdan veya terminalinizden aşağıdaki komutu çalıştırın.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Birden fazla Azure aboneliğiniz varsa (örneğin okulunuzun sağladığı bir abonelik ve kendi Azure for Students aboneliğiniz), kullanmak istediğinizi seçmeniz gerekir. Erişiminiz olan tüm abonelikleri listelemek için şu komutu çalıştırın:

    ```sh
    az account list --output table
    ```

    Çıktıda, her aboneliğin adını ve `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Kullanmak istediğiniz aboneliği seçmek için şu komutu kullanın:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Şunu `<SubscriptionId>` kullanmak istediğiniz aboneliğin Id değeriyle değiştirin. Bu komutu çalıştırdıktan sonra hesaplarınızı listeleyen komutu yeniden çalıştırın. Şunu göreceksiniz: `IsDefault` sütunu, az önce seçtiğiniz abonelik için `True` olarak işaretlenmiş olacak.

### Görev - kaynak grubu oluşturma

IoT Hub örnekleri, sanal makineler, veritabanları veya yapay zekâ hizmetleri gibi Azure hizmetleri **kaynak**. Her kaynak bir **Kaynak Grubu**, içinde bulunmalıdır; bu, bir veya daha fazla kaynağın mantıksal olarak gruplandırılmasıdır.

> 💁 Kaynak gruplarını kullanarak birden fazla hizmeti aynı anda yönetebilirsiniz. Örneğin, bu projedeki tüm dersleri tamamladıktan sonra kaynak grubunu silebilirsiniz; gruptaki tüm kaynaklar otomatik olarak silinir.

1. Dünyanın dört bir yanında, bölgelere ayrılmış birden fazla Azure veri merkezi bulunur. Bir Azure kaynağı veya kaynak grubu oluşturduğunuzda, nerede oluşturulacağını belirtmeniz gerekir. Konumların listesini almak için şu komutu çalıştırın:

    ```sh
    az account list-locations --output table
    ```

    Konumların listesini göreceksiniz. Bu liste oldukça uzun olacaktır.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Şu sütundaki değeri not edin: `Name` size en yakın bölgenin. Bölgeleri haritada [Azure coğrafyaları sayfasında](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. adlı bir kaynak grubu oluşturmak için şu komutu çalıştırın: `soil-moisture-sensor`. Kaynak grubu adları aboneliğiniz içinde benzersiz olmalıdır.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Şunu `<location>` önceki adımda seçtiğiniz konumla değiştirin.

### Görev - IoT Hub oluşturma

Artık kaynak grubunuzda bir IoT Hub kaynağı oluşturabilirsiniz.

1. IoT Hub kaynağınızı oluşturmak için şu komutu kullanın:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Şunu `<hub_name>` Hub'ınız için bir adla değiştirin. Bu adın dünya çapında benzersiz olması gerekir; başka hiç kimsenin oluşturduğu bir IoT Hub aynı ada sahip olmamalıdır. Bu ad, Hub'a yönlendiren bir URL'de kullanıldığından benzersiz olmalıdır. Şuna benzer bir ad kullanın: `soil-moisture-sensor-` ve sonuna rastgele kelimeler veya adınız gibi benzersiz bir tanımlayıcı ekleyin.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub oluşturulacak. İşlemin tamamlanması bir dakika kadar sürebilir.

## IoT Hub ile iletişim kurma

Önceki derste MQTT kullandınız ve farklı amaçlara hizmet eden farklı konular üzerinden mesajlar gönderip aldınız. IoT Hub, mesajları farklı konular üzerinden göndermek yerine, cihazın Hub ile veya Hub'ın cihazla iletişim kurması için tanımlanmış çeşitli yöntemler sunar.

> 💁 IoT Hub ile cihazınız arasındaki bu iletişim, arka planda MQTT, HTTPS veya AMQP kullanabilir.

* Cihazdan buluta (D2C) mesajları - bunlar bir cihazdan IoT Hub'a gönderilen telemetri gibi mesajlardır. Uygulama kodunuz bu mesajları IoT Hub'dan okuyabilir.

    > 🎓 Arka planda IoT Hub, şu adlı bir Azure hizmetini kullanır: [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Hub'a gönderilen mesajları okumak için kod yazdığınızda, bunlara genellikle olay denir.

* Buluttan cihaza (C2D) mesajları - bunlar uygulama kodundan IoT Hub aracılığıyla bir IoT cihazına gönderilen mesajlardır

* Doğrudan yöntem istekleri - bunlar, bir cihazdan bir eylem gerçekleştirmesini (örneğin bir aktüatörü kontrol etmesini) istemek için uygulama kodundan IoT Hub aracılığıyla IoT cihazına gönderilen mesajlardır. Bu mesajlar yanıt gerektirir; böylece uygulama kodunuz işlemin başarıyla gerçekleştirilip gerçekleştirilmediğini anlayabilir.

* Cihaz ikizleri - bunlar cihaz ile IoT Hub arasında eşitlenmiş halde tutulan ve cihaz tarafından bildirilen veya cihazda ayarlanması gereken ayarları ya da diğer özellikleri depolamak için kullanılan JSON belgeleridir (istenen olarak bilinen) IoT Hub tarafından.

IoT Hub, mesajları ve doğrudan yöntem isteklerini yapılandırılabilir bir süre boyunca depolayabilir (varsayılan olarak bir gün). Böylece bir cihazın veya uygulama kodunun bağlantısı kesilirse, yeniden bağlandığında çevrimdışıyken gönderilen mesajları yine de alabilir. Cihaz ikizleri IoT Hub'da kalıcı olarak tutulur; bu nedenle bir cihaz istediği zaman yeniden bağlanıp en güncel cihaz ikizini alabilir.

✅ Biraz araştırma yapın: Bu mesaj türleri hakkında daha fazla bilgi için IoT Hub belgelerindeki [Cihazdan buluta iletişim kılavuzunu](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)ve [Buluttan cihaza iletişim kılavuzunu](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) okuyun.

## Cihazınızı IoT hizmetine bağlama

Hub oluşturulduktan sonra IoT cihazınız ona bağlanabilir. Bir hizmete yalnızca kayıtlı cihazlar bağlanabilir, bu nedenle önce cihazınızı kaydetmeniz gerekir. Kayıt sırasında cihazın bağlanmak için kullanabileceği bir bağlantı dizesi alabilirsiniz. Bu bağlantı dizesi cihaza özeldir ve IoT Hub ile cihaz hakkındaki bilgilerin yanı sıra bu cihazın bağlanmasını sağlayan gizli bir anahtar içerir.

> 🎓 Bağlantı dizesi, bağlantı ayrıntılarını içeren bir metin parçası için kullanılan genel bir terimdir. IoT Hub'lara, veritabanlarına ve diğer birçok hizmete bağlanırken kullanılır. Genellikle URL gibi hizmet tanımlayıcılarından ve gizli anahtar gibi güvenlik bilgilerinden oluşur. Bunlar, hizmete bağlanmaları için SDK'lara aktarılır.

> ⚠️ Bağlantı dizeleri güvenli tutulmalıdır! Güvenlik, ilerideki bir derste daha ayrıntılı olarak ele alınacaktır.

### Görev - IoT cihazınızı kaydetme

IoT cihazı, Azure CLI kullanılarak IoT Hub'ınıza kaydedilebilir.

1. Bir cihazı kaydetmek için şu komutu çalıştırın:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınız için kullandığınız adla değiştirin.

    This will create a device with an ID of `soil-moisture-sensor`.

1. IoT cihazınız SDK'yı kullanarak IoT Hub'ınıza bağlandığında, Hub'ın URL'sini ve gizli bir anahtarı içeren bir bağlantı dizesi kullanmalıdır. Bağlantı dizesini almak için şu komutu çalıştırın:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınız için kullandığınız adla değiştirin.

1. Çıktıda gösterilen bağlantı dizesini saklayın; daha sonra ihtiyacınız olacak.

### Görev - IoT cihazınızı buluta bağlama

IoT cihazınızı buluta bağlamak için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-connect-hub.md)

### Görev - olayları izleme

Şimdilik sunucu kodunuzu güncellemeyeceksiniz. Bunun yerine, IoT cihazınızdan gelen olayları izlemek için Azure CLI'ı kullanabilirsiniz.

1. IoT cihazınızın çalıştığından ve toprak nemi telemetri değerleri gönderdiğinden emin olun

1. IoT Hub'ınıza gönderilen mesajları izlemek için komut isteminizde veya terminalinizde şu komutu çalıştırın:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınız için kullandığınız adla değiştirin.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    İçeriği `payload` IoT cihazınızın gönderdiği mesajla eşleşecektir.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Bu mesajlara, gönderildikleri zaman damgası gibi çeşitli özellikler otomatik olarak eklenir. Bunlar *açıklama bilgileri*. olarak bilinir. Tüm mesaj açıklama bilgilerini görüntülemek için şu komutu kullanın:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınız için kullandığınız adla değiştirin.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Açıklama bilgilerindeki saat değerleri [UNIX zamanı](https://wikipedia.org/wiki/Unix_time)biçimindedir ve 1<sup>.</sup> Ocak 1970 gece yarısından bu yana geçen saniye sayısını gösterir.

    Exit the event monitor when you are done.

### Görev - IoT cihazınızı kontrol etme

IoT cihazınızda doğrudan yöntemleri çağırmak için Azure CLI'ı da kullanabilirsiniz.

1. IoT cihazındaki `relay_on` yöntemini çağırmak için komut isteminizde veya terminalinizde şu komutu çalıştırın:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınız için kullandığınız adla değiştirin.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Yukarıdaki adımı tekrarlayın, ancak `--method-name` değerini `relay_off`olarak ayarlayın. Rölenin kapanmasını ve IoT cihazından ilgili çıktının gelmesini göreceksiniz.

---

## 🚀 Meydan okuma

IoT Hub'ın ücretsiz katmanı günde 8.000 mesaja izin verir. Yazdığınız kod her 10 saniyede bir telemetri mesajı gönderiyor. Her 10 saniyede bir mesaj göndermek, günde kaç mesaj eder?

Toprak nemi ölçümlerinin ne sıklıkta gönderilmesi gerektiğini düşünün. Gerektiği kadar sık, ancak çok sık olmayacak şekilde kontrol ederken ücretsiz katmanın sınırları içinde kalmak için kodunuzu nasıl değiştirebilirsiniz? İkinci bir cihaz eklemek isteseydiniz ne olurdu?

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Gözden geçirme ve bireysel çalışma

IoT Hub SDK'sı hem Arduino hem de Python için açık kaynaklıdır. GitHub'daki kod depolarında, farklı IoT Hub özellikleriyle nasıl çalışılacağını gösteren çeşitli örnekler bulunur.

* Wio Terminal kullanıyorsanız şuradaki [GitHub'daki Arduino örneklerine](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* göz atın. Raspberry Pi veya sanal cihaz kullanıyorsanız şuradaki [GitHub'daki Python örneklerine](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## göz atın.

[Bulut hizmetleri hakkında bilgi edinin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->