# IoT cihazınızdan nesne algılayıcınızı çağırın - Wio Terminal

Nesne algılayıcınız yayımlandıktan sonra IoT cihazınızdan kullanılabilir.

## Görüntü sınıflandırıcısı projesini kopyalayın

Stok algılayıcınızın büyük bölümü, önceki bir derste oluşturduğunuz görüntü sınıflandırıcısıyla aynıdır.

### Görev - görüntü sınıflandırıcısı projesini kopyalayın

1. ArduCam'inizi Wio Terminal'inize bağlayın ve şu adımları izleyin: [üretim projesinin 2. dersi](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Ayrıca kamerayı tek bir konumda sabitlemek isteyebilirsiniz; örneğin kabloyu bir kutunun ya da konservenin üzerine asabilir veya kamerayı çift taraflı bantla bir kutuya sabitleyebilirsiniz.

1. PlatformIO kullanarak yepyeni bir Wio Terminal projesi oluşturun. Bu projeyi şu adla adlandırın: `stock-counter`.

1. Şu adımları tekrarlayın: [üretim projesinin 2. dersi](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) kameradan görüntü yakalamak için.

1. Şu adımları tekrarlayın: [üretim projesinin 2. dersi](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) görüntü sınıflandırıcısını çağırmak için. Bu kodun büyük bölümü nesneleri algılamak için yeniden kullanılacaktır.

## Kodu sınıflandırıcıdan görüntü algılayıcıya dönüştürün

Görüntüleri sınıflandırmak için kullandığınız kod, nesneleri algılamak için kullanılan koda çok benzer. Temel fark, Custom Vision'dan aldığınız ve çağrılan URL ile çağrının sonuçlarıdır.

### Görev - kodu sınıflandırıcıdan görüntü algılayıcıya dönüştürün

1. Aşağıdaki include yönergesini `main.cpp` dosyasının en üstüne ekleyin:

    ```cpp
    #include <vector>
    ```

1. Şu `classifyImage` işlevini şu şekilde yeniden adlandırın: `detectStock`, hem işlevin adını hem de `buttonPressed` işlevindeki çağrıyı.

1. Şu `detectStock` işlevinin üzerinde, düşük olasılığa sahip algılamaları filtrelemek için bir eşik değeri tanımlayın:

    ```cpp
    const float threshold = 0.3f;
    ```

    Yalnızca etiket başına tek bir sonuç döndüren görüntü sınıflandırıcısının aksine, nesne algılayıcı birden fazla sonuç döndürür; bu nedenle düşük olasılıklı sonuçların filtrelenmesi gerekir.

1. Şu `detectStock` işlevinin üzerinde, tahminleri işlemek için bir işlev tanımlayın:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Bu, tahmin listesini alır ve bunları seri monitörüne yazdırır.

1. Şu `detectStock` işlevinde, tahminler arasında döngü oluşturan `for` döngüsünün içeriğini aşağıdakiyle değiştirin:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Bu kod tahminler arasında döngü oluşturur ve olasılıkları eşikle karşılaştırır. Olasılığı eşikten yüksek olan tüm tahminler bir `list` öğesine eklenir ve `processPredictions` işlevine aktarılır.

1. Kodunuzu yükleyip çalıştırın. Kamerayı raftaki nesnelere doğrultun ve C düğmesine basın. Çıktıyı seri monitöründe göreceksiniz:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 `threshold` görüntüleriniz için uygun bir değere ayarlamanız gerekebilir.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/tr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Bu kodu şu [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) klasöründe bulabilirsiniz.

😀 Stok sayacı programınız başarıyla çalıştı!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->