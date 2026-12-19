# Gece lambası oluşturma - Sanal IoT Donanımı

Dersin bu bölümünde sanal IoT cihazınıza bir LED ekleyecek ve bunu gece lambası oluşturmak için kullanacaksınız.

## Sanal Donanım

Gece lambası için CounterFit uygulamasında oluşturulan bir aktüatör gerekir.

Aktüatör bir **LED'dir**. Fiziksel bir IoT cihazında bu, [ışık yayan diyot](https://wikipedia.org/wiki/Light-emitting_diode) olurdu. Üzerinden akım geçtiğinde ışık yayan dijital bir aktüatördür ve 2 durumu vardır: açık ve kapalı. 1 değeri gönderildiğinde LED yanar, 0 değeri gönderildiğinde söner.

Gece lambasının sözde kod mantığı şöyledir:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Aktüatörü CounterFit'e ekleme

Sanal bir LED kullanmak için bunu CounterFit uygulamasına eklemeniz gerekir

#### Görev - aktüatörü CounterFit'e ekleme

LED'i CounterFit uygulamasına ekleyin.

1. Bu ödevin önceki bölümünde CounterFit web uygulamasını çalıştırdığınızdan emin olun. Çalışmıyorsa uygulamayı başlatın ve ışık sensörünü yeniden ekleyin.

1. Bir LED oluşturun:

    1. Şu *Aktüatör oluştur* kutusunda, *Aktüatör* bölmesinde aşağı açılır menüden *Aktüatör türü* kutusunu seçip *LED'i seçin*.

    1. Şunu ayarlayın: *Pin* değerini *5*

    1. Şunu seçin: **Ekle** düğmesiyle Pin 5'e LED ekleyin

    ![LED ayarları](../../../../../translated_images/tr/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED oluşturulur ve aktüatörler listesinde görünür.

    ![Oluşturulan LED](../../../../../translated_images/tr/counterfit-led.c0ab02de6d256ad8.webp)

    LED oluşturulduktan sonra rengini *Renk* seçicisini kullanarak değiştirebilirsiniz. Rengi seçtikten sonra **Ayarla** düğmesini seçerek rengi değiştirebilirsiniz.

### Gece lambasını programlama

Artık CounterFit ışık sensörünü ve LED'i kullanarak gece lambasını programlayabilirsiniz.

#### Görev - gece lambasını programlama

Gece lambasını programlayın.

1. Bu ödevin önceki bölümünde oluşturduğunuz gece lambası projesini VS Code'da açın. Gerekirse sanal ortamı kullandığından emin olmak için terminali kapatıp yeniden oluşturun.

1. Şunu açın: `app.py` dosyasını

1. Gerekli bir kitaplığı içe aktarmak için aşağıdaki kodu `app.py` dosyasına ekleyin. Bu kod, diğer `import` satırların altına, dosyanın en üstüne eklenmelidir.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Bu `from counterfit_shims_grove.grove_led import GroveLed` ifadesi, `GroveLed` CounterFit uygulamasında oluşturulan bir LED ile etkileşim kurmak için kod içeren CounterFit Grove shim Python kitaplıklarından bir öğe içe aktarır.

1. LED'i yöneten sınıftan bir örnek oluşturmak için, `light_sensor` bildiriminden sonra aşağıdaki kodu ekleyin:

    ```python
    led = GroveLed(5)
    ```

    Bu satır, `led = GroveLed(5)` sınıfının `GroveLed` pinine bağlanan bir örneğini oluşturur **5** ; bu, LED'in bağlı olduğu CounterFit Grove pinidir.

1. Işık düzeylerini denetlemek ve LED'i açıp kapatmak için `while` döngüsünün içine ve `time.sleep` ifadesinden önce bir denetim ekleyin:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Bu kod `light` değerini denetler. Değer 300'den küçük olduğunda `on` yöntemiyle, `GroveLed` sınıfı LED'e 1 dijital değeri göndererek LED'i yakar. Işık değeri 300'e eşit veya büyük olduğunda `off` yöntemi çağrılır ve LED'i söndürmek için 0 dijital değeri gönderilir.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Python uygulamanızı çalıştırmak için VS Code Terminal'de aşağıdaki komutu çalıştırın:

    ```sh
    python3 app.py
    ```

    Işık değerleri konsola yazdırılır.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Işık düzeyini 300'ün üstünde ve altında değiştirmek için *Değer* veya *Rastgele* ayarlarını değiştirin. LED yanıp söner.

![Işık düzeyi değiştikçe CounterFit uygulamasındaki LED'in yanıp sönmesi](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Bu kodu [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) klasöründe bulabilirsiniz.

😀 Gece lambası programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->