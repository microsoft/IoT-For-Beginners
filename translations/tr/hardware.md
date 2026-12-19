# Donanım

IoT'deki **T** harfi **Things** anlamına gelir ve çevremizdeki dünyayla etkileşim kuran cihazları ifade eder. Her proje, öğrencilerin ve hobi amaçlı uğraşanların erişebileceği gerçek donanımlara dayanır. Kişisel tercihe, programlama dili bilgisine veya tercihlerine, öğrenme hedeflerine ve bulunabilirliğe bağlı olarak kullanabileceğiniz iki IoT donanımı seçeneğimiz var. Donanıma erişimi olmayanlar veya satın almaya karar vermeden önce daha fazla bilgi edinmek isteyenler için bir 'sanal donanım' sürümü de sağladık.

> 💁 Ödevleri tamamlamak için herhangi bir IoT donanımı satın almanız gerekmez. Her şeyi sanal IoT donanımı kullanarak yapabilirsiniz.

Fiziksel donanım seçenekleri Arduino ve Raspberry Pi'dir. Her platformun kendine özgü avantajları ve dezavantajları vardır; bunların tümü başlangıç derslerinden birinde ele alınır. Henüz bir donanım platformuna karar vermediyseniz, inceleyebilirsiniz [ilk projenin ikinci dersini](./1-getting-started/lessons/2-deeper-dive/README.md) hangi donanım platformunu öğrenmeye daha çok ilgi duyduğunuza karar vermek için.

Derslerin ve ödevlerin karmaşıklığını azaltmak için belirli donanımlar seçilmiştir. Başka donanımlar çalışabilir, ancak ek donanım olmadan tüm ödevlerin cihazınızda destekleneceğini garanti edemeyiz. Örneğin birçok Arduino cihazında buluta bağlanmak için gereken WiFi bulunmaz; yerleşik WiFi özelliği olduğu için Wio Terminal seçilmiştir.

Ayrıca toprak veya saksı bitkisi ve meyve ya da sebze gibi teknik olmayan birkaç öğeye de ihtiyacınız olacak.

## Kitleri satın alın

![Seeed Studios logosu](../../translated_images/tr/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios, tüm donanımları satın alması kolay kitler halinde sunma nezaketini gösterdi:

### Arduino - Wio Terminal

**[Seeed ve Microsoft ile yeni başlayanlar için IoT - Wio Terminal Başlangıç Kiti](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal donanım kiti](../../translated_images/tr/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed ve Microsoft ile yeni başlayanlar için IoT - Raspberry Pi 4 Başlangıç Kiti](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal donanım kiti](../../translated_images/tr/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino için tüm cihaz kodları C++ dilindedir. Tüm ödevleri tamamlamak için aşağıdakilere ihtiyacınız olacak:

### Arduino donanımı

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *İsteğe bağlı* - USB-C kablosu veya USB-A - USB-C adaptörü. Wio Terminal'de USB-C bağlantı noktası bulunur ve USB-C - USB-A kablosuyla birlikte gelir. PC veya Mac'inizde yalnızca USB-C bağlantı noktaları varsa USB-C kablosuna veya USB-A - USB-C adaptörüne ihtiyacınız olacak.

### Arduino'ya özel sensörler ve aktüatörler

Bunlar, Wio Terminal Arduino cihazını kullanmaya özgüdür ve Raspberry Pi kullanımıyla ilgili değildir.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Breadboard bağlantı kabloları](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3,5 mm jaklı kulaklık veya başka bir hoparlör ya da şu tür bir JST hoparlör:
  * [Mono Kapalı Hoparlör - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16 GB veya daha küçük bir microSD Kart ve bilgisayarınızda yerleşik bir SD kart bağlantı noktası yoksa SD kartı bilgisayarınıza bağlamak için bir konektör. **NOT** - Wio Terminal yalnızca 16 GB'a kadar SD kartları destekler; daha yüksek kapasiteleri desteklemez.

## Raspberry Pi

Raspberry Pi için tüm cihaz kodları Python dilindedir. Tüm ödevleri tamamlamak için aşağıdakilere ihtiyacınız olacak:

### Raspberry Pi donanımı

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B ve üzeri sürümler bu derslerdeki ödevlerle çalışmalıdır. VS Code'u doğrudan Pi üzerinde çalıştırmayı planlıyorsanız en az 2 GB RAM'e sahip bir Pi 4 gerekir. Pi'ye uzaktan erişecekseniz Pi 2B ve üzeri herhangi bir model çalışır.
* microSD Kart (microSD Kartla birlikte gelen Raspberry Pi kitleri bulabilirsiniz); ayrıca bilgisayarınızda yerleşik bir SD kart bağlantı noktası yoksa SD kartı bilgisayarınıza bağlamak için bir konektör gerekir.
* USB güç kaynağı (Güç kaynağıyla birlikte gelen Raspberry Pi 4 kitleri bulabilirsiniz). Raspberry Pi 4 kullanıyorsanız USB-C güç kaynağı gerekir; önceki cihazlarda micro-USB güç kaynağı gerekir.

### Raspberry Pi'ye özel sensörler ve aktüatörler

Bunlar Raspberry Pi kullanımına özgüdür ve Arduino cihazının kullanımıyla ilgili değildir.

* [Grove Pi temel kartı](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Kamera modülü](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon ve hoparlör:

  Aşağıdakilerden birini kullanın (veya eşdeğerini):
  * Herhangi bir USB mikrofon ile herhangi bir USB hoparlör veya 3,5 mm jak kablolu bir hoparlör ya da Raspberry Pi'niz hoparlörlü bir monitöre veya TV'ye bağlıysa HDMI ses çıkışı
  * Dahili mikrofonu olan herhangi bir USB kulaklık
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) ile
    * 3,5 mm jaklı kulaklık veya başka bir hoparlör ya da şu tür bir JST hoparlör:
    * [Mono Kapalı Hoparlör - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB konferans hoparlörü](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove ışık sensörü](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove düğmesi](https://www.seeedstudio.com/Grove-Button.html)

## Sensörler ve aktüatörler

Gerekli sensör ve aktüatörlerin çoğu hem Arduino hem de Raspberry Pi öğrenme yollarında kullanılır:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove nem ve sıcaklık sensörü](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove kapasitif toprak nemi sensörü](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove rölesi](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove uçuş süresi mesafe sensörü](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## İsteğe bağlı donanım

Otomatik sulama dersleri bir röleyle çalışır. İsteğe bağlı olarak bu röleyi aşağıda listelenen donanımı kullanarak USB ile çalışan bir su pompasına bağlayabilirsiniz.

* [6 V su pompası](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB terminali](https://www.adafruit.com/product/3628)
* Silikon borular
* Kırmızı ve siyah kablolar
* Küçük düz uçlu tornavida

## Sanal donanım

Sanal donanım seçeneği, Python ile uygulanmış sensör ve aktüatör simülatörleri sunar. Donanımın bulunabilirliğine bağlı olarak bunu Mac veya PC gibi normal geliştirme cihazınızda çalıştırabilir ya da Raspberry Pi üzerinde çalıştırıp yalnızca sahip olmadığınız donanımı simüle edebilirsiniz. Örneğin Raspberry Pi kameranız varsa ancak Grove sensörleriniz yoksa sanal cihaz kodunu Pi'nizde çalıştırabilir ve Grove sensörlerini simüle ederken fiziksel kamerayı kullanabilirsiniz.

Sanal donanım [CounterFit projesini](https://github.com/CounterFit-IoT/CounterFit).

Bu dersleri tamamlamak için web kameranız, mikrofonunuz ve hoparlör veya kulaklık gibi bir ses çıkışınız olmalıdır. Bunlar yerleşik ya da harici olabilir; işletim sisteminizle çalışacak ve tüm uygulamalardan kullanılabilecek şekilde yapılandırılmaları gerekir.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->