# شغّل كاشف الفاكهة لديك على الأجهزة الطرفية

![نظرة عامة مرسومة على هذا الدرس](../../../../../translated_images/ar/lesson-17.bc333c3c35ba8e42.webp)

> رسم توضيحي من [Nitya Narasimhan](https://github.com/nitya). انقر على الصورة لعرض نسخة أكبر.

يقدّم هذا الفيديو نظرة عامة على تشغيل مصنّفات الصور على أجهزة إنترنت الأشياء، وهو موضوع هذا الدرس.

[![Custom Vision AI على Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## اختبار ما قبل الدرس

[اختبار ما قبل الدرس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## مقدمة

في الدرس السابق، استخدمتَ مصنّف الصور لتصنيف الفاكهة الناضجة وغير الناضجة، وأرسلتَ صورة التقطتها كاميرا جهاز إنترنت الأشياء عبر الإنترنت إلى خدمة سحابية. تستغرق هذه الطلبات وقتًا وتكلّف مالًا، وقد تترتب عليها آثار تتعلق بالخصوصية، حسب نوع بيانات الصور التي تستخدمها.

في هذا الدرس، ستتعرف على كيفية تشغيل نماذج تعلّم الآلة (ML) على الأجهزة الطرفية، أي على أجهزة إنترنت الأشياء التي تعمل على شبكتك الخاصة بدلًا من السحابة. ستتعلم فوائد الحوسبة الطرفية وعيوبها مقارنةً بالحوسبة السحابية، وكيفية نشر نموذج الذكاء الاصطناعي على الأجهزة الطرفية، وكيفية الوصول إليه من جهاز إنترنت الأشياء.

سنتناول في هذا الدرس:

* [الحوسبة الطرفية](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [تسجيل جهاز IoT Edge](#register-an-iot-edge-device)
* [إعداد جهاز IoT Edge](#set-up-an-iot-edge-device)
* [تصدير نموذجك](#export-your-model)
* [إعداد حاويتك للنشر](#prepare-your-container-for-deployment)
* [نشر حاويتك](#deploy-your-container)
* [استخدام جهاز IoT Edge](#use-your-iot-edge-device)

## الحوسبة الطرفية

تعني الحوسبة الطرفية معالجة بيانات إنترنت الأشياء على أجهزة حاسوبية أقرب ما يمكن إلى المكان الذي تُنشأ فيه البيانات. وبدلًا من إجراء هذه المعالجة في السحابة، تُنقل إلى طرف السحابة، أي إلى شبكتك الداخلية.

![مخطط معماري يوضح خدمات الإنترنت في السحابة وأجهزة إنترنت الأشياء على شبكة محلية](../../../../../translated_images/ar/cloud-without-edge.b4da641f6022c95e.webp)

في الدروس السابقة، جمعتَ البيانات بواسطة الأجهزة وأرسلتها إلى السحابة لتحليلها، حيث شغّلت وظائف بلا خادم أو نماذج ذكاء اصطناعي.

![مخطط معماري يوضح أجهزة إنترنت الأشياء على شبكة محلية تتصل بأجهزة طرفية، وتتصل تلك الأجهزة الطرفية بالسحابة](../../../../../translated_images/ar/cloud-with-edge.1e26462c62c126fe.webp)

تعني الحوسبة الطرفية نقل بعض الخدمات السحابية من السحابة إلى أجهزة حاسوبية تعمل على الشبكة نفسها التي تعمل عليها أجهزة إنترنت الأشياء، ولا تتواصل مع السحابة إلا عند الحاجة. على سبيل المثال، يمكنك تشغيل نماذج الذكاء الاصطناعي على الأجهزة الطرفية لتحليل مدى نضج الفاكهة، وإرسال التحليلات إلى السحابة فقط، مثل عدد قطع الفاكهة الناضجة مقارنةً بغير الناضجة.

✅ فكّر في تطبيقات إنترنت الأشياء التي أنشأتها حتى الآن. ما الأجزاء التي يمكن نقلها إلى الأجهزة الطرفية؟

### المزايا

تشمل مزايا الحوسبة الطرفية ما يلي:

1. **السرعة** - تُعد الحوسبة الطرفية مثالية للبيانات الحساسة للوقت، إذ تُنفذ الإجراءات على الشبكة نفسها التي يتصل بها الجهاز، بدلًا من إرسال الطلبات عبر الإنترنت. وهذا يتيح سرعات أعلى، لأن الشبكات الداخلية قد تكون أسرع بكثير من اتصالات الإنترنت، كما أن البيانات تقطع مسافة أقصر بكثير.

    > 💁 على الرغم من استخدام الكابلات الضوئية في اتصالات الإنترنت، ما يسمح للبيانات بالانتقال بسرعة الضوء، فقد يستغرق انتقالها حول العالم إلى موفري الخدمات السحابية وقتًا. على سبيل المثال، إذا أرسلت بيانات من أوروبا إلى خدمات سحابية في الولايات المتحدة، فسيستغرق عبورها المحيط الأطلسي في كابل ضوئي 28 ms على الأقل، دون احتساب الوقت اللازم لوصول البيانات إلى الكابل العابر للأطلسي، وتحويلها من إشارات كهربائية إلى ضوئية ثم إعادتها إلى إشارات كهربائية في الجهة الأخرى، ثم انتقالها من الكابل الضوئي إلى موفر الخدمات السحابية.

    تتطلب الحوسبة الطرفية أيضًا حركة بيانات أقل عبر الشبكة، ما يقلل خطر تباطؤ بياناتك بسبب ازدحام النطاق الترددي المحدود المتاح لاتصال الإنترنت.

1. **إمكانية الوصول عن بُعد** - تعمل الحوسبة الطرفية عندما يكون الاتصال محدودًا أو غير متاح، أو عندما تكون تكلفة الاتصال المستمر مرتفعة جدًا. ومن الأمثلة على ذلك العمل في مناطق الكوارث الإنسانية التي تفتقر إلى البنية التحتية، أو في الدول النامية.

1. **تكاليف أقل** - يقلل جمع البيانات وتخزينها وتحليلها واتخاذ الإجراءات بناءً عليها على جهاز طرفي من استخدام الخدمات السحابية، ما قد يخفض التكلفة الإجمالية لتطبيق إنترنت الأشياء. وقد ازداد مؤخرًا انتشار الأجهزة المصممة للحوسبة الطرفية، مثل لوحات تسريع الذكاء الاصطناعي، ومنها [Jetson Nano من NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)، التي يمكنها تشغيل أحمال عمل الذكاء الاصطناعي باستخدام أجهزة تستند إلى GPU، على أجهزة تقل تكلفتها عن 100 دولار أمريكي.$100.

1. **الخصوصية والأمان** - مع الحوسبة الطرفية، تبقى البيانات على شبكتك ولا تُحمّل إلى السحابة. وغالبًا ما يكون هذا الخيار مفضلًا عند التعامل مع المعلومات الحساسة والشخصية التي تحدد الهوية، خصوصًا أن البيانات لا تحتاج إلى التخزين بعد تحليلها، ما يقلل بدرجة كبيرة خطر تسربها. وتشمل الأمثلة البيانات الطبية ولقطات كاميرات المراقبة.

1. **التعامل مع الأجهزة غير الآمنة** - إذا كان لديك أجهزة بها ثغرات أمنية معروفة ولا تريد توصيلها مباشرة بشبكتك أو بالإنترنت، فيمكنك توصيلها بشبكة منفصلة عن جهاز بوابة IoT Edge. ويمكن لهذا الجهاز الطرفي أيضًا الاتصال بشبكتك الأوسع أو بالإنترنت، وإدارة تدفقات البيانات في الاتجاهين.

1. **دعم الأجهزة غير المتوافقة** - إذا كانت لديك أجهزة لا تستطيع الاتصال بـ IoT Hub، كالأجهزة التي لا تتصل إلا عبر HTTP أو التي تستخدم Bluetooth فقط للاتصال، فيمكنك استخدام جهاز IoT Edge بوصفه جهاز بوابة، لإعادة توجيه الرسائل إلى IoT Hub.

✅ أجرِ بعض الأبحاث: ما المزايا الأخرى المحتملة للحوسبة الطرفية؟

### العيوب

للحوسبة الطرفية عيوب تجعل السحابة خيارًا مفضلًا في بعض الحالات:

1. **قابلية التوسع والمرونة** - تستطيع الحوسبة السحابية التكيف مع احتياجات الشبكة والبيانات في الوقت الفعلي، بإضافة الخوادم والموارد الأخرى أو تقليلها. أما إضافة المزيد من الحواسيب الطرفية فتتطلب إضافة أجهزة أخرى يدويًا.

1. **الموثوقية والمرونة في مواجهة الأعطال** - توفر الحوسبة السحابية خوادم متعددة، غالبًا في مواقع مختلفة، لتحقيق التكرار والتعافي من الكوارث. ويتطلب تحقيق المستوى نفسه من التكرار على الأجهزة الطرفية استثمارات كبيرة وكثيرًا من أعمال الإعداد.

1. **الصيانة** - يتولى موفرو الخدمات السحابية صيانة الأنظمة وتحديثها.

✅ أجرِ بعض الأبحاث: ما العيوب الأخرى المحتملة للحوسبة الطرفية؟

إن عيوب الحوسبة الطرفية هي في الواقع عكس مزايا استخدام السحابة؛ إذ عليك إنشاء هذه الأجهزة وإدارتها بنفسك بدلًا من الاعتماد على خبرة موفري الخدمات السحابية وإمكاناتهم الواسعة.

تحد طبيعة الحوسبة الطرفية نفسها من بعض المخاطر. على سبيل المثال، إذا كان لديك جهاز طرفي في مصنع يجمع البيانات من الآلات، فلا داعي للقلق بشأن بعض سيناريوهات التعافي من الكوارث. فإذا انقطعت الكهرباء عن المصنع، فلن تحتاج إلى جهاز طرفي احتياطي، لأن الآلات التي تُنتج البيانات التي يعالجها الجهاز الطرفي ستنقطع عنها الكهرباء أيضًا.

غالبًا ما تحتاج أنظمة إنترنت الأشياء إلى مزيج من الحوسبة السحابية والطرفية، مع الاستفادة من كل خدمة وفقًا لاحتياجات النظام وعملائه والقائمين على صيانته.

## Azure IoT Edge

![شعار Azure IoT Edge](../../../../../translated_images/ar/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge خدمة تساعدك على نقل أحمال العمل من السحابة إلى الأجهزة الطرفية. يمكنك إعداد جهاز بوصفه جهازًا طرفيًا، ثم نشر التعليمات البرمجية عليه من السحابة. وهذا يتيح لك الجمع بين إمكانات السحابة والأجهزة الطرفية.

> 🎓 *أحمال العمل* مصطلح يشير إلى أي خدمة تنفذ نوعًا من العمل، مثل نماذج الذكاء الاصطناعي أو التطبيقات أو الوظائف بلا خادم.

على سبيل المثال، يمكنك تدريب مصنّف صور في السحابة، ثم نشره من السحابة إلى جهاز طرفي. بعد ذلك، يرسل جهاز إنترنت الأشياء الصور إلى الجهاز الطرفي لتصنيفها، بدلًا من إرسالها عبر الإنترنت. وإذا احتجت إلى نشر إصدار جديد من النموذج، فيمكنك تدريبه في السحابة واستخدام IoT Edge لتحديث النموذج على الجهاز الطرفي إلى الإصدار الجديد.

> 🎓 تُعرف البرمجيات التي تُنشر على IoT Edge باسم *الوحدات*. تشغّل IoT Edge افتراضيًا وحدات تتواصل مع IoT Hub، مثل وحدات `edgeAgent` و `edgeHub` . وعند نشر مصنّف صور، يُنشر بوصفه وحدة إضافية.

تُدمج IoT Edge في IoT Hub، لذا يمكنك إدارة الأجهزة الطرفية باستخدام الخدمة نفسها التي تستخدمها لإدارة أجهزة إنترنت الأشياء، وبمستوى الأمان نفسه.

تشغّل IoT Edge التعليمات البرمجية من *الحاويات* - وهي تطبيقات مستقلة تعمل بمعزل عن بقية التطبيقات على حاسوبك. عند تشغيل حاوية، فإنها تعمل كأنها حاسوب منفصل داخل حاسوبك، وله برامجه وخدماته وتطبيقاته الخاصة. وفي معظم الأحيان، لا تستطيع الحاويات الوصول إلى أي شيء على حاسوبك إلا إذا اخترت مشاركة أشياء معها، مثل مجلد. ثم تعرض الحاوية الخدمات عبر منفذ مفتوح يمكنك الاتصال به أو إتاحته على شبكتك.

![طلب ويب يُعاد توجيهه إلى حاوية](../../../../../translated_images/ar/container-web-browser.4ee81dd4f0d8838c.webp)

على سبيل المثال، يمكنك تشغيل موقع ويب داخل حاوية على المنفذ 80، وهو منفذ HTTP الافتراضي، ثم إتاحته من حاسوبك أيضًا على المنفذ 80.

✅ أجرِ بعض الأبحاث: اقرأ عن الحاويات والخدمات مثل Docker أو Moby.

يمكنك استخدام Custom Vision لتنزيل مصنّفات الصور ونشرها على هيئة حاويات، إما بتشغيلها مباشرة على جهاز أو بنشرها عبر IoT Edge. وبعد تشغيلها في حاوية، يمكن الوصول إليها باستخدام REST API نفسه المستخدم في الإصدار السحابي، مع توجيه نقطة النهاية إلى الجهاز الطرفي الذي يشغّل الحاوية.

## تسجيل جهاز IoT Edge

لاستخدام جهاز IoT Edge، يجب تسجيله في IoT Hub.

### مهمة - تسجيل جهاز IoT Edge

1. أنشئ IoT Hub في مجموعة الموارد `fruit-quality-detector` . امنحه اسمًا فريدًا مبنيًا على `fruit-quality-detector`.

1. سجّل جهاز IoT Edge باسم `fruit-quality-detector-edge` في IoT Hub. يشبه الأمر المستخدم لتنفيذ ذلك أمر تسجيل جهاز غير طرفي، باستثناء أنك تمرر العلامة `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    استبدل `<hub_name>` باسم IoT Hub.

1. احصل على سلسلة اتصال جهازك باستخدام الأمر التالي:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    استبدل `<hub_name>` باسم IoT Hub.

    Take a copy of the connection string that is shown in the output.

## إعداد جهاز IoT Edge

بعد إنشاء تسجيل الجهاز الطرفي في IoT Hub، يمكنك إعداد الجهاز الطرفي.

### مهمة - تثبيت IoT Edge Runtime وتشغيله

**لا يعمل IoT Edge Runtime إلا مع حاويات Linux.** يمكن تشغيله على Linux، أو على Windows باستخدام أجهزة Linux افتراضية.

* إذا كنت تستخدم Raspberry Pi جهازًا لإنترنت الأشياء، فهو يعمل بإصدار مدعوم من Linux ويمكنه استضافة IoT Edge Runtime. اتبع دليل [تثبيت Azure IoT Edge لنظام Linux على Microsoft Learn](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) لتثبيت IoT Edge وإعداد سلسلة الاتصال.

    > 💁 تذكّر أن Raspberry Pi OS أحد إصدارات Debian Linux.

* إذا لم تكن تستخدم Raspberry Pi، لكن لديك حاسوب يعمل بنظام Linux، فيمكنك تشغيل IoT Edge Runtime عليه. اتبع دليل [تثبيت Azure IoT Edge لنظام Linux على Microsoft Learn](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) لتثبيت IoT Edge وإعداد سلسلة الاتصال.

* إذا كنت تستخدم Windows، فيمكنك تثبيت IoT Edge Runtime في جهاز Linux افتراضي باتباع قسم [تثبيت IoT Edge Runtime وتشغيله ضمن التشغيل السريع لنشر أول وحدة IoT Edge على جهاز يعمل بنظام Windows في Microsoft Learn](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). يمكنك التوقف عند الوصول إلى قسم *نشر وحدة* .

* إذا كنت تستخدم macOS، فيمكنك إنشاء جهاز افتراضي (VM) في السحابة لاستخدامه جهازًا لـ IoT Edge. هذه حواسيب يمكنك إنشاؤها في السحابة والوصول إليها عبر الإنترنت. ويمكنك إنشاء جهاز Linux افتراضي مثبّت عليه IoT Edge. اتبع دليل [إنشاء جهاز افتراضي يعمل بنظام IoT Edge](vm-iotedge.md) للاطلاع على تعليمات تنفيذ ذلك.

## تصدير نموذجك

لتشغيل المصنّف على الأجهزة الطرفية، يجب تصديره من Custom Vision. يمكن لـ Custom Vision إنشاء نوعين من النماذج: نماذج قياسية ونماذج صغيرة الحجم. تستخدم النماذج الصغيرة الحجم تقنيات مختلفة لتقليل حجم النموذج، بحيث يصبح صغيرًا بما يكفي لتنزيله ونشره على أجهزة إنترنت الأشياء.

عند إنشاء مصنّف الصور، استخدمتَ المجال *Food* ، وهو إصدار من النموذج محسّن للتدريب على صور الطعام. في Custom Vision، يمكنك تغيير مجال مشروعك واستخدام بيانات التدريب لتدريب نموذج جديد بالمجال الجديد. تتوفر جميع المجالات التي يدعمها Custom Vision بصيغتين: قياسية وصغيرة الحجم.

### مهمة - درّب نموذجك باستخدام المجال (الصغير الحجم) Food

1. افتح مدخل Custom Vision على [CustomVision.ai](https://customvision.ai) وسجّل الدخول إذا لم يكن مفتوحًا بالفعل. ثم افتح `fruit-quality-detector` مشروعك.

1. اختر زر **Settings** (الإعدادات) (أيقونة ⚙)

1. في قائمة *Domains* (المجالات)، اختر *Food (الصغير الحجم)*

1. ضمن *إمكانات التصدير*, تأكد من أن *المنصات الأساسية (Tensorflow, CoreML, ONNX, ...)* محدّد.

1. في أسفل صفحة الإعدادات، اختر **حفظ التغييرات**.

1. أعِد تدريب النموذج باستخدام الزر **تدريب** واختر *التدريب السريع*.

### المهمة - تصدير النموذج

بعد تدريب النموذج، يجب تصديره كحاوية.

1. اختر علامة التبويب **الأداء** وابحث عن أحدث تكرار لك تم تدريبه باستخدام المجال المضغوط.

1. اختر زر **تصدير** في الأعلى.

1. اختر **DockerFile**, ثم اختر إصدارًا يطابق جهاز الحافة لديك:

    * إذا كنت تشغّل IoT Edge على كمبيوتر Linux أو كمبيوتر Windows أو جهاز ظاهري، فاختر إصدار *Linux* .
    * إذا كنت تشغّل IoT Edge على Raspberry Pi، فاختر إصدار *ARM (Raspberry Pi 3)* .

    > 🎓 يُعد Docker من أشهر الأدوات لإدارة الحاويات، وملف DockerFile هو مجموعة من التعليمات حول كيفية إعداد الحاوية.

1. اختر **تصدير** لجعل Custom Vision ينشئ الملفات المناسبة، ثم **تنزيل** لتنزيلها في ملف ZIP.

1. احفظ الملفات على جهاز الكمبيوتر، ثم فك ضغط المجلد.

## إعداد الحاوية للنشر

![تُنشأ الحاويات ثم تُرسل إلى سجل حاويات، وبعد ذلك تُنشر من سجل الحاويات إلى جهاز حافة باستخدام IoT Edge](../../../../../translated_images/ar/container-edge-flow.c246050dd60ceefd.webp)

بعد تنزيل النموذج، يجب إنشاؤه في حاوية ثم إرساله إلى سجل حاويات، وهو موقع عبر الإنترنت يمكنك تخزين الحاويات فيه. يمكن لـ IoT Edge بعد ذلك تنزيل الحاوية من السجل وإرسالها إلى جهازك.

![شعار Azure Container Registry](../../../../../translated_images/ar/azure-container-registry-logo.09494206991d4b29.webp)

سجل الحاويات الذي ستستخدمه في هذا الدرس هو Azure Container Registry. هذه ليست خدمة مجانية، لذا لتوفير المال، تأكد من [تنظيف مشروعك](../../../clean-up.md) بعد الانتهاء.

> 💁 يمكنك الاطلاع على تكاليف استخدام Azure Container Registry في [صفحة أسعار Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### المهمة - تثبيت Docker

لإنشاء المصنّف ونشره، قد تحتاج إلى تثبيت [Docker](https://www.docker.com/).

لن تحتاج إلى ذلك إلا إذا كنت تخطط لإنشاء الحاوية من جهاز مختلف عن الجهاز الذي ثبّت عليه IoT Edge؛ إذ يتم تثبيت Docker عند تثبيت IoT Edge.

1. إذا كنت تنشئ حاوية Docker على جهاز مختلف عن جهاز IoT Edge، فاتبع تعليمات تثبيت Docker الموجودة في [صفحة تثبيت Docker](https://www.docker.com/products/docker-desktop) لتثبيت Docker Desktop أو محرك Docker. تأكد من تشغيله بعد التثبيت.

### المهمة - إنشاء مورد سجل حاويات

1. شغّل الأمر التالي من الطرفية أو موجه الأوامر لإنشاء مورد Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    استبدل `<Container registry name>` باسم فريد لسجل الحاويات، باستخدام الأحرف والأرقام فقط. اجعل الاسم مستندًا إلى `fruitqualitydetector`. سيصبح هذا الاسم جزءًا من عنوان URL للوصول إلى سجل الحاويات، لذا يجب أن يكون فريدًا على مستوى العالم.

1. سجّل الدخول إلى Azure Container Registry باستخدام الأمر التالي:

    ```sh
    az acr login --name <Container registry name>
    ```

    استبدل `<Container registry name>` بالاسم الذي استخدمته لسجل الحاويات.

1. اضبط سجل الحاويات على وضع المسؤول حتى تتمكن من إنشاء كلمة مرور باستخدام الأمر التالي:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    استبدل `<Container registry name>` بالاسم الذي استخدمته لسجل الحاويات.

1. أنشئ كلمات مرور لسجل الحاويات باستخدام الأمر التالي:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    استبدل `<Container registry name>` بالاسم الذي استخدمته لسجل الحاويات.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### المهمة - إنشاء الحاوية

ما نزّلته من Custom Vision هو ملف DockerFile يحتوي على تعليمات حول كيفية إنشاء الحاوية، إلى جانب رمز التطبيق الذي سيُشغّل داخل الحاوية لاستضافة نموذج Custom Vision المخصص، بالإضافة إلى REST API لاستدعائه. يمكنك استخدام Docker لإنشاء حاوية ذات وسم من ملف DockerFile، ثم إرسالها إلى سجل الحاويات.

> 🎓 تُمنح الحاويات وسمًا يحدد اسمها وإصدارها. عندما تحتاج إلى تحديث حاوية، يمكنك إنشاؤها بالوسم نفسه ولكن بإصدار أحدث.

1. افتح الطرفية أو موجه الأوامر وانتقل إلى النموذج الذي نزّلته من Custom Vision وفككت ضغطه.

1. شغّل الأمر التالي لإنشاء الصورة ووضع وسم لها:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    استبدل `<platform>` بالمنصة التي ستعمل عليها هذه الحاوية. إذا كنت تشغّل IoT Edge على Raspberry Pi، فاضبط هذا على `linux/armhf`، وإلا فاضبطه على `linux/amd64`.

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

### المهمة - إرسال الحاوية إلى سجل الحاويات

1. استخدم الأمر التالي لإرسال الحاوية إلى سجل الحاويات:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    استبدل `<Container registry name>` بالاسم الذي استخدمته لسجل الحاويات.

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

1. للتحقق من الإرسال، يمكنك سرد الحاويات في سجلك باستخدام الأمر التالي:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    استبدل `<Container registry name>` بالاسم الذي استخدمته لسجل الحاويات.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    سيظهر المصنّف في قائمة المخرجات.

## نشر الحاوية

يمكن الآن نشر الحاوية على جهاز IoT Edge. وللنشر، تحتاج إلى تعريف بيان نشر، وهو مستند JSON يسرد الوحدات التي ستُنشر على جهاز الحافة.

### المهمة - إنشاء بيان النشر

1. أنشئ ملفًا جديدًا باسم `deployment.json` في مكان ما على جهاز الكمبيوتر.

1. أضف ما يلي إلى هذا الملف:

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

    > 💁 يمكنك العثور على هذا الملف في مجلد [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. من المجلد الذي يحتوي على بيان النشر، شغّل الأمر التالي:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    استبدل `<hub_name>` باسم IoT Hub الخاص بك.

    The image classifier module will be deployed to your edge device.

### المهمة - التحقق من تشغيل المصنّف

1. اتصل بجهاز IoT Edge:

    * إذا كنت تستخدم Raspberry Pi لتشغيل IoT Edge، فاتصل باستخدام ssh من الطرفية أو عبر جلسة SSH عن بُعد في VS Code
    * إذا كنت تشغّل IoT Edge في حاوية Linux على Windows، فاتبع الخطوات الواردة في [دليل التحقق من نجاح التكوين](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) للاتصال بجهاز IoT Edge.
    * إذا كنت تشغّل IoT Edge على جهاز ظاهري، فيمكنك الاتصال بالجهاز عبر SSH باستخدام `adminUsername` و `password` اللذين حددتهما عند إنشاء الجهاز الظاهري، وباستخدام عنوان IP أو اسم DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        أو:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        أدخل كلمة مرورك عند مطالبتك بذلك

1. بعد الاتصال، شغّل الأمر التالي للحصول على قائمة بوحدات IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 قد تحتاج إلى تشغيل هذا الأمر باستخدام `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. تحقق من سجلات وحدة مصنّف الصور باستخدام الأمر التالي:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 قد تحتاج إلى تشغيل هذا الأمر باستخدام `sudo`.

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

### المهمة - اختبار مصنّف الصور

1. يمكنك استخدام CURL لاختبار مصنّف الصور باستخدام عنوان IP أو اسم المضيف للكمبيوتر الذي يشغّل وكيل IoT Edge. اعثر على عنوان IP:

    * إذا كنت تستخدم الجهاز نفسه الذي يعمل عليه IoT Edge، فيمكنك استخدام `localhost` كاسم للمضيف.
    * إذا كنت تستخدم جهازًا ظاهريًا، فيمكنك استخدام عنوان IP الخاص به أو اسم DNS
    * وإلا، يمكنك الحصول على عنوان IP للجهاز الذي يشغّل IoT Edge:
      * في Windows 10، اتبع [دليل العثور على عنوان IP الخاص بك](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * في macOS، اتبع [دليل كيفية العثور على عنوان IP الخاص بك على Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * في Linux، اتبع القسم الخاص بالعثور على عنوان IP الخاص في [دليل كيفية العثور على عنوان IP الخاص بك في Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. يمكنك اختبار الحاوية باستخدام ملف محلي عبر تشغيل أمر curl التالي:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    استبدل `<IP address or name>` بعنوان IP أو اسم المضيف للكمبيوتر الذي يشغّل IoT Edge. واستبدل `<file_Name>` باسم الملف المراد اختباره.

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

    > 💁 لا حاجة إلى تقديم مفتاح تنبؤ هنا، لأن هذا لا يستخدم مورد Azure. وبدلًا من ذلك، سيُضبط الأمان على الشبكة الداخلية وفقًا لاحتياجاتها الأمنية، بدلًا من الاعتماد على نقطة نهاية عامة ومفتاح API.

## استخدام جهاز IoT Edge

بعد نشر مصنّف الصور على جهاز IoT Edge، يمكنك استخدامه من جهاز IoT الخاص بك.

### المهمة - استخدام جهاز IoT Edge

اتبع الدليل المناسب لتصنيف الصور باستخدام مصنّف IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [كمبيوتر أحادي اللوحة - Raspberry Pi/جهاز IoT افتراضي](single-board-computer.md)

### إعادة تدريب النموذج

من سلبيات تشغيل مصنّفات الصور على IoT Edge أنها غير متصلة بمشروع Custom Vision الخاص بك. إذا نظرت إلى علامة التبويب **التنبؤات** في Custom Vision، فلن ترى الصور التي صُنّفت باستخدام المصنّف المستند إلى Edge.

هذا سلوك متوقع؛ فالصور لا تُرسل إلى السحابة لتصنيفها، لذا لن تكون متاحة فيها. ومن مزايا استخدام IoT Edge الخصوصية، إذ يضمن عدم مغادرة الصور لشبكتك، كما يتيح العمل دون اتصال، فلا حاجة إلى تحميل الصور عندما لا يتصل الجهاز بالإنترنت. أما الجانب السلبي فهو تحسين النموذج؛ إذ ستحتاج إلى تطبيق طريقة أخرى لتخزين الصور بحيث يمكن إعادة تصنيفها يدويًا لتحسين مصنّف الصور وإعادة تدريبه.

✅ فكّر في طرق لتحميل الصور لإعادة تدريب المصنّف.

---

## 🚀 تحدٍ

قد يكون تشغيل نماذج الذكاء الاصطناعي على أجهزة الحافة أسرع منه في السحابة، لأن المسافة التي تقطعها البيانات عبر الشبكة أقصر. وقد يكون أبطأ أيضًا، لأن الأجهزة التي تشغّل النموذج قد لا تكون بقوة أجهزة السحابة.

قِس الوقت وقارن ما إذا كان الاتصال بجهاز الحافة أسرع أم أبطأ من الاتصال بالسحابة. فكّر في أسباب تفسر الفرق أو عدم وجوده. وابحث عن طرق لتشغيل نماذج الذكاء الاصطناعي بسرعة أكبر على الحافة باستخدام أجهزة متخصصة.

## اختبار ما بعد المحاضرة

[اختبار ما بعد المحاضرة](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## مراجعة ودراسة ذاتية

* اقرأ المزيد عن الحاويات في [صفحة المحاكاة الافتراضية على مستوى نظام التشغيل في Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* اقرأ المزيد عن الحوسبة الطرفية، مع التركيز على كيفية مساعدة 5G في توسيع نطاقها، في [مقال «ما الحوسبة الطرفية، ولماذا تهم؟» على NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* تعرّف على المزيد حول تشغيل خدمات الذكاء الاصطناعي في IoT Edge بمشاهدة [حلقة «تعلّم كيفية استخدام Azure IoT Edge على خدمة ذكاء اصطناعي مُعدة مسبقًا على Edge لاكتشاف اللغة» من Learn Live على Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## الواجب

[تشغيل خدمات أخرى على الحافة](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->