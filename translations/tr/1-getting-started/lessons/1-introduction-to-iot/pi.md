# Raspberry Pi

Bir [Raspberry Pi](https://raspberrypi.org) tek kartlı bir bilgisayardır. Çok çeşitli cihazlar ve ekosistemler kullanarak sensörler ve aktüatörler ekleyebilirsiniz. Bu derslerde ise [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)adlı donanım ekosistemini kullanacağız. Pi'nizi Python ile programlayacak ve Grove sensörlerine erişeceksiniz.

![Raspberry Pi 4](../../../../../translated_images/tr/raspberry-pi-4.fd4590d308c3d456.webp)

## Kurulum

IoT donanımınız olarak Raspberry Pi kullanıyorsanız iki seçeneğiniz var: Bu derslerin tümünü Pi üzerinde çalışıp kodu doğrudan Pi'de yazabilir ya da Pi'ye uzaktan bağlanıp 'başsız' (headless) olarak çalıştırarak kodu bilgisayarınızda yazabilirsiniz.

Başlamadan önce Grove Base Hat'i de Pi'nize bağlamanız gerekir.

### Görev - kurulum

Grove Base Hat'i Pi'nize takın ve Pi'yi yapılandırın

1. Grove Base Hat'i Pi'nize bağlayın. Hat üzerindeki soket, Pi'nin tüm GPIO pinlerinin üzerine oturur; pinler boyunca sonuna kadar kaydırarak tabana sıkıca yerleşmesini sağlayın. Pi'nin üzerine oturarak onu kaplar.

    ![Grove Hat'in takılması](../../../../../images/pi-grove-hat-fitting.gif)

1. Pi'nizi nasıl programlamak istediğinize karar verin ve aşağıdaki ilgili bölüme gidin:

    * [Doğrudan Pi üzerinde çalışın](#work-directly-on-your-pi)
    * [Pi'de kod yazmak için uzaktan erişim](#remote-access-to-code-the-pi)

### Doğrudan Pi üzerinde çalışın

Doğrudan Pi'niz üzerinde çalışmak istiyorsanız Raspberry Pi OS'nin masaüstü sürümünü kullanabilir ve ihtiyacınız olan tüm araçları yükleyebilirsiniz.

#### Görev - doğrudan Pi üzerinde çalışın

Pi'nizi geliştirme için ayarlayın.

1. Pi'nizi ayarlamak için [Raspberry Pi kurulum kılavuzundaki](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) talimatları izleyin; Pi'nizi bir klavyeye/fareye/monitöre bağlayın, Wi-Fi veya Ethernet ağınıza bağlanın ve yazılımı güncelleyin.

Grove sensörleri ve aktüatörleriyle Pi'yi programlamak için cihaz kodunu yazabileceğiniz bir düzenleyici ile Grove donanımıyla etkileşim kuran çeşitli kitaplıkları ve araçları yüklemeniz gerekir.

1. Pi'niz yeniden başlatıldıktan sonra, üst menü çubuğundaki **Terminal** simgesine tıklayarak veya *Menü -> Donatılar -> Terminal*

1. İşletim sisteminin ve yüklü yazılımların güncel olduğundan emin olmak için aşağıdaki komutu çalıştırın:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove donanımı için gereken tüm kitaplıkları yüklemek üzere aşağıdaki komutları çalıştırın:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Bu işlem, Python paketlerini yüklemek için Pip ile birlikte Git'i yükleyerek başlar.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Menüyü kullanarak veya Terminal'de aşağıdaki komutu çalıştırarak Pi'yi yeniden başlatın:

    ```sh
    sudo reboot
    ```

1. Pi yeniden başlatıldıktan sonra Terminal'i tekrar açın ve yüklemek için aşağıdaki komutu çalıştırın: [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) bu, cihaz kodunuzu Python ile yazmak için kullanacağınız düzenleyicidir.

    ```sh
    sudo apt install code
    ```

    Yükleme tamamlandığında VS Code üst menüden kullanılabilir olacaktır.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance'ı yükleyin. Bu, Python dili desteği sağlayan bir VS Code uzantısıdır. Bu uzantıyı VS Code'a yükleme talimatları için [Pylance uzantısı belgelerine](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) bakın.

### Pi'de kod yazmak için uzaktan erişim

Doğrudan Pi'de kod yazmak yerine, Pi'yi klavyeye/fareye/ve monitöre bağlı olmadan, yani 'başsız' çalıştırabilir; bilgisayarınızdan Visual Studio Code kullanarak yapılandırıp kod yazabilirsiniz.

#### Pi OS'yi ayarlayın

Uzaktan kod yazmak için Pi OS'nin bir SD karta yüklenmesi gerekir.

##### Görev - Pi OS'yi ayarlayın

Başsız Pi OS'yi ayarlayın.

1. Raspberry Pi Imager'ı **indirin** Raspberry Pi OS yazılım sayfasından [ve yükleyin](https://www.raspberrypi.org/software/) SD kartı gerekirse bir adaptör kullanarak bilgisayarınıza takın

1. Raspberry Pi Imager'ı başlatın

1. Raspberry Pi Imager'da

1. seçeneğini belirleyin; ardından **İŞLETİM SİSTEMİ SEÇ** düğmesini ve *Raspberry Pi OS (Diğer)*, seçeneğini, ardından *Raspberry Pi OS Lite (32 bit)*

    ![Raspberry Pi Imager'da Raspberry Pi OS Lite seçilmiş hali](../../../../../translated_images/tr/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite, masaüstü kullanıcı arayüzü veya kullanıcı arayüzüne dayalı araçları içermeyen bir Raspberry Pi OS sürümüdür. Başsız Pi için bunlara gerek yoktur; ayrıca bu sürümün kurulumu daha küçüktür ve daha hızlı başlatılır.

1. düğmesini **DEPOLAMA ALANI SEÇ** seçin, ardından SD kartınızı seçin

1. Gelişmiş Seçenekler'i **başlatmak için** tuşuna basın `Ctrl+Shift+X`. Bu seçenekler, Raspberry Pi OS SD karta yazılmadan önce bazı ayarları yapmanıza olanak tanır.

    1. kutusunu işaretleyin **SSH'yi Etkinleştir** ve kullanıcı için bir parola belirleyin `pi` . Bu, daha sonra Pi'de oturum açmak için kullanacağınız paroladır.

    1. Pi'ye Wi-Fi üzerinden bağlanmayı planlıyorsanız **Wi-Fi'yi Yapılandır** kutusunu işaretleyin; Wi-Fi SSID'nizi ve parolanızı girip Wi-Fi ülkenizi seçin. Ethernet kablosu kullanacaksanız bunu yapmanız gerekmez. Bağlandığınız ağın bilgisayarınızın bağlı olduğu ağla aynı olduğundan emin olun.

    1. kutusunu işaretleyin **Yerel Ayarları Belirle** ve ülkenizi ve saat diliminizi ayarlayın

    1. düğmesini **KAYDET** seçin

1. düğmesini **YAZ** seçerek işletim sistemini SD karta yazın. macOS kullanıyorsanız, disk görüntülerini yazan temel aracın ayrıcalıklı erişime ihtiyacı olduğundan parolanızı girmeniz istenir.

İşletim sistemi SD karta yazılır. İşlem tamamlandığında işletim sistemi kartı çıkarır ve sizi bilgilendirir. SD kartı bilgisayarınızdan çıkarıp Pi'ye takın, Pi'ye güç verin ve düzgün biçimde başlatılması için yaklaşık 2 dakika bekleyin.

#### Pi'ye bağlanın

Bir sonraki adım Pi'ye uzaktan erişmektir. Bunu `ssh`kullanarak yapabilirsiniz; bu araç macOS, Linux ve Windows'un yeni sürümlerinde bulunur.

##### Görev - Pi'ye bağlanın

Pi'ye uzaktan erişin.

1. Bir Terminal veya Komut İstemi açın ve Pi'ye bağlanmak için aşağıdaki komutu girin:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Windows kullanıyorsanız ve eski sürümünüzde `ssh` yüklü değilse OpenSSH kullanabilirsiniz. Yükleme talimatlarını [OpenSSH yükleme belgelerinde](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. bulabilirsiniz. Bu işlem Pi'nize bağlanmalı ve parolanızı sormalıdır.

    Ağınızdaki bilgisayarları `<hostname>.local` kullanarak bulma özelliği Linux ve Windows'a görece yakın zamanda eklendi. Linux veya Windows kullanıyorsanız ve Ana Bilgisayar Adı bulunamadı hataları alıyorsanız, ZeroConf ağ iletişimini etkinleştirmek için ek yazılım yüklemeniz gerekir (Apple bunu Bonjour olarak da adlandırır):

    1. Linux kullanıyorsanız Avahi'yi aşağıdaki komutu kullanarak yükleyin:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Windows kullanıyorsanız ZeroConf'u etkinleştirmenin en kolay yolu [Windows için Bonjour Print Services'i](http://support.apple.com/kb/DL999)yüklemektir. Ayrıca [Windows için iTunes'u](https://www.apple.com/itunes/download/) da yükleyerek yardımcı programın daha yeni bir sürümünü edinebilirsiniz (bu sürüm bağımsız olarak sunulmamaktadır).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager Gelişmiş Seçenekler'de belirlediğiniz parolayı girin

#### Pi'deki yazılımı yapılandırın

Pi'ye bağlandıktan sonra işletim sisteminin güncel olduğundan emin olmanız ve Grove donanımıyla etkileşim kuran çeşitli kitaplıkları ve araçları yüklemeniz gerekir.

##### Görev - Pi'deki yazılımı yapılandırın

Yüklü Pi yazılımını yapılandırın ve Grove kitaplıklarını yükleyin.

1. oturumunuzdan `ssh` Pi'yi güncellemek ve ardından yeniden başlatmak için aşağıdaki komutu çalıştırın:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi güncellenip yeniden başlatılacaktır. Pi yeniden başlatıldığında `ssh` oturumunuz sonlanır; bu nedenle yaklaşık 30 saniye bekleyip yeniden bağlanın.

1. Yeniden bağlandığınız `ssh` oturumunuzdan Grove donanımı için gereken tüm kitaplıkları yüklemek üzere aşağıdaki komutları çalıştırın:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Bu işlem, Python paketlerini yüklemek için Pip ile birlikte Git'i yükleyerek başlar.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Aşağıdaki komutu çalıştırarak Pi'yi yeniden başlatın:

    ```sh
    sudo reboot
    ```

    oturumunuz `ssh` Pi yeniden başlatıldığında sonlanır. Yeniden bağlanmanız gerekmez.

#### VS Code'u uzaktan erişim için yapılandırın

Pi yapılandırıldıktan sonra bilgisayarınızdaki Visual Studio Code'u ((VS Code)) kullanarak Pi'ye bağlanabilirsiniz. Bu, cihaz kodunuzu Python ile yazmak için kullanacağınız ücretsiz bir geliştirici metin düzenleyicisidir.

##### Görev - VS Code'u uzaktan erişim için yapılandırın

Gerekli yazılımları yükleyin ve Pi'nize uzaktan bağlanın.

1. bilgisayarınıza VS Code'u yükleyin; bunun için [VS Code belgelerindeki](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. talimatları izleyin [VS Code Remote Development using SSH belgelerindeki](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) talimatları izleyerek gerekli bileşenleri yükleyin

1. Aynı talimatları izleyerek VS Code'u Pi'ye bağlayın

1. Bağlandıktan sonra [uzantıları yönetme](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) talimatlarını izleyerek [Pylance uzantısını](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Pi'ye uzaktan yükleyin

## Merhaba dünya

Yeni bir programlama dili veya teknolojiyle çalışmaya başlarken, geleneksel olarak metin gibi bir çıktı veren küçük bir uygulama olan 'Merhaba Dünya' uygulaması oluşturulur `"Hello World"` böylece tüm araçların doğru yapılandırıldığını gösterirsiniz.

Pi için Merhaba Dünya uygulaması, Python ve Visual Studio Code'un doğru şekilde yüklendiğinden emin olmanızı sağlayacaktır.

Bu uygulama adlı bir klasörde bulunacak `nightlight`ve bu ödevin sonraki bölümlerinde farklı kodlarla yeniden kullanılarak gece lambası uygulaması oluşturulacaktır.

### Görev - merhaba dünya

Merhaba Dünya uygulamasını oluşturun.

1. VS Code'u doğrudan Pi'de veya bilgisayarınızda başlatın ve Remote SSH uzantısını kullanarak Pi'ye bağlanın

1. VS Code Terminal'ini başlatmak için *Terminal -> Yeni Terminal'i seçin veya `` CTRL+` ``. Kullanıcının ana dizininde açılır. `pi` Kullanıcının ana dizininde açılır.

1. Kodunuz için bir dizin oluşturmak ve `app.py` adlı bir Python dosyasını bu dizinin içinde oluşturmak üzere aşağıdaki komutları çalıştırın:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. VS Code'da bu klasörü açmak için *Dosya -> Aç...* seçeneğini belirleyin ve *nightlight* klasörünü seçin, ardından **Tamam'ı seçin**

    ![VS Code'da nightlight klasörünü gösteren açma iletişim kutusu](../../../../../translated_images/tr/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. VS Code Gezgininden `app.py` dosyasını açın ve aşağıdaki kodu ekleyin:

    ```python
    print('Hello World!')
    ```

    Bu `print` fonksiyonu, kendisine iletilen değeri konsola yazdırır.

1. Python uygulamanızı çalıştırmak için VS Code Terminali'nde aşağıdaki komutu çalıştırın:

    ```sh
    python app.py
    ```

    > 💁 Python 3'e ek olarak Python 2 de yüklüyse, bu kodu çalıştırmak için açıkça `python3` komutunu çağırmanız gerekebilir (en güncel sürüm). Python 2 yüklüyse, `python` komutu Python 3 yerine Python 2'yi kullanır. Varsayılan olarak, Raspberry Pi OS'nin en yeni sürümlerinde yalnızca Python 3 yüklüdür.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Bu kodu [kod/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) klasöründe bulabilirsiniz.

😀 'Hello World' programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->