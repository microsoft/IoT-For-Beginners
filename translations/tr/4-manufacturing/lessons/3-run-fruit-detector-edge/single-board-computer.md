# IoT Edge tabanlı görüntü sınıflandırıcısı kullanarak görüntüyü sınıflandırın - Sanal IoT Donanımı ve Raspberry Pi

Bu dersin bu bölümünde, IoT Edge cihazında çalışan Görüntü Sınıflandırıcısını kullanacaksınız.

## IoT Edge sınıflandırıcısını kullanma

IoT cihazı, IoT Edge görüntü sınıflandırıcısını kullanacak şekilde yönlendirilebilir. Görüntü Sınıflandırıcısının URL'si `http://<IP address or name>/image`, `<IP address or name>` ifadesini IoT Edge çalıştıran bilgisayarın IP adresi veya ana bilgisayar adıyla değiştirin.

Custom Vision Python kitaplığı yalnızca bulutta barındırılan modellerle çalışır; IoT Edge'de barındırılan modellerle çalışmaz. Bu nedenle sınıflandırıcıyı çağırmak için REST API'yi kullanmanız gerekir.

### Görev - IoT Edge sınıflandırıcısını kullanma

1. Şu `fruit-quality-detector` projesini, henüz açık değilse VS Code'da açın. Sanal IoT cihazı kullanıyorsanız sanal ortamın etkinleştirildiğinden emin olun.

1. Şu `app.py` dosyasını açın ve içe aktarma ifadelerini şu dosyalardan kaldırın: `azure.cognitiveservices.vision.customvision.prediction` ve `msrest.authentication`.

1. Dosyanın en üstüne aşağıdaki içe aktarmayı ekleyin:

    ```python
    import requests
    ```

1. Görüntü bir dosyaya kaydedildikten sonraki tüm kodu, şu noktadan itibaren silin: `image_file.write(image.read())` dosyanın sonuna kadar.

1. Dosyanın sonuna aşağıdaki kodu ekleyin:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Şunun yerine `<URL>` sınıflandırıcınızın URL'sini kullanın.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Kameranız bir miktar meyveye ya da uygun bir görüntü kümesine bakarken kodunuzu çalıştırın. Sanal IoT donanımı kullanıyorsanız web kameranızda meyve görünür durumda olsun. Çıktıyı konsolda göreceksiniz:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) veya [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) klasöründe.

😀 Meyve kalitesi sınıflandırıcısı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->