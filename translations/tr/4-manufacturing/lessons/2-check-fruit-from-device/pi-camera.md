# Görüntü yakalama - Raspberry Pi

Bu ders bölümünde Raspberry Pi'nize bir kamera sensörü ekleyecek ve kameradan görüntüler okuyacaksınız.

## Donanım

Raspberry Pi'nin bir kameraya ihtiyacı var.

Kullanacağınız kamera [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Bu kamera Raspberry Pi ile çalışacak şekilde tasarlanmıştır ve Pi üzerindeki özel bir konektöre bağlanır.

> 💁 Bu kamera, [Mobile Industry Processor Interface Alliance tarafından geliştirilen bir protokol olan Camera Serial Interface](https://wikipedia.org/wiki/Camera_Serial_Interface)protokolünü kullanır; MIPI-CSI olarak bilinir. Bu, görüntü göndermek için kullanılan özel bir protokoldür

## Kamerayı bağlama

Kamera, bir şerit kablo kullanılarak Raspberry Pi'ye bağlanabilir.

### Görev - kamerayı bağlama

![Bir Raspberry Pi kamerası](../../../../../translated_images/tr/pi-camera-module.4278753c31bd6e75.webp)

1. Pi'yi kapatın.

1. Kamerayla birlikte gelen şerit kabloyu kameraya bağlayın. Bunun için yuvadaki siyah plastik klipsi hafifçe çekerek biraz dışarı çıkarın, ardından kabloyu mavi tarafı lensten uzağa, metal pin şeritleri lense bakacak şekilde sokete kaydırarak takın. Kablo tamamen içeri girdiğinde siyah plastik klipsi yerine itin.

    Klipsi nasıl açacağınızı ve kabloyu nasıl takacağınızı gösteren bir animasyonu şu [Raspberry Pi Kamera modülüyle Başlangıç belgelerinde](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Kamera modülüne takılmış şerit kablo](../../../../../translated_images/tr/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Grove Base Hat'i Pi'den çıkarın.

1. Şerit kabloyu Grove Base Hat'teki kamera yuvasından geçirin. Kablonun mavi tarafının, şu etiketlere sahip analog bağlantı noktalarına baktığından emin olun: **A0**, **A1** vb.

    ![Grove Base Hat'ten geçirilen şerit kablo](../../../../../translated_images/tr/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Şerit kabloyu Pi'deki kamera bağlantı noktasına takın. Siyah plastik klipsi tekrar yukarı çekin, kabloyu takın ve klipsi yerine itin. Kablonun mavi tarafı USB ve Ethernet bağlantı noktalarına bakmalıdır.

    ![Pi'deki kamera soketine bağlanan şerit kablo](../../../../../translated_images/tr/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat'i yeniden takın

## Kamerayı programlama

Raspberry Pi artık kamerayı kullanacak şekilde [PiCamera](https://pypi.org/project/picamera/) Python kitaplığı kullanılarak programlanabilir.

### Görev - eski kamera modunu etkinleştirme

Ne yazık ki Raspberry Pi OS Bullseye'ın piyasaya sürülmesiyle birlikte işletim sistemiyle gelen kamera yazılımı değişti; bu nedenle PiCamera artık varsayılan olarak çalışmıyor. PiCamera2 adlı bir alternatif geliştiriliyor, ancak henüz kullanıma hazır değil.

Şimdilik PiCamera'nın çalışmasını sağlamak için Pi'nizi eski kamera moduna alabilirsiniz. Kamera soketi de varsayılan olarak devre dışıdır, ancak eski kamera yazılımını açmak soketi otomatik olarak etkinleştirir.

1. Pi'yi açın ve başlamasını bekleyin

1. VS Code'u doğrudan Pi'de başlatın veya Remote SSH eklentisiyle bağlanın.

1. Terminalinizde aşağıdaki komutları çalıştırın:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Bu işlem eski kamera yazılımını etkinleştiren bir ayarı değiştirir ve ardından bu ayarın etkili olması için Pi'yi yeniden başlatır.

1. Pi'nin yeniden başlamasını bekleyin, ardından VS Code'u yeniden başlatın.

### Görev - kamerayı programlama

Cihazı programlayın.

1. Terminalden, `pi` kullanıcının ana dizininde adlı `fruit-quality-detector`dosyasını oluşturun. Bu klasörde adlı bir dosya oluşturun `app.py`.

1. Bu klasörü VS Code'da açın

1. Kamerayla etkileşim kurmak için PiCamera Python kitaplığını kullanabilirsiniz. Pip paketini aşağıdaki komutla yükleyin:

    ```sh
    pip3 install picamera
    ```

1. Aşağıdaki kodu `app.py` dosyanıza ekleyin:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Bu kod, `PiCamera` kitaplığı da dahil olmak üzere gereken bazı kitaplıkları içe aktarır.

1. Kamerayı başlatmak için aşağıdaki kodu ekleyin:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Bu kod bir PiCamera nesnesi oluşturur ve çözünürlüğü 640x480 olarak ayarlar. Daha yüksek çözünürlükler desteklense de (3280x2464'e kadar), görüntü sınıflandırıcı çok daha küçük görüntülerle çalışır (227x227) bu nedenle daha büyük görüntüleri yakalayıp göndermeye gerek yoktur.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/tr/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kameranın başlatılması birkaç saniye sürer; bu nedenle `time.sleep(2)`

1. Görüntüyü ikili veri olarak yakalamak için aşağıdaki kodu ekleyin:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Bu kod, ikili verileri depolamak için bir `BytesIO` nesnesi oluşturur. Görüntü kameradan JPEG dosyası olarak okunur ve bu nesnede saklanır. Bu nesnenin, gerektiğinde sona daha fazla veri yazılabilmesi için veriler içindeki konumunu takip eden bir konum göstergesi vardır; bu nedenle `image.seek(0)` satırı bu konumu başa alır, böylece daha sonra tüm veriler okunabilir.

1. Bunun altına, görüntüyü bir dosyaya kaydetmek için aşağıdakileri ekleyin:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Bu kod, `image.jpg` adlı bir dosyayı yazma modunda açar, ardından `BytesIO` nesnesindeki tüm verileri okur ve dosyaya yazar.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Kamerayı bir nesneye doğrultun ve bu kodu çalıştırın.

1. Bir görüntü yakalanıp geçerli klasöre `image.jpg` adıyla kaydedilir. Bu dosyayı VS Code gezgininde görebilirsiniz. Görüntüyü görüntülemek için dosyayı seçin. Döndürülmesi gerekiyorsa `camera.rotation = 0` satırını gerektiği gibi güncelleyin ve başka bir fotoğraf çekin.

> 💁 Bu kodu [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) klasöründe bulabilirsiniz.

😀 Kamera programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->