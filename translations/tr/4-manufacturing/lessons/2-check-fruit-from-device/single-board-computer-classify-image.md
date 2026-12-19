# Bir görüntüyü sınıflandırma - Sanal IoT Donanımı ve Raspberry Pi

Dersin bu bölümünde, kamera tarafından yakalanan görüntüyü sınıflandırması için Custom Vision hizmetine göndereceksiniz.

## Görüntüleri Custom Vision'a gönderme

Custom Vision hizmetinde, görüntüleri sınıflandırmak için kullanabileceğiniz bir Python SDK'sı bulunur.

### Görev - görüntüleri Custom Vision'a gönderme

1. VS Code'da `fruit-quality-detector` klasörünü açın. Sanal bir IoT cihazı kullanıyorsanız terminalde sanal ortamın çalıştığından emin olun.

1. Görüntüleri Custom Vision'a göndermek için kullanılan Python SDK'sı bir Pip paketi olarak sunulur. Aşağıdaki komutla yükleyin:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Aşağıdaki import ifadelerini dosyanın en üstüne ekleyin: `app.py` dosya:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Bu, Custom Vision kitaplıklarından bazı modülleri içe aktarır: biri tahmin anahtarıyla kimlik doğrulaması yapmak, diğeri ise Custom Vision'ı çağırabilen bir tahmin istemcisi sınıfı sağlamak için kullanılır.

1. Aşağıdaki kodu dosyanın sonuna ekleyin:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    şunu `<prediction_url>` ile değiştirin. Bu URL'yi dersin önceki bölümündeki *Tahmin URL'si* iletişim kutusundan kopyalamıştınız. Şunu `<prediction key>` aynı iletişim kutusundan kopyaladığınız tahmin anahtarıyla değiştirin.

1. sağlanan tahmin URL'si *Tahmin URL'si* iletişim kutusu, REST uç noktasını doğrudan çağırmak üzere tasarlanmıştır. Python SDK'sı URL'nin bazı bölümlerini farklı yerlerde kullanır. Bu URL'yi gereken parçalara ayırmak için aşağıdaki kodu ekleyin:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Bu işlem URL'yi böler ve `https://<location>.api.cognitive.microsoft.com`uç noktasını, proje kimliğini ve yayımlanan yinelemenin adını çıkarır.

1. Aşağıdaki kodla tahmini gerçekleştirecek bir tahmin nesnesi oluşturun:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    öğeleri `prediction_credentials` tahmin anahtarını kapsüller. Bunlar daha sonra uç noktaya işaret eden bir tahmin istemcisi nesnesi oluşturmak için kullanılır.

1. Aşağıdaki kodu kullanarak görüntüyü Custom Vision'a gönderin:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Bu işlem görüntüyü başa sarar, ardından tahmin istemcisine gönderir.

1. Son olarak, sonuçları aşağıdaki kodla gösterin:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Bu işlem, döndürülen tüm tahminleri döngüye alır ve terminalde gösterir. Döndürülen olasılıklar 0 ile 1 arasında kayan noktalı sayılardır; 0, etiketle eşleşme olasılığının %0, 1 ise %100 olduğu anlamına gelir.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Kameranızı bir meyveye, uygun bir görüntü kümesine ya da sanal IoT donanımı kullanıyorsanız web kameranızda görünen bir meyveye doğrultarak kodunuzu çalıştırın. Konsolda aşağıdaki çıktıyı göreceksiniz:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Çekilen görüntüyü ve bu değerleri Custom Vision'daki **Tahminler** sekmesinde görebilirsiniz.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/tr/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) veya [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) klasöründe.

😀 Meyve kalitesi sınıflandırıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->