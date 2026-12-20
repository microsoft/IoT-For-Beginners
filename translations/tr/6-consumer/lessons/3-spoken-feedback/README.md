# Zamanlayıcı ayarlama ve sesli geri bildirim sağlama

![Bu dersin eskiz notu özeti](../../../../../translated_images/tr/lesson-23.f38483e1d4df4828.webp)

> Eskiz notu: [Nitya Narasimhan](https://github.com/nitya). Daha büyük bir sürümünü görmek için görsele tıklayın.

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Giriş

Akıllı asistanlar tek yönlü iletişim cihazları değildir. Onlarla konuşursunuz, onlar da yanıt verir:

"Alexa, 3 dakikalık bir zamanlayıcı ayarla"

"Tamam, zamanlayıcınız 3 dakikaya ayarlandı"

Son 2 derste, konuşmayı alıp metne dönüştürmeyi ve ardından bu metinden zamanlayıcı ayarlama isteğini çıkarmayı öğrendiniz. Bu derste, IoT cihazında zamanlayıcıyı ayarlamayı, kullanıcıya zamanlayıcısını doğrulayan sözlü bir yanıt vermeyi ve zamanlayıcı sona erdiğinde onu uyarmayı öğreneceksiniz.

Bu derste şunları ele alacağız:

* [Metinden konuşmaya](#text-to-speech)
* [Zamanlayıcıyı ayarlama](#set-the-timer)
* [Metni konuşmaya dönüştürme](#convert-text-to-speech)

## Metinden konuşmaya

Adından da anlaşılacağı gibi, metinden konuşmaya, metni söylenen sözcükleri içeren sese dönüştürme sürecidir. Temel ilke, metindeki sözcükleri bileşen seslerine ayırmak ((fonemler olarak bilinir))ve ardından bu sesler için önceden kaydedilmiş ya da yapay zekâ modelleri tarafından üretilmiş sesleri birleştirmektir.

![Tipik metinden konuşmaya sistemlerinin üç aşaması](../../../../../translated_images/tr/tts-overview.193843cf3f5ee09f.webp)

Metinden konuşmaya sistemlerinde genellikle 3 aşama bulunur:

* Metin analizi
* Dilbilimsel analiz
* Dalga biçimi oluşturma

### Metin analizi

Metin analizi, verilen metni alıp konuşma üretmek için kullanılabilecek sözcüklere dönüştürmeyi içerir. Örneğin, "Hello world" ifadesini dönüştürürseniz metin analizine gerek yoktur; iki sözcük doğrudan konuşmaya dönüştürülebilir. Ancak "1234" ifadesini dönüştürmeniz gerekirse, bağlama göre bu ifade "Bin iki yüz otuz dört" ya da "Bir, iki, üç, dört" sözcüklerine dönüştürülmelidir. "I have 1234 apples" için "Bin iki yüz otuz dört" kullanılır; ancak "The child counted 1234" için "Bir, iki, üç, dört" kullanılır.

Oluşturulan sözcükler yalnızca dile değil, o dilin yerel kullanımına da göre değişir. Örneğin, Amerikan İngilizcesinde 120 "One hundred twenty", Britanya İngilizcesinde ise yüzlerden sonra "and" kullanıldığı için "One hundred and twenty" olur.

✅ Metin analizi gerektiren başka örnekler arasında, inç sözcüğünün kısaltması olan "in" ve aziz ile cadde sözcüklerinin kısaltması olan "st" bulunur. Bağlam olmadan anlamı belirsiz olan sözcüklere kendi dilinizden başka örnekler düşünebilir misiniz?

Sözcükler belirlendikten sonra dilbilimsel analiz için gönderilir.

### Dilbilimsel analiz

Dilbilimsel analiz, sözcükleri fonemlerine ayırır. Fonemler yalnızca kullanılan harflere değil, sözcükteki diğer harflere de bağlıdır. Örneğin İngilizcede 'car' ve 'care' sözcüklerindeki 'a' sesi farklıdır. İngilizcede alfabedeki 26 harf için 44 farklı fonem vardır; bunlardan bazıları farklı harfler tarafından paylaşılır. Örneğin 'circle' ve 'serpent' sözcüklerinin başında aynı fonem kullanılır.

✅ Araştırma yapın: Dilinizdeki fonemler nelerdir?

Sözcükler fonemlere dönüştürüldükten sonra, tonlamayı destekleyecek ek verilere ihtiyaç duyulur. Bu veriler, bağlama göre tonu ya da süreyi ayarlar. Örneğin İngilizcede ses perdesini yükseltmek, bir cümleyi soruya dönüştürebilir; son sözcükte ses perdesinin yükselmesi, cümlenin soru olduğunu ima eder.

Örneğin, "You have an apple" cümlesi, elinizde bir elma olduğunu belirten bir ifadedir. Cümlenin sonunda, apple sözcüğünde ses perdesi yükselirse bu ifade, elmanız olup olmadığını soran "You have an apple?" sorusuna dönüşür. Dilbilimsel analiz, ses perdesini yükseltmeye karar vermek için cümlenin sonundaki soru işaretini kullanmalıdır.

Fonemler oluşturulduktan sonra ses çıkışını üretmek üzere dalga biçimi oluşturma aşamasına gönderilebilirler.

### Dalga biçimi oluşturma

İlk elektronik metinden konuşmaya sistemleri, her fonem için tek bir ses kaydı kullanıyordu; bunun sonucunda sesler son derece tekdüze ve robotik duyuluyordu. Dilbilimsel analiz fonemleri üretir, bunlar seslerden oluşan bir veri tabanından yüklenir ve ses oluşturmak için birleştirilirdi.

✅ Araştırma yapın: İlk konuşma sentezi sistemlerinden bazı ses kayıtlarını bulun. Bunları akıllı asistanlarda kullanılanlar gibi modern konuşma senteziyle karşılaştırın.

Daha modern dalga biçimi oluşturma yöntemlerinde, derin öğrenme kullanılarak oluşturulmuş ML modelleri (beyindeki nöronlara benzer şekilde çalışan çok büyük sinir ağları) kullanılarak insan sesinden ayırt edilemeyecek kadar doğal sesler üretilir.

> 💁 Bu ML modellerinden bazıları, gerçek insanlara benzer sesler üretmeleri için transfer öğrenmeyle yeniden eğitilebilir. Bu, sesi bir güvenlik sistemi olarak kullanmanın artık iyi bir fikir olmadığı anlamına gelir. Bankalar bunu giderek daha fazla denemektedir; ancak sesinizin birkaç dakikalık kaydına sahip olan herkes sizi taklit edebilir.

Bu büyük ML modelleri, üç adımın tümünü uçtan uca konuşma sentezleyicilerinde birleştirecek şekilde eğitiliyor.

## Zamanlayıcıyı ayarlama

Zamanlayıcıyı ayarlamak için IoT cihazınızın sunucusuz kod kullanarak oluşturduğunuz REST uç noktasını çağırması, ardından elde edilen saniye sayısını kullanarak zamanlayıcıyı ayarlaması gerekir.

### Görev - zamanlayıcı süresini almak için sunucusuz işlevi çağırma

IoT cihazınızdan REST uç noktasını çağırmak ve gereken süre için bir zamanlayıcı ayarlamak üzere ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Tek kartlı bilgisayar - Raspberry Pi/Sanal IoT cihazı](single-board-computer-set-timer.md)

## Metni konuşmaya dönüştürme

Konuşmayı metne dönüştürmek için kullandığınız konuşma hizmeti, metni yeniden konuşmaya dönüştürmek için de kullanılabilir. Ardından bu ses, IoT cihazınızdaki bir hoparlörden çalınabilir. Dönüştürülecek metin, gereken ses türüyle birlikte konuşma hizmetine gönderilir (örneğin örnekleme hızı)ve ses içeren ikili veri geri döndürülür.

Bu isteği gönderirken *Konuşma Sentezi Biçimlendirme Dili* (SSML)kullanırsınız. Bu, konuşma sentezi uygulamaları için XML tabanlı bir biçimlendirme dilidir. Yalnızca dönüştürülecek metni değil, metnin dilini ve kullanılacak sesi de tanımlar; ayrıca metindeki bazı sözcüklerin ya da tümünün hızını, ses düzeyini ve tonunu belirlemek için de kullanılabilir.

Örneğin, bu SSML, "Your 3 minute 5 second time has been set" metnini `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Çoğu metinden konuşmaya sisteminde farklı diller için, uygun aksanlara sahip birden fazla ses bulunur. Örneğin Britanya İngilizcesi aksanlı bir ses ve Yeni Zelanda İngilizcesi aksanlı bir ses vardır.

### Görev - metni konuşmaya dönüştürme

IoT cihazınızı kullanarak metni konuşmaya dönüştürmek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-text-to-speech.md)
* [Tek kartlı bilgisayar - sanal cihaz](virtual-device-text-to-speech.md)

---

## 🚀 Meydan okuma

SSML, belirli sözcükleri vurgulamak, duraklamalar eklemek ya da ses perdesini değiştirmek gibi yollarla sözcüklerin nasıl söylendiğini değiştirmenizi sağlar. IoT cihazınızdan farklı SSML örnekleri gönderip çıktıları karşılaştırarak bunlardan bazılarını deneyin. SSML hakkında ve sözcüklerin söyleniş biçimini nasıl değiştirebileceğiniz konusunda daha fazla bilgiyi şu kaynakta bulabilirsiniz: [Konuşma Sentezi Biçimlendirme Dili (SSML) World Wide Web Consortium'un 1.1 Sürüm belirtimi](https://www.w3.org/TR/speech-synthesis11/).

## Ders sonrası kısa sınav

[Ders sonrası kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Gözden Geçirme ve Kendi Kendine Çalışma

* Konuşma sentezi hakkında daha fazla bilgiyi şu sayfada okuyun: [Wikipedia'daki konuşma sentezi sayfası](https://wikipedia.org/wiki/Speech_synthesis)
* Suçluların konuşma sentezini para çalmak için nasıl kullandığı hakkında daha fazla bilgiyi şu haberde okuyun: [BBC News'te yayımlanan, sahte seslerin siber dolandırıcılara para çalmada nasıl yardımcı olduğunu anlatan haber](https://www.bbc.com/news/technology-48908736)
* Seslendirilmiş karakterlerin oyuncularının, seslerinin sentezlenmiş sürümlerinden kaynaklanan riskleri hakkında daha fazla bilgiyi şu makalede öğrenin: [Vice'ta yayımlanan, bu TikTok davasının yapay zekânın seslendirme sanatçılarına nasıl zarar verdiğini ortaya koyduğunu anlatan makale](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Ödev

[Zamanlayıcıyı iptal et](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->