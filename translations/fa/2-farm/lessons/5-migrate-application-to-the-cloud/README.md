# منطق برنامه‌تان را به ابر منتقل کنید

![مروری تصویری بر این درس](../../../../../translated_images/fa/lesson-9.dfe99c8e891f48e1.webp)

> طرح‌نگاره از [Nitya Narasimhan](https://github.com/nitya). برای دیدن نسخهٔ بزرگ‌تر، روی تصویر کلیک کنید.


این درس بخشی از مجموعهٔ [پروژهٔ ۲ کشاورزی دیجیتال برای مبتدیان اینترنت اشیا](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) در [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![دستگاه اینترنت اشیای خود را با کدی بدون سرور کنترل کنید](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## آزمون پیش از درس

[آزمون پیش از درس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## مقدمه

در درس قبل یاد گرفتید چگونه پایش رطوبت خاک گیاه و کنترل رله را به یک سرویس اینترنت اشیای مبتنی بر ابر متصل کنید. گام بعدی انتقال کد سروری است که زمان‌بندی رله را کنترل می‌کند، به ابر. در این درس یاد می‌گیرید چطور این کار را با استفاده از توابع بدون سرور انجام دهید.

در این درس به این موارد می‌پردازیم:

* [بدون سرور یعنی چه؟](#what-is-serverless)
* [ساخت یک برنامهٔ بدون سرور](#create-a-serverless-application)
* [ایجاد یک راه‌انداز رویداد برای IoT Hub](#create-an-iot-hub-event-trigger)
* [ارسال درخواست‌های روش مستقیم از کد بدون سرور](#send-direct-method-requests-from-serverless-code)
* [استقرار کد بدون سرور در ابر](#deploy-your-serverless-code-to-the-cloud)

## بدون سرور یعنی چه؟

بدون سرور یا رایانش بدون سرور، شامل ایجاد بلوک‌های کوچکی از کد است که در پاسخ به رویدادهای گوناگون در ابر اجرا می‌شوند. وقتی رویدادی رخ می‌دهد، کد شما اجرا می‌شود و اطلاعات مربوط به رویداد در اختیارش قرار می‌گیرد. این رویدادها می‌توانند از منابع گوناگونی بیایند؛ از جمله درخواست‌های وب، پیام‌های قرارگرفته در صف، تغییرات داده‌ها در پایگاه داده یا پیام‌هایی که دستگاه‌های اینترنت اشیا به یک سرویس اینترنت اشیا می‌فرستند.

![رویدادهایی که از یک سرویس اینترنت اشیا به یک سرویس بدون سرور ارسال می‌شوند و همگی هم‌زمان به‌وسیلهٔ چندین تابع پردازش می‌شوند](../../../../../translated_images/fa/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 اگر قبلاً از راه‌اندازهای پایگاه داده استفاده کرده‌اید، می‌توانید این را همان چیز در نظر بگیرید: کدی که با رویدادی مانند درج یک سطر راه‌اندازی می‌شود.

![وقتی رویدادهای زیادی هم‌زمان ارسال می‌شوند، سرویس بدون سرور برای اجرای هم‌زمان همهٔ آن‌ها مقیاس‌پذیر می‌شود](../../../../../translated_images/fa/serverless-scaling.f8c769adf0413fd1.webp)

کد شما فقط هنگام رخ‌دادن رویداد اجرا می‌شود و در زمان‌های دیگر چیزی آن را فعال نگه نمی‌دارد. رویداد رخ می‌دهد، کد شما بارگذاری و اجرا می‌شود. این ویژگی باعث می‌شود سرویس بدون سرور بسیار مقیاس‌پذیر باشد: اگر رویدادهای زیادی هم‌زمان رخ دهند، ارائه‌دهندهٔ ابر می‌تواند تابع شما را هرچندبار که لازم است، هم‌زمان و روی هر تعداد سرور دردسترس اجرا کند. نقطه‌ضعف این روش این است که اگر لازم باشد اطلاعاتی را بین رویدادها به اشتراک بگذارید، باید آن را جایی مانند پایگاه داده ذخیره کنید، نه اینکه در حافظه نگه دارید.

کد شما به‌صورت تابعی نوشته می‌شود که جزئیات رویداد را به‌عنوان پارامتر دریافت می‌کند. می‌توانید برای نوشتن این توابع بدون سرور از طیف گسترده‌ای از زبان‌های برنامه‌نویسی استفاده کنید.

> 🎓 به بدون سرور، Functions as a service هم گفته می‌شود (FaaS) زیرا هر راه‌انداز رویداد به‌صورت تابعی در کد پیاده‌سازی می‌شود.

با وجود نامش، رایانش بدون سرور واقعاً از سرورها استفاده می‌کند. دلیل این نام‌گذاری آن است که شما به‌عنوان توسعه‌دهنده نگران سرورهای لازم برای اجرای کدتان نیستید؛ تنها چیزی که برایتان اهمیت دارد این است که کدتان در پاسخ به یک رویداد اجرا شود. ارائه‌دهندهٔ ابر یک محیط اجرای بدون سرور دارد که *زمان اجرا* تخصیص سرورها، شبکه، فضای ذخیره‌سازی، CPU، حافظه و هر چیز دیگری را که برای اجرای کدتان لازم است، مدیریت می‌کند. در این مدل نمی‌توانید هزینهٔ سرویس را به‌ازای هر سرور بپردازید، چون سروری در اختیار شما نیست. در عوض، هزینهٔ زمان اجرای کد و مقدار حافظهٔ مصرفی را می‌پردازید.

> 💰 بدون سرور یکی از ارزان‌ترین روش‌ها برای اجرای کد در ابر است. برای نمونه، در زمان نگارش این مطلب، یک ارائه‌دهندهٔ ابر اجازه می‌دهد همهٔ توابع بدون سرور شما در مجموع یک میلیون بار در ماه اجرا شوند، پیش از آنکه هزینه‌ای از شما دریافت کند؛ پس از آن، هزینهٔ دریافتی‌اش$۰٫۲۰ دلار به‌ازای هر یک میلیون اجرا است. وقتی کدتان اجرا نمی‌شود، هزینه‌ای نمی‌پردازید.

برای توسعه‌دهندهٔ اینترنت اشیا، مدل بدون سرور ایده‌آل است. می‌توانید تابعی بنویسید که در پاسخ به پیام‌های ارسال‌شده از هر دستگاه اینترنت اشیای متصل به سرویس اینترنت اشیای میزبانی‌شده در ابر فراخوانی شود. کدتان همهٔ پیام‌های ارسالی را مدیریت می‌کند، اما فقط در مواقع نیاز اجرا می‌شود.

✅ نگاهی به کدی بیندازید که به‌عنوان کد سرور برای شنود پیام‌ها از طریق MQTT نوشته‌اید. این کد چگونه می‌تواند با استفاده از مدل بدون سرور در ابر اجرا شود؟ به‌نظر شما برای پشتیبانی از رایانش بدون سرور، چه تغییراتی باید در کد ایجاد شود؟

> 💁 مدل بدون سرور به‌جز اجرای کد، به سرویس‌های ابری دیگر هم گسترش یافته است. برای مثال، پایگاه‌های دادهٔ بدون سرور در ابر و با مدل قیمت‌گذاری بدون سرور در دسترس هستند؛ در این مدل، هزینه را به‌ازای هر درخواست اجراشده روی پایگاه داده، مانند پرس‌وجو یا درج، می‌پردازید. معمولاً قیمت‌گذاری بر اساس میزان کاری است که برای پردازش درخواست انجام می‌شود. برای نمونه، انتخاب یک سطر با استفاده از کلید اصلی هزینه‌ای کمتر از عملیاتی پیچیده دارد که چندین جدول را به هم پیوند می‌دهد و هزاران سطر را برمی‌گرداند.

## ساخت یک برنامهٔ بدون سرور

سرویس رایانش بدون سرور مایکروسافت Azure Functions نام دارد.

![نشان‌وارهٔ Azure Functions](../../../../../translated_images/fa/azure-functions-logo.1cfc8e3204c9c44a.webp)

ویدیوی کوتاه زیر مروری بر Azure Functions ارائه می‌دهد

[![ویدیوی مروری بر Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 برای تماشای ویدیو روی تصویر بالا کلیک کنید

✅ کمی وقت بگذارید و مروری بر Azure Functions را در [مستندات Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

برای نوشتن Azure Functions، ابتدا یک برنامهٔ Azure Functions با زبان دلخواهتان ایجاد می‌کنید. Azure Functions به‌صورت پیش‌فرض از Python، JavaScript، TypeScript، C#، F#، Java و Powershell پشتیبانی می‌کند. در این درس یاد می‌گیرید چگونه یک برنامهٔ Azure Functions را با Python بنویسید.

> 💁 Azure Functions از handlerهای سفارشی هم پشتیبانی می‌کند؛ بنابراین می‌توانید توابع خود را به هر زبانی که از درخواست‌های HTTP پشتیبانی می‌کند بنویسید، از جمله زبان‌های قدیمی‌تری مانند COBOL.

برنامه‌های Functions از یک یا چند *راه‌انداز* تشکیل می‌شوند؛ توابعی که در پاسخ به رویدادها اجرا می‌شوند. می‌توانید چند راه‌انداز را در یک برنامهٔ Functions داشته باشید که همگی پیکربندی مشترکی دارند. برای مثال، در فایل پیکربندی برنامهٔ Functions خود می‌توانید جزئیات اتصال به IoT Hub را قرار دهید تا همهٔ توابع برنامه بتوانند از آن برای اتصال و شنود رویدادها استفاده کنند.

### وظیفه - نصب ابزارهای Azure Functions

> در زمان نگارش این مطلب، ابزارهای کدنویسی Azure Functions هنوز با پروژه‌های Python روی Apple Silicon به‌طور کامل کار نمی‌کنند. در عوض باید از رایانهٔ Mac مبتنی بر پردازندهٔ Intel، رایانهٔ Windows یا رایانهٔ Linux استفاده کنید.

یکی از قابلیت‌های عالی Azure Functions این است که می‌توانید آن‌ها را به‌صورت محلی اجرا کنید. همان محیط اجرایی مورد استفاده در ابر را می‌توان روی رایانه‌تان اجرا کرد؛ به این ترتیب می‌توانید کدی بنویسید که به پیام‌های اینترنت اشیا پاسخ می‌دهد و آن را به‌صورت محلی اجرا کنید. حتی می‌توانید هنگام پردازش رویدادها، کدتان را اشکال‌زدایی کنید. وقتی از کدتان راضی بودید، می‌توانید آن را در ابر مستقر کنید.

ابزارهای Azure Functions به‌صورت یک CLI در دسترس هستند که Azure Functions Core Tools نام دارد.

1. ابزارهای اصلی Azure Functions را با دنبال‌کردن دستورالعمل‌های موجود در [مستندات Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. افزونهٔ Azure Functions را برای VS Code نصب کنید. این افزونه از ایجاد، اشکال‌زدایی و استقرار توابع Azure پشتیبانی می‌کند. به [مستندات افزونهٔ Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) مراجعه کنید تا دستورالعمل‌های نصب این افزونه در VS Code را ببینید.

وقتی برنامهٔ Azure Functions خود را در ابر مستقر می‌کنید، باید از مقدار کمی فضای ذخیره‌سازی ابری برای نگهداری مواردی مانند فایل‌های برنامه و فایل‌های گزارش استفاده کند. هنگام اجرای محلی برنامهٔ Functions نیز باید به فضای ذخیره‌سازی ابری متصل شوید؛ اما به‌جای استفاده از فضای ذخیره‌سازی واقعی ابری، می‌توانید از شبیه‌ساز فضای ذخیره‌سازی به‌نام [Azurite](https://github.com/Azure/Azurite)استفاده کنید. این برنامه به‌صورت محلی اجرا می‌شود، اما مانند فضای ذخیره‌سازی ابری عمل می‌کند.

> 🎓 در Azure، فضای ذخیره‌سازی مورد استفادهٔ Azure Functions یک حساب Azure Storage است. این حساب‌ها می‌توانند فایل‌ها، blobها، داده‌های جدول‌ها یا داده‌های صف‌ها را ذخیره کنند. می‌توانید یک حساب ذخیره‌سازی را میان چندین برنامه، مانند برنامهٔ Functions و برنامهٔ وب، به‌اشتراک بگذارید.

1. Azurite یک برنامهٔ Node.js است؛ بنابراین باید Node.js را نصب کنید. دستورالعمل‌های بارگیری و نصب را در [وب‌سایت Node.js](https://nodejs.org/)می‌توانید پیدا کنید. اگر از Mac استفاده می‌کنید، می‌توانید آن را از [Homebrew](https://formulae.brew.sh/formula/node).

1. هم نصب کنید. برای نصب Azurite، دستور زیر را اجرا کنید (`npm` ابزاری است که با نصب Node.js نصب می‌شود):

    ```sh
    npm install -g azurite
    ```

1. پوشه‌ای به‌نام `azurite` برای ذخیرهٔ داده‌ها توسط Azurite ایجاد کنید:

    ```sh
    mkdir azurite
    ```

1. Azurite را اجرا کنید و این پوشهٔ جدید را به آن بدهید:

    ```sh
    azurite --location azurite
    ```

    شبیه‌ساز فضای ذخیره‌سازی Azurite راه‌اندازی می‌شود و آمادهٔ اتصال محیط اجرای محلی Functions خواهد بود.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### وظیفه - ایجاد یک پروژهٔ Azure Functions

از CLI مربوط به Azure Functions می‌توان برای ایجاد یک برنامهٔ جدید Functions استفاده کرد.

1. پوشه‌ای برای برنامهٔ Functions خود ایجاد کنید و به آن بروید. نام آن را `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. یک محیط مجازی Python در این پوشه ایجاد کنید:

    ```sh
    python3 -m venv .venv
    ```

1. محیط مجازی را فعال کنید:

    * در Windows:
        * اگر از Command Prompt یا Command Prompt در Windows Terminal استفاده می‌کنید، این دستور را اجرا کنید:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * اگر از PowerShell استفاده می‌کنید، این دستور را اجرا کنید:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * در macOS یا Linux، این دستور را اجرا کنید:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 این دستورها باید از همان مکانی اجرا شوند که دستور ایجاد محیط مجازی را اجرا کردید. هرگز لازم نیست به پوشهٔ `.venv` بروید؛ همیشه دستور فعال‌سازی و هر دستوری را برای نصب بسته‌ها یا اجرای کد باید از پوشه‌ای اجرا کنید که هنگام ایجاد محیط مجازی در آن بودید.

1. برای ایجاد یک برنامهٔ Functions در این پوشه، دستور زیر را اجرا کنید:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    با این کار سه فایل در پوشهٔ جاری ایجاد می‌شود:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. فایل `local.settings.json` دارای تنظیمی برای حساب ذخیره‌سازی‌ای است که برنامهٔ Functions از آن استفاده می‌کند. مقدار پیش‌فرض این تنظیم خالی است، بنابراین باید آن را تنظیم کنید. برای اتصال به شبیه‌ساز محلی فضای ذخیره‌سازی Azurite، مقدار آن را به این شکل تنظیم کنید:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. با استفاده از فایل requirements، بسته‌های Pip لازم را نصب کنید:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 بسته‌های Pip موردنیاز باید در این فایل باشند تا هنگام استقرار برنامهٔ Functions در ابر، محیط اجرا بتواند از نصب بسته‌های درست اطمینان حاصل کند.

1. برای آزمایش اینکه همه‌چیز درست کار می‌کند، می‌توانید محیط اجرای Functions را راه‌اندازی کنید. برای این کار دستور زیر را اجرا کنید:

    ```sh
    func start
    ```

    می‌بینید که محیط اجرا راه‌اندازی می‌شود و گزارش می‌دهد که هیچ تابع کاری پیدا نکرده است (راه‌انداز).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ اگر اعلان دیوارهٔ آتش را دیدید، اجازهٔ دسترسی را به برنامه بدهید؛ زیرا `func` این برنامه باید بتواند از شبکه بخواند و روی آن بنویسد.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > اگر برنامهٔ Functions به‌درستی راه‌اندازی شد و توابع در حال اجرا را فهرست کرد، می‌توانید این هشدارها را نادیده بگیرید. همان‌طور که در [این پرسش در پرسش‌وپاسخ Microsoft Docs](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) آمده است، می‌توان آن را نادیده گرفت.

1. با فشردن `ctrl+c`.

1. پوشهٔ جاری را در VS Code باز کنید؛ می‌توانید VS Code را باز کرده و سپس این پوشه را باز کنید، یا دستور زیر را اجرا کنید:

    ```sh
    code .
    ```

    VS Code پروژهٔ Functions شما را شناسایی می‌کند و اعلانی با این متن نشان می‌دهد:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![اعلان](../../../../../translated_images/fa/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. مطمئن شوید محیط مجازی Python در ترمینال VS Code فعال است. در صورت لزوم آن را متوقف و دوباره راه‌اندازی کنید.

## ایجاد یک محرک رویداد IoT Hub

برنامه Functions پوسته‌ای برای کد بدون سرور شماست. برای واکنش به رویدادهای IoT Hub، می‌توانید یک محرک IoT Hub به این برنامه اضافه کنید. این محرک باید به جریان پیام‌هایی که به IoT Hub ارسال می‌شوند متصل شود و به آن‌ها واکنش نشان دهد. برای دریافت این جریان پیام‌ها، محرک شما باید به *نقطه پایانی سازگار با Event Hubs*.

IoT Hub بر پایه سرویس دیگری از Azure به نام Azure Event Hubs ساخته شده است. Event Hubs سرویسی است که امکان ارسال و دریافت پیام‌ها را فراهم می‌کند؛ IoT Hub این قابلیت را گسترش می‌دهد تا ویژگی‌هایی برای دستگاه‌های IoT اضافه کند. روش اتصال برای خواندن پیام‌ها از IoT Hub همان روشی است که هنگام استفاده از Event Hubs به کار می‌برید.

✅ کمی تحقیق کنید: نمای کلی Event Hubs را در [مستندات Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)بخوانید. ویژگی‌های پایه آن چه تفاوتی با IoT Hub دارند؟

برای اتصال یک دستگاه IoT به IoT Hub، باید از یک کلید محرمانه استفاده کند تا مطمئن شویم فقط دستگاه‌های مجاز می‌توانند متصل شوند. هنگام اتصال برای خواندن پیام‌ها نیز همین موضوع صدق می‌کند؛ کد شما به یک رشته اتصال نیاز دارد که علاوه بر جزئیات IoT Hub، حاوی یک کلید محرمانه باشد.

> 💁 رشته اتصال پیش‌فرضی که دریافت می‌کنید، مجوزهای **iothubowner** را دارد؛ این مجوزها به هر کدی که از آن استفاده کند، دسترسی کامل به IoT Hub می‌دهند. در حالت ایده‌آل باید با کمترین سطح مجوز موردنیاز متصل شوید. این موضوع در درس بعدی بررسی خواهد شد.

پس از اتصال محرک، کد داخل تابع برای هر پیامی که به IoT Hub ارسال می‌شود فراخوانی خواهد شد، صرف‌نظر از اینکه کدام دستگاه آن را ارسال کرده باشد. پیام به‌عنوان یک پارامتر به محرک داده می‌شود.

### وظیفه - دریافت رشته اتصال نقطه پایانی سازگار با Event Hub

1. برای دریافت رشته اتصال نقطه پایانی سازگار با Event Hub مربوط به IoT Hub، فرمان زیر را در ترمینال VS Code اجرا کنید:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    جایگزین کنید `<hub_name>` با نامی که برای IoT Hub خود استفاده کرده‌اید.

1. در VS Code، فایل `local.settings.json` را باز کنید. مقدار اضافی زیر را درون بخش `Values` اضافه کنید:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    جایگزین کنید `<connection string>` با مقداری که در مرحله قبل دریافت کردید. برای معتبر بودن JSON، باید پس از خط بالا یک ویرگول اضافه کنید.

### وظیفه - ایجاد یک محرک رویداد

اکنون آماده‌اید محرک رویداد را ایجاد کنید.

1. فرمان زیر را از داخل پوشه `soil-moisture-trigger` در ترمینال VS Code اجرا کنید:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    این کار یک Function جدید به نام `iot-hub-trigger`ایجاد می‌کند. محرک به نقطه پایانی سازگار با Event Hub در IoT Hub متصل می‌شود، بنابراین می‌توانید از محرک event hub استفاده کنید. محرک اختصاصی برای IoT Hub وجود ندارد.

با این کار پوشه‌ای درون پوشه `soil-moisture-trigger` به نام `iot-hub-trigger` ایجاد می‌شود که این تابع را در خود جای می‌دهد. این پوشه شامل فایل‌های زیر خواهد بود:

* `__init__.py` - این فایل کد Python است که محرک را در خود دارد و با استفاده از قرارداد نام‌گذاری استاندارد فایل‌های Python، این پوشه را به یک ماژول Python تبدیل می‌کند.

    این فایل کد زیر را در بر خواهد داشت:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    هسته محرک، تابع `main` است. همین تابع است که با رویدادهای IoT Hub فراخوانی می‌شود. این تابع پارامتری به نام `event` دارد که شامل یک `EventHubEvent`است. هر بار که پیامی به IoT Hub ارسال می‌شود، این تابع فراخوانی می‌شود و آن پیام را به‌عنوان `event`به آن می‌دهد، همراه با ویژگی‌هایی که با حاشیه‌نویسی‌هایی که در درس قبل دیدید یکسان هستند.

    The core of this function logs the event.

* `function.json` - این فایل شامل پیکربندی محرک است. بخش اصلی پیکربندی در بخشی به نام `bindings`قرار دارد. اتصال (binding) به پیوندی میان Azure Functions و سایر سرویس‌های Azure گفته می‌شود. این تابع یک اتصال ورودی به event hub دارد؛ به event hub متصل می‌شود و داده دریافت می‌کند.

    > 💁 همچنین می‌توانید اتصال‌های خروجی داشته باشید تا خروجی یک تابع به سرویس دیگری ارسال شود. برای مثال، می‌توانید یک اتصال خروجی به پایگاه داده اضافه کنید و رویداد IoT Hub را از تابع برگردانید؛ در این صورت رویداد به‌طور خودکار در پایگاه داده درج می‌شود.

    ✅ کمی تحقیق کنید: درباره اتصال‌ها در مستندات [مفاهیم محرک‌ها و اتصال‌های Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    بخش `bindings` شامل پیکربندی اتصال است. مقادیر مورد توجه عبارت‌اند از:

  * `"type": "eventHubTrigger"` - این مقدار به تابع می‌گوید که باید به رویدادهای یک Event Hub گوش دهد
  * `"name": "events"` - این نام پارامتری است که برای رویدادهای Event Hub استفاده می‌شود. این نام با نام پارامتر در تابع `main` در کد Python مطابقت دارد.
  * `"direction": "in"` - این یک اتصال ورودی است؛ داده‌های event hub وارد تابع می‌شوند
  * `"connection": ""` - این مقدار نام تنظیمی را مشخص می‌کند که رشته اتصال از آن خوانده می‌شود. هنگام اجرای محلی، این تنظیم از فایل `local.settings.json` خوانده می‌شود.

    > 💁 رشته اتصال را نمی‌توان در فایل `function.json` ذخیره کرد؛ باید از تنظیمات خوانده شود. این کار مانع از آن می‌شود که رشته اتصال خود را ناخواسته در معرض دید قرار دهید.

1. به‌دلیل [وجود یک اشکال در قالب Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250)، مقدار `function.json` برای فیلد `cardinality` نادرست است. این فیلد را از `many` به `one`:

    ```json
    "cardinality": "one",
    ```

1. مقدار `"connection"` را در فایل `function.json` به‌روزرسانی کنید تا به مقدار جدیدی که به فایل `local.settings.json` اضافه کرده‌اید اشاره کند:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 به یاد داشته باشید: این مقدار باید به تنظیم اشاره کند، نه اینکه خود رشته اتصال واقعی را دربر داشته باشد.

1. رشته اتصال حاوی مقدار `eventHubName` است، بنابراین مقدار مربوط به آن در فایل `function.json` باید پاک شود. این مقدار را به یک رشته خالی تغییر دهید:

    ```json
    "eventHubName": "",
    ```

### وظیفه - اجرای محرک رویداد

1. مطمئن شوید که ناظر رویداد IoT Hub در حال اجرا نیست. اگر هم‌زمان با برنامه Functions اجرا شود، برنامه Functions نمی‌تواند متصل شود و رویدادها را دریافت کند.

    > 💁 چندین برنامه می‌توانند با استفاده از *گروه‌های مصرف‌کننده*. به نقطه‌های پایانی IoT Hub متصل شوند. این موضوع در درس بعدی بررسی می‌شود.

1. برای اجرای برنامه Functions، فرمان زیر را در ترمینال VS Code اجرا کنید

    ```sh
    func start
    ```

    برنامه Functions راه‌اندازی می‌شود و تابع `iot-hub-trigger` را پیدا می‌کند. سپس هر رویدادی را که در روز گذشته به IoT Hub ارسال شده است پردازش خواهد کرد.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    هر بار فراخوانی تابع با یک بلوک `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` احاطه می‌شود؛ بنابراین می‌توانید ببینید در هر بار فراخوانی تابع چند پیام پردازش شده است.

1. مطمئن شوید دستگاه IoT شما در حال اجراست. پیام‌های جدید رطوبت خاک را در برنامه Functions خواهید دید.

1. برنامه Functions را متوقف و دوباره راه‌اندازی کنید. خواهید دید که پیام‌های قبلی را دوباره پردازش نمی‌کند و فقط پیام‌های جدید را پردازش خواهد کرد.

> 💁 VS Code از اشکال‌زدایی برنامه‌های Functions نیز پشتیبانی می‌کند. می‌توانید با کلیک کردن روی حاشیه کنار ابتدای هر خط کد یا قرار دادن مکان‌نما روی یک خط و انتخاب گزینه *اجرا -> تغییر وضعیت نقطه توقف*, یا فشردن `F9`، نقطه‌های توقف تنظیم کنید. می‌توانید با انتخاب گزینه *اجرا -> شروع اشکال‌زدایی*, ، فشردن `F5`یا انتخاب بخش *اجرا و اشکال‌زدایی* و انتخاب دکمه **شروع اشکال‌زدایی** اشکال‌زدا را راه‌اندازی کنید. با این کار می‌توانید جزئیات رویدادهای در حال پردازش را ببینید.

#### عیب‌یابی

* اگر با خطای زیر روبه‌رو شدید:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    بررسی کنید که Azurite در حال اجرا باشد و مقدار `AzureWebJobsStorage` را در فایل `local.settings.json` روی `UseDevelopmentStorage=true`.

* تنظیم کرده باشید.

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    اگر با خطای زیر روبه‌رو شدید: `cardinality` بررسی کنید که مقدار `function.json` را در فایل `one`.

* روی

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    تنظیم کرده باشید. `eventHubName` اگر با خطای زیر روبه‌رو شدید: `function.json` بررسی کنید که مقدار

## را در فایل

روی یک رشته خالی تنظیم کرده باشید. *ارسال درخواست‌های متد مستقیم از کد بدون سرور*. تا اینجا برنامه Functions شما با استفاده از نقطه پایانی سازگار با Event Hub، پیام‌های IoT Hub را دریافت می‌کند. اکنون باید فرمان‌هایی به دستگاه IoT ارسال کنید. این کار با استفاده از اتصال دیگری به IoT Hub از طریق

مدیر ثبت

### مدیر ثبت ابزاری است که به شما امکان می‌دهد دستگاه‌های ثبت‌شده در IoT Hub را ببینید و با ارسال پیام‌های ابر به دستگاه، درخواست‌های متد مستقیم یا به‌روزرسانی دوقلوی دستگاه، با آن‌ها ارتباط برقرار کنید. همچنین می‌توانید از آن برای ثبت، به‌روزرسانی یا حذف دستگاه‌های IoT در IoT Hub استفاده کنید.

1. برای اتصال به مدیر ثبت، به یک رشته اتصال نیاز دارید.

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    وظیفه - دریافت رشته اتصال مدیر ثبت `<hub_name>` برای دریافت رشته اتصال، فرمان زیر را اجرا کنید:

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. جایگزین کنید `local.settings.json` با نامی که برای IoT Hub خود استفاده کرده‌اید. `Values` در VS Code، فایل

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    را باز کنید. مقدار اضافی زیر را درون بخش `<connection string>` اضافه کنید:

### جایگزین کنید

1. با مقداری که در مرحله قبل دریافت کردید. برای معتبر بودن JSON، باید پس از خط بالا یک ویرگول اضافه کنید. `requirements.txt` وظیفه - ارسال درخواست متد مستقیم به یک دستگاه

    ```sh
    azure-iot-hub
    ```

1. SDK مدیر ثبت از طریق یک بسته Pip در دسترس است. برای افزودن وابستگی به این بسته، خط زیر را به فایل

    ```sh
    pip install -r requirements.txt
    ```

1. اضافه کنید: `__init__.py` مطمئن شوید محیط مجازی در ترمینال VS Code فعال است و فرمان زیر را برای نصب بسته‌های Pip اجرا کنید:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    واردسازی‌های زیر را به فایل

1. اضافه کنید: `main` این کار برخی کتابخانه‌های سیستمی و همچنین کتابخانه‌های لازم برای تعامل با مدیر ثبت و ارسال درخواست‌های متد مستقیم را وارد می‌کند.

1. کد داخل متد `main` را حذف کنید، اما خود متد را نگه دارید.

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    در متد

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. کد زیر را اضافه کنید:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    این کد بدنه رویداد را که حاوی پیام JSON ارسال‌شده از دستگاه IoT است استخراج می‌کند. `relay_on` در پایین این بخش، کد زیر را اضافه کنید: `relay_off` این کد میزان رطوبت خاک را از پیام دریافت می‌کند. سپس رطوبت خاک را بررسی می‌کند و بر اساس مقدار آن، یک کلاس کمکی برای درخواست متد مستقیم مربوط به

1. یا

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    ایجاد می‌کند. درخواست متد به payload نیاز ندارد، بنابراین یک سند JSON خالی ارسال می‌شود. `REGISTRY_MANAGER_CONNECTION_STRING` در پایین این بخش، کد زیر را اضافه کنید: `local.settings.json` این کد `os.environ` را از فایل لود می‌کند. مقادیر این فایل به‌عنوان متغیرهای محیطی در دسترس قرار می‌گیرند و با استفاده از تابع، که دیکشنری همه متغیرهای محیطی را برمی‌گرداند، می‌توان آن‌ها را خواند.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. در زیر این مورد، کد زیر را اضافه کنید:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    این کد به مدیر رجیستری می‌گوید درخواست متد مستقیم را به دستگاهی بفرستد که داده‌های تله‌متری را ارسال کرده است.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. اپ Functions را اجرا کنید و مطمئن شوید دستگاه IoT شما در حال ارسال داده است. پیام‌های در حال پردازش و درخواست‌های متد مستقیمِ در حال ارسال را خواهید دید. حسگر رطوبت خاک را داخل خاک ببرید و بیرون بیاورید تا تغییر مقادیر و روشن و خاموش شدن رله را ببینید.

> 💁 این کد را می‌توانید در پوشه [کد/توابع](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) پیدا کنید.

## کد بدون‌سرور خود را در فضای ابری مستقر کنید

اکنون کد شما به‌صورت محلی کار می‌کند؛ بنابراین گام بعدی استقرار اپ Functions در فضای ابری است.

### وظیفه - ایجاد منابع ابری

اپ Functions شما باید در یک منبع Functions App در Azure مستقر شود که درون Resource Group ایجادشده برای IoT Hub شما قرار دارد. همچنین باید یک Storage Account در Azure ایجاد کنید تا جایگزین نمونه‌سازی‌شده‌ای شود که به‌صورت محلی اجرا می‌کنید.

1. برای ایجاد یک حساب ذخیره‌سازی، فرمان زیر را اجرا کنید:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    جایگزین کنید `<storage_name>` را با نامی برای حساب ذخیره‌سازی خود. این نام باید در سراسر جهان یکتا باشد، زیرا بخشی از نشانی اینترنتی مورد استفاده برای دسترسی به حساب ذخیره‌سازی است. برای این نام فقط می‌توانید از حروف کوچک و عدد استفاده کنید و هیچ نویسه دیگری مجاز نیست؛ همچنین طول آن حداکثر ۲۴ نویسه است. چیزی مانند `sms` را انتخاب کنید و در انتها یک شناسه یکتا، مانند چند واژه تصادفی یا نام خود، اضافه کنید.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. برای ایجاد یک Function App، فرمان زیر را اجرا کنید:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    جایگزین کنید `<location>` را با مکانی که هنگام ایجاد Resource Group در درس قبلی استفاده کردید.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### وظیفه - بارگذاری تنظیمات برنامه

هنگام توسعه اپ Functions، تعدادی تنظیمات را در فایل `local.settings.json` ذخیره کردید که شامل رشته‌های اتصال برای IoT Hub شما بودند. این تنظیمات باید در Application Settings اپ Functions شما در Azure ثبت شوند تا کدتان بتواند از آن‌ها استفاده کند.

> 🎓 فایل `local.settings.json` فقط برای تنظیمات توسعه محلی است و نباید در کنترل کد منبع، مانند GitHub، ثبت شود. هنگام استقرار در فضای ابری، از Application Settings استفاده می‌شود. Application Settings جفت‌های کلید/و مقدار هستند که در فضای ابری میزبانی می‌شوند و هنگام اتصال کد شما به IoT Hub، از طریق متغیرهای محیطی در کدتان یا به‌وسیله محیط اجرایی خوانده می‌شوند.

1. برای تنظیم مقدار تنظیم `IOT_HUB_CONNECTION_STRING` در Application Settings اپ Functions، فرمان زیر را اجرا کنید:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    جایگزین کنید `<functions_app_name>` را با نامی که برای اپ Functions خود انتخاب کردید.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. مرحله بالا را تکرار کنید، اما مقدار `REGISTRY_MANAGER_CONNECTION_STRING` را برابر مقدار متناظر در فایل `local.settings.json` قرار دهید.

هنگام اجرای این فرمان‌ها، فهرستی از همه Application Settingsهای اپ Functions نیز نمایش داده می‌شود. می‌توانید از این فهرست برای بررسی درستی مقادیر تنظیم‌شده استفاده کنید.

> 💁 خواهید دید که مقداری از پیش برای `AzureWebJobsStorage`تنظیم شده است. در فایل `local.settings.json` شما، این مقدار برای استفاده از شبیه‌ساز ذخیره‌سازی محلی تنظیم شده بود. هنگام ایجاد اپ Functions، حساب ذخیره‌سازی را به‌عنوان پارامتر وارد کردید و این مقدار به‌طور خودکار در این تنظیم قرار می‌گیرد.

### وظیفه - استقرار اپ Functions در فضای ابری

اکنون که اپ Functions آماده است، می‌توانید کدتان را مستقر کنید.

1. برای انتشار اپ Functions، فرمان زیر را از ترمینال VS Code اجرا کنید:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    جایگزین کنید `<functions_app_name>` را با نامی که برای اپ Functions خود انتخاب کردید.

کد بسته‌بندی و به اپ Functions فرستاده می‌شود تا در آنجا مستقر و اجرا شود. خروجی زیادی در کنسول نمایش داده خواهد شد و در پایان، استقرار تأیید می‌شود و فهرستی از توابع مستقرشده نشان داده می‌شود. در این مورد، فهرست فقط شامل تریگر خواهد بود.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

مطمئن شوید دستگاه IoT شما در حال اجراست. با تغییر رطوبت خاک یا بردن حسگر به داخل خاک و بیرون آوردن آن، میزان رطوبت را تغییر دهید. با تغییر رطوبت خاک، روشن و خاموش شدن رله را خواهید دید.

---

## 🚀 چالش

در درس قبلی، زمان‌بندی رله را با لغو اشتراک از پیام‌های MQTT هنگام روشن بودن رله و برای مدت کوتاهی پس از خاموش شدن آن مدیریت کردید. در اینجا نمی‌توانید از این روش استفاده کنید؛ نمی‌توانید اشتراک تریگر IoT Hub خود را لغو کنید.

به راه‌های دیگری فکر کنید که می‌توانید این وضعیت را در اپ Functions خود مدیریت کنید.

## آزمون پس از درس

[آزمون پس از درس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## مرور و مطالعهٔ خودآموز

* دربارهٔ رایانش بدون‌سرور در صفحهٔ [رایانش بدون‌سرور در ویکی‌پدیا](https://wikipedia.org/wiki/Serverless_computing)
* دربارهٔ استفاده از رایانش بدون‌سرور در Azure، همراه با چند نمونهٔ دیگر، در این مطلب بخوانید: [برای نیازهای IoT خود بدون‌سرور شوید؛ مطلب وبلاگ Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* دربارهٔ Azure Functions در اینجا بیشتر بیاموزید: [کانال یوتیوب Azure Functions](https://www.youtube.com/c/AzureFunctions)

## تکلیف

[افزودن کنترل دستی رله](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->