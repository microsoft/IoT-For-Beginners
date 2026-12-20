# Raspberry Pi Sorun Giderme Kılavuzu

Bu kılavuz, Raspberry Pi aygıtlarında IoT projelerini çalıştırırken karşılaşılan yaygın sorunlara çözümler sunar.  
IoT-For-Beginners müfredatını izleyen yeni başlayanlar için hazırlanmıştır; genel Pi geliştirme çalışmaları için de kullanışlıdır.

---

## 1. Kurulum ve Bağımlılık Hataları

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Bu durum, gerekli Python modülleri yüklenmediğinde ortaya çıkar.

**Çözüm:**
```bash
pip3 install <module_name>
```

### ❗ Betikler çalıştırılırken izin reddedildi
Genellikle GPIO, I2C veya sistem donanımına yükseltilmiş ayrıcalıklar olmadan erişmeye çalışmaktan kaynaklanır.

**Hızlı çözüm:**
```bash
sudo python3 script.py
```

**Önerilen çözüm (kullanma gereksinimini `sudo` her seferinde ortadan kaldırır):**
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

❗ I2C / SPI aygıtları algılanmıyor

1. Arayüzleri etkinleştirin:
   ```bash
   sudo raspi-config
   ```
   → **Arayüz Seçenekleri**
   
   → **I2C'yi etkinleştir** / **SPI'yi etkinleştir**
2. I2C aygıtının görünüp görünmediğini kontrol edin:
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
3. Kameranın görünüp görünmediğini kontrol edin:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Bağlantı Sorunları

| Sorun                          | Çözüm                                           |
| -------------------------------- | --------------------------------------------- |
| SSH bağlantısı reddedildi           | `sudo raspi-config → Interface Options → SSH` |
| Aygıt ağda görünmüyor    | IP adresini şu komutla kontrol edin: `hostname -I`                 |
| Yavaş Wi-Fi / kararsız bağlantı | 2,4 GHz bandını tercih edin, işletim sistemini güncelleyin                |
| Pi'ye ekransız erişilemiyor     | Önyükleme bölümüne `ssh` dosyasını ekleyin              |

---

## 5. Performans Sorunları

### ❗ Raspberry Pi yavaş çalışıyor / gecikmeli

Kullanılmayan uygulamaları kapatın

Arka plan hizmetlerini azaltın

Masaüstü gerekmiyorsa Lite OS kullanın

Güç kaynağının yeterli olduğundan emin olun (5V/3A veya üzeri)

* **CPU kullanımını / bellek yükünü kontrol edin:** 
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