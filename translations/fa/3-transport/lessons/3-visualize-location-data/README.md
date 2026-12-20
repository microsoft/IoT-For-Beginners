# بصری‌سازی داده‌های مکانی

![نمایی کلی از این درس به‌صورت طرح‌نوشته](../../../../../translated_images/fa/lesson-13.a259db1485021be7.webp)

> طرح‌نوشته از [Nitya Narasimhan](https://github.com/nitya). برای دیدن نسخهٔ بزرگ‌تر، روی تصویر کلیک کنید.

این ویدیو نمایی کلی از Azure Maps با IoT ارائه می‌دهد؛ سرویسی که در این درس به آن می‌پردازیم.

[![Azure Maps - پلتفرم مکان‌یابی سازمانی Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 برای تماشای ویدیو، روی تصویر بالا کلیک کنید

## آزمون پیش از درس

[آزمون پیش از درس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## مقدمه

در درس قبل یاد گرفتید چگونه با استفاده از کدی بدون سرور، داده‌های GPS را از حسگرهایتان دریافت کنید و در یک کانتینر ذخیره‌سازی در فضای ابری ذخیره کنید. حالا خواهید دید چگونه این نقاط را روی نقشه‌ای در Azure بصری‌سازی کنید. یاد می‌گیرید چگونه نقشه‌ای در یک صفحهٔ وب ایجاد کنید، با قالب دادهٔ GeoJSON آشنا شوید و از آن برای ترسیم همهٔ نقاط GPS ثبت‌شده روی نقشه‌تان استفاده کنید.

در این درس به این موارد می‌پردازیم:

* [بصری‌سازی داده چیست؟](#what-is-data-visualization)
* [سرویس‌های نقشه](#map-services)
* [ایجاد یک منبع Azure Maps](#create-an-azure-maps-resource)
* [نمایش نقشه در صفحهٔ وب](#show-a-map-on-a-web-page)
* [قالب GeoJSON](#the-geojson-format)
* [ترسیم داده‌های GPS روی نقشه با استفاده از GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 این درس شامل مقدار کمی HTML و JavaScript است. اگر مایلید دربارهٔ توسعهٔ وب با HTML و JavaScript بیشتر یاد بگیرید، به این دوره سر بزنید: [توسعهٔ وب برای مبتدیان](https://github.com/microsoft/Web-Dev-For-Beginners).

## بصری‌سازی داده چیست؟

بصری‌سازی داده، همان‌طور که از نامش پیداست، یعنی نمایش بصری داده‌ها به شیوه‌هایی که درک آن‌ها را برای انسان آسان‌تر می‌کند. این کار معمولاً با نمودارها و گراف‌ها همراه است، اما هر شیوهٔ تصویریِ نمایش داده را در بر می‌گیرد که نه‌تنها به انسان‌ها کمک می‌کند داده‌ها را بهتر درک کنند، بلکه به آن‌ها در تصمیم‌گیری نیز کمک می‌کند.

برای نمونه‌ای ساده، در پروژهٔ مزرعه میزان رطوبت خاک را ثبت کردید. جدولی از داده‌های رطوبت خاک که در هر ساعت از ۱ ژوئن ۲۰۲۱ ثبت شده باشد، می‌تواند چیزی شبیه این باشد:

| تاریخ             | مقدار ثبت‌شده |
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

درک این داده‌ها برای انسان می‌تواند دشوار باشد. دیواری از اعداد است که معنای روشنی ندارند. برای شروع بصری‌سازی این داده‌ها، می‌توان آن‌ها را در نمودار خطی ترسیم کرد:

![نمودار خطی داده‌های بالا](../../../../../translated_images/fa/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

می‌توان این نمودار را با افزودن خطی برای نشان‌دادن زمان روشن‌شدن سامانهٔ آبیاری خودکار، در مقدار رطوبت خاک ۴۵۰، بهتر کرد:

![نمودار خطی رطوبت خاک با خطی در مقدار ۴۵۰](../../../../../translated_images/fa/chart-soil-moisture-relay.fbb391236d34a64d.webp)

این نمودار به‌سرعت نشان می‌دهد که نه‌تنها میزان رطوبت خاک چقدر بوده، بلکه سامانهٔ آبیاری در چه نقاطی روشن شده است.

نمودارها تنها ابزار بصری‌سازی داده نیستند. دستگاه‌های IoT که وضعیت آب‌وهوا را ردیابی می‌کنند، می‌توانند برنامه‌های وب یا موبایلی داشته باشند که شرایط آب‌وهوا را با نمادها نمایش می‌دهند؛ مثلاً نماد ابر برای روزهای ابری، ابر بارانی برای روزهای بارانی و مانند آن. روش‌های بصری‌سازی داده بسیار متنوع‌اند؛ بعضی جدی و بعضی سرگرم‌کننده.

✅ به روش‌هایی فکر کنید که تاکنون داده‌ها را به‌صورت بصری دیده‌اید. کدام روش‌ها واضح‌تر بودند و کمک کردند سریع‌تر تصمیم بگیرید؟

بهترین بصری‌سازی‌ها به انسان‌ها امکان می‌دهند سریع تصمیم بگیرند. برای مثال، پردازش دیواری از نشانگرها که انواع مقادیر ماشین‌آلات صنعتی را نمایش می‌دهند دشوار است، اما چراغ قرمز چشمک‌زن هنگام بروز مشکل به انسان امکان تصمیم‌گیری می‌دهد. گاهی بهترین بصری‌سازی، چراغی چشمک‌زن است!

هنگام کار با داده‌های GPS، واضح‌ترین روش بصری‌سازی می‌تواند ترسیم داده‌ها روی نقشه باشد. برای نمونه، نقشه‌ای که کامیون‌های تحویل را نشان می‌دهد می‌تواند به کارکنان یک کارخانهٔ پردازش کمک کند بفهمند کامیون‌ها چه زمانی می‌رسند. اگر این نقشه چیزی بیش از تصویر کامیون‌ها در مکان فعلی‌شان نشان دهد و نمایی از محتویات کامیون‌ها هم ارائه کند، کارکنان کارخانه می‌توانند متناسب با آن برنامه‌ریزی کنند؛ اگر کامیونی یخچال‌دار را در نزدیکی ببینند، می‌دانند باید در یخچال جا آماده کنند.

## سرویس‌های نقشه

کار با نقشه‌ها جالب است و گزینه‌های زیادی برای انتخاب وجود دارد؛ مانند Bing Maps، Leaflet، Open Street Maps و Google Maps. در این درس با [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) و نحوهٔ نمایش داده‌های GPS به کمک آن آشنا می‌شوید.

![نشان‌وارهٔ Azure Maps](../../../../../translated_images/fa/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps «مجموعه‌ای از سرویس‌های مکانی و SDKهاست که با استفاده از داده‌های نقشهٔ به‌روز، زمینهٔ جغرافیایی را برای برنامه‌های وب و موبایل فراهم می‌کند.» ابزارهایی در اختیار توسعه‌دهندگان قرار می‌گیرد تا نقشه‌های زیبا و تعاملی بسازند که می‌توانند مسیرهای پیشنهادی با توجه به ترافیک ارائه دهند، دربارهٔ رویدادهای ترافیکی اطلاعات بدهند، ناوبری داخل ساختمان، قابلیت‌های جست‌وجو، اطلاعات ارتفاع، سرویس‌های آب‌وهوا و موارد دیگری فراهم کنند.

✅ چند نمونه از [کدهای نمونهٔ نقشه](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

می‌توانید نقشه‌ها را به‌صورت بوم خالی، کاشی‌ها، تصاویر ماهواره‌ای، تصاویر ماهواره‌ای با جاده‌های روی آن‌ها، انواع نقشه‌های خاکستری، نقشه‌های دارای سایه‌روشن برای نمایش ارتفاع، نقشه‌های نمای شب و نقشه‌هایی با کنتراست بالا نمایش دهید. با ادغام نقشه‌هایتان با [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)، می‌توانید به‌روزرسانی‌های هم‌زمان دریافت کنید. با فعال‌کردن کنترل‌های گوناگون می‌توانید رفتار و ظاهر نقشه‌هایتان را تنظیم کنید تا به رویدادهایی مانند نیشگون‌گرفتن، کشیدن و کلیک واکنش نشان دهند. برای کنترل ظاهر نقشه‌تان می‌توانید لایه‌هایی شامل حباب‌ها، خط‌ها، چندضلعی‌ها، نقشه‌های حرارتی و موارد دیگر اضافه کنید. انتخاب سبک نقشه‌ای که پیاده‌سازی می‌کنید به SDK انتخابی شما بستگی دارد.

می‌توانید با استفاده از [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)به APIهای Azure Maps دسترسی پیدا کنید، یا از [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)آن استفاده کنید؛ و اگر در حال ساخت برنامهٔ موبایل هستید، از [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

در این درس از Web SDK برای ترسیم نقشه و نمایش مسیر مکان GPS حسگرتان استفاده می‌کنید.

## ایجاد یک منبع Azure Maps

نخستین گام، ایجاد حساب Azure Maps است.

### وظیفه - ایجاد یک منبع Azure Maps

1. برای ایجاد یک منبع Azure Maps در `gps-sensor` گروه منابعتان، دستور زیر را در Terminal یا Command Prompt اجرا کنید:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    با این کار منبعی به نام `gps-sensor`برای Azure Maps ایجاد می‌شود. ردهٔ مورد استفاده `S1`است؛ رده‌ای پولی که طیف گسترده‌ای از قابلیت‌ها را شامل می‌شود، اما تعداد قابل‌توجهی فراخوانی رایگان دارد.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. برای منبع نقشه به یک کلید API نیاز دارید. برای دریافت این کلید از دستور زیر استفاده کنید:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    از مقدار `PrimaryKey` یک نسخه بردارید.

## نمایش نقشه در صفحهٔ وب

حالا می‌توانید گام بعدی را بردارید و نقشه‌تان را در یک صفحهٔ وب نمایش دهید. فقط از یک `html` فایل برای برنامهٔ وب کوچک‌تان استفاده می‌کنیم؛ به خاطر داشته باشید که در محیط عملیاتی یا تیمی، برنامهٔ وب شما به‌احتمال زیاد اجزای بیشتری خواهد داشت!

### وظیفه - نمایش نقشه در صفحهٔ وب

1. فایلی با نام index.html در پوشه‌ای در رایانهٔ محلی‌تان ایجاد کنید. نشانه‌گذاری HTML را برای نگهداری نقشه به آن اضافه کنید:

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

    نقشه در `myMap` `div`بارگذاری می‌شود. چند سبک باعث می‌شود سراسر عرض و ارتفاع صفحه را بپوشاند.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. زیر تگ آغازین `<head>` یک شیوه‌نامهٔ خارجی برای کنترل نمایش نقشه و یک اسکریپت خارجی از Web SDK برای مدیریت رفتار آن اضافه کنید:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    این شیوه‌نامه شامل تنظیمات ظاهر نقشه است و فایل اسکریپت کدی برای بارگذاری نقشه دارد. افزودن این کد شبیه افزودن فایل‌های سرآیند C++ یا واردکردن ماژول‌های Python است.

1. زیر آن اسکریپت، یک بلوک اسکریپت برای راه‌اندازی نقشه اضافه کنید.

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

    جایگزین کنید `<subscription_key>` را با کلید API حساب Azure Maps خود.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/fa/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 روش بهتری برای کار با برنامه‌های وب به‌صورت محلی، نصب [http-server](https://www.npmjs.com/package/http-server)است. پیش از استفاده از این ابزار به [node.js](https://nodejs.org/) و [npm](https://www.npmjs.com/) نیاز دارید که نصب شده باشند. پس از نصب این ابزارها، می‌توانید به محل `index.html` بروید و این دستور را تایپ کنید `http-server`. برنامهٔ وب روی یک وب‌سرور محلی باز می‌شود [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## قالب GeoJSON

حالا که برنامهٔ وب‌تان آماده است و نقشه را نمایش می‌دهد، باید داده‌های GPS را از حساب ذخیره‌سازی‌تان استخراج کنید و آن‌ها را به‌صورت لایه‌ای از نشانگرها روی نقشه نمایش دهید. پیش از انجام این کار، نگاهی به قالب [GeoJSON](https://wikipedia.org/wiki/GeoJSON) می‌اندازیم که Azure Maps به آن نیاز دارد.

[GeoJSON](https://geojson.org/) یک مشخصهٔ JSON با استانداردی باز و قالب‌بندی ویژه برای مدیریت داده‌های مختص مکان است. می‌توانید با آزمایش داده‌های نمونه در [geojson.io](https://geojson.io)با آن آشنا شوید؛ این ابزار برای اشکال‌زدایی فایل‌های GeoJSON نیز مفید است.

نمونه‌ای از داده‌های GeoJSON به این شکل است:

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

نحوهٔ تودرتوبودن داده‌ها به‌صورت یک `Feature` درون یک `FeatureCollection`از اهمیت ویژه‌ای برخوردار است. درون آن شیء می‌توان `geometry` را همراه با `coordinates` یافت که طول و عرض جغرافیایی را نشان می‌دهد.

✅ هنگام ساخت GeoJSON، به ترتیب `latitude` و `longitude` در شیء توجه کنید؛ وگرنه نقاط در مکان درست نمایش داده نمی‌شوند! GeoJSON انتظار دارد ترتیب داده‌ها برای نقاط `lon,lat` باشد، نه `lat,lon`.

`Geometry` می‌تواند انواع مختلفی داشته باشد؛ مثلاً یک نقطهٔ منفرد یا یک چندضلعی. در این مثال، یک نقطه با دو مختصات مشخص‌شده داریم: طول جغرافیایی و عرض جغرافیایی.

✅ Azure Maps از GeoJSON استاندارد و همچنین برخی [قابلیت‌های پیشرفته](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) از جمله امکان ترسیم دایره‌ها و شکل‌های هندسی دیگر پشتیبانی می‌کند.

## ترسیم داده‌های GPS روی نقشه با استفاده از GeoJSON

حالا آماده‌اید داده‌ها را از فضای ذخیره‌سازی‌ای که در درس قبل ساختید دریافت کنید. یادآوری می‌کنیم که داده‌ها به‌شکل تعدادی فایل در ذخیره‌سازی blob نگهداری می‌شوند؛ بنابراین باید فایل‌ها را دریافت و تجزیه کنید تا Azure Maps بتواند از داده‌ها استفاده کند.

### وظیفه - پیکربندی فضای ذخیره‌سازی برای دسترسی از صفحهٔ وب

اگر برای دریافت داده‌ها از فضای ذخیره‌سازی خود درخواستی ارسال کنید، ممکن است با دیدن خطاهایی در کنسول مرورگرتان غافلگیر شوید. دلیلش این است که باید مجوزهای [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) را در این فضای ذخیره‌سازی تنظیم کنید تا برنامه‌های وب خارجی بتوانند داده‌های آن را بخوانند.

> 🎓 CORS مخفف «اشتراک‌گذاری منابع بین‌مبدأ» است و معمولاً به دلایل امنیتی باید صریحاً در Azure تنظیم شود. این کار مانع دسترسی سایت‌هایی می‌شود که انتظار ندارید به داده‌هایتان دسترسی پیدا کنند.

1. برای فعال کردن CORS، دستور زیر را اجرا کنید:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    جایگزین کنید `<storage_name>` را با نام حساب فضای ذخیره‌سازی خود. جایگزین کنید `<key1>` را با کلید حساب فضای ذخیره‌سازی خود.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### وظیفه - بارگیری داده‌های GPS از فضای ذخیره‌سازی

1. محتوای کامل تابع `init` را با کد زیر جایگزین کنید:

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

    جایگزین کنید `<storage_name>` را با نام حساب فضای ذخیره‌سازی خود. جایگزین کنید `<subscription_key>` را با کلید API حساب Azure Maps خود.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. تابع `loadJSON` را به بلوک اسکریپت خود، پایین‌تر از تابع `init` اضافه کنید:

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

    این تابع توسط روال دریافت فراخوانی می‌شود تا داده‌های JSON را تجزیه کند و آن‌ها را به مختصات طول و عرض جغرافیایی در قالب geoJSON تبدیل کند.
    پس از تجزیه، داده‌ها به‌عنوان بخشی از یک `Feature`. مقداردهی می‌شوند. نقشه مقداردهی اولیه می‌شود و حباب‌های کوچکی در امتداد مسیری که داده‌هایتان ترسیم می‌کنند ظاهر می‌شوند:

1. صفحه HTML را در مرورگرتان بارگیری کنید. نقشه بارگیری می‌شود، سپس همه داده‌های GPS از فضای ذخیره‌سازی بارگیری و روی نقشه ترسیم می‌شوند.

    ![نقشه‌ای از پارک ایالتی سنت ادوارد در نزدیکی سیاتل، با دایره‌هایی که مسیری را در امتداد لبه پارک نشان می‌دهند](../../../../../translated_images/fa/map-path.896832e72dc696ff.webp)

> 💁 می‌توانید این کد را در پوشهٔ [کد](../../../../../3-transport/lessons/3-visualize-location-data/code) پیدا کنید.

---

## 🚀 چالش

نمایش داده‌های ایستا روی نقشه به شکل نشانگرها خوب است. آیا می‌توانید این برنامهٔ وب را بهبود دهید تا با استفاده از فایل‌های JSON زمان‌دار، پویانمایی اضافه کند و مسیر نشانگرها را در گذر زمان نمایش دهد؟ در اینجا [چند نمونه](https://azuremapscodesamples.azurewebsites.net/) از استفاده از پویانمایی در نقشه‌ها آمده است.

## آزمون پس از درس

[آزمون پس از درس](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## مرور و مطالعهٔ بیشتر

Azure Maps به‌ویژه برای کار با دستگاه‌های IoT مفید است.

* برخی از کاربردهای آن را در [مستندات Azure Maps در Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* دانش خود را دربارهٔ نقشه‌سازی و نقاط مسیر با [ماژول آموزشی خودآموز ساخت نخستین برنامهٔ مسیریابی با Azure Maps در Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## تکلیف

[برنامه‌تان را مستقر کنید](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->