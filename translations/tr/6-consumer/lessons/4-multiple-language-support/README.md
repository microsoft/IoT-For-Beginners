# Birden fazla dili destekleyin

![Bu dersin sketchnote özeti](../../../../../translated_images/tr/lesson-24.4246968ed058510a.webp)

> Sketchnote hazırlayan: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

Bu videoda Azure konuşma hizmetleri genel hatlarıyla ele alınıyor. Önceki derslerde gördüğümüz konuşmayı metne ve metni konuşmaya dönüştürmenin yanı sıra bu derste işlenen konuşmayı çevirme konusu da anlatılıyor:

[![Microsoft Build 2020'de Python ile birkaç satır kod kullanarak konuşmayı tanıma](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

## Ders öncesi test

[Ders öncesi test](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Giriş

Son 3 derste yapay zekâ destekli konuşmayı metne dönüştürmeyi, dili anlamayı ve metni konuşmaya dönüştürmeyi öğrendiniz. Yapay zekânın yardımcı olabileceği insan iletişiminin bir başka alanı da dil çevirisidir: İngilizceden Fransızcaya gibi bir dilden başka bir dile çeviri.

Bu derste, akıllı zamanlayıcınızın kullanıcılarla birden fazla dilde etkileşim kurmasını sağlayan metin çevirisi için yapay zekâyı kullanmayı öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Metin çevirisi](#translate-text)
* [Çeviri hizmetleri](#translation-services)
* [Çevirmen kaynağı oluşturma](#create-a-translator-resource)
* [Çevirilerle uygulamalarda birden fazla dili destekleme](#support-multiple-languages-in-applications-with-translations)
* [Yapay zekâ hizmeti kullanarak metin çevirme](#translate-text-using-an-ai-service)

> 🗑 Bu proje kapsamındaki son ders bu olduğundan, dersi ve ödevi tamamladıktan sonra bulut hizmetlerinizi temizlemeyi unutmayın. Ödevi tamamlamak için bu hizmetlere ihtiyacınız olacak; bu nedenle önce ödevi bitirdiğinizden emin olun.
>
> Gerekirse bunun nasıl yapılacağına ilişkin yönergeler için [projenizi temizleme kılavuzuna](../../../clean-up.md) bakın.

## Metin çevirisi

Metin çevirisi, 70 yılı aşkın süredir üzerinde araştırma yapılan bir bilgisayar bilimi problemidir. Yapay zekâdaki ve bilgi işlem gücündeki gelişmeler sayesinde ancak şimdi, insan çevirmenler kadar iyi olma noktasına yaklaşmıştır.

> 💁 Kökenleri çok daha eskilere, [Al-Kindi'ye](https://wikipedia.org/wiki/Al-Kindi)kadar uzanır. Al-Kindi, dil çevirisi için teknikler geliştiren 9. yüzyıldan bir Arap kriptografıdır.

### Makine çevirisi

Metin çevirisi, Makine Çevirisi (MT)olarak bilinen ve farklı dil çiftleri arasında çeviri yapabilen bir teknoloji olarak başladı. MT, bir dildeki sözcükleri başka bir dildeki sözcüklerle değiştirerek çalışır; basit sözcüğü sözcüğüne çevirinin anlamlı olmadığı durumlarda ifadeleri veya cümle bölümlerini doğru şekilde çevirmek için ek teknikler kullanır.

> 🎓 Çevirmenler bir dilden başka bir dile çeviri yapmayı desteklediğinde, bunlara *dil çiftleri*. denir. Farklı araçlar farklı dil çiftlerini destekler ve bu destek her zaman eksiksiz olmayabilir. Örneğin bir çevirmen, İngilizce-İspanyolca ve İspanyolca-İtalyanca dil çiftlerini destekleyebilir ancak İngilizce-İtalyanca dil çiftini desteklemeyebilir.

Örneğin, İngilizce "Hello world" ifadesi Fransızcaya, "Hello" için "Bonjour" ve "world" için "le monde" sözcükleri kullanılarak çevrilebilir. Böylece doğru çeviri olan "Bonjour le monde" elde edilir.

Farklı diller aynı şeyi farklı şekillerde ifade ettiğinde sözcükleri değiştirmek işe yaramaz. Örneğin, İngilizce "My name is Jim" cümlesi Fransızcada "Je m'appelle Jim" olarak çevrilir; kelimesi kelimesine anlamı "Kendime Jim derim"dir. "Je", Fransızcada "I" anlamına gelir; "moi" ise "me" demektir, ancak fiille birleştirilir çünkü fiil sesli harfle başlar ve bu nedenle "m'" olur. "Appelle", "çağırmak" demektir; "Jim" bir sözcük değil, isim olduğu için çevrilmez. Sözcük sırası da sorun yaratır: "Je m'appelle Jim" ifadesini basitçe sözcükleri değiştirerek çevirmek, İngilizcedekinden farklı bir sözcük sırasıyla "Ben kendim Jim çağırırım" sonucunu verir.

> 💁 Bazı sözcükler hiçbir zaman çevrilmez; beni tanıtmak için hangi dil kullanılırsa kullanılsın, adım Jim'dir. Farklı alfabeler kullanan veya farklı sesler için farklı harfler kullanan dillere çeviri yapılırken sözcükler *harf çevrimine tabi tutulabilir*, yani sözcüğün sesini aynı şekilde verecek uygun harfler veya karakterler seçilebilir.

Deyimler de çeviri açısından sorun yaratır. Bunlar, sözcüklerin doğrudan yorumlanmasından farklı, herkesçe bilinen bir anlama sahip ifadelerdir. Örneğin İngilizcedeki "I've got ants in my pants" deyimi kelimesi kelimesine kıyafetinizde karıncalar olduğu anlamına gelmez; huzursuz olduğunuzu ifade eder. Bunu Almancaya çevirirseniz dinleyicinin kafasını karıştırırsınız; çünkü Almanca karşılığı "Altımda yaban arıları var" anlamına gelir.

> 💁 Farklı yerel kullanım biçimleri de işleri karmaşıklaştırır. "Ants in your pants" deyiminde, Amerikan İngilizcesinde "pants" dış giyim anlamına gelirken Britanya İngilizcesinde iç çamaşırı anlamına gelir.

✅ Birden fazla dil konuşuyorsanız, doğrudan çevrilemeyen bazı ifadeler düşünün

Makine çevirisi sistemleri, belirli ifadelerin ve deyimlerin nasıl çevrileceğini açıklayan geniş kural veritabanlarına ve olası seçenekler arasından uygun çevirileri seçmek için istatistiksel yöntemlere dayanır. Bu istatistiksel yöntemler, en olası çeviriyi seçmek amacıyla insanlar tarafından birden fazla dile çevrilmiş eserlerden oluşan devasa veritabanlarından yararlanır. Bu tekniğe *istatistiksel makine çevirisi*. denir. Bu yöntemlerin bir kısmı, dilin ara temsillerini kullanır. Böylece bir dil önce ara dile, ardından bu ara dilden başka bir dile çevrilebilir. Bu sayede daha fazla dil eklemek için her dile ayrı ayrı çeviri yapmak yerine, ara dile ve ara dilden çeviri eklemek yeterlidir.

### Sinir ağıyla çeviri

Sinir ağıyla çeviri, genellikle tüm cümleleri tek bir model kullanarak çevirmek için yapay zekânın gücünden yararlanır. Bu modeller; web sayfaları, kitaplar ve Birleşmiş Milletler belgeleri gibi insanlar tarafından çevrilmiş büyük veri kümeleriyle eğitilir.

Sinir ağıyla çeviri modelleri, devasa ifade ve deyim veritabanlarına ihtiyaç duymadıklarından genellikle makine çevirisi modellerinden daha küçüktür. Çeviri sunan modern yapay zekâ hizmetleri çoğu zaman birden fazla tekniği bir arada kullanır; istatistiksel makine çevirisiyle sinir ağıyla çeviriyi harmanlar.

Hiçbir dil çifti için bire bir çeviri yoktur. Farklı çeviri modelleri, modeli eğitmek için kullanılan verilere bağlı olarak biraz farklı sonuçlar üretir. Çeviriler her zaman simetrik değildir; yani bir cümleyi bir dilden başka bir dile çevirip ardından ilk dile geri çevirdiğinizde, sonuçta biraz farklı bir cümle görebilirsiniz.

✅ Şu çevrimiçi çeviri araçlarını deneyin: [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com)veya Apple çeviri uygulaması. Birkaç cümlenin çevrilmiş hâllerini karşılaştırın. Ayrıca önce bir araçla çevirip ardından başka bir araçla tekrar çevirmeyi deneyin.

## Çeviri hizmetleri

Uygulamalarınızdan konuşma ve metin çevirmek için kullanabileceğiniz çeşitli yapay zekâ hizmetleri vardır.

### Cognitive Services Konuşma hizmeti

![Konuşma hizmetinin logosu](../../../../../translated_images/tr/azure-speech-logo.a1f08c4befb0159f.webp)

Son birkaç derste kullandığınız Konuşma hizmeti, konuşma tanıma için çeviri özellikleri sunar. Konuşmayı tanıdığınızda yalnızca konuşmanın aynı dildeki metnini değil, başka dillerdeki metnini de isteyebilirsiniz.

> 💁 Bu özellik yalnızca Konuşma SDK'sında kullanılabilir; REST API'de yerleşik çeviri desteği yoktur.

### Cognitive Services Çevirmen hizmeti

![Çevirmen hizmetinin logosu](../../../../../translated_images/tr/azure-translator-logo.c6ed3a4a433edfd2.webp)

Çevirmen hizmeti, metni bir dilden bir veya daha fazla hedef dile çevirebilen, özel bir çeviri hizmetidir. Çeviriye ek olarak, küfürleri maskeleme de dahil olmak üzere çok çeşitli ek özellikleri destekler. Ayrıca belirli bir sözcük veya cümle için özel bir çeviri belirlemenize, çevrilmesini istemediğiniz terimleri işlemenize veya belirli ve bilinen bir çeviriyi kullanmanıza olanak tanır.

Örneğin, tek kartlı bilgisayarı kastederek "I have a Raspberry Pi" cümlesini Fransızca gibi başka bir dile çevirirken "Raspberry Pi" adını olduğu gibi korumak ve çevirmemek istersiniz. Böylece "J’ai une pi aux framboises" yerine "J’ai un Raspberry Pi" elde edilir.

## Çevirmen kaynağı oluşturma

Bu ders için bir Çevirmen kaynağına ihtiyacınız olacak. Metin çevirmek için REST API'sini kullanacaksınız.

### Görev - çevirmen kaynağı oluşturma

1. Terminalinizden veya komut isteminizden, aşağıdaki komutu çalıştırarak `smart-timer` kaynak grubunuzda bir çevirmen kaynağı oluşturun.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Şunun yerine `<location>` Kaynak Grubunu oluştururken kullandığınız konumu yazın.

1. Çevirmen hizmetinin anahtarını alın:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Anahtarlardan birinin kopyasını alın.

## Çevirilerle uygulamalarda birden fazla dili destekleme

İdeal bir dünyada uygulamanız, konuşmayı dinlemekten dili anlamaya ve konuşarak yanıt vermeye kadar mümkün olduğunca çok dili anlayabilmelidir. Bu çok fazla çalışma gerektirir; bu nedenle çeviri hizmetleri, uygulamanızı kullanıma sunma sürecini hızlandırabilir.

![Japoncayı İngilizceye çeviren, İngilizce işleyen ve ardından tekrar Japoncaya çeviren akıllı zamanlayıcı mimarisi](../../../../../translated_images/tr/translated-smart-timer.08ac20057fdc5c37.webp)

Uçtan uca İngilizce kullanan, İngilizce konuşmayı anlayıp metne dönüştüren, dili İngilizce işleyen, İngilizce yanıtlar oluşturup İngilizce konuşmayla yanıt veren bir akıllı zamanlayıcı geliştirdiğinizi düşünün. Japonca desteği eklemek isterseniz, Japonca konuşmayı İngilizce metne çevirerek başlayabilir, uygulamanın temelini olduğu gibi bırakabilir ve yanıt metnini seslendirmeden önce Japoncaya çevirebilirsiniz. Böylece Japonca desteğini hızla ekleyebilir, daha sonra da uçtan uca Japonca desteği sunacak şekilde genişletebilirsiniz.

> 💁 Makine çevirisine güvenmenin dezavantajı, farklı dillerin ve kültürlerin aynı şeyleri farklı şekillerde ifade etmesidir; bu nedenle çeviri beklediğiniz ifadeyle örtüşmeyebilir.

Makine çevirisi, kullanıcı tarafından oluşturulan içeriği oluşturulurken çevirebilen uygulama ve cihazlar için de yeni olanaklar sunar. Bilim kurgu eserlerinde sık sık, uzaylı dillerini çevirebilen ve (genellikle) Amerikan İngilizcesine çeviri yapan "evrensel çevirmenler" adlı cihazlar yer alır. Uzaylı kısmını göz ardı ederseniz bu cihazlar bilim kurgudan çok bilimsel gerçeklere yakındır. Konuşma ve çeviri hizmetlerini bir arada kullanarak konuşmayı ve yazılı metni gerçek zamanlı çevirebilen uygulama ve cihazlar şimdiden mevcuttur.

Buna örnek olarak, bu videoda gösterilen [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) cep telefonu uygulaması verilebilir:

[![Microsoft Translator canlı çeviri özelliği iş başında](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

Özellikle seyahat ederken veya dilini bilmediğiniz kişilerle etkileşim kurarken böyle bir cihazın elinizin altında olduğunu düşünün. Havalimanlarında veya hastanelerde otomatik çeviri cihazlarının bulunması, erişilebilirliği büyük ölçüde artırırdı.

✅ Biraz araştırma yapın: Ticari olarak satılan çeviri IoT cihazları var mı? Akıllı cihazların içine yerleşik çeviri özellikleri ne durumda?

> 👽 Uzaylılarla konuşmamızı sağlayan gerçek evrensel çevirmenler olmasa da [Microsoft Translator Klingon dilini destekliyor](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Yapay zekâ hizmeti kullanarak metin çevirme

Akıllı zamanlayıcınıza bu çeviri özelliğini eklemek için bir yapay zekâ hizmeti kullanabilirsiniz.

### Görev - yapay zekâ hizmeti kullanarak metin çevirme

IoT cihazınızda metin çevirisini gerçekleştirmek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-translate-speech.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-translate-speech.md)

---

## 🚀 Meydan okuma

Akıllı cihazların ötesinde, makine çevirisi diğer IoT uygulamalarına nasıl fayda sağlayabilir? Çevirilerin yalnızca konuşulan sözcüklerde değil, metinde de yardımcı olabileceği farklı yollar düşünün.

## Ders sonrası test

[Ders sonrası test](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Gözden geçirme ve bireysel çalışma

* Makine çevirisi hakkında daha fazla bilgi için [Vikipedi'deki makine çevirisi sayfasını](https://wikipedia.org/wiki/Machine_translation)
* sinir ağıyla makine çevirisi hakkında daha fazla bilgi için [Vikipedi'deki sinir ağıyla makine çevirisi sayfasını](https://wikipedia.org/wiki/Neural_machine_translation)
* Microsoft konuşma hizmetlerinin desteklediği dillerin listesini görmek için [Microsoft Docs'taki Konuşma hizmeti için dil ve ses desteği belgelerine](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Ödev

[Evrensel bir çevirmen oluşturma](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->