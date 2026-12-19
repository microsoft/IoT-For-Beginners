# Jupyter Notebook kullanarak GDD verilerini görselleştirme

## Talimatlar

Bu derste bir IoT sensörü kullanarak GDD verileri topladınız. İyi GDD verileri elde etmek için birkaç gün boyunca veri toplamanız gerekir. Sıcaklık verilerini görselleştirmeye ve GDD'yi hesaplamaya yardımcı olması için şu tür araçları kullanabilirsiniz [Jupyter Notebooks](https://jupyter.org) verileri analiz etmek için.

Birkaç gün boyunca veri toplayarak başlayın. IoT cihazınız çalıştığı sürece sunucu kodunuzun da sürekli çalıştığından emin olmanız gerekir; bunun için güç yönetimi ayarlarınızı düzenleyebilir veya buna benzer bir şey çalıştırabilirsiniz [sistemi etkin tutan bu Python betiği](https://github.com/jaqsparow/keep-system-active).

Sıcaklık verilerine sahip olduğunuzda, bu depodaki Jupyter Notebook'u kullanarak verileri görselleştirebilir ve GDD'yi hesaplayabilirsiniz. Jupyter not defterleri, kodu ve talimatları şu adla anılan bloklarda bir araya getirir: *hücreler*, çoğunlukla Python kodu içerir. Talimatları okuyabilir, ardından her kod bloğunu sırayla çalıştırabilirsiniz. Kodu düzenlemeniz de mümkündür. Örneğin bu not defterinde, bitkiniz için GDD'yi hesaplamakta kullanılan taban sıcaklığını değiştirebilirsiniz.

1. adlı bir klasör oluşturun `gdd-calculation`

1. İndirin [gdd.ipynb](./code-notebook/gdd.ipynb) dosyasını ve dosyayı şuraya kopyalayın `gdd-calculation` klasörüne.

1. Kopyalayın `temperature.csv` MQTT sunucusu tarafından oluşturulan dosyayı

1. Yeni bir Python sanal ortamı oluşturun `gdd-calculation` klasöründe.

1. Jupyter not defterleri için bazı pip paketlerini ve verileri yönetip çizmek için gereken kitaplıkları yükleyin:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Not defterini Jupyter'de çalıştırın:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter başlatılacak ve not defteri tarayıcınızda açılacaktır. Ölçülen sıcaklıkları görselleştirmek ve büyüme derece günlerini hesaplamak için not defterindeki talimatları izleyin.

    ![The jupyter notebook](../../../../../translated_images/tr/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Değerlendirme Ölçütleri

| Ölçütler | Üstün | Yeterli | Geliştirilmeli |
| -------- | --------- | -------- | ----------------- |
| Veri toplama | En az 2 tam günlük veri toplayın | En az 1 tam günlük veri toplayın | Bir miktar veri toplayın |
| GDD'yi hesaplama | Not defterini başarıyla çalıştırın ve GDD'yi hesaplayın | Not defterini başarıyla çalıştırın | Not defterini çalıştıramıyor |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->