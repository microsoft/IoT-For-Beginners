# Bir görüntü yakalama - Sanal IoT Donanımı

Bu ders bölümünde sanal IoT cihazınıza bir kamera sensörü ekleyecek ve bu kameradan görüntüler okuyacaksınız.

## Donanım

Sanal IoT cihazı, dosyalardaki görüntüleri veya web kameranızdan alınan görüntüleri gönderen simüle edilmiş bir kamera kullanacak.

### CounterFit'e kamerayı ekleme

Sanal kamera kullanmak için CounterFit uygulamasına bir kamera eklemeniz gerekir

#### Görev - kamerayı CounterFit'e ekleme

CounterFit uygulamasına Kamerayı ekleyin.

1. Bilgisayarınızda, adlı bir klasörde yeni bir Python uygulaması oluşturun `fruit-quality-detector` ve adlı tek bir dosya içersin `app.py` ayrıca bir Python sanal ortamı oluşturup CounterFit pip paketlerini ekleyin.

    > ⚠️ Gerekirse [1. derste bir CounterFit Python projesi oluşturma ve ayarlama yönergelerine başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Picamera'nın bazı özelliklerini simüle ederek Kamera sensörleriyle iletişim kurabilen bir CounterFit shim'i yüklemek için ek bir Pip paketi yükleyin [Picamera Pip paketi](https://pypi.org/project/picamera/). Bunu, sanal ortam etkinleştirilmiş bir terminalden yüklediğinizden emin olun.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. CounterFit web uygulamasının çalıştığından emin olun

1. Bir kamera oluşturun:

    1. bölümünde *Sensör oluştur* kutusunu, *Sensörler* bölmesinde bulun; aşağı açılır *Sensör türü* kutusundan *Kamera'yı*.

    1. olarak ayarlayın *Adı* şu şekilde ayarlayın: `Picamera`

    1. Şunu seçin: **Ekle** kamerayı oluşturmak için düğmesine basın

    ![Kamera ayarları](../../../../../translated_images/tr/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera oluşturulur ve sensörler listesinde görünür.

    ![Oluşturulan kamera](../../../../../translated_images/tr/counterfit-camera.001ec52194c8ee5d.webp)

## Kamerayı programlama

Sanal IoT cihazı artık sanal kamerayı kullanacak şekilde programlanabilir.

### Görev - kamerayı programlama

Cihazı programlayın.

1. şunlardan emin olun: `fruit-quality-detector` uygulaması VS Code'da açık

1. dosyasını açın `app.py` dosyasını

1. Uygulamayı CounterFit'e bağlamak için aşağıdaki kodu dosyanın en üstüne ekleyin: `app.py` Aşağıdaki kodu dosyanıza ekleyin:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Aşağıdaki kodu `app.py` dosyanıza ekleyin:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Bu kod, gereken bazı kitaplıkları içe aktarır; bunlar arasında `PiCamera` sınıfı counterfit_shims_picamera kitaplığından

1. Kamerayı başlatmak için aşağıdaki kodu bu kodun altına ekleyin:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Bu kod bir PiCamera nesnesi oluşturur ve çözünürlüğü 640x480 olarak ayarlar. Daha yüksek çözünürlükler desteklense de görüntü sınıflandırıcı çok daha küçük görüntülerle çalışır (227x227) bu nedenle daha büyük görüntüler yakalayıp göndermeniz gerekmez.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Görüntüyü ikili veri olarak yakalamak için aşağıdaki kodu bu kodun altına ekleyin:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Bu kod, ikili verileri depolamak için bir `BytesIO` nesnesi oluşturur. Görüntü kameradan JPEG dosyası olarak okunur ve bu nesnede saklanır. Bu nesnenin, verideki konumunu belirten bir konum göstergesi vardır; böylece gerekirse sonuna daha fazla veri yazılabilir. Bu nedenle `image.seek(0)` satırı, tüm verilerin daha sonra okunabilmesi için konumu başa alır.

1. Görüntüyü bir dosyaya kaydetmek için bunun altına aşağıdaki kodu ekleyin:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Bu kod, adlı bir dosyayı `image.jpg` yazma modunda açar, ardından `BytesIO` nesnesindeki tüm verileri okur ve dosyaya yazar.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFit'teki kameranın yakalayacağı görüntüyü yapılandırın. Ya *Kaynak* değerini *Dosya*, olarak ayarlayıp bir görüntü dosyası yükleyebilir ya da *Kaynak* değerini *WebCam*, olarak ayarlayabilirsiniz; böylece görüntüler web kameranızdan yakalanır. Bir resim seçtikten veya web kameranızı belirledikten sonra **Ayarla** düğmesini seçtiğinizden emin olun.

    ![Görüntü kaynağı olarak bir dosyanın ayarlandığı CounterFit ve web kamerası önizlemesinde elinde muz tutan bir kişinin gösterildiği web kamerası](../../../../../translated_images/tr/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Bir görüntü yakalanır ve geçerli klasöre `image.jpg` adıyla kaydedilir. Bu dosyayı VS Code gezgininde görebilirsiniz. Görüntüyü görmek için dosyayı seçin. Görüntünün döndürülmesi gerekiyorsa `camera.rotation = 0` satırını gerektiği gibi güncelleyip başka bir fotoğraf çekin.

> Bu kodu [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) klasöründe bulabilirsiniz.

😀 Kamera programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->