# الأسوار الجغرافية

![نظرة عامة مرسومة لهذا الدرس](../../../../../translated_images/ar/lesson-14.63980c5150ae3c15.webp)

> رسم توضيحي بواسطة [Nitya Narasimhan](https://github.com/nitya). انقر على الصورة لعرض نسخة أكبر.

يقدّم هذا الفيديو نظرة عامة على الأسوار الجغرافية وكيفية استخدامها في Azure Maps، وهي موضوعات سنتناولها في هذا الدرس:

[![السياج الجغرافي باستخدام Azure Maps من برنامج Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 انقر على الصورة أعلاه لمشاهدة فيديو

## اختبار ما قبل الدرس

[اختبار ما قبل الدرس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## مقدمة

في الدروس الثلاثة الماضية، استخدمت إنترنت الأشياء لتحديد مواقع الشاحنات التي تنقل محاصيلك من مزرعتك إلى مركز المعالجة. وقد التقطت بيانات GPS وأرسلتها إلى السحابة لتخزينها، وعرضتها على خريطة. والخطوة التالية لزيادة كفاءة سلسلة التوريد هي تلقي تنبيه عندما توشك شاحنة على الوصول إلى مركز المعالجة، حتى يكون طاقم العمل اللازم لتفريغها مستعدًا بالرافعات الشوكية والمعدات الأخرى فور وصول المركبة. بهذه الطريقة، يمكنهم تفريغها بسرعة، ولن تدفع مقابل انتظار شاحنة وسائقها.

في هذا الدرس، ستتعرف على الأسوار الجغرافية، وهي مناطق جغرافية محددة مثل منطقة تبعد مسافة قيادة مدتها دقيقتان عن مركز المعالجة، وكيفية التحقق مما إذا كانت إحداثيات GPS داخل السياج الجغرافي أم خارجه، لتعرف ما إذا كان مستشعر GPS قد وصل إلى منطقة أو غادرها.

سنتناول في هذا الدرس:

* [ما الأسوار الجغرافية](#what-are-geofences)
* [تحديد سياج جغرافي](#defining-a-geofence)
* [اختبار النقاط مقابل سياج جغرافي](#testing-points-against-a-geofence)
* [استخدام الأسوار الجغرافية في التعليمات البرمجية عديمة الخادم](#use-geofences-from-serverless-code)

> 🗑 هذا هو الدرس الأخير في هذا المشروع، لذا بعد إكمال هذا الدرس والواجب، لا تنسَ تنظيف خدماتك السحابية. ستحتاج إلى الخدمات لإكمال الواجب، لذا تأكد من إكماله أولًا.
>
> راجع [دليل تنظيف مشروعك](../../../clean-up.md) للاطلاع على التعليمات حول كيفية القيام بذلك عند الحاجة.

## ما الأسوار الجغرافية

السياج الجغرافي هو حدود افتراضية لمنطقة جغرافية في العالم الحقيقي. ويمكن أن تكون الأسوار الجغرافية دوائر تُحدَّد بنقطة ونصف قطر (مثل دائرة بعرض 100 متر حول مبنى)، أو مضلعًا يغطي منطقة مثل نطاق مدرسة أو حدود مدينة أو حرم جامعة أو مكتب.

![أمثلة على الأسوار الجغرافية، تتضمن سياجًا دائريًا حول متجر شركة Microsoft وسياجًا مضلعًا حول الحرم الغربي لشركة Microsoft](../../../../../translated_images/ar/geofence-examples.172fbc534665769f.webp)

> 💁 ربما سبق أن استخدمت الأسوار الجغرافية دون أن تعرف ذلك. إذا أعددت تذكيرًا يستند إلى موقع باستخدام تطبيق التذكيرات في iOS أو Google Keep، فقد استخدمت سياجًا جغرافيًا. تُعدّ هذه التطبيقات سياجًا جغرافيًا استنادًا إلى الموقع المحدد، وتنبهك عندما يدخل هاتفك إلى السياج الجغرافي.

هناك أسباب كثيرة تدعوك إلى معرفة ما إذا كانت المركبة داخل سياج جغرافي أم خارجه:

* الاستعداد للتفريغ - يتيح تلقي إشعار بوصول مركبة إلى الموقع لطاقم العمل الاستعداد لتفريغها، مما يقلل وقت انتظار المركبة. وقد يتيح ذلك للسائق إجراء مزيد من عمليات التسليم في اليوم مع وقت انتظار أقل.
* الامتثال الضريبي - تفرض بعض البلدان، مثل نيوزيلندا، ضرائب على الطرق للمركبات التي تعمل بالديزل، استنادًا إلى وزن المركبة، عند القيادة على الطرق العامة فقط. ويتيح استخدام الأسوار الجغرافية تتبع المسافة المقطوعة على الطرق العامة مقارنة بالطرق الخاصة في مواقع مثل المزارع أو مناطق قطع الأشجار.
* مراقبة السرقة - إذا كان ينبغي للمركبة البقاء في منطقة معينة فقط، مثل المزرعة، وغادرت السياج الجغرافي، فربما تكون قد سُرقت.
* الامتثال للموقع - قد تكون بعض أجزاء موقع العمل أو المزرعة أو المصنع محظورة على مركبات معينة، مثل إبعاد المركبات التي تحمل الأسمدة الاصطناعية والمبيدات الحشرية عن الحقول التي تُزرع فيها المنتجات العضوية. إذا دخلت مركبة إلى سياج جغرافي، فهذا يعني أنها غير ممتثلة، ويمكن إخطار السائق.

✅ هل يمكنك التفكير في استخدامات أخرى للأسوار الجغرافية؟

تتيح Azure Maps، وهي الخدمة التي استخدمتها في الدرس السابق لعرض بيانات GPS، تحديد الأسوار الجغرافية ثم اختبار ما إذا كانت نقطة ما داخل السياج الجغرافي أم خارجه.

## تحديد سياج جغرافي

تُحدَّد الأسوار الجغرافية باستخدام GeoJSON، كما هو الحال مع النقاط التي أُضيفت إلى الخريطة في الدرس السابق. في هذه الحالة، بدلًا من أن تكون `FeatureCollection` من `Point` قيم، فإنها تكون `FeatureCollection` تحتوي على `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

تُحدَّد كل نقطة على المضلع بزوج من خط الطول وخط العرض في مصفوفة، وتوجد هذه النقاط في مصفوفة تُعيَّن على أنها `coordinates`. في `Point` في الدرس السابق، كانت `coordinates` مصفوفة تحتوي على قيمتين، خط العرض وخط الطول، لـ `Polygon` فإنها مصفوفة من المصفوفات، تحتوي كل منها على قيمتين: خط الطول وخط العرض.

> 💁 تذكّر أن GeoJSON يستخدم `longitude, latitude` للنقاط، وليس `latitude, longitude`

تحتوي مصفوفة إحداثيات المضلع دائمًا على عنصر واحد أكثر من عدد نقاط المضلع، ويكون العنصر الأخير مطابقًا للأول لإغلاق المضلع. على سبيل المثال، يتكوّن المستطيل من 5 نقاط.

![مستطيل بإحداثيات](../../../../../translated_images/ar/polygon-points.302193da381cb415.webp)

في الصورة أعلاه، يوجد مستطيل. تبدأ إحداثيات المضلع من أعلى اليسار عند 47,-122، ثم تتجه يمينًا إلى 47,-121، ثم إلى الأسفل عند 46,-121، ثم يمينًا إلى 46,-122، ثم تعود صعودًا إلى نقطة البداية عند 47,-122. وهكذا يتكون المضلع من 5 نقاط: أعلى اليسار، وأعلى اليمين، وأسفل اليمين، وأسفل اليسار، ثم أعلى اليسار لإغلاقه.

✅ حاول إنشاء مضلع GeoJSON حول منزلك أو مدرستك. استخدم أداة مثل [GeoJSON.io](https://geojson.io/).

### المهمة - تحديد سياج جغرافي

لاستخدام سياج جغرافي في Azure Maps، يجب أولًا تحميله إلى حساب Azure Maps الخاص بك. بعد تحميله، ستحصل على معرّف فريد يمكنك استخدامه لاختبار نقطة مقابل السياج الجغرافي. لتحميل الأسوار الجغرافية إلى Azure Maps، عليك استخدام واجهة برمجة تطبيقات الويب للخرائط. يمكنك استدعاء واجهة برمجة تطبيقات الويب في Azure Maps باستخدام أداة تُسمى [curl](https://curl.se).

> 🎓 Curl أداة لسطر الأوامر لإرسال الطلبات إلى نقاط نهاية الويب

1. إذا كنت تستخدم Linux أو macOS أو إصدارًا حديثًا من Windows 10، فمن المرجح أن يكون curl مثبتًا بالفعل. شغّل الأمر التالي في الوحدة الطرفية أو سطر الأوامر للتحقق:

    ```sh
    curl --version
    ```

    إذا لم تظهر لك معلومات الإصدار الخاصة بـ curl، فستحتاج إلى تثبيته من [صفحة تنزيل curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. أنشئ ملف GeoJSON يحتوي على مضلع. ستختبره باستخدام مستشعر GPS، لذا أنشئ مضلعًا حول موقعك الحالي. يمكنك إنشاء واحد يدويًا عن طريق تحرير مثال GeoJSON الوارد أعلاه، أو استخدام أداة مثل [GeoJSON.io](https://geojson.io/).

    يجب أن يحتوي GeoJSON على `FeatureCollection`، يتضمن `Feature` مع `geometry` من النوع `Polygon`.

    يجب **بالضرورة** إضافة عنصر `properties` بمستوى العنصر نفسه `geometry` ، ويجب أن يحتوي هذا على `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    إذا استخدمت [GeoJSON.io](https://geojson.io/)، فسيتعين عليك إضافة هذا العنصر يدويًا إلى العنصر الفارغ `properties` ، إما بعد تنزيل ملف JSON أو في محرر JSON داخل التطبيق.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. احفظ هذا الملف باسم `geofence.json`وانتقل إلى موقع حفظه في الوحدة الطرفية أو وحدة التحكم.

1. شغّل أمر curl التالي لإنشاء السياج الجغرافي:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    استبدل `<subscription_key>` في عنوان URL بمفتاح API الخاص بحساب Azure Maps.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 عند استدعاء نقطة نهاية ويب، يمكنك تمرير معلمات إلى الاستدعاء بإضافة `?` تليها أزواج من المفاتيح والقيم على شكل `key=value`، مع فصل أزواج المفاتيح والقيم باستخدام `&`.

1. لا تعالج Azure Maps هذا الأمر فورًا، لذا ستحتاج إلى التحقق من انتهاء طلب التحميل باستخدام عنوان URL الوارد في ترويسة `location` . أرسل طلب GET إلى هذا الموقع للاطلاع على الحالة. ستحتاج إلى إضافة مفتاح الاشتراك إلى نهاية `location` عنوان URL بإضافة `&subscription-key=<subscription_key>` إلى نهايته، مع استبدال `<subscription_key>` بمفتاح API الخاص بحساب Azure Maps. شغّل الأمر التالي:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    استبدل `<location>` بقيمة ترويسة `location` و `<subscription_key>` بمفتاح API الخاص بحساب Azure Maps.

1. تحقق من قيمة `status` في الاستجابة. إذا لم تكن `Succeeded`، فانتظر دقيقة وحاول مرة أخرى.

1. عندما تصبح الحالة `Succeeded`، اطّلع على `resourceLocation` من الاستجابة. يتضمن هذا تفاصيل المعرّف الفريد (المعروف باسم UDID) لكائن GeoJSON. قيمة UDID هي ما يأتي بعد `metadata/`، ولا تتضمن `api-version`. على سبيل المثال، إذا كانت `resourceLocation` هي:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    فستكون قيمة UDID هي `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## اختبار النقاط مقابل سياج جغرافي

بعد تحميل المضلع إلى Azure Maps، يمكنك اختبار نقطة لمعرفة ما إذا كانت داخل السياج الجغرافي أم خارجه. ويتم ذلك بإرسال طلب إلى واجهة برمجة تطبيقات الويب، مع تمرير UDID الخاص بالسياج الجغرافي وخط العرض وخط الطول للنقطة المراد اختبارها.

عند إجراء هذا الطلب، يمكنك أيضًا تمرير قيمة تُسمى `searchBuffer`. وتخبر واجهة Maps API بمدى الدقة المطلوبة عند إرجاع النتائج. والسبب هو أن GPS ليس دقيقًا تمامًا، وقد تنحرف المواقع أحيانًا عدة أمتار أو أكثر. القيمة الافتراضية لمخزن البحث المؤقت هي 50m، لكن يمكنك تعيين قيم من 0m إلى 500m.

عند إرجاع نتائج استدعاء API، يكون أحد أجزاء النتيجة `distance` مقاسًا إلى أقرب نقطة على حافة السياج الجغرافي، وتكون قيمته موجبة إذا كانت النقطة خارجه وسالبة إذا كانت داخله. إذا كانت هذه المسافة أقل من مخزن البحث المؤقت، فستُعاد المسافة الفعلية بالأمتار؛ وإلا فستكون القيمة 999 أو -999. تعني 999 أن النقطة خارج السياج الجغرافي بمسافة تتجاوز مخزن البحث المؤقت، وتعني -999 أنها داخله بمسافة تتجاوز مخزن البحث المؤقت.

![سياج جغرافي مع مخزن بحث مؤقت يبلغ 50m حوله](../../../../../translated_images/ar/search-buffer-and-distance.e6a79af3898183c7.webp)

في الصورة أعلاه، للسياج الجغرافي مخزن بحث مؤقت يبلغ 50m.

* تكون المسافة لنقطة في مركز السياج الجغرافي، داخل مخزن البحث المؤقت بكثير، **-999**
* تكون المسافة لنقطة تقع خارج مخزن البحث المؤقت بكثير، **999**
* تكون المسافة لنقطة داخل السياج الجغرافي وداخل مخزن البحث المؤقت، وعلى بُعد 6m من السياج الجغرافي، **6m**
* تكون المسافة لنقطة خارج السياج الجغرافي وداخل مخزن البحث المؤقت، وعلى بُعد 39m من السياج الجغرافي، **39m**

من المهم معرفة المسافة إلى حافة السياج الجغرافي، ودمج ذلك مع معلومات أخرى مثل قراءات GPS الإضافية والسرعة وبيانات الطرق عند اتخاذ قرارات بناءً على موقع المركبة.

على سبيل المثال، تخيل أن قراءات GPS تُظهر أن مركبة تسير على طريق يمتد بمحاذاة سياج جغرافي. إذا كانت إحدى قيم GPS غير دقيقة وحددت موقع المركبة داخل السياج الجغرافي، رغم عدم وجود مدخل للمركبات، فيمكن تجاهلها.

![مسار GPS يُظهر مركبة تمر بجوار حرم Microsoft على الطريق 520، مع قراءات GPS على الطريق باستثناء قراءة واحدة داخل الحرم، ضمن سياج جغرافي](../../../../../translated_images/ar/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

في الصورة أعلاه، يوجد سياج جغرافي يغطي جزءًا من حرم Microsoft. يُظهر الخط الأحمر شاحنة تسير على الطريق 520، وتُظهر الدوائر قراءات GPS. معظم هذه القراءات دقيقة وتقع على الطريق 520، مع قراءة واحدة غير دقيقة داخل السياج الجغرافي. لا يمكن أن تكون تلك القراءة صحيحة، إذ لا توجد طرق يمكن للشاحنة أن تنحرف منها فجأة عن الطريق 520 إلى الحرم، ثم تعود إلى الطريق 520. سيحتاج الرمز الذي يتحقق من هذا السياج الجغرافي إلى أخذ القراءات السابقة في الاعتبار قبل التصرف بناءً على نتائج اختبار السياج الجغرافي.

✅ ما البيانات الإضافية التي ستحتاج إلى التحقق منها لمعرفة ما إذا كان يمكن اعتبار قراءة GPS صحيحة؟

### المهمة - اختبار النقاط مقابل سياج جغرافي

1. ابدأ بإنشاء عنوان URL لاستعلام واجهة API للويب. التنسيق هو:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    استبدل `<subscription_key>` بمفتاح API لحساب Azure Maps الخاص بك.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. استخدم curl لإجراء طلب GET إلى عنوان URL هذا:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 إذا تلقيت رمز استجابة `BadRequest`، مع الخطأ التالي:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > فعندئذٍ يفتقد GeoJSON إلى قسم `properties` الذي يحتوي على `geometryId`. ستحتاج إلى إصلاح GeoJSON، ثم تكرار الخطوات أعلاه لإعادة تحميله والحصول على UDID جديد.

1. ستحتوي الاستجابة على قائمة من `geometries`، واحد لكل مضلع معرّف في GeoJSON المستخدم لإنشاء السياج الجغرافي. يحتوي كل شكل هندسي على 3 حقول مهمة، `distance`, `nearestLat` و `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` و `nearestLon` هما خط العرض وخط الطول لنقطة على حافة السياج الجغرافي، وهي الأقرب إلى الموقع الجاري اختباره.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. كرر ذلك عدة مرات باستخدام مواقع داخل السياج الجغرافي وخارجه.

## استخدام الأسوار الجغرافية من التعليمات البرمجية عديمة الخادم

يمكنك الآن إضافة مشغّل جديد إلى تطبيق Functions لاختبار بيانات أحداث GPS من IoT Hub مقابل السياج الجغرافي.

### مجموعات المستهلكين

كما ستتذكر من الدروس السابقة، يتيح لك IoT Hub إعادة تشغيل الأحداث التي استقبلها المركز ولكن لم تتم معالجتها. ولكن ماذا يحدث إذا اتصلت عدة مشغلات؟ كيف سيعرف أيّها عالج أيّ الأحداث؟

الإجابة هي أنه لا يستطيع ذلك! بدلًا من ذلك، يمكنك تعريف اتصالات منفصلة متعددة لقراءة الأحداث، ويمكن لكل منها إدارة إعادة تشغيل الرسائل غير المقروءة. وتُسمى هذه *مجموعات المستهلكين*. عند الاتصال بنقطة النهاية، يمكنك تحديد مجموعة المستهلكين التي تريد الاتصال بها. سيتصل كل مكوّن في تطبيقك بمجموعة مستهلكين مختلفة

![IoT Hub واحد مع 3 مجموعات مستهلكين توزّع الرسائل نفسها على 3 تطبيقات Functions مختلفة](../../../../../translated_images/ar/consumer-groups.a3262e26fc27ba20.webp)

من الناحية النظرية، يمكن لما يصل إلى 5 تطبيقات الاتصال بكل مجموعة مستهلكين، وستتلقى جميعها الرسائل عند وصولها. من أفضل الممارسات أن يصل تطبيق واحد فقط إلى كل مجموعة مستهلكين لتجنب معالجة الرسائل المكررة، وضمان معالجة جميع الرسائل الموضوعة في قائمة الانتظار بشكل صحيح عند إعادة التشغيل. على سبيل المثال، إذا شغّلت تطبيق Functions محليًا أثناء تشغيله في السحابة أيضًا، فستعالج التطبيقات الرسائل معًا، ما يؤدي إلى تخزين كتل مكررة في حساب التخزين.

إذا راجعت الملف `function.json` للمشغّل الخاص بـ IoT Hub الذي أنشأته في درس سابق، فسترى مجموعة المستهلكين في قسم ربط مشغّل event hub:

```json
"consumerGroup": "$Default"
```

عند إنشاء IoT Hub، تحصل على مجموعة المستهلكين `$Default` التي تُنشأ افتراضيًا. إذا أردت إضافة مشغّل إضافي، فيمكنك إضافته باستخدام مجموعة مستهلكين جديدة.

> 💁 في هذا الدرس، ستستخدم دالة مختلفة لاختبار السياج الجغرافي عن الدالة المستخدمة لتخزين بيانات GPS. والهدف من ذلك هو توضيح كيفية استخدام مجموعات المستهلكين وفصل التعليمات البرمجية لتسهيل قراءتها وفهمها. في تطبيق إنتاجي، توجد طرق كثيرة لتصميم البنية، مثل وضع كليهما في دالة واحدة، أو استخدام مشغّل في حساب التخزين لتشغيل دالة تتحقق من السياج الجغرافي، أو استخدام عدة دوال. لا توجد «طريقة صحيحة» واحدة؛ فهذا يعتمد على بقية تطبيقك واحتياجاتك.

### المهمة - إنشاء مجموعة مستهلكين جديدة

1. شغّل الأمر التالي لإنشاء مجموعة مستهلكين جديدة باسم `geofence` لـ IoT Hub الخاص بك:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    استبدل `<hub_name>` بالاسم الذي استخدمته لـ IoT Hub.

1. إذا أردت رؤية جميع مجموعات المستهلكين في IoT Hub، فشغّل الأمر التالي:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    استبدل `<hub_name>` بالاسم الذي استخدمته لـ IoT Hub. سيؤدي ذلك إلى عرض جميع مجموعات المستهلكين.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 عند تشغيل مراقب أحداث IoT Hub في درس سابق، اتصل بمجموعة المستهلكين `$Default` . ولهذا السبب لا يمكنك تشغيل مراقب الأحداث ومشغّل أحداث معًا. إذا أردت تشغيلهما معًا، فيمكنك استخدام مجموعات مستهلكين أخرى لجميع تطبيقات Functions، مع الإبقاء على `$Default` لمراقب الأحداث.

### المهمة - إنشاء مشغّل جديد لـ IoT Hub

1. أضف مشغّل أحداث جديدًا لـ IoT Hub إلى تطبيق `gps-trigger` Functions الذي أنشأته في درس سابق. سمِّ هذه الدالة `geofence-trigger`.

    > ⚠️ يمكنك الرجوع إلى [التعليمات الخاصة بإنشاء مشغّل أحداث IoT Hub من المشروع 2، الدرس 5، عند الحاجة](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. أعِد تكوين سلسلة اتصال IoT Hub في الملف `function.json` . تتم مشاركة `local.settings.json` بين جميع المشغّلات في تطبيق Function.

1. حدّث قيمة `consumerGroup` في الملف `function.json` ليشير إلى مجموعة المستهلكين `geofence` الجديدة:

    ```json
    "consumerGroup": "geofence"
    ```

1. ستحتاج إلى استخدام مفتاح الاشتراك لحساب Azure Maps الخاص بك في هذا المشغّل، لذا أضف إدخالًا جديدًا إلى الملف `local.settings.json` باسم `MAPS_KEY`.

1. شغّل تطبيق Functions للتأكد من اتصاله ومعالجته للرسائل. وسيعمل أيضًا `iot-hub-trigger` من الدرس السابق، وسيحمّل الكتل إلى التخزين.

    > لتجنب تكرار قراءات GPS في تخزين الكتل، يمكنك إيقاف تطبيق Functions الذي تشغّله في السحابة. للقيام بذلك، استخدم الأمر التالي:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > استبدل `<functions_app_name>` بالاسم الذي استخدمته لتطبيق Functions.
    >
    > يمكنك إعادة تشغيله لاحقًا باستخدام الأمر التالي:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > استبدل `<functions_app_name>` بالاسم الذي استخدمته لتطبيق Functions.

### المهمة - اختبار السياج الجغرافي من المشغّل

استخدمت في وقت سابق من هذا الدرس curl للاستعلام عن سياج جغرافي لمعرفة ما إذا كانت نقطة تقع داخله أم خارجه. يمكنك إجراء طلب ويب مشابه من داخل المشغّل.

1. للاستعلام عن السياج الجغرافي، تحتاج إلى UDID الخاص به. أضف إدخالًا جديدًا إلى الملف `local.settings.json` باسم `GEOFENCE_UDID` بهذه القيمة.

1. افتح الملف `__init__.py` من المشغّل الجديد `geofence-trigger` .

1. أضف الاستيراد التالي إلى أعلى الملف:

    ```python
    import json
    import os
    import requests
    ```

    تتيح لك الحزمة `requests` إجراء استدعاءات لواجهة API للويب. لا يتوفر لـ Azure Maps SDK خاص بـ Python، لذا عليك إجراء استدعاءات لواجهة API للويب لاستخدامه من تعليمات Python البرمجية.

1. أضف السطرين التاليين إلى بداية الطريقة `main` للحصول على مفتاح اشتراك Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. داخل الحلقة `for event in events` أضف ما يلي للحصول على خط العرض وخط الطول من كل حدث:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    يحوّل هذا الرمز JSON من نص الحدث إلى قاموس، ثم يستخرج `lat` و `lon` من الحقل `gps` .

1. عند استخدام `requests`، بدلًا من إنشاء عنوان URL طويل كما فعلت باستخدام curl، يمكنك استخدام جزء عنوان URL وحده وتمرير المعلمات في صورة قاموس. أضف الرمز التالي لتعريف عنوان URL المراد استدعاؤه وإعداد المعلمات:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    ستطابق العناصر الموجودة في قاموس `params` أزواج المفتاح والقيمة التي استخدمتها عند استدعاء واجهة API للويب عبر curl.

1. أضف أسطر التعليمات البرمجية التالية لاستدعاء واجهة API للويب:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    يستدعي هذا عنوان URL مع المعلمات، ويحصل على كائن استجابة.

1. أضف الرمز التالي أسفل ذلك:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    يفترض هذا الرمز وجود شكل هندسي واحد، ويستخرج المسافة من ذلك الشكل الهندسي. ثم يسجّل رسائل مختلفة بناءً على المسافة.

1. شغّل هذا الرمز. ستظهر في سجلّ المخرجات ما إذا كانت إحداثيات GPS داخل السياج الجغرافي أم خارجه، مع عرض المسافة إذا كانت النقطة ضمن 50 مترًا. جرّب هذا الرمز باستخدام أسوار جغرافية مختلفة بناءً على موقع مستشعر GPS لديك، وحاول تحريك المستشعر (على سبيل المثال، بربطه عبر Wi-Fi بهاتف محمول، أو باستخدام إحداثيات مختلفة على جهاز IoT افتراضي) لملاحظة هذا التغيير.

1. عندما تصبح جاهزًا، انشر هذا الرمز في تطبيق Functions على السحابة. لا تنسَ نشر إعدادات التطبيق الجديدة.

    > ⚠️ يمكنك الرجوع إلى [التعليمات الخاصة بتحميل إعدادات التطبيق من المشروع 2، الدرس 5، عند الحاجة](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ يمكنك الرجوع إلى [التعليمات الخاصة بنشر تطبيق Functions من المشروع 2، الدرس 5، عند الحاجة](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 يمكنك العثور على هذا الرمز في مجلد [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 تحدٍّ

أضفت في هذا الدرس سياجًا جغرافيًا واحدًا باستخدام ملف GeoJSON يحتوي على مضلع واحد. يمكنك تحميل عدة مضلعات في الوقت نفسه، ما دامت لها قيم `geometryId` مختلفة في قسم `properties` .

جرّب تحميل ملف GeoJSON يحتوي على عدة مضلعات، وعدّل الرمز لمعرفة المضلع الأقرب إلى إحداثيات GPS أو الذي تقع الإحداثيات داخله.

## اختبار ما بعد المحاضرة

[اختبار ما بعد المحاضرة](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## المراجعة والدراسة الذاتية

* اقرأ المزيد عن الأسوار الجغرافية وبعض حالات استخدامها على [صفحة السياج الجغرافي في ويكيبيديا](https://en.wikipedia.org/wiki/Geo-fence).
* اقرأ المزيد عن واجهة API للأسوار الجغرافية في Azure Maps على [وثائق Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* اقرأ المزيد عن مجموعات المستهلكين في [وثائق الميزات والمصطلحات في Azure Event Hubs - مستهلكو الأحداث على Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## الواجب

[إرسال الإشعارات باستخدام Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->