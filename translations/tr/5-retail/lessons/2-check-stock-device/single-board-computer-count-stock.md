# IoT cihazınızdan stok sayımı yapın - Sanal IoT Donanımı ve Raspberry Pi

Tahminler ve bunların sınırlayıcı kutuları bir arada kullanılarak görüntüdeki stok sayılabilir

## Sınırlayıcı kutuları gösterme

Yararlı bir hata ayıklama adımı olarak sınırlayıcı kutuları yalnızca yazdırmakla kalmayıp, görüntü yakalandığında diske kaydedilen görüntünün üzerine de çizebilirsiniz.

### Görev - sınırlayıcı kutuları yazdırma

1. Şundan emin olun: `stock-counter` proje VS Code'da açıktır ve sanal bir IoT cihazı kullanıyorsanız sanal ortam etkinleştirilmiştir.

1. Şu `print` ifadesini `for` döngüsünde değiştirerek sınırlayıcı kutuları konsola yazdırın:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Kamerayı raftaki bir miktar stoka doğrultarak uygulamayı çalıştırın. Sınırlayıcı kutular; sol, üst, genişlik ve yükseklik değerleri 0-1 aralığında olacak şekilde konsola yazdırılır.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Görev - görüntü üzerine sınırlayıcı kutuları çizme

1. Pip paketi [Pillow](https://pypi.org/project/Pillow/) görüntülerin üzerine çizim yapmak için kullanılabilir. Aşağıdaki komutla yükleyin:

    ```sh
    pip3 install pillow
    ```

    Sanal bir IoT cihazı kullanıyorsanız bunu etkinleştirilmiş sanal ortamın içinden çalıştırdığınızdan emin olun.

1. Aşağıdaki içe aktarma ifadesini `app.py` dosyasının başına ekleyin:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Bu, görüntüyü düzenlemek için gereken kodu içe aktarır.

1. Aşağıdaki kodu `app.py` dosyasının sonuna ekleyin:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Bu kod, daha önce kaydedilen görüntüyü düzenlemek üzere açar. Ardından tahminleri döngüyle işler, sınırlayıcı kutuları alır ve sınırlayıcı kutu değerlerini (0-1 aralığında) kullanarak sağ alt koordinatı hesaplar. Bunlar daha sonra görüntünün ilgili boyutuyla çarpılarak görüntü koordinatlarına dönüştürülür. Örneğin, 600 piksel genişliğindeki bir görüntüde sol değeri 0,5 ise bu değer 300'e dönüştürülür (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Kamerayı raftaki bir miktar stoka doğrultarak uygulamayı çalıştırın. VS Code gezgininde `image.jpg` dosyasını göreceksiniz; sınırlayıcı kutuları görmek için dosyayı seçebilirsiniz.

    ![Her bir kutunun etrafında sınırlayıcı kutular bulunan 4 kutu domates salçası](../../../../../translated_images/tr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Stok sayımı

Yukarıda gösterilen görüntüde sınırlayıcı kutular biraz örtüşüyor. Bu örtüşme çok daha fazla olsaydı sınırlayıcı kutular aynı nesneyi gösteriyor olabilirdi. Nesneleri doğru saymak için önemli ölçüde örtüşen kutuları yok saymanız gerekir.

### Görev - örtüşmeleri yok sayarak stok sayma

1. Pip paketi [Shapely](https://pypi.org/project/Shapely/) kesişimi hesaplamak için kullanılabilir. Raspberry Pi kullanıyorsanız önce bir kitaplık bağımlılığını yüklemeniz gerekir:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip paketini yükleyin:

    ```sh
    pip3 install shapely
    ```

    Sanal bir IoT cihazı kullanıyorsanız bunu etkinleştirilmiş sanal ortamın içinden çalıştırdığınızdan emin olun.

1. Aşağıdaki içe aktarma ifadesini `app.py` dosyasının başına ekleyin:

    ```python
    from shapely.geometry import Polygon
    ```

    Bu, örtüşmeyi hesaplamak için çokgenler oluşturmaya yarayan kodu içe aktarır.

1. Sınırlayıcı kutuları çizen kodun üzerine aşağıdaki kodu ekleyin:

    ```python
    overlap_threshold = 0.20
    ```

    Bu, sınırlayıcı kutuların aynı nesne olarak kabul edilmeden önce izin verilen örtüşme yüzdesini tanımlar. 0.20, %20 örtüşme anlamına gelir.

1. Shapely kullanarak örtüşmeyi hesaplamak için sınırlayıcı kutuların Shapely çokgenlerine dönüştürülmesi gerekir. Bunu yapmak için aşağıdaki işlevi ekleyin:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Bu, bir tahminin sınırlayıcı kutusunu kullanarak çokgen oluşturur.

1. Örtüşen nesneleri kaldırma mantığı, tüm sınırlayıcı kutuları karşılaştırmayı ve herhangi bir tahmin çiftinin sınırlayıcı kutuları eşik değerden daha fazla örtüşüyorsa tahminlerden birini silmeyi içerir. Tüm tahminleri karşılaştırmak için 1. tahmini 2., 3., 4. vb. tahminlerle, ardından 2. tahmini 3., 4. vb. tahminlerle karşılaştırırsınız. Aşağıdaki kod bunu yapar:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    Örtüşme, örtüşmenin bulunduğu bir çokgen döndüren Shapely'nin `Polygon.intersection` yöntemi kullanılarak hesaplanır. Ardından alan bu çokgenden hesaplanır. Bu örtüşme eşiği mutlak bir değer değildir; sınırlayıcı kutunun yüzdesi olmalıdır. Bu nedenle en küçük sınırlayıcı kutu bulunur ve örtüşme eşiği, en küçük sınırlayıcı kutunun örtüşme yüzdesi eşiğini aşmaması için örtüşme alanının ne kadar olabileceğini hesaplamakta kullanılır. Örtüşme bu değeri aşarsa tahmin silinmek üzere işaretlenir.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Kamerayı raftaki bir miktar stoka doğrultarak uygulamayı çalıştırın. Çıktı, eşik değeri aşan örtüşmeler olmadan kalan sınırlayıcı kutuların sayısını belirtir. Tahminlerin yok sayıldığını görmek için `overlap_threshold` değerini değiştirmeyi deneyin.

> 💁 Bu kodu şu klasörlerde bulabilirsiniz: [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) veya [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) klasörü.

😀 Stok sayacı programınız başarıyla tamamlandı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->