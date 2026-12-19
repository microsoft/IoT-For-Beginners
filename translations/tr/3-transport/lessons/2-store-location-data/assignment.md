# İşlev bağlamalarını inceleyin

## Talimatlar

İşlev bağlamaları, kodunuzun blob'ları blob depolama alanına kaydetmesini, bunları şu öğeden döndürerek sağlar: `main` . Azure Depolama hesabı, koleksiyon ve diğer ayrıntılar şu dosyada yapılandırılır: `function.json` .

Azure veya diğer Microsoft teknolojileriyle çalışırken en iyi bilgi kaynağı [docs.com adresindeki Microsoft belgeleridir](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). Bu ödevde, çıkış bağlamasının nasıl ayarlanacağını öğrenmek için Azure Functions bağlama belgelerini okumanız gerekir.

Başlangıç için göz atabileceğiniz bazı sayfalar:

* [Azure Functions tetikleyicileri ve bağlamaları kavramları](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions için Azure Blob depolama bağlamalarına genel bakış](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions için Azure Blob depolama çıkış bağlaması](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Değerlendirme ölçütleri

| Ölçütler | Üstün | Yeterli | Geliştirilmesi Gerekiyor |
| -------- | --------- | -------- | ----------------- |
| Blob depolama çıkış bağlamasını yapılandırma | Çıkış bağlamasını yapılandırabildi, blob'u döndürdü ve blob'un blob depolama alanında başarıyla depolanmasını sağladı | Çıkış bağlamasını yapılandırabildi veya blob'u döndürdü ancak blob'un blob depolama alanında başarıyla depolanmasını sağlayamadı |  Çıkış bağlamasını yapılandıramadı |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->