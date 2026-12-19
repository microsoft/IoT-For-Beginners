# مقام کے ڈیٹا کو بصری شکل میں دکھائیں

![اس سبق کا خاکہ جاتی جائزہ](../../../../../translated_images/ur/lesson-13.a259db1485021be7.webp)

> خاکہ از [نیتیا نارائنن](https://github.com/nitya)۔ بڑے ورژن کے لیے تصویر پر کلک کریں۔

یہ ویڈیو Azure Maps اور IoT کا جائزہ پیش کرتی ہے، ایسی سروس جس کا اس سبق میں احاطہ کیا جائے گا۔

[![Azure Maps — Microsoft Azure کا انٹرپرائز لوکیشن پلیٹ فارم](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 ویڈیو دیکھنے کے لیے اوپر دی گئی تصویر پر کلک کریں

## سبق سے پہلے کا کوئز

[سبق سے پہلے کا کوئز](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## تعارف

گزشتہ سبق میں آپ نے سیکھا کہ سرور لیس کوڈ کا استعمال کرتے ہوئے اپنے سینسرز سے GPS ڈیٹا حاصل کرکے اسے کلاؤڈ میں ایک اسٹوریج کنٹینر میں کیسے محفوظ کیا جائے۔ اب آپ جانیں گے کہ Azure کے نقشے پر ان مقامات کو بصری شکل میں کیسے دکھایا جائے۔ آپ سیکھیں گے کہ ویب صفحے پر نقشہ کیسے بنایا جائے، GeoJSON ڈیٹا فارمیٹ کیا ہے اور نقشے پر جمع کیے گئے تمام GPS مقامات دکھانے کے لیے اسے کیسے استعمال کیا جائے۔

اس سبق میں ہم ان موضوعات کا احاطہ کریں گے:

* [ڈیٹا کی بصری نمائندگی کیا ہے](#what-is-data-visualization)
* [نقشہ جاتی سروسز](#map-services)
* [Azure Maps کا ریسورس بنائیں](#create-an-azure-maps-resource)
* [ویب صفحے پر نقشہ دکھائیں](#show-a-map-on-a-web-page)
* [GeoJSON فارمیٹ](#the-geojson-format)
* [GeoJSON کا استعمال کرتے ہوئے نقشے پر GPS ڈیٹا دکھائیں](#plot-gps-data-on-a-map-using-geojson)

> 💁 اس سبق میں تھوڑی سی HTML اور JavaScript شامل ہوگی۔ اگر آپ HTML اور JavaScript کے ذریعے ویب ڈیولپمنٹ کے بارے میں مزید جاننا چاہتے ہیں تو یہ دیکھیں [ابتدائی افراد کے لیے ویب ڈیولپمنٹ](https://github.com/microsoft/Web-Dev-For-Beginners).

## ڈیٹا کی بصری نمائندگی کیا ہے

نام سے ظاہر ہے کہ ڈیٹا کی بصری نمائندگی سے مراد ڈیٹا کو اس انداز میں دکھانا ہے کہ انسان اسے زیادہ آسانی سے سمجھ سکیں۔ عموماً اس کا تعلق چارٹس اور گراف سے ہوتا ہے، لیکن ڈیٹا کو تصویری شکل میں پیش کرنے کا کوئی بھی طریقہ اس میں شامل ہے، جس سے انسان نہ صرف ڈیٹا کو بہتر سمجھ سکیں بلکہ فیصلے بھی کر سکیں۔

ایک سادہ مثال کے طور پر، فارم کے پچھلے پروجیکٹ میں آپ نے مٹی کی نمی کی پیمائشیں حاصل کی تھیں۔ یکم جون 2021 کو ہر گھنٹے ریکارڈ کیے گئے مٹی کی نمی کے ڈیٹا کی ایک جدول کچھ اس طرح ہو سکتی ہے:

| تاریخ             | پیمائش |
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

انسان کے لیے اس ڈیٹا کو سمجھنا مشکل ہو سکتا ہے۔ یہ اعداد کی ایک ایسی دیوار ہے جس کا کوئی مطلب واضح نہیں۔ اس ڈیٹا کو بصری شکل میں دکھانے کے پہلے قدم کے طور پر، اسے ایک خطی چارٹ پر دکھایا جا سکتا ہے:

![اوپر دیے گئے ڈیٹا کا خطی چارٹ](../../../../../translated_images/ur/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

مٹی کی نمی کی 450 کی پیمائش پر خودکار آبپاشی کا نظام کب چالو ہوا، یہ دکھانے کے لیے ایک لکیر شامل کرکے اسے مزید بہتر بنایا جا سکتا ہے:

![مٹی کی نمی کا خطی چارٹ، جس میں 450 پر ایک لکیر ہے](../../../../../translated_images/ur/chart-soil-moisture-relay.fbb391236d34a64d.webp)

یہ چارٹ فوری طور پر دکھاتا ہے کہ مٹی میں نمی کی سطح کیا تھی اور آبپاشی کا نظام کن مقامات پر چالو ہوا۔

ڈیٹا کو بصری شکل میں دکھانے کا واحد ذریعہ چارٹس نہیں ہیں۔ موسم کی نگرانی کرنے والے IoT آلات میں ایسی ویب یا موبائل ایپس ہو سکتی ہیں جو موسم کی صورتِ حال کو علامتوں کے ذریعے دکھاتی ہیں، مثلاً ابر آلود دنوں کے لیے بادل اور بارش والے دنوں کے لیے بارش والا بادل۔ ڈیٹا کو بصری شکل میں دکھانے کے بہت سے طریقے ہیں؛ کچھ سنجیدہ اور کچھ تفریحی۔

✅ ڈیٹا کو بصری شکل میں دکھانے کے ان طریقوں کے بارے میں سوچیں جو آپ نے دیکھے ہیں۔ کون سے طریقے سب سے زیادہ واضح تھے اور آپ کو تیزی سے فیصلے کرنے میں مدد دیتے تھے؟

بہترین بصری نمائندگی انسانوں کو تیزی سے فیصلے کرنے میں مدد دیتی ہے۔ مثال کے طور پر، صنعتی مشینری کی ہر طرح کی پیمائشیں دکھانے والے گیجوں کی ایک قطار کو سمجھنا مشکل ہوتا ہے، لیکن خرابی کی صورت میں جلنے والی سرخ بتی انسان کو فیصلہ کرنے میں مدد دیتی ہے۔ بعض اوقات بہترین بصری نمائندگی ایک چمکتی ہوئی بتی ہوتی ہے!

GPS ڈیٹا کے ساتھ کام کرتے وقت، اسے نقشے پر دکھانا سب سے واضح بصری نمائندگی ہو سکتی ہے۔ مثال کے طور پر، ترسیلی ٹرکوں کا نقشہ کسی پروسیسنگ پلانٹ کے کارکنوں کو یہ دیکھنے میں مدد دے سکتا ہے کہ ٹرک کب پہنچیں گے۔ اگر یہ نقشہ صرف ٹرکوں کے موجودہ مقامات کی تصاویر ہی نہ دکھائے بلکہ ٹرک کے سامان کا بھی اندازہ دے، تو پلانٹ کے کارکن اسی کے مطابق منصوبہ بندی کر سکتے ہیں—اگر انہیں قریب ایک ریفریجریٹڈ ٹرک نظر آئے تو وہ فریج میں جگہ تیار رکھ سکتے ہیں۔

## نقشہ جاتی سروسز

نقشوں کے ساتھ کام کرنا ایک دلچسپ مشق ہے، اور منتخب کرنے کے لیے بہت سے نقشے دستیاب ہیں، جیسے Bing Maps، Leaflet، Open Street Maps اور Google Maps۔ اس سبق میں آپ جانیں گے [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) اور یہ کہ اس سے آپ کا GPS ڈیٹا کیسے دکھایا جا سکتا ہے۔

![Azure Maps کا لوگو](../../../../../translated_images/ur/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps، "جغرافیائی محلِ وقوع کی سروسز اور SDKs کا ایک مجموعہ ہے جو ویب اور موبائل ایپلی کیشنز کو جغرافیائی سیاق و سباق فراہم کرنے کے لیے تازہ نقشہ جاتی ڈیٹا استعمال کرتا ہے۔" ڈیولپرز کو خوبصورت اور انٹرایکٹو نقشے بنانے کے لیے ٹولز فراہم کیے جاتے ہیں، جو تجویز کردہ ٹریفک راستے دکھانے، ٹریفک کے واقعات کی معلومات دینے، اندرونی راستہ دکھانے، تلاش کی سہولتیں، بلندی کی معلومات، موسمی سروسز اور بہت کچھ فراہم کر سکتے ہیں۔

✅ نقشہ سازی کے کچھ [کوڈ کے نمونوں](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

آپ نقشوں کو خالی کینوس، ٹائلز، سیٹلائٹ تصاویر، سڑکوں کے نقش والے سیٹلائٹ مناظر، مختلف قسم کے سرمئی رنگ کے نقشوں، بلندی دکھانے والے سایہ دار نقشوں، رات کے مناظر والے نقشوں اور زیادہ تضاد والے نقشوں کی صورت میں دکھا سکتے ہیں۔ نقشوں کو [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)کے ساتھ مربوط کرکے ان پر تازہ ترین تبدیلیاں حاصل کر سکتے ہیں۔ نقشے کو مختلف کنٹرولز کے ذریعے اس طرح ترتیب دیا جا سکتا ہے کہ وہ چٹکی، گھسیٹنے اور کلک کرنے جیسے واقعات پر ردعمل دے۔ نقشے کی ظاہری شکل پر قابو پانے کے لیے آپ تہیں شامل کر سکتے ہیں، جن میں بلبلے، لکیریں، کثیرالاضلاع، ہیٹ میپس اور بہت کچھ شامل ہے۔ آپ کس طرز کا نقشہ بناتے ہیں، اس کا انحصار آپ کے منتخب کردہ SDK پر ہے۔

آپ Azure Maps APIs تک رسائی اس کے [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)، اس کے [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)یا، اگر آپ موبائل ایپ بنا رہے ہیں، تو اس کے [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

کے ذریعے حاصل کر سکتے ہیں۔ اس سبق میں آپ ویب SDK استعمال کرکے نقشہ بنائیں گے اور اپنے سینسر کے GPS مقام کے راستے کو دکھائیں گے۔

## Azure Maps کا ریسورس بنائیں

آپ کا پہلا قدم Azure Maps اکاؤنٹ بنانا ہے۔

### کام — Azure Maps کا ریسورس بنائیں

1. اپنے `gps-sensor` ریسورس گروپ میں Azure Maps ریسورس بنانے کے لیے اپنے ٹرمینل یا کمانڈ پرامپٹ میں درج ذیل کمانڈ چلائیں:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    اس سے `gps-sensor`نام کا Azure Maps ریسورس بنے گا۔ استعمال ہونے والا ٹئیر `S1`ہے، جو ایک بامعاوضہ ٹئیر ہے اور بہت سی خصوصیات کے ساتھ مفت کالز کی خاطر خواہ تعداد بھی فراہم کرتا ہے۔

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. نقشہ جاتی ریسورس کے لیے آپ کو ایک API key درکار ہوگی۔ یہ key حاصل کرنے کے لیے درج ذیل کمانڈ استعمال کریں:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    اس کی `PrimaryKey` قدر کی ایک نقل محفوظ کر لیں۔

## ویب صفحے پر نقشہ دکھائیں

اب آپ اگلا قدم اٹھا سکتے ہیں، یعنی نقشے کو ویب صفحے پر دکھانا۔ ہم آپ کی چھوٹی ویب ایپ کے لیے صرف ایک `html` استعمال کریں گے؛ ذہن میں رکھیں کہ پروڈکشن یا ٹیم کے ماحول میں آپ کی ویب ایپ میں غالباً مزید کئی اجزا ہوں گے!

### کام — ویب صفحے پر نقشہ دکھائیں

1. اپنے مقامی کمپیوٹر پر کہیں ایک فولڈر میں index.html نام کی فائل بنائیں۔ نقشہ رکھنے کے لیے HTML مارک اپ شامل کریں:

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

    نقشہ `myMap` `div`میں لوڈ ہوگا۔ چند اسٹائلز اسے صفحے کی پوری چوڑائی اور اونچائی میں پھیلا دیں گے۔

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. ابتدائی `<head>` ٹیگ کے بعد، نقشے کی ظاہری شکل کو قابو کرنے کے لیے ایک بیرونی اسٹائل شیٹ اور اس کے رویے کو سنبھالنے کے لیے Web SDK سے ایک بیرونی اسکرپٹ شامل کریں:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    اس اسٹائل شیٹ میں نقشے کی ظاہری شکل کی ترتیبات ہیں، اور اسکرپٹ فائل میں نقشہ لوڈ کرنے کا کوڈ ہے۔ یہ کوڈ شامل کرنا C++ ہیڈر فائلیں شامل کرنے یا Python ماڈیولز درآمد کرنے جیسا ہے۔

1. اس اسکرپٹ کے بعد، نقشہ شروع کرنے کے لیے ایک اسکرپٹ بلاک شامل کریں۔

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

    کو بدل کر `<subscription_key>` اپنے Azure Maps اکاؤنٹ کی API key درج کریں۔

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/ur/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 مقامی طور پر ویب ایپس کے ساتھ کام کرنے کا ایک بہتر طریقہ یہ ہے کہ [http-server](https://www.npmjs.com/package/http-server)انسٹال کریں۔ اس ٹول کو استعمال کرنے سے پہلے آپ کے پاس [node.js](https://nodejs.org/) اور [npm](https://www.npmjs.com/) انسٹال ہونا چاہیے۔ یہ ٹولز انسٹال کرنے کے بعد، آپ اپنی `index.html` فائل کے مقام پر جا کر یہ لکھ سکتے ہیں `http-server`۔ ویب ایپ ایک مقامی ویب سرور پر کھل جائے گی [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON فارمیٹ

اب جب کہ آپ کی ویب ایپ تیار ہے اور اس میں نقشہ دکھائی دے رہا ہے، آپ کو اپنے اسٹوریج اکاؤنٹ سے GPS ڈیٹا نکال کر نقشے کے اوپر نشانات کی ایک تہہ میں دکھانا ہوگا۔ ایسا کرنے سے پہلے، آئیے [GeoJSON](https://wikipedia.org/wiki/GeoJSON) فارمیٹ دیکھتے ہیں، جو Azure Maps کے لیے ضروری ہے۔

[GeoJSON](https://geojson.org/) ایک کھلی معیاری JSON specification ہے جس کی خاص فارمیٹنگ جغرافیائی نوعیت کے ڈیٹا کو سنبھالنے کے لیے بنائی گئی ہے۔ آپ نمونے کے ڈیٹا کو [geojson.io](https://geojson.io)کے ذریعے آزما کر اس کے بارے میں جان سکتے ہیں؛ یہ GeoJSON فائلوں کی خرابی دور کرنے کے لیے بھی ایک مفید ٹول ہے۔

GeoJSON کے نمونے کا ڈیٹا کچھ اس طرح نظر آتا ہے:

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

خاص طور پر دلچسپ بات یہ ہے کہ ڈیٹا ایک `Feature` کے اندر `FeatureCollection`کے طور پر ترتیب وار رکھا گیا ہے۔ اس آبجیکٹ کے اندر `geometry` موجود ہے، جس میں `coordinates` عرض البلد اور طول البلد ظاہر ہوتے ہیں۔

✅ اپنا geoJSON بناتے وقت، آبجیکٹ میں ان کی ترتیب کا خیال رکھیں: `latitude` اور `longitude` ورنہ آپ کے نقاط درست جگہ پر ظاہر نہیں ہوں گے! GeoJSON نقاط کے لیے ڈیٹا اس ترتیب میں `lon,lat` ہونے کی توقع کرتا ہے، نہ کہ `lat,lon`.

`Geometry` کی مختلف اقسام ہو سکتی ہیں، مثلاً ایک واحد نقطہ یا کثیرالاضلاع۔ اس مثال میں دو محددات والا ایک نقطہ ہے: طول البلد اور عرض البلد۔

✅ Azure Maps معیاری GeoJSON کے علاوہ کچھ [اضافی خصوصیات](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) بھی سپورٹ کرتا ہے، جن میں دائرے اور دوسری جیومیٹریاں بنانے کی صلاحیت شامل ہے۔

## GeoJSON استعمال کرکے نقشے پر GPS ڈیٹا دکھائیں

اب آپ پچھلے سبق میں بنائے گئے اسٹوریج سے ڈیٹا حاصل کرنے کے لیے تیار ہیں۔ یاد رہے کہ یہ بلاپ اسٹوریج میں کئی فائلوں کی صورت میں محفوظ ہے، اس لیے آپ کو فائلیں حاصل کرکے ان کا تجزیہ کرنا ہوگا تاکہ Azure Maps اس ڈیٹا کو استعمال کر سکے۔

### کام — ویب صفحے سے رسائی کے لیے اسٹوریج ترتیب دیں

اگر آپ ڈیٹا حاصل کرنے کے لیے اپنے اسٹوریج سے رابطہ کرتے ہیں، تو براؤزر کے کنسول میں آنے والی غلطیاں دیکھ کر آپ کو حیرت ہو سکتی ہے۔ اس کی وجہ یہ ہے کہ آپ کو [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) کے لیے اس اسٹوریج پر اجازتیں مقرر کرنی ہوں گی تاکہ بیرونی ویب ایپس اس کا ڈیٹا پڑھ سکیں۔

> 🎓 CORS کا مطلب ہے ”کراس اوریجن ریسورس شیئرنگ“ اور عموماً سکیورٹی وجوہات کی بنا پر اسے Azure میں واضح طور پر مقرر کرنا ضروری ہوتا ہے۔ یہ ان سائٹس کو آپ کے ڈیٹا تک رسائی سے روکتا ہے جن کی آپ توقع نہیں کرتے۔

1. CORS فعال کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    کی جگہ `<storage_name>` اپنے اسٹوریج اکاؤنٹ کا نام لکھیں۔ کی جگہ `<key1>` اپنے اسٹوریج اکاؤنٹ کی کلید لکھیں۔

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### کام — اسٹوریج سے GPS ڈیٹا لوڈ کریں

1. پورے `init` فنکشن کے مواد کو درج ذیل کوڈ سے بدلیں:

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

    کی جگہ `<storage_name>` اپنے اسٹوریج اکاؤنٹ کا نام لکھیں۔ کی جگہ `<subscription_key>` اپنے Azure Maps اکاؤنٹ کی API کلید لکھیں۔

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. اپنے اسکرپٹ بلاک میں `loadJSON` فنکشن کے نیچے `init` فنکشن شامل کریں:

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

    یہ فنکشن fetch روٹین کے ذریعے JSON ڈیٹا کو پارس کرتا ہے اور اسے طول البلد اور عرض البلد کے نقاط کی صورت میں geoJSON کے طور پر پڑھنے کے قابل بناتا ہے۔
    پارس کرنے کے بعد، ڈیٹا کو geoJSON کے ایک حصے کے طور پر مقرر کیا جاتا ہے `Feature`۔ نقشہ شروع ہو جائے گا اور آپ کے ڈیٹا کے بنائے ہوئے راستے کے گرد چھوٹے بلبلے دکھائی دیں گے:

1. HTML صفحہ اپنے براؤزر میں کھولیں۔ یہ نقشہ لوڈ کرے گا، پھر اسٹوریج سے تمام GPS ڈیٹا لوڈ کرکے نقشے پر دکھائے گا۔

    ![سیئٹل کے قریب سینٹ ایڈورڈ اسٹیٹ پارک کا نقشہ، جس پر دائرے پارک کے کنارے کے گرد ایک راستہ دکھا رہے ہیں](../../../../../translated_images/ur/map-path.896832e72dc696ff.webp)

> 💁 آپ یہ کوڈ [کوڈ](../../../../../3-transport/lessons/3-visualize-location-data/code) فولڈر میں تلاش کر سکتے ہیں۔

---

## 🚀 چیلنج

نقشے پر جامد ڈیٹا کو مارکرز کی صورت میں دکھانا اچھا ہے۔ کیا آپ اس ویب ایپ کو بہتر بنا سکتے ہیں تاکہ اینیمیشن شامل ہو اور ٹائم اسٹیمپ والی json فائلوں کا استعمال کرتے ہوئے وقت کے ساتھ مارکرز کا راستہ دکھایا جا سکے؟ یہاں [چند مثالیں](https://azuremapscodesamples.azurewebsites.net/) نقشوں میں اینیمیشن استعمال کرنے کی دی گئی ہیں۔

## لیکچر کے بعد کا کوئز

[لیکچر کے بعد کا کوئز](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## جائزہ اور خود مطالعہ

Azure Maps خاص طور پر IoT آلات کے ساتھ کام کرنے کے لیے مفید ہے۔

* Microsoft Docs پر موجود [Azure Maps کی دستاویزات](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* نقشے بنانے اور وے پوائنٹس کے بارے میں اپنا علم [Microsoft Learn پر Azure Maps کے ساتھ اپنی پہلی راستہ تلاش کرنے والی ایپ بنانے کے خود رہنمائی والے تعلیمی ماڈیول](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## اسائنمنٹ

[اپنی ایپ تعینات کریں](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->