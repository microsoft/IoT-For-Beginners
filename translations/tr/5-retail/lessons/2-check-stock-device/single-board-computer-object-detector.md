# Nesne algılayıcınızı IoT cihazınızdan çağırın - Sanal IoT Donanımı ve Raspberry Pi

Nesne algılayıcınız yayımlandıktan sonra IoT cihazınızdan kullanılabilir.

## Görüntü sınıflandırıcı projesini kopyalama

Stok algılayıcınızın büyük bölümü, önceki bir derste oluşturduğunuz görüntü sınıflandırıcıyla aynıdır.

### Görev - görüntü sınıflandırıcı projesini kopyalama

1. Adlı bir klasör oluşturun `stock-counter` Sanal bir IoT cihazı kullanıyorsanız bilgisayarınızda, Raspberry Pi kullanıyorsanız Raspberry Pi'nizde. Sanal bir IoT cihazı kullanıyorsanız sanal ortamı kurduğunuzdan emin olun.

1. Kamera donanımını kurun.

    * Raspberry Pi kullanıyorsanız PiCamera'yı takmanız gerekir. Kamerayı tek bir konumda sabitlemek de isteyebilirsiniz; örneğin kabloyu bir kutunun veya tenekenin üzerinden sarkıtabilir ya da kamerayı çift taraflı bantla bir kutuya sabitleyebilirsiniz.
    * Sanal bir IoT cihazı kullanıyorsanız CounterFit'i ve CounterFit PyCamera uyarlama katmanını yüklemeniz gerekir. Sabit görüntüler kullanacaksanız, nesne algılayıcınızın daha önce görmediği bazı görüntüler yakalayın. Web kameranızı kullanacaksanız, algıladığınız stok ürünlerini görebileceği şekilde konumlandırıldığından emin olun.

1. Şu adımları tekrarlayın: [üretim projesinin 2. dersi](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) kameradan görüntü yakalamak için.

1. Şu adımları tekrarlayın: [üretim projesinin 2. dersi](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) görüntü sınıflandırıcıyı çağırmak için. Bu kodun büyük bölümü nesneleri algılamak için yeniden kullanılacaktır.

## Kodu sınıflandırıcıdan görüntü algılayıcıya dönüştürme

Görüntüleri sınıflandırmak için kullandığınız kod, nesneleri algılamak için kullanılan koda çok benzer. Temel fark, Custom Vision SDK'sinde çağrılan yöntem ve çağrının sonuçlarıdır.

### Görev - kodu sınıflandırıcıdan görüntü algılayıcıya dönüştürme

1. Görüntüyü sınıflandıran ve tahminleri işleyen üç kod satırını silin:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Bu üç satırı kaldırın.

1. Görüntüdeki nesneleri algılamak için aşağıdaki kodu ekleyin:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Bu kod, `detect_image` yöntemini tahminleyici üzerinde çağırarak nesne algılayıcıyı çalıştırır. Ardından, olasılığı eşik değerinin üzerinde olan tüm tahminleri toplar ve konsola yazdırır.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Bu kodu çalıştırdığınızda bir görüntü yakalanır, nesne algılayıcıya gönderilir ve algılanan nesneler yazdırılır. Sanal bir IoT cihazı kullanıyorsanız CounterFit'te uygun bir görüntü ayarlandığından veya web kameranızın seçili olduğundan emin olun. Raspberry Pi kullanıyorsanız kameranızın raftaki nesnelere baktığından emin olun.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Şu değeri ayarlamanız gerekebilir: `threshold` görüntüleriniz için uygun bir değere.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/tr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) veya [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) klasöründe.

😀 Stok sayacı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->