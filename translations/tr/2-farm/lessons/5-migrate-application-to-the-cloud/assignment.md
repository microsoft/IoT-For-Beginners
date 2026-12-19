# Manuel röle kontrolü ekleme

## Talimatlar

Sunucusuz kod, HTTP istekleri de dahil olmak üzere birçok farklı şey tarafından tetiklenebilir. Röle kontrolünüze manuel geçersiz kılma özelliği eklemek için HTTP tetikleyicilerini kullanabilir, böylece birinin web isteğiyle röleyi açıp kapatmasını sağlayabilirsiniz.

Bu ödev için, röleyi açıp kapatmak üzere Functions App'inize iki HTTP tetikleyicisi eklemeniz ve cihaza komut göndermek için bu derste öğrendiklerinizi yeniden kullanmanız gerekiyor.

Bazı ipuçları:

* Aşağıdaki komutla mevcut Functions App'inize bir HTTP tetikleyicisi ekleyebilirsiniz:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Şunun yerine `<trigger name>` HTTP tetikleyiciniz için kullanacağınız adı yazın. Şunun gibi bir ad kullanın: `relay_on` ve `relay_off`

* HTTP tetikleyicilerinde erişim denetimi olabilir. Varsayılan olarak, çalıştırılmaları için URL ile birlikte işleve özel bir API anahtarının iletilmesi gerekir. Bu ödev için herkesin işlevi çalıştırabilmesi amacıyla bu kısıtlamayı kaldırabilirsiniz. Bunu yapmak için HTTP tetikleyicilerine ait dosyadaki `authLevel` ayarını `function.json` aşağıdaki gibi güncelleyin:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Bu erişim denetimi hakkında daha fazla bilgiyi şu belgelerde okuyabilirsiniz: [Function access keys belgeleri](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP tetikleyicileri varsayılan olarak GET ve POST isteklerini destekler. Bu, onları web tarayıcınızı kullanarak çağırabileceğiniz anlamına gelir; web tarayıcıları GET istekleri gönderir.

    Functions App'inizi yerel olarak çalıştırdığınızda tetikleyicinin URL'sini görürsünüz:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    URL'yi tarayıcınıza yapıştırıp `return`tuşuna basın veya `Ctrl+click` (`Cmd+click` macOS'te) VS Code'daki terminal penceresinde bulunan bağlantıya tıklayarak varsayılan tarayıcınızda açın. Böylece tetikleyici çalışır.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Functions App'i dağıttığınızda HTTP tetikleyicisinin URL'si şöyle olur:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Burada `<functions app name>` Functions App'inizin adıdır, `<trigger name>` ise tetikleyicinizin adıdır.

## Değerlendirme ölçütleri

| Ölçütler | Üstün | Yeterli | Geliştirilmeli |
| -------- | --------- | -------- | ----------------- |
| HTTP tetikleyicileri oluşturma | Röleyi açıp kapatmak için uygun adlarla 2 tetikleyici oluşturdu | Uygun bir adla bir tetikleyici oluşturdu | Hiç tetikleyici oluşturamadı |
| Röleyi HTTP tetikleyicilerinden kontrol etme | Her iki tetikleyiciyi de IoT Hub'a bağlayıp röleyi uygun şekilde kontrol edebildi | Bir tetikleyiciyi IoT Hub'a bağlayıp röleyi uygun şekilde kontrol edebildi | Tetikleyicileri IoT Hub'a bağlayamadı |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->