# Mikrofonunuzu ve hoparlörlerinizi yapılandırın - Raspberry Pi

Dersin bu bölümünde Raspberry Pi'nize bir mikrofon ve hoparlör ekleyeceksiniz.

## Donanım

Raspberry Pi'nin bir mikrofona ihtiyacı vardır.

Pi'de yerleşik bir mikrofon yoktur; harici bir mikrofon eklemeniz gerekir. Bunu yapmanın birkaç yolu vardır:

* USB mikrofon
* USB kulaklık
* Hepsi bir arada USB hoparlörlü telefon
* 3,5 mm jaklı USB ses adaptörü ve mikrofon
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Bluetooth mikrofonların tümü Raspberry Pi'de desteklenmez. Bu nedenle Bluetooth mikrofonunuz veya kulaklığınız varsa eşleştirme ya da ses yakalama konusunda sorun yaşayabilirsiniz.

Raspberry Pi'lerde 3,5 mm kulaklık jakı bulunur. Kulaklık, mikrofonlu kulaklık veya hoparlör bağlamak için bunu kullanabilirsiniz. Ayrıca şu yollarla hoparlör ekleyebilirsiniz:

* Monitör veya TV üzerinden HDMI sesi
* USB hoparlörler
* USB kulaklık
* Hepsi bir arada USB hoparlörlü telefon
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 3,5 mm jaka veya JST bağlantı noktasına bağlanmış bir hoparlörle

## Mikrofonu ve hoparlörleri bağlayıp yapılandırın

Mikrofonun ve hoparlörlerin bağlanması ve yapılandırılması gerekir.

### Görev - mikrofonu bağlama ve yapılandırma

1. Uygun yöntemi kullanarak mikrofonu bağlayın. Örneğin, USB bağlantı noktalarından birine takın.

1. ReSpeaker 2-Mics Pi HAT kullanıyorsanız Grove base hat'i çıkarıp yerine ReSpeaker hat'i takabilirsiniz.

    ![ReSpeaker hat takılı bir Raspberry Pi](../../../../../translated_images/tr/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Bu dersin ilerleyen bölümlerinde bir Grove düğmesine ihtiyacınız olacak; ancak bu hat'in üzerinde yerleşik bir düğme bulunduğundan Grove base hat'e gerek yoktur.

    Hat takıldıktan sonra bazı sürücüleri yüklemeniz gerekir. Şu adresteki [Seeed başlangıç talimatlarına](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) sürücü yükleme talimatları için bakın.

    > ⚠️ Talimatlarda bir depoyu klonlamak için `git` kullanılıyor. Pi'nizde `git` yüklü değilse aşağıdaki komutu çalıştırarak yükleyebilirsiniz:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Bağlı mikrofonla ilgili bilgileri görmek için Pi'de Terminal'de veya VS Code ve uzak SSH oturumu kullanarak bağlandıysanız Terminal'de aşağıdaki komutu çalıştırın:

    ```sh
    arecord -l
    ```

    Bağlı mikrofonların bir listesini göreceksiniz. Şuna benzer bir çıktı alırsınız:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Yalnızca bir mikrofonunuz olduğunu varsayarsak, tek bir giriş görmeniz gerekir. Linux'ta mikrofonları yapılandırmak zor olabilir; bu nedenle yalnızca bir mikrofon kullanıp diğerlerini çıkarmak en kolay yoldur.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Görev - hoparlörü bağlama ve yapılandırma

1. Uygun yöntemi kullanarak hoparlörleri bağlayın.

1. Bağlı hoparlörlerle ilgili bilgileri görmek için Pi'de Terminal'de veya VS Code ve uzak SSH oturumu kullanarak bağlandıysanız Terminal'de aşağıdaki komutu çalıştırın:

    ```sh
    aplay -l
    ```

    Bağlı hoparlörlerin bir listesini göreceksiniz. Şuna benzer bir çıktı alırsınız:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Her zaman `card 0: Headphones` görürsünüz; bu, yerleşik kulaklık jakıdır. USB hoparlör gibi ek hoparlörler bağladıysanız bunlar da listelenir.

1. Yerleşik kulaklık jakına bağlı bir hoparlör veya kulaklık yerine ek bir hoparlör kullanıyorsanız, onu varsayılan olarak yapılandırmanız gerekir. Bunu yapmak için aşağıdaki komutu çalıştırın:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Bu komut, şu konumda bir yapılandırma dosyası açar: `nano`, terminal tabanlı bir metin düzenleyici. Aşağıdaki satırı bulana kadar klavyenizdeki ok tuşlarıyla aşağı kaydırın:

    ```output
    defaults.pcm.card 0
    ```

    Değeri `0` olarak değiştirip, `aplay -l`komutunun çıktısındaki listeden kullanmak istediğiniz kartın numarasını girin. Örneğin, yukarıdaki çıktıda `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`adlı ikinci bir ses kartı vardır ve kart numarası 1'dir. Bunu kullanmak için satırı şöyle güncellerdim:

    ```output
    defaults.pcm.card 1
    ```

    Bu değeri uygun kart numarasına ayarlayın. Klavyenizdeki ok tuşlarıyla sayıya gidip, metin dosyalarını düzenlerken yaptığınız gibi eski numarayı silerek yenisini yazabilirsiniz.

1. Değişiklikleri kaydedip dosyayı kapatmak için `Ctrl+x`tuşuna basın. Dosyayı kaydetmek için `y` tuşuna, ardından `return` dosya adını seçmek için basın.

### Görev - mikrofonu ve hoparlörü test etme

1. Mikrofon aracılığıyla 5 saniyelik ses kaydetmek için aşağıdaki komutu çalıştırın:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Bu komut çalışırken mikrofona konuşarak, şarkı söyleyerek, beatbox yaparak, enstrüman çalarak veya istediğiniz başka bir şekilde ses verin.

1. 5 saniye sonra kayıt durur. Sesi çalmak için aşağıdaki komutu çalıştırın:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Sesin hoparlörlerden çalındığını duyacaksınız. Hoparlörünüzün çıkış ses düzeyini gerektiği gibi ayarlayın.

1. Yerleşik mikrofon bağlantı noktasının ses düzeyini ayarlamanız veya mikrofonun kazancını değiştirmeniz gerekirse `alsamixer` yardımcı programını kullanabilirsiniz. Bu yardımcı program hakkında daha fazla bilgiyi şu sayfada bulabilirsiniz: [Linux alsamixer man sayfası](https://linux.die.net/man/1/alsamixer)

1. Ses çalarken hata alırsanız, `defaults.pcm.card` olarak belirlediğiniz kartı `alsa.conf` dosyasında kontrol edin.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->