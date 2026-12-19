# Wio Terminal

Şu [Seeed Studios'un Wio Terminal'i](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) WiFi ve bazı yerleşik sensörler ile aktüatörlerin yanı sıra, Grove adı verilen bir donanım ekosistemini kullanarak daha fazla sensör ve aktüatör eklemek için bağlantı noktaları bulunan, Arduino uyumlu bir mikrodenetleyicidir [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Bir Seeed Studios Wio Terminal'i](../../../../../translated_images/tr/wio-terminal.b8299ee16587db9a.webp)

## Kurulum

Wio Terminal'inizi kullanmak için bilgisayarınıza bazı ücretsiz yazılımlar yüklemeniz gerekir. WiFi'ye bağlanabilmeniz için önce Wio Terminal ürün yazılımını da güncellemeniz gerekir.

### Görev - kurulum

Gerekli yazılımları yükleyin ve ürün yazılımını güncelleyin.

1. Visual Studio Code'u yükleyin (VS Code). Bu, cihazınızın kodunu C dilinde yazmak için kullanacağınız düzenleyicidir/C++. VS Code'u yükleme talimatları için [VS Code belgelerine](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) başvurun.

    > 💁 Arduino geliştirme için yaygın olarak kullanılan başka bir IDE de [Arduino IDE'dir](https://www.arduino.cc/en/software). Bu araca zaten aşinaysanız, VS Code ve PlatformIO yerine onu kullanabilirsiniz; ancak derslerde VS Code kullanılarak hazırlanmış talimatlar verilecektir.

1. VS Code için, mikrodenetleyicileri C dilinde programlamayı destekleyen PlatformIO uzantısını yükleyin/C++. Bu uzantıyı VS Code'a yükleme talimatları için [PlatformIO uzantısı belgelerine](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) başvurun. Bu uzantının, C ve C++ kodlarıyla çalışabilmesi için Microsoft C/C++ uzantısına ihtiyacı vardır; C/C++ uzantısı PlatformIO'yu yüklediğinizde otomatik olarak yüklenir.

1. Wio Terminal'inizi bilgisayarınıza bağlayın. Wio Terminal'in alt kısmında bir USB-C bağlantı noktası bulunur ve bu bağlantı noktası bilgisayarınızdaki bir USB bağlantı noktasına bağlanmalıdır. Wio Terminal, USB-C - USB-A kablosuyla birlikte gelir; ancak bilgisayarınızda yalnızca USB-C bağlantı noktaları varsa bir USB-C kablosuna veya USB-A - USB-C adaptörüne ihtiyacınız olacaktır.

1. Wio Terminal'inizi kurmak ve ürün yazılımını güncellemek için [Wio Terminal Wiki WiFi Genel Bakış belgelerindeki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) talimatları izleyin.

## Merhaba dünya

Yeni bir programlama dili veya teknoloji öğrenmeye başlarken, genellikle `"Hello World"` gibi bir metin çıktısı veren küçük bir uygulama olan 'Merhaba Dünya' uygulaması oluşturulur. Böylece tüm araçların doğru yapılandırıldığı gösterilir.

Wio Terminal için Merhaba Dünya uygulaması, Visual Studio Code'un PlatformIO ile doğru şekilde yüklendiğini ve mikrodenetleyici geliştirme için ayarlandığını doğrulayacaktır.

### PlatformIO projesi oluşturma

İlk adım, Wio Terminal için yapılandırılmış PlatformIO'yu kullanarak yeni bir proje oluşturmaktır.

#### Görev - PlatformIO projesi oluşturma

PlatformIO projesini oluşturun.

1. Wio Terminal'i bilgisayarınıza bağlayın

1. VS Code'u başlatın

1. PlatformIO simgesi yan menü çubuğunda bulunur:

    ![Platform IO menü seçeneği](../../../../../translated_images/tr/vscode-platformio-menu.297be26b9733e5c4.webp)

    Bu menü öğesini seçin, ardından *PIO Home -> Open'ı*

    ![Platform IO açma seçeneği](../../../../../translated_images/tr/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Karşılama ekranında **+ New Project** düğmesini seçin

    ![Yeni proje düğmesi](../../../../../translated_images/tr/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Projeyi *Project Wizard'da*:

    1. yapılandırın `nightlight`

    1. Açılır menüdeki *Board* alanına `WIO` yazıp kartları filtreleyin ve *Seeeduino Wio Terminal'i*

    1. seçin. Bırakın *Framework* seçeneği *Arduino*

    1. olarak kalsın. İsterseniz *Use default location* onay kutusunu işaretli bırakın veya işaretini kaldırıp projeniz için bir konum seçin

    1. Select **Finish** düğmesini

    ![seçin](../../../../../translated_images/tr/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO, Wio Terminal için kod derlemek üzere ihtiyaç duyduğu bileşenleri indirip projenizi oluşturacaktır. Bu işlem birkaç dakika sürebilir.

### PlatformIO projesini inceleme

VS Code gezgini, PlatformIO sihirbazı tarafından oluşturulan çeşitli dosya ve klasörleri gösterir.

#### Klasörler

* `.pio` - bu klasör, PlatformIO'nun ihtiyaç duyduğu kitaplıklar veya derlenmiş kod gibi geçici verileri içerir. Silinirse otomatik olarak yeniden oluşturulur; projenizi GitHub gibi sitelerde paylaşıyorsanız bunu kaynak kod denetimine eklemeniz gerekmez.
* `.vscode` - bu klasör, PlatformIO ve VS Code tarafından kullanılan yapılandırmayı içerir. Silinirse otomatik olarak yeniden oluşturulur; projenizi GitHub gibi sitelerde paylaşıyorsanız bunu kaynak kod denetimine eklemeniz gerekmez.
* `include` - bu klasör, kodunuza ek kitaplıklar eklerken ihtiyaç duyulan harici başlık dosyaları içindir. Bu derslerin hiçbirinde bu klasörü kullanmayacaksınız.
* `lib` - bu klasör, kodunuzdan çağırmak istediğiniz harici kitaplıklar içindir. Bu derslerin hiçbirinde bu klasörü kullanmayacaksınız.
* `src` - bu klasör, uygulamanızın ana kaynak kodunu içerir. Başlangıçta tek bir dosya içerir: `main.cpp`.
* `test` - bu klasör, kodunuz için birim testlerini koyacağınız yerdir

#### Dosyalar

* `main.cpp` - `src` klasöründeki bu dosya, uygulamanızın giriş noktasını içerir. Bu dosyayı açtığınızda aşağıdaki kodu görürsünüz:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Cihaz başlatıldığında Arduino çatısı `setup` işlevini bir kez, ardından cihaz kapatılana kadar `loop` işlevini tekrar tekrar çalıştırır.

* `.gitignore` - bu dosya, kodunuzu Git kaynak kodu denetimine eklerken göz ardı edilecek dosya ve dizinleri listeler; örneğin GitHub'daki bir depoya yüklerken.

* `platformio.ini` - bu dosya, cihazınızın ve uygulamanızın yapılandırmasını içerir. Bu dosyayı açtığınızda aşağıdaki kodu görürsünüz:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Bu `[env:seeed_wio_terminal]` bölümü, Wio Terminal için yapılandırmayı içerir. Kodunuzun birden fazla kart için derlenebilmesi amacıyla birden fazla `env` bölümünüz olabilir.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminal'in kullandığı donanımı tanımlar (ATSAMD51 tabanlı bir mikrodenetleyici)
  * `board = seeed_wio_terminal` mikrodenetleyici kartının türünü tanımlar (Wio Terminal)
  * `framework = arduino` bu projenin Arduino çatısını kullandığını belirtir.

### Merhaba Dünya uygulamasını yazma

Artık Merhaba Dünya uygulamasını yazmaya hazırsınız.

#### Görev - Merhaba Dünya uygulamasını yazma

Merhaba Dünya uygulamasını yazın.

1. VS Code'da `main.cpp` dosyasını açın

1. Kodu aşağıdakiyle eşleşecek şekilde değiştirin:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    Bu `setup` işlevi seri bağlantı noktasıyla bağlantı kurar; bu örnekte, Wio Terminal'i bilgisayarınıza bağlamak için kullanılan USB bağlantı noktasıdır. Parametre `9600` değeridir: [baud hızı](https://wikipedia.org/wiki/Symbol_rate) (Sembol hızı olarak da bilinir), yani verilerin seri bağlantı noktası üzerinden saniyede kaç bit hızla gönderileceğidir. Bu ayar, saniyede 9.600 bit ((0 ve 1)) veri gönderildiği anlamına gelir. Ardından seri bağlantı noktasının hazır olmasını bekler.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Wio Terminal'inizi yükleme moduna alın. Cihaza her yeni kod yüklediğinizde bunu yapmanız gerekir:

    1. Güç anahtarını hızlıca iki kez aşağı çekin; anahtar her seferinde açık konumuna geri döner.

    1. USB bağlantı noktasının sağ tarafındaki mavi durum LED'ini kontrol edin. Yanıp sönüyor olmalıdır.
    
    [![Wio Terminal'in nasıl yükleme moduna alınacağını gösteren video](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Nasıl yapılacağını gösteren videoyu izlemek için yukarıdaki görsele tıklayın.

1. Kodu derleyip Wio Terminal'e yükleyin

    1. VS Code komut paletini açın

    1. Yükleme seçeneğini aramak için `PlatformIO Upload` yazın ve *PlatformIO: Upload'u*

        ![Komut paletindeki PlatformIO yükleme seçeneği](../../../../../translated_images/tr/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        Gerekirse PlatformIO, yüklemeden önce kodu otomatik olarak derler.

    1. Kod derlenip Wio Terminal'e yüklenir

        > 💁 macOS kullanıyorsanız, *DISK DÜZGÜN ŞEKİLDE ÇIKARILMADI* bildirimi görünür. Bunun nedeni, Wio Terminal'in yazılım yükleme işlemi sırasında sürücü olarak bağlanması ve derlenen kod cihaza yazılırken bağlantısının kesilmesidir. Bu bildirimi yok sayabilirsiniz.

    ⚠️ Yükleme bağlantı noktasının kullanılamadığına ilişkin hatalar alırsanız önce Wio Terminal'in bilgisayarınıza bağlı olduğundan, ekranın sol tarafındaki anahtarla açıldığından ve yükleme modunda olduğundan emin olun. Alttaki yeşil ışık yanıyor, mavi ışık ise yanıp sönüyor olmalıdır. Hata almaya devam ederseniz, Wio Terminal'i yükleme moduna zorlamak için açma/kapama anahtarını art arda iki kez hızlıca aşağı çekin ve yüklemeyi yeniden deneyin.

PlatformIO'da, Wio Terminal'den USB kablosu üzerinden gönderilen verileri izleyebilen bir Seri Monitör bulunur. Bu, `Serial.println("Hello World");` komutuyla gönderilen verileri izlemenizi sağlar.

1. VS Code komut paletini açın

1. Seri Monitör seçeneğini aramak için `PlatformIO Serial` yazın ve *PlatformIO: Serial Monitor'ü*

    ![Komut paletindeki PlatformIO Seri Monitör seçeneği](../../../../../translated_images/tr/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Yeni bir terminal açılır ve seri bağlantı noktası üzerinden gönderilen veriler bu terminalde görüntülenir:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` her 5 saniyede bir seri monitöre yazdırılır.

> 💁 Bu kodu [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) klasöründe bulabilirsiniz.

😀 'Merhaba Dünya' programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->