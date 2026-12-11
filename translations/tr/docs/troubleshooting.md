# Raspberry Pi Sorun Giderme Kılavuzu

Bu kılavuz, Raspberry Pi cihazlarında IoT projeleri çalıştırırken karşılaşılan yaygın sorunlara çözümler sunar.  
IoT-For-Beginners müfredatını izleyen yeni başlayanlar için tasarlanmıştır, ancak genel Pi geliştirme çalışmaları için de yararlıdır.

---

## 1. Kurulum ve Bağımlılık Hataları

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Bu durum, gerekli Python modülleri yüklü olmadığında meydana gelir.

**Çözüm:**
```bash
pip3 install <module_name>
```

### ❗ Komut dosyalarını çalıştırırken izin reddedildi
Genellikle GPIO, I2C veya sistem donanımına yükseltilmiş ayrıcalıklar olmadan erişmeye çalışmaktan kaynaklanır.

**Hızlı çözüm:**
```bash
sudo python3 script.py
```

**Önerilen çözüm (kullanmaktan kaçınır `sudo` her seferinde):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI Çalışmıyor

### ❗ `RuntimeError: No access to GPIO`

Kullanıcıyı GPIO grubuna ekleyin:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI cihazları algılanmıyor

1. Arayüzleri etkinleştirin:
   ```bash
   sudo raspi-config
   ```
   → **Arayüz Seçenekleri**
   
   → **I2C'yi etkinleştirin** / **SPI'yi etkinleştirin**
2. I2C cihazının görünüp görünmediğini kontrol edin:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Video Sorunları
❗ Kamera algılanmıyor veya başlatılamıyor

1. Kamera arayüzünü etkinleştirin:
   ```bash
   sudo raspi-config
   ```
   → **Arayüz Seçenekleri** → **Kamera** → **Etkinleştir**
2. Sistemi yeniden başlatın:
   ```bash
   sudo reboot
   ```
3. Kameranın görünür olup olmadığını kontrol edin:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Bağlantı Sorunları

| Sorun                          | Çözüm                                           |
| -------------------------------- | --------------------------------------------- |
| SSH bağlantısı reddedildi           | `sudo raspi-config → Interface Options → SSH` |
| Cihaz ağda görünmüyor    | IP'yi şu komutla kontrol edin: `hostname -I`                 |
| Yavaş Wi-Fi / kararsız bağlantı | 2,4 GHz bandını tercih edin, işletim sistemini güncelleyin                |
| Pi'ye başsız erişilemiyor     | Ekleyin `ssh` dosyasını önyükleme bölümüne              |

---

## 5. Performans Sorunları

### ❗ Raspberry Pi yavaş çalışıyor / gecikmeli

Kullanılmayan uygulamaları kapatın

Arka plan hizmetlerini azaltın

Masaüstüne ihtiyacınız yoksa Lite OS kullanın

Yeterli güç kaynağı olduğundan emin olun (5V/3A veya üzeri)

* **CPU yükünü / Bellek yükünü kontrol edin:** 
  ```bash
  top
  htop
  ```
* **Depolama sorunları:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->