# Bitkinizi güvende tutun

![Bu dersin çizimli notlarla özeti](../../../../../translated_images/tr/lesson-10.829c86b80b9403bb.webp)

> Çizimli notlar: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

## Ders öncesi sınav

[Ders öncesi sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Giriş

Son birkaç derste bir toprak izleme IoT cihazı oluşturup buluta bağladınız. Peki rakip bir çiftçi için çalışan bilgisayar korsanları IoT cihazlarınızın kontrolünü ele geçirseydi ne olurdu? Bitkilerinizin hiç sulanmaması için yüksek toprak nemi değerleri gönderir ya da sulama sisteminizi sürekli çalıştırıp aşırı sulamayla bitkilerinizi öldürür ve suya küçük bir servet harcamanıza neden olurlardı. Ya böyle olsaydı?

Bu derste IoT cihazlarının güvenliğini sağlamayı öğreneceksiniz. Bu proje için son ders olduğundan, bulut kaynaklarınızı temizlemeyi ve olası maliyetleri azaltmayı da öğreneceksiniz.

Bu derste şunları ele alacağız:

* [IoT cihazlarının güvenliğini neden sağlamalısınız?](#why-do-you-need-to-secure-iot-devices)
* [Kriptografi](#cryptography)
* [IoT cihazlarınızın güvenliğini sağlayın](#secure-your-iot-devices)
* [X.509 sertifikası oluşturun ve kullanın](#generate-and-use-an-x.509-certificates)

> 🗑 Bu proje için son ders olduğundan, bu dersi ve ödevi tamamladıktan sonra bulut hizmetlerinizi temizlemeyi unutmayın. Ödevi tamamlamak için bu hizmetlere ihtiyacınız olacak, bu yüzden önce ödevi tamamladığınızdan emin olun.
>
> Gerekirse bunu nasıl yapacağınıza ilişkin talimatlar için [projenizi temizleme kılavuzuna](../../../clean-up.md) başvurun.

## IoT cihazlarının güvenliğini neden sağlamalısınız?

IoT güvenliği, yalnızca beklenen cihazların bulut IoT hizmetinize bağlanıp telemetri gönderebilmesini ve yalnızca bulut hizmetinizin cihazlarınıza komut gönderebilmesini sağlamayı içerir. IoT verileri tıbbi veya mahrem veriler de dahil olmak üzere kişisel olabilir; bu nedenle verilerin sızmasını önlemek için uygulamanızın tamamında güvenliği göz önünde bulundurmanız gerekir.

IoT uygulamanız güvenli değilse bir dizi risk söz konusudur:

* Sahte bir cihaz yanlış veriler göndererek uygulamanızın hatalı yanıt vermesine neden olabilir. Örneğin, sürekli yüksek toprak nemi değerleri göndererek sulama sisteminizin hiç çalışmamasına ve bitkilerinizin susuzluktan ölmesine yol açabilirler
* Yetkisiz kullanıcılar, kişisel veya iş açısından kritik veriler de dahil olmak üzere IoT cihazlarındaki verileri okuyabilir
* Bilgisayar korsanları, cihaza veya bağlı donanıma zarar verebilecek biçimde bir cihazı kontrol etmek için komutlar gönderebilir
* Bilgisayar korsanları bir IoT cihazına bağlanarak özel sistemlere erişmek üzere başka ağlara ulaşabilir
* Kötü niyetli kullanıcılar kişisel verilere erişip bunları şantaj için kullanabilir

Bunlar gerçek dünyada karşılaşılan durumlardır ve sürekli yaşanırlar. Önceki derslerde bazı örnekler verilmişti; işte birkaç örnek daha:

* 2018'de bilgisayar korsanları, verileri çalmak amacıyla bir kumarhanenin ağına erişmek için bir akvaryum termostatındaki açık WiFi erişim noktasını kullandı. [The Hacker News - İnternete bağlı akvaryum termometresi üzerinden kumarhaneye siber saldırı düzenlendi](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016'da Mirai Botnet, internet servis sağlayıcısı Dyn'e hizmet engelleme saldırısı düzenleyerek internetin büyük bölümünü devre dışı bıraktı. Bu botnet, varsayılan kullanıcı adlarını ve parolalarını kullanan DVR'lar ve kameralar gibi IoT cihazlarına bağlanmak için kötü amaçlı yazılımlar kullandı ve ardından saldırıyı başlattı. [The Guardian - Uzmanlara göre interneti aksatan DDoS saldırısı tarihin en büyüğüydü](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys'un CloudPets bağlantılı oyuncaklarının kullanıcılarına ait bir veritabanı internette herkese açık durumdaydı. [Troy Hunt - Bağlantılı CloudPets oyuncak ayılarındaki veriler sızdırıldı ve fidye karşılığında tutuldu; çocukların sesli mesajları açığa çıktı](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava, yanınızdan geçerek koşan kişileri etiketleyip rotalarını gösterdi ve böylece yabancıların nerede yaşadığınızı anlamasını sağladı. [Kim Komndo - Fitness uygulaması bir yabancıyı doğrudan evinize yönlendirebilir — bu ayarı değiştirin](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Araştırma yapın: IoT saldırıları ve IoT verilerinin ihlalleriyle ilgili, özellikle internete bağlı diş fırçaları veya tartılar gibi kişisel eşyaları içeren başka örnekler arayın. Bu saldırıların mağdurlar veya müşteriler üzerindeki etkilerini düşünün.

> 💁 Güvenlik çok kapsamlı bir konudur ve bu derste cihazınızı buluta bağlamanın yalnızca bazı temel noktalarına değinilecektir. Ele alınmayacak diğer konular arasında aktarım sırasında verilerdeki değişikliklerin izlenmesi, cihazlara doğrudan siber saldırı düzenlenmesi ve cihaz yapılandırmalarındaki değişiklikler yer alır. IoT saldırıları öylesine büyük bir tehdit ki [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) gibi araçlar geliştirilmiştir. Bu araçlar, bilgisayarınızda bulunabilecek virüsten koruma ve güvenlik araçlarına benzer; ancak küçük ve düşük güçlü IoT cihazları için tasarlanmışlardır.

## Kriptografi

Bir cihaz bir IoT hizmetine bağlandığında kendini tanıtmak için bir kimlik kullanır. Sorun şu ki bu kimlik kopyalanabilir; bir bilgisayar korsanı, gerçek bir cihazla aynı kimliği kullanan ancak sahte veriler gönderen kötü amaçlı bir cihaz kurabilir.

![Geçerli ve kötü amaçlı cihazlar telemetri göndermek için aynı kimliği kullanabilir](../../../../../translated_images/tr/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Bunun çözümü, gönderilen verileri, yalnızca cihazın ve bulutun bildiği bir değer kullanarak *şifrelenmiş*, bir biçime dönüştürmektir. Bu sürece *şifreleme*.

![denir ve verileri şifrelemek için kullanılan değere de bir şifreleme anahtarı denir.](../../../../../translated_images/tr/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Şifreleme kullanılırsa yalnızca şifrelenmiş iletiler kabul edilir, diğerleri reddedilir. *Bulut hizmeti daha sonra,*, şifre çözme *denen bir işlemle verileri yeniden okunabilir biçime dönüştürebilir; bu işlemde aynı şifreleme anahtarı ya da bir*. şifre çözme anahtarı kullanılır. Şifrelenmiş ileti anahtarla çözülemezse cihaz saldırıya uğramıştır ve ileti reddedilir.

Şifreleme ve şifre çözme işlemlerini gerçekleştirme tekniğine *kriptografi*.

### denir.

İlk kriptografi türleri, 3.500 yıl öncesine dayanan yerine koyma şifreleriydi. Yerine koyma şifrelerinde bir harf başka bir harfle değiştirilir. Örneğin, [Sezar şifresi](https://wikipedia.org/wiki/Caesar_cipher) alfabedeki harfleri belirli miktarda kaydırır; şifrelenmiş iletinin yalnızca göndereni ve hedeflenen alıcısı harflerin kaç sıra kaydırılacağını bilir.

Vigenère şifresi [bu yöntemi bir adım ileri taşıyarak metni şifrelemek için sözcükler kullandı; böylece özgün metindeki her harf, her zaman aynı sayıda harf kaydırılmak yerine farklı miktarda kaydırıldı.](https://wikipedia.org/wiki/Vigenère_cipher) Kriptografi; antik Mezopotamya'da çömlek sırlarına ait bir tarifi korumak, Hindistan'da gizli aşk notları yazmak veya eski Mısır büyü sözlerini gizli tutmak gibi çok çeşitli amaçlarla kullanılmıştır.

Modern kriptografi

### Modern kriptografi çok daha gelişmiştir ve kırılması ilk yöntemlere kıyasla daha zordur. Modern kriptografi, verileri şifrelemek için karmaşık matematikten yararlanır ve kaba kuvvet saldırılarını olanaksız kılacak kadar çok sayıda olası anahtar kullanır.

Kriptografi, güvenli iletişim için pek çok farklı şekilde kullanılır. Bu sayfayı GitHub'da okuyorsanız web sitesi adresinin şu şekilde başladığını fark etmiş olabilirsiniz:

HTTPS *Bu, tarayıcınız ile GitHub'ın web sunucuları arasındaki iletişimin şifrelendiği anlamına gelir. Birisi tarayıcınız ile GitHub arasında aktarılan internet trafiğini okuyabilseydi bile veriler şifrelenmiş olduğundan onları okuyamazdı. Bilgisayarınız sabit diskinizdeki tüm verileri şifreliyor olabilir; böylece biri diskinizi çalsa bile parolanız olmadan verilerinizi okuyamaz.*, 🎓 HTTPS, HyperText Transfer Protocol

> Secure **(Güvenli) ifadesinin kısaltmasıdır.**

Ne yazık ki her şey güvenli değildir. Bazı cihazların hiç güvenliği yoktur; bazıları kırılması kolay anahtarlarla korunur; hatta bazen aynı türdeki tüm cihazlarda aynı anahtar kullanılır. WiFi veya Bluetooth üzerinden bağlanmak için çok mahrem IoT cihazlarının tümünde aynı parolanın kullanıldığına ilişkin haberler vardır. Kendi cihazınıza bağlanabiliyorsanız başka birinin cihazına da bağlanabilirsiniz. Bağlandıktan sonra çok özel verilere erişebilir veya o kişinin cihazını kontrol edebilirsiniz.

> 💁 Modern kriptografinin karmaşıklığına ve şifrelemenin kırılmasının milyarlarca yıl sürebileceği iddialarına rağmen, kuantum hesaplamadaki gelişmeler bilinen tüm şifreleme yöntemlerinin çok kısa sürede kırılabilmesi olasılığını doğurmuştur!

### Simetrik ve asimetrik anahtarlar

Şifreleme iki türde olur: simetrik ve asimetrik.

**Simetrik** şifrelemede verileri şifrelemek ve şifresini çözmek için aynı anahtar kullanılır. Hem gönderenin hem de alıcının aynı anahtarı bilmesi gerekir. Anahtarın bir şekilde paylaşılması gerektiğinden bu, en az güvenli türdür. Gönderenin bir alıcıya şifrelenmiş ileti göndermesi için önce anahtarı alıcıya göndermesi gerekebilir.

![Simetrik anahtarlı şifrelemede iletiyi şifrelemek ve şifresini çözmek için aynı anahtar kullanılır](../../../../../translated_images/tr/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Anahtar aktarım sırasında çalınırsa veya gönderen ya da alıcı saldırıya uğrayıp anahtar ele geçirilirse şifreleme kırılabilir.

![Simetrik anahtarlı şifreleme yalnızca bilgisayar korsanı anahtarı ele geçiremezse güvenlidir; ele geçirirse iletiyi durdurup şifresini çözebilir](../../../../../translated_images/tr/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asimetrik** şifrelemede, genel/ve özel anahtar çifti olarak adlandırılan iki anahtar kullanılır. Genel anahtar iletiyi şifrelemek için kullanılır ancak şifresini çözmek için kullanılamaz; özel anahtar ise iletinin şifresini çözmek için kullanılır ancak iletiyi şifrelemek için kullanılamaz.

![Asimetrik şifrelemede şifreleme ve şifre çözme için farklı anahtarlar kullanılır. İletiyi gönderecek kişilere şifreleme anahtarı gönderilir; böylece iletiyi alıcıya göndermeden önce şifreleyebilirler](../../../../../translated_images/tr/send-message-asymmetric.7abe327c62615b8c.webp)

Alıcı genel anahtarını paylaşır, gönderen de iletiyi şifrelemek için bu anahtarı kullanır. İleti gönderildikten sonra alıcı, özel anahtarıyla iletinin şifresini çözer. Özel anahtar alıcı tarafından gizli tutulduğu ve hiçbir zaman paylaşılmadığı için asimetrik şifreleme daha güvenlidir. Genel anahtarı herkes kullanabilir; çünkü bu anahtar yalnızca iletileri şifrelemek için kullanılabilir.

Simetrik şifreleme asimetrik şifrelemeden hızlıdır; asimetrik şifreleme ise daha güvenlidir. Bazı sistemler her ikisini de kullanır: simetrik anahtarı şifreleyip paylaşmak için asimetrik şifreleme kullanır, ardından tüm verileri şifrelemek için simetrik anahtardan yararlanır. Böylece simetrik anahtarın gönderen ile alıcı arasında paylaşılması daha güvenli, verilerin şifrelenip şifresinin çözülmesi ise daha hızlı olur.

## IoT cihazlarınızın güvenliğini sağlayın

IoT cihazlarının güvenliği simetrik veya asimetrik şifrelemeyle sağlanabilir. Simetrik şifreleme daha kolaydır ancak daha az güvenlidir.

### Simetrik anahtarlar

IoT cihazınızı IoT Hub ile etkileşim kuracak şekilde ayarlarken bir bağlantı dizesi kullandınız. Örnek bir bağlantı dizesi:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Bu bağlantı dizesi, noktalı virgüllerle ayrılmış üç bölümden oluşur ve her bölüm bir anahtar ile bir değerden oluşur:

| Anahtar | Değer | Açıklama |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | IoT Hub'ın URL'si |
| DeviceId | `soil-moisture-sensor` | Cihazın benzersiz kimliği |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Cihazın ve IoT Hub'ın bildiği simetrik bir anahtar |

Bu bağlantı dizesinin son bölümü olan `SharedAccessKey`, hem cihazın hem de IoT Hub'ın bildiği simetrik anahtardır. Bu anahtar cihazdan buluta veya buluttan cihaza hiçbir zaman gönderilmez. Bunun yerine gönderilen ya da alınan verileri şifrelemek için kullanılır.

✅ Bir deney yapın. IoT cihazınızı bağlarken bağlantı dizesinin `SharedAccessKey` bölümünü değiştirirseniz ne olacağını düşünüyorsunuz? Deneyin.

Cihaz ilk kez bağlanmayı denediğinde paylaşılan erişim imzası (SAS) belirteci gönderir. Bu belirteç IoT Hub'ın URL'sini, erişim imzasının sona ereceği zaman damgasını (genellikle o andan itibaren 1 gün sonrasını)ve bir imzayı içerir. Bu imza, bağlantı dizesindeki paylaşılan erişim anahtarıyla şifrelenmiş URL ve sona erme zamanından oluşur.

IoT Hub bu imzayı paylaşılan erişim anahtarıyla çözer ve çözülen değer URL ile sona erme zamanıyla eşleşirse cihazın bağlanmasına izin verir. Ayrıca kötü amaçlı bir cihazın gerçek bir cihaza ait SAS belirtecini ele geçirip kullanmasını önlemek için geçerli zamanın sona erme zamanından önce olduğunu doğrular.

Bu, gönderenin doğru cihaz olduğunu doğrulamanın zarif bir yoludur. Bilinen bazı verileri hem şifresi çözülmüş hem de şifrelenmiş biçimde göndererek sunucu, şifrelenmiş verilerin şifresini çözdüğünde elde ettiği sonucun gönderilen şifresi çözülmüş sürümle eşleştiğinden emin olarak cihazı doğrulayabilir. Eşleşiyorsa gönderenle alıcı aynı simetrik şifreleme anahtarına sahiptir.

> 💁 Sona erme zamanı nedeniyle IoT cihazınızın doğru zamanı bilmesi gerekir; bu zaman genellikle bir [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) sunucusundan okunur. Zaman doğru değilse bağlantı başarısız olur.

Bağlantı kurulduktan sonra cihazdan IoT Hub'a veya IoT Hub'dan cihaza gönderilen tüm veriler paylaşılan erişim anahtarıyla şifrelenir.

✅ Birden fazla cihaz aynı bağlantı dizesini paylaşırsa ne olacağını düşünüyorsunuz?

> 💁 Bu anahtarı kodda saklamak kötü bir güvenlik uygulamasıdır. Bir bilgisayar korsanı kaynak kodunuzu ele geçirirse anahtarınızı da elde edebilir. Ayrıca kodu yayımlarken işler zorlaşır; her cihaz için güncellenmiş bir anahtarla yeniden derleme yapmanız gerekir. Bu anahtarı, IoT cihazındaki şifrelenmiş değerleri saklayan ve kodunuzun okuyabildiği bir çip olan donanım güvenlik modülünden yüklemek daha iyidir.
>
> IoT öğrenirken, önceki bir derste yaptığınız gibi anahtarı koda eklemek çoğu zaman daha kolaydır; ancak bu anahtarın herkese açık kaynak kodu denetimine gönderilmediğinden emin olmalısınız.

Cihazların 2 anahtarı ve bunlara karşılık gelen 2 bağlantı dizesi vardır. Bu, anahtarları döndürmenize, yani ilk anahtar ele geçirilirse diğerine geçmenize ve ilk anahtarı yeniden oluşturmanıza olanak tanır.

### X.509 sertifikaları

Açık/özel anahtar çiftiyle asimetrik şifreleme kullanırken, size veri göndermek isteyen herkese açık anahtarınızı vermeniz gerekir. Sorun şu: anahtarınızı alan kişinin bunun gerçekten sizin açık anahtarınız olduğundan, başka birinin sizi taklit etmediğinden nasıl emin olabilirsiniz? Bir anahtar vermek yerine, açık anahtarınızı X.509 sertifikası adı verilen ve güvenilir bir üçüncü tarafça doğrulanmış bir sertifikanın içinde sunabilirsiniz.

X.509 sertifikaları, açık/özel anahtar çiftinin açık anahtar bölümünü içeren dijital belgelerdir. Genellikle [Sertifika yetkilileri](https://wikipedia.org/wiki/Certificate_authority) (CA'ler)olarak adlandırılan bir dizi güvenilir kuruluştan biri tarafından verilir ve anahtarın geçerli olduğunu ve sizden geldiğini belirtmek için CA tarafından dijital olarak imzalanır. Sertifikaya ve açık anahtarın, sertifikada belirtildiği kişiden geldiğine güvenirsiniz; tıpkı pasaportu veya ehliyeti düzenleyen ülkeye güvendiğiniz için bunlara güvenmeniz gibi. Sertifikalar ücretlidir; bu nedenle test amacıyla kendiniz tarafından imzalanan bir sertifika da oluşturabilirsiniz; buna 'kendinden imzalı' denir.

> 💁 Üretim sürümünde asla kendinden imzalı bir sertifika kullanmamalısınız.

Bu sertifikalarda açık anahtarın kime ait olduğu, sertifikayı veren CA'nın ayrıntıları, ne kadar süreyle geçerli olduğu ve açık anahtarın kendisi dahil birçok alan bulunur. Bir sertifikayı kullanmadan önce, ilk CA tarafından imzalandığını doğrulayarak kontrol etmek iyi bir uygulamadır.

✅ Sertifikadaki alanların tam listesini şu belgede okuyabilirsiniz: [Microsoft'un X.509 Açık Anahtar Sertifikalarını Anlama öğreticisi](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

X.509 sertifikaları kullanıldığında, hem gönderenin hem de alıcının kendi açık ve özel anahtarları olur; ayrıca her ikisinin de açık anahtarı içeren X.509 sertifikaları bulunur. Daha sonra X.509 sertifikalarını bir şekilde birbirleriyle değiş tokuş ederler; gönderdikleri verileri şifrelemek için birbirlerinin açık anahtarlarını, aldıkları verileri çözmek içinse kendi özel anahtarlarını kullanırlar.

![Açık anahtarı paylaşmak yerine bir sertifika paylaşabilirsiniz. Sertifikayı kullanan kişi, imzalayan sertifika yetkilisine danışarak sertifikanın sizden geldiğini doğrulayabilir.](../../../../../translated_images/tr/send-message-certificate.9cc576ac1e46b76e.webp)

X.509 sertifikalarını kullanmanın en büyük avantajlarından biri, cihazlar arasında paylaşılabilmeleridir. Bir sertifika oluşturup IoT Hub'a yükleyebilir ve bunu tüm cihazlarınız için kullanabilirsiniz. Böylece her cihazın yalnızca IoT Hub'dan aldığı iletileri çözmek için özel anahtarı bilmesi gerekir.

Cihazınızın IoT Hub'a gönderdiği iletileri şifrelemek için kullandığı sertifika Microsoft tarafından yayımlanır. Bu, birçok Azure hizmetinin kullandığı sertifikanın aynısıdır ve bazen SDK'lara yerleşik olarak gelir

> 💁 Unutmayın, açık anahtar tam da adından anlaşılacağı gibi açıktır. Azure açık anahtarı yalnızca Azure'a gönderilen verileri şifrelemek için kullanılabilir, şifrelerini çözmek için kullanılamaz; bu nedenle kaynak kodu da dahil olmak üzere her yerde paylaşılabilir. Örneğin, bunu şu yerde görebilirsiniz: [Azure IoT C SDK kaynak kodu](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ X.509 sertifikalarıyla ilgili pek çok teknik terim vardır. Karşılaşabileceğiniz bazı terimlerin tanımlarını şu belgede okuyabilirsiniz: [X.509 sertifika terimleri için herkesin anlayabileceği bir kılavuz](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## X.509 sertifikası oluşturma ve kullanma

X.509 sertifikası oluşturma adımları şunlardır:

1. Açık/özel anahtar çifti oluşturun. Açık/özel anahtar çifti oluşturmak için en yaygın kullanılan algoritmalardan birinin adı [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA'dır).

1. İlişkili verilerle birlikte açık anahtarı, bir CA tarafından imzalanması veya kendinden imzalanması için gönderin

Azure CLI'da, IoT Hub'da yeni bir cihaz kimliği oluşturan ve açık/özel anahtar çiftini ve kendinden imzalı sertifikayı otomatik olarak oluşturan komutlar bulunur.

> 💁 Adımları Azure CLI kullanmak yerine ayrıntılı olarak görmek isterseniz, bunları şu belgede bulabilirsiniz: [Microsoft IoT Hub belgelerindeki OpenSSL kullanarak kendinden imzalı sertifika oluşturma öğreticisi](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Görev - X.509 sertifikası kullanarak cihaz kimliği oluşturma

1. Yeni cihaz kimliğini kaydetmek ve anahtarları ve sertifikaları otomatik olarak oluşturmak için aşağıdaki komutu çalıştırın:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Şunu `<hub_name>` IoT Hub'ınız için kullandığınız adla değiştirin.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Görev - cihaz kodunuzda X.509 sertifikasını kullanma

IoT cihazınızı X.509 sertifikasını kullanarak buluta bağlamak için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-x509.md)

---

## 🚀 Meydan okuma

Kaynak Grupları ve IoT Hub'lar gibi Azure hizmetlerini oluşturmanın, yönetmenin ve silmenin birçok yolu vardır. Bunlardan biri [Azure Portalı](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) Azure hizmetlerinizi yönetmek için grafik kullanıcı arayüzü sunan web tabanlı bir arayüzdür.

Şuraya gidin: [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) ve portalı inceleyin. Portalı kullanarak bir IoT Hub oluşturup ardından silebilir misiniz, bir deneyin.

**İpucu** - portaldan hizmet oluştururken önceden bir Kaynak Grubu oluşturmanız gerekmez; hizmeti oluştururken bir tane oluşturabilirsiniz. İşiniz bittiğinde onu sildiğinizden emin olun!

Azure Portalı hakkında birçok belge, öğretici ve kılavuzu şu yerde bulabilirsiniz: [Azure portalı belgeleri](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Ders sonu sınavı

[Ders sonu sınavı](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Tekrar ve bireysel çalışma

* Şu sayfada kriptografinin tarihçesini okuyun: [Wikipedia'daki Kriptografinin tarihçesi sayfası](https://wikipedia.org/wiki/History_of_cryptography).
* Şu sayfada X.509 sertifikaları hakkında bilgi edinin: [Wikipedia'daki X.509 sayfası](https://wikipedia.org/wiki/X.509).

## Ödev

[Yeni bir IoT cihazı oluşturun](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->