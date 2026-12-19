# تصوّر بيانات الموقع

![نظرة عامة مرسومة لهذه الدرس](../../../../../translated_images/ar/lesson-13.a259db1485021be7.webp)

> رسم توضيحي من إعداد [Nitya Narasimhan](https://github.com/nitya). انقر على الصورة لعرض نسخة أكبر.

يقدّم هذا الفيديو نظرة عامة على Azure Maps مع إنترنت الأشياء، وهي خدمة ستتناولها هذه الدرس.

[![Azure Maps - منصة المواقع المؤسسية من Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 انقر على الصورة أعلاه لمشاهدة الفيديو

## اختبار ما قبل الدرس

[اختبار ما قبل الدرس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## مقدمة

في الدرس السابق، تعلمت كيفية الحصول على بيانات GPS من مستشعراتك وحفظها في السحابة داخل حاوية تخزين باستخدام تعليمات برمجية بلا خادم. ستكتشف الآن كيفية عرض هذه النقاط على خريطة Azure. ستتعلم كيفية إنشاء خريطة على صفحة ويب، وستتعرف على تنسيق بيانات GeoJSON وكيفية استخدامه لرسم جميع نقاط GPS الملتقطة على خريطتك.

سنتناول في هذا الدرس:

* [ما المقصود بتصور البيانات](#what-is-data-visualization)
* [خدمات الخرائط](#map-services)
* [إنشاء مورد Azure Maps](#create-an-azure-maps-resource)
* [عرض خريطة على صفحة ويب](#show-a-map-on-a-web-page)
* [تنسيق GeoJSON](#the-geojson-format)
* [رسم بيانات GPS على خريطة باستخدام GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 يتضمن هذا الدرس قدرًا بسيطًا من HTML وJavaScript. إذا كنت ترغب في معرفة المزيد عن تطوير الويب باستخدام HTML وJavaScript، فاطّلع على [تطوير الويب للمبتدئين](https://github.com/microsoft/Web-Dev-For-Beginners).

## ما المقصود بتصور البيانات

تصور البيانات، كما يوحي الاسم، هو عرض البيانات بصريًا بطرق تسهّل على البشر فهمها. يرتبط عادةً بالمخططات والرسوم البيانية، لكنه يشمل أي طريقة لتمثيل البيانات بصريًا لمساعدة البشر ليس على فهمها بشكل أفضل فحسب، بل وعلى اتخاذ القرارات أيضًا.

لنأخذ مثالًا بسيطًا: في مشروع المزرعة السابق، التقطت قراءات رطوبة التربة. قد يبدو جدول بيانات رطوبة التربة الملتقطة كل ساعة في 1 يونيو 2021 على النحو التالي:

| التاريخ             | القراءة |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

قد يصعب على الإنسان فهم هذه البيانات. فهي كتلة من الأرقام بلا أي معنى. وكخطوة أولى لتصور هذه البيانات، يمكن رسمها في مخطط خطي:

![مخطط خطي للبيانات أعلاه](../../../../../translated_images/ar/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

يمكن تحسين ذلك أكثر بإضافة خط يوضح وقت تشغيل نظام الري الآلي عند قراءة رطوبة تربة تبلغ 450:

![مخطط خطي لرطوبة التربة مع خط عند 450](../../../../../translated_images/ar/chart-soil-moisture-relay.fbb391236d34a64d.webp)

يوضح هذا المخطط بسرعة ليس فقط مستويات رطوبة التربة، بل أيضًا النقاط التي شُغّل عندها نظام الري.

المخططات ليست الأداة الوحيدة لتصور البيانات. إذ يمكن أن تتضمن تطبيقات الويب أو تطبيقات الهاتف المحمول لأجهزة إنترنت الأشياء التي تتعقب الطقس تصورات لأحوال الطقس باستخدام الرموز، مثل رمز سحابة للأيام الغائمة، وسحابة ممطرة للأيام الماطرة، وهكذا. توجد طرق كثيرة جدًا لتصور البيانات، بعضها جاد وبعضها ممتع.

✅ فكّر في الطرق التي رأيت بها البيانات معروضة بصريًا. ما الأساليب الأوضح والتي مكّنتك من اتخاذ القرارات بأسرع وقت؟

تتيح أفضل التصورات للبشر اتخاذ القرارات بسرعة. فعلى سبيل المثال، يصعب التعامل مع صف من العدادات التي تعرض شتى القراءات من الآلات الصناعية، لكن ضوءًا أحمر وامضًا عند حدوث عطل يمكّن الإنسان من اتخاذ قرار. وأحيانًا يكون أفضل تصور هو ضوء وامض!

عند العمل مع بيانات GPS، قد يكون أوضح تصور هو رسم البيانات على خريطة. فعلى سبيل المثال، يمكن لخريطة تعرض شاحنات التوصيل أن تساعد العاملين في مصنع المعالجة على معرفة مواعيد وصول الشاحنات. وإذا لم تقتصر الخريطة على عرض صور الشاحنات في مواقعها الحالية، بل أوضحت أيضًا محتويات الشاحنة، فسيتمكن العاملون في المصنع من التخطيط وفقًا لذلك؛ فإذا رأوا شاحنة مبردة قريبة، فسيعرفون أن عليهم تجهيز مساحة في ثلاجة.

## خدمات الخرائط

العمل مع الخرائط تجربة شيقة، وهناك الكثير للاختيار من بينها، مثل Bing Maps وLeaflet وOpen Street Maps وGoogle Maps. في هذا الدرس، ستتعرف على [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) وكيفية عرض بيانات GPS باستخدامها.

![شعار Azure Maps](../../../../../translated_images/ar/azure-maps-logo.35d01dcfbd81fe61.webp)

إن Azure Maps هي «مجموعة من الخدمات الجغرافية المكانية وحِزم SDK التي تستخدم بيانات خرائط حديثة لتوفير سياق جغرافي لتطبيقات الويب والهاتف المحمول». وتُتاح للمطورين أدوات لإنشاء خرائط تفاعلية جميلة يمكنها تنفيذ مهام مثل اقتراح مسارات السير، وتوفير معلومات عن الحوادث المرورية، والملاحة الداخلية، وإمكانات البحث، ومعلومات الارتفاع، وخدمات الطقس، وغير ذلك.

✅ جرّب بعض [نماذج التعليمات البرمجية للخرائط](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

يمكنك عرض الخرائط كلوحة فارغة، أو كطبقات، أو صور أقمار صناعية، أو صور أقمار صناعية مع طرق مرسومة فوقها، أو أنواع مختلفة من الخرائط بتدرجات الرمادي، أو خرائط بتضاريس مظللة لإظهار الارتفاع، أو خرائط بمنظور ليلي، أو خرائط عالية التباين. ويمكنك الحصول على تحديثات آنية على خرائطك عبر دمجها مع [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). يمكنك التحكم في سلوك خرائطك ومظهرها عن طريق تمكين عناصر تحكم متنوعة تسمح للخريطة بالتفاعل مع أحداث مثل القرص والسحب والنقر. وللتحكم في مظهر خريطتك، يمكنك إضافة طبقات تتضمن فقاعات وخطوطًا ومضلعات وخرائط حرارية وغير ذلك. ويعتمد نمط الخريطة الذي تطبقه على اختيارك لحزمة SDK.

يمكنك الوصول إلى واجهات Azure Maps API بالاستفادة من [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)أو [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)أو، إذا كنت تنشئ تطبيقًا للهاتف المحمول، من [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

في هذا الدرس، ستستخدم Web SDK لرسم خريطة وعرض مسار موقع GPS الخاص بمستشعرك.

## إنشاء مورد Azure Maps

خطوتك الأولى هي إنشاء حساب Azure Maps.

### المهمة - إنشاء مورد Azure Maps

1. نفّذ الأمر التالي من Terminal أو Command Prompt لإنشاء مورد Azure Maps في `gps-sensor` مجموعة الموارد:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    سينشئ هذا مورد Azure Maps باسم `gps-sensor`. والمستوى المستخدم هو `S1`، وهو مستوى مدفوع يتضمن مجموعة من الميزات، مع إتاحة عدد كبير من الاستدعاءات مجانًا.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. ستحتاج إلى مفتاح API لمورد الخرائط. استخدم الأمر التالي للحصول على هذا المفتاح:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    انسخ `PrimaryKey` القيمة.

## عرض خريطة على صفحة ويب

يمكنك الآن الانتقال إلى الخطوة التالية، وهي عرض خريطتك على صفحة ويب. سنستخدم `html` ملفًا واحدًا فقط لتطبيق الويب الصغير؛ لكن تذكر أنه في بيئة إنتاج أو بيئة عمل جماعي، من المرجح أن يتكون تطبيق الويب من أجزاء أكثر!

### المهمة - عرض خريطة على صفحة ويب

1. أنشئ ملفًا باسم index.html في مجلد ما على جهازك المحلي. أضف ترميز HTML لاحتواء خريطة:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    ستُحمّل الخريطة داخل `myMap` `div`. وتتيح بعض الأنماط لها أن تمتد على عرض الصفحة وارتفاعها.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. أسفل وسم الفتح `<head>` أضف ورقة أنماط خارجية للتحكم في عرض الخريطة، ونصًا برمجيًا خارجيًا من Web SDK لإدارة سلوكها:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    تحتوي ورقة الأنماط هذه على الإعدادات الخاصة بمظهر الخريطة، ويحتوي ملف النص البرمجي على تعليمات برمجية لتحميلها. وتُشبه إضافة هذه التعليمات البرمجية تضمين ملفات الترويسة في C++ أو استيراد وحدات Python.

1. أسفل هذا النص البرمجي، أضف كتلة نص برمجي لبدء تشغيل الخريطة.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    استبدل `<subscription_key>` بمفتاح API لحساب Azure Maps الخاص بك.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/ar/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 من الطرق الأفضل للعمل مع تطبيقات الويب محليًا تثبيت [http-server](https://www.npmjs.com/package/http-server). ستحتاج إلى [node.js](https://nodejs.org/) و [npm](https://www.npmjs.com/) تثبيتهما قبل استخدام هذه الأداة. بعد تثبيت هاتين الأداتين، يمكنك الانتقال إلى موقع `index.html` ملفك وكتابة `http-server`. سيفتح تطبيق الويب على خادم ويب محلي [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## تنسيق GeoJSON

بعد إعداد تطبيق الويب وعرض الخريطة فيه، ستحتاج إلى استخراج بيانات GPS من حساب التخزين وعرضها في طبقة من العلامات فوق الخريطة. وقبل أن نفعل ذلك، دعنا نلقِ نظرة على تنسيق [GeoJSON](https://wikipedia.org/wiki/GeoJSON) المطلوب بواسطة Azure Maps.

[GeoJSON](https://geojson.org/) هو مواصفة JSON مفتوحة قياسية ذات تنسيق خاص مصمم لمعالجة البيانات الجغرافية. يمكنك التعرف عليها من خلال اختبار بيانات نموذجية باستخدام [geojson.io](https://geojson.io)، وهي أيضًا أداة مفيدة لتصحيح أخطاء ملفات GeoJSON.

تبدو بيانات GeoJSON النموذجية كما يلي:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

ما يهم بوجه خاص هو طريقة تداخل البيانات في صورة `Feature` ضمن `FeatureCollection`. ويمكن العثور داخل هذا الكائن على `geometry` مع `coordinates` ما يشير إلى خطي العرض والطول.

✅ عند إنشاء GeoJSON، انتبه إلى ترتيب `latitude` و `longitude` في الكائن، وإلا فلن تظهر نقاطك في مواقعها الصحيحة! يتوقع GeoJSON أن تكون البيانات مرتبة على النحو التالي `lon,lat` للنقاط، وليس `lat,lon`.

`Geometry` يمكن أن تكون لها أنواع مختلفة، مثل نقطة مفردة أو مضلع. في هذا المثال، إنها نقطة بإحداثيين محددين: خط الطول وخط العرض.

✅ يدعم Azure Maps معيار GeoJSON بالإضافة إلى بعض [الميزات المحسّنة](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) بما في ذلك إمكانية رسم الدوائر والأشكال الهندسية الأخرى.

## رسم بيانات GPS على خريطة باستخدام GeoJSON

أنت الآن مستعد لاستهلاك البيانات من وحدة التخزين التي أنشأتها في الدرس السابق. وللتذكير، تُخزّن البيانات في عدد من الملفات في تخزين الكائنات الثنائية كبيرة الحجم، لذا ستحتاج إلى استرداد الملفات وتحليلها كي تتمكن Azure Maps من استخدام البيانات.

### المهمة - إعداد التخزين لإمكانية الوصول إليه من صفحة ويب

إذا أجريت طلبًا إلى وحدة التخزين لجلب البيانات، فقد تتفاجأ بظهور أخطاء في وحدة تحكم المتصفح. والسبب أنك بحاجة إلى تعيين أذونات [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) على وحدة التخزين هذه للسماح لتطبيقات الويب الخارجية بقراءة بياناتها.

> 🎓 يشير CORS إلى «مشاركة الموارد عبر الأصول المختلفة»، وعادةً ما يلزم تعيينه صراحةً في Azure لأسباب أمنية. فهو يمنع المواقع التي لا تتوقعها من الوصول إلى بياناتك.

1. شغّل الأمر التالي لتمكين CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    استبدل `<storage_name>` باسم حساب التخزين الخاص بك. واستبدل `<key1>` بمفتاح حساب التخزين الخاص بك.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### مهمة - تحميل بيانات GPS من وحدة التخزين

1. استبدل المحتويات بالكامل في `init` دالة بالتعليمات البرمجية التالية:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    استبدل `<storage_name>` باسم حساب التخزين الخاص بك. واستبدل `<subscription_key>` بمفتاح API لحساب Azure Maps الخاص بك.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. أضف دالة `loadJSON` إلى كتلة البرنامج النصي، أسفل دالة `init` :

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    يستدعي إجراء الجلب هذه الدالة لتحليل بيانات JSON وتحويلها إلى إحداثيات خطوط الطول والعرض بصيغة geoJSON.
    بعد تحليل البيانات، تُدرج ضمن geoJSON `Feature`. وستتم تهيئة الخريطة، وستظهر فقاعات صغيرة على امتداد المسار الذي ترسمه بياناتك:

1. حمّل صفحة HTML في المتصفح. ستُحمّل الخريطة، ثم جميع بيانات GPS من وحدة التخزين، وستعرضها على الخريطة.

    ![خريطة لمتنزه سانت إدوارد الحكومي قرب سياتل، تعرض دوائر مسارًا حول حافة المتنزه](../../../../../translated_images/ar/map-path.896832e72dc696ff.webp)

> 💁 يمكنك العثور على هذه التعليمات البرمجية في مجلد [التعليمات البرمجية](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 تحدٍّ

من الجميل عرض البيانات الثابتة على الخريطة كعلامات. هل يمكنك تحسين تطبيق الويب هذا لإضافة حركة متحركة وإظهار مسار العلامات بمرور الوقت، باستخدام ملفات JSON ذات الطوابع الزمنية؟ إليك [بعض الأمثلة](https://azuremapscodesamples.azurewebsites.net/) على استخدام الحركة المتحركة في الخرائط.

## اختبار ما بعد المحاضرة

[اختبار ما بعد المحاضرة](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## المراجعة والدراسة الذاتية

تُعد Azure Maps مفيدة بشكل خاص للعمل مع أجهزة إنترنت الأشياء.

* ابحث عن بعض الاستخدامات في [وثائق Azure Maps على Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* عمّق معرفتك بإنشاء الخرائط ونقاط الطريق من خلال [وحدة التعلّم الذاتي «إنشاء أول تطبيق للعثور على المسارات باستخدام Azure Maps» على Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## الواجب

[انشر تطبيقك](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->