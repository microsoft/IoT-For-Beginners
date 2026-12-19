# Sorun Giderme Rehberi

Bu rehber, IoT for Beginners müfredatıyla çalışırken karşılaşabileceğiniz yaygın sorunları çözmenize yardımcı olur. Kolayca gezinebilmeniz için sorunlar kategorilere ayrılmıştır.

## İçindekiler

- [Kurulum Sorunları](#installation-issues)
  - [Python Kurulumu](#python-installation)
  - [VS Code ve Eklentiler](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove Kitaplıkları](#grove-libraries)
- [Donanım Sorunları](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Sanal Cihaz (CounterFit)](#virtual-device-counterfit)
- [Bağlantı Sorunları](#connectivity-issues)
  - [WiFi Bağlantısı](#wifi-connection)
  - [Bulut Hizmetleri](#cloud-services)
  - [MQTT](#mqtt)
- [Sensör ve Aktüatör Sorunları](#sensor-and-actuator-issues)
  - [Grove Sensörleri](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon ve Hoparlör](#microphone-and-speaker)
- [Geliştirme Ortamı Sorunları](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Python Sanal Ortamları](#python-virtual-environments)
  - [Bağımlılıklar](#dependencies)
- [Performans Sorunları](#performance-issues)
- [Yaygın Hata İletileri](#common-error-messages)
- [Yardım Alma](#getting-help)

---

## Kurulum Sorunları

### Python Kurulumu

#### Sorun: Python sürümü çok eski
**Hata:** `Python 3.6 or higher is required`

**Çözüm:**
1. En yeni Python 3 sürümünü şu adresten indirin: [python.org](https://www.python.org/downloads/)
2. Windows'a kurulum sırasında "Add Python to PATH" seçeneğini işaretleyin
3. Kurulumu doğrulayın:
   ```bash
   python3 --version
   ```

#### Sorun: Birden çok Python sürümü çakışmalara neden oluyor
**Belirtiler:** Yanlış Python sürümü çalışıyor veya paketler yanlış konuma yükleniyor

**Çözüm:**
- **Windows:** Şunu kullanın: `py -3` şunun yerine: `python` Python 3'ü açıkça çağırmak için
- **macOS/Linux:** Şunu kullanın: `python3` şunun yerine: `python`
- Projeler için daima sanal ortamlar oluşturup kullanın

#### Sorun: pip komutu bulunamıyor
**Hata:** `'pip' is not recognized as an internal or external command`

**Çözüm:**
1. Şunu deneyin: `pip3` şunun yerine: `pip`
2. Ya da şunu kullanın: `python -m pip` veya `python3 -m pip`
3. Python'un PATH'e eklendiğinden emin olun (Python'u yeniden yükleyin ve seçeneği işaretleyin)

### VS Code ve Eklentiler

#### Sorun: Pylance eklentisi çalışmıyor
**Belirtiler:** Python IntelliSense, kod tamamlama veya tür denetimi yok

**Çözüm:**
1. VS Code Komut Paleti'ni açın (`Ctrl+Shift+P` veya `Cmd+Shift+P`)
2. "Python: Select Interpreter" komutunu çalıştırın
3. Doğru Python yorumlayıcısını seçin (kullanıyorsanız sanal ortamı seçin)
4. VS Code penceresini yeniden yükleyin

#### Sorun: VS Code sanal ortamı algılamıyor
**Belirtiler:** Yanlış Python yorumlayıcısı seçilmiş

**Çözüm:**
1. Terminalde sanal ortamı etkinleştirdiğinizden emin olun
2. Komut Paleti'ni açıp "Python: Select Interpreter" komutunu çalıştırın
3. Yorumlayıcıyı şu klasörden seçin: `.venv` klasörü
4. Durum çubuğunun (sol alt köşede) doğru Python sürümünü gösterdiğini kontrol edin

### PlatformIO (Wio Terminal)

#### Sorun: PlatformIO kurulumu başarısız oluyor
**Hata:** PlatformIO kurulumu sırasında çeşitli hatalar

**Çözüm:**
1. VS Code'un güncel olduğundan emin olun
2. C/C++ eklentisini önce yükleyin
3. PlatformIO'yu yükledikten sonra VS Code'u yeniden başlatın
4. İnternet bağlantınızı kontrol edin (PlatformIO büyük dosyalar indirir)

#### Sorun: PlatformIO kartı algılamıyor
**Belirtiler:** Wio Terminal'e kod yüklenemiyor

**Çözüm:**
1. Başka bir USB kablosu deneyin (bazı kablolar yalnızca şarj içindir)
2. Aygıt Yöneticisi'ni kontrol edin (Windows) veya `ls /dev/tty*` (macOS/Linux)
3. USB sürücülerini yükleyin veya güncelleyin
4. Başka bir USB bağlantı noktası deneyin
5. Önyükleyici moduna girmek için Wio Terminal'deki güç düğmesini hızlıca iki kez kaydırın

#### Sorun: PlatformIO'da derleme hataları
**Hata:** `fatal error: Arduino.h: No such file or directory`

**Çözüm:**
1. Şunu silin: `.pio` projenizdeki klasörü
2. Komut Paleti'nden "PlatformIO: Rebuild" komutunu çalıştırın
3. Şundan emin olun: `platformio.ini` doğru kart yapılandırmasına sahip:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove Kitaplıkları

#### Sorun: Raspberry Pi'de Grove kitaplığı içe aktarılamıyor
**Hata:** `ModuleNotFoundError: No module named 'grove'`

**Çözüm:**
1. Grove kitaplıklarını yeniden yükleyin:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Sanal ortam kullanıyorsanız kitaplıkları genel olarak yüklemeniz veya kopyalamanız gerekebilir
3. I2C'nin etkin olduğunu doğrulayın: `sudo raspi-config nonint do_i2c 0`

#### Sorun: Grove sensörü algılanmıyor
**Hata:** `IOError: [Errno 121] Remote I/O error`

**Çözüm:**
1. Fiziksel bağlantıları kontrol edin (Grove kablosunun tamamen takıldığından emin olun)
2. Sensörün doğru bağlantı noktasına bağlandığını doğrulayın (analog, dijital, I2C, UART)
3. Çalıştırın: `i2cdetect -y 1` cihazın I2C veri yolunda görünüp görünmediğini kontrol etmek için
4. Başka bir Grove kablosu deneyin
5. Grove Base Hat'in Raspberry Pi GPIO pinlerine düzgün oturduğundan emin olun

---

## Donanım Sorunları

### Raspberry Pi

#### Sorun: Raspberry Pi açılmıyor
**Belirtiler:** Görüntü yok, LED etkinliği yok veya gökkuşağı ekranı

**Çözüm:**
1. **Güç kaynağını kontrol edin:** Pi 4 için resmi 5V 3A USB-C güç kaynağını kullanın
2. **SD kart sorunları:** 
   - SD kartı yeniden biçimlendirin ve Raspberry Pi OS'i yeniden yükleyin
   - Başka bir SD kart deneyin (önerilen markaları kullanın)
   - SD kartın düzgün takıldığından emin olun
3. **HDMI bağlantısını kontrol edin:** Pi 4'te her iki HDMI bağlantı noktasını da deneyin; güç girişine en yakın HDMI bağlantı noktasını kullanın

#### Sorun: Raspberry Pi'ye SSH ile bağlanılamıyor
**Belirtiler:** Bağlantı reddedildi veya zaman aşımına uğradı

**Çözüm:**
1. SSH'yi etkinleştirin:
   - SD kartı Raspberry Pi Imager ile yazdırırken gelişmiş seçeneklerden SSH'yi yapılandırın
   - Ya da şu adlı boş bir dosya oluşturun: `ssh` (uzantı olmadan) önyükleme bölümünde
2. Pi'nin IP adresini bulun:
   - Yönlendiricinizin bağlı cihazlarını kontrol edin
   - Şunu kullanın: `ping raspberrypi.local` (mDNS çalışıyorsa)
   - Şu gibi ağ tarama araçlarını kullanın: `nmap` veya Angry IP Scanner
3. Ağı kontrol edin:
   - Pi'nin bilgisayarınızla aynı ağda olduğundan emin olun
   - WiFi yerine Ethernet bağlantısını deneyin
4. Kullanıcı adını/parolayı doğrulayın (varsayılan: kullanıcı adı `pi`, parola `raspberry`)

#### Sorun: Grove Base Hat tanınmıyor
**Belirtiler:** Sensörler çalışmıyor, I2C hataları

**Çözüm:**
1. Base Hat'in tüm GPIO pinlerine düzgün oturduğundan emin olun
2. Pi veya Base Hat üzerindeki bükülmüş pinleri kontrol edin
3. I2C arayüzünü etkinleştirin:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. I2C'nin çalıştığını doğrulayın: `i2cdetect -y 1`

#### Sorun: Raspberry Pi yavaş çalışıyor
**Belirtiler:** Arayüz gecikmeli, yanıt yavaş

**Çözüm:**
1. SD kart hızını kontrol edin (Class 10 veya daha iyisini ya da USB üzerinden SSD kullanın)
2. Disk alanı boşaltın: `df -h` kontrol etmek için gereksiz dosyaları silin
3. GPU belleğini şu dosyada azaltın: `raspi-config` kamera kullanmıyorsanız/ekranı yoğun biçimde kullanıyorsanız
4. Gereksiz uygulamaları kapatın
5. Pi 3 veya daha eski bir model kullanıyorsanız daha fazla RAM'e sahip Pi 4'e yükseltmeyi değerlendirin

### Wio Terminal

#### Sorun: Wio Terminal ekranı boş kalıyor
**Belirtiler:** Kod yüklendikten sonra ekrana görüntü gelmiyor

**Çözüm:**
1. Kodun ekranı başlattığını kontrol edin (TFT_eSPI kitaplığı)
2. Wio Terminal ürün yazılımını şu adresten güncelleyin: [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Ekranı başlatma kodu ekleyin:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Donanımı test etmek için PlatformIO'dan örnek taslağı yüklemeyi deneyin

#### Sorun: Wio Terminal'de WiFi çalışmıyor
**Belirtiler:** WiFi'ye bağlanılamıyor, ağ hataları

**Çözüm:**
1. **WiFi ürün yazılımını güncelleyin:** Şu yönergeleri izleyin: [Wio Terminal WiFi ürün yazılımı güncelleme kılavuzu](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **WiFi kimlik bilgilerini kontrol edin:** SSID'nin ve parolanın doğru olduğundan emin olun
3. **WiFi bandı:** Wio Terminal yalnızca 2.4GHz WiFi'yi destekler (5GHz'i değil)
4. **Sinyal gücü:** Yönlendiriciye yaklaşın
5. **Yönlendirici ayarları:** Bazı kurumsal/WPA-Enterprise ağları çalışmayabilir

#### Sorun: Wio Terminal bilgisayar tarafından tanınmıyor
**Belirtiler:** USB aygıtı algılanmıyor

**Çözüm:**
1. **Başka bir USB kablosu deneyin:** Yalnızca şarj kablosu değil, veri kablosu kullanın
2. **Önyükleyici moduna girin:** Güç düğmesini hızlıca iki kez aşağı kaydırın
   - Mavi LED yanıp sönmeli, aygıt Aygıt Yöneticisi'nde "Arduino" olarak görünmelidir
3. **Sürücüleri yükleyin (Windows):**
   - Şunu indirip yükleyin: [Seeed USB sürücüsü](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Başka bir USB bağlantı noktası deneyin:** USB çoklayıcı kullanmayın, doğrudan bağlayın
5. **Sistem USB sürücülerini güncelleyin**

#### Sorun: Wio Terminal'deki sensörler çalışmıyor
**Belirtiler:** Grove sensörleri veri okumuyor

**Çözüm:**
1. Grove kablo bağlantılarını kontrol edin
2. Doğru Grove bağlantı noktasını kullandığınızı doğrulayın (sol veya sağ)
3. Sensör için doğru kitaplıkları ekleyin
4. Sensörün güç gereksinimlerini kontrol edin
5. Sensörü kitaplıktaki örnek kodla test edin

### Sanal Cihaz (CounterFit)

#### Sorun: CounterFit uygulaması başlamıyor
**Hata:** CounterFit başlatılırken çeşitli Python hataları

**Çözüm:**
1. Sanal ortamın etkin olduğundan emin olun
2. Yükleyin/CounterFit'i yeniden yükleyin:
   ```bash
   pip install CounterFit
   ```
3. 5000 numaralı bağlantı noktasının başka bir işlem tarafından kullanılmadığını kontrol edin:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. 5000 numaralı bağlantı noktasını kullanan işlemi sonlandırın veya başka bir bağlantı noktası kullanın:
   ```bash
   counterfit --port 5001
   ```

#### Sorun: Koddan CounterFit'e bağlanılamıyor
**Hata:** Bağlantı reddedildi veya zaman aşımına uğradı

**Çözüm:**
1. CounterFit'in çalıştığını doğrulayın: Tarayıcıyı açıp şu adrese gidin: `http://127.0.0.1:5000`
2. Kodunuzdaki bağlantı URL'sinin CounterFit adresiyle eşleştiğini kontrol edin
3. Güvenlik duvarının bağlantıyı engellemediğinden emin olun
4. Hem CounterFit uygulamasını hem kodunuzu yeniden başlatmayı deneyin

#### Sorun: Sensörler CounterFit'te görünmüyor
**Belirtiler:** Oluşturulan sensörler CounterFit arayüzünde görünmüyor

**Çözüm:**
1. Kodu çalıştırmadan önce CounterFit arayüzünde sensörler oluşturun
2. Tarayıcı sayfasını yenileyin
3. Sensör türünün kodun beklediği türle eşleştiğini kontrol edin
4. Tarayıcı önbelleğini temizleyin

---

## Bağlantı Sorunları

### WiFi Bağlantısı

#### Sorun: Cihaz WiFi'ye bağlanamıyor
**Belirtiler:** Bağlantı zaman aşımına uğradı, kimlik doğrulama başarısız oldu

**Çözüm:**
1. **SSID'yi ve parolayı kontrol edin:** Kimlik bilgilerinin doğru olduğunu doğrulayın
2. **WiFi bandı:** Çoğu IoT cihazı yalnızca 2.4GHz'i destekler (5GHz'i değil)
3. **Yönlendirici ayarları:**
   - Etkinse AP yalıtımını devre dışı bırakın
   - WPA2-PSK güvenliğini kullanın (WPA3, WEP veya açık ağlardan kaçının)
   - DHCP'nin etkin olduğundan emin olun
4. **Gizli ağlar:** SSID gizliyse açıkça yapılandırmanız gerekebilir
5. **Sinyal gücü:** Cihazı yönlendiriciye yaklaştırın
6. **Parazit:** Diğer cihazlar, mikrodalga fırınlar veya duvarlar parazite neden olabilir

#### Sorun: WiFi bağlantısı sık sık kesiliyor
**Belirtiler:** Bağlantı aralıklı olarak kesiliyor

**Çözüm:**
1. Yönlendiricinin kararlılığını kontrol edin ve yeniden başlatmayı değerlendirin
2. Cihaz ürün yazılımını güncelleyin
3. DHCP yerine statik IP kullanın
4. Yönlendiriciyle aradaki mesafeyi azaltın veya WiFi menzil genişletici ekleyin
5. Diğer cihazlardan kaynaklanan parazit olup olmadığını kontrol edin
6. Güç kaynağının yeterli olduğunu doğrulayın (özellikle Raspberry Pi için)

### Bulut Hizmetleri

#### Sorun: Azure IoT Hub'a bağlanılamıyor
**Hata:** Kimlik doğrulama başarısız oldu, bağlantı reddedildi

**Çözüm:**
1. **Kimlik bilgilerini doğrulayın:**
   - Bağlantı dizesinin doğru olduğunu kontrol edin
   - Bağlantı dizesinde fazladan boşluk veya satır sonu olmadığından emin olun
2. **Cihaz kaydını kontrol edin:** Cihaz IoT Hub'a kaydedilmiş olmalıdır
3. **Güvenlik duvarı/proxy:** Giden MQTT bağlantı noktası (8883 numaralı bağlantı noktası) veya HTTPS (443 numaralı bağlantı noktası) bağlantısına izin verildiğinden emin olun
4. **IoT Hub bölgesi:** IoT Hub'ın çalıştığından ve gecikmeye neden olacak şekilde farklı bir bölgede olmadığından emin olun
5. **Kota sınırları:** Ücretsiz katman sınırlarının aşılıp aşılmadığını kontrol edin
6. **Bağlantıyı test edin:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Sorun: Azure Functions tetiklenmiyor
**Belirtiler:** İletiler gönderiliyor ancak işlev çalışmıyor

**Çözüm:**
1. Function App'in çalıştığını kontrol edin (durdurulmamış olmalı)
2. Function App ayarlarındaki bağlantı dizesini doğrulayın
3. Azure Portal'da işlev günlüklerini kontrol edin
4. Event Hub uyumlu uç noktanın doğru yapılandırıldığından emin olun
5. İleti biçiminin işlev beklentileriyle eşleştiğini doğrulayın
6. Function App hizmet planını kontrol edin (tüketim veya ayrılmış)

### MQTT

#### Sorun: MQTT bağlantısı başarısız oluyor
**Hata:** Bağlantı reddedildi, kimlik doğrulama başarısız oldu

**Çözüm:**
1. **Aracı adresi:** Aracı URL'sini doğrulayın/IP'nin doğru olduğundan emin olun
2. **Bağlantı noktası:** Bağlantı noktası numarasını kontrol edin (Şifrelenmemiş bağlantı için 1883, TLS için 8883)
3. **Kimlik doğrulama:** Kullanıcı adını doğrulayın/gerekiyorsa parola
4. **TLS/SSL:** Sertifikaların geçerli ve güvenilir olduğundan emin olun
5. **Güvenlik duvarı:** Bağlantı noktasının engellenmediğini kontrol edin
6. **Bir MQTT istemcisiyle test edin:** Test etmek için MQTT Explorer'ı veya mosquitto_pub/sub'ı kullanın

#### Sorun: MQTT iletileri alınmıyor
**Belirtiler:** İletiler yayımlanıyor ancak aboneler tarafından alınmıyor

**Çözüm:**
1. **Konu adları:** Abone konusunun yayıncı konusuyla tam olarak eşleştiğini doğrulayın
2. **QoS düzeyi:** 0 yerine QoS 1 veya 2'yi deneyin
3. **Joker karakterler:** Konu joker karakterlerinin doğru kullanıldığını kontrol edin (`+` tek düzey için, `#` çok düzey için)
4. **Saklanan iletiler:** Yayıncı, son iletiyi saklamak için retain bayrağını ayarlayabilir
5. **Bağlantı zamanlaması:** İletiler yayımlanmadan önce abonenin bağlandığından emin olun

---

## Sensör ve Aktüatör Sorunları

### Grove Sensörleri

#### Sorun: Sensör hatalı değerler döndürüyor
**Belirtiler:** Okumalar 0, -1 veya anlamsız değerler

**Çözüm:**
1. **Bağlantıları kontrol edin:** Sensörün doğru bağlandığından emin olun
2. **Doğru bağlantı noktası:** Sensörün doğru bağlantı noktası türünde olduğunu doğrulayın:
   - Analog sensörler → Analog bağlantı noktaları (A0, A2, A4)
   - Dijital sensörler → Dijital bağlantı noktaları (D5, D16, D18 vb.)
   - I2C sensörleri → I2C bağlantı noktaları
3. **Kalibrasyon:** Bazı sensörlerin kalibre edilmesi gerekir (toprak nemi, ışık)
4. **Gücü kapatıp açın:** Sensörün bağlantısını kesip yeniden bağlayın
5. **Sensör veri sayfası:** Sensör özelliklerini ve gereksinimlerini kontrol edin

#### Sorun: Kapasitif toprak nemi sensörü sürekli ıslak gösteriyor
**Belirtiler:** Toprak kuru olsa bile sensör yüksek nem gösteriyor

**Çözüm:**
1. **Kalibrasyon gerekli:** Toprak sensörlerinin kalibre edilmesi gerekir:
   - Havadaki değeri okuyun (kuru başlangıç değeri)
   - Sudaki değeri okuyun (ıslak başlangıç değeri)
   - Okumaları bu değerler arasında eşleyin
2. **Sensör kaplamasını kontrol edin:** Kaplama hasar görürse nem sensörleri bozulabilir
3. **Yerleştirme:** Sensörün toprağa tamamen yerleştirildiğinden emin olun

#### Sorun: Sıcaklık/nem sensörü okumaları hatalı
**Belirtiler:** DHT11/DHT22 yanlış sıcaklık veya nem gösteriyor

**Çözüm:**
1. **Sensörün yerleştirilmesi:** Doğrudan güneş ışığından, ısı kaynaklarından veya hava akımından kaçının
2. **Isınma süresi:** Okumadan önce sensörün açıldıktan sonra 2 saniye beklemesine izin verin
3. **Okuma sıklığı:** DHT sensörlerinin okumalar arasında zamana ihtiyacı vardır (en az 2 saniye)
4. **Yoğuşma olup olmadığını kontrol edin:** Okumaları etkileyebilir
5. **Sensör kalitesi:** DHT11, DHT22'den daha az hassastır

### Kamera

#### Sorun: Raspberry Pi'de kamera algılanmıyor
**Hata:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Çözüm:**
1. **Kamera arayüzünü etkinleştirin:**
   ```bash
   sudo raspi-config
   ```
   Interface Options → Camera → Enable bölümüne gidin
2. **Şerit kabloyu kontrol edin:** Kamera kablosunun doğru takıldığından emin olun
   - Pi Zero'da mavi taraf USB bağlantı noktalarına bakar
   - Pi 4'te mavi taraf USB bağlantı noktalarının ters yönüne bakar
3. **Ürün yazılımını güncelleyin:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Kamerayı test edin:**
   ```bash
   raspistill -o test.jpg
   ```

#### Sorun: Kamera görüntüleri düşük kaliteli
**Belirtiler:** Bulanık, karanlık veya soluk görüntüler

**Çözüm:**
1. **Odak:** Koruyucu filmi lensten çıkarın; ayarlanabiliyorsa odağı ayarlayın
2. **Aydınlatma:** Yeterli aydınlatma olduğundan emin olun
3. **Kamera ayarları:** Kodda pozlamayı, ISO'yu ve beyaz dengesini ayarlayın
4. **Sabitlik:** Kamerayı sabit tutun; gerekirse tripod kullanın
5. **Çözünürlük:** Kameranın maksimum çözünürlüğünü aşmayın

### Mikrofon ve Hoparlör

#### Sorun: Ses girişi yok/çıkışı
**Belirtiler:** Mikrofon kayıt yapmıyor, hoparlör çalmıyor

**Çözüm:**
1. **Bağlantıları kontrol edin:** Ses aygıtlarının doğru bağlandığını doğrulayın
2. **Donanımı test edin:**
   - Hoparlör: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` listelemek için, `arecord test.wav` kayıt yapmak için
3. **Ses düzeyi ayarları:** Ses düzeyini kontrol edip ayarlayın:
   ```bash
   alsamixer
   ```
4. **Ses aygıtını seçin:** Kodda doğru ses aygıtını belirtin
5. **Sürücü sorunları:** ALSA'yı güncelleyin veya ses sürücülerini yeniden yükleyin

#### Sorun: ReSpeaker HAT çalışmıyor
**Belirtiler:** Ses aygıtı algılanmıyor

**Çözüm:**
1. **Sürücüleri yükleyin:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Yüklemeyi kontrol edin:** `arecord -l` ReSpeaker'ı listelemeli
3. **Ürün yazılımını güncelleyin:** Bazı Pi OS sürümlerinde sürücü güncellemeleri gerekir
4. **Oturmasını kontrol edin:** HAT'in GPIO pinlerine doğru bağlandığından emin olun

---

## Geliştirme Ortamı Sorunları

### VS Code

#### Sorun: Terminal sanal ortamı otomatik olarak etkinleştirmiyor
**Belirtiler:** Terminal açılıyor ancak venv etkinleştirilmiyor

**Çözüm:**
1. **Python yorumlayıcısını ayarlayın:** Command Palette → "Python: Select Interpreter" → venv'i seçin
2. **VS Code'u yeniden başlatın** yorumlayıcıyı seçtikten sonra
3. **Ayarları kontrol edin:** Şuraya `settings.json`şunu ekleyin:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Sorun: Kod aygıtta çalışmıyor
**Belirtiler:** Kod çalışıyor ancak aygıtta hiçbir şey olmuyor

**Çözüm:**
1. **Kodun kaydedildiğini doğrulayın** (dosya sekmesindeki noktayı kontrol edin)
2. **Hangi Python'ın çalıştığını kontrol edin:** `which python` veya `where python`
3. **Wio Terminal için:** Kodun PlatformIO üzerinden yüklendiğinden emin olun (yükleme düğmesine tıklayın)
4. **Raspberry Pi için:** Pi'ye SSH ile bağlanın ve kodu orada çalıştırın
5. **Çıktı penceresini kontrol edin** hatalar için

#### Sorun: IntelliSense kitaplık işlevlerini göstermiyor
**Belirtiler:** İçe aktarılan modüller için otomatik tamamlama yok

**Çözüm:**
1. Kitaplığın geçerli ortama yüklendiğinden emin olun
2. VS Code penceresini yeniden yükleyin
3. Python yorumlayıcısının doğru olduğunu kontrol edin
4. Varsa tür tanımlarını yükleyin: `pip install types-<library-name>`

### Python Sanal Ortamları

#### Sorun: Sanal ortam oluşturulamıyor
**Hata:** `The virtual environment was not created successfully`

**Çözüm:**
1. **venv modülünü yükleyin:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Python ile birlikte gelmelidir
   - Windows: Python'u tüm bileşenleriyle yeniden yükleyin
2. **Python yüklemesini kontrol edin:** Python'un doğru yüklendiğini doğrulayın
3. **Tam yolu kullanın:** Şunu deneyin: `python3 -m venv .venv` açıkça python3 çağrısıyla

#### Sorun: Paketler yanlış konuma yüklendi
**Belirtiler:** Paket yüklendikten sonra içe aktarma hatası

**Çözüm:**
1. **venv'in etkinleştirildiğini doğrulayın:** Komut isteminde görünmelidir `(.venv)`
2. **pip konumunu kontrol edin:** `which pip` şurayı göstermelidir: `.venv/bin/pip`
3. **venv içine yeniden yükleyin:** venv'i etkinleştirin, ardından `pip install <package>`
4. **pip ile sudo kullanmayın** sanal ortamda

#### Sorun: Sanal ortam taşınabilir değil
**Belirtiler:** Venv, taşındıktan sonra veya başka bir bilgisayarda çalışmıyor

**Çözüm:**
1. **Venv'leri taşımayın:** Silip yeni konumda yeniden oluşturun
2. **requirements.txt kullanın:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Venv'i yeniden oluşturun:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Bağımlılıklar

#### Sorun: Paket yüklemesi başarısız oluyor
**Hata:** Yükleme sırasında çeşitli pip hataları

**Çözüm:**
1. **pip'i güncelleyin:**
   ```bash
   pip install --upgrade pip
   ```
2. **Derleme araçlarını yükleyin:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Visual Studio Build Tools'u yükleyin
3. **İnternet bağlantısını kontrol edin**
4. **Farklı bir paket dizinini deneyin:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Belirli bir sürümü yükleyin:** `pip install <package>==<version>`

#### Sorun: Bağımlılık çakışmaları
**Hata:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Çözüm:**
1. **Yeni bir sanal ortam kullanın** her proje için
2. **Paketleri güncelleyin:** `pip install --upgrade <package>`
3. **Gereksinimleri kontrol edin:** Çakışmaları bulmak için `pip check` kullanın
4. **Uyumlu sürümleri yükleyin:** requirements.txt içinde sürüm aralıklarını belirtin

---

## Performans Sorunları

### Sorun: Kod yavaş çalışıyor
**Belirtiler:** Gecikmeler, zaman aşımı, yanıt vermeyen davranışlar

**Çözüm:**
1. **Sensör okuma sıklığını azaltın:** Sensörleri çok sık okumayın
2. **Döngüleri iyileştirin:** Bekleme döngülerinden kaçının, sleep kullanın() veya gecikmeler
3. **Bellek sorunları:**
   - Gereksiz uygulamaları kapatın
   - Depolama alanını boşaltın
   - Şununla izleyin: `top` veya `htop` Pi'de
4. **SD kart hızı:** Raspberry Pi için daha hızlı bir SD kart veya SSD kullanın
5. **Ağ gecikmeleri:** Ağ çağrıları için eşzamansız işlemler kullanın

### Sorun: Bellek yetersiz hataları
**Hata:** `MemoryError` veya sistem donması

**Çözüm:**
1. **Raspberry Pi için:**
   - Gereksiz uygulamaları kapatın
   - Takas alanını artırın
   - Daha hafif bir işletim sistemi kullanın (Lite sürümü)
   - RAM'i yükseltin (Pi 4'te 2/4/ve 8 GB seçenekleri vardır)
2. **Wio Terminal için:**
   - Arabellek boyutlarını azaltın
   - Daha küçük görüntüler kullanın
   - Dize kullanımını iyileştirin
   - Bellek sızıntısı olup olmadığını kontrol edin (serbest bırakılmamış bellek)

### Sorun: Veri kaybı veya bozulması
**Belirtiler:** Eksik iletiler, bozuk dosyalar

**Çözüm:**
1. **SD kart sorunları:**
   - Kaliteli SD kartlar kullanın (ucuz olanlardan kaçının/ve sahte ürünlerden)
   - Düzenli yedekleme yapın
   - Düzgün kapatın (gücü kesip çıkarmayın)
2. **Arabellek taşması:** Kodda arabellek boyutlarını artırın
3. **Ağ güvenilirliği:** Yeniden deneme mantığı ve hata işleme uygulayın
4. **Hizmet Kalitesi:** Önemli iletiler için MQTT QoS 1 veya 2 kullanın

---

## Yaygın Hata İletileri

### `ModuleNotFoundError: No module named 'X'`
**Neden:** Paket yüklenmemiş veya sanal ortam etkinleştirilmemiş

**Çözüm:**
```bash
pip install X
```
Önce sanal ortamın etkinleştirildiğinden emin olun.

### `Permission denied` Linux'ta/macOS
**Neden:** Yükseltilmiş izin gerekiyor veya dosya izinleriyle ilgili bir sorun var

**Çözüm:**
- Sistem işlemleri için: Şunu kullanın: `sudo`
- pip için: venv ile sudo KULLANMAYIN, önce venv'i etkinleştirin
- Seri bağlantı noktası için: Kullanıcıyı dialout grubuna ekleyin: `sudo usermod -a -G dialout $USER`, ardından oturumu kapatın/ve açın

### `OSError: [Errno 98] Address already in use`
**Neden:** Bağlantı noktası zaten başka bir işlem tarafından kullanılıyor

**Çözüm:**
1. Bağlantı noktasını kullanan işlemi bulun: `lsof -i :<port>` veya `netstat -ano | findstr :<port>`
2. İşlemi sonlandırın ya da kodunuzda farklı bir bağlantı noktası kullanın

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Neden:** SSL sertifika doğrulaması başarısız oluyor

**Çözüm:**
1. Sertifikaları güncelleyin: `pip install --upgrade certifi`
2. Sistem saatinin doğru olduğunu kontrol edin: `date`
3. Yalnızca geliştirme için (üretim ortamında değil): Kodda doğrulamayı devre dışı bırakın

### `IndentationError: unexpected indent`
**Neden:** Python girintileme sorunları (sekme ve/boşlukların karıştırılması)

**Çözüm:**
1. Tutarlı girintileme kullanın (Python standardı 4 boşluktur)
2. Düzenleyiciyi sekmeler yerine boşluk kullanacak şekilde yapılandırın
3. VS Code: Şunu ayarlayın: `"editor.insertSpaces": true` ve `"editor.tabSize": 4`

### `UnicodeDecodeError` veya `UnicodeEncodeError`
**Neden:** Karakter kodlaması sorunları

**Çözüm:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Yardım Alma

Bu sorun giderme adımlarını denediyseniz ve hâlâ sorun yaşıyorsanız:

### 1. Mevcut Kaynakları Kontrol Edin
- **Belgeler:** Şunları inceleyin: [README](README.md) ve ders yönergeleri
- **Donanım kılavuzları:** Şurayı kontrol edin: [hardware.md](hardware.md) donanıma özgü bilgiler için
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) Grove bileşenleri hakkında bilgi için

### 2. Benzer Sorunları Arayın
- **GitHub Sorunları:** Şurada arayın: [mevcut sorunlar](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Hata iletilerini arayın
- **Aygıt forumları:** Raspberry Pi veya Arduino forumlarını kontrol edin

### 3. GitHub Sorunu Oluşturun
Bir çözüm bulamazsanız:
1. Şuraya gidin: [GitHub Sorunları](https://github.com/microsoft/IoT-For-Beginners/issues)
2. "New Issue" seçeneğine tıklayın
3. Şunları sağlayın:
   - Sorunun açık bir açıklaması
   - Yeniden oluşturma adımları
   - Hata iletileri (tam metin)
   - Donanım/ve yazılım sürümleri
   - Şimdiye kadar denedikleriniz
   - İlgiliyse ekran görüntüleri

### 4. Topluluğa Katılın
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. İyi Hata Raporları Sunun
İyi bir hata raporu şunları içerir:
- **Ortam:** İşletim sistemi, Python sürümü, kullanılan donanım
- **Yeniden oluşturma adımları:** Soruna yol açan tam adımlar
- **Beklenen davranış:** Ne olması gerektiği
- **Gerçek davranış:** Gerçekte ne olduğu
- **Hata iletileri:** Ekran görüntüleri değil, tam hata metni
- **Kod:** Sorunu yeniden oluşturan en basit kod örneği

---

## Önleme İpuçları

### Genel En İyi Uygulamalar
1. **Yedekleri saklayın:** Çalışan SD kartlarının düzenli yedekleri/kod yedekleri
2. **Değişiklikleri belgeleyin:** İşe yarayanları yorumlarda not edin
3. **Sürüm denetimi:** Kod değişikliklerini izlemek için git kullanın
4. **Aşamalı olarak test edin:** Küçük değişiklikleri birleştirmeden önce test edin
5. **Hata mesajlarını okuyun:** Genellikle neyin yanlış olduğunu tam olarak söylerler
6. **Düzenli olarak güncelleyin:** Yazılımı/aygıt yazılımını güncel tutun
7. **Kaliteli bileşenler kullanın:** Ucuz kablolardan/güç kaynaklarından kaçının
8. **Kararlı güç:** Uygun bir güç kaynağı kullanın (özellikle Pi için)

### Geliştirme İş Akışı
1. **Basit başlayın:** Çalışan örnek kodla başlayın
2. **Her seferinde tek bir değişiklik yapın:** Sorunun kaynağını bulmak kolaylaşır
3. **Sık sık test edin:** Sorunları erkenden yakalayın
4. **Düzenli tutun:** Dosyaları ve kodu mantıklı bir şekilde düzenleyin
5. **Koda yorum ekleyin:** Gelecekteki kendiniz buna minnettar kalacak

---

*Bu sorun giderme kılavuzu topluluk tarafından güncel tutulmaktadır. Burada listelenmeyen bir soruna çözüm bulursanız, lütfen [katkıda bulunmayı](CONTRIBUTING.md) başkalarına yardımcı olmak için değerlendirin!!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->