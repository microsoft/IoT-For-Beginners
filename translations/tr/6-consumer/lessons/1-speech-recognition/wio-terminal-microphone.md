# Mikrofonunuzu ve hoparlörlerinizi yapılandırın - Wio Terminal

Bu ders bölümünde Wio Terminal'inize mikrofon ve hoparlör ekleyeceksiniz. Wio Terminal'de zaten yerleşik bir mikrofon bulunur ve bu mikrofon konuşmayı yakalamak için kullanılabilir.

## Donanım

Wio Terminal'de zaten yerleşik bir mikrofon bulunur ve bu mikrofon konuşma tanıma için ses yakalamak amacıyla kullanılabilir.

![Wio Terminal'deki mikrofon](../../../../../translated_images/tr/wio-mic.3f8c843dbe8ad917.webp)

Hoparlör eklemek için [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)kullanabilirsiniz. Bu, 2 MEMS mikrofonun yanı sıra bir hoparlör bağlantısı ve kulaklık jakı içeren harici bir karttır.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/tr/respeaker.f5d19d1c6b14ab16.webp)

Kulaklık, 3,5 mm jaklı bir hoparlör veya aşağıdaki gibi JST bağlantılı bir hoparlör eklemeniz gerekir: [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

ReSpeaker 2-Mics Pi Hat'i bağlamak için 40 adet pin-pin (erkek-erkek olarak da bilinen) atlama kablosuna ihtiyacınız olacak.

> 💁 Lehimleme konusunda rahatsanız, [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) ReSpeaker'ı bağlamak için kullanabilirsiniz.

Ses indirmek ve oynatmak için kullanabileceğiniz bir SD karta da ihtiyacınız olacak. Wio Terminal yalnızca 16 GB'a kadar SD kartları destekler ve bu kartların FAT32 veya exFAT olarak biçimlendirilmesi gerekir.

### Görev - ReSpeaker Pi Hat'i bağlama

1. Wio Terminal kapalıyken, atlama kablolarını ve Wio Terminal'in arkasındaki GPIO yuvalarını kullanarak ReSpeaker 2-Mics Pi Hat'i Wio Terminal'e bağlayın:

    Pinler şu şekilde bağlanmalıdır:

    ![Pin şeması](../../../../../translated_images/tr/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. ReSpeaker'ı ve Wio Terminal'i, GPIO yuvaları yukarı bakacak ve sol tarafta kalacak şekilde konumlandırın.

1. ReSpeaker'daki GPIO yuvasının sol üst köşesindeki yuvadan başlayın. ReSpeaker'ın sol üst yuvasından Wio Terminal'in sol üst yuvasına bir pin-pin atlama kablosu bağlayın.

1. Bunu sol taraftaki GPIO yuvaları boyunca tekrarlayın. Pinlerin sıkıca takıldığından emin olun.

    ![Sol taraftaki pinleri Wio Terminal'in sol taraftaki pinlerine bağlanmış bir ReSpeaker](../../../../../translated_images/tr/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Sol taraftaki pinleri Wio Terminal'in sol taraftaki pinlerine bağlanmış bir ReSpeaker](../../../../../translated_images/tr/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Atlama kablolarınız şeritler halinde bağlıysa hepsini bir arada tutun; böylece tüm kabloları sırayla bağladığınızdan emin olmanız kolaylaşır.

1. ReSpeaker ve Wio Terminal'in sağ taraftaki GPIO yuvalarını kullanarak işlemi tekrarlayın. Bu kabloların, önceden yerleştirilmiş kabloların etrafından geçirilmesi gerekir.

    ![Sağ taraftaki pinleri Wio Terminal'in sağ taraftaki pinlerine bağlanmış bir ReSpeaker](../../../../../translated_images/tr/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Sağ taraftaki pinleri Wio Terminal'in sağ taraftaki pinlerine bağlanmış bir ReSpeaker](../../../../../translated_images/tr/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Atlama kablolarınız şeritler halinde bağlıysa bunları iki şeride ayırın. Her şeridi mevcut kabloların bir yanından geçirin.

    > 💁 Tüm pinleri bağlarken yerlerinden çıkmalarını önlemek için bir blok halinde tutmak üzere yapışkan bant kullanabilirsiniz.
    >
    > ![Bantla sabitlenmiş pinler](../../../../../translated_images/tr/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Bir hoparlör eklemeniz gerekir.

    * JST kablolu bir hoparlör kullanıyorsanız, hoparlörü ReSpeaker'daki JST bağlantı noktasına bağlayın.

      ![JST kablosuyla ReSpeaker'a bağlanmış bir hoparlör](../../../../../translated_images/tr/respeaker-jst-speaker.a441d177809df945.webp)

    * 3,5 mm jaklı bir hoparlör veya kulaklık kullanıyorsanız bunları 3,5 mm jak yuvasına takın.

      ![3,5 mm jak yuvası üzerinden ReSpeaker'a bağlanmış bir hoparlör](../../../../../translated_images/tr/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Görev - SD kartı hazırlama

1. SD kartınızı, bilgisayarınızda SD kart yuvası yoksa harici bir okuyucu kullanarak bilgisayarınıza bağlayın.

1. SD kartı bilgisayarınızdaki uygun aracı kullanarak biçimlendirin ve FAT32 veya exFAT dosya sistemini kullandığınızdan emin olun.

1. SD kartı, Wio Terminal'in sol tarafında, güç düğmesinin hemen altındaki SD kart yuvasına takın. Kartın tamamen içeri girdiğinden ve yerine oturduğundan emin olun; tamamen içeri itmek için ince bir alet veya başka bir SD kart kullanmanız gerekebilir.

    ![SD kartı güç düğmesinin altındaki SD kart yuvasına takma](../../../../../translated_images/tr/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 SD kartı çıkarmak için hafifçe içeri itmeniz yeterlidir; kart dışarı çıkacaktır. Bunu yapmak için düz uçlu bir tornavida veya başka bir SD kart gibi ince bir alet kullanmanız gerekir.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->