# فهم اللغة

![لمحة مرئية عن هذا الدرس](../../../../../translated_images/ar/lesson-22.6148ea28500d9e00.webp)

> رسم توضيحي من [نيتيا ناراسيمهان](https://github.com/nitya). انقر على الصورة لعرض نسخة أكبر.

## اختبار ما قبل المحاضرة

[اختبار ما قبل المحاضرة](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## مقدمة

في الدرس السابق، حوّلت الكلام إلى نص. ولكي يُستخدم ذلك لبرمجة مؤقّت ذكي، يجب أن يفهم الكود ما قيل. يمكنك افتراض أن المستخدم سينطق عبارة ثابتة، مثل "اضبط مؤقّتًا لمدة 3 دقائق"، وتحليلها لمعرفة المدة المطلوبة، لكن هذا ليس سهل الاستخدام. فإذا قال المستخدم "اضبط مؤقّتًا لمدة 3 دقائق"، فسأفهم أنا وأنت ما يقصده، لكن الكود لن يفهم ذلك، إذ سيتوقع عبارة ثابتة.

هنا يأتي دور فهم اللغة، باستخدام نماذج الذكاء الاصطناعي لتفسير النص وإرجاع التفاصيل المطلوبة. فعلى سبيل المثال، يمكن للنموذج أن يتلقى عبارتي "اضبط مؤقّتًا لمدة 3 دقائق" و"اضبط مؤقّتًا لـ3 دقائق" ويفهم أن المطلوب هو ضبط مؤقّت لمدة 3 دقائق.

في هذا الدرس، ستتعرف على نماذج فهم اللغة، وكيفية إنشائها وتدريبها واستخدامها في الكود.

سنتناول في هذا الدرس:

* [فهم اللغة](#language-understanding)
* [إنشاء نموذج لفهم اللغة](#create-a-language-understanding-model)
* [النوايا والكيانات](#intents-and-entities)
* [استخدام نموذج فهم اللغة](#use-the-language-understanding-model)

## فهم اللغة

استخدم البشر اللغة للتواصل لمئات الآلاف من السنين. نتواصل بالكلمات أو الأصوات أو الأفعال، ونفهم ما يُقال، سواء معنى الكلمات أو الأصوات أو الأفعال، أو سياقها. كما نفهم الصدق والسخرية، ما يجعل الكلمات نفسها تعني أشياء مختلفة بحسب نبرة صوتنا.

✅ فكّر في بعض المحادثات التي أجريتها مؤخرًا. ما مقدار ما قد يصعب على الكمبيوتر فهمه من هذه المحادثات بسبب حاجته إلى السياق؟

يُعد فهم اللغة، الذي يُسمى أيضًا فهم اللغة الطبيعية، جزءًا من مجال في الذكاء الاصطناعي يُعرف باسم معالجة اللغة الطبيعية (أو NLP)، ويهتم بفهم المقروء ومحاولة استيعاب تفاصيل الكلمات أو الجمل. إذا كنت تستخدم مساعدًا صوتيًا مثل Alexa أو Siri، فقد استخدمت خدمات فهم اللغة. هذه هي خدمات الذكاء الاصطناعي التي تعمل خلف الكواليس لتحويل "Alexa، شغّلي أحدث ألبوم لـTaylor Swift" إلى ابنتي وهي ترقص في غرفة المعيشة على أنغامها المفضلة.

> 💁 لا تزال أجهزة الكمبيوتر، على الرغم من كل ما أحرزته من تقدم، بعيدة كل البعد عن فهم النصوص حقًا. وعندما نتحدث عن فهم أجهزة الكمبيوتر للغة، فلا نعني شيئًا يقترب حتى من مستوى التواصل البشري؛ بل نعني استخراج التفاصيل الأساسية من بعض الكلمات.

نحن البشر نفهم اللغة دون أن نفكر في الأمر كثيرًا. فإذا طلبت من شخص آخر "تشغيل أحدث ألبوم لـTaylor Swift"، فسيفهم تلقائيًا ما أقصده. أما الكمبيوتر، فسيجد ذلك أصعب. إذ عليه أن يأخذ الكلمات، بعد تحويل الكلام إلى نص، ويستنتج المعلومات التالية:

* يجب تشغيل الموسيقى
* الموسيقى للفنانة Taylor Swift
* الموسيقى المطلوبة ألبوم كامل يتألف من عدة مقطوعات مرتبة
* لدى Taylor Swift ألبومات كثيرة، لذا يجب ترتيبها ترتيبًا زمنيًا واختيار الأحدث إصدارًا

✅ فكّر في بعض الجمل الأخرى التي استخدمتها لتقديم طلبات، مثل طلب القهوة أو طلب شيء من أحد أفراد العائلة. حاول تقسيمها إلى المعلومات التي يحتاج الكمبيوتر إلى استخراجها لفهم الجملة.

نماذج فهم اللغة هي نماذج ذكاء اصطناعي تُدرّب على استخراج تفاصيل معينة من اللغة، ثم تُدرّب على مهام محددة باستخدام التعلّم بالنقل، بالطريقة نفسها التي درّبت بها نموذج Custom Vision باستخدام مجموعة صغيرة من الصور. يمكنك أخذ نموذج ثم تدريبه باستخدام النص الذي تريده أن يفهمه.

## إنشاء نموذج لفهم اللغة

![شعار LUIS](../../../../../translated_images/ar/luis-logo.5cb4f3e88c020ee6.webp)

يمكنك إنشاء نماذج لفهم اللغة باستخدام LUIS، وهي خدمة من Microsoft لفهم اللغة، وجزء من Cognitive Services.

### مهمة - إنشاء مورد تأليف

لاستخدام LUIS، يجب إنشاء مورد تأليف.

1. استخدم الأمر التالي لإنشاء مورد تأليف في `smart-timer` مجموعة الموارد:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    استبدل `<location>` بالموقع الذي استخدمته عند إنشاء مجموعة الموارد.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > اختر منطقة مختلفة.

    This will create a free-tier LUIS authoring resource.

### مهمة - إنشاء تطبيق لفهم اللغة

1. افتح بوابة LUIS على [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) في متصفحك، وسجّل الدخول باستخدام الحساب نفسه الذي استخدمته مع Azure.

1. اتبع الإرشادات في مربع الحوار لاختيار اشتراك Azure، ثم اختر `smart-timer-luis-authoring` المورد الذي أنشأته للتو.

1. من قائمة *تطبيقات المحادثة* ، اختر زر **تطبيق جديد** لإنشاء تطبيق جديد. سمِّ التطبيق الجديد `smart-timer`، واضبط *اللغة* على لغتك.

    > 💁 يوجد حقل لمورد التنبؤ. يمكنك إنشاء مورد ثانٍ مخصص للتنبؤ، لكن مورد التأليف المجاني يتيح إجراء 1,000 تنبؤ شهريًا، وهو ما ينبغي أن يكون كافيًا للتطوير، لذا يمكنك ترك هذا الحقل فارغًا.

1. اقرأ الدليل الذي يظهر بعد إنشاء التطبيق لفهم الخطوات اللازمة لتدريب نموذج فهم اللغة. أغلق الدليل بعد الانتهاء.

## النوايا والكيانات

يعتمد فهم اللغة على *النوايا* و *الكيانات*. النوايا هي الغرض من الكلمات، مثل تشغيل الموسيقى أو ضبط مؤقّت أو طلب الطعام. أما الكيانات فهي ما تشير إليه النية، مثل الألبوم أو مدة المؤقّت أو نوع الطعام. يجب أن يكون لكل جملة يفسرها النموذج نية واحدة على الأقل، ويمكن أن تحتوي أيضًا على كيان واحد أو أكثر.

فيما يلي بعض الأمثلة:

| الجملة                                            | النية           | الكيانات                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "شغّل أحدث ألبوم لـTaylor Swift"             | *تشغيل الموسيقى*     | *أحدث ألبوم لـTaylor Swift*         |
| "اضبط مؤقّتًا لمدة 3 دقائق"                              | *ضبط مؤقّت*    | *3 دقائق*                                |
| "ألغِ المؤقّت"                                   | *إلغاء مؤقّت* | لا يوجد                                       |
| "اطلب 3 بيتزات كبيرة بالأناناس وسلطة سيزر" | *طلب الطعام*     | *3 بيتزات كبيرة بالأناناس*, *سلطة سيزر* |

✅ بالنسبة إلى الجمل التي فكرت فيها سابقًا، ما النية وما الكيانات المحتملة في كل جملة؟

لتدريب LUIS، عليك أولًا تحديد الكيانات. يمكن أن تكون هذه قائمة ثابتة من المصطلحات أو أن يتعلمها النموذج من النص. على سبيل المثال، يمكنك توفير قائمة ثابتة بالأطعمة المتاحة في قائمتك، مع أشكال مختلفة (أو مرادفات) لكل كلمة، مثل *باذنجان* و *إجاصي* كأشكال مختلفة لكلمة *باذنجان*. يتضمن LUIS أيضًا كيانات مُعدّة مسبقًا يمكن استخدامها، مثل الأرقام والمواقع.

لضبط مؤقّت، يمكنك استخدام كيان للأرقام مُعدّ مسبقًا لتمثيل الوقت، وكيان آخر للوحدات، مثل الدقائق والثواني. ويكون لكل وحدة عدة أشكال لتغطية المفرد والجمع، مثل دقيقة ودقائق.

بعد تحديد الكيانات، أنشئ النوايا. ويتعلمها النموذج استنادًا إلى الجمل النموذجية التي تقدمها (والمعروفة باسم العبارات المنطوقة). على سبيل المثال، لنية *ضبط مؤقّت* يمكنك تقديم الجمل التالية:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

بعد ذلك، أخبر LUIS بالأجزاء التي تقابل الكيانات في هذه الجمل:

![الجملة «اضبط مؤقّتًا لمدة دقيقة و12 ثانية» مقسّمة إلى كيانات](../../../../../translated_images/ar/sentence-as-intent-entities.301401696f992259.webp)

الجملة `set a timer for 1 minute and 12 seconds` لها نية `set timer`. كما تحتوي على كيانين، لكل منهما قيمتان:

|            | الوقت | الوحدة   |
| ---------- | ---: | ------ |
| دقيقة واحدة   | 1    | دقيقة |
| 12 ثانية | 12   | ثانية |

لتدريب نموذج جيد، تحتاج إلى مجموعة متنوعة من الجمل النموذجية لتغطية الطرق الكثيرة المختلفة التي قد يطلب بها شخص ما الشيء نفسه.

> 💁 كما هو الحال مع أي نموذج ذكاء اصطناعي، كلما زادت البيانات التي تستخدمها للتدريب وكانت أدق، كان النموذج أفضل.

✅ فكّر في الطرق المختلفة التي قد تطلب بها الشيء نفسه وتتوقع أن يفهمك شخص آخر.

### مهمة - إضافة كيانات إلى نماذج فهم اللغة

بالنسبة إلى المؤقّت، تحتاج إلى إضافة كيانين: أحدهما لوحدة الوقت (دقائق أو ثوانٍ)والآخر لعدد الدقائق أو الثواني.

يمكنك العثور على إرشادات استخدام بوابة LUIS في [البدء السريع: إنشاء تطبيقك في وثائق بوابة LUIS على Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. من بوابة LUIS، اختر علامة التبويب *الكيانات* وأضف الكيان المُعدّ مسبقًا *الرقم* بتحديد الزر **إضافة كيان مُعدّ مسبقًا** ثم اختيار *الرقم* من القائمة.

1. أنشئ كيانًا جديدًا لوحدة الوقت باستخدام الزر **إنشاء** . سمِّ الكيان `time unit` واضبط نوعه على *قائمة*. أضف قيمًا لكل من `minute` و `second` إلى قائمة *القيم الموحّدة* ، وأضف صيغ المفرد والجمع إلى قائمة *المرادفات* . اضغط على `return` بعد إضافة كل مرادف لإضافته إلى القائمة.

    | القيمة الموحّدة | المرادفات        |
    | ---------------- | --------------- |
    | دقيقة           | دقيقة، دقائق |
    | ثانية           | ثانية، ثوانٍ |

### مهمة - إضافة نوايا إلى نماذج فهم اللغة

1. من علامة التبويب *النوايا* ، اختر الزر **إنشاء** لإنشاء نية جديدة. سمِّ هذه النية `set timer`.

1. في الأمثلة، أدخل طرقًا مختلفة لضبط مؤقّت باستخدام الدقائق أو الثواني أو كليهما معًا. ومن أمثلة ذلك:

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

    نوّع بين كتابة الأرقام بالكلمات وبالأرقام ليتعلم النموذج التعامل مع كلتا الطريقتين.

1. أثناء إدخال كل مثال، سيبدأ LUIS في اكتشاف الكيانات، وسيضع خطًا تحت أي كيان يعثر عليه ويسمّيه.

    ![أمثلة وضع LUIS خطًا تحت الأرقام ووحدات الوقت فيها](../../../../../translated_images/ar/luis-intent-examples.25716580b2d2723c.webp)

### مهمة - تدريب النموذج واختباره

1. بعد تكوين الكيانات والنوايا، يمكنك تدريب النموذج باستخدام الزر **تدريب** في القائمة العلوية. حدّد هذا الزر، ومن المفترض أن يُدرَّب النموذج في بضع ثوانٍ. سيتحول لون الزر إلى الرمادي أثناء التدريب، ثم يصبح متاحًا مرة أخرى عند اكتماله.

1. اختر الزر **اختبار** من القائمة العلوية لاختبار نموذج فهم اللغة. أدخل نصًا مثل `set a timer for 5 minutes and 4 seconds` واضغط على مفتاح الإدخال. ستظهر الجملة في مربع أسفل مربع النص الذي كتبتها فيه، وأسفلها ستجد *النية الأرجح*, أو النية التي اكتُشفت باحتمال أعلى. وينبغي أن تكون هذه النية `set timer`. وسيتبع اسم النية احتمال أن تكون النية المكتشفة هي الصحيحة.

1. اختر الخيار **فحص** للاطلاع على تفاصيل النتائج. سترى النية الحاصلة على أعلى درجة ونسبة احتمالها، إلى جانب قوائم بالكيانات التي اكتُشفت.

1. أغلق لوحة *الاختبار* بعد الانتهاء من الاختبار.

### مهمة - نشر النموذج

لاستخدام هذا النموذج في الكود، يجب نشره. عند النشر من LUIS، يمكنك النشر إما في بيئة مرحلية للاختبار أو في بيئة إنتاج للإصدار الكامل. في هذا الدرس، تكفي البيئة المرحلية.

1. من بوابة LUIS، اختر الزر **نشر** من القائمة العلوية.

1. تأكد من تحديد *الفتحة المرحلية* ثم اختر **تم**. سترى إشعارًا عند نشر التطبيق.

1. يمكنك اختبار ذلك باستخدام curl. لإنشاء أمر curl، تحتاج إلى ثلاث قيم: نقطة النهاية، ومعرّف التطبيق (معرّف التطبيق) ومفتاح API. ويمكنك الوصول إليها من علامة التبويب **إدارة** التي يمكن تحديدها من القائمة العلوية.

    1. من قسم *الإعدادات* انسخ معرّف التطبيق

    1. ومن قسم *موارد Azure* اختر *مورد التأليف*, وانسخ *المفتاح الأساسي* و *عنوان URL لنقطة النهاية*

1. شغّل أمر curl التالي في موجه الأوامر أو الطرفية:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    استبدل `<endpoint url>` بعنوان URL لنقطة النهاية من قسم *موارد Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. سيكون ناتج هذا الاستدعاء مستند JSON يقدّم تفاصيل عن الاستعلام، والنية الأعلى، وقائمة بالكيانات المصنّفة حسب النوع.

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

    جاء JSON أعلاه من إجراء استعلام باستخدام `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## استخدام نموذج فهم اللغة

بعد نشره، يمكن استدعاء نموذج LUIS من التعليمات البرمجية. في الدروس السابقة، استخدمت مركز IoT للتعامل مع الاتصال بالخدمات السحابية، وإرسال بيانات القياس عن بُعد والاستماع إلى الأوامر. وهذا غير متزامن إلى حد كبير؛ فبعد إرسال بيانات القياس عن بُعد، لا تنتظر التعليمات البرمجية استجابة، وإذا تعطلت الخدمة السحابية، فلن تعرف ذلك.

نريد في المؤقّت الذكي استجابة فورية، حتى نتمكن من إخبار المستخدم بضبط المؤقّت، أو تنبيهه إلى عدم توفر الخدمات السحابية. ولتحقيق ذلك، سيستدعي جهاز IoT نقطة نهاية ويب مباشرةً بدلًا من الاعتماد على مركز IoT.

بدلًا من استدعاء LUIS من جهاز IoT، يمكنك استخدام تعليمات برمجية بلا خادم مع نوع مختلف من المشغّلات، وهو مشغّل HTTP. يتيح ذلك لتطبيق الدوال الاستماع إلى طلبات REST والاستجابة لها. ستكون هذه الدالة نقطة نهاية REST يمكن لجهازك استدعاؤها.

> 💁 مع أنه يمكنك استدعاء LUIS مباشرةً من جهاز IoT، فمن الأفضل استخدام شيء مثل التعليمات البرمجية بلا خادم. بهذه الطريقة، عندما تريد تغيير تطبيق LUIS الذي تستدعيه، مثلًا عند تدريب نموذج أفضل أو تدريب نموذج بلغة أخرى، لن تحتاج إلا إلى تحديث التعليمات البرمجية السحابية، بدلًا من إعادة نشر التعليمات البرمجية على آلاف أجهزة IoT أو ملايينها.

### المهمة - إنشاء تطبيق دوال بلا خادم

1. أنشئ تطبيق Azure Functions باسم `smart-timer-trigger`وافتحه في VS Code

1. أضف إلى هذا التطبيق مشغّل HTTP باسم `speech-trigger` باستخدام الأمر التالي من داخل طرفية VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    سيؤدي هذا إلى إنشاء مشغّل HTTP باسم `text-to-timer`.

1. اختبر مشغّل HTTP بتشغيل تطبيق الدوال. عند تشغيله، سترى نقطة النهاية مدرجة في الناتج:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    اختبر ذلك بتحميل [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) عنوان URL في متصفحك.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### المهمة - استخدام نموذج فهم اللغة

1. يتوفر SDK الخاص بـ LUIS عبر حزمة Pip. أضف السطر التالي إلى `requirements.txt` ملف لإضافة تبعية هذه الحزمة:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. تأكد من تفعيل البيئة الافتراضية في طرفية VS Code، ثم شغّل الأمر التالي لتثبيت حزم Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 إذا ظهرت لك أخطاء، فقد تحتاج إلى ترقية pip باستخدام الأمر التالي:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. أضف إدخالات جديدة إلى `local.settings.json` ملف لمفتاح API الخاص بـ LUIS، وعنوان URL لنقطة النهاية، ومعرّف التطبيق من علامة التبويب **MANAGE** في مدخل LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    استبدل `<endpoint url>` بعنوان URL لنقطة النهاية من قسم *Azure Resources* في علامة التبويب **MANAGE** وهذا سيكون `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. أضف عمليات الاستيراد التالية إلى `__init__.py` الملف:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    يستورد هذا بعض مكتبات النظام، بالإضافة إلى المكتبات اللازمة للتفاعل مع LUIS.

1. احذف محتويات `main` الطريقة، وأضف التعليمات البرمجية التالية:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    يحمّل هذا القيم التي أضفتها إلى `local.settings.json` ملف تطبيق LUIS، وينشئ كائن بيانات اعتماد باستخدام مفتاح API، ثم ينشئ كائن عميل LUIS للتفاعل مع تطبيق LUIS.

1. سيُستدعى مشغّل HTTP هذا مع تمرير النص المراد فهمه بتنسيق JSON، ويكون النص في خاصية باسم `text`. تستخرج التعليمات البرمجية التالية القيمة من نص طلب HTTP، وتسجلها في وحدة التحكم. أضف هذه التعليمات البرمجية إلى `main` الدالة:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. تُطلب التنبؤات من LUIS بإرسال طلب تنبؤ، وهو مستند JSON يحتوي على النص المراد التنبؤ به. أنشئ هذا الطلب باستخدام التعليمات البرمجية التالية:

    ```python
    prediction_request = { 'query' : text }
    ```

1. يمكن بعد ذلك إرسال هذا الطلب إلى LUIS باستخدام خانة التدريج التي نُشر إليها تطبيقك:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. تحتوي استجابة التنبؤ على النية الأعلى، أي النية ذات أعلى نتيجة تنبؤ، إلى جانب الكيانات. إذا كانت النية الأعلى هي `set timer`، فيمكن قراءة الكيانات لاستخراج الوقت اللازم للمؤقّت:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    ستكون كيانات `number` مصفوفة من الأرقام. على سبيل المثال، إذا قلت *"اضبط مؤقّتًا لمدة أربع دقائق و17 ثانية."*, فإن `number` المصفوفة ستحتوي على عددين صحيحين: 4 و17.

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

    تحدّد هذه التعليمات البرمجية أيضًا إجمالي مدة المؤقّت بالثواني. وستُملأ هذه القيمة باستخدام قيم الكيانات.

1. الكيانات غير مرتبطة ببعضها، لكن يمكننا وضع بعض الافتراضات بشأنها. ستظهر بالترتيب الذي نُطقت به، لذا يمكن استخدام موضعها في المصفوفة لتحديد الرقم المقابل لكل وحدة زمنية. على سبيل المثال:

    * *"اضبط مؤقّتًا لمدة 30 ثانية"* - سيحتوي هذا على رقم واحد، وهو `30`، ووحدة زمنية واحدة، وهي `second` لذا سيقابل الرقم الوحيد وحدة الزمن الوحيدة.
    * *"اضبط مؤقّتًا لمدة دقيقتين و30 ثانية"* - سيحتوي هذا على رقمين، وهما `2` و `30`، ووحدتين زمنيتين، وهما `minute` و `second` لذا سيكون الرقم الأول خاصًا بوحدة الزمن الأولى (دقيقتان)، والرقم الثاني خاصًا بوحدة الزمن الثانية (30 ثانية).

    تحصل التعليمات البرمجية التالية على عدد العناصر في كيانات الأرقام، وتستخدمه لاستخراج العنصر الأول من كل مصفوفة، ثم الثاني، وهكذا. أضفها داخل `if` الكتلة.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    بالنسبة إلى *"اضبط مؤقّتًا لمدة أربع دقائق و17 ثانية."*, ستتكرر الحلقة مرتين، لتعطي القيم التالية:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. داخل هذه الحلقة، استخدم الرقم والوحدة الزمنية لحساب إجمالي مدة المؤقّت، بإضافة 60 ثانية لكل دقيقة، وعدد الثواني لأي ثوانٍ.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. خارج هذه الحلقة التي تمرّ على الكيانات، سجّل إجمالي مدة المؤقّت:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. يجب أن تُعيد الدالة عدد الثواني في استجابة HTTP. في نهاية `if` الكتلة، أضف ما يلي:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    تنشئ هذه التعليمات البرمجية حمولة تحتوي على إجمالي عدد الثواني للمؤقّت، وتحولها إلى سلسلة JSON، ثم تعيدها كنتيجة HTTP برمز الحالة 200، ما يعني نجاح الاستدعاء.

1. أخيرًا، خارج `if` الكتلة، عالج حالة عدم التعرف على النية بإرجاع رمز خطأ:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 هو رمز الحالة الذي يعني *غير موجود*.

1. شغّل تطبيق الدوال واختبره باستخدام curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    استبدل `<text>` بنص طلبك، مثلًا `set a 2 minutes 27 second timer`.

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

    سيُرجع استدعاء curl ما يلي:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    يوجد عدد الثواني للمؤقّت في القيمة `"seconds"` .

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) الخاص بـ.

### المهمة - إتاحة الدالة لجهاز IoT

1. لكي يتمكن جهاز IoT من استدعاء نقطة نهاية REST، سيحتاج إلى معرفة عنوان URL. عند الوصول إليها سابقًا، استخدمت `localhost`، وهو اختصار للوصول إلى نقاط نهاية REST على جهازك المحلي. لإتاحة الوصول لجهاز IoT، عليك إما النشر إلى السحابة، أو الحصول على عنوان IP الخاص بك للوصول إليها محليًا.

    > ⚠️ إذا كنت تستخدم Wio Terminal، فمن الأسهل تشغيل تطبيق الدوال محليًا، إذ توجد تبعية على مكتبات تمنعك من نشر تطبيق الدوال بالطريقة نفسها التي اتبعتها سابقًا. شغّل تطبيق الدوال محليًا، واصل إليه باستخدام عنوان IP لجهاز الكمبيوتر. وإذا أردت نشره إلى السحابة، فستتضمن إحدى الدروس اللاحقة معلومات عن كيفية القيام بذلك.

    * انشر تطبيق Functions - اتبع التعليمات الواردة في الدروس السابقة لنشر تطبيق الدوال إلى السحابة. بعد النشر، سيكون عنوان URL هو `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`، حيث `<APP_NAME>` سيكون اسم تطبيق الدوال. تأكد أيضًا من نشر الإعدادات المحلية.

      عند استخدام مشغّلات HTTP، تكون محمية افتراضيًا بمفتاح تطبيق الدوال. للحصول على هذا المفتاح، شغّل الأمر التالي:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      انسخ قيمة الإدخال `default` من قسم `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      يجب إضافة هذا المفتاح كمعلمة استعلام إلى عنوان URL، لذا سيكون عنوان URL النهائي `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`، حيث `<APP_NAME>` سيكون اسم تطبيق الدوال، و  `<FUNCTION_KEY>` سيكون مفتاح الدالة الافتراضي.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. اختبر نقطة النهاية من خلال الوصول إليها باستخدام curl.

---

## 🚀 تحدٍّ

هناك طرق عديدة لطلب الشيء نفسه، مثل ضبط مؤقّت. فكّر في طرق مختلفة للقيام بذلك، واستخدمها أمثلةً في تطبيق LUIS. اختبر هذه الطرق لمعرفة مدى قدرة نموذجك على التعامل مع طلب ضبط المؤقّت بطرق متعددة.

## اختبار ما بعد المحاضرة

[اختبار ما بعد المحاضرة](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## مراجعة ودراسة ذاتية

* اقرأ المزيد عن LUIS وإمكاناته على [فهم اللغة (LUIS) صفحة التوثيق على Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* اقرأ المزيد عن فهم اللغة على [صفحة فهم اللغة الطبيعية على ويكيبيديا](https://wikipedia.org/wiki/Natural-language_understanding)
* اقرأ المزيد عن مشغّلات HTTP في [وثائق مشغّل HTTP في Azure Functions على Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## الواجب

[ألغِ المؤقّت](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->