# اپنی ایپلیکیشن کی منطق کو کلاؤڈ پر منتقل کریں

![اس سبق کا اسکیچ نوٹ کا جائزہ](../../../../../translated_images/ur/lesson-9.dfe99c8e891f48e1.webp)

> اسکیچ نوٹ از [نیتیا نرسمہن](https://github.com/nitya)۔ بڑے ورژن کے لیے تصویر پر کلک کریں۔


یہ سبق [IoT for Beginners Project 2 - Digital Agriculture سیریز](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) کی جانب سے [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![سرور لیس کوڈ کے ذریعے اپنے IoT آلے کو کنٹرول کریں](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## سبق سے پہلے کا کوئز

[سبق سے پہلے کا کوئز](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## تعارف

پچھلے سبق میں، آپ نے سیکھا کہ اپنے پودے کی مٹی کی نمی کی نگرانی اور ریلے کنٹرول کو کلاؤڈ پر مبنی IoT سروس سے کیسے منسلک کیا جاتا ہے۔ اگلا مرحلہ یہ ہے کہ ریلے کے وقت کو کنٹرول کرنے والا سرور کوڈ کلاؤڈ پر منتقل کیا جائے۔ اس سبق میں آپ سیکھیں گے کہ سرور لیس فنکشنز کے ذریعے یہ کام کیسے کیا جائے۔

اس سبق میں ہم ان موضوعات کا احاطہ کریں گے:

* [سرور لیس کیا ہے؟](#what-is-serverless)
* [سرور لیس ایپلیکیشن بنائیں](#create-a-serverless-application)
* [IoT Hub ایونٹ ٹرگر بنائیں](#create-an-iot-hub-event-trigger)
* [سرور لیس کوڈ سے براہِ راست طریقے کی درخواستیں بھیجیں](#send-direct-method-requests-from-serverless-code)
* [اپنا سرور لیس کوڈ کلاؤڈ پر تعینات کریں](#deploy-your-serverless-code-to-the-cloud)

## سرور لیس کیا ہے؟

سرور لیس، یا سرور لیس کمپیوٹنگ، میں کوڈ کے چھوٹے حصے بنانا شامل ہے جو مختلف قسم کے ایونٹس کے جواب میں کلاؤڈ میں چلائے جاتے ہیں۔ ایونٹ ہونے پر آپ کا کوڈ چلتا ہے اور اسے اس ایونٹ سے متعلق ڈیٹا دیا جاتا ہے۔ یہ ایونٹس بہت سی چیزوں سے پیدا ہو سکتے ہیں، مثلاً ویب درخواستیں، قطار میں شامل کیے گئے پیغامات، ڈیٹابیس میں ڈیٹا کی تبدیلیاں، یا IoT آلات کی جانب سے IoT سروس کو بھیجے گئے پیغامات۔

![IoT سروس سے سرور لیس سروس کو بھیجے جانے والے ایونٹس، جنہیں ایک ہی وقت میں متعدد فنکشنز کے ذریعے پراسیس کیا جا رہا ہے](../../../../../translated_images/ur/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 اگر آپ نے پہلے ڈیٹابیس ٹرگرز استعمال کیے ہیں، تو اسے اسی طرح سمجھیں: کسی ایونٹ، مثلاً قطار داخل کرنے، سے کوڈ ٹرگر ہوتا ہے۔

![جب بہت سے ایونٹس ایک ہی وقت میں بھیجے جاتے ہیں، تو سرور لیس سروس ان سب کو بیک وقت چلانے کے لیے اپنی گنجائش بڑھا لیتی ہے](../../../../../translated_images/ur/serverless-scaling.f8c769adf0413fd1.webp)

آپ کا کوڈ صرف اسی وقت چلتا ہے جب ایونٹ پیش آتا ہے؛ باقی اوقات میں آپ کے کوڈ کو چلتا رکھنے والی کوئی چیز نہیں ہوتی۔ ایونٹ پیش آتا ہے، آپ کا کوڈ لوڈ ہوتا ہے اور چلتا ہے۔ اس سے سرور لیس کو بہت زیادہ توسیع پذیر بنانا ممکن ہوتا ہے—اگر ایک ہی وقت میں بہت سے ایونٹس پیش آئیں، تو کلاؤڈ فراہم کنندہ دستیاب سرورز پر آپ کے فنکشن کو بیک وقت اتنی بار چلا سکتا ہے جتنی آپ کو ضرورت ہو۔ اس کا نقصان یہ ہے کہ اگر آپ کو ایونٹس کے درمیان معلومات بانٹنی ہوں، تو انہیں میموری میں رکھنے کے بجائے کسی جگہ، مثلاً ڈیٹابیس میں، محفوظ کرنا ہوگا۔

آپ کا کوڈ ایک فنکشن کی صورت میں لکھا جاتا ہے جو ایونٹ کی تفصیلات کو پیرامیٹر کے طور پر لیتا ہے۔ آپ ان سرور لیس فنکشنز کو لکھنے کے لیے بہت سی پروگرامنگ زبانیں استعمال کر سکتے ہیں۔

> 🎓 سرور لیس کو Functions as a service بھی کہا جاتا ہے (FaaS) کیونکہ ہر ایونٹ ٹرگر کوڈ میں ایک فنکشن کے طور پر نافذ کیا جاتا ہے۔

نام کے برخلاف، سرور لیس میں دراصل سرورز استعمال ہوتے ہیں۔ اسے یہ نام اس لیے دیا گیا ہے کہ بطور ڈویلپر آپ کو ان سرورز کی فکر نہیں ہوتی جو آپ کا کوڈ چلانے کے لیے درکار ہیں؛ آپ کو صرف اس بات سے غرض ہوتی ہے کہ ایونٹ کے جواب میں آپ کا کوڈ چلے۔ کلاؤڈ فراہم کنندہ کے پاس ایک سرور لیس *رن ٹائم* ہوتا ہے جو آپ کے کوڈ کو چلانے کے لیے درکار سرورز، نیٹ ورکنگ، اسٹوریج، CPU، میموری اور دیگر تمام چیزوں کی تخصیص کا انتظام کرتا ہے۔ اس ماڈل میں آپ سروس کے لیے فی سرور ادائیگی نہیں کرتے، کیونکہ کوئی مخصوص سرور نہیں ہوتا۔ اس کے بجائے آپ اپنے کوڈ کے چلنے کے وقت اور استعمال ہونے والی میموری کی مقدار کے مطابق ادائیگی کرتے ہیں۔

> 💰 سرور لیس کلاؤڈ میں کوڈ چلانے کے سستے ترین طریقوں میں سے ایک ہے۔ مثال کے طور پر، یہ تحریر لکھے جانے کے وقت، ایک کلاؤڈ فراہم کنندہ آپ کے تمام سرور لیس فنکشنز کو مہینے میں مجموعی طور پر 1,000,000 مرتبہ چلانے کی اجازت دیتا ہے، اس سے پہلے کہ وہ رقم وصول کرنا شروع کرے، اور اس کے بعد وہ فی 1,000,000 اجرا کے لیے$US$0.20 وصول کرتا ہے۔ جب آپ کا کوڈ نہیں چل رہا ہوتا تو آپ ادائیگی نہیں کرتے۔

IoT ڈویلپر کی حیثیت سے، سرور لیس ماڈل آپ کے لیے بہترین ہے۔ آپ ایسا فنکشن لکھ سکتے ہیں جو آپ کی کلاؤڈ پر میزبانی کردہ IoT سروس سے منسلک کسی بھی IoT آلے سے بھیجے گئے پیغامات کے جواب میں چلایا جائے۔ آپ کا کوڈ بھیجے گئے تمام پیغامات کو سنبھالے گا، مگر صرف ضرورت کے وقت چلے گا۔

✅ اس کوڈ پر دوبارہ غور کریں جو آپ نے MQTT کے ذریعے پیغامات سننے کے لیے سرور کوڈ کے طور پر لکھا تھا۔ سرور لیس کے ذریعے یہ کلاؤڈ میں کیسے چل سکتا ہے؟ آپ کے خیال میں سرور لیس کمپیوٹنگ کی معاونت کے لیے کوڈ میں کیا تبدیلیاں کرنا ہوں گی؟

> 💁 سرور لیس ماڈل کوڈ چلانے کے علاوہ دیگر کلاؤڈ سروسز میں بھی رائج ہو رہا ہے۔ مثال کے طور پر، کلاؤڈ میں سرور لیس قیمتوں کے ماڈل کے ساتھ سرور لیس ڈیٹابیس دستیاب ہیں، جہاں آپ ڈیٹابیس پر کی جانے والی ہر درخواست، مثلاً استفسار یا اندراج، کے لیے ادائیگی کرتے ہیں۔ عموماً قیمت کا تعین درخواست پوری کرنے کے لیے کیے گئے کام کی مقدار کے مطابق ہوتا ہے۔ مثال کے طور پر، پرائمری کلید کے ذریعے ایک قطار منتخب کرنے کی لاگت اس پیچیدہ کارروائی سے کم ہوگی جس میں متعدد ٹیبلز کو جوڑ کر ہزاروں نتائج واپس کیے جائیں۔

## سرور لیس ایپلیکیشن بنائیں

Microsoft کی سرور لیس کمپیوٹنگ سروس کو Azure Functions کہتے ہیں۔

![Azure Functions کا لوگو](../../../../../translated_images/ur/azure-functions-logo.1cfc8e3204c9c44a.webp)

ذیل کی مختصر ویڈیو میں Azure Functions کا جائزہ پیش کیا گیا ہے

[![Azure Functions کے جائزے کی ویڈیو](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 ویڈیو دیکھنے کے لیے اوپر دی گئی تصویر پر کلک کریں

✅ کچھ وقت نکال کر تحقیق کریں اور [Microsoft Azure Functions دستاویزات](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions لکھنے کے لیے، اپنی پسند کی زبان میں Azure Functions ایپ سے آغاز کریں۔ بنیادی طور پر Azure Functions، Python، JavaScript، TypeScript، C#، F#، Java، اور Powershell کو سپورٹ کرتا ہے۔ اس سبق میں آپ Python میں Azure Functions ایپ لکھنا سیکھیں گے۔

> 💁 Azure Functions حسبِ ضرورت ہینڈلرز کو بھی سپورٹ کرتا ہے، اس لیے آپ اپنے فنکشنز HTTP درخواستوں کو سپورٹ کرنے والی کسی بھی زبان میں لکھ سکتے ہیں، جن میں COBOL جیسی پرانی زبانیں بھی شامل ہیں۔

Functions ایپس ایک یا زیادہ *ٹرگرز* پر مشتمل ہوتی ہیں—ایسے فنکشنز جو ایونٹس کا جواب دیتے ہیں۔ آپ ایک Functions ایپ میں متعدد ٹرگرز رکھ سکتے ہیں، جو سب مشترکہ کنفیگریشن استعمال کریں گے۔ مثال کے طور پر، اپنی Functions ایپ کی کنفیگریشن فائل میں آپ اپنے IoT Hub سے کنکشن کی تفصیلات رکھ سکتے ہیں، اور ایپ کے تمام فنکشنز ان تفصیلات کو ایونٹس سے منسلک ہونے اور انہیں سننے کے لیے استعمال کر سکتے ہیں۔

### کام — Azure Functions کے ٹولز انسٹال کریں

> یہ تحریر لکھے جانے کے وقت، Azure Functions کے کوڈ ٹولز Python پروجیکٹس کے ساتھ Apple Silicon پر پوری طرح کام نہیں کرتے۔ اس کے بجائے آپ کو Intel پر مبنی Mac، Windows PC، یا Linux PC استعمال کرنا ہوگا۔

Azure Functions کی ایک عمدہ خصوصیت یہ ہے کہ آپ انہیں مقامی طور پر چلا سکتے ہیں۔ کلاؤڈ میں استعمال ہونے والا وہی رن ٹائم آپ کے کمپیوٹر پر چلایا جا سکتا ہے، جس سے آپ IoT پیغامات کا جواب دینے والا کوڈ لکھ کر مقامی طور پر چلا سکتے ہیں۔ ایونٹس کے ہینڈل ہوتے وقت آپ اپنے کوڈ کو ڈیبگ بھی کر سکتے ہیں۔ جب آپ اپنے کوڈ سے مطمئن ہو جائیں، تو اسے کلاؤڈ پر تعینات کیا جا سکتا ہے۔

Azure Functions کے ٹولز CLI کے طور پر دستیاب ہیں، جسے Azure Functions Core Tools کہا جاتا ہے۔

1. Azure Functions کے بنیادی ٹولز انسٹال کرنے کے لیے ان ہدایات پر عمل کریں جو یہاں دی گئی ہیں: [Azure Functions Core Tools کی دستاویزات](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code کے لیے Azure Functions ایکسٹینشن انسٹال کریں۔ یہ ایکسٹینشن Azure Functions بنانے، ڈیبگ کرنے اور تعینات کرنے میں مدد دیتی ہے۔ اس بارے میں مزید معلومات کے لیے دیکھیں: [Azure Functions ایکسٹینشن کی دستاویزات](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Code میں یہ ایکسٹینشن انسٹال کرنے کی ہدایات۔

جب آپ اپنی Azure Functions ایپ کلاؤڈ پر تعینات کرتے ہیں، تو اسے ایپلیکیشن فائلز اور لاگ فائلز جیسی چیزیں محفوظ کرنے کے لیے تھوڑی سی کلاؤڈ اسٹوریج استعمال کرنا ہوتی ہے۔ جب آپ اپنی Functions ایپ مقامی طور پر چلاتے ہیں، تب بھی آپ کو کلاؤڈ اسٹوریج سے منسلک ہونا پڑتا ہے، لیکن حقیقی کلاؤڈ اسٹوریج استعمال کرنے کے بجائے آپ ایک اسٹوریج ایمولیٹر استعمال کر سکتے ہیں جسے [Azurite](https://github.com/Azure/Azurite)کہتے ہیں۔ یہ مقامی طور پر چلتا ہے، لیکن کلاؤڈ اسٹوریج کی طرح کام کرتا ہے۔

> 🎓 Azure میں، Azure Functions جو اسٹوریج استعمال کرتا ہے وہ Azure Storage Account ہے۔ یہ اکاؤنٹس فائلز، بلابز، ٹیبلز میں ڈیٹا یا قطاروں میں ڈیٹا محفوظ کر سکتے ہیں۔ آپ ایک اسٹوریج اکاؤنٹ متعدد ایپس کے درمیان بانٹ سکتے ہیں، مثلاً Functions ایپ اور ویب ایپ۔

1. Azurite ایک Node.js ایپ ہے، اس لیے آپ کو Node.js انسٹال کرنا ہوگا۔ ڈاؤن لوڈ اور انسٹالیشن کی ہدایات یہاں مل سکتی ہیں: [Node.js ویب سائٹ](https://nodejs.org/)۔ اگر آپ Mac استعمال کر رہے ہیں، تو آپ اسے یہاں سے بھی انسٹال کر سکتے ہیں: [Homebrew](https://formulae.brew.sh/formula/node).

1. درج ذیل کمانڈ استعمال کرکے Azurite انسٹال کریں (`npm` یہ ایک ایسا ٹول ہے جو Node.js انسٹال کرنے پر انسٹال ہوتا ہے):

    ```sh
    npm install -g azurite
    ```

1. ایک فولڈر بنائیں جس کا نام `azurite` ہو، تاکہ Azurite اسے ڈیٹا محفوظ کرنے کے لیے استعمال کر سکے:

    ```sh
    mkdir azurite
    ```

1. یہ نیا فولڈر دے کر Azurite چلائیں:

    ```sh
    azurite --location azurite
    ```

    Azurite اسٹوریج ایمولیٹر شروع ہو جائے گا اور مقامی Functions رن ٹائم سے منسلک ہونے کے لیے تیار ہوگا۔

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### کام — Azure Functions پروجیکٹ بنائیں

نئی Functions ایپ بنانے کے لیے Azure Functions CLI استعمال کیا جا سکتا ہے۔

1. اپنی Functions ایپ کے لیے ایک فولڈر بنائیں اور اس میں جائیں۔ اس کا نام رکھیں `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. اس فولڈر کے اندر Python کا ورچوئل ماحول بنائیں:

    ```sh
    python3 -m venv .venv
    ```

1. ورچوئل ماحول فعال کریں:

    * Windows پر:
        * اگر آپ Command Prompt استعمال کر رہے ہیں، یا Windows Terminal کے ذریعے Command Prompt استعمال کر رہے ہیں، تو یہ چلائیں:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * اگر آپ PowerShell استعمال کر رہے ہیں، تو یہ چلائیں:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS یا Linux پر یہ چلائیں:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 یہ کمانڈز اسی مقام سے چلائی جانی چاہییں جہاں آپ نے ورچوئل ماحول بنانے والی کمانڈ چلائی تھی۔ آپ کو کبھی بھی `.venv` فولڈر کے اندر جانے کی ضرورت نہیں ہوگی؛ ہمیشہ activate کمانڈ چلائیں، اور پیکجز انسٹال کرنے یا کوڈ چلانے والی کوئی بھی کمانڈ اسی فولڈر سے چلائیں جہاں آپ نے ورچوئل ماحول بنایا تھا۔

1. اس فولڈر میں Functions ایپ بنانے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    اس سے موجودہ فولڈر میں تین فائلیں بنیں گی:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. یہ `local.settings.json` فائل اس اسٹوریج اکاؤنٹ کی ترتیب رکھتی ہے جسے Functions ایپ استعمال کرے گی۔ پہلے سے اس کی قدر خالی ہوتی ہے، اس لیے اسے ترتیب دینا ہوگا۔ Azurite کے مقامی اسٹوریج ایمولیٹر سے منسلک ہونے کے لیے، اس قدر کو درج ذیل پر سیٹ کریں:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements فائل استعمال کرکے ضروری Pip پیکجز انسٹال کریں:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 ضروری Pip پیکجز اسی فائل میں ہونے چاہییں، تاکہ Functions ایپ کلاؤڈ پر تعینات ہونے پر رن ٹائم یقینی بنا سکے کہ درست پیکجز انسٹال کیے گئے ہیں۔

1. یہ جانچنے کے لیے کہ سب کچھ درست کام کر رہا ہے، آپ Functions رن ٹائم شروع کر سکتے ہیں۔ ایسا کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    func start
    ```

    آپ دیکھیں گے کہ رن ٹائم شروع ہو رہا ہے اور بتا رہا ہے کہ اسے کوئی جاب فنکشن نہیں ملا (ٹرگرز).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ اگر فائر وال کی اطلاع ملے، تو رسائی کی اجازت دیں کیونکہ `func` ایپلیکیشن کو آپ کے نیٹ ورک سے پڑھنے اور اس میں لکھنے کے قابل ہونا چاہیے۔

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
    > آپ ان انتباہات کو نظر انداز کر سکتے ہیں، بشرطیکہ Functions ایپ درست طور پر شروع ہو اور چلنے والے فنکشنز کی فہرست دکھائے۔ جیسا کہ [Microsoft Docs Q&A کے اس سوال](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) میں بتایا گیا ہے، اسے نظر انداز کیا جا سکتا ہے۔

1. دبا کر Functions ایپ بند کریں `ctrl+c`.

1. موجودہ فولڈر VS Code میں کھولیں، یا تو VS Code کھول کر اس فولڈر کو کھولیں، یا درج ذیل کمانڈ چلائیں:

    ```sh
    code .
    ```

    VS Code آپ کے Functions پروجیکٹ کو پہچان لے گا اور یہ اطلاع دکھائے گا:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![اطلاع](../../../../../translated_images/ur/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. یقینی بنائیں کہ VS Code ٹرمینل میں Python ورچوئل ماحول چل رہا ہو۔ ضرورت پڑنے پر اسے بند کرکے دوبارہ شروع کریں۔

## IoT Hub ایونٹ ٹرگر بنائیں

Functions ایپ آپ کے سرورلیس کوڈ کا خول ہے۔ IoT Hub کے ایونٹس پر ردِعمل دینے کے لیے، آپ اس ایپ میں IoT Hub ٹرگر شامل کر سکتے ہیں۔ اس ٹرگر کو IoT Hub کو بھیجے جانے والے پیغامات کے سلسلے سے منسلک ہو کر ان پر ردِعمل دینا ہوگا۔ پیغامات کا یہ سلسلہ حاصل کرنے کے لیے، آپ کے ٹرگر کو IoT Hub کے *ایونٹ ہب سے مطابقت رکھنے والے اینڈ پوائنٹ*.

IoT Hub، Azure کی ایک اور سروس Azure Event Hubs پر مبنی ہے۔ Event Hubs ایک ایسی سروس ہے جو آپ کو پیغامات بھیجنے اور وصول کرنے کی سہولت دیتی ہے؛ IoT Hub اس میں IoT آلات کے لیے خصوصیات شامل کرتا ہے۔ IoT Hub سے پیغامات پڑھنے کے لیے جس طرح آپ منسلک ہوتے ہیں، وہی طریقہ ہے جو Event Hubs استعمال کرتے وقت اختیار کیا جاتا ہے۔

✅ کچھ تحقیق کریں: Event Hubs کا جائزہ پڑھیں، جو [Azure Event Hubs کی دستاویزات](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)میں دیا گیا ہے۔ اس کی بنیادی خصوصیات کا IoT Hub سے کیا موازنہ ہے؟

کسی IoT آلے کو IoT Hub سے منسلک ہونے کے لیے ایک خفیہ کلید استعمال کرنا ہوتی ہے، جو اس بات کو یقینی بناتی ہے کہ صرف مجاز آلات ہی منسلک ہو سکیں۔ پیغامات پڑھنے کے لیے منسلک ہوتے وقت بھی یہی بات لاگو ہوتی ہے؛ آپ کے کوڈ کو ایک ایسے کنکشن اسٹرنگ کی ضرورت ہوگی جس میں خفیہ کلید کے ساتھ IoT Hub کی تفصیلات بھی شامل ہوں۔

> 💁 آپ کو جو طے شدہ کنکشن اسٹرنگ ملتی ہے، اس میں **iothubowner** اجازتیں ہوتی ہیں، جو اسے استعمال کرنے والے کسی بھی کوڈ کو IoT Hub پر مکمل اجازتیں دیتی ہیں۔ بہتر یہ ہے کہ آپ صرف درکار کم سے کم سطح کی اجازتوں کے ساتھ منسلک ہوں۔ اس کا احاطہ اگلے سبق میں کیا جائے گا۔

آپ کا ٹرگر منسلک ہو جانے کے بعد، فنکشن کے اندر موجود کوڈ IoT Hub کو بھیجے جانے والے ہر پیغام کے لیے چلایا جائے گا، چاہے اسے کسی بھی آلے نے بھیجا ہو۔ پیغام ٹرگر کو ایک پیرامیٹر کے طور پر دیا جائے گا۔

### کام - ایونٹ ہب سے مطابقت رکھنے والے اینڈ پوائنٹ کا کنکشن اسٹرنگ حاصل کریں

1. IoT Hub کے ایونٹ ہب سے مطابقت رکھنے والے اینڈ پوائنٹ کا کنکشن اسٹرنگ حاصل کرنے کے لیے، VS Code ٹرمینل میں یہ کمانڈ چلائیں:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    کو بدل کر `<hub_name>` اپنے IoT Hub کے لیے استعمال کیے گئے نام سے تبدیل کریں۔

1. VS Code میں، `local.settings.json` فائل کھولیں۔ اس کے `Values` سیکشن میں درج ذیل اضافی قدر شامل کریں:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    کو بدل کر `<connection string>` پچھلے مرحلے کی قدر سے تبدیل کریں۔ اسے درست JSON بنانے کے لیے آپ کو اوپر والی سطر کے بعد کوما لگانا ہوگا۔

### کام - ایونٹ ٹرگر بنائیں

اب آپ ایونٹ ٹرگر بنانے کے لیے تیار ہیں۔

1. VS Code ٹرمینل میں، `soil-moisture-trigger` فولڈر کے اندر سے یہ کمانڈ چلائیں:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    اس سے ایک نیا Function بنتا ہے جس کا نام `iot-hub-trigger`ہے۔ ٹرگر IoT Hub کے ایونٹ ہب سے مطابقت رکھنے والے اینڈ پوائنٹ سے منسلک ہوگا، اس لیے آپ ایونٹ ہب ٹرگر استعمال کر سکتے ہیں۔ IoT Hub کے لیے کوئی مخصوص ٹرگر موجود نہیں ہے۔

اس سے `soil-moisture-trigger` فولڈر کے اندر ایک فولڈر بنے گا جس کا نام `iot-hub-trigger` ہوگا اور اس میں اس فنکشن کی یہ فائلیں ہوں گی:

* `__init__.py` - یہ Python کوڈ فائل ہے جس میں ٹرگر موجود ہے؛ فولڈر کو Python ماڈیول میں تبدیل کرنے کے لیے معیاری Python فائل نام رکھنے کا طریقہ استعمال کیا گیا ہے۔

    اس فائل میں درج ذیل کوڈ ہوگا:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ٹرگر کا بنیادی حصہ `main` فنکشن ہے۔ یہی وہ فنکشن ہے جسے IoT Hub سے آنے والے ایونٹس کے ساتھ چلایا جاتا ہے۔ اس فنکشن کا ایک پیرامیٹر ہے جسے `event` کہا جاتا ہے، اور اس میں ایک `EventHubEvent`موجود ہے۔ IoT Hub کو ہر بار پیغام بھیجے جانے پر، اس فنکشن کو اس پیغام کے ساتھ چلایا جاتا ہے جو `event`کے طور پر دیا جاتا ہے، اس کے ساتھ وہ خصوصیات بھی ہوتی ہیں جو پچھلے سبق میں دیکھی گئی تشریحات جیسی ہیں۔

    The core of this function logs the event.

* `function.json` - اس میں ٹرگر کی تشکیل موجود ہے۔ بنیادی تشکیل `bindings`نامی سیکشن میں ہے۔ بائنڈنگ، Azure Functions اور دیگر Azure سروسز کے درمیان کنکشن کو کہتے ہیں۔ اس فنکشن میں ایونٹ ہب کے لیے ایک ان پٹ بائنڈنگ ہے - یہ ایونٹ ہب سے منسلک ہو کر ڈیٹا وصول کرتی ہے۔

    > 💁 آپ آؤٹ پٹ بائنڈنگز بھی استعمال کر سکتے ہیں، تاکہ فنکشن کا آؤٹ پٹ کسی دوسری سروس کو بھیجا جائے۔ مثال کے طور پر، آپ ڈیٹابیس میں آؤٹ پٹ بائنڈنگ شامل کرکے فنکشن سے IoT Hub ایونٹ واپس کر سکتے ہیں، اور وہ خودکار طور پر ڈیٹابیس میں داخل ہو جائے گا۔

    ✅ کچھ تحقیق کریں: [Azure Functions کے ٹرگرز اور بائنڈنگز کے تصورات کی دستاویزات](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    کا `bindings` سیکشن بائنڈنگ کی تشکیل پر مشتمل ہے۔ قابلِ توجہ قدریں یہ ہیں:

  * `"type": "eventHubTrigger"` - یہ فنکشن کو بتاتا ہے کہ اسے ایونٹ ہب سے آنے والے ایونٹس سننے ہیں
  * `"name": "events"` - یہ ایونٹ ہب کے ایونٹس کے لیے استعمال ہونے والے پیرامیٹر کا نام ہے۔ یہ Python کوڈ میں موجود `main` فنکشن کے پیرامیٹر کے نام سے مطابقت رکھتا ہے۔
  * `"direction": "in"` - یہ ایک ان پٹ بائنڈنگ ہے؛ ایونٹ ہب سے ڈیٹا فنکشن میں آتا ہے
  * `"connection": ""` - یہ اس سیٹنگ کا نام متعین کرتا ہے جہاں سے کنکشن اسٹرنگ پڑھنی ہے۔ مقامی طور پر چلانے پر، یہ سیٹنگ `local.settings.json` فائل سے پڑھی جائے گی۔

    > 💁 کنکشن اسٹرنگ کو `function.json` فائل میں محفوظ نہیں کیا جا سکتا؛ اسے سیٹنگز سے پڑھنا ضروری ہے۔ ایسا اس لیے ہے تاکہ آپ غلطی سے اپنی کنکشن اسٹرنگ ظاہر نہ کر دیں۔

1. میں موجود [Azure Functions ٹیمپلیٹ کے ایک بگ](https://github.com/Azure/azure-functions-templates/issues/1250)کی وجہ سے، `function.json` میں `cardinality` فیلڈ کی قدر غلط ہے۔ اس فیلڈ کو `many` سے بدل کر `one`:

    ```json
    "cardinality": "one",
    ```

1. کی قدر اپ ڈیٹ کریں `"connection"` فائل میں موجود `function.json` کو، تاکہ یہ آپ کی `local.settings.json` فائل میں شامل کردہ نئی قدر کی طرف اشارہ کرے:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 یاد رکھیں - اسے سیٹنگ کی طرف اشارہ کرنا چاہیے، اس میں اصل کنکشن اسٹرنگ نہیں ہونی چاہیے۔

1. کنکشن اسٹرنگ میں `eventHubName` قدر موجود ہے، اس لیے `function.json` فائل میں اس کی قدر خالی ہونی چاہیے۔ اس قدر کو خالی اسٹرنگ سے بدلیں:

    ```json
    "eventHubName": "",
    ```

### کام - ایونٹ ٹرگر چلائیں

1. یقینی بنائیں کہ IoT Hub ایونٹ مانیٹر نہیں چل رہا۔ اگر یہ Functions ایپ کے ساتھ بیک وقت چل رہا ہو، تو Functions ایپ منسلک ہو کر ایونٹس استعمال نہیں کر سکے گی۔

    > 💁 متعدد ایپس IoT Hub کے اینڈ پوائنٹس سے مختلف *کنزیومر گروپس*. استعمال کرتے ہوئے منسلک ہو سکتی ہیں۔ ان کا احاطہ بعد کے سبق میں کیا جائے گا۔

1. Functions ایپ چلانے کے لیے، VS Code ٹرمینل میں یہ کمانڈ چلائیں

    ```sh
    func start
    ```

    Functions ایپ شروع ہوگی اور `iot-hub-trigger` فنکشن کو دریافت کرے گی۔ پھر یہ گزشتہ دن کے دوران IoT Hub کو بھیجے گئے کسی بھی ایونٹ پر کارروائی کرے گی۔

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

    فنکشن کو ہر بار چلانے پر، آؤٹ پٹ میں اسے ایک `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` بلاک گھیرے گا، تاکہ آپ دیکھ سکیں کہ ہر فنکشن کال میں کتنے پیغامات پر کارروائی ہوئی۔

1. یقینی بنائیں کہ آپ کا IoT آلہ چل رہا ہو۔ آپ کو Functions ایپ میں مٹی کی نمی کے نئے پیغامات دکھائی دیں گے۔

1. Functions ایپ کو روک کر دوبارہ شروع کریں۔ آپ دیکھیں گے کہ یہ پہلے والے پیغامات پر دوبارہ کارروائی نہیں کرے گی، بلکہ صرف نئے پیغامات پر کارروائی کرے گی۔

> 💁 VS Code آپ کے Functions کی ڈیبگنگ کو بھی سپورٹ کرتا ہے۔ آپ کوڈ کی ہر سطر کے آغاز کے ساتھ والے حاشیے پر کلک کرکے، یا کوڈ کی سطر پر کرسر رکھ کر *چلائیں -> بریک پوائنٹ آن/آف کریں*, منتخب کرکے، یا `F9`دبا کر بریک پوائنٹس لگا سکتے ہیں۔ آپ *چلائیں -> ڈیبگنگ شروع کریں*, دبا کر، یا `F5`منتخب کرکے ڈیبگر شروع کر سکتے ہیں؛ یا *چلائیں اور ڈیبگ کریں* پین کھول کر **ڈیبگنگ شروع کریں** بٹن منتخب کریں۔ ایسا کرنے سے آپ زیرِ کارروائی ایونٹس کی تفصیلات دیکھ سکتے ہیں۔

#### مسائل کا حل

* اگر آپ کو درج ذیل خرابی ملے:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    جانچیں کہ Azurite چل رہا ہے اور آپ نے `AzureWebJobsStorage` کو `local.settings.json` فائل میں سیٹ کیا ہے۔ `UseDevelopmentStorage=true`.

* اگر آپ کو درج ذیل خرابی ملے:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    جانچیں کہ آپ نے `cardinality` کو `function.json` فائل میں سیٹ کیا ہے۔ `one`.

* اگر آپ کو درج ذیل خرابی ملے:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    جانچیں کہ آپ نے `eventHubName` کو `function.json` فائل میں خالی اسٹرنگ پر سیٹ کیا ہے۔

## سرورلیس کوڈ سے براہِ راست طریقے کی درخواستیں بھیجیں

اب تک آپ کی Functions ایپ، ایونٹ ہب سے مطابقت رکھنے والے اینڈ پوائنٹ کے ذریعے IoT Hub کے پیغامات سن رہی ہے۔ اب آپ کو IoT آلے کو کمانڈز بھیجنے کی ضرورت ہے۔ یہ IoT Hub سے ایک مختلف کنکشن، یعنی *رجسٹری مینیجر*. استعمال کرکے کیا جاتا ہے۔ رجسٹری مینیجر ایک ایسا ٹول ہے جس کی مدد سے آپ دیکھ سکتے ہیں کہ IoT Hub میں کون سے آلات رجسٹرڈ ہیں، اور کلاؤڈ سے آلے کو پیغامات بھیج کر، براہِ راست طریقے کی درخواستیں کرکے یا ڈیوائس ٹوئن اپ ڈیٹ کرکے ان آلات سے رابطہ کر سکتے ہیں۔ آپ اسے IoT Hub میں IoT آلات رجسٹر کرنے، اپ ڈیٹ کرنے یا حذف کرنے کے لیے بھی استعمال کر سکتے ہیں۔

رجسٹری مینیجر سے منسلک ہونے کے لیے، آپ کو ایک کنکشن اسٹرنگ درکار ہے۔

### کام - رجسٹری مینیجر کا کنکشن اسٹرنگ حاصل کریں

1. کنکشن اسٹرنگ حاصل کرنے کے لیے، یہ کمانڈ چلائیں:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    کو بدل کر `<hub_name>` اپنے IoT Hub کے لیے استعمال کیے گئے نام سے تبدیل کریں۔

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code میں، `local.settings.json` فائل کھولیں۔ اس کے `Values` سیکشن میں درج ذیل اضافی قدر شامل کریں:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    کو بدل کر `<connection string>` پچھلے مرحلے کی قدر سے تبدیل کریں۔ اسے درست JSON بنانے کے لیے آپ کو اوپر والی سطر کے بعد کوما لگانا ہوگا۔

### کام - کسی آلے کو براہِ راست طریقے کی درخواست بھیجیں

1. رجسٹری مینیجر کے لیے SDK ایک Pip پیکیج کے ذریعے دستیاب ہے۔ اس پیکیج کا انحصار شامل کرنے کے لیے، `requirements.txt` فائل میں درج ذیل سطر شامل کریں:

    ```sh
    azure-iot-hub
    ```

1. یقینی بنائیں کہ VS Code ٹرمینل میں ورچوئل ماحول فعال ہے، اور Pip پیکیجز انسٹال کرنے کے لیے یہ کمانڈ چلائیں:

    ```sh
    pip install -r requirements.txt
    ```

1. درج ذیل imports کو `__init__.py` فائل میں شامل کریں:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    یہ کچھ سسٹم لائبریریاں درآمد کرتا ہے، نیز رجسٹری مینیجر کے ساتھ تعامل اور براہِ راست طریقے کی درخواستیں بھیجنے والی لائبریریاں بھی۔

1. کے اندر موجود کوڈ ہٹا دیں `main` طریقے سے، لیکن طریقہ برقرار رکھیں۔

1. میں `main` طریقے، درج ذیل کوڈ شامل کریں:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    یہ کوڈ ایونٹ کی باڈی نکالتا ہے جس میں IoT آلے کا بھیجا ہوا JSON پیغام موجود ہے۔

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. اس کے نیچے، درج ذیل کوڈ شامل کریں:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    یہ کوڈ پیغام سے مٹی کی نمی حاصل کرتا ہے۔ پھر یہ مٹی کی نمی کی جانچ کرتا ہے اور قدر کے مطابق، براہِ راست طریقے کی درخواست کے لیے ایک معاون کلاس بناتا ہے، جو `relay_on` یا `relay_off` براہِ راست طریقہ ہوتا ہے۔ طریقے کی درخواست کو پے لوڈ کی ضرورت نہیں، اس لیے ایک خالی JSON دستاویز بھیجی جاتی ہے۔

1. اس کے نیچے یہ کوڈ شامل کریں:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    یہ `REGISTRY_MANAGER_CONNECTION_STRING` کو `local.settings.json` فائل سے لوڈ کرتا ہے۔ اس فائل کی قدریں ماحولیاتی متغیرات کے طور پر دستیاب ہوتی ہیں، اور انہیں `os.environ` فنکشن کے ذریعے پڑھا جا سکتا ہے؛ یہ فنکشن تمام ماحولیاتی متغیرات کی ایک ڈکشنری واپس کرتا ہے۔

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    یہ کوڈ رجسٹری مینیجر کو ہدایت دیتا ہے کہ براہِ راست طریقۂ کار کی درخواست اس آلے کو بھیجے جس نے ٹیلی میٹری بھیجی تھی۔

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions ایپ چلائیں اور یقینی بنائیں کہ آپ کا IoT آلہ ڈیٹا بھیج رہا ہے۔ آپ دیکھیں گے کہ پیغامات پر کارروائی ہو رہی ہے اور براہِ راست طریقۂ کار کی درخواستیں بھیجی جا رہی ہیں۔ مٹی کی نمی کا سینسر مٹی میں اندر اور باہر حرکت دے کر دیکھیں کہ قدریں کیسے بدلتی ہیں اور ریلے کیسے آن اور آف ہوتا ہے۔

> 💁 آپ کو یہ کوڈ [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) فولڈر میں مل سکتا ہے۔

## اپنے سرور لیس کوڈ کو کلاؤڈ پر تعینات کریں

آپ کا کوڈ اب مقامی طور پر کام کر رہا ہے، لہٰذا اگلا مرحلہ Functions App کو کلاؤڈ پر تعینات کرنا ہے۔

### کام — کلاؤڈ وسائل بنائیں

آپ کی Functions ایپ کو Azure کے ایک Functions App وسائل پر تعینات کرنا ہوگا، جو آپ کے IoT Hub کے لیے بنائے گئے Resource Group کے اندر ہوگا۔ آپ کو Azure میں ایک Storage Account بھی بنانا ہوگا تاکہ مقامی طور پر چلنے والے نقل شدہ اکاؤنٹ کی جگہ اسے استعمال کیا جا سکے۔

1. اسٹوریج اکاؤنٹ بنانے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    کی جگہ `<storage_name>` اپنے اسٹوریج اکاؤنٹ کا نام درج کریں۔ یہ نام پوری دنیا میں منفرد ہونا چاہیے، کیونکہ یہ اسٹوریج اکاؤنٹ تک رسائی کے لیے استعمال ہونے والے URL کا حصہ ہے۔ اس نام میں صرف چھوٹے انگریزی حروف اور اعداد استعمال کیے جا سکتے ہیں، کوئی اور حرف نہیں، اور اس کی زیادہ سے زیادہ لمبائی 24 حروف ہے۔ مثال کے طور پر `sms` جیسا نام استعمال کریں اور آخر میں کوئی منفرد شناخت کنندہ شامل کریں، مثلاً کچھ بے ترتیب الفاظ یا اپنا نام۔

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App بنانے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    کی جگہ `<location>` وہ مقام استعمال کریں جو آپ نے پچھلے سبق میں Resource Group بناتے وقت استعمال کیا تھا۔

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### کام — اپنی ایپلیکیشن کی ترتیبات اپ لوڈ کریں

جب آپ نے اپنی Functions App تیار کی، تو آپ نے کچھ ترتیبات `local.settings.json` فائل میں اپنے IoT Hub کے کنکشن اسٹرنگز کے لیے محفوظ کی تھیں۔ ان ترتیبات کو Azure میں اپنی Functions App کی Application Settings میں لکھنا ہوگا تاکہ آپ کا کوڈ انہیں استعمال کر سکے۔

> 🎓 `local.settings.json` فائل صرف مقامی ڈیولپمنٹ کی ترتیبات کے لیے ہے، اور اسے GitHub جیسے سورس کوڈ کنٹرول میں شامل نہیں کرنا چاہیے۔ کلاؤڈ پر تعیناتی کے بعد Application Settings استعمال کی جاتی ہیں۔ Application Settings کلاؤڈ میں میزبانی کیے جانے والے کلید/قدر کے جوڑے ہوتے ہیں، جنہیں آپ کے کوڈ میں یا IoT Hub سے منسلک ہوتے وقت رن ٹائم کے ذریعے ماحول کے متغیرات سے پڑھا جاتا ہے۔

1. Functions App کی Application Settings میں `IOT_HUB_CONNECTION_STRING` ترتیب کی قدر متعین کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    کی جگہ `<functions_app_name>` وہ نام استعمال کریں جو آپ نے اپنی Functions App کے لیے رکھا تھا۔

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. اوپر والا مرحلہ دہرائیں، لیکن `REGISTRY_MANAGER_CONNECTION_STRING` کی قدر کو اپنی `local.settings.json` فائل کی متعلقہ قدر پر سیٹ کریں۔

جب آپ یہ کمانڈز چلائیں گے، تو یہ فنکشن ایپ کی تمام Application Settings کی فہرست بھی دکھائیں گی۔ آپ اس فہرست سے جانچ سکتے ہیں کہ آپ کی قدریں درست طور پر سیٹ ہوئی ہیں۔

> 💁 آپ کو پہلے سے ایک قدر متعین نظر آئے گی برائے `AzureWebJobsStorage`۔ اپنی `local.settings.json` فائل میں، اسے مقامی اسٹوریج ایمولیٹر استعمال کرنے والی قدر پر سیٹ کیا گیا تھا۔ جب آپ نے Functions App بنائی، تو آپ نے ایک پیرامیٹر کے طور پر اسٹوریج اکاؤنٹ دیا تھا، اور یہ ترتیب خودکار طور پر سیٹ ہو جاتی ہے۔

### کام — اپنی Functions App کو کلاؤڈ پر تعینات کریں

اب جبکہ Functions App تیار ہے، آپ کا کوڈ تعینات کیا جا سکتا ہے۔

1. اپنی Functions App شائع کرنے کے لیے VS Code ٹرمینل سے درج ذیل کمانڈ چلائیں:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    کی جگہ `<functions_app_name>` وہ نام استعمال کریں جو آپ نے اپنی Functions App کے لیے رکھا تھا۔

کوڈ کو پیکیج بنا کر Functions App کو بھیجا جائے گا، جہاں اسے تعینات کرکے شروع کیا جائے گا۔ کنسول میں بہت سا آؤٹ پٹ دکھائی دے گا، جس کا اختتام تعیناتی کی تصدیق اور تعینات کردہ فنکشنز کی فہرست پر ہوگا۔ اس صورت میں فہرست میں صرف ٹرگر ہوگا۔

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

یقینی بنائیں کہ آپ کا IoT آلہ چل رہا ہے۔ مٹی کی نمی تبدیل کرنے کے لیے اسے نم کریں یا سینسر کو مٹی میں اندر اور باہر حرکت دیں۔ مٹی کی نمی بدلنے پر آپ ریلے کو آن اور آف ہوتے دیکھیں گے۔

---

## 🚀 چیلنج

پچھلے سبق میں، آپ نے ریلے کے آن ہونے کے دوران اور بند ہونے کے بعد تھوڑی دیر تک MQTT پیغامات کی رکنیت ختم کرکے ریلے کے وقت کو کنٹرول کیا تھا۔ یہاں آپ یہ طریقہ استعمال نہیں کر سکتے — آپ اپنے IoT Hub ٹرگر کی رکنیت ختم نہیں کر سکتے۔

اپنی Functions App میں اس مسئلے سے نمٹنے کے مختلف طریقوں پر غور کریں۔

## لیکچر کے بعد کا کوئز

[لیکچر کے بعد کا کوئز](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## جائزہ اور خود مطالعہ

* سرور لیس کمپیوٹنگ کے بارے میں مزید پڑھیں: [Wikipedia پر Serverless Computing کا صفحہ](https://wikipedia.org/wiki/Serverless_computing)
* Azure میں سرور لیس استعمال کرنے کے بارے میں مزید مثالوں سمیت پڑھیں: [IoT کی ضروریات کے لیے سرور لیس اختیار کریں — Azure بلاگ پوسٹ](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions کے بارے میں مزید جانیں: [Azure Functions کا YouTube چینل](https://www.youtube.com/c/AzureFunctions)

## اسائنمنٹ

[ریلے کو دستی طور پر کنٹرول کرنے کی سہولت شامل کریں](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->