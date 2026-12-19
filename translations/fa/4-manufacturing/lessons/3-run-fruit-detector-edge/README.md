# آشکارساز میوه‌تان را در لبه اجرا کنید

![نمایی کلی از این درس به‌شکل طرح‌واره](../../../../../translated_images/fa/lesson-17.bc333c3c35ba8e42.webp)

> طرح‌واره از [نیتیا ناراسیمهان](https://github.com/nitya). برای دیدن نسخه بزرگ‌تر، روی تصویر کلیک کنید.

این ویدئو نمایی کلی از اجرای طبقه‌بندهای تصویر روی دستگاه‌های اینترنت اشیا را ارائه می‌دهد؛ موضوعی که در این درس بررسی می‌شود.

[![هوش مصنوعی Custom Vision در Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## آزمون پیش از درس

[آزمون پیش از درس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## مقدمه

در درس قبل، از طبقه‌بند تصویرتان برای دسته‌بندی میوه‌های رسیده و نارس استفاده کردید و تصویری را که دوربین دستگاه اینترنت اشیای شما ثبت کرده بود، از طریق اینترنت به یک سرویس ابری فرستادید. این درخواست‌ها زمان می‌برند، هزینه دارند و بسته به نوع داده‌های تصویری که استفاده می‌کنید، ممکن است پیامدهایی برای حریم خصوصی داشته باشند.

در این درس یاد می‌گیرید چگونه مدل‌های یادگیری ماشین را اجرا کنید (یادگیری ماشین) در لبه؛ یعنی روی دستگاه‌های اینترنت اشیا که در شبکه خودتان اجرا می‌شوند، نه در ابر. با مزایا و معایب رایانش لبه در مقایسه با رایانش ابری، روش استقرار مدل هوش مصنوعی در لبه و نحوه دسترسی به آن از دستگاه اینترنت اشیایتان آشنا می‌شوید.

در این درس این موارد را بررسی می‌کنیم:

* [رایانش لبه](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [ثبت دستگاه IoT Edge](#register-an-iot-edge-device)
* [راه‌اندازی دستگاه IoT Edge](#set-up-an-iot-edge-device)
* [صادر کردن مدل](#export-your-model)
* [آماده‌سازی کانتینر برای استقرار](#prepare-your-container-for-deployment)
* [استقرار کانتینر](#deploy-your-container)
* [استفاده از دستگاه IoT Edge](#use-your-iot-edge-device)

## رایانش لبه

رایانش لبه یعنی پردازش داده‌های اینترنت اشیا توسط رایانه‌هایی که تا حد امکان به محل تولید داده نزدیک هستند. به‌جای انجام این پردازش در ابر، آن را به لبه ابر، یعنی شبکه داخلی شما، منتقل می‌کنیم.

![نمودار معماری که سرویس‌های اینترنتی در ابر و دستگاه‌های اینترنت اشیا در یک شبکه محلی را نشان می‌دهد](../../../../../translated_images/fa/cloud-without-edge.b4da641f6022c95e.webp)

در درس‌های پیشین، دستگاه‌هایی داشتید که داده جمع‌آوری می‌کردند و برای تحلیل، اجرای توابع بدون سرور یا مدل‌های هوش مصنوعی در ابر، داده‌ها را به ابر می‌فرستادند.

![نمودار معماری که دستگاه‌های اینترنت اشیا در شبکه محلی را در حال اتصال به دستگاه‌های لبه نشان می‌دهد و دستگاه‌های لبه نیز به ابر متصل می‌شوند](../../../../../translated_images/fa/cloud-with-edge.1e26462c62c126fe.webp)

رایانش لبه یعنی انتقال برخی از سرویس‌های ابری از ابر به رایانه‌هایی که در همان شبکه دستگاه‌های اینترنت اشیا اجرا می‌شوند و فقط در صورت نیاز با ابر ارتباط برقرار می‌کنند. برای مثال، می‌توانید مدل‌های هوش مصنوعی را روی دستگاه‌های لبه اجرا کنید تا رسیدگی میوه را بررسی کنند و فقط داده‌های تحلیلی، مانند تعداد میوه‌های رسیده در مقایسه با نارس، را به ابر بفرستند.

✅ درباره برنامه‌های اینترنت اشیایی که تاکنون ساخته‌اید فکر کنید. کدام بخش‌های آن‌ها را می‌توان به لبه منتقل کرد؟

### مزایا

مزایای رایانش لبه عبارت‌اند از:

1. **سرعت** - رایانش لبه برای داده‌های حساس به زمان ایده‌آل است، زیرا کارها در همان شبکه دستگاه انجام می‌شوند، نه با برقراری ارتباط از طریق اینترنت. این امر سرعت بیشتری را ممکن می‌کند، چون شبکه‌های داخلی می‌توانند بسیار سریع‌تر از اتصال‌های اینترنتی کار کنند و داده‌ها مسیر بسیار کوتاه‌تری را می‌پیمایند.

    > 💁 با اینکه در اتصال‌های اینترنتی از کابل‌های نوری استفاده می‌شود و داده‌ها می‌توانند با سرعت نور حرکت کنند، انتقال داده به ارائه‌دهندگان خدمات ابری در نقاط مختلف دنیا ممکن است زمان ببرد. برای نمونه، اگر داده‌ها را از اروپا به سرویس‌های ابری در آمریکا بفرستید، عبور داده از اقیانوس اطلس در کابل نوری دست‌کم ۲۸ میلی‌ثانیه طول می‌کشد؛ تازه زمان رسیدن داده به کابل فراآتلانتیک، تبدیل سیگنال‌های الکتریکی به نوری و برعکس در آن سوی مسیر، و سپس انتقال از کابل نوری به ارائه‌دهنده سرویس ابری در این محاسبه لحاظ نشده است.

    رایانش لبه همچنین به ترافیک شبکه کمتری نیاز دارد و خطر کندشدن داده‌ها در اثر ازدحام در پهنای باند محدود اتصال اینترنت را کاهش می‌دهد.

1. **دسترسی از راه دور** - رایانش لبه وقتی کار می‌کند که اتصال محدود یا قطع باشد، یا استفاده پیوسته از اتصال بیش از حد گران باشد. برای مثال، هنگام کار در مناطق آسیب‌دیده از بلایای انسانی که زیرساخت محدودی دارند یا در کشورهای در حال توسعه.

1. **هزینه کمتر** - جمع‌آوری، ذخیره‌سازی و تحلیل داده‌ها و اجرای اقدام‌ها روی دستگاه لبه، استفاده از سرویس‌های ابری را کاهش می‌دهد و می‌تواند هزینه کلی برنامه اینترنت اشیای شما را پایین بیاورد. اخیراً دستگاه‌هایی که برای رایانش لبه طراحی شده‌اند، مانند بردهای شتاب‌دهنده هوش مصنوعی همچون [Jetson Nano از NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)، که می‌توانند بارهای کاری هوش مصنوعی را با استفاده از سخت‌افزار مبتنی بر GPU روی دستگاه‌هایی با قیمت کمتر از ۱۰۰ دلار آمریکا اجرا کنند، رواج بیشتری یافته‌اند.$100.

1. **حریم خصوصی و امنیت** - در رایانش لبه، داده‌ها در شبکه شما باقی می‌مانند و به ابر بارگذاری نمی‌شوند. این روش اغلب برای اطلاعات حساس و اطلاعات هویت‌پذیر شخصی ترجیح داده می‌شود؛ به‌ویژه چون لازم نیست داده‌ها پس از تحلیل ذخیره شوند و این موضوع خطر نشت داده را به‌شدت کاهش می‌دهد. داده‌های پزشکی و تصاویر دوربین‌های امنیتی از این دست‌اند.

1. **مدیریت دستگاه‌های ناامن** - اگر دستگاه‌هایی دارید که آسیب‌پذیری‌های امنیتی شناخته‌شده دارند و نمی‌خواهید آن‌ها را مستقیماً به شبکه یا اینترنت متصل کنید، می‌توانید آن‌ها را به شبکه‌ای جداگانه و یک دستگاه دروازه IoT Edge وصل کنید. این دستگاه لبه می‌تواند به شبکه گسترده‌تر یا اینترنت نیز متصل باشد و جریان داده‌ها را در هر دو جهت مدیریت کند.

1. **پشتیبانی از دستگاه‌های ناسازگار** - اگر دستگاه‌هایی دارید که نمی‌توانند به IoT Hub وصل شوند، برای مثال دستگاه‌هایی که فقط از اتصال HTTP استفاده می‌کنند یا فقط از طریق Bluetooth وصل می‌شوند، می‌توانید از یک دستگاه لبه IoT به‌عنوان دروازه استفاده کنید تا پیام‌ها را به IoT Hub منتقل کند.

✅ کمی تحقیق کنید: رایانش لبه چه مزایای دیگری می‌تواند داشته باشد؟

### معایب

رایانش لبه معایبی هم دارد و در برخی موارد ابر می‌تواند گزینه مناسب‌تری باشد:

1. **مقیاس‌پذیری و انعطاف‌پذیری** - رایانش ابری می‌تواند با افزودن یا کاهش سرورها و منابع دیگر، در زمان واقعی خود را با نیازهای شبکه و داده سازگار کند. برای افزودن رایانه‌های لبه، باید دستگاه‌های بیشتری را به‌صورت دستی اضافه کرد.

1. **قابلیت اطمینان و تاب‌آوری** - رایانش ابری برای افزونگی و بازیابی پس از فاجعه، چندین سرور را که اغلب در مکان‌های مختلف قرار دارند فراهم می‌کند. دستیابی به همان سطح افزونگی در لبه به سرمایه‌گذاری زیاد و کار پیکربندی فراوان نیاز دارد.

1. **نگهداری** - ارائه‌دهندگان سرویس ابری، نگهداری و به‌روزرسانی سیستم را انجام می‌دهند.

✅ کمی تحقیق کنید: رایانش لبه چه معایب دیگری می‌تواند داشته باشد؟

معایب رایانش لبه در واقع نقطه مقابل مزایای استفاده از ابر هستند؛ باید خودتان این دستگاه‌ها را بسازید و مدیریت کنید، نه اینکه به تخصص و مقیاس ارائه‌دهندگان خدمات ابری تکیه کنید.

ماهیت رایانش لبه برخی از خطرها را کاهش می‌دهد. برای مثال، اگر دستگاه لبه‌ای در کارخانه داده‌های ماشین‌آلات را جمع‌آوری کند، لازم نیست نگران برخی سناریوهای بازیابی پس از فاجعه باشید. اگر برق کارخانه قطع شود، به دستگاه لبه پشتیبان نیاز ندارید، چون ماشین‌هایی که داده‌های پردازش‌شده توسط دستگاه لبه را تولید می‌کنند نیز بدون برق خواهند بود.

در سیستم‌های اینترنت اشیا، معمولاً ترکیبی از رایانش ابری و لبه‌ای می‌خواهید و هر سرویس را بر اساس نیازهای سیستم، مشتریان و نگه‌دارندگان آن به کار می‌گیرید.

## Azure IoT Edge

![نشان‌واره Azure IoT Edge](../../../../../translated_images/fa/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge سرویسی است که می‌تواند به شما کمک کند بارهای کاری را از ابر به لبه منتقل کنید. دستگاهی را به‌عنوان دستگاه لبه راه‌اندازی می‌کنید و از ابر، کد را روی آن مستقر می‌کنید. این کار به شما امکان می‌دهد قابلیت‌های ابر و لبه را با هم ترکیب کنید.

> 🎓 *بارهای کاری* اصطلاحی برای هر سرویسی است که کاری انجام می‌دهد؛ مانند مدل‌های هوش مصنوعی، برنامه‌ها یا توابع بدون سرور.

برای نمونه، می‌توانید یک طبقه‌بند تصویر را در ابر آموزش دهید و سپس از ابر آن را روی دستگاه لبه مستقر کنید. دستگاه اینترنت اشیای شما به‌جای فرستادن تصاویر از طریق اینترنت، آن‌ها را برای دسته‌بندی به دستگاه لبه می‌فرستد. اگر بخواهید نسخه جدیدی از مدل را مستقر کنید، می‌توانید آن را در ابر آموزش دهید و با IoT Edge مدل دستگاه لبه را به نسخه جدید به‌روزرسانی کنید.

> 🎓 نرم‌افزاری که در IoT Edge مستقر می‌شود، *ماژول*. نامیده می‌شود. به‌طور پیش‌فرض، IoT Edge ماژول‌هایی را اجرا می‌کند که با IoT Hub ارتباط برقرار می‌کنند، مانند ماژول‌های `edgeAgent` و `edgeHub` . وقتی یک طبقه‌بند تصویر مستقر می‌کنید، آن را به‌صورت یک ماژول اضافی مستقر می‌کنید.

IoT Edge در IoT Hub تعبیه شده است؛ بنابراین می‌توانید دستگاه‌های لبه را با همان سرویسی مدیریت کنید که برای مدیریت دستگاه‌های اینترنت اشیا به کار می‌برید و از همان سطح امنیت برخوردار شوید.

IoT Edge کد را از *کانتینرها* اجرا می‌کند؛ برنامه‌هایی مستقل که جدا از بقیه برنامه‌های رایانه شما اجرا می‌شوند. وقتی کانتینری را اجرا می‌کنید، مانند رایانه‌ای جداگانه است که درون رایانه شما اجرا می‌شود و نرم‌افزارها، سرویس‌ها و برنامه‌های خودش را دارد. بیشتر اوقات کانتینرها نمی‌توانند به چیزی در رایانه شما دسترسی داشته باشند، مگر اینکه بخواهید مواردی مانند یک پوشه را با کانتینر به اشتراک بگذارید. سپس کانتینر سرویس‌ها را از طریق درگاهی باز در دسترس می‌گذارد تا بتوانید به آن وصل شوید یا آن را در شبکه‌تان در دسترس قرار دهید.

![درخواست وبی که به یک کانتینر هدایت می‌شود](../../../../../translated_images/fa/container-web-browser.4ee81dd4f0d8838c.webp)

برای مثال، می‌توانید کانتینری داشته باشید که یک وب‌سایت را روی درگاه ۸۰، درگاه پیش‌فرض HTTP، اجرا می‌کند و سپس آن را از رایانه‌تان نیز روی درگاه ۸۰ در دسترس قرار دهید.

✅ کمی تحقیق کنید: درباره کانتینرها و سرویس‌هایی مانند Docker یا Moby مطالعه کنید.

می‌توانید از Custom Vision طبقه‌بندهای تصویر را دانلود و به‌صورت کانتینر مستقر کنید؛ چه مستقیماً روی دستگاه اجرا شوند و چه از طریق IoT Edge مستقر شوند. پس از اجرا در کانتینر، می‌توان با همان REST API نسخه ابری به آن‌ها دسترسی داشت، با این تفاوت که نقطه پایانی به دستگاه لبه‌ای اشاره می‌کند که کانتینر را اجرا می‌کند.

## ثبت دستگاه IoT Edge

برای استفاده از دستگاه IoT Edge، باید آن را در IoT Hub ثبت کنید.

### وظیفه - ثبت دستگاه IoT Edge

1. یک IoT Hub در گروه منابع `fruit-quality-detector` ایجاد کنید. نامی منحصربه‌فرد بر اساس `fruit-quality-detector`.

1. انتخاب کنید. یک دستگاه IoT Edge با نام `fruit-quality-detector-edge` در IoT Hub خود ثبت کنید. فرمان انجام این کار شبیه فرمان ثبت دستگاهی است که لبه‌ای نیست، با این تفاوت که باید پرچم `--edge-enabled` را وارد کنید.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    عبارت `<hub_name>` را با نام IoT Hub خود جایگزین کنید.

1. رشته اتصال دستگاهتان را با فرمان زیر دریافت کنید:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    عبارت `<hub_name>` را با نام IoT Hub خود جایگزین کنید.

    Take a copy of the connection string that is shown in the output.

## راه‌اندازی دستگاه IoT Edge

پس از ایجاد ثبت دستگاه لبه در IoT Hub، می‌توانید دستگاه لبه را راه‌اندازی کنید.

### وظیفه - نصب و راه‌اندازی IoT Edge Runtime

**IoT Edge runtime فقط کانتینرهای Linux را اجرا می‌کند.** این runtime را می‌توان در Linux یا در Windows با استفاده از ماشین‌های مجازی Linux اجرا کرد.

* اگر از Raspberry Pi به‌عنوان دستگاه اینترنت اشیای خود استفاده می‌کنید، این دستگاه نسخه پشتیبانی‌شده‌ای از Linux را اجرا می‌کند و می‌تواند میزبان IoT Edge runtime باشد. راهنمای [نصب Azure IoT Edge برای Linux در مستندات Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) را دنبال کنید تا IoT Edge را نصب و رشته اتصال را تنظیم کنید.

    > 💁 به یاد داشته باشید، Raspberry Pi OS گونه‌ای از Debian Linux است.

* اگر از Raspberry Pi استفاده نمی‌کنید اما رایانه‌ای با Linux دارید، می‌توانید IoT Edge runtime را اجرا کنید. راهنمای [نصب Azure IoT Edge برای Linux در مستندات Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) را دنبال کنید تا IoT Edge را نصب و رشته اتصال را تنظیم کنید.

* اگر از Windows استفاده می‌کنید، می‌توانید با دنبال‌کردن بخش [نصب و راه‌اندازی IoT Edge runtime در راهنمای شروع سریع استقرار نخستین ماژول IoT Edge روی دستگاه Windows در مستندات Microsoft](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)، IoT Edge runtime را در یک ماشین مجازی Linux نصب کنید. وقتی به بخش *استقرار یک ماژول* رسیدید، می‌توانید متوقف شوید.

* اگر از macOS استفاده می‌کنید، می‌توانید در ابر یک ماشین مجازی (ماشین مجازی) ایجاد کنید و از آن به‌عنوان دستگاه IoT Edge استفاده کنید. این‌ها رایانه‌هایی هستند که می‌توانید در ابر ایجاد کنید و از طریق اینترنت به آن‌ها دسترسی داشته باشید. می‌توانید یک ماشین مجازی Linux ایجاد کنید که IoT Edge روی آن نصب شده باشد. راهنمای [ایجاد ماشین مجازی با IoT Edge](vm-iotedge.md) را برای دستورالعمل‌های انجام این کار دنبال کنید.

## صادر کردن مدل

برای اجرای طبقه‌بند در لبه، باید آن را از Custom Vision صادر کنید. Custom Vision می‌تواند دو نوع مدل تولید کند: مدل‌های استاندارد و مدل‌های فشرده. مدل‌های فشرده از روش‌های مختلفی برای کوچک‌کردن مدل استفاده می‌کنند تا حجم آن به‌اندازه‌ای کم شود که بتوان آن را دانلود و روی دستگاه‌های اینترنت اشیا مستقر کرد.

هنگام ایجاد طبقه‌بند تصویر، از دامنه *غذا* استفاده کردید؛ نسخه‌ای از مدل که برای آموزش با تصاویر غذا بهینه شده است. در Custom Vision می‌توانید دامنه پروژه‌تان را تغییر دهید و با داده‌های آموزشی خود مدلی جدید با دامنه تازه آموزش دهید. همه دامنه‌های پشتیبانی‌شده در Custom Vision در قالب‌های استاندارد و فشرده در دسترس‌اند.

### وظیفه - آموزش مدل با دامنه (فشرده) غذا

1. درگاه Custom Vision را در [CustomVision.ai](https://customvision.ai) باز کنید و اگر هنوز وارد نشده‌اید، وارد شوید. سپس `fruit-quality-detector` پروژه‌تان را باز کنید.

1. دکمه **تنظیمات** را انتخاب کنید (نماد ⚙)

1. در فهرست *دامنه‌ها* انتخاب کنید *غذای (فشرده)*

1. در بخش *قابلیت‌های خروجی*, مطمئن شوید که *پلتفرم‌های پایه (Tensorflow، CoreML، ONNX، ...)* انتخاب شده باشد.

1. در پایین صفحهٔ تنظیمات، **ذخیرهٔ تغییرات**.

1. مدل را با استفاده از دکمهٔ **آموزش** دوباره آموزش دهید و *آموزش سریع*.

### وظیفه - خروجی گرفتن از مدل

پس از آموزش مدل، باید آن را به‌صورت یک کانتینر خروجی بگیرید.

1. زبانهٔ **عملکرد** را انتخاب کنید و آخرین تکرار آموزش‌دیده با دامنهٔ فشرده را پیدا کنید.

1. دکمهٔ **خروجی** را در بالای صفحه انتخاب کنید.

1. گزینهٔ **DockerFile**, را انتخاب کنید، سپس نسخه‌ای متناسب با دستگاه لبهٔ خود برگزینید:

    * اگر IoT Edge را روی رایانه‌ای با Linux، رایانه‌ای با Windows یا ماشین مجازی اجرا می‌کنید، نسخهٔ *Linux* را انتخاب کنید.
    * اگر IoT Edge را روی Raspberry Pi اجرا می‌کنید، نسخهٔ *ARM (Raspberry Pi 3)* را انتخاب کنید.

    > 🎓 Docker یکی از محبوب‌ترین ابزارها برای مدیریت کانتینرهاست و DockerFile مجموعه‌ای از دستورالعمل‌ها برای راه‌اندازی کانتینر است.

1. گزینهٔ **خروجی** را انتخاب کنید تا Custom Vision فایل‌های مرتبط را ایجاد کند، سپس **بارگیری** را انتخاب کنید تا آن‌ها را در یک فایل فشرده بارگیری کنید.

1. فایل‌ها را در رایانه‌تان ذخیره کنید، سپس پوشه را از حالت فشرده خارج کنید.

## آماده‌سازی کانتینر برای استقرار

![کانتینرها ساخته و سپس به یک مخزن کانتینر فرستاده می‌شوند و بعد با استفاده از IoT Edge از مخزن کانتینر روی یک دستگاه لبه مستقر می‌شوند](../../../../../translated_images/fa/container-edge-flow.c246050dd60ceefd.webp)

پس از بارگیری مدل، باید آن را در قالب یک کانتینر بسازید و سپس به یک مخزن کانتینر بفرستید؛ مکانی آنلاین برای ذخیرهٔ کانتینرها. سپس IoT Edge می‌تواند کانتینر را از مخزن بارگیری و به دستگاه شما ارسال کند.

![نشان‌وارهٔ Azure Container Registry](../../../../../translated_images/fa/azure-container-registry-logo.09494206991d4b29.webp)

مخزن کانتینری که در این درس استفاده می‌کنید Azure Container Registry است. این سرویس رایگان نیست، بنابراین برای صرفه‌جویی در هزینه مطمئن شوید که [منابع پروژه‌تان را پاک‌سازی کنید](../../../clean-up.md) پس از اتمام کار.

> 💁 هزینه‌های استفاده از Azure Container Registry را می‌توانید در [صفحهٔ قیمت‌گذاری Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### وظیفه - نصب Docker

برای ساخت و استقرار طبقه‌بند، ممکن است لازم باشد [Docker](https://www.docker.com/).

را نصب کنید. فقط در صورتی باید این کار را انجام دهید که قصد دارید کانتینرتان را از دستگاهی غیر از دستگاهی که IoT Edge را روی آن نصب کرده‌اید بسازید؛ با نصب IoT Edge، Docker نیز برایتان نصب می‌شود.

1. اگر کانتینر Docker را روی دستگاهی غیر از دستگاه IoT Edge خود می‌سازید، دستورالعمل‌های نصب Docker را در [صفحهٔ نصب Docker](https://www.docker.com/products/docker-desktop) دنبال کنید تا Docker Desktop یا موتور Docker را نصب کنید. پس از نصب مطمئن شوید که اجرا می‌شود.

### وظیفه - ایجاد منبع مخزن کانتینر

1. برای ایجاد منبع Azure Container Registry، دستور زیر را از ترمینال یا خط فرمان اجرا کنید:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    جایگزین کنید `<Container registry name>` را با نامی یکتا برای مخزن کانتینرتان، فقط با استفاده از حروف و اعداد. نام را بر اساس `fruitqualitydetector`انتخاب کنید. این نام بخشی از نشانی اینترنتی دسترسی به مخزن کانتینر می‌شود، بنابراین باید در سراسر جهان یکتا باشد.

1. با دستور زیر وارد Azure Container Registry شوید:

    ```sh
    az acr login --name <Container registry name>
    ```

    جایگزین کنید `<Container registry name>` را با نامی که برای مخزن کانتینرتان انتخاب کردید.

1. با اجرای دستور زیر، مخزن کانتینر را در حالت مدیریتی قرار دهید تا بتوانید گذرواژه‌ای ایجاد کنید:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    جایگزین کنید `<Container registry name>` را با نامی که برای مخزن کانتینرتان انتخاب کردید.

1. با دستور زیر برای مخزن کانتینرتان گذرواژه ایجاد کنید:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    جایگزین کنید `<Container registry name>` را با نامی که برای مخزن کانتینرتان انتخاب کردید.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### وظیفه - ساخت کانتینر

آنچه از Custom Vision بارگیری کردید، یک DockerFile شامل دستورالعمل‌های ساخت کانتینر به‌همراه کد برنامه‌ای بود که درون کانتینر اجرا می‌شود تا مدل Custom Vision شما را میزبانی کند و یک REST API برای فراخوانی آن فراهم کند. می‌توانید با استفاده از Docker از DockerFile یک کانتینر برچسب‌گذاری‌شده بسازید و سپس آن را به مخزن کانتینرتان بفرستید.

> 🎓 به کانتینرها برچسبی داده می‌شود که نام و نسخهٔ آن‌ها را مشخص می‌کند. برای به‌روزرسانی کانتینر می‌توانید آن را با همان برچسب، اما با نسخه‌ای جدیدتر بسازید.

1. ترمینال یا خط فرمان را باز کنید و به پوشهٔ مدلِ بارگیری‌شده از Custom Vision که از حالت فشرده خارج کرده‌اید بروید.

1. برای ساخت و برچسب‌گذاری تصویر، دستور زیر را اجرا کنید:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    جایگزین کنید `<platform>` را با پلتفرمی که این کانتینر روی آن اجرا می‌شود. اگر IoT Edge را روی Raspberry Pi اجرا می‌کنید، این مقدار را روی `linux/armhf`تنظیم کنید؛ در غیر این صورت آن را روی `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### وظیفه - فرستادن کانتینر به مخزن کانتینر

1. برای فرستادن کانتینر به مخزن کانتینرتان، از دستور زیر استفاده کنید:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    جایگزین کنید `<Container registry name>` را با نامی که برای مخزن کانتینرتان انتخاب کردید.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. برای تأیید ارسال، می‌توانید با دستور زیر فهرست کانتینرهای موجود در مخزنتان را ببینید:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    جایگزین کنید `<Container registry name>` را با نامی که برای مخزن کانتینرتان انتخاب کردید.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    طبقه‌بندتان را در خروجی خواهید دید.

## استقرار کانتینر

اکنون می‌توانید کانتینرتان را روی دستگاه IoT Edge مستقر کنید. برای استقرار، باید یک مانیفست استقرار تعریف کنید؛ سندی JSON که ماژول‌هایی را که روی دستگاه لبه مستقر خواهند شد فهرست می‌کند.

### وظیفه - ایجاد مانیفست استقرار

1. یک فایل جدید با نام `deployment.json` در جایی از رایانه‌تان ایجاد کنید.

1. محتوای زیر را به این فایل اضافه کنید:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 این فایل را می‌توانید در پوشهٔ [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) پیدا کنید.

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. از پوشه‌ای که مانیفست استقرار در آن قرار دارد، دستور زیر را اجرا کنید:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    جایگزین کنید `<hub_name>` را با نام IoT Hub خودتان.

    The image classifier module will be deployed to your edge device.

### وظیفه - بررسی اجرای طبقه‌بند

1. به دستگاه IoT Edge متصل شوید:

    * اگر برای اجرای IoT Edge از Raspberry Pi استفاده می‌کنید، با SSH از ترمینال یا از طریق یک نشست SSH راه دور در VS Code متصل شوید
    * اگر IoT Edge را در یک کانتینر Linux روی Windows اجرا می‌کنید، مراحل راهنمای [تأیید پیکربندی موفق](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) را دنبال کنید تا به دستگاه IoT Edge متصل شوید.
    * اگر IoT Edge را روی ماشین مجازی اجرا می‌کنید، می‌توانید با استفاده از `adminUsername` و `password` که هنگام ایجاد ماشین مجازی تنظیم کرده‌اید، و نشانی IP یا نام DNS به آن SSH بزنید:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        یا:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        وقتی از شما خواسته شد، گذرواژه‌تان را وارد کنید

1. پس از اتصال، برای دریافت فهرست ماژول‌های IoT Edge دستور زیر را اجرا کنید:

    ```sh
    iotedge list
    ```

    > 💁 ممکن است لازم باشد این دستور را با `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. با دستور زیر گزارش‌های ماژول طبقه‌بند تصویر را بررسی کنید:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 ممکن است لازم باشد این دستور را با `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### وظیفه - آزمایش طبقه‌بند تصویر

1. برای آزمایش طبقه‌بند تصویر با CURL، می‌توانید از نشانی IP یا نام میزبان رایانه‌ای که عامل IoT Edge روی آن اجرا می‌شود استفاده کنید. نشانی IP را پیدا کنید:

    * اگر روی همان دستگاهی هستید که IoT Edge روی آن اجرا می‌شود، می‌توانید از `localhost` به‌عنوان نام میزبان استفاده کنید.
    * اگر از ماشین مجازی استفاده می‌کنید، می‌توانید از نشانی IP یا نام DNS ماشین مجازی استفاده کنید
    * در غیر این صورت، می‌توانید نشانی IP دستگاهی را که IoT Edge روی آن اجرا می‌شود پیدا کنید:
      * در Windows 10، راهنمای [پیدا کردن نشانی IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * را دنبال کنید؛ در macOS، راهنمای [نحوهٔ پیدا کردن نشانی IP در Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * را دنبال کنید؛ در Linux، بخش پیدا کردن نشانی IP خصوصی را در راهنمای [نحوهٔ پیدا کردن نشانی IP در Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. می‌توانید کانتینر را با یک فایل محلی و اجرای دستور curl زیر آزمایش کنید:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    جایگزین کنید `<IP address or name>` را با نشانی IP یا نام میزبان رایانه‌ای که IoT Edge روی آن اجرا می‌شود. جایگزین کنید `<file_Name>` را با نام فایلی که می‌خواهید آزمایش کنید.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 در اینجا نیازی به ارائهٔ کلید پیش‌بینی نیست، چون از منبع Azure استفاده نمی‌شود. در عوض، امنیت بر اساس نیازهای امنیتی داخلی در شبکهٔ داخلی پیکربندی می‌شود، نه با تکیه بر یک نقطهٔ پایانی عمومی و کلید API.

## استفاده از دستگاه IoT Edge

اکنون که طبقه‌بند تصویرتان روی دستگاه IoT Edge مستقر شده است، می‌توانید از آن در دستگاه IoT خود استفاده کنید.

### وظیفه - استفاده از دستگاه IoT Edge

برای طبقه‌بندی تصاویر با استفاده از طبقه‌بند IoT Edge، راهنمای مرتبط را دنبال کنید:

* [Arduino - Wio Terminal](wio-terminal.md)
* [رایانهٔ تک‌بردی - Raspberry Pi/دستگاه مجازی IoT](single-board-computer.md)

### آموزش دوبارهٔ مدل

یکی از معایب اجرای طبقه‌بندهای تصویر روی IoT Edge این است که به پروژهٔ Custom Vision شما متصل نیستند. اگر به زبانهٔ **پیش‌بینی‌ها** در Custom Vision نگاه کنید، تصاویری را که با طبقه‌بند مبتنی بر Edge طبقه‌بندی شده‌اند نخواهید دید.

این رفتار قابل انتظار است؛ تصاویر برای طبقه‌بندی به ابر فرستاده نمی‌شوند، بنابراین در ابر در دسترس نخواهند بود. یکی از مزایای استفاده از IoT Edge حفظ حریم خصوصی است؛ تصاویر از شبکهٔ شما خارج نمی‌شوند. مزیت دیگر امکان کار آفلاین است، بنابراین وقتی دستگاه به اینترنت وصل نیست نیازی به بارگذاری تصاویر ندارید. عیب آن، بهبود مدل است؛ باید راه دیگری برای ذخیرهٔ تصاویر پیاده‌سازی کنید تا بتوان آن‌ها را به‌صورت دستی دوباره طبقه‌بندی کرد و طبقه‌بند تصویر را بهبود داد و دوباره آموزش داد.

✅ به راه‌هایی برای بارگذاری تصاویر به‌منظور آموزش دوبارهٔ طبقه‌بند فکر کنید.

---

## 🚀 چالش

اجرای مدل‌های هوش مصنوعی روی دستگاه‌های لبه می‌تواند سریع‌تر از اجرا در ابر باشد؛ مسیر شبکه کوتاه‌تر است. اما ممکن است کندتر هم باشد، چون سخت‌افزاری که مدل را اجرا می‌کند شاید به‌اندازهٔ سخت‌افزار ابر قدرتمند نباشد.

زمان اجرا را اندازه‌گیری کنید و مقایسه کنید که فراخوانی دستگاه لبه‌تان سریع‌تر است یا کندتر از فراخوانی ابر. دربارهٔ دلایل تفاوت یا نبود تفاوت فکر کنید. دربارهٔ روش‌های اجرای سریع‌تر مدل‌های هوش مصنوعی روی لبه با استفاده از سخت‌افزارهای تخصصی تحقیق کنید.

## آزمون پس از درس

[آزمون پس از درس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## مرور و مطالعهٔ خودآموز

* دربارهٔ کانتینرها بیشتر در صفحهٔ [مجازی‌سازی در سطح سیستم‌عامل در ویکی‌پدیا](https://wikipedia.org/wiki/OS-level_virtualization)
* دربارهٔ رایانش لبه بیشتر بخوانید، با تمرکز بر اینکه 5G چگونه می‌تواند به گسترش رایانش لبه کمک کند؛ در مقالهٔ [رایانش لبه چیست و چرا اهمیت دارد؟ در NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* با تماشای قسمت [یادگیری استفاده از Azure IoT Edge روی یک سرویس هوش مصنوعی ازپیش‌ساخته‌شده در Edge برای تشخیص زبان، از Learn Live در Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## تکلیف

[اجرای سرویس‌های دیگر روی لبه](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->