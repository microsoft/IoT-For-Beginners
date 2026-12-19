# Projenizi temizleyin

Her projeyi tamamladıktan sonra bulut kaynaklarınızı silmek iyi olur.

Her projenin derslerinde aşağıdakilerden bazılarını oluşturmuş olabilirsiniz:

* Bir Kaynak Grubu
* Bir IoT Hub
* IoT cihazı kayıtları
* Bir Storage Account
* Bir Functions App
* Bir Azure Maps hesabı
* Bir özel görüntü işleme projesi
* Bir Azure Container Registry
* Bir bilişsel hizmetler kaynağı

Bu kaynakların çoğunun hiçbir maliyeti olmayacaktır; ya tamamen ücretsizdir ya da ücretsiz bir katmandan yararlanıyorsunuzdur. Ücretli bir katman gerektiren hizmetleri, ücretsiz kullanım sınırları içinde kalacak düzeyde kullanmış olmanız gerekir veya bunlar yalnızca birkaç sente mal olacaktır.

Maliyetler görece düşük olsa da işiniz bittiğinde bu kaynakları silmenizde fayda var. Örneğin, ücretsiz katmanı kullanan yalnızca bir IoT Hub'a sahip olabilirsiniz; dolayısıyla başka bir tane oluşturmak isterseniz ücretli bir katman kullanmanız gerekir.

Tüm hizmetleriniz Kaynak Grupları içinde oluşturuldu; bu da yönetimi kolaylaştırır. Kaynak Grubunu silebilirsiniz; bu Kaynak Grubundaki tüm hizmetler de onunla birlikte silinir.

Kaynak Grubunu silmek için terminalinizde veya komut isteminizde aşağıdaki komutu çalıştırın:

```sh
az group delete --name <resource-group-name>
```

Şunun yerine `<resource-group-name>` ilgili Kaynak Grubunun adını yazın.

Bir onay istemi görüntülenir:

```output
Are you sure you want to perform this operation? (y/n): 
```

Girin `y` onaylamak ve Kaynak Grubunu silmek için.

Tüm hizmetlerin silinmesi biraz zaman alacaktır.

> 💁 Kaynak gruplarını silme hakkında daha fazla bilgiyi şu belgelerde bulabilirsiniz: [Microsoft Docs'ta Azure Resource Manager kaynak grubu ve kaynak silme belgeleri](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->