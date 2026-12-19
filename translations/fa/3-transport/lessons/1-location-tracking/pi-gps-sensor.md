# خواندن داده‌های GPS — Raspberry Pi

در این بخش از درس، یک حسگر GPS به Raspberry Pi خود اضافه می‌کنید و مقادیر آن را می‌خوانید.

## سخت‌افزار

Raspberry Pi به یک حسگر GPS نیاز دارد.

حسگری که استفاده می‌کنید، یک [حسگر Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)است. این حسگر برای دریافت سریع و دقیق موقعیت، می‌تواند به چندین سامانه GPS متصل شود. حسگر از ۲ بخش تشکیل شده است: قطعات الکترونیکی اصلی حسگر و یک آنتن خارجی که با سیمی نازک متصل شده تا امواج رادیویی ماهواره‌ها را دریافت کند.

این حسگر از نوع UART است، بنابراین داده‌های GPS را از طریق UART ارسال می‌کند.

## اتصال حسگر GPS

حسگر Grove GPS را می‌توان به Raspberry Pi متصل کرد.

### وظیفه — اتصال حسگر GPS

حسگر GPS را وصل کنید.

![یک حسگر Grove GPS](../../../../../translated_images/fa/grove-gps-sensor.247943bf69b03f0d.webp)

1. یک سر کابل Grove را به سوکت حسگر GPS وصل کنید. کابل فقط از یک جهت وارد سوکت می‌شود.

1. در حالی که Raspberry Pi خاموش است، سر دیگر کابل Grove را به سوکت UART که روی Grove Base hat متصل به Pi با علامت **UART** مشخص شده است، وصل کنید. این سوکت در ردیف میانی قرار دارد، در سمتی که به شیار کارت SD نزدیک‌تر است و در انتهای مخالف درگاه‌های USB و سوکت اترنت قرار دارد.

    ![حسگر Grove GPS متصل به سوکت UART](../../../../../translated_images/fa/pi-gps-sensor.1f99ee2b2f652891.webp)

1. حسگر GPS را طوری قرار دهید که آنتن متصل به آن دیدی باز به آسمان داشته باشد؛ ترجیحاً کنار پنجره‌ای باز یا در فضای بیرون. اگر چیزی جلوی آنتن نباشد، دریافت سیگنالی واضح‌تر آسان‌تر است.

## برنامه‌نویسی حسگر GPS

اکنون می‌توان Raspberry Pi را برای استفاده از حسگر GPS متصل‌شده برنامه‌ریزی کرد.

### وظیفه — برنامه‌نویسی حسگر GPS

دستگاه را برنامه‌ریزی کنید.

1. Pi را روشن کنید و منتظر بمانید تا راه‌اندازی شود

1. حسگر GPS دو LED دارد: یک LED آبی که هنگام ارسال داده چشمک می‌زند و یک LED سبز که هنگام دریافت داده از ماهواره‌ها، هر ثانیه چشمک می‌زند. هنگام روشن کردن Pi مطمئن شوید LED آبی چشمک می‌زند. پس از چند دقیقه LED سبز نیز چشمک می‌زند؛ اگر این اتفاق نیفتاد، شاید لازم باشد آنتن را در موقعیت دیگری قرار دهید.

1. VS Code را مستقیماً روی Pi اجرا کنید یا از طریق افزونه Remote SSH متصل شوید.

    > ⚠️ در صورت نیاز می‌توانید به [دستورالعمل‌های راه‌اندازی و اجرای VS Code در درس ۱ مراجعه کنید](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. در نسخه‌های جدیدتر Raspberry Pi که از Bluetooth پشتیبانی می‌کنند، بین درگاه سریال مورد استفاده Bluetooth و درگاه مورد استفاده پورت Grove UART تداخل وجود دارد. برای رفع این مشکل، مراحل زیر را انجام دهید:

    1. در ترمینال VS Code، فایل `/boot/config.txt` را با `nano`، یک ویرایشگر متنی داخلی ترمینال، و دستور زیر ویرایش کنید:

        ```sh
        sudo nano /boot/config.txt
        ```

        > این فایل را نمی‌توان با VS Code ویرایش کرد، چون باید آن را با `sudo` مجوزها، یعنی دسترسی ارتقایافته، ویرایش کنید. VS Code با این مجوز اجرا نمی‌شود.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        می‌توانید با میان‌برهای معمول صفحه‌کلید دستگاه خود متن را جای‌گذاری کنید (`Ctrl+v` در Windows، Linux یا Raspberry Pi OS، `Cmd+v` در macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. این فایل شامل تعدادی جفت کلید/مقدار است که با فاصله از هم جدا شده‌اند. همه جفت‌های کلید/مقدار مربوط به کلید `console`را حذف کنید. احتمالاً چیزی شبیه به این خواهند بود:

        ```output
        console=serial0,115200 console=tty1 
        ```

        می‌توانید با کلیدهای جهت‌نما به این ورودی‌ها بروید و سپس با کلیدهای معمول `del` یا `backspace` آن‌ها را حذف کنید.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        نسخهٔ جدید به این شکل خواهد بود:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. برای ذخیرهٔ این فایل و خروج از nano، مراحل بالا را دنبال کنید

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. در ترمینال، پوشهٔ جدیدی در `pi` شاخهٔ خانگی کاربر با نام `gps-sensor`ایجاد کنید. در این پوشه فایلی با نام `app.py`.

1. ایجاد کنید

1. ماژول GPS داده‌های UART را از طریق درگاه سریال ارسال می‌کند. بستهٔ `pyserial` Pip را نصب کنید تا کد Python شما بتواند با درگاه سریال ارتباط برقرار کند:

    ```sh
    pip3 install pyserial
    ```

1. کد زیر را به فایل `app.py` اضافه کنید:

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

    این کد ماژول `serial` را از بستهٔ `pyserial` Pip وارد می‌کند. سپس به درگاه سریال `/dev/ttyAMA0` متصل می‌شود؛ این نشانی درگاه سریالی است که Grove Pi Base Hat برای درگاه UART خود استفاده می‌کند. سپس هر دادهٔ موجود را از این اتصال سریال پاک می‌کند.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. این کد را اجرا کنید. خروجی خام حسگر GPS را خواهید دید که چیزی شبیه به نمونهٔ زیر است:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > اگر هنگام متوقف کردن و اجرای دوبارهٔ کد، یکی از خطاهای زیر را دریافت کردید، یک بلوک `try - except` به حلقهٔ while خود اضافه کنید.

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

> 💁 این کد را می‌توانید در پوشهٔ [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) پیدا کنید.

😀 برنامهٔ حسگر GPS شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->