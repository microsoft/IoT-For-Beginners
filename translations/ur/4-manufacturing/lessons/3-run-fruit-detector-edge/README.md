# اپنے پھلوں کا ڈیٹیکٹر ایج پر چلائیں

![اس سبق کا اسکیچ نوٹ پر مبنی جائزہ](../../../../../translated_images/ur/lesson-17.bc333c3c35ba8e42.webp)

> اسکیچ نوٹ از [نیتیا نرسمہن](https://github.com/nitya)۔ بڑے ورژن کے لیے تصویر پر کلک کریں۔

یہ ویڈیو IoT آلات پر تصویری درجہ بند کرنے والے ماڈلز چلانے کا جائزہ پیش کرتی ہے، جس کا احاطہ اس سبق میں کیا گیا ہے۔

[![Azure IoT Edge پر Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## سبق سے پہلے کا کوئز

[سبق سے پہلے کا کوئز](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## تعارف

پچھلے سبق میں آپ نے اپنے تصویری درجہ بند کرنے والے ماڈل کو پکے اور کچے پھلوں کی درجہ بندی کرنے کے لیے استعمال کیا، اور اپنے IoT آلے کے کیمرے سے لی گئی تصویر انٹرنیٹ کے ذریعے کلاؤڈ سروس کو بھیجی۔ ان درخواستوں میں وقت لگتا ہے، پیسہ خرچ ہوتا ہے، اور آپ کے زیرِ استعمال تصویری ڈیٹا کی نوعیت کے لحاظ سے، ان سے رازداری کے مسائل بھی پیدا ہو سکتے ہیں۔

اس سبق میں آپ سیکھیں گے کہ مشین لرننگ کے (ML) ماڈلز کو ایج پر کیسے چلایا جاتا ہے—یعنی آپ کے اپنے نیٹ ورک پر چلنے والے IoT آلات پر، نہ کہ کلاؤڈ میں۔ آپ ایج کمپیوٹنگ کے کلاؤڈ کمپیوٹنگ کے مقابلے میں فوائد اور نقصانات، اپنے AI ماڈل کو ایج پر تعینات کرنے اور اپنے IoT آلے سے اس تک رسائی حاصل کرنے کا طریقہ سیکھیں گے۔

اس سبق میں ہم ان موضوعات کا احاطہ کریں گے:

* [ایج کمپیوٹنگ](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge آلہ رجسٹر کریں](#register-an-iot-edge-device)
* [IoT Edge آلہ سیٹ اپ کریں](#set-up-an-iot-edge-device)
* [اپنا ماڈل برآمد کریں](#export-your-model)
* [اپنے کنٹینر کو تعیناتی کے لیے تیار کریں](#prepare-your-container-for-deployment)
* [اپنا کنٹینر تعینات کریں](#deploy-your-container)
* [اپنا IoT Edge آلہ استعمال کریں](#use-your-iot-edge-device)

## ایج کمپیوٹنگ

ایج کمپیوٹنگ میں IoT ڈیٹا پر کارروائی کرنے والے کمپیوٹرز کو اس جگہ کے جتنا ممکن ہو قریب رکھنا شامل ہے جہاں ڈیٹا پیدا ہوتا ہے۔ اس کارروائی کو کلاؤڈ میں کرنے کے بجائے، اسے کلاؤڈ کے کنارے—یعنی آپ کے اندرونی نیٹ ورک—پر منتقل کیا جاتا ہے۔

![ایک آرکیٹیکچر ڈایاگرام جس میں کلاؤڈ میں انٹرنیٹ سروسز اور مقامی نیٹ ورک پر IoT آلات دکھائے گئے ہیں](../../../../../translated_images/ur/cloud-without-edge.b4da641f6022c95e.webp)

اب تک کے اسباق میں، آپ کے آلات ڈیٹا جمع کرتے اور اسے تجزیے کے لیے کلاؤڈ پر بھیجتے رہے ہیں، جہاں سرور لیس فنکشنز یا AI ماڈلز چلتے ہیں۔

![ایک آرکیٹیکچر ڈایاگرام جس میں مقامی نیٹ ورک پر IoT آلات ایج آلات سے جڑتے ہوئے، اور وہ ایج آلات کلاؤڈ سے جڑتے ہوئے دکھائے گئے ہیں](../../../../../translated_images/ur/cloud-with-edge.1e26462c62c126fe.webp)

ایج کمپیوٹنگ میں کلاؤڈ کی کچھ سروسز کو کلاؤڈ سے ہٹا کر ایسے کمپیوٹرز پر منتقل کیا جاتا ہے جو IoT آلات کے اسی نیٹ ورک پر چلتے ہیں، اور ضرورت پڑنے پر ہی کلاؤڈ سے رابطہ کرتے ہیں۔ مثال کے طور پر، آپ ایج آلات پر AI ماڈلز چلا کر پھلوں کے پکنے کا تجزیہ کر سکتے ہیں اور صرف تجزیاتی نتائج کلاؤڈ پر بھیج سکتے ہیں، مثلاً پکے پھلوں کی تعداد بمقابلہ کچے پھلوں کی تعداد۔

✅ ان IoT ایپلیکیشنز کے بارے میں سوچیں جو آپ نے اب تک بنائی ہیں۔ ان کے کون سے حصے ایج پر منتقل کیے جا سکتے ہیں؟

### فوائد

ایج کمپیوٹنگ کے فوائد یہ ہیں:

1. **رفتار** — ایج کمپیوٹنگ وقت کے لحاظ سے حساس ڈیٹا کے لیے مثالی ہے، کیونکہ کارروائیاں انٹرنیٹ کے ذریعے درخواستیں بھیجنے کے بجائے آلے کے اسی نیٹ ورک پر انجام پاتی ہیں۔ اس سے رفتار زیادہ ہو جاتی ہے، کیونکہ اندرونی نیٹ ورکس انٹرنیٹ کنکشنز سے کہیں زیادہ تیز رفتار سے چل سکتے ہیں اور ڈیٹا کو بہت کم فاصلہ طے کرنا پڑتا ہے۔

    > 💁 اگرچہ انٹرنیٹ کنکشنز میں آپٹیکل کیبلز استعمال ہوتی ہیں، جن سے ڈیٹا روشنی کی رفتار سے سفر کر سکتا ہے، پھر بھی ڈیٹا کو کلاؤڈ فراہم کنندگان تک دنیا بھر میں پہنچنے میں وقت لگ سکتا ہے۔ مثال کے طور پر، اگر آپ یورپ سے امریکہ میں کلاؤڈ سروسز کو ڈیٹا بھیج رہے ہیں، تو آپٹیکل کیبل کے ذریعے ڈیٹا کو بحرِ اوقیانوس پار کرنے میں کم از کم 28ms لگتے ہیں۔ اس میں ڈیٹا کو ٹرانس اٹلانٹک کیبل تک پہنچانے، برقی سگنلز کو روشنی کے سگنلز میں اور دوسری طرف دوبارہ برقی سگنلز میں تبدیل کرنے، اور پھر آپٹیکل کیبل سے کلاؤڈ فراہم کنندہ تک پہنچانے کا وقت شامل نہیں ہے۔

    ایج کمپیوٹنگ میں نیٹ ورک ٹریفک بھی کم درکار ہوتی ہے، جس سے انٹرنیٹ کنکشن کے محدود بینڈوڈتھ پر رش کی وجہ سے ڈیٹا کی رفتار کم ہونے کا خطرہ گھٹ جاتا ہے۔

1. **دور دراز سے رسائی** — ایج کمپیوٹنگ اس وقت بھی کام کرتی ہے جب آپ کا کنکشن محدود ہو، بالکل نہ ہو، یا مسلسل کنکشن استعمال کرنا بہت مہنگا ہو۔ مثال کے طور پر، ان علاقوں میں کام کرتے وقت جہاں انسانی ہمدردی کی بنیاد پر آفات سے نمٹنے کے دوران بنیادی ڈھانچہ محدود ہو، یا ترقی پذیر ممالک میں۔

1. **کم لاگت** — ایج آلے پر ڈیٹا جمع کرنے، محفوظ کرنے، تجزیہ کرنے اور کارروائیاں شروع کرنے سے کلاؤڈ سروسز کا استعمال کم ہوتا ہے، جس سے آپ کی IoT ایپلیکیشن کی مجموعی لاگت گھٹ سکتی ہے۔ حال ہی میں ایج کمپیوٹنگ کے لیے بنائے گئے آلات، جیسے کہ AI ایکسیلیریٹر بورڈز، کی تعداد میں اضافہ ہوا ہے، مثلاً [NVIDIA کا Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)، جو US$100.

1. **رازداری اور سیکیورٹی** — ایج کمپیوٹنگ میں ڈیٹا آپ کے نیٹ ورک پر رہتا ہے اور کلاؤڈ پر اپ لوڈ نہیں ہوتا۔ حساس اور ذاتی شناخت ظاہر کرنے والی معلومات کے لیے اکثر یہی طریقہ ترجیحی ہوتا ہے، خاص طور پر اس لیے کہ ڈیٹا کا تجزیہ ہونے کے بعد اسے محفوظ رکھنے کی ضرورت نہیں ہوتی، جس سے ڈیٹا لیک ہونے کا خطرہ بہت کم ہو جاتا ہے۔ طبی ڈیٹا اور سیکیورٹی کیمروں کی ویڈیو اس کی مثالیں ہیں۔

1. **غیر محفوظ آلات کو سنبھالنا** — اگر آپ کے پاس ایسے آلات ہیں جن میں سیکیورٹی کی معلوم خامیاں ہیں اور آپ انہیں براہ راست اپنے نیٹ ورک یا انٹرنیٹ سے نہیں جوڑنا چاہتے، تو آپ انہیں IoT Edge گیٹ وے آلے کے لیے ایک الگ نیٹ ورک سے جوڑ سکتے ہیں۔ اس ایج آلے کو پھر آپ کے وسیع تر نیٹ ورک یا انٹرنیٹ سے بھی جوڑا جا سکتا ہے، اور یہ دونوں سمتوں میں ڈیٹا کے بہاؤ کو منظم کر سکتا ہے۔

1. **غیر مطابقت پذیر آلات کے لیے معاونت** — اگر آپ کے پاس ایسے آلات ہیں جو IoT Hub سے منسلک نہیں ہو سکتے، مثلاً ایسے آلات جو صرف HTTP کنکشنز کے ذریعے جڑ سکتے ہیں یا جن میں صرف Bluetooth کنکشن موجود ہے، تو آپ IoT Edge آلے کو گیٹ وے کے طور پر استعمال کرتے ہوئے پیغامات IoT Hub کو آگے بھیج سکتے ہیں۔

✅ تحقیق کریں: ایج کمپیوٹنگ کے اور کون سے فوائد ہو سکتے ہیں؟

### نقصانات

ایج کمپیوٹنگ کے کچھ نقصانات بھی ہیں، جن کی وجہ سے کلاؤڈ بہتر انتخاب ہو سکتا ہے:

1. **پیمانہ اور لچک** — کلاؤڈ کمپیوٹنگ سرورز اور دیگر وسائل شامل یا کم کر کے نیٹ ورک اور ڈیٹا کی ضروریات کے مطابق حقیقی وقت میں خود کو ڈھال سکتی ہے۔ مزید ایج کمپیوٹرز شامل کرنے کے لیے مزید آلات دستی طور پر شامل کرنے پڑتے ہیں۔

1. **قابلِ اعتماد ہونا اور خرابیوں سے بحالی** — کلاؤڈ کمپیوٹنگ میں فالتو انتظام اور آفات سے بحالی کے لیے اکثر کئی مقامات پر متعدد سرورز فراہم کیے جاتے ہیں۔ ایج پر اسی درجے کی فالتو گنجائش حاصل کرنے کے لیے بڑی سرمایہ کاری اور بہت سا ترتیبی کام درکار ہوتا ہے۔

1. **دیکھ بھال** — کلاؤڈ سروس فراہم کنندگان نظام کی دیکھ بھال اور اپ ڈیٹس فراہم کرتے ہیں۔

✅ تحقیق کریں: ایج کمپیوٹنگ کے اور کون سے نقصانات ہو سکتے ہیں؟

اس کے نقصانات دراصل کلاؤڈ استعمال کرنے کے فوائد کے برعکس ہیں—کلاؤڈ فراہم کنندگان کی مہارت اور بڑے پیمانے پر دستیاب وسائل پر انحصار کرنے کے بجائے، آپ کو یہ آلات خود بنانے اور ان کا انتظام کرنے کی ضرورت ہوتی ہے۔

کچھ خطرات ایج کمپیوٹنگ کی فطرت ہی کی وجہ سے کم ہو جاتے ہیں۔ مثال کے طور پر، اگر آپ کے پاس کسی فیکٹری میں مشینری سے ڈیٹا جمع کرنے والا ایج آلہ ہے، تو آپ کو آفات سے بحالی کے بعض منظرناموں کے بارے میں فکر کرنے کی ضرورت نہیں۔ اگر فیکٹری کی بجلی بند ہو جائے تو آپ کو متبادل ایج آلے کی ضرورت نہیں، کیونکہ ڈیٹا پیدا کرنے والی مشینیں بھی بجلی کے بغیر ہوں گی، اور ایج آلہ بھی اسی ڈیٹا پر کارروائی کرتا ہے۔

IoT نظاموں میں، آپ اکثر کلاؤڈ اور ایج کمپیوٹنگ دونوں کا امتزاج استعمال کرنا چاہیں گے، اور نظام، اس کے صارفین اور اس کی دیکھ بھال کرنے والوں کی ضروریات کے مطابق ہر سروس سے فائدہ اٹھائیں گے۔

## Azure IoT Edge

![Azure IoT Edge کا لوگو](../../../../../translated_images/ur/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge ایک ایسی سروس ہے جو کام کے بوجھ کو کلاؤڈ سے ایج پر منتقل کرنے میں مدد کر سکتی ہے۔ آپ ایک آلے کو ایج آلے کے طور پر سیٹ اپ کرتے ہیں، اور کلاؤڈ سے اس ایج آلے پر کوڈ تعینات کر سکتے ہیں۔ اس سے آپ کلاؤڈ اور ایج کی صلاحیتوں کو ملا کر استعمال کر سکتے ہیں۔

> 🎓 *کام کے بوجھ* کی اصطلاح کسی بھی ایسی سروس کے لیے استعمال ہوتی ہے جو کوئی کام انجام دے، جیسے AI ماڈلز، ایپلیکیشنز یا سرور لیس فنکشنز۔

مثال کے طور پر، آپ کلاؤڈ میں تصویری درجہ بند کرنے والا ماڈل تربیت دے سکتے ہیں، پھر کلاؤڈ سے اسے ایج آلے پر تعینات کر سکتے ہیں۔ اس کے بعد آپ کا IoT آلہ تصاویر کو انٹرنیٹ کے ذریعے بھیجنے کے بجائے درجہ بندی کے لیے ایج آلے کو بھیجتا ہے۔ اگر آپ کو ماڈل کا نیا ورژن تعینات کرنا ہو، تو آپ اسے کلاؤڈ میں تربیت دے سکتے ہیں اور IoT Edge استعمال کرکے ایج آلے پر ماڈل کو نئے ورژن سے اپ ڈیٹ کر سکتے ہیں۔

> 🎓 IoT Edge پر تعینات کیے جانے والے سافٹ ویئر کو *ماڈیولز*. کہا جاتا ہے۔ پہلے سے طے شدہ طور پر IoT Edge ایسے ماڈیولز چلاتا ہے جو IoT Hub سے رابطہ کرتے ہیں، جیسے کہ `edgeAgent` اور `edgeHub` ماڈیولز۔ جب آپ تصویری درجہ بند کرنے والا ماڈل تعینات کرتے ہیں، تو اسے ایک اضافی ماڈیول کے طور پر تعینات کیا جاتا ہے۔

IoT Edge، IoT Hub میں شامل ہے، لہٰذا آپ ایج آلات کا انتظام اسی سروس کے ذریعے کر سکتے ہیں جسے آپ IoT آلات کے انتظام کے لیے استعمال کرتے ہیں، اور سیکیورٹی کی وہی سطح برقرار رہتی ہے۔

IoT Edge کوڈ *کنٹینرز* سے چلاتا ہے—یعنی ایسی خودمختار ایپلیکیشنز جو آپ کے کمپیوٹر پر موجود دیگر ایپلیکیشنز سے الگ تھلگ چلتی ہیں۔ کنٹینر چلانے پر یہ آپ کے کمپیوٹر کے اندر چلنے والے ایک الگ کمپیوٹر کی طرح کام کرتا ہے، جس میں اپنا سافٹ ویئر، سروسز اور ایپلیکیشنز چلتی ہیں۔ عموماً کنٹینرز آپ کے کمپیوٹر پر موجود کسی چیز تک رسائی حاصل نہیں کر سکتے، جب تک کہ آپ کوئی چیز، مثلاً فولڈر، ان کے ساتھ شیئر نہ کریں۔ اس کے بعد کنٹینر ایک کھلے پورٹ کے ذریعے سروسز مہیا کرتا ہے، جس سے آپ جڑ سکتے ہیں یا اسے اپنے نیٹ ورک پر دستیاب کر سکتے ہیں۔

![ایک ویب درخواست کو کنٹینر کی طرف بھیجا گیا](../../../../../translated_images/ur/container-web-browser.4ee81dd4f0d8838c.webp)

مثال کے طور پر، آپ ایک کنٹینر میں ویب سائٹ کو پورٹ 80 پر چلا سکتے ہیں، جو HTTP کا ڈیفالٹ پورٹ ہے، اور پھر اسے اپنے کمپیوٹر پر بھی پورٹ 80 کے ذریعے دستیاب کر سکتے ہیں۔

✅ تحقیق کریں: کنٹینرز اور Docker یا Moby جیسی سروسز کے بارے میں مطالعہ کریں۔

آپ Custom Vision سے تصویری درجہ بند کرنے والے ماڈلز ڈاؤن لوڈ کرکے انہیں کنٹینرز کے طور پر تعینات کر سکتے ہیں، چاہے وہ براہ راست کسی آلے پر چلیں یا IoT Edge کے ذریعے تعینات ہوں۔ کنٹینر میں چلنے کے بعد، کلاؤڈ ورژن کی طرح اسی REST API کے ذریعے ان تک رسائی حاصل کی جا سکتی ہے، لیکن اینڈ پوائنٹ اس ایج آلے کی طرف ہوگا جس پر کنٹینر چل رہا ہے۔

## IoT Edge آلہ رجسٹر کریں

IoT Edge آلہ استعمال کرنے کے لیے اسے IoT Hub میں رجسٹر کرنا ضروری ہے۔

### کام — IoT Edge آلہ رجسٹر کریں

1. میں ایک IoT Hub بنائیں `fruit-quality-detector` وسائل گروپ۔ اس کا نام ایک منفرد نام رکھیں جو `fruit-quality-detector`.

1. کے نام پر مبنی ہو۔ اپنے IoT Hub میں `fruit-quality-detector-edge` نام کا IoT Edge آلہ رجسٹر کریں۔ اس کام کے لیے کمانڈ عام آلہ رجسٹر کرنے والی کمانڈ جیسی ہے، سوائے اس کے کہ آپ `--edge-enabled` فلیگ دیتے ہیں۔

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    کو اس سے بدلیں `<hub_name>` اپنے IoT Hub کے نام کے ساتھ۔

1. درج ذیل کمانڈ استعمال کرکے اپنے آلے کی کنکشن سٹرنگ حاصل کریں:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    کو اس سے بدلیں `<hub_name>` اپنے IoT Hub کے نام کے ساتھ۔

    Take a copy of the connection string that is shown in the output.

## IoT Edge آلہ سیٹ اپ کریں

IoT Hub میں ایج آلے کی رجسٹریشن بنانے کے بعد، آپ ایج آلہ سیٹ اپ کر سکتے ہیں۔

### کام — IoT Edge Runtime انسٹال اور شروع کریں

**IoT Edge Runtime صرف Linux کنٹینرز چلاتا ہے.** اسے Linux پر چلایا جا سکتا ہے، یا Linux ورچوئل مشینوں کے ذریعے Windows پر۔

* اگر آپ اپنے IoT آلے کے طور پر Raspberry Pi استعمال کر رہے ہیں، تو یہ Linux کا معاون ورژن چلاتا ہے اور IoT Edge Runtime کی میزبانی کر سکتا ہے۔ اس پر عمل کریں: [Microsoft docs پر Linux کے لیے Azure IoT Edge انسٹال کرنے کی گائیڈ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge انسٹال کرنے اور کنکشن سٹرنگ سیٹ کرنے کے لیے۔

    > 💁 یاد رکھیں، Raspberry Pi OS، Debian Linux کی ایک قسم ہے۔

* اگر آپ Raspberry Pi استعمال نہیں کر رہے، لیکن آپ کے پاس Linux کمپیوٹر ہے، تو آپ IoT Edge Runtime چلا سکتے ہیں۔ اس پر عمل کریں: [Microsoft docs پر Linux کے لیے Azure IoT Edge انسٹال کرنے کی گائیڈ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge انسٹال کرنے اور کنکشن سٹرنگ سیٹ کرنے کے لیے۔

* اگر آپ Windows استعمال کر رہے ہیں، تو Microsoft docs پر Windows آلے پر اپنا پہلا IoT Edge ماڈیول تعینات کریں کی فوری شروعات گائیڈ میں دی گئی [IoT Edge Runtime انسٹال اور شروع کرنے](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)والی ہدایات پر عمل کرکے Linux ورچوئل مشین میں IoT Edge Runtime انسٹال کر سکتے ہیں۔ جب آپ *ماڈیول تعینات کریں* والے حصے تک پہنچیں تو رک جائیں۔

* اگر آپ macOS استعمال کر رہے ہیں، تو آپ کلاؤڈ میں ایک ورچوئل مشین (VM) بنا سکتے ہیں جسے اپنے IoT Edge آلے کے طور پر استعمال کریں۔ یہ وہ کمپیوٹرز ہیں جنہیں آپ کلاؤڈ میں بنا کر انٹرنیٹ کے ذریعے استعمال کر سکتے ہیں۔ آپ ایسی Linux VM بنا سکتے ہیں جس میں IoT Edge انسٹال ہو۔ اس پر عمل کریں: [IoT Edge چلانے والی ورچوئل مشین بنانے کی گائیڈ](vm-iotedge.md) یہ کام کرنے کی ہدایات کے لیے۔

## اپنا ماڈل برآمد کریں

درجہ بند کرنے والا ماڈل ایج پر چلانے کے لیے اسے Custom Vision سے برآمد کرنا ضروری ہے۔ Custom Vision دو قسم کے ماڈلز بنا سکتا ہے—معیاری ماڈلز اور مختصر ماڈلز۔ مختصر ماڈلز ماڈل کا حجم کم کرنے کی مختلف تکنیکیں استعمال کرتے ہیں، تاکہ وہ اتنا چھوٹا ہو جائے کہ اسے IoT آلات پر ڈاؤن لوڈ اور تعینات کیا جا سکے۔

جب آپ نے تصویری درجہ بند کرنے والا ماڈل بنایا، تو آپ نے *Food* ڈومین استعمال کیا، جو ماڈل کا ایسا ورژن ہے جسے کھانے کی تصاویر پر تربیت کے لیے بہتر بنایا گیا ہے۔ Custom Vision میں آپ اپنے پروجیکٹ کا ڈومین تبدیل کر سکتے ہیں اور اپنے تربیتی ڈیٹا سے نئے ڈومین کے مطابق نیا ماڈل تربیت دے سکتے ہیں۔ Custom Vision کے معاون تمام ڈومینز معیاری اور مختصر دونوں صورتوں میں دستیاب ہیں۔

### کام — اپنے ماڈل کو Food (compact) ڈومین استعمال کرکے تربیت دیں

1. Custom Vision پورٹل کھولیں: [CustomVision.ai](https://customvision.ai) اور اگر آپ پہلے سے سائن اِن نہیں ہیں تو سائن اِن کریں۔ پھر اپنا `fruit-quality-detector` پروجیکٹ کھولیں۔

1. منتخب کریں **Settings** بٹن (⚙ آئیکن)

1. میں *Domains* فہرست، منتخب کریں *Food (compact)*

1. کے تحت *ایکسپورٹ کی صلاحیتیں*, یقینی بنائیں کہ *بنیادی پلیٹ فارمز (Tensorflow، CoreML، ONNX، ...)* منتخب ہو۔

1. ترتیبات کے صفحے کے آخر میں **تبدیلیاں محفوظ کریں**.

1. ماڈل کو دوبارہ تربیت دیں، اس **تربیت دیں** بٹن کے ساتھ *فوری تربیت*.

### کام - اپنا ماڈل ایکسپورٹ کریں

ماڈل کی تربیت مکمل ہونے کے بعد، اسے کنٹینر کے طور پر ایکسپورٹ کرنا ہوگا۔

1. منتخب کریں **کارکردگی** ٹیب، اور کمپیکٹ ڈومین استعمال کرکے تربیت یافتہ تازہ ترین تکرار تلاش کریں۔

1. منتخب کریں **ایکسپورٹ** اوپر موجود بٹن۔

1. منتخب کریں **DockerFile**, پھر ایسا ورژن منتخب کریں جو آپ کے ایج ڈیوائس سے مطابقت رکھتا ہو:

    * اگر آپ Linux کمپیوٹر، Windows کمپیوٹر یا ورچوئل مشین پر IoT Edge چلا رہے ہیں، تو یہ منتخب کریں *Linux* ورژن۔
    * اگر آپ Raspberry Pi پر IoT Edge چلا رہے ہیں، تو یہ منتخب کریں *ARM (Raspberry Pi 3)* ورژن۔

    > 🎓 Docker کنٹینرز کے انتظام کے لیے سب سے مقبول ٹولز میں سے ایک ہے، اور DockerFile ان ہدایات کا مجموعہ ہے جو بتاتا ہے کہ کنٹینر کیسے ترتیب دینا ہے۔

1. منتخب کریں **ایکسپورٹ** تاکہ Custom Vision متعلقہ فائلیں بنائے، پھر **ڈاؤن لوڈ کریں** انہیں ZIP فائل میں ڈاؤن لوڈ کرنے کے لیے۔

1. فائلیں اپنے کمپیوٹر میں محفوظ کریں، پھر فولڈر کو اَن زِپ کریں۔

## اپنے کنٹینر کو تعیناتی کے لیے تیار کریں

![کنٹینرز بنائے جاتے ہیں، پھر انہیں کنٹینر رجسٹری میں بھیجا جاتا ہے، اور اس کے بعد IoT Edge کے ذریعے کنٹینر رجسٹری سے ایج ڈیوائس پر تعینات کیا جاتا ہے۔](../../../../../translated_images/ur/container-edge-flow.c246050dd60ceefd.webp)

ماڈل ڈاؤن لوڈ کرنے کے بعد، اسے کنٹینر میں بنانا ہوگا، پھر کنٹینر رجسٹری میں بھیجنا ہوگا—یہ ایک آن لائن جگہ ہے جہاں آپ کنٹینرز محفوظ کرسکتے ہیں۔ اس کے بعد IoT Edge رجسٹری سے کنٹینر ڈاؤن لوڈ کرکے آپ کے ڈیوائس پر بھیج سکتا ہے۔

![Azure Container Registry کا لوگو](../../../../../translated_images/ur/azure-container-registry-logo.09494206991d4b29.webp)

اس سبق کے لیے آپ Azure Container Registry استعمال کریں گے۔ یہ مفت سروس نہیں ہے، اس لیے پیسے بچانے کے لیے یقینی بنائیں کہ آپ [اپنے پروجیکٹ کو صاف کریں](../../../clean-up.md) کام مکمل کرنے کے بعد۔

> 💁 آپ Azure Container Registry استعمال کرنے کے اخراجات یہاں دیکھ سکتے ہیں [Azure Container Registry کی قیمتوں کا صفحہ](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### کام - Docker انسٹال کریں

درجہ بندی کرنے والا ماڈل بنانے اور تعینات کرنے کے لیے، ممکن ہے آپ کو انسٹال کرنا پڑے [Docker](https://www.docker.com/).

آپ کو یہ صرف اسی صورت میں کرنا ہوگا جب آپ اپنا کنٹینر اس ڈیوائس سے مختلف ڈیوائس پر بنانا چاہتے ہوں جس پر آپ نے IoT Edge انسٹال کیا ہے—IoT Edge انسٹال کرتے وقت Docker خود بخود انسٹال ہوجاتا ہے۔

1. اگر آپ Docker کنٹینر اپنے IoT Edge ڈیوائس سے مختلف ڈیوائس پر بنا رہے ہیں، تو Docker انسٹال کرنے کے لیے یہ ہدایات دیکھیں [Docker انسٹالیشن کا صفحہ](https://www.docker.com/products/docker-desktop) Docker Desktop یا Docker انجن انسٹال کرنے کے لیے۔ انسٹالیشن کے بعد یقینی بنائیں کہ یہ چل رہا ہے۔

### کام - کنٹینر رجسٹری کا وسیلہ بنائیں

1. Azure Container Registry کا وسیلہ بنانے کے لیے اپنے ٹرمینل یا کمانڈ پرامپٹ میں درج ذیل کمانڈ چلائیں:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    تبدیل کریں `<Container registry name>` اپنی کنٹینر رجسٹری کے لیے ایک منفرد نام رکھیں، جس میں صرف حروف اور اعداد ہوں۔ اس نام کو اس کے مطابق رکھیں `fruitqualitydetector`۔ یہ نام کنٹینر رجسٹری تک رسائی کے URL کا حصہ بنے گا، اس لیے یہ عالمی سطح پر منفرد ہونا چاہیے۔

1. درج ذیل کمانڈ سے Azure Container Registry میں لاگ اِن کریں:

    ```sh
    az acr login --name <Container registry name>
    ```

    تبدیل کریں `<Container registry name>` اس نام سے جو آپ نے اپنی کنٹینر رجسٹری کے لیے استعمال کیا تھا۔

1. پاس ورڈ بنانے کے لیے درج ذیل کمانڈ سے کنٹینر رجسٹری کو ایڈمن موڈ میں رکھیں:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    تبدیل کریں `<Container registry name>` اس نام سے جو آپ نے اپنی کنٹینر رجسٹری کے لیے استعمال کیا تھا۔

1. درج ذیل کمانڈ سے اپنی کنٹینر رجسٹری کے لیے پاس ورڈ بنائیں:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    تبدیل کریں `<Container registry name>` اس نام سے جو آپ نے اپنی کنٹینر رجسٹری کے لیے استعمال کیا تھا۔

    Take a copy of the value of `PASSWORD`, as you will need this later.

### کام - اپنا کنٹینر بنائیں

آپ نے Custom Vision سے جو فائل ڈاؤن لوڈ کی تھی وہ ایک DockerFile تھی، جس میں کنٹینر بنانے کی ہدایات کے ساتھ ایپلیکیشن کوڈ بھی شامل تھا۔ یہ کوڈ کنٹینر کے اندر چل کر آپ کے کسٹم ویژن ماڈل کو ہوسٹ کرے گا اور اسے کال کرنے کے لیے REST API فراہم کرے گا۔ آپ Docker کے ذریعے DockerFile سے ٹیگ والا کنٹینر بنا سکتے ہیں، پھر اسے اپنی کنٹینر رجسٹری میں بھیج سکتے ہیں۔

> 🎓 کنٹینرز کو ایک ٹیگ دیا جاتا ہے جو ان کا نام اور ورژن متعین کرتا ہے۔ جب آپ کو کنٹینر اپ ڈیٹ کرنا ہو، تو آپ اسی ٹیگ کے ساتھ نیا ورژن بنا سکتے ہیں۔

1. اپنا ٹرمینل یا کمانڈ پرامپٹ کھولیں اور Custom Vision سے ڈاؤن لوڈ کیے گئے اَن زِپ شدہ ماڈل کے مقام پر جائیں۔

1. امیج بنانے اور ٹیگ کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    تبدیل کریں `<platform>` اس پلیٹ فارم سے جس پر یہ کنٹینر چلے گا۔ اگر آپ Raspberry Pi پر IoT Edge چلا رہے ہیں، تو اسے یہ رکھیں `linux/armhf`، ورنہ اسے یہ رکھیں `linux/amd64`.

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

### کام - اپنا کنٹینر کنٹینر رجسٹری میں بھیجیں

1. اپنا کنٹینر کنٹینر رجسٹری میں بھیجنے کے لیے درج ذیل کمانڈ استعمال کریں:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    تبدیل کریں `<Container registry name>` اس نام سے جو آپ نے اپنی کنٹینر رجسٹری کے لیے استعمال کیا تھا۔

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

1. بھیجنے کی تصدیق کے لیے، آپ درج ذیل کمانڈ سے اپنی رجسٹری میں موجود کنٹینرز کی فہرست دیکھ سکتے ہیں:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    تبدیل کریں `<Container registry name>` اس نام سے جو آپ نے اپنی کنٹینر رجسٹری کے لیے استعمال کیا تھا۔

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    آؤٹ پٹ میں آپ کو اپنے درجہ بندی ماڈل کی فہرست نظر آئے گی۔

## اپنا کنٹینر تعینات کریں

اب آپ کا کنٹینر آپ کے IoT Edge ڈیوائس پر تعینات کیا جاسکتا ہے۔ تعیناتی کے لیے آپ کو ایک تعیناتی مینی فیسٹ بنانا ہوگا—ایک JSON دستاویز جس میں ان ماڈیولز کی فہرست ہو جو ایج ڈیوائس پر تعینات کیے جائیں گے۔

### کام - تعیناتی مینی فیسٹ بنائیں

1. ایک نئی فائل بنائیں جس کا نام ہو `deployment.json` اپنے کمپیوٹر میں کسی جگہ۔

1. اس فائل میں درج ذیل شامل کریں:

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

    > 💁 یہ فائل آپ کو یہاں مل سکتی ہے [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) فولڈر۔

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. اپنے تعیناتی مینی فیسٹ والے فولڈر سے درج ذیل کمانڈ چلائیں:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    تبدیل کریں `<hub_name>` اپنے IoT Hub کے نام سے۔

    The image classifier module will be deployed to your edge device.

### کام - تصدیق کریں کہ درجہ بندی ماڈل چل رہا ہے

1. IoT Edge ڈیوائس سے جڑیں:

    * اگر آپ IoT Edge چلانے کے لیے Raspberry Pi استعمال کر رہے ہیں، تو اپنے ٹرمینل سے ssh کے ذریعے یا VS Code میں ریموٹ SSH سیشن کے ذریعے جڑیں
    * اگر آپ Windows پر Linux کنٹینر میں IoT Edge چلا رہے ہیں، تو ان مراحل پر عمل کریں [ترتیب کی کامیاب تصدیق کی رہنما](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) IoT Edge ڈیوائس سے جڑنے کے لیے۔
    * اگر آپ ورچوئل مشین پر IoT Edge چلا رہے ہیں، تو آپ درج ذیل استعمال کرکے مشین میں SSH کے ذریعے داخل ہوسکتے ہیں `adminUsername` اور `password` جو آپ نے VM بناتے وقت مقرر کیے تھے، اور IP پتے یا DNS نام میں سے کسی ایک کو استعمال کرکے:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        یا:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        اشارہ ملنے پر اپنا پاس ورڈ درج کریں

1. جڑ جانے کے بعد، IoT Edge ماڈیولز کی فہرست حاصل کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    iotedge list
    ```

    > 💁 ممکن ہے آپ کو یہ کمانڈ اس کے ساتھ چلانی پڑے `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. درج ذیل کمانڈ سے Image classifier ماڈیول کے لاگز دیکھیں:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 ممکن ہے آپ کو یہ کمانڈ اس کے ساتھ چلانی پڑے `sudo`.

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

### کام - امیج classifier کی جانچ کریں

1. آپ IoT Edge ایجنٹ چلانے والے کمپیوٹر کے IP پتے یا میزبان نام سے CURL استعمال کرکے امیج classifier کی جانچ کرسکتے ہیں۔ IP پتہ معلوم کریں:

    * اگر آپ اسی مشین پر ہیں جس پر IoT Edge چل رہا ہے، تو آپ بطور میزبان نام استعمال کرسکتے ہیں `localhost` ۔
    * اگر آپ VM استعمال کر رہے ہیں، تو آپ VM کا IP پتہ یا DNS نام استعمال کرسکتے ہیں
    * بصورت دیگر، IoT Edge چلانے والی مشین کا IP پتہ حاصل کرسکتے ہیں:
      * Windows 10 پر، یہ رہنما دیکھیں [اپنا IP پتہ معلوم کرنے کی رہنما](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS پر، یہ رہنما دیکھیں [Mac پر اپنا IP پتہ معلوم کرنے کا طریقہ](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux پر، اپنی نجی IP ایڈریس معلوم کرنے کے بارے میں یہ حصہ دیکھیں [Linux میں اپنا IP پتہ معلوم کرنے کا طریقہ](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. درج ذیل curl کمانڈ چلا کر کسی مقامی فائل سے کنٹینر کی جانچ کرسکتے ہیں:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    تبدیل کریں `<IP address or name>` IoT Edge چلانے والے کمپیوٹر کے IP پتے یا میزبان نام سے۔ تبدیل کریں `<file_Name>` جانچنے والی فائل کے نام سے۔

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

    > 💁 یہاں prediction key فراہم کرنے کی ضرورت نہیں، کیونکہ یہ Azure وسیلہ استعمال نہیں کررہا۔ اس کے بجائے، عوامی اینڈ پوائنٹ اور API key پر انحصار کرنے کے بجائے، اندرونی سیکیورٹی کی ضروریات کے مطابق اندرونی نیٹ ورک پر سیکیورٹی ترتیب دی جائے گی۔

## اپنا IoT Edge ڈیوائس استعمال کریں

اب جبکہ آپ کا Image Classifier IoT Edge ڈیوائس پر تعینات ہوچکا ہے، آپ اسے اپنے IoT ڈیوائس سے استعمال کرسکتے ہیں۔

### کام - اپنا IoT Edge ڈیوائس استعمال کریں

IoT Edge classifier کے ذریعے تصاویر کی درجہ بندی کرنے کے لیے متعلقہ رہنما پر عمل کریں:

* [Arduino - Wio Terminal](wio-terminal.md)
* [سنگل بورڈ کمپیوٹر - Raspberry Pi/ورچوئل IoT ڈیوائس](single-board-computer.md)

### ماڈل کی دوبارہ تربیت

IoT Edge پر امیج classifier چلانے کا ایک نقصان یہ ہے کہ ان کا آپ کے Custom Vision پروجیکٹ سے رابطہ نہیں ہوتا۔ اگر آپ Custom Vision میں **پیش گوئیاں** ٹیب دیکھیں، تو آپ کو Edge پر مبنی classifier کے ذریعے درجہ بند کی گئی تصاویر نظر نہیں آئیں گی۔

یہ متوقع رویہ ہے—تصاویر درجہ بندی کے لیے کلاؤڈ پر نہیں بھیجی جاتیں، اس لیے وہاں دستیاب نہیں ہوں گی۔ IoT Edge استعمال کرنے کا ایک فائدہ رازداری ہے، کیونکہ تصاویر آپ کے نیٹ ورک سے باہر نہیں جاتیں۔ ایک اور فائدہ آف لائن کام کرنے کی صلاحیت ہے، اس لیے جب ڈیوائس کا انٹرنیٹ کنکشن نہ ہو تو تصاویر اپ لوڈ کرنے پر انحصار نہیں کرنا پڑتا۔ نقصان یہ ہے کہ اپنے ماڈل کو بہتر بنانا مشکل ہے—امیج classifier کو بہتر بنانے اور دوبارہ تربیت دینے کے لیے آپ کو تصاویر محفوظ کرنے کا کوئی دوسرا طریقہ نافذ کرنا ہوگا، تاکہ انہیں دستی طور پر دوبارہ درجہ بند کیا جاسکے۔

✅ classifier کی دوبارہ تربیت کے لیے تصاویر اپ لوڈ کرنے کے طریقوں پر غور کریں۔

---

## 🚀 چیلنج

ایج ڈیوائسز پر AI ماڈلز چلانا کلاؤڈ کے مقابلے میں تیز ہوسکتا ہے—نیٹ ورک کا فاصلہ کم ہوتا ہے۔ یہ سست بھی ہوسکتا ہے، کیونکہ ماڈل چلانے والا ہارڈویئر شاید کلاؤڈ جتنا طاقتور نہ ہو۔

وقت ناپیں اور موازنہ کریں کہ آپ کے ایج ڈیوائس کو کال کرنا کلاؤڈ کو کال کرنے سے تیز ہے یا سست۔ فرق ہونے یا نہ ہونے کی وجوہات پر غور کریں۔ مخصوص ہارڈویئر کے ذریعے ایج پر AI ماڈلز کو تیزی سے چلانے کے طریقے تلاش کریں۔

## لیکچر کے بعد کا کوئز

[لیکچر کے بعد کا کوئز](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## جائزہ اور خود مطالعہ

* کنٹینرز کے بارے میں مزید پڑھیں [ویکیپیڈیا کا OS-level virtualization صفحہ](https://wikipedia.org/wiki/OS-level_virtualization)
* ایج کمپیوٹنگ کے بارے میں مزید پڑھیں، خاص طور پر اس بات پر کہ 5G ایج کمپیوٹنگ کو وسعت دینے میں کیسے مدد کرسکتی ہے [NetworkWorld کا مضمون: ایج کمپیوٹنگ کیا ہے اور یہ کیوں اہم ہے؟](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge میں AI سروسز چلانے کے بارے میں مزید جاننے کے لیے دیکھیں [Microsoft Channel9 پر Learn Live کی قسط: Edge پر پہلے سے تیار AI سروس کے ذریعے زبان کی شناخت کے لیے Azure IoT Edge استعمال کرنا سیکھیں](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## اسائنمنٹ

[ایج پر دوسری سروسز چلائیں](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->