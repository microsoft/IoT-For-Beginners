# ورچوئل سنگل بورڈ کمپیوٹر

IoT ڈیوائس، سینسرز اور ایکچویٹرز خریدنے کے بجائے، آپ IoT ہارڈویئر کی نقل تیار کرنے کے لیے اپنا کمپیوٹر استعمال کر سکتے ہیں۔ [CounterFit پروجیکٹ](https://github.com/CounterFit-IoT/CounterFit) آپ کو مقامی طور پر ایک ایپ چلانے دیتا ہے جو سینسرز اور ایکچویٹرز جیسے IoT ہارڈویئر کی نقل تیار کرتی ہے، اور آپ کو مقامی Python کوڈ سے ان تک رسائی دیتی ہے۔ یہ کوڈ اسی طرح لکھا جاتا ہے جیسے آپ Raspberry Pi پر حقیقی ہارڈویئر کے ساتھ لکھتے۔

## سیٹ اپ

CounterFit استعمال کرنے کے لیے، آپ کو اپنے کمپیوٹر پر کچھ مفت سافٹ ویئر انسٹال کرنا ہوگا۔

### کام

ضروری سافٹ ویئر انسٹال کریں۔

1. Python انسٹال کریں۔ ہدایات کے لیے [Python ڈاؤن لوڈز کا صفحہ](https://www.python.org/downloads/) دیکھیں کہ Python کا تازہ ترین ورژن کیسے انسٹال کریں۔

1. Visual Studio Code انسٹال کریں (VS Code)۔ یہ وہ ایڈیٹر ہے جس میں آپ اپنے ورچوئل ڈیوائس کا کوڈ Python میں لکھیں گے۔ VS Code انسٹال کرنے کی ہدایات کے لیے [VS Code دستاویزات](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) دیکھیں۔

    > 💁 اگر آپ کے پاس پسندیدہ ٹول ہے تو ان اسباق کے لیے کوئی بھی Python IDE یا ایڈیٹر استعمال کر سکتے ہیں، لیکن اسباق میں VS Code استعمال کرنے کی ہدایات دی جائیں گی۔

1. VS Code کی Pylance ایکسٹینشن انسٹال کریں۔ یہ VS Code کی ایک ایکسٹینشن ہے جو Python زبان کی معاونت فراہم کرتی ہے۔ VS Code میں یہ ایکسٹینشن انسٹال کرنے کی ہدایات کے لیے [Pylance ایکسٹینشن کی دستاویزات](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) دیکھیں۔

CounterFit ایپ کو انسٹال کرنے اور ترتیب دینے کی ہدایات اسائنمنٹ کی ہدایات میں متعلقہ وقت پر دی جائیں گی، کیونکہ اسے ہر پروجیکٹ کے لیے الگ سے انسٹال کیا جاتا ہے۔

## ہیلو ورلڈ

نئی پروگرامنگ زبان یا ٹیکنالوجی کے ساتھ شروعات کرتے وقت روایتی طور پر ایک 'ہیلو ورلڈ' ایپلیکیشن بنائی جاتی ہے۔ یہ ایک چھوٹی سی ایپلیکیشن ہوتی ہے جو کچھ ایسا متن دکھاتی ہے `"Hello World"` تاکہ یہ ظاہر ہو کہ تمام ٹولز درست طور پر ترتیب دیے گئے ہیں۔

ورچوئل IoT ہارڈویئر کے لیے Hello World ایپ اس بات کو یقینی بنائے گی کہ Python اور Visual Studio Code درست طریقے سے انسٹال ہیں۔ یہ ورچوئل IoT سینسرز اور ایکچویٹرز کے لیے CounterFit سے بھی منسلک ہوگی۔ یہ کوئی ہارڈویئر استعمال نہیں کرے گی، صرف یہ ثابت کرنے کے لیے منسلک ہوگی کہ سب کچھ ٹھیک کام کر رہا ہے۔

یہ ایپ نام کے فولڈر میں ہوگی `nightlight`،

### Python ورچوئل ماحول ترتیب دیں

Python کی طاقتور خصوصیات میں سے ایک یہ ہے کہ اس میں [Pip پیکجز](https://pypi.org) انسٹال کیے جا سکتے ہیں۔ یہ کوڈ کے ایسے پیکجز ہیں جنہیں دوسرے لوگوں نے لکھ کر انٹرنیٹ پر شائع کیا ہے۔ آپ ایک کمانڈ سے اپنے کمپیوٹر پر Pip پیکج انسٹال کر سکتے ہیں، پھر اسے اپنے کوڈ میں استعمال کر سکتے ہیں۔ آپ CounterFit سے رابطے کے لیے ایک پیکج انسٹال کرنے کو Pip استعمال کریں گے۔

بطورِ طے شدہ، جب آپ کوئی پیکج انسٹال کرتے ہیں تو وہ آپ کے کمپیوٹر پر ہر جگہ دستیاب ہوتا ہے۔ اس سے پیکج کے ورژنز کے مسائل پیدا ہو سکتے ہیں، مثلاً ایک ایپلیکیشن کسی ایسے ورژن پر منحصر ہو جو دوسری ایپلیکیشن کے لیے نیا ورژن انسٹال کرنے سے خراب ہو جائے۔ اس مسئلے سے بچنے کے لیے آپ استعمال کر سکتے ہیں [Python ورچوئل ماحول](https://docs.python.org/3/library/venv.html)، جو بنیادی طور پر ایک مخصوص فولڈر میں Python کی ایک نقل ہوتی ہے۔ جب آپ Pip پیکجز انسٹال کرتے ہیں تو وہ صرف اسی فولڈر میں انسٹال ہوتے ہیں۔

> 💁 اگر آپ Raspberry Pi استعمال کر رہے ہیں تو آپ نے اس ڈیوائس پر Pip پیکجز کے انتظام کے لیے ورچوئل ماحول ترتیب نہیں دیا ہوگا۔ اس کے بجائے آپ عالمی پیکجز استعمال کر رہے ہیں، کیونکہ انسٹالر اسکرپٹ نے Grove پیکجز عالمی طور پر انسٹال کیے ہیں۔

#### کام - Python ورچوئل ماحول ترتیب دیں

Python ورچوئل ماحول ترتیب دیں اور CounterFit کے Pip پیکجز انسٹال کریں۔

1. اپنے ٹرمینل یا کمانڈ لائن سے، اپنی پسند کی جگہ پر نیا ڈائریکٹری بنانے اور اس میں جانے کے لیے یہ کمانڈ چلائیں:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. اب فولڈر میں ورچوئل ماحول بنانے کے لیے یہ کمانڈ چلائیں `.venv` میں

    ```sh
    python3 -m venv .venv
    ```

    > 💁 آپ کو واضح طور پر `python3` چلانا ہوگا تاکہ ورچوئل ماحول بنے، کیونکہ ہو سکتا ہے آپ نے Python 3 کے ساتھ Python 2 بھی انسٹال کیا ہو (تازہ ترین ورژن)۔ اگر آپ نے Python2 انسٹال کیا ہوا ہے تو `python` چلانے سے Python 3 کے بجائے Python 2 استعمال ہوگا

1. ورچوئل ماحول فعال کریں:

    * Windows پر:
        * اگر آپ Command Prompt یا Windows Terminal کے ذریعے Command Prompt استعمال کر رہے ہیں تو یہ کمانڈ چلائیں:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * اگر آپ PowerShell استعمال کر رہے ہیں تو یہ کمانڈ چلائیں:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > اگر آپ کو اس سسٹم پر اسکرپٹس چلانے کی ممانعت سے متعلق خرابی ملے تو مناسب execution policy ترتیب دے کر اسکرپٹس چلانے کی اجازت دینی ہوگی۔ آپ PowerShell کو ایڈمنسٹریٹر کے طور پر کھول کر اور پھر یہ کمانڈ چلا کر ایسا کر سکتے ہیں:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            درج کریں `Y` جب تصدیق کے لیے پوچھا جائے۔ پھر PowerShell دوبارہ کھولیں اور پھر سے کوشش کریں۔

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 یہ کمانڈز اسی جگہ سے چلائی جائیں جہاں آپ نے ورچوئل ماحول بنانے والی کمانڈ چلائی تھی۔ آپ کو کبھی بھی فولڈر کے اندر جانے کی ضرورت نہیں ہوگی `.venv` ، آپ کو ہمیشہ activation کمانڈ اور پیکجز انسٹال کرنے یا کوڈ چلانے والی کمانڈز اسی فولڈر سے چلانی چاہئیں جہاں آپ نے ورچوئل ماحول بنایا تھا۔

1. ورچوئل ماحول فعال ہونے کے بعد، پہلے سے طے شدہ `python` کمانڈ وہی Python ورژن چلائے گی جس سے ورچوئل ماحول بنایا گیا تھا۔ ورژن معلوم کرنے کے لیے یہ کمانڈ چلائیں:

    ```sh
    python --version
    ```

    آؤٹ پٹ میں یہ شامل ہونا چاہیے:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 آپ کا Python ورژن مختلف ہو سکتا ہے؛ جب تک یہ 3.6 یا اس سے زیادہ ہو، آپ ٹھیک ہیں۔ اگر ایسا نہیں ہے تو یہ فولڈر حذف کریں، Python کا نیا ورژن انسٹال کریں اور دوبارہ کوشش کریں۔

1. CounterFit کے Pip پیکجز انسٹال کرنے کے لیے یہ کمانڈز چلائیں۔ ان پیکجز میں بنیادی CounterFit ایپ اور Grove ہارڈویئر کے لیے شِمز شامل ہیں۔ یہ شِمز آپ کو ایسا کوڈ لکھنے دیتی ہیں گویا آپ Grove ایکو سسٹم کے حقیقی سینسرز اور ایکچویٹرز پروگرام کر رہے ہوں، لیکن وہ ورچوئل IoT ڈیوائسز سے منسلک ہوتے ہیں۔

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    یہ pip پیکجز صرف ورچوئل ماحول میں انسٹال ہوں گے، اس کے باہر دستیاب نہیں ہوں گے۔

### کوڈ لکھیں

Python ورچوئل ماحول تیار ہونے کے بعد، آپ 'Hello World' ایپلیکیشن کا کوڈ لکھ سکتے ہیں

#### کام - کوڈ لکھیں

ایک Python ایپلیکیشن بنائیں جو `"Hello World"` کنسول پر پرنٹ کرے۔

1. اپنے ٹرمینل یا کمانڈ لائن سے، ورچوئل ماحول کے اندر یہ کمانڈ چلائیں تاکہ نام کی Python فائل بنائی جائے `app.py`:

    * Windows پر یہ چلائیں:

        ```cmd
        type nul > app.py
        ```

    * macOS یا Linux پر یہ چلائیں:

        ```cmd
        touch app.py
        ```

1. VS Code میں موجودہ فولڈر کھولیں:

    ```sh
    code .
    ```

    > 💁 اگر آپ کا ٹرمینل یہ دکھائے `command not found` تو macOS پر اس کا مطلب ہے کہ VS Code کو آپ کے PATH میں شامل نہیں کیا گیا۔ آپ VS Code دستاویزات کے [کمانڈ لائن سے لانچ کرنے والے حصے](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) میں دی گئی ہدایات کے مطابق اسے PATH میں شامل کر سکتے ہیں، پھر کمانڈ چلائیں۔ Windows اور Linux پر VS Code بطورِ طے شدہ آپ کے PATH میں انسٹال ہوتا ہے۔

1. جب VS Code شروع ہوگا تو یہ Python ورچوئل ماحول فعال کر دے گا۔ منتخب ورچوئل ماحول نیچے کی status bar میں دکھائی دے گا:

    ![VS Code میں منتخب ورچوئل ماحول دکھایا گیا ہے](../../../../../translated_images/ur/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. اگر VS Code شروع ہوتے وقت VS Code Terminal پہلے سے چل رہا ہو تو اس میں ورچوئل ماحول فعال نہیں ہوگا۔ سب سے آسان طریقہ یہ ہے کہ ٹرمینل کو **فعال ٹرمینل کی موجودہ instance ختم کریں** بٹن استعمال کرکے بند کریں:

    ![VS Code کا فعال ٹرمینل کی موجودہ instance ختم کریں بٹن](../../../../../translated_images/ur/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    آپ دیکھ سکتے ہیں کہ ٹرمینل میں ورچوئل ماحول فعال ہے یا نہیں، کیونکہ ورچوئل ماحول کا نام ٹرمینل پرامپٹ کے شروع میں ہوگا۔ مثال کے طور پر، یہ کچھ یوں ہو سکتا ہے:

    ```sh
    (.venv) ➜  nightlight
    ```

    اگر پرامپٹ کے شروع میں `.venv` نہیں ہے تو ٹرمینل میں ورچوئل ماحول فعال نہیں ہے۔

1. منتخب کرکے نیا VS Code Terminal کھولیں *Terminal -> New Terminal، یا `` CTRL+` ``دبائیں۔ نیا ٹرمینل ورچوئل ماحول لوڈ کرے گا اور اسے فعال کرنے والی کمانڈ ٹرمینل میں دکھائی دے گی۔ پرامپٹ میں بھی ورچوئل ماحول کا نام ہوگا (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. کھولیں `app.py` VS Code ایکسپلورر سے فائل، اور درج ذیل کوڈ شامل کریں:

    ```python
    print('Hello World!')
    ```

    فنکشن `print` جو کچھ بھی اسے دیا جائے اسے کنسول پر پرنٹ کرتا ہے۔

1. اپنی Python ایپ چلانے کے لیے VS Code ٹرمینل سے یہ کمانڈ چلائیں:

    ```sh
    python app.py
    ```

    آؤٹ پٹ میں یہ ہوگا:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 آپ کا 'Hello World' پروگرام کامیاب رہا!

### 'ہارڈویئر' سے منسلک ہوں

'Hello World' کے دوسرے مرحلے کے طور پر، آپ CounterFit ایپ چلائیں گے اور اپنے کوڈ کو اس سے منسلک کریں گے۔ یہ کسی IoT ہارڈویئر کو dev kit میں لگانے کے ورچوئل مساوی ہے۔

#### کام - 'ہارڈویئر' سے منسلک ہوں

1. VS Code ٹرمینل سے، یہ کمانڈ استعمال کرکے CounterFit ایپ شروع کریں:

    ```sh
    counterfit
    ```

    ایپ چلنا شروع ہو جائے گی اور آپ کے ویب براؤزر میں کھل جائے گی:

    ![The Counter Fit app running in a browser](../../../../../translated_images/ur/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. درج ذیل کوڈ کے شروع میں شامل کریں `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    یہ کوڈ `CounterFitConnection` کلاس کو `counterfit_connection` ماڈیول سے درآمد کرتا ہے، جو `counterfit-connection` pip پیکج سے آتا ہے جسے آپ نے پہلے انسٹال کیا تھا۔ پھر یہ CounterFit ایپ سے رابطہ شروع کرتا ہے جو `127.0.0.1`پر چل رہی ہے، یہ ایک IP ایڈریس ہے جسے آپ اپنے مقامی کمپیوٹر تک رسائی کے لیے ہمیشہ استعمال کر سکتے ہیں (جسے اکثر *localhost*)کہا جاتا ہے، پورٹ 5000 پر۔

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. آپ کو **ایک نیا integrated terminal بنائیں** بٹن منتخب کرکے نیا VS Code ٹرمینل کھولنا ہوگا۔ اس کی وجہ یہ ہے کہ CounterFit ایپ موجودہ ٹرمینل میں چل رہی ہے۔

    ![VS Code کا نیا integrated terminal بنائیں بٹن](../../../../../translated_images/ur/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. اس نئے ٹرمینل میں، پہلے کی طرح `app.py` فائل چلائیں۔ CounterFit کی حالت بدل کر **منسلک** ہو جائے گی اور LED روشن ہو جائے گی۔

    ![Counter Fit منسلک دکھایا گیا ہے](../../../../../translated_images/ur/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) فولڈر میں۔

😀 ہارڈویئر سے آپ کا رابطہ کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->