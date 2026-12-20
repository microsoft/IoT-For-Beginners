# GPS verilerini oku - Raspberry Pi

Bu ders bölümünde Raspberry Pi'nize bir GPS sensörü ekleyecek ve sensörden değerler okuyacaksınız.

## Donanım

Raspberry Pi bir GPS sensörüne ihtiyaç duyar.

Kullanacağınız sensör, bir [Grove GPS Air530 sensörüdür](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Bu sensör, hızlı ve doğru konum belirleme için birden fazla GPS sistemine bağlanabilir. Sensör 2 parçadan oluşur: sensörün temel elektroniği ve uydulardan gelen radyo dalgalarını yakalamak için ince bir kabloyla bağlanan harici anten.

Bu bir UART sensörüdür; GPS verilerini UART üzerinden gönderir.

## GPS sensörünü bağlayın

Grove GPS sensörü Raspberry Pi'ye bağlanabilir.

### Görev - GPS sensörünü bağlayın

GPS sensörünü bağlayın.

![Bir Grove GPS sensörü](../../../../../translated_images/tr/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove kablosunun bir ucunu GPS sensöründeki sokete takın. Yalnızca tek yönde takılabilir.

1. Raspberry Pi kapalıyken Grove kablosunun diğer ucunu, Pi'ye takılı Grove Base hat üzerindeki **UART** işaretli sokete bağlayın. Bu soket orta sırada, SD Kart yuvasına en yakın tarafta, USB bağlantı noktaları ve ethernet soketinin diğer ucundadır.

    ![UART soketine bağlı Grove GPS sensörü](../../../../../translated_images/tr/pi-gps-sensor.1f99ee2b2f652891.webp)

1. GPS sensörünü, takılı anteni gökyüzünü görecek şekilde konumlandırın; tercihen açık bir pencerenin yanına veya dışarıya yerleştirin. Antenin önünde engel olmadığında daha net bir sinyal almak kolaylaşır.

## GPS sensörünü programlayın

Artık Raspberry Pi, bağlı GPS sensörünü kullanacak şekilde programlanabilir.

### Görev - GPS sensörünü programlayın

Aygıtı programlayın.

1. Pi'yi açın ve başlatılmasını bekleyin

1. GPS sensöründe 2 LED bulunur: veri aktarılırken yanıp sönen mavi bir LED ve uydulardan veri alırken her saniye yanıp sönen yeşil bir LED. Pi'yi açtığınızda mavi LED'in yanıp söndüğünden emin olun. Birkaç dakika sonra yeşil LED yanıp sönecektir; yanıp sönmezse antenin yerini değiştirmeniz gerekebilir.

1. VS Code'u doğrudan Pi'de başlatın veya Remote SSH uzantısı aracılığıyla bağlanın.

    > ⚠️ Gerekirse [VS Code'u kurma ve başlatma talimatları için 1. derse bakabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth'u destekleyen daha yeni Raspberry Pi sürümlerinde, Bluetooth için kullanılan seri bağlantı noktası ile Grove UART bağlantı noktası arasında çakışma olur. Bunu düzeltmek için aşağıdakileri yapın:

    1. VS Code terminalinden şu komutla `/boot/config.txt` dosyasını `nano`yerleşik bir terminal metin düzenleyicisi olan nano'yu kullanarak düzenleyin:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Bu dosyayı VS Code ile düzenleyemezsiniz; dosyayı `sudo` izinleriyle, yükseltilmiş bir izin düzeyiyle düzenlemeniz gerekir. VS Code bu izinle çalışmaz.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Aygıtınızdaki normal klavye kısayollarını kullanarak yapıştırabilirsiniz (`Ctrl+v` Windows, Linux veya Raspberry Pi OS'te, `Cmd+v` macOS'te).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Bu dosyada boşluklarla ayrılmış birkaç anahtar/değer çifti bulunur. Şu anahtar/için olan anahtar/değer çiftlerini kaldırın `console`. Muhtemelen şöyle görünürler:

        ```output
        console=serial0,115200 console=tty1 
        ```

        İmleç tuşlarını kullanarak bu girdilere gidebilir, ardından normal `del` veya `backspace` tuşlarını kullanarak silebilirsiniz.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Yeni sürüm şöyle olacaktır:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Bu dosyayı kaydedip nano'dan çıkmak için yukarıdaki adımları izleyin

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Terminalden, `pi` kullanıcının ana dizininde `gps-sensor`adlı yeni bir klasör oluşturun. Bu klasörün içinde adlı bir dosya oluşturun `app.py`.

1. Bu klasörü VS Code'da açın

1. GPS modülü UART verilerini seri bağlantı noktası üzerinden gönderir. Python kodunuzdan seri bağlantı noktasına bağlanmak için `pyserial` Pip paketini yükleyin:

    ```sh
    pip3 install pyserial
    ```

1. Aşağıdaki kodu `app.py` dosyanıza ekleyin:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Bu kod, `serial` modülünü `pyserial` Pip paketinden içe aktarır. Ardından `/dev/ttyAMA0` seri bağlantı noktasına bağlanır; bu, Grove Pi Base Hat'in UART bağlantı noktası için kullandığı seri bağlantı noktasının adresidir. Sonra bu seri bağlantısında bulunan tüm verileri temizler.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Bu kodu çalıştırın. GPS sensöründen aşağıdakine benzer ham çıktıyı göreceksiniz:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Kodunuzu durdurup yeniden başlatırken aşağıdaki hatalardan biriyle karşılaşırsanız while döngünüze bir `try - except` bloğu ekleyin.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) klasöründe.

😀 GPS sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->