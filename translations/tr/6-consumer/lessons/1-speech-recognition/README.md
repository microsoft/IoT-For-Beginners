# IoT cihazıyla konuşmayı tanıma

![Bu dersin sketchnote özeti](../../../../../translated_images/tr/lesson-21.e34de51354d6606f.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Daha büyük sürümünü görmek için görsele tıklayın.

Bu video, bu derste ele alınacak bir konu olan Azure konuşma hizmetine genel bir bakış sunuyor:

[![Microsoft Azure YouTube kanalından Bilişsel Hizmetler Konuşma kaynağınızı kullanmaya nasıl başlayacağınız](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Videoyu izlemek için yukarıdaki görsele tıklayın

## Ders öncesi kısa sınav

[Ders öncesi kısa sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Giriş

'Alexa, 12 dakikalık bir zamanlayıcı kur'

'Alexa, zamanlayıcının durumunu söyle'

'Alexa, brokoli buharda pişirmek için 8 dakikalık bir zamanlayıcı kur'

Akıllı cihazlar giderek daha yaygın hale geliyor. Bunlar yalnızca HomePod, Echo ve Google Home gibi akıllı hoparlörler değil; telefonlarımıza, saatlerimize, hatta ışık armatürlerimize ve termostatlarımıza da yerleşiyorlar.

> 💁 Evimde sesli asistanı olan en az 19 cihaz var ve bu yalnızca bildiklerim!

Sesle kontrol, hareket kabiliyeti sınırlı kişilerin cihazlarla etkileşim kurmasını sağlayarak erişilebilirliği artırır. Kolları olmadan doğmak gibi kalıcı bir engelden, kolların kırılması gibi geçici engellere ya da ellerin alışveriş poşetleriyle veya küçük çocuklarla dolu olmasına kadar, evlerimizi ellerimiz yerine sesimizle kontrol edebilmek erişim olanaklarını büyük ölçüde artırır. Bebeğin altını değiştirirken ve söz dinlemeyen bir yaramazla uğraşırken “Hey Siri, garaj kapımı kapat” diye seslenmek, hayatı küçük ama etkili bir şekilde kolaylaştırabilir.

Sesli asistanların en popüler kullanım alanlarından biri, özellikle mutfak zamanlayıcıları olmak üzere zamanlayıcı kurmaktır. Yalnızca sesinizi kullanarak birden fazla zamanlayıcı kurabilmek mutfakta çok işe yarar; hamur yoğurmayı, çorbayı karıştırmayı durdurmanız veya fiziksel bir zamanlayıcı kullanmak için ellerinizdeki mantı içini temizlemeniz gerekmez.

Bu derste IoT cihazlarına ses tanıma özelliği eklemeyi öğreneceksiniz. Mikrofonların sensör olarak nasıl çalıştığını, IoT cihazına bağlı bir mikrofondan sesin nasıl kaydedileceğini ve duyulanları metne dönüştürmek için yapay zekânın nasıl kullanılacağını öğreneceksiniz. Bu projenin geri kalanında, birden çok dilde sesinizi kullanarak zamanlayıcı kurabilen akıllı bir mutfak zamanlayıcısı geliştireceksiniz.

Bu derste şunları ele alacağız:

* [Mikrofonlar](#microphones)
* [IoT cihazınızdan ses kaydetme](#capture-audio-from-your-iot-device)
* [Konuşmadan metne](#speech-to-text)
* [Konuşmayı metne dönüştürme](#convert-speech-to-text)

## Mikrofonlar

Mikrofonlar, ses dalgalarını elektrik sinyallerine dönüştüren analog sensörlerdir. Havadaki titreşimler mikrofondaki bileşenlerin çok küçük miktarlarda hareket etmesine neden olur ve bunlar elektrik sinyallerinde küçük değişiklikler oluşturur. Bu değişiklikler daha sonra yükseltilerek elektrik çıkışı elde edilir.

### Mikrofon türleri

Mikrofonlar çeşitli türlerde bulunur:

* Dinamik — Dinamik mikrofonlarda, bir tel bobininin içinde hareket eden ve elektrik akımı oluşturan bir diyaframa bağlı mıknatıs bulunur. Bu, çoğu hoparlörün çalışma biçiminin tersidir: Hoparlörlerde elektrik akımı, tel bobininin içindeki mıknatısı hareket ettirir; mıknatıs da diyaframı hareket ettirerek ses oluşturur. Bu nedenle hoparlörler dinamik mikrofon, dinamik mikrofonlar da hoparlör olarak kullanılabilir. Kullanıcının aynı anda hem dinlemediği hem de konuşmadığı, sırayla dinleyip konuştuğu interkomlar gibi cihazlarda tek bir aygıt hem hoparlör hem mikrofon işlevi görebilir.

    Dinamik mikrofonların çalışması için güce ihtiyacı yoktur; elektrik sinyali tamamen mikrofonun kendisi tarafından oluşturulur.

    ![Shure SM58'e şarkı söyleyen Patti Smith (dinamik kardioid türü) mikrofon](../../../../../translated_images/tr/dynamic-mic.8babac890a2d80df.webp)

* Şerit — Şerit mikrofonlar dinamik mikrofonlara benzer; ancak diyafram yerine metal bir şerit kullanırlar. Bu şerit manyetik alan içinde hareket ederek elektrik akımı üretir. Dinamik mikrofonlar gibi şerit mikrofonların da çalışmak için güce ihtiyacı yoktur.

    ![Radyo mikrofonunun önünde duran Amerikalı oyuncu Edmund Lowe (şu ibareyle etiketlenmiş (NBC) Blue Network), elinde senaryo, 1942](../../../../../translated_images/tr/ribbon-mic.eacc8e092c7441ca.webp)

* Kondenser — Kondenser mikrofonlarda ince bir metal diyafram ve sabit bir metal arka plaka bulunur. Her ikisine de elektrik uygulanır ve diyafram titreştikçe plakalar arasındaki statik yük değişerek bir sinyal oluşturur. Kondenser mikrofonların çalışması için, adı *Fantome gücü*.

    ![AKG Acoustics tarafından üretilen C451B küçük diyaframlı kondenser mikrofon](../../../../../translated_images/tr/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS — Mikroelektromekanik sistem mikrofonları veya MEMS, bir çip üzerindeki mikrofonlardır. Silikon bir çipin üzerine aşındırılarak oluşturulmuş, basınca duyarlı bir diyaframları vardır ve kondenser mikrofonlara benzer şekilde çalışırlar. Bu mikrofonlar çok küçük olabilir ve devrelere entegre edilebilir.

    ![Devre kartı üzerindeki bir MEMS mikrofon](../../../../../translated_images/tr/mems-microphone.80574019e1f5e4d9.webp)

    Yukarıdaki görselde, şu ibareyle etiketlenmiş çip **LEFT** bir MEMS mikrofonudur ve genişliği bir milimetreden küçücük bir diyaframa sahiptir.

✅ Biraz araştırma yapın: Bilgisayarınızda, telefonunuzda, kulaklığınızda veya diğer cihazlarınızda hangi mikrofonlar var? Bunlar ne tür mikrofonlar?

### Dijital ses

Ses, çok ince ayrıntılı bilgi taşıyan analog bir sinyaldir. Bu sinyali dijitale dönüştürmek için sesin saniyede binlerce kez örneklenmesi gerekir.

> 🎓 Örnekleme, ses sinyalini o andaki hâlini temsil eden dijital bir değere dönüştürme işlemidir.

![Sabit aralıklarla alınmış ayrık noktaları gösteren bir sinyal çizgi grafiği](../../../../../translated_images/tr/sampling.6f4fadb3f2d9dfe7.webp)

Dijital ses, Darbe Kodu Modülasyonu veya PCM kullanılarak örneklenir. PCM'de sinyalin voltajı okunur ve tanımlı bir boyut kullanılarak bu voltaja en yakın ayrık değer seçilir.

> 💁 PCM'yi, sensörler için Darbe Genişliği Modülasyonu veya PWM gibi düşünebilirsiniz (PWM, daha önce [başlangıç projesinin 3. dersinde](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation))ele alınmıştı. PCM analog sinyali dijitale, PWM ise dijital sinyali analoğa dönüştürür.

Örneğin, çoğu müzik akışı hizmeti 16 bit veya 24 bit ses sunar. Bu, voltajı 16 bitlik ya da 24 bitlik bir tam sayıya sığacak bir değere dönüştürdükleri anlamına gelir. 16 bitlik ses, değeri -32.768 ile 32.767 arasında değişen bir sayıya sığdırır; 24 bitlik ses için aralık −8.388.608 ile 8.388.607 arasındadır. Bit sayısı arttıkça örnek, kulaklarımızın gerçekte duyduğuna daha çok yaklaşır.

> 💁 LoFi olarak da bilinen 8 bitlik sesi duymuş olabilirsiniz. Bu ses yalnızca 8 bit kullanılarak örneklenir; dolayısıyla değerler -128 ile 127 arasındadır. İlk bilgisayarların ses kapasitesi donanım kısıtlamaları nedeniyle 8 bit ile sınırlıydı; bu nedenle bu ses türüne eski video oyunlarında sıkça rastlanır.

Bu örnekler, KHz cinsinden ölçülen ve iyi tanımlanmış örnekleme hızlarıyla saniyede binlerce kez alınır (saniyede binlerce okuma). Müzik akışı hizmetleri çoğu ses için 48 KHz kullanır; ancak bazı “kayıpsız” seslerde 96 KHz, hatta 192 KHz'ye kadar çıkılır. Örnekleme hızı ne kadar yüksek olursa ses, belli bir noktaya kadar orijinaline o kadar yaklaşır. İnsanların 48 KHz'nin üzerindeki farkı anlayıp anlayamayacağı tartışmalıdır.

✅ Biraz araştırma yapın: Müzik akışı hizmeti kullanıyorsanız hangi örnekleme hızını ve boyutunu kullanıyor? CD kullanıyorsanız CD sesinin örnekleme hızı ve boyutu nedir?

Ses verileri için çeşitli biçimler vardır. Muhtemelen kalite kaybı olmadan boyutu küçültmek için sıkıştırılmış ses verileri olan mp3 dosyalarını duymuşsunuzdur. Sıkıştırılmamış ses çoğunlukla WAV dosyası olarak saklanır. Bu dosyada 44 baytlık üstbilgi bilgisinin ardından ham ses verileri bulunur. Üstbilgi, örnekleme hızı gibi bilgileri içerir ((örneğin, 16 KHz için 16000)) ve örnek boyutunu ((16 bit için 16))ve kanal sayısını. Üstbilginin ardından WAV dosyasında ham ses verileri bulunur.

> 🎓 Kanallar, sesi oluşturan farklı ses akışlarının sayısını ifade eder. Örneğin, sol ve sağ kanallı stereo seste 2 kanal bulunur. Ev sineması sistemlerindeki 7.1 surround seste ise 8 kanal vardır.

### Ses verisi boyutu

Ses verileri oldukça büyüktür. Örneğin, 16 KHz'de sıkıştırılmamış 16 bit ses kaydetmek (konuşmadan metne dönüştürme modeli için yeterince iyi bir hızdır), sesin her saniyesi için 32 KB veri gerektirir:

* 16 bit, örnek başına 2 bayt demektir (1 bayt 8 bittir).
* 16 KHz, saniyede 16.000 örnek demektir.
* 16.000 x 2 bayt = saniyede 32.000 bayt.

Bu, az miktarda veri gibi görünebilir; ancak belleği kısıtlı bir mikrodenetleyici kullanıyorsanız bu miktar çok büyük olabilir. Örneğin Wio Terminal'in 192 KB belleği vardır ve bu bellekte program kodu ile değişkenlerin de saklanması gerekir. Program kodunuz küçücük olsa bile 5 saniyeden fazla ses kaydedemezsiniz.

Mikrodenetleyiciler SD kartlar veya flaş bellek gibi ek depolama alanlarına erişebilir. Ses kaydeden bir IoT cihazı geliştirirken yalnızca ek depolama alanına sahip olduğunuzdan değil, kodunuzun mikrofondan kaydedilen sesi doğrudan bu depolama alanına yazdığından ve buluta gönderirken depolama alanından web isteğine aktardığından da emin olmanız gerekir. Böylece tüm ses verisi bloğunu aynı anda bellekte tutmaya çalışarak belleğin tükenmesini önleyebilirsiniz.

## IoT cihazınızdan ses kaydetme

IoT cihazınız, metne dönüştürülmeye hazır ses kaydetmek için bir mikrofona bağlanabilir. Ses çıkışı vermek için hoparlörlere de bağlanabilir. Sonraki derslerde hoparlörler sesli geri bildirim sağlamak için kullanılacak; ancak mikrofonu test edebilmek için hoparlörleri şimdiden kurmak faydalıdır.

### Görev — mikrofonunuzu ve hoparlörlerinizi yapılandırın

IoT cihazınızın mikrofonunu ve hoparlörlerini yapılandırmak için ilgili kılavuzu izleyin:

* [Arduino — Wio Terminal](wio-terminal-microphone.md)
* [Tek kartlı bilgisayar — Raspberry Pi](pi-microphone.md)
* [Tek kartlı bilgisayar — Sanal cihaz](virtual-device-microphone.md)

### Görev — ses kaydedin

IoT cihazınızda ses kaydetmek için ilgili kılavuzu izleyin:

* [Arduino — Wio Terminal](wio-terminal-audio.md)
* [Tek kartlı bilgisayar — Raspberry Pi](pi-audio.md)
* [Tek kartlı bilgisayar — Sanal cihaz](virtual-device-audio.md)

## Konuşmadan metne

Konuşmadan metne dönüştürme veya konuşma tanıma, bir ses sinyalindeki sözcükleri metne dönüştürmek için yapay zekâ kullanmayı içerir.

### Konuşma tanıma modelleri

Konuşmayı metne dönüştürmek için ses sinyalindeki örnekler gruplandırılır ve Tekrarlayan Sinir Ağı tabanlı bir makine öğrenmesi modeline aktarılır (RNN). Bu, gelen veriler hakkında karar vermek için önceki verileri kullanabilen bir makine öğrenmesi modeli türüdür. Örneğin RNN, bir ses örneği bloğunu “Hel” sesi olarak algılayabilir. Ardından “lo” sesi olduğunu düşündüğü başka bir blok aldığında bunu önceki sesle birleştirebilir, “Hello”nun geçerli bir sözcük olduğunu belirleyebilir ve sonuç olarak bunu seçebilir.

ML modelleri her seferinde aynı boyuttaki verileri kabul eder. Önceki bir derste oluşturduğunuz görüntü sınıflandırıcı, görüntüleri sabit bir boyuta yeniden boyutlandırır ve işler. Konuşma modelleri de sabit boyutlu ses parçalarını işlemek zorundadır. Konuşma modelleri, “Hi” ile “Highway” ya da “flock” ile “floccinaucinihilipilification” sözcüklerini ayırt edebilmek için birden çok tahminin çıktılarını birleştirerek sonuca ulaşabilmelidir.

Konuşma modelleri, bağlamı anlayabilecek ve daha fazla ses işlendikçe algıladıkları sözcükleri düzeltebilecek kadar gelişmiştir. Örneğin, “I went to the shops to get two bananas and an apple too” derseniz, kulağa aynı gelen ancak yazılışları farklı olan üç sözcük kullanmış olursunuz: to, two ve too. Konuşma modelleri bağlamı anlayabilir ve sözcüğün uygun yazımını kullanabilir.

> 💁 Bazı konuşma hizmetleri, fabrikalar gibi gürültülü ortamlarda veya kimyasal adlar gibi sektöre özgü sözcüklerle daha iyi çalışmaları için özelleştirilebilir. Bu özelleştirmeler, örnek ses ve yazıya döküm sunularak eğitilir ve önceki bir derste yalnızca birkaç görüntü kullanarak görüntü sınıflandırıcısını eğittiğiniz yönteme benzer şekilde aktarım öğrenmesini kullanır.

### Gizlilik

Tüketici IoT cihazında konuşmayı metne dönüştürme özelliği kullanılırken gizlilik son derece önemlidir. Bu cihazlar sürekli ses dinler; bu nedenle bir tüketici olarak söylediklerinizin tamamının buluta gönderilip metne dönüştürülmesini istemezsiniz. Bu yalnızca çok fazla internet bant genişliği kullanmakla kalmaz, aynı zamanda büyük gizlilik sorunlarına da yol açar; özellikle bazı akıllı cihaz üreticileri, modellerini iyileştirmeye yardımcı olmak amacıyla ses kayıtlarını rastgele seçip [oluşturulan metinle karşılaştırarak doğrulama yapmaları için insanlara](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

gönderdiğinde. Akıllı cihazınızın, evinizdeki sesleri duyduğunda değil, yalnızca onu kullandığınız sırada işlenmek üzere buluta ses göndermesini istersiniz; çünkü bu sesler özel toplantıları veya mahrem etkileşimleri içerebilir. Çoğu akıllı cihazın çalışma biçimi, bir *uyandırma sözcüğü*, kullanır: “Alexa”, “Hey Siri” veya “OK Google” gibi, cihazı “uyandırıp” konuşmanızda bir ara algılayana kadar söylediklerinizi dinlemesini sağlayan bir anahtar ifade.

> Uyandırma sözcüğü algılama, başka bir deyişle *anahtar sözcük tespiti* veya *anahtar sözcük tanıma*.

Bu uyandırma sözcükleri bulutta değil, cihazda algılanır. Bu akıllı cihazlarda, cihaz üzerinde çalışan ve uyandırma sözcüğünü dinleyen küçük yapay zekâ modelleri bulunur. Sözcük algılandığında, tanınması için ses buluta aktarılmaya başlanır. Bu modeller son derece özelleşmiştir ve yalnızca uyandırma sözcüğünü dinler.

> 💁 Bazı teknoloji şirketleri cihazlarına daha fazla gizlilik özelliği ekliyor ve konuşmayı metne dönüştürme işleminin bir kısmını cihaz üzerinde gerçekleştiriyor. Apple, 2021 iOS ve macOS güncellemelerinin bir parçası olarak konuşmayı metne dönüştürme işlemini cihaz üzerinde destekleyeceğini ve bulutu kullanmadan birçok isteği işleyebileceğini duyurdu. Bu, cihazlarında makine öğrenimi modellerini çalıştırabilen güçlü işlemciler bulunması sayesinde mümkün oluyor.

✅ Buluta gönderilen ses kayıtlarının saklanmasının gizlilik ve etik açısından ne gibi sonuçları olduğunu düşünüyorsunuz? Bu ses kayıtları saklanmalı mı, saklanacaksa nasıl? Kayıtların kolluk kuvvetleri tarafından kullanılmasının, gizlilik kaybına değdiğini düşünüyor musunuz?

Uyandırma sözcüğü algılama genellikle TinyML olarak bilinen bir tekniği kullanır. Bu teknikte makine öğrenimi modelleri, mikrodenetleyicilerde çalışabilecek şekilde dönüştürülür. Bu modeller küçük boyutludur ve çalışmak için çok az güç tüketir.

Uyandırma sözcüğü modeli eğitmenin ve kullanmanın karmaşıklığından kaçınmak için bu derste oluşturacağınız akıllı zamanlayıcı, konuşma tanımayı başlatmak için bir düğme kullanacak.

> 💁 Wio Terminal veya Raspberry Pi üzerinde çalışacak bir uyandırma sözcüğü algılama modeli oluşturmayı denemek isterseniz, Edge Impulse'ın şu eğitimine göz atın: [Sesinize yanıt verme eğitimi](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Bunu yapmak için bilgisayarınızı kullanmak isterseniz, Microsoft belgelerindeki [Özel Anahtar Sözcük hızlı başlangıç kılavuzuyla çalışmaya başlayabilirsiniz](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Konuşmayı metne dönüştürme

![Speech hizmetleri logosu](../../../../../translated_images/tr/azure-speech-logo.a1f08c4befb0159f.webp)

Önceki bir projedeki görüntü sınıflandırmada olduğu gibi, bir ses dosyasındaki konuşmayı alıp metne dönüştürebilen önceden oluşturulmuş yapay zekâ hizmetleri vardır. Bu hizmetlerden biri, uygulamalarınızda kullanabileceğiniz önceden oluşturulmuş yapay zekâ hizmetleri olan Bilişsel Hizmetler'in bir parçası Speech Service'tir.

### Görev - bir konuşma yapay zekâ kaynağı yapılandırma

1. Bu proje için adlı bir Kaynak Grubu oluşturun: `smart-timer`

1. Ücretsiz bir konuşma kaynağı oluşturmak için aşağıdaki komutu kullanın:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Şunun yerine `<location>` Kaynak Grubu'nu oluştururken kullandığınız konumu yazın.

1. Kodunuzdan konuşma kaynağına erişmek için bir API anahtarına ihtiyacınız olacak. Anahtarı almak için aşağıdaki komutu çalıştırın:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Anahtarlardan birini kopyalayın.

### Görev - konuşmayı metne dönüştürme

IoT cihazınızda konuşmayı metne dönüştürmek için ilgili kılavuzu izleyin:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Tek kartlı bilgisayar - Raspberry Pi](pi-speech-to-text.md)
* [Tek kartlı bilgisayar - Sanal cihaz](virtual-device-speech-to-text.md)

---

## 🚀 Meydan okuma

Konuşma tanıma uzun zamandır kullanılıyor ve sürekli gelişiyor. Günümüzdeki yeteneklerini araştırın ve zaman içinde nasıl değiştiklerini karşılaştırın. Buna, makine tarafından oluşturulan yazıya dökümlerin doğruluğunu insan tarafından yapılanlarla karşılaştırmak da dahil olsun.

Sizce konuşma tanımanın geleceğinde neler var?

## Ders sonrası sınav

[Ders sonrası sınav](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Gözden geçirme ve bireysel çalışma

* Farklı mikrofon türleri ve nasıl çalıştıkları hakkında şu yazıyı okuyun: [Musician's HQ'daki dinamik ve kondenser mikrofonlar arasındaki farklar](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Bilişsel Hizmetler'in konuşma hizmeti hakkında daha fazla bilgi için şu kaynağı okuyun: [Microsoft Docs'taki konuşma hizmeti belgeleri](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Anahtar sözcük algılama hakkında şu kaynağı okuyun: [Microsoft Docs'taki anahtar sözcük tanıma belgeleri](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Ödev

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->