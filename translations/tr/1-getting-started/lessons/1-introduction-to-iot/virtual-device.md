# Sanal tek kartlı bilgisayar

Sensörler ve aktüatörlerle birlikte bir IoT cihazı satın almak yerine, bilgisayarınızı IoT donanımını simüle etmek için kullanabilirsiniz. [CounterFit projesi](https://github.com/CounterFit-IoT/CounterFit) , sensörler ve aktüatörler gibi IoT donanımlarını simüle eden bir uygulamayı yerel olarak çalıştırmanıza ve sensörlere ve aktüatörlere, fiziksel donanım kullanan bir Raspberry Pi'de yazacağınız şekilde yazılmış yerel Python kodundan erişmenize olanak tanır.

## Kurulum

CounterFit'i kullanmak için bilgisayarınıza bazı ücretsiz yazılımlar yüklemeniz gerekir.

### Görev

Gerekli yazılımları yükleyin.

1. Python'u yükleyin. En son Python sürümünü yükleme talimatları için [Python indirme sayfasına](https://www.python.org/downloads/) bakın.

1. Visual Studio Code'u yükleyin (VS Code). Bu, sanal cihazınızın kodunu Python ile yazmak için kullanacağınız düzenleyicidir. VS Code'u yükleme talimatları için [VS Code belgelerine](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) bakın.

    > Bu derslerde tercih ettiğiniz herhangi bir Python IDE'sini veya düzenleyicisini kullanabilirsiniz; ancak derslerde VS Code kullanımı temel alınarak talimatlar verilecektir.

1. VS Code Pylance uzantısını yükleyin. Bu, VS Code'a Python dil desteği sağlayan bir uzantıdır. Uzantıyı VS Code'a yükleme talimatları için [Pylance uzantısı belgelerine](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) bakın.

CounterFit uygulamasını yükleme ve yapılandırma talimatları, her proje için ayrı ayrı yüklendiğinden, ödev yönergelerinde ilgili zamanda verilecektir.

## Merhaba dünya

Yeni bir programlama dili veya teknolojiyle çalışmaya başlarken, geleneksel olarak 'Merhaba Dünya' uygulaması oluşturulur. Bu, aşağıdaki gibi bir metin çıktısı veren küçük bir uygulamadır: `"Hello World"` böylece tüm araçların doğru yapılandırıldığı gösterilir.

Sanal IoT donanımına yönelik Merhaba Dünya uygulaması, Python'un ve Visual Studio Code'un doğru yüklendiğinden emin olmanızı sağlar. Ayrıca sanal IoT sensörleri ve aktüatörleri için CounterFit'e bağlanır. Herhangi bir donanım kullanmaz; yalnızca her şeyin çalıştığını doğrulamak için bağlanır.

Bu uygulama adlı bir klasörde bulunacak `nightlight`ve bu ödevin ilerleyen bölümlerinde gece lambası uygulamasını oluşturmak için farklı kodlarla yeniden kullanılacaktır.

### Python sanal ortamını yapılandırma

Python'un güçlü özelliklerinden biri, [Pip paketlerini](https://pypi.org) yükleyebilmesidir. Bunlar, başkaları tarafından yazılıp internette yayımlanan kod paketleridir. Bir Pip paketini bilgisayarınıza tek bir komutla yükleyebilir, ardından kodunuzda kullanabilirsiniz. CounterFit ile iletişim kuran bir paketi yüklemek için Pip'i kullanacaksınız.

Varsayılan olarak bir paketi yüklediğinizde, bilgisayarınızın her yerinde kullanılabilir olur. Bu durum, paket sürümleriyle ilgili sorunlara yol açabilir; örneğin bir uygulamanın kullandığı paket sürümü, başka bir uygulama için yeni bir sürüm yüklediğinizde bozulabilir. Bu sorunu aşmak için bir [Python sanal ortamı](https://docs.python.org/3/library/venv.html)kullanabilirsiniz. Bu, özel bir klasörde bulunan Python kopyasıdır ve Pip paketlerini yüklediğinizde yalnızca bu klasöre yüklenir.

> 💁 Raspberry Pi kullanıyorsanız, Pip paketlerini yönetmek için bu cihazda sanal ortam kurmadınız; bunun yerine genel paketleri kullanıyorsunuz, çünkü Grove paketleri yükleyici betiği tarafından genel olarak yüklenir.

#### Görev - Python sanal ortamını yapılandırma

Bir Python sanal ortamı yapılandırın ve CounterFit için Pip paketlerini yükleyin.

1. Yeni bir dizin oluşturmak ve bu dizine geçmek için terminalinizde veya komut satırınızda istediğiniz konumda aşağıdakini çalıştırın:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Şimdi, `.venv` klasöründe

    ```sh
    python3 -m venv .venv
    ```

    > Sanal ortamı oluşturmak için `python3` komutunu açıkça çağırmanız gerekir. Bu, Python 3'e ek olarak Python 2'nin de yüklü olması ihtimaline karşı gereklidir (en son sürüm). Python2 yüklüyse, `python` Python 3 yerine Python 2'yi kullanır

1. Sanal ortamı etkinleştirin:

    * Windows'ta:
        * Komut İstemi'ni veya Windows Terminal içindeki Komut İstemi'ni kullanıyorsanız şunu çalıştırın:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell kullanıyorsanız şunu çalıştırın:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Bu sistemde betiklerin çalıştırılmasının devre dışı bırakıldığına ilişkin bir hata alırsanız, uygun bir yürütme ilkesi ayarlayarak betiklerin çalıştırılmasını etkinleştirmeniz gerekir. Bunun için PowerShell'i yönetici olarak başlatın ve ardından şu komutu çalıştırın:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Onaylamanız istendiğinde `Y` komutunu girin. Ardından PowerShell'i yeniden başlatıp tekrar deneyin.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Bu komutlar, sanal ortamı oluşturma komutunu çalıştırdığınız konumdan çalıştırılmalıdır. `.venv` klasörüne geçmeniz gerekmez; etkinleştirme komutunu, paket yükleme komutlarını ve kod çalıştırma komutlarını her zaman sanal ortamı oluşturduğunuz klasördeyken çalıştırmalısınız.

1. Sanal ortam etkinleştirildikten sonra varsayılan `python` komutu, sanal ortamı oluşturmak için kullanılan Python sürümünü çalıştırır. Sürümü öğrenmek için aşağıdakini çalıştırın:

    ```sh
    python --version
    ```

    Çıktıda aşağıdakiler yer almalıdır:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Python sürümünüz farklı olabilir; sürüm 3.6 veya üzeriyse sorun yoktur. Değilse bu klasörü silin, Python'un daha yeni bir sürümünü yükleyip tekrar deneyin.

1. CounterFit için Pip paketlerini yüklemek üzere aşağıdaki komutları çalıştırın. Bu paketler, ana CounterFit uygulamasının yanı sıra Grove donanımı için uyarlama paketlerini içerir. Bu uyarlama paketleri, fiziksel sensörler ve Grove ekosisteminin aktüatörleriyle programlama yapıyormuş gibi kod yazmanıza, ancak sanal IoT cihazlarına bağlanmanıza olanak tanır.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Bu pip paketleri yalnızca sanal ortama yüklenecek ve bu ortamın dışında kullanılamayacaktır.

### Kodu yazma

Python sanal ortamı hazır olduğunda, 'Merhaba Dünya' uygulamasının kodunu yazabilirsiniz

#### Görev - kodu yazma

Konsola `"Hello World"` yazdıran bir Python uygulaması oluşturun.

1. Adı `app.py`:

    * olan bir Python dosyası oluşturmak için terminalinizde veya komut satırınızda sanal ortam içinde aşağıdakini çalıştırın. Windows'ta şunu çalıştırın:

        ```cmd
        type nul > app.py
        ```

    * macOS veya Linux'ta şunu çalıştırın:

        ```cmd
        touch app.py
        ```

1. Geçerli klasörü VS Code'da açın:

    ```sh
    code .
    ```

    > 💁 Terminaliniz `command not found` olarak yanıt veriyorsa, bu macOS'te VS Code'un PATH'inize eklenmediği anlamına gelir. VS Code'u PATH'inize, [VS Code belgelerindeki Komut satırından başlatma bölümünde](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) yer alan talimatları izleyerek ekleyebilir ve ardından komutu çalıştırabilirsiniz. VS Code, Windows ve Linux'ta varsayılan olarak PATH'inize yüklenir.

1. VS Code açıldığında Python sanal ortamını etkinleştirir. Seçili sanal ortam alt durum çubuğunda görünür:

    ![Seçili sanal ortamı gösteren VS Code](../../../../../translated_images/tr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Code başlatıldığında VS Code Terminal zaten çalışıyorsa sanal ortam bu terminalde etkinleştirilmiş olmaz. Yapılacak en kolay şey, **Etkin terminal örneğini sonlandır** düğmesini kullanarak terminali kapatmaktır:

    ![VS Code Etkin terminal örneğini sonlandır düğmesi](../../../../../translated_images/tr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Terminal isteminde sanal ortamın adı önek olarak görünüyorsa, sanal ortamın terminalde etkin olduğunu anlayabilirsiniz. Örneğin şöyle görünebilir:

    ```sh
    (.venv) ➜  nightlight
    ```

    İsteminizde önek olarak `.venv` yoksa sanal ortam terminalde etkin değildir.

1. Şunu seçerek yeni bir VS Code Terminali başlatın: *Terminal -> Yeni Terminal veya `` CTRL+` ``tuşlarına basın. Yeni terminal sanal ortamı yükler ve terminalde etkinleştirme çağrısı görünür. İstemde ayrıca sanal ortamın adı yer alır (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. VS Code gezgininden `app.py` dosyasını açıp aşağıdaki kodu ekleyin:

    ```python
    print('Hello World!')
    ```

    İşlevi `print` kendisine iletilen her şeyi konsola yazdırır.

1. Python uygulamanızı çalıştırmak için VS Code terminalinde aşağıdakini çalıştırın:

    ```sh
    python app.py
    ```

    Çıktıda aşağıdakiler yer alacaktır:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 'Merhaba Dünya' programınız başarıyla çalıştı!

### 'Donanımı' bağlama

İkinci 'Merhaba Dünya' adımı olarak CounterFit uygulamasını çalıştırıp kodunuzu ona bağlayacaksınız. Bu, bir geliştirme kitine IoT donanımı takmanın sanal karşılığıdır.

#### Görev - 'donanımı' bağlama

1. CounterFit uygulamasını başlatmak için VS Code terminalinde aşağıdaki komutu çalıştırın:

    ```sh
    counterfit
    ```

    Uygulama çalışmaya başlayacak ve web tarayıcınızda açılacaktır:

    ![The Counter Fit app running in a browser](../../../../../translated_images/tr/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Aşağıdaki kodu `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    dosyanın en üstüne ekleyin. Bu kod, `CounterFitConnection` sınıfını `counterfit_connection` modülünden içe aktarır. Bu modül, daha önce yüklediğiniz `counterfit-connection` pip paketinden gelir. Ardından, `127.0.0.1`adresinde çalışan CounterFit uygulamasına bağlantı başlatır. Bu, yerel bilgisayarınıza erişmek için her zaman kullanabileceğiniz bir IP adresidir (ve genellikle *localhost*)olarak adlandırılır; 5000 numaralı bağlantı noktasını kullanır.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Şunu seçerek yeni bir VS Code terminali başlatmanız gerekir: **Yeni tümleşik terminal oluştur** düğmesi. Bunun nedeni, CounterFit uygulamasının mevcut terminalde çalışıyor olmasıdır.

    ![VS Code Yeni tümleşik terminal oluştur düğmesi](../../../../../translated_images/tr/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Bu yeni terminalde, önceki gibi `app.py` dosyasını çalıştırın. CounterFit'in durumu **Bağlı** olarak değişecek ve LED yanacaktır.

    ![Bağlı durumdaki CounterFit](../../../../../translated_images/tr/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Bu kodu [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) klasöründe bulabilirsiniz.

😀 Donanıma bağlantınız başarıyla kuruldu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->