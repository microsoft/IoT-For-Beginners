# GPS ڈیٹا پڑھیں - Raspberry Pi

اس سبق کے اس حصے میں، آپ اپنے Raspberry Pi میں GPS سینسر شامل کریں گے اور اس سے قدریں پڑھیں گے۔

## ہارڈویئر

Raspberry Pi کو GPS سینسر کی ضرورت ہے۔

آپ جو سینسر استعمال کریں گے وہ ہے [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)۔ یہ سینسر تیز اور درست مقام معلوم کرنے کے لیے متعدد GPS نظاموں سے جڑ سکتا ہے۔ سینسر کے دو حصے ہیں: سینسر کے بنیادی الیکٹرانکس اور ایک بیرونی اینٹینا، جو باریک تار سے منسلک ہوتا ہے تاکہ سیٹلائٹس سے آنے والی ریڈیو لہروں کو وصول کر سکے۔

یہ UART سینسر ہے، اس لیے GPS ڈیٹا UART کے ذریعے بھیجتا ہے۔

## GPS سینسر کو جوڑیں

Grove GPS سینسر کو Raspberry Pi سے جوڑا جا سکتا ہے۔

### کام - GPS سینسر کو جوڑیں

GPS سینسر کو جوڑیں۔

![Grove GPS سینسر](../../../../../translated_images/ur/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove کیبل کا ایک سرا GPS سینسر کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی سمت میں لگے گا۔

1. Raspberry Pi بند ہونے کی حالت میں، Grove کیبل کے دوسرے سرے کو UART ساکٹ میں لگائیں، جس پر یہ نشان درج ہے **UART** اور جو Pi سے منسلک Grove Base hat پر ہے۔ یہ ساکٹ درمیانی قطار میں، SD Card سلاٹ کے قریب والی طرف، USB پورٹس اور ایتھرنیٹ ساکٹ کے مخالف سرے پر ہے۔

    ![UART ساکٹ سے منسلک Grove GPS سینسر](../../../../../translated_images/ur/pi-gps-sensor.1f99ee2b2f652891.webp)

1. GPS سینسر کو اس طرح رکھیں کہ اس کا منسلک اینٹینا آسمان کی طرف کھلا ہو — بہتر ہے کہ اسے کھلی کھڑکی کے قریب یا باہر رکھیں۔ اینٹینا کے راستے میں کوئی رکاوٹ نہ ہو تو صاف سگنل حاصل کرنا آسان ہوتا ہے۔

## GPS سینسر کو پروگرام کریں

اب Raspberry Pi کو منسلک GPS سینسر استعمال کرنے کے لیے پروگرام کیا جا سکتا ہے۔

### کام - GPS سینسر کو پروگرام کریں

آلے کو پروگرام کریں۔

1. Pi کو آن کریں اور اس کے بوٹ ہونے کا انتظار کریں

1. GPS سینسر پر دو LEDs ہیں — ایک نیلی LED جو ڈیٹا منتقل ہونے پر چمکتی ہے، اور ایک سبز LED جو سیٹلائٹس سے ڈیٹا موصول ہونے پر ہر سیکنڈ چمکتی ہے۔ Pi آن کرتے وقت یقینی بنائیں کہ نیلی LED چمک رہی ہو۔ چند منٹ بعد سبز LED چمکنے لگے گی — اگر ایسا نہ ہو تو آپ کو اینٹینا کی جگہ بدلنے کی ضرورت پڑ سکتی ہے۔

1. VS Code کھولیں، یا تو براہ راست Pi پر، یا Remote SSH ایکسٹینشن کے ذریعے جڑیں۔

    > ⚠️ ضرورت پڑنے پر آپ [VS Code ترتیب دینے اور کھولنے کے لیے سبق 1 کی ہدایات سے رجوع کر سکتے ہیں](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Raspberry Pi کے نئے ورژنز میں، جو Bluetooth کو سپورٹ کرتے ہیں، Bluetooth کے زیرِ استعمال سیریل پورٹ اور Grove UART پورٹ کے زیرِ استعمال پورٹ کے درمیان ٹکراؤ ہوتا ہے۔ اسے ٹھیک کرنے کے لیے یہ کام کریں:

    1. VS Code ٹرمینل سے، یہ فائل ترمیم کریں `/boot/config.txt` فائل کو استعمال کرتے ہوئے `nano`، جو ٹرمینل میں متن ترمیم کرنے والا بلٹ اِن ایڈیٹر ہے۔ اس کے لیے یہ کمانڈ چلائیں:

        ```sh
        sudo nano /boot/config.txt
        ```

        > اس فائل میں VS Code کے ذریعے ترمیم نہیں کی جا سکتی، کیونکہ آپ کو اس میں `sudo` اجازتوں کے ساتھ ترمیم کرنا ہوگی، یعنی بلند سطح کی اجازت کے ساتھ۔ VS Code اس اجازت کے ساتھ نہیں چلتا۔

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        آپ اپنے آلے کے عام کی بورڈ شارٹ کٹس استعمال کرکے متن پیسٹ کر سکتے ہیں (`Ctrl+v` Windows، Linux یا Raspberry Pi OS پر، `Cmd+v` macOS پر).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. اس فائل میں کئی کلیدی/قدر کے جوڑے ہیں، جو خالی جگہوں سے جدا کیے گئے ہیں۔ کسی بھی کلیدی/قدر کے جوڑے کو ہٹا دیں جس کی کلید `console`ہو۔ وہ غالباً کچھ اس طرح دکھائی دیں گے:

        ```output
        console=serial0,115200 console=tty1 
        ```

        آپ کرسر کیز سے ان اندراجات تک جا سکتے ہیں، پھر عام `del` یا `backspace` کیز استعمال کرکے انہیں حذف کر سکتے ہیں۔

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        نیا ورژن یہ ہوگا:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. اس فائل کو محفوظ کرنے اور nano سے باہر نکلنے کے لیے اوپر دیے گئے مراحل پر عمل کریں

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. ٹرمینل سے، یہ فولڈر بنائیں `pi` صارف کی ہوم ڈائریکٹری میں، جس کا نام ہو `gps-sensor`۔ اس فولڈر میں یہ نام رکھنے والی فائل بنائیں `app.py`.

1. اس فولڈر کو VS Code میں کھولیں

1. GPS ماڈیول UART ڈیٹا سیریل پورٹ کے ذریعے بھیجتا ہے۔ اپنے Python کوڈ سے سیریل پورٹ کے ساتھ رابطہ کرنے کے لیے یہ `pyserial` Pip پیکیج انسٹال کریں:

    ```sh
    pip3 install pyserial
    ```

1. اپنی `app.py` فائل میں درج ذیل کوڈ شامل کریں:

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

    یہ کوڈ `serial` ماڈیول کو `pyserial` Pip پیکیج سے درآمد کرتا ہے۔ پھر یہ `/dev/ttyAMA0` سیریل پورٹ سے جڑتا ہے — یہ اس سیریل پورٹ کا پتہ ہے جسے Grove Pi Base Hat اپنے UART پورٹ کے لیے استعمال کرتا ہے۔ اس کے بعد یہ اس سیریل کنکشن سے پہلے سے موجود تمام ڈیٹا صاف کر دیتا ہے۔

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. یہ کوڈ چلائیں۔ آپ کو GPS سینسر کا خام آؤٹ پٹ نظر آئے گا، جو کچھ اس طرح ہوگا:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > اگر آپ کو اپنا کوڈ روکنے اور دوبارہ چلانے پر درج ذیل میں سے کوئی خرابی ملے، تو اپنے while لوپ میں ایک `try - except` بلاک شامل کریں۔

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

> 💁 آپ یہ کوڈ اس فولڈر میں تلاش کر سکتے ہیں [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) فولڈر میں۔

😀 آپ کا GPS سینسر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->