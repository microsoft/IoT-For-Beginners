# قراءة بيانات GPS - Raspberry Pi

في هذا الجزء من الدرس، ستضيف مستشعر GPS إلى Raspberry Pi، وتقرأ القيم منه.

## الأجهزة

يحتاج Raspberry Pi إلى مستشعر GPS.

المستشعر الذي ستستخدمه هو [مستشعر Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). يمكن لهذا المستشعر الاتصال بأنظمة GPS متعددة للحصول على تحديد سريع ودقيق للموقع. يتكون المستشعر من جزأين: المكونات الإلكترونية الأساسية للمستشعر، وهوائي خارجي متصل بها بسلك رفيع لالتقاط الموجات اللاسلكية من الأقمار الصناعية.

هذا مستشعر UART، لذا يرسل بيانات GPS عبر UART.

## توصيل مستشعر GPS

يمكن توصيل مستشعر Grove GPS بـ Raspberry Pi.

### مهمة - توصيل مستشعر GPS

وصّل مستشعر GPS.

![مستشعر GPS من Grove](../../../../../translated_images/ar/grove-gps-sensor.247943bf69b03f0d.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على مستشعر GPS. لا يمكن إدخاله إلا باتجاه واحد.

1. أثناء إيقاف تشغيل Raspberry Pi، وصّل الطرف الآخر من كابل Grove بمقبس UART المعلّم بـ **UART** على لوحة Grove Base المثبتة على Pi. يقع هذا المقبس في الصف الأوسط، على الجانب الأقرب إلى فتحة بطاقة SD، في الطرف المقابل لمنافذ USB ومقبس Ethernet.

    ![مستشعر GPS من Grove متصل بمقبس UART](../../../../../translated_images/ar/pi-gps-sensor.1f99ee2b2f652891.webp)

1. ضع مستشعر GPS بحيث تكون رؤية الهوائي المرفق للسماء واضحة، ويفضل أن يكون قرب نافذة مفتوحة أو في الخارج. يسهل استقبال إشارة أوضح عندما لا يعترض الهوائي أي شيء.

## برمجة مستشعر GPS

يمكن الآن برمجة Raspberry Pi لاستخدام مستشعر GPS المتصل به.

### مهمة - برمجة مستشعر GPS

برمج الجهاز.

1. شغّل Pi وانتظر حتى يبدأ التشغيل

1. يحتوي مستشعر GPS على مصباحي LED: أزرق يومض عند إرسال البيانات، وأخضر يومض كل ثانية عند استقبال البيانات من الأقمار الصناعية. تأكد من وميض المصباح الأزرق عند تشغيل Pi. سيومض المصباح الأخضر بعد بضع دقائق؛ وإذا لم يحدث ذلك، فقد تحتاج إلى تغيير موضع الهوائي.

1. شغّل VS Code مباشرةً على Pi، أو اتصل به عبر الإضافة Remote SSH.

    > ⚠️ يمكنك الرجوع إلى [تعليمات إعداد VS Code وتشغيله في الدرس 1 عند الحاجة](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. في إصدارات Raspberry Pi الأحدث التي تدعم Bluetooth، يوجد تعارض بين المنفذ التسلسلي الذي يستخدمه Bluetooth والمنفذ الذي يستخدمه منفذ Grove UART. لإصلاح ذلك، اتبع الخطوات التالية:

    1. من طرفية VS Code، حرّر الملف `/boot/config.txt` باستخدام `nano`، وهو محرر نصوص مدمج في الطرفية، باستخدام الأمر التالي:

        ```sh
        sudo nano /boot/config.txt
        ```

        > لا يمكن تحرير هذا الملف باستخدام VS Code، إذ يجب تحريره باستخدام `sudo` صلاحيات

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        يمكنك اللصق باستخدام اختصارات لوحة المفاتيح المعتادة على جهازك (`Ctrl+v` في Windows أو Linux أو Raspberry Pi OS، `Cmd+v` في macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. يحتوي هذا الملف على عدد من أزواج/المفتاح والقيمة المفصولة بمسافات. أزل أي أزواج/المفتاح والقيمة للمفتاح `console`. ومن المرجح أن تبدو بالشكل التالي:

        ```output
        console=serial0,115200 console=tty1 
        ```

        يمكنك الانتقال إلى هذه الإدخالات باستخدام مفاتيح الأسهم، ثم حذفها باستخدام المفتاح المعتاد `del` أو `backspace` المفتاح.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        سيكون الإصدار الجديد كما يلي:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. اتبع الخطوات أعلاه لحفظ هذا الملف والخروج من nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. من الطرفية، أنشئ مجلدًا جديدًا في `pi` الدليل الرئيسي للمستخدم باسم `gps-sensor`. أنشئ ملفًا في هذا المجلد باسم `app.py`.

1. افتح هذا المجلد في VS Code

1. ترسل وحدة GPS بيانات UART عبر منفذ تسلسلي. ثبّت حزمة `pyserial` Pip للتواصل مع المنفذ التسلسلي من شيفرة Python:

    ```sh
    pip3 install pyserial
    ```

1. أضف الشيفرة التالية إلى ملف `app.py` :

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

    تستورد هذه الشيفرة الوحدة `serial` من حزمة `pyserial` Pip. ثم تتصل بـ `/dev/ttyAMA0` المنفذ التسلسلي - وهذا هو عنوان المنفذ التسلسلي الذي تستخدمه لوحة Grove Pi Base Hat لمنفذ UART. ثم تمسح أي بيانات موجودة مسبقًا من هذا الاتصال التسلسلي.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. شغّل هذه الشيفرة. سترى المخرجات الأولية من مستشعر GPS، على نحو يشبه ما يلي:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > إذا ظهر لك أحد الأخطاء التالية عند إيقاف الشيفرة وإعادة تشغيلها، فأضف كتلة `try - except` إلى حلقة while لديك.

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

> 💁 يمكنك العثور على هذه الشيفرة في المجلد [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 نجح برنامج مستشعر GPS الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->