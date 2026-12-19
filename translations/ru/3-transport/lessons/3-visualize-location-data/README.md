# Визуализация данных о местоположении

![Обзор этого урока в виде скетчноута](../../../../../translated_images/ru/lesson-13.a259db1485021be7.webp)

> Скетчноут от [Нитьи Нарасимхан](https://github.com/nitya). Нажмите на изображение, чтобы увеличить его.

В этом видео представлен обзор Azure Maps с IoT — службы, о которой пойдёт речь в этом уроке.

[![Azure Maps — корпоративная платформа определения местоположения Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Нажмите на изображение выше, чтобы посмотреть видео

## Тест перед уроком

[Тест перед уроком](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Введение

На прошлом уроке вы узнали, как получать данные GPS с датчиков и сохранять их в облачном контейнере хранилища с помощью бессерверного кода. Теперь вы узнаете, как визуализировать эти точки на карте Azure. Вы научитесь создавать карту на веб-странице, познакомитесь с форматом данных GeoJSON и узнаете, как использовать его для отображения всех собранных данных GPS на карте.

В этом уроке мы рассмотрим:

* [Что такое визуализация данных](#what-is-data-visualization)
* [Картографические службы](#map-services)
* [Создание ресурса Azure Maps](#create-an-azure-maps-resource)
* [Отображение карты на веб-странице](#show-a-map-on-a-web-page)
* [Формат GeoJSON](#the-geojson-format)
* [Отображение данных GPS на карте с помощью GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 В этом уроке потребуется немного HTML и JavaScript. Если вы хотите узнать больше о веб-разработке с использованием HTML и JavaScript, ознакомьтесь с курсом [Веб-разработка для начинающих](https://github.com/microsoft/Web-Dev-For-Beginners).

## Что такое визуализация данных

Как следует из названия, визуализация данных — это представление данных в виде, облегчающем их понимание людьми. Обычно она ассоциируется с диаграммами и графиками, но включает любые способы наглядного представления данных, которые помогают людям не только лучше их понять, но и принимать решения.

Простой пример: в проекте о ферме вы собирали показания влажности почвы. Таблица с данными о влажности почвы, собранными каждый час 1 июня 2021 года, могла бы выглядеть так:

| Дата             | Показание |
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

Людям бывает сложно разобраться в этих данных. Это просто набор чисел без какого-либо смысла. Для начала их можно визуализировать в виде линейного графика:

![Линейный график приведённых выше данных](../../../../../translated_images/ru/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

График можно дополнить линией, обозначающей момент включения автоматической системы полива при показании влажности почвы 450:

![Линейный график влажности почвы с линией на уровне 450](../../../../../translated_images/ru/chart-soil-moisture-relay.fbb391236d34a64d.webp)

На этом графике сразу видно не только уровень влажности почвы, но и моменты включения системы полива.

Графики — не единственный инструмент визуализации данных. У устройств IoT, отслеживающих погоду, могут быть веб-приложения или мобильные приложения, которые отображают погодные условия с помощью символов: например, облака для пасмурных дней и дождевой тучи для дождливых. Существует огромное количество способов визуализации данных — серьёзных и развлекательных.

✅ Подумайте, как вы видели визуализированные данные. Какие методы были наиболее наглядными и позволяли быстрее всего принимать решения?

Лучшие визуализации позволяют людям быстро принимать решения. Например, множество приборов с самыми разными показаниями на промышленном оборудовании сложно воспринимать, а мигающий красный свет при неисправности помогает человеку принять решение. Иногда лучшая визуализация — это мигающий индикатор!

При работе с данными GPS наиболее наглядным способом может быть отображение данных на карте. Например, карта с грузовиками доставки поможет сотрудникам перерабатывающего предприятия увидеть, когда прибудут грузовики. Если на карте отображены не только значки грузовиков в их текущем местоположении, но и сведения о содержимом грузовика, сотрудники предприятия смогут подготовиться соответствующим образом: увидев поблизости грузовик-рефрижератор, они поймут, что нужно освободить место в холодильнике.

## Картографические службы

Работа с картами — интересная задача, и есть множество вариантов на выбор, например Bing Maps, Leaflet, Open Street Maps и Google Maps. В этом уроке вы познакомитесь с [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) и узнаете, как с их помощью отображать данные GPS.

![Логотип Azure Maps](../../../../../translated_images/ru/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps — это «набор геопространственных служб и SDK, использующих актуальные картографические данные для предоставления географического контекста веб- и мобильным приложениям». Разработчикам доступны инструменты для создания красивых интерактивных карт, которые могут, например, предлагать оптимальные маршруты с учётом дорожного движения, сообщать об инцидентах на дорогах, обеспечивать навигацию внутри помещений, поиск, отображение высоты над уровнем моря, предоставление сведений о погоде и многое другое.

✅ Ознакомьтесь с несколькими [примерами кода для карт](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Карты можно отображать как пустое полотно, в виде плиток, спутниковых снимков, спутниковых снимков с наложенными дорогами, различных типов карт в оттенках серого, карт с рельефным затенением для отображения высоты, карт с ночным видом и карт с высокой контрастностью. Вы можете получать обновления карт в реальном времени, интегрировав их с [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Можно управлять поведением и внешним видом карт, включив различные элементы управления, чтобы карта реагировала на такие события, как сведение пальцев, перетаскивание и щелчок. Чтобы настроить внешний вид карты, можно добавить слои с кругами, линиями, многоугольниками, тепловыми картами и другими элементами. Выбор стиля карты зависит от выбранного вами SDK.

Получить доступ к API Azure Maps можно с помощью [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)или, если вы разрабатываете мобильное приложение, с помощью [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

В этом уроке вы воспользуетесь веб-SDK, чтобы нарисовать карту и отобразить на ней маршрут, пройденный вашим датчиком по данным GPS.

## Создание ресурса Azure Maps

Для начала создайте учётную запись Azure Maps.

### Задание — создание ресурса Azure Maps

1. Выполните следующую команду в терминале или командной строке, чтобы создать ресурс Azure Maps в вашей `gps-sensor` группе ресурсов:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Будет создан ресурс Azure Maps с именем `gps-sensor`. Используется тарифный план `S1`, который является платным и включает множество возможностей, но при этом предоставляет щедрый объём бесплатных вызовов.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Для ресурса карт вам потребуется ключ API. Получите его с помощью следующей команды:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Скопируйте `PrimaryKey` значение.

## Отображение карты на веб-странице

Теперь можно перейти к следующему шагу — отобразить карту на веб-странице. Мы будем использовать только один `html` файл для небольшого веб-приложения; учтите, что в рабочей среде или при командной разработке веб-приложение, скорее всего, будет состоять из большего числа компонентов!

### Задание — отображение карты на веб-странице

1. Создайте файл index.html в папке на своём компьютере. Добавьте HTML-разметку, в которой будет размещена карта:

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

    Карта загрузится в элементе `myMap` `div`. Несколько стилей позволят ему занять всю ширину и высоту страницы.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Под открывающим тегом `<head>` добавьте внешнюю таблицу стилей для настройки отображения карты и внешний скрипт из Web SDK для управления её поведением:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    В этой таблице стилей задаются параметры внешнего вида карты, а файл скрипта содержит код для её загрузки. Добавление этого кода похоже на подключение заголовочных файлов C++ или импорт модулей Python.

1. Под этим скриптом добавьте блок скрипта для запуска карты.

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

    Замените `<subscription_key>` ключом API для вашей учётной записи Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/ru/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Удобнее работать с веб-приложениями локально, установив [http-server](https://www.npmjs.com/package/http-server). Перед использованием этого инструмента вам потребуются [node.js](https://nodejs.org/) и [npm](https://www.npmjs.com/) , установленные в системе. После установки этих инструментов перейдите в папку с файлом `index.html` и введите `http-server`. Веб-приложение откроется на локальном веб-сервере [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Формат GeoJSON

Теперь, когда веб-приложение настроено и карта отображается, нужно извлечь данные GPS из учётной записи хранилища и показать их на слое маркеров поверх карты. Прежде чем это сделать, рассмотрим формат [GeoJSON](https://wikipedia.org/wiki/GeoJSON) , который требуется для Azure Maps.

[GeoJSON](https://geojson.org/) — это открытая спецификация JSON со специальным форматированием для работы с географическими данными. Вы можете изучить её, проверив примеры данных на сайте [geojson.io](https://geojson.io), который также удобно использовать для отладки файлов GeoJSON.

Пример данных GeoJSON выглядит так:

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

Особенно важно то, что данные вложены как `Feature` внутри `FeatureCollection`. Внутри этого объекта можно найти `geometry` с `coordinates` , обозначающим широту и долготу.

✅ При создании GeoJSON обращайте внимание на порядок `latitude` и `longitude` в объекте, иначе точки появятся не там, где нужно! GeoJSON ожидает, что для точек данные будут указаны в порядке `lon,lat` , а не `lat,lon`.

`Geometry` могут иметь разные типы, например одну точку или многоугольник. В этом примере представлены точка и две указанные координаты: долгота и широта.

✅ Azure Maps поддерживает стандартный GeoJSON, а также некоторые [расширенные возможности](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , включая возможность рисовать окружности и другие геометрические фигуры.

## Отображение данных GPS на карте с помощью GeoJSON

Теперь вы готовы использовать данные из хранилища, настроенного на предыдущем уроке. Напомним, что они хранятся в виде набора файлов в хранилище BLOB-объектов, поэтому нужно получить эти файлы и выполнить их разбор, чтобы Azure Maps могла использовать данные.

### Задание — настройка доступа к хранилищу с веб-страницы

Если вы обращаетесь к хранилищу за данными, ошибки в консоли браузера могут вас удивить. Это происходит потому, что необходимо настроить разрешения для [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) в этом хранилище, чтобы внешние веб-приложения могли читать его данные.

> 🎓 CORS расшифровывается как «совместное использование ресурсов между источниками» и обычно требует явной настройки в Azure по соображениям безопасности. Эта настройка не позволяет сайтам, которым вы не доверяете, получать доступ к вашим данным.

1. Выполните следующую команду, чтобы включить CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Замените `<storage_name>` на имя своей учетной записи хранилища. Замените `<key1>` на ключ учетной записи хранилища.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Задание — загрузка данных GPS из хранилища

1. Замените всё содержимое функции `init` следующим кодом:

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

    Замените `<storage_name>` на имя своей учетной записи хранилища. Замените `<subscription_key>` на ключ API своей учетной записи Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Добавьте функцию `loadJSON` в блок скрипта, ниже функции `init` :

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

    Эта функция вызывается процедурой fetch для анализа данных JSON и преобразования их в координаты долготы и широты в формате GeoJSON.
    После разбора данные добавляются в объект GeoJSON `Feature`. Карта будет инициализирована, и вдоль нанесенного на нее маршрута появятся небольшие кружки:

1. Откройте HTML-страницу в браузере. Загрузится карта, затем из хранилища загрузятся все данные GPS и будут нанесены на карту.

    ![Карта парка штата Сент-Эдвард недалеко от Сиэтла. Круги показывают маршрут вдоль границы парка](../../../../../translated_images/ru/map-path.896832e72dc696ff.webp)

> 💁 Этот код можно найти в папке [с кодом](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Задача

Приятно отображать на карте статические данные в виде маркеров. Сможете ли вы улучшить это веб-приложение, добавив анимацию и отображение пути маркеров во времени с помощью файлов JSON с метками времени? Вот [несколько примеров](https://azuremapscodesamples.azurewebsites.net/) использования анимации на картах.

## Тест после лекции

[Тест после лекции](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Обзор и самостоятельное изучение

Azure Maps особенно полезен при работе с устройствами IoT.

* Изучите некоторые варианты использования в [документации Azure Maps на сайте Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Углубите знания о создании карт и путевых точках с помощью [самостоятельного учебного модуля «Создайте первое приложение для поиска маршрутов с Azure Maps» на Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Задание

[Разверните приложение](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->