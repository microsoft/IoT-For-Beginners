# زبان کو سمجھیں

![اس سبق کا خاکہ نما جائزہ](../../../../../translated_images/ur/lesson-22.6148ea28500d9e00.webp)

> خاکہ نوٹ: [Nitya Narasimhan](https://github.com/nitya)۔ بڑے ورژن کے لیے تصویر پر کلک کریں۔

## سبق سے پہلے کا کوئز

[سبق سے پہلے کا کوئز](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## تعارف

پچھلے سبق میں آپ نے تقریر کو متن میں تبدیل کیا تھا۔ اس متن کو اسمارٹ ٹائمر پروگرام کرنے کے لیے استعمال کرنے کی خاطر، آپ کے کوڈ کو یہ سمجھنا ہوگا کہ کیا کہا گیا تھا۔ آپ فرض کر سکتے ہیں کہ صارف ایک مقررہ فقرہ بولے گا، مثلاً "3 منٹ کا ٹائمر لگائیں"، اور اس فقرے کو پارس کرکے یہ معلوم کر سکتے ہیں کہ ٹائمر کتنی دیر کے لیے لگانا ہے، لیکن یہ صارف کے لیے زیادہ آسان نہیں ہے۔ اگر کوئی صارف کہے "3 منٹ کے لیے ٹائمر لگائیں"، تو آپ یا میں سمجھ جائیں گے کہ اس کا کیا مطلب ہے، مگر آپ کا کوڈ نہیں سمجھے گا؛ وہ ایک مقررہ فقرے کی توقع کرے گا۔

یہیں زبان کی تفہیم کام آتی ہے۔ اس میں AI ماڈلز متن کی تشریح کرکے مطلوبہ تفصیلات واپس کرتے ہیں۔ مثال کے طور پر، وہ "3 منٹ کا ٹائمر لگائیں" اور "3 منٹ کے لیے ٹائمر لگائیں" دونوں کو سمجھ سکتے ہیں اور جان سکتے ہیں کہ 3 منٹ کا ٹائمر درکار ہے۔

اس سبق میں آپ زبان کی تفہیم کے ماڈلز، انہیں بنانے اور تربیت دینے، اور اپنے کوڈ سے استعمال کرنے کے بارے میں سیکھیں گے۔

اس سبق میں ہم یہ موضوعات پڑھیں گے:

* [زبان کی تفہیم](#language-understanding)
* [زبان کی تفہیم کا ماڈل بنائیں](#create-a-language-understanding-model)
* [ارادے اور ہستیاں](#intents-and-entities)
* [زبان کی تفہیم کا ماڈل استعمال کریں](#use-the-language-understanding-model)

## زبان کی تفہیم

انسان لاکھوں سال سے بات چیت کے لیے زبان استعمال کرتے آئے ہیں۔ ہم الفاظ، آوازوں یا حرکات سے بات چیت کرتے ہیں اور کہی گئی بات کو سمجھتے ہیں—الفاظ، آوازوں یا حرکات کے معنی بھی اور ان کا سیاق و سباق بھی۔ ہم خلوص اور طنز کو سمجھتے ہیں، جس سے ایک ہی الفاظ ہماری آواز کے لہجے کے مطابق مختلف معنی دے سکتے ہیں۔

✅ حال ہی میں ہونے والی اپنی چند گفتگوؤں کے بارے میں سوچیں۔ ان میں سے کتنی باتیں کمپیوٹر کے لیے سمجھنا مشکل ہوں گی کیونکہ انہیں سیاق و سباق کی ضرورت ہے؟

زبان کی تفہیم، جسے فطری زبان کی تفہیم بھی کہا جاتا ہے، مصنوعی ذہانت کے ایک شعبے کا حصہ ہے جسے فطری زبان کی پراسیسنگ (یا NLP)کہتے ہیں۔ اس کا تعلق متن فہمی اور الفاظ یا جملوں کی تفصیلات سمجھنے کی کوشش سے ہے۔ اگر آپ نے Alexa یا Siri جیسا صوتی معاون استعمال کیا ہے تو آپ زبان کی تفہیم کی خدمات استعمال کر چکے ہیں۔ یہ پس منظر میں کام کرنے والی AI خدمات ہیں جو "Alexa، Taylor Swift کا تازہ ترین البم چلاؤ" کو میرے کمرے میں میری بیٹی کے اپنے پسندیدہ گانوں پر ناچنے میں بدل دیتی ہیں۔

> 💁 اپنی تمام تر ترقی کے باوجود، کمپیوٹرز کو متن کو حقیقی معنوں میں سمجھنے کے لیے ابھی بہت طویل سفر طے کرنا ہے۔ جب ہم کمپیوٹرز میں زبان کی تفہیم کی بات کرتے ہیں، تو ہمارا مطلب انسانی گفتگو جیسی کسی اعلیٰ درجے کی صلاحیت نہیں ہوتا؛ بلکہ چند الفاظ لے کر ان سے اہم تفصیلات اخذ کرنا ہوتا ہے۔

انسانوں کے طور پر، ہم زبان کو سمجھے بغیر بھی سمجھ لیتے ہیں۔ اگر میں کسی دوسرے انسان سے کہوں کہ "Taylor Swift کا تازہ ترین البم چلاؤ" تو وہ فطری طور پر جان جائے گا کہ میرا مطلب کیا ہے۔ کمپیوٹر کے لیے یہ زیادہ مشکل ہے۔ اسے تقریر سے متن میں تبدیل کیے گئے الفاظ لے کر درج ذیل معلومات اخذ کرنا ہوں گی:

* موسیقی چلائی جائے
* موسیقی فنکار Taylor Swift کی ہے
* مخصوص موسیقی ایک پورا البم ہے جس میں متعدد گانے ترتیب سے ہیں
* Taylor Swift کے کئی البم ہیں، اس لیے انہیں تاریخِ اشاعت کے لحاظ سے ترتیب دینا ہوگا اور مطلوبہ البم سب سے حال ہی میں شائع ہونے والا ہے

✅ ان دوسرے جملوں کے بارے میں سوچیں جو آپ نے درخواست کرتے وقت کہے ہوں، مثلاً کافی منگوانا یا گھر کے کسی فرد سے کوئی چیز پکڑانے کو کہنا۔ انہیں ان معلومات کے حصوں میں تقسیم کرنے کی کوشش کریں جنہیں کمپیوٹر کو جملہ سمجھنے کے لیے اخذ کرنا ہوگا۔

زبان کی تفہیم کے ماڈل ایسے AI ماڈل ہیں جنہیں زبان سے مخصوص تفصیلات اخذ کرنے کے لیے تربیت دی جاتی ہے، اور پھر انہیں ٹرانسفر لرننگ کے ذریعے مخصوص کاموں کے لیے تربیت دی جاتی ہے، بالکل اسی طرح جیسے آپ نے تصاویر کے ایک چھوٹے مجموعے سے Custom Vision ماڈل کو تربیت دی تھی۔ آپ ایک ماڈل لے کر اسے اس متن کے ذریعے تربیت دے سکتے ہیں جسے آپ اس سے سمجھوانا چاہتے ہیں۔

## زبان کی تفہیم کا ماڈل بنائیں

![LUIS کا لوگو](../../../../../translated_images/ur/luis-logo.5cb4f3e88c020ee6.webp)

آپ Microsoft کی زبان کی تفہیم کی سروس LUIS استعمال کرکے زبان کی تفہیم کے ماڈل بنا سکتے ہیں، جو Cognitive Services کا حصہ ہے۔

### کام — تصنیف کا وسیلہ بنائیں

LUIS استعمال کرنے کے لیے، آپ کو تصنیف کا ایک وسیلہ بنانا ہوگا۔

1. اپنے میں تصنیف کا وسیلہ بنانے کے لیے درج ذیل کمانڈ استعمال کریں `smart-timer` وسائل کے گروپ میں:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    کی جگہ `<location>` وہ مقام درج کریں جو آپ نے Resource Group بناتے وقت استعمال کیا تھا۔

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > کوئی دوسرا خطہ منتخب کریں۔

    This will create a free-tier LUIS authoring resource.

### کام — زبان کی تفہیم کی ایپ بنائیں

1. اپنے براؤزر میں [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) پر LUIS پورٹل کھولیں اور اسی اکاؤنٹ سے سائن اِن کریں جسے آپ Azure کے لیے استعمال کرتے رہے ہیں۔

1. ڈائیلاگ میں دی گئی ہدایات پر عمل کرتے ہوئے اپنی Azure سبسکرپشن منتخب کریں، پھر وہ `smart-timer-luis-authoring` وسیلہ منتخب کریں جو آپ نے ابھی بنایا ہے۔

1. فہرست میں سے *گفتگو کی ایپس* منتخب کریں، پھر نئی ایپ بنانے کے لیے **نئی ایپ** بٹن منتخب کریں۔ نئی ایپ کا نام `smart-timer`رکھیں، اور *زبان* اپنی زبان پر سیٹ کریں۔

    > 💁 پیش گوئی کے وسیلے کے لیے ایک فیلڈ موجود ہے۔ آپ صرف پیش گوئی کے لیے دوسرا وسیلہ بنا سکتے ہیں، لیکن مفت تصنیفی وسیلہ ہر ماہ 1,000 پیش گوئیاں کرنے کی سہولت دیتا ہے، جو ترقی کے لیے کافی ہونی چاہییں، اس لیے آپ یہ فیلڈ خالی چھوڑ سکتے ہیں۔

1. ایپ بنانے کے بعد ظاہر ہونے والی گائیڈ پڑھیں تاکہ زبان کی تفہیم کے ماڈل کو تربیت دینے کے مراحل سمجھ سکیں۔ مکمل ہونے پر یہ گائیڈ بند کر دیں۔

## ارادے اور ہستیاں

زبان کی تفہیم کی بنیاد *ارادوں* اور *ہستیوں*. پر ہے۔ ارادے بتاتے ہیں کہ الفاظ سے کیا مقصد ہے، مثلاً موسیقی چلانا، ٹائمر لگانا یا کھانا منگوانا۔ ہستیاں ان چیزوں کو ظاہر کرتی ہیں جن کا حوالہ ارادے میں دیا گیا ہے، مثلاً البم، ٹائمر کا دورانیہ یا کھانے کی قسم۔ ماڈل کے ذریعے سمجھے جانے والے ہر جملے میں کم از کم ایک ارادہ اور اختیاری طور پر ایک یا زیادہ ہستیاں ہونی چاہییں۔

چند مثالیں:

| جملہ                                            | ارادہ           | ہستیاں                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Taylor Swift کا تازہ ترین البم چلاؤ"             | *موسیقی چلائیں*     | *Taylor Swift کا تازہ ترین البم*         |
| "3 منٹ کا ٹائمر لگائیں"                              | *ٹائمر لگائیں*    | *3 منٹ*                                |
| "میرا ٹائمر منسوخ کریں"                                   | *ٹائمر منسوخ کریں* | کوئی نہیں                                       |
| "3 بڑے انناس والے پیزا اور ایک سیزر سلاد منگوائیں" | *کھانا منگوائیں*     | *3 بڑے انناس والے پیزا*, *سیزر سلاد* |

✅ پہلے جن جملوں کے بارے میں آپ نے سوچا تھا، ان میں ارادہ اور کوئی ہستیاں کیا ہوں گی؟

LUIS کو تربیت دینے کے لیے، پہلے آپ ہستیوں کا تعین کرتے ہیں۔ یہ اصطلاحات کی ایک مقررہ فہرست ہو سکتی ہیں یا متن سے سیکھی جا سکتی ہیں۔ مثال کے طور پر، آپ اپنے مینو میں دستیاب کھانوں کی ایک مقررہ فہرست دے سکتے ہیں، جس میں ہر لفظ کے متبادل (یا مترادفات) شامل ہوں، مثلاً *بینگن* اور *بینگن* کے متبادل کے طور پر *بینگن*. LUIS میں پہلے سے تیار کردہ ہستیاں بھی ہیں جنہیں استعمال کیا جا سکتا ہے، مثلاً اعداد اور مقامات۔

ٹائمر لگانے کے لیے، آپ وقت کے لیے پہلے سے تیار کردہ عددی ہستیوں کا استعمال کرتے ہوئے ایک ہستی بنا سکتے ہیں، اور اکائیوں کے لیے دوسری ہستی، مثلاً منٹ اور سیکنڈ۔ واحد اور جمع دونوں صورتوں کا احاطہ کرنے کے لیے ہر اکائی کے متعدد متبادل ہوں گے، جیسے منٹ اور منٹس۔

ہستیوں کی وضاحت کرنے کے بعد، آپ ارادے بناتے ہیں۔ یہ ماڈل آپ کی فراہم کردہ مثالوں کی بنیاد پر سیکھتا ہے۔ ان مثالوں کو (جملہ ہائے ادا)کہا جاتا ہے۔ مثلاً *ٹائمر لگائیں* ارادے کے لیے آپ یہ جملے فراہم کر سکتے ہیں:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

اس کے بعد آپ LUIS کو بتاتے ہیں کہ ان جملوں کے کون سے حصے کن ہستیوں سے مطابقت رکھتے ہیں:

!["1 منٹ اور 12 سیکنڈ کے لیے ٹائمر لگائیں" کے جملے کو ہستیوں میں تقسیم کیا گیا ہے](../../../../../translated_images/ur/sentence-as-intent-entities.301401696f992259.webp)

جملے `set a timer for 1 minute and 12 seconds` کا ارادہ ہے `set timer`۔ اس میں 2 قدروں والی 2 ہستیاں بھی ہیں:

|            | وقت | اکائی   |
| ---------- | ---: | ------ |
| 1 منٹ   | 1    | منٹ |
| 12 سیکنڈ | 12   | سیکنڈ |

اچھا ماڈل تربیت دینے کے لیے، آپ کو مختلف مثالوں والے جملوں کی ایک وسیع رینج درکار ہے تاکہ ایک ہی چیز کی درخواست کرنے کے بہت سے مختلف طریقوں کا احاطہ کیا جا سکے۔

> 💁 کسی بھی AI ماڈل کی طرح، تربیت کے لیے جتنا زیادہ اور جتنا درست ڈیٹا آپ استعمال کریں گے، ماڈل اتنا ہی بہتر ہوگا۔

✅ ان مختلف طریقوں کے بارے میں سوچیں جن سے آپ ایک ہی چیز مانگ سکتے ہیں اور توقع کرتے ہیں کہ کوئی انسان آپ کی بات سمجھ جائے گا۔

### کام — زبان کی تفہیم کے ماڈلز میں ہستیاں شامل کریں

ٹائمر کے لیے، آپ کو 2 ہستیاں شامل کرنی ہوں گی—ایک وقت کی اکائی کے لیے (منٹ یا سیکنڈ)، اور دوسری منٹ یا سیکنڈ کی تعداد کے لیے۔

LUIS پورٹل استعمال کرنے کی ہدایات آپ کو [Microsoft docs پر LUIS پورٹل میں اپنی ایپ بنانے کی فوری شروعات کی دستاویزات میں مل سکتی ہیں](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. LUIS پورٹل میں، *ہستیاں* ٹیب منتخب کریں اور *عدد* پہلے سے تیار کردہ ہستی شامل کریں، اس کے لیے **پہلے سے تیار کردہ ہستی شامل کریں** بٹن منتخب کریں، پھر فہرست میں سے *عدد* منتخب کریں۔

1. وقت کی اکائی کے لیے نئی ہستی بنائیں، اس کے لیے **بنائیں** بٹن منتخب کریں۔ ہستی کا نام `time unit` رکھیں اور قسم *فہرست*. پر سیٹ کریں۔ `minute` اور `second` کے لیے قدریں *معیاری قدروں* کی فہرست میں شامل کریں، اور واحد اور جمع کی صورتیں *مترادفات* کی فہرست میں شامل کریں۔ ہر مترادف شامل کرنے کے بعد `return` دبائیں تاکہ اسے فہرست میں شامل کیا جا سکے۔

    | معیاری قدر | مترادفات        |
    | ---------------- | --------------- |
    | منٹ           | منٹ، منٹس |
    | سیکنڈ           | سیکنڈ، سیکنڈز |

### کام — زبان کی تفہیم کے ماڈلز میں ارادے شامل کریں

1. ٹیب میں سے *ارادے* منتخب کریں، پھر نیا ارادہ بنانے کے لیے **بنائیں** بٹن منتخب کریں۔ اس ارادے کا نام `set timer`.

1. مثالوں میں منٹ، سیکنڈ اور منٹ اور سیکنڈ کے امتزاج کا استعمال کرتے ہوئے ٹائمر لگانے کے مختلف طریقے درج کریں۔ مثالیں یہ ہو سکتی ہیں:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    اعداد کو الفاظ اور ہندسوں، دونوں صورتوں میں شامل کریں تاکہ ماڈل دونوں طرح کے انداز کو سمجھنا سیکھے۔

1. ہر مثال درج کرتے ہی LUIS ہستیوں کا پتا لگانا شروع کر دے گا اور ملنے والی ہستیوں کو خط کشیدہ کرکے لیبل لگا دے گا۔

    ![وہ مثالیں جن میں LUIS نے اعداد اور وقت کی اکائیوں کو خط کشیدہ کیا ہے](../../../../../translated_images/ur/luis-intent-examples.25716580b2d2723c.webp)

### کام — ماڈل کو تربیت دیں اور جانچیں

1. ہستیوں اور ارادوں کی ترتیب مکمل ہو جانے کے بعد، آپ ماڈل کو تربیت دے سکتے ہیں۔ اس کے لیے اوپر کے مینو میں موجود **تربیت دیں** بٹن منتخب کریں۔ اسے منتخب کریں تو ماڈل چند سیکنڈ میں تربیت یافتہ ہو جانا چاہیے۔ تربیت کے دوران بٹن سرمئی ہو جائے گا اور کام مکمل ہونے پر دوبارہ فعال ہو جائے گا۔

1. اوپر کے مینو میں سے **جانچیں** بٹن منتخب کرکے زبان کی تفہیم کے ماڈل کو جانچیں۔ مثلاً یہ متن درج کریں `set a timer for 5 minutes and 4 seconds` اور واپسی دبائیں۔ جملہ آپ کے لکھے ہوئے متن والے خانے کے نیچے ایک خانے میں ظاہر ہوگا، اور اس کے نیچے *اعلیٰ ترین ارادہ*, یا سب سے زیادہ امکان کے ساتھ شناخت کیا گیا ارادہ ہوگا۔ یہ `set timer`ہونا چاہیے۔ ارادے کے نام کے بعد یہ امکان بھی دکھایا جائے گا کہ شناخت شدہ ارادہ درست ہے۔

1. اختیار منتخب کریں **معائنہ کریں** تاکہ نتائج کی تفصیل دیکھ سکیں۔ آپ کو سب سے زیادہ اسکور والا ارادہ اور اس کا امکانی فیصد، نیز شناخت شدہ ہستیوں کی فہرستیں نظر آئیں گی۔

1. بند کریں *جانچیں* جانچ مکمل ہونے پر پین۔

### کام — ماڈل شائع کریں

اس ماڈل کو کوڈ سے استعمال کرنے کے لیے آپ کو اسے شائع کرنا ہوگا۔ LUIS سے اشاعت کرتے وقت، آپ جانچ کے لیے اسے اسٹیجنگ ماحول میں یا مکمل ریلیز کے لیے پروڈکشن ماحول میں شائع کر سکتے ہیں۔ اس سبق کے لیے اسٹیجنگ ماحول کافی ہے۔

1. LUIS پورٹل میں، اوپر کے مینو میں موجود **شائع کریں** بٹن منتخب کریں۔

1. یقینی بنائیں کہ *اسٹیجنگ سلاٹ* منتخب ہے، پھر **مکمل**. منتخب کریں۔ ایپ شائع ہونے پر آپ کو اطلاع نظر آئے گی۔

1. آپ اسے curl استعمال کرکے جانچ سکتے ہیں۔ curl کمانڈ بنانے کے لیے آپ کو تین قدروں کی ضرورت ہوگی—اینڈ پوائنٹ، ایپلیکیشن ID (ایپ ID) اور API کلید۔ یہ قدریں اوپر کے مینو سے منتخب کیے جانے والے **انتظام** ٹیب میں دستیاب ہیں۔

    1. حصے میں سے *ترتیبات* ایپ ID کاپی کریں

    1. حصے میں سے *Azure وسائل* منتخب کریں *تصنیف کا وسیلہ*, اور *بنیادی کلید* اور *اینڈ پوائنٹ URL*

1. کاپی کریں۔ اپنے کمانڈ پرامپٹ یا ٹرمینل میں درج ذیل curl کمانڈ چلائیں:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    کی جگہ `<endpoint url>` حصے سے اینڈ پوائنٹ URL درج کریں *Azure وسائل* ۔

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. اس کال کا نتیجہ ایک JSON دستاویز ہوگا جس میں استفسار، اعلیٰ ترین ارادہ، اور اقسام کے لحاظ سے تقسیم کردہ ہستیوں کی فہرست کی تفصیل ہوگی۔

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    اوپر دیا گیا JSON، استفسار کرنے سے حاصل ہوا `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## زبان فہمی کے ماڈل کا استعمال کریں

اشاعت کے بعد، LUIS ماڈل کو کوڈ سے کال کیا جا سکتا ہے۔ پچھلے اسباق میں، آپ نے کلاؤڈ سروسز کے ساتھ مواصلت سنبھالنے کے لیے IoT Hub استعمال کیا ہے، جس میں ٹیلی میٹری بھیجنا اور کمانڈز سننا شامل ہے۔ یہ عمل بہت غیر ہم وقتی ہوتا ہے—ٹیلی میٹری بھیجنے کے بعد آپ کا کوڈ جواب کا انتظار نہیں کرتا، اور اگر کلاؤڈ سروس بند ہو تو آپ کو اس کا پتا نہیں چلے گا۔

اسمارٹ ٹائمر کے لیے، ہمیں فوراً جواب درکار ہے، تاکہ ہم صارف کو بتا سکیں کہ ٹائمر سیٹ ہو گیا ہے، یا اسے آگاہ کر سکیں کہ کلاؤڈ سروسز دستیاب نہیں ہیں۔ ایسا کرنے کے لیے، ہمارا IoT آلہ IoT Hub پر انحصار کرنے کے بجائے براہِ راست ایک ویب اینڈپوائنٹ کو کال کرے گا۔

IoT آلے سے LUIS کو کال کرنے کے بجائے، آپ ایک مختلف قسم کے ٹرگر، یعنی HTTP ٹرگر کے ساتھ سرور لیس کوڈ استعمال کر سکتے ہیں۔ اس سے آپ کی فنکشن ایپ REST درخواستیں سن سکتی ہے اور ان کا جواب دے سکتی ہے۔ یہ فنکشن ایک REST اینڈپوائنٹ ہوگا جسے آپ کا آلہ کال کر سکتا ہے۔

> 💁 اگرچہ آپ LUIS کو براہِ راست اپنے IoT آلے سے کال کر سکتے ہیں، لیکن سرور لیس کوڈ جیسی کوئی چیز استعمال کرنا بہتر ہے۔ اس طرح، جب آپ کال کی جانے والی LUIS ایپ تبدیل کرنا چاہیں، مثلاً بہتر ماڈل کی تربیت کے بعد یا کسی دوسری زبان میں ماڈل کی تربیت کے بعد، تو آپ کو صرف اپنا کلاؤڈ کوڈ اپ ڈیٹ کرنا ہوگا، ممکنہ طور پر ہزاروں یا لاکھوں IoT آلات پر کوڈ دوبارہ تعینات نہیں کرنا پڑے گا۔

### کام — سرور لیس فنکشنز ایپ بنائیں

1. Azure Functions ایپ بنائیں جس کا نام ہو `smart-timer-trigger`، اور اسے VS Code میں کھولیں

1. اس ایپ میں HTTP ٹرگر شامل کریں جس کا نام ہو `speech-trigger` اور VS Code ٹرمینل کے اندر سے درج ذیل کمانڈ چلائیں:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    اس سے ایک HTTP ٹرگر بنے گا جس کا نام ہوگا `text-to-timer`.

1. فنکشنز ایپ چلا کر HTTP ٹرگر آزمائیں۔ چلنے پر، آپ کو آؤٹ پٹ میں اینڈپوائنٹ درج نظر آئے گا:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    اسے لوڈ کرکے آزمائیں [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL کو اپنے براؤزر میں کھولیں۔

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### کام — زبان فہمی کا ماڈل استعمال کریں

1. LUIS کا SDK ایک Pip پیکیج کے ذریعے دستیاب ہے۔ اس پیکیج پر انحصار شامل کرنے کے لیے درج ذیل سطر `requirements.txt` فائل میں شامل کریں:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. یقینی بنائیں کہ VS Code ٹرمینل میں ورچوئل ماحول فعال ہو، اور Pip پیکیجز انسٹال کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 اگر آپ کو غلطیاں موصول ہوں، تو ممکن ہے آپ کو درج ذیل کمانڈ کے ذریعے pip اپ گریڈ کرنا پڑے:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. میں نئی اندراجات شامل کریں `local.settings.json` فائل میں اپنی LUIS API Key، Endpoint URL، اور App ID، LUIS پورٹل کے **MANAGE** ٹیب سے حاصل کریں:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    بدلیں `<endpoint url>` کے Endpoint URL سے *Azure Resources* سیکشن میں **MANAGE** ٹیب۔ یہ ہوگا `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. درج ذیل امپورٹس شامل کریں `__init__.py` فائل میں:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    یہ کچھ سسٹم لائبریریاں، اور LUIS کے ساتھ تعامل کے لیے لائبریریاں امپورٹ کرتا ہے۔

1. کے مواد کو حذف کریں `main` میتھڈ، اور درج ذیل کوڈ شامل کریں:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    یہ آپ کی شامل کردہ قدروں کو لوڈ کرتا ہے `local.settings.json` آپ کی LUIS ایپ کی فائل سے، آپ کی API key کے ساتھ credentials آبجیکٹ بناتا ہے، پھر آپ کی LUIS ایپ کے ساتھ تعامل کے لیے LUIS client آبجیکٹ بناتا ہے۔

1. یہ HTTP ٹرگر اس طرح کال کیا جائے گا کہ سمجھنے کے لیے متن JSON کے طور پر بھیجا جائے، اور متن ایک پراپرٹی میں ہو جس کا نام ہو `text`. درج ذیل کوڈ HTTP درخواست کے باڈی سے قدر نکالتا ہے اور اسے کنسول میں لاگ کرتا ہے۔ یہ کوڈ شامل کریں `main` فنکشن میں:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. پیش گوئیاں حاصل کرنے کے لیے LUIS کو prediction request بھیجی جاتی ہے—یہ ایک JSON دستاویز ہوتی ہے جس میں وہ متن شامل ہوتا ہے جس کی پیش گوئی کرنی ہو۔ اسے بنانے کے لیے درج ذیل کوڈ استعمال کریں:

    ```python
    prediction_request = { 'query' : text }
    ```

1. اس کے بعد یہ درخواست LUIS کو بھیجی جا سکتی ہے، اس اسٹیجنگ سلاٹ کو استعمال کرتے ہوئے جس پر آپ کی ایپ شائع کی گئی تھی:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. پیش گوئی کے جواب میں اعلیٰ ترین ارادہ—یعنی سب سے زیادہ prediction score والا ارادہ—اور اس کے ساتھ ہستیاں شامل ہوتی ہیں۔ اگر اعلیٰ ترین ارادہ ہو `set timer`، تو ٹائمر کے لیے درکار وقت معلوم کرنے کی خاطر ہستیوں کو پڑھا جا سکتا ہے:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    یہ `number` ہستیاں اعداد کی ایک صف ہوں گی۔ مثال کے طور پر، اگر آپ کہیں *"چار منٹ اور 17 سیکنڈ کا ٹائمر سیٹ کریں."*, تو `number` صف میں 2 عدد صحیح ہوں گے—4 اور 17۔

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    یہ کوڈ ٹائمر کے کل وقت کو سیکنڈوں میں شمار کرنے کے لیے ایک کاؤنٹ بھی متعین کرتا ہے۔ اسے ہستیوں کی قدروں سے پُر کیا جائے گا۔

1. ہستیاں ایک دوسرے سے منسلک نہیں ہوتیں، لیکن ہم ان کے بارے میں کچھ مفروضے کر سکتے ہیں۔ یہ بولے جانے کی ترتیب میں ہوں گی، لہٰذا صف میں ان کی جگہ سے معلوم کیا جا سکتا ہے کہ کون سا عدد کس وقت کی اکائی سے مطابقت رکھتا ہے۔ مثال کے طور پر:

    * *"30 سیکنڈ کا ٹائمر سیٹ کریں"* — اس میں ایک عدد ہوگا، `30`، اور وقت کی ایک اکائی، `second` لہٰذا واحد عدد وقت کی واحد اکائی سے مطابقت رکھے گا۔
    * *"2 منٹ اور 30 سیکنڈ کا ٹائمر سیٹ کریں"* — اس میں دو اعداد ہوں گے، `2` اور `30`، اور وقت کی دو اکائیاں، `minute` اور `second` لہٰذا پہلا عدد وقت کی پہلی اکائی کے لیے ہوگا (2 منٹ)، اور دوسرا عدد وقت کی دوسری اکائی کے لیے (30 سیکنڈ).

    درج ذیل کوڈ عددی ہستیوں میں موجود آئٹمز کی تعداد معلوم کرتا ہے، اور اس تعداد کو استعمال کرکے ہر صف سے پہلی آئٹم، پھر دوسری، وغیرہ نکالتا ہے۔ اسے `if` بلاک کے اندر شامل کریں۔

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    مثال کے طور پر، *"چار منٹ اور 17 سیکنڈ کا ٹائمر سیٹ کریں."*, تو یہ دو بار چلے گا، اور درج ذیل قدریں دے گا:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. اس لوپ کے اندر، عدد اور وقت کی اکائی استعمال کرکے ٹائمر کا کل وقت شمار کریں؛ ہر منٹ کے لیے 60 سیکنڈ اور سیکنڈز کے لیے متعلقہ تعداد جمع کریں۔

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. ہستیوں پر اس لوپ کے باہر، ٹائمر کا کل وقت لاگ کریں:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. فنکشن سے سیکنڈوں کی تعداد HTTP جواب کے طور پر واپس کرنا ضروری ہے۔ `if` بلاک کے آخر میں، درج ذیل شامل کریں:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    یہ کوڈ ٹائمر کے کل سیکنڈز پر مشتمل ایک payload بناتا ہے، اسے JSON string میں تبدیل کرتا ہے اور 200 اسٹیٹس کوڈ کے ساتھ HTTP نتیجے کے طور پر واپس کرتا ہے، جس کا مطلب ہے کہ کال کامیاب رہی۔

1. آخر میں، `if` بلاک سے باہر، اگر ارادے کی شناخت نہ ہو تو ایک خرابی کوڈ واپس کریں:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 اسٹیٹس کوڈ ہے، جس کا مطلب ہے *نہیں ملا*.

1. فنکشن ایپ چلائیں اور curl استعمال کرکے اسے آزمائیں۔

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    بدلیں `<text>` اپنی درخواست کے متن سے، مثلاً `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    curl کو کی گئی کال درج ذیل نتیجہ واپس کرے گی:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    ٹائمر کے سیکنڈز کی تعداد `"seconds"` قدر میں ہے۔

> 💁 آپ کو یہ کوڈ مل سکتا ہے [کوڈ/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) فولڈر میں۔

### کام — اپنے IoT آلے کے لیے فنکشن دستیاب کریں

1. آپ کے IoT آلے کو آپ کا REST اینڈپوائنٹ کال کرنے کے لیے اس کا URL معلوم ہونا چاہیے۔ پہلے جب آپ نے اسے استعمال کیا تھا، تو آپ نے `localhost`استعمال کیا تھا، جو آپ کی مقامی مشین پر REST اینڈپوائنٹس تک رسائی کا مختصر راستہ ہے۔ اپنے IoT آلے کو رسائی دینے کے لیے، آپ کو یا تو اسے کلاؤڈ پر شائع کرنا ہوگا یا مقامی طور پر اس تک رسائی کے لیے اپنا IP address معلوم کرنا ہوگا۔

    > ⚠️ اگر آپ Wio Terminal استعمال کر رہے ہیں، تو فنکشن ایپ مقامی طور پر چلانا زیادہ آسان ہے، کیونکہ اس میں ایسی لائبریریوں پر انحصار ہوگا جن کی وجہ سے آپ فنکشن ایپ کو پہلے کی طرح تعینات نہیں کر سکتے۔ فنکشن ایپ مقامی طور پر چلائیں اور اپنے کمپیوٹر کے IP address کے ذریعے اس تک رسائی حاصل کریں۔ اگر آپ اسے کلاؤڈ پر تعینات کرنا چاہتے ہیں، تو بعد کے سبق میں ایسا کرنے کا طریقہ بتایا جائے گا۔

    * Functions ایپ شائع کریں—اپنی Functions ایپ کو کلاؤڈ پر شائع کرنے کے لیے پچھلے اسباق میں دی گئی ہدایات پر عمل کریں۔ شائع ہونے کے بعد، URL یہ ہوگا `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`، جہاں `<APP_NAME>` آپ کی Functions ایپ کا نام ہوگا۔ اپنی مقامی settings بھی شائع کرنا یقینی بنائیں۔

      HTTP ٹرگرز استعمال کرتے وقت، وہ بطورِ طے شدہ فنکشن ایپ کی key کے ذریعے محفوظ ہوتے ہیں۔ یہ key حاصل کرنے کے لیے، درج ذیل کمانڈ چلائیں:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      کی قدر نقل کریں `default` اندراج سے، جو اس `functionKeys` سیکشن میں ہے۔

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      اس key کو URL میں query parameter کے طور پر شامل کرنا ہوگا، لہٰذا حتمی URL یہ ہوگا `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`، جہاں `<APP_NAME>` آپ کی Functions ایپ کا نام ہوگا، اور  `<FUNCTION_KEY>` آپ کی طے شدہ function key ہوگی۔

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. curl استعمال کرکے endpoint تک رسائی حاصل کر کے اس کی جانچ کریں۔

---

## 🚀 چیلنج

ایک ہی چیز کی درخواست کرنے کے کئی طریقے ہو سکتے ہیں، مثلاً ٹائمر سیٹ کرنا۔ ایسا کرنے کے مختلف طریقوں کے بارے میں سوچیں، اور انہیں اپنی LUIS ایپ میں مثالوں کے طور پر استعمال کریں۔ ان طریقوں کو آزما کر دیکھیں کہ آپ کا ماڈل ٹائمر کی درخواست کرنے کے متعدد طریقوں سے کتنی اچھی طرح نمٹ سکتا ہے۔

## لیکچر کے بعد کا کوئز

[لیکچر کے بعد کا کوئز](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## جائزہ اور خود مطالعہ

* LUIS اور اس کی صلاحیتوں کے بارے میں مزید پڑھیں، یہاں: [زبان کی تفہیم (LUIS) Microsoft docs پر دستاویزات کا صفحہ](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* زبان کی تفہیم کے بارے میں مزید پڑھیں، یہاں: [ویکیپیڈیا کا قدرتی زبان کی تفہیم کا صفحہ](https://wikipedia.org/wiki/Natural-language_understanding)
* HTTP ٹرگرز کے بارے میں مزید پڑھیں، یہاں: [Microsoft docs پر Azure Functions کے HTTP ٹرگرز کی دستاویزات](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## اسائنمنٹ

[ٹائمر منسوخ کریں](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->