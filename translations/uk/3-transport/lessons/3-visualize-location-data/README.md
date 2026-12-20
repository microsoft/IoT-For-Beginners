# Візуалізація даних про місцезнаходження

![Огляд цього уроку у вигляді скетчноту](../../../../../translated_images/uk/lesson-13.a259db1485021be7.webp)

> Скетчноут від [Nitya Narasimhan](https://github.com/nitya). Натисніть зображення, щоб переглянути його у збільшеному розмірі.

У цьому відео наведено огляд Azure Maps з IoT — сервісу, який розглядатиметься в цьому уроці.

[![Azure Maps — корпоративна платформа геолокації Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Натисніть зображення вище, щоб переглянути відео

## Тест перед уроком

[Тест перед уроком](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Вступ

На попередньому уроці ви дізналися, як отримувати дані GPS із датчиків і зберігати їх у хмарі в контейнері сховища за допомогою безсерверного коду. Тепер ви дізнаєтеся, як візуалізувати ці точки на карті Azure. Ви навчитеся створювати карту на вебсторінці, дізнаєтеся про формат даних GeoJSON і про те, як використовувати його для нанесення на карту всіх зібраних точок GPS.

У цьому уроці ми розглянемо:

* [Що таке візуалізація даних](#what-is-data-visualization)
* [Картографічні сервіси](#map-services)
* [Створення ресурсу Azure Maps](#create-an-azure-maps-resource)
* [Відображення карти на вебсторінці](#show-a-map-on-a-web-page)
* [Формат GeoJSON](#the-geojson-format)
* [Нанесення даних GPS на карту за допомогою GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 У цьому уроці знадобиться трохи знань HTML і JavaScript. Щоб дізнатися більше про веброзробку з використанням HTML і JavaScript, перегляньте курс [Веброзробка для початківців](https://github.com/microsoft/Web-Dev-For-Beginners).

## Що таке візуалізація даних

Як випливає з назви, візуалізація даних — це представлення даних у спосіб, що полегшує їх розуміння людьми. Зазвичай її пов’язують із діаграмами та графіками, але це будь-яке наочне представлення даних, яке допомагає людям не лише краще їх розуміти, а й ухвалювати рішення.

Для простого прикладу згадайте проєкт із фермою: ви збирали дані про вологість ґрунту. Таблиця даних про вологість ґрунту, зібраних щогодини 1 червня 2021 року, могла б виглядати так:

| Дата             | Показник |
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

Людині може бути складно зрозуміти ці дані. Це просто набір чисел без жодного значення. Як перший крок до візуалізації цих даних їх можна відобразити на лінійній діаграмі:

![Лінійна діаграма наведених вище даних](../../../../../translated_images/uk/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Цю діаграму можна вдосконалити, додавши лінію, яка вказує, коли вмикалася автоматична система поливу — за показника вологості ґрунту 450:

![Лінійна діаграма вологості ґрунту з лінією на позначці 450](../../../../../translated_images/uk/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Ця діаграма одразу показує не лише рівень вологості ґрунту, а й моменти, коли вмикалася система поливу.

Діаграми — не єдиний інструмент візуалізації даних. IoT-пристрої для відстеження погоди можуть використовувати веб- або мобільні застосунки, у яких погодні умови візуалізуються за допомогою символів: наприклад, хмаринка позначає хмарні дні, а дощова хмара — дощові. Є безліч способів візуалізувати дані: від серйозних до розважальних.

✅ Подумайте, як ви бачили візуалізовані дані. Які способи були найзрозумілішими й допомагали найшвидше ухвалювати рішення?

Найкращі візуалізації допомагають людям швидко ухвалювати рішення. Наприклад, масив приладів із різноманітними показниками промислового обладнання важко опрацювати, тоді як миготливе червоне світло, що сигналізує про несправність, допомагає людині ухвалити рішення. Іноді найкраща візуалізація — це миготливе світло!

Під час роботи з даними GPS найзрозумілішим способом візуалізації може бути нанесення даних на карту. Наприклад, карта з вантажівками доставки допоможе працівникам переробного підприємства побачити, коли прибудуть вантажівки. Якщо на карті відображатимуться не лише зображення вантажівок у місцях їхнього перебування, а й інформація про їхній вантаж, працівники підприємства зможуть відповідно підготуватися: побачивши поблизу рефрижератор, вони знатимуть, що потрібно звільнити місце в холодильнику.

## Картографічні сервіси

Робота з картами — цікаве заняття, і є чимало варіантів на вибір, зокрема Bing Maps, Leaflet, Open Street Maps і Google Maps. У цьому уроці ви дізнаєтеся про [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) і про те, як за їх допомогою відображати дані GPS.

![Логотип Azure Maps](../../../../../translated_images/uk/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps — це «набір геопросторових служб і пакетів SDK, які використовують актуальні картографічні дані, щоб надавати географічний контекст веб- і мобільним застосункам». Розробникам доступні інструменти для створення привабливих інтерактивних карт, які можуть пропонувати оптимальні маршрути з урахуванням дорожнього руху, надавати інформацію про дорожні інциденти, підтримувати навігацію всередині будівель, пошук, показ висот, погодні служби тощо.

✅ Ознайомтеся з деякими [прикладами коду для карт](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Карти можна відображати як порожнє полотно, плитки, супутникові знімки, супутникові знімки з накладеними дорогами, різноманітні відтінки сірого, карти з рельєфним затіненням для показу висот, нічні карти та карти з високою контрастністю. Ви можете отримувати оновлення карт у реальному часі, інтегрувавши їх із [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Змінювати поведінку та вигляд карт можна за допомогою різних елементів керування, які дають змогу реагувати на такі події, як зведення або розведення пальців, перетягування та клацання. Щоб змінити вигляд карти, можна додати шари з колами, лініями, багатокутниками, тепловими картами тощо. Вибір стилю карти залежить від обраного пакета SDK.

Ви можете отримувати доступ до API Azure Maps за допомогою [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), а якщо створюєте мобільний застосунок — за допомогою [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

У цьому уроці ви скористаєтеся вебпакетом SDK, щоб намалювати карту й відобразити на ній маршрут, пройдений за GPS-даними вашого датчика.

## Створення ресурсу Azure Maps

Перший крок — створити обліковий запис Azure Maps.

### Завдання — створення ресурсу Azure Maps

1. Виконайте в терміналі або командному рядку наведену нижче команду, щоб створити ресурс Azure Maps у вашій `gps-sensor` групі ресурсів:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Ця команда створить ресурс Azure Maps під назвою `gps-sensor`. Використовується тарифний план `S1`, який є платним і надає низку функцій, але передбачає щедру кількість безкоштовних викликів.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Для ресурсу карт вам знадобиться ключ API. Щоб отримати його, скористайтеся наведеною нижче командою:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Скопіюйте `PrimaryKey` значення.

## Відображення карти на вебсторінці

Тепер можна перейти до наступного кроку — відобразити карту на вебсторінці. Ми використаємо лише один `html` файл для вашого невеликого вебзастосунку; майте на увазі, що у виробничому або командному середовищі ваш вебзастосунок, найімовірніше, матиме більше складових!

### Завдання — відображення карти на вебсторінці

1. Створіть файл із назвою index.html у папці на своєму комп’ютері. Додайте HTML-розмітку для відображення карти:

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

    Карта завантажиться в елементі `myMap` `div`. Кілька стилів дадуть змогу розтягнути його на всю ширину й висоту сторінки.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Після відкривального тегу `<head>` додайте зовнішню таблицю стилів для керування відображенням карти та зовнішній скрипт із Web SDK для керування її поведінкою:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Ця таблиця стилів містить налаштування вигляду карти, а файл скрипту — код для її завантаження. Додавання цього коду схоже на підключення заголовкових файлів C++ або імпорт модулів Python.

1. Після цього скрипту додайте блок скрипту, щоб запустити карту.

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

    Замініть `<subscription_key>` на ключ API свого облікового запису Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/uk/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Зручніший спосіб локальної роботи з вебзастосунками — встановити [http-server](https://www.npmjs.com/package/http-server). Вам знадобляться [node.js](https://nodejs.org/) і [npm](https://www.npmjs.com/) , встановлені перед використанням цього інструмента. Після встановлення цих засобів перейдіть до розташування свого `index.html` файлу й введіть `http-server`. Вебзастосунок відкриється на локальному вебсервері [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Формат GeoJSON

Тепер, коли вебзастосунок налаштовано й карта відображається, потрібно отримати дані GPS з облікового запису сховища та показати їх на окремому шарі маркерів поверх карти. Перш ніж це робити, розгляньмо [GeoJSON](https://wikipedia.org/wiki/GeoJSON) — формат, потрібний Azure Maps.

[GeoJSON](https://geojson.org/) — це відкрита стандартна специфікація JSON зі спеціальним форматуванням для роботи з географічними даними. Дізнатися про неї можна, перевіривши зразки даних на сайті [geojson.io](https://geojson.io), який також стане в пригоді для налагодження файлів GeoJSON.

Зразок даних GeoJSON може виглядати так:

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

Особливо варто звернути увагу на те, як дані вкладені у вигляді `Feature` всередині `FeatureCollection`. У цьому об’єкті міститься `geometry` з `coordinates` , що позначають широту й довготу.

✅ Створюючи GeoJSON, звертайте увагу на порядок `latitude` і `longitude` в об’єкті, інакше ваші точки відображатимуться не там, де потрібно! GeoJSON очікує, що дані для точок буде задано в порядку `lon,lat` , а не `lat,lon`.

`Geometry` може мати різні типи, наприклад окрему точку або багатокутник. У цьому прикладі це точка з двома заданими координатами: довготою та широтою.

✅ Azure Maps підтримує стандартний GeoJSON, а також деякі [додаткові можливості](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) зокрема можливість малювати кола та інші геометричні фігури.

## Нанесення даних GPS на карту за допомогою GeoJSON

Тепер ви готові отримувати дані зі сховища, налаштованого на попередньому уроці. Нагадаємо, що вони зберігаються у вигляді кількох файлів у сховищі BLOB, тому вам потрібно буде отримати ці файли й проаналізувати їх, щоб Azure Maps могла використовувати ці дані.

### Завдання — налаштування доступу вебсторінки до сховища

Якщо ви звернетеся до сховища, щоб отримати дані, то можете здивуватися, побачивши помилки в консолі браузера. Це тому, що потрібно налаштувати дозволи для [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) у цьому сховищі, щоб зовнішні вебзастосунки могли читати його дані.

> 🎓 CORS — це абревіатура від «Cross-Origin Resource Sharing» (обмін ресурсами між джерелами). Зазвичай в Azure його потрібно налаштовувати явно з міркувань безпеки. Це не дає сайтам, яким ви не довіряєте, отримувати доступ до ваших даних.

1. Виконайте наведену нижче команду, щоб увімкнути CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Замініть `<storage_name>` назвою свого облікового запису сховища. Замініть `<key1>` ключем облікового запису сховища.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Завдання — завантаження даних GPS зі сховища

1. Замініть увесь вміст функції `init` на наведений нижче код:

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

    Замініть `<storage_name>` назвою свого облікового запису сховища. Замініть `<subscription_key>` ключем API свого облікового запису Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Додайте функцію `loadJSON` до блока сценарію, під функцією `init` :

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

    Ця функція викликається процедурою fetch, щоб обробити дані JSON і перетворити їх на координати довготи й широти у форматі geoJSON.
    Після обробки дані додаються до geoJSON `Feature`. Після ініціалізації карти навколо шляху, який відображають ваші дані, з’являться маленькі бульбашки:

1. Завантажте HTML-сторінку у браузері. Вона завантажить карту, а потім усі дані GPS зі сховища й відобразить їх на карті.

    ![Карта парку штату Сент-Едвард поблизу Сіетла з колами, що показують шлях уздовж межі парку](../../../../../translated_images/uk/map-path.896832e72dc696ff.webp)

> 💁 Цей код можна знайти в папці [з кодом](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Завдання

Зручно відображати статичні дані на карті у вигляді маркерів. Чи можете ви вдосконалити цей вебзастосунок, додавши анімацію, яка показуватиме переміщення маркерів з часом, використовуючи файли JSON із часовими позначками? Ось [кілька прикладів](https://azuremapscodesamples.azurewebsites.net/) використання анімації на картах.

## Тест після лекції

[Тест після лекції](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Огляд і самостійне навчання

Azure Maps особливо корисний для роботи з пристроями IoT.

* Дізнайтеся про деякі способи використання в [документації Azure Maps на Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Поглибте свої знання зі створення карт і маршрутних точок за допомогою [навчального модуля зі створення першого застосунку для пошуку маршрутів в Azure Maps на Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Завдання

[Розгорніть свій застосунок](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->