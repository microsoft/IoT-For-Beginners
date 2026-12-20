# Визуализиране на данни за местоположение

![Общ преглед на урока в скицнотационен формат](../../../../../translated_images/bg/lesson-13.a259db1485021be7.webp)

> Скицнотация от [Nitya Narasimhan](https://github.com/nitya). Щракнете върху изображението за по-голяма версия.

Това видео представя накратко Azure Maps с IoT — услуга, която ще разгледаме в този урок.

[![Azure Maps — корпоративната платформа за местоположение на Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Щракнете върху изображението по-горе, за да гледате видеото

## Тест преди урока

[Тест преди урока](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Въведение

В предишния урок научихте как да получавате GPS данни от сензорите си и да ги записвате в облака в контейнер за съхранение с помощта на безсървърен код. Сега ще разберете как да визуализирате тези точки върху карта на Azure. Ще научите как да създадете карта на уеб страница, ще се запознаете с формата на данните GeoJSON и ще разберете как да я използвате, за да нанесете всички събрани GPS точки върху картата си.

В този урок ще разгледаме:

* [Какво представлява визуализацията на данни](#what-is-data-visualization)
* [Картографски услуги](#map-services)
* [Създаване на ресурс Azure Maps](#create-an-azure-maps-resource)
* [Показване на карта на уеб страница](#show-a-map-on-a-web-page)
* [Форматът GeoJSON](#the-geojson-format)
* [Нанасяне на GPS данни върху карта с помощта на GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 В този урок ще използваме малко HTML и JavaScript. Ако искате да научите повече за уеб разработката с HTML и JavaScript, вижте [Уеб разработка за начинаещи](https://github.com/microsoft/Web-Dev-For-Beginners).

## Какво представлява визуализацията на данни

Както подсказва името, визуализацията на данни представлява показването им по начини, които улесняват разбирането им от хората. Обикновено се свързва с диаграми и графики, но включва всякакъв вид графично представяне на данни, което помага на хората не само да ги разбират по-добре, но и да вземат решения.

Да разгледаме един лесен пример — в проекта за фермата събрахте показания за влажността на почвата. Таблица с данните за влажността, събирани на всеки час на 1 юни 2021 г., може да изглежда така:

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

За човек може да е трудно да разбере тези данни. Това е просто поредица от числа без никакъв смисъл. Като първа стъпка към визуализирането им можете да ги нанесете в линейна диаграма:

![Линейна диаграма на горните данни](../../../../../translated_images/bg/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Това може да се подобри, като добавите линия, която показва кога системата за автоматично поливане се е включила при показание за влажността на почвата 450:

![Линейна диаграма на влажността на почвата с линия при 450](../../../../../translated_images/bg/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Тази диаграма бързо показва не само какви са били нивата на влажност на почвата, но и моментите, в които се е включила системата за поливане.

Диаграмите не са единственият начин за визуализиране на данни. IoT устройствата, които следят времето, могат да имат уеб или мобилни приложения, визуализиращи метеорологичните условия със символи — например облак за облачни дни, дъждовен облак за дъждовни дни и т.н. Има безброй начини за визуализиране на данни — някои сериозни, други забавни.

✅ Помислете за начините, по които сте виждали визуализирани данни. Кои методи бяха най-ясни и ви помогнаха да вземете решения най-бързо?

Най-добрите визуализации помагат на хората да вземат решения бързо. Например редица уреди, показващи най-различни показания от промишлени машини, се разчитат трудно, но мигаща червена светлина при възникване на проблем позволява на човек да вземе решение. Понякога най-добрата визуализация е мигаща светлина!

Когато работите с GPS данни, най-ясният начин за визуализация може да е нанасянето им върху карта. Например карта с камионите за доставки може да помогне на работниците в преработвателно предприятие да видят кога ще пристигнат камионите. Ако картата показва не само изображения на камионите на текущите им места, но и дава представа за съдържанието им, работниците в предприятието могат да планират съответно — ако видят наблизо хладилен камион, ще знаят, че трябва да освободят място в хладилник.

## Картографски услуги

Работата с карти е интересно занимание и има много услуги, от които можете да избирате, като Bing Maps, Leaflet, Open Street Maps и Google Maps. В този урок ще се запознаете с [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) и с начина, по който услугата може да показва GPS данните ви.

![Логото на Azure Maps](../../../../../translated_images/bg/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps е „набор от геопространствени услуги и SDK, които използват актуални картографски данни, за да предоставят географски контекст на уеб и мобилни приложения“. Разработчиците получават инструменти за създаване на красиви интерактивни карти, които могат да предлагат препоръчителни маршрути с трафика, информация за пътни инциденти, навигация на закрито, възможности за търсене, информация за надморската височина, метеорологични услуги и още.

✅ Разгледайте някои [примерни кодове за картографиране](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Можете да показвате картите като празно платно, плочки, сателитни изображения, сателитни изображения с нанесени пътища, различни видове сиви карти, карти с релефно оцветяване за показване на надморската височина, нощни карти и карти с висок контраст. Можете да получавате актуализации в реално време на картите си, като ги интегрирате с [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Можете да управлявате поведението и изгледа на картите си, като активирате различни контроли, позволяващи на картата да реагира на събития като щипване, плъзгане и щракване. За да управлявате изгледа на картата си, можете да добавите слоеве с балони, линии, многоъгълници, топлинни карти и други елементи. Избраният стил на картата зависи от избрания от вас SDK.

Можете да използвате API на Azure Maps чрез [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), неговия [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)или, ако създавате мобилно приложение, неговия [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

В този урок ще използвате Web SDK, за да начертаете карта и да покажете маршрута на GPS местоположението на сензора си.

## Създаване на ресурс Azure Maps

Първата стъпка е да създадете акаунт в Azure Maps.

### Задача — създаване на ресурс Azure Maps

1. Изпълнете следната команда от Terminal или Command Prompt, за да създадете ресурс Azure Maps във вашата `gps-sensor` група ресурси:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Това ще създаде ресурс Azure Maps с име `gps-sensor`. Използваното ниво е `S1`, платено ниво, което включва редица функции, но и щедър брой безплатни заявки.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Ще ви е необходим API ключ за ресурса с картите. Използвайте следната команда, за да получите този ключ:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Копирайте `PrimaryKey` стойността.

## Показване на карта на уеб страница

Сега можете да преминете към следващата стъпка — да покажете картата си на уеб страница. Ще използваме само един `html` файл за малкото ви уеб приложение; имайте предвид, че в производствена среда или в екип уеб приложението ви най-вероятно ще се състои от повече части!

### Задача — показване на карта на уеб страница

1. Създайте файл с име index.html в папка някъде на локалния си компютър. Добавете HTML маркировка, в която да се покаже карта:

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

    Картата ще се зареди в `myMap` `div`. Няколко стила позволяват тя да заеме цялата ширина и височина на страницата.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Под началния `<head>` таг добавете външен стилов лист за управление на показването на картата и външен скрипт от Web SDK за управление на поведението ѝ:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Този стилов лист съдържа настройките за изгледа на картата, а файлът със скрипта съдържа код за зареждането ѝ. Добавянето на този код е подобно на включването на заглавни файлове на C++ или импортирането на модули на Python.

1. Под този скрипт добавете блок със скрипт, за да стартирате картата.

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

    Заменете `<subscription_key>` с API ключа за вашия акаунт в Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/bg/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 По-добър начин за работа с уеб приложения локално е да инсталирате [http-server](https://www.npmjs.com/package/http-server). Ще са ви необходими [node.js](https://nodejs.org/) и [npm](https://www.npmjs.com/) инсталирани, преди да използвате този инструмент. След като инсталирате тези инструменти, можете да отидете до местоположението на вашия `index.html` файл и да въведете `http-server`. Уеб приложението ще се отвори на локален уеб сървър [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Форматът GeoJSON

След като уеб приложението ви е готово и показва картата, трябва да извлечете GPS данните от акаунта си за съхранение и да ги покажете като слой от маркери върху картата. Преди да го направим, нека разгледаме формата [GeoJSON](https://wikipedia.org/wiki/GeoJSON) , изискван от Azure Maps.

[GeoJSON](https://geojson.org/) е отворена стандартна JSON спецификация със специално форматиране, предназначена за работа с географски данни. Можете да се запознаете с нея, като изпробвате примерни данни в [geojson.io](https://geojson.io), който е и полезен инструмент за отстраняване на грешки във файлове GeoJSON.

Примерните данни във формат GeoJSON изглеждат така:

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

Особено интересен е начинът, по който данните са вложени като `Feature` в рамките на `FeatureCollection`. В този обект можете да намерите `geometry` със `coordinates` обозначаващи географската ширина и дължина.

✅ Когато създавате GeoJSON, обърнете внимание на реда на `latitude` и `longitude` в обекта, иначе точките няма да се показват на правилното място! GeoJSON очаква данните да бъдат подредени като `lon,lat` за точките, а не `lat,lon`.

`Geometry` може да има различни типове, например единична точка или многоъгълник. В този пример това е точка с посочени две координати — дължина и ширина.

✅ Azure Maps поддържа стандартния GeoJSON и някои [разширени функции](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) включително възможността за чертане на кръгове и други геометрични фигури.

## Нанасяне на GPS данни върху карта с помощта на GeoJSON

Сега сте готови да използвате данни от хранилището, което създадохте в предишния урок. Напомняме, че те се съхраняват като множество файлове в blob storage, затова ще трябва да извлечете файловете и да ги анализирате, така че Azure Maps да може да използва данните.

### Задача — конфигуриране на хранилището за достъп от уеб страница

Ако направите заявка към хранилището си, за да извлечете данните, може да се изненадате, когато видите грешки в конзолата на браузъра. Това е така, защото трябва да зададете разрешения за [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) в това хранилище, за да могат външни уеб приложения да четат данните му.

> 🎓 CORS е съкращение от „Споделяне на ресурси между различни източници“ и обикновено трябва да бъде изрично конфигуриран в Azure от съображения за сигурност. Така се предотвратява достъпът до данните ви от сайтове, на които нямате доверие.

1. Изпълнете следната команда, за да разрешите CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Заменете `<storage_name>` с името на акаунта си за съхранение. Заменете `<key1>` с ключа на акаунта си за съхранение.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Задача – зареждане на GPS данните от хранилището

1. Заменете цялото съдържание на `init` функцията със следния код:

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

    Заменете `<storage_name>` с името на акаунта си за съхранение. Заменете `<subscription_key>` с API ключа за вашия акаунт в Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Добавете `loadJSON` функцията към блока със скрипта си, под `init` функцията:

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

    Тази функция се извиква от процедурата за извличане, за да обработи JSON данните и да ги преобразува в координати за дължина и ширина, които да могат да бъдат прочетени като GeoJSON.
    След обработката данните се задават като част от GeoJSON `Feature`. Картата ще се инициализира и по маршрута, начертан от данните ви, ще се появят малки балончета:

1. Заредете HTML страницата в браузъра си. Ще се зареди картата, след което всички GPS данни от хранилището ще бъдат заредени и нанесени върху картата.

    ![Карта на държавния парк „Сейнт Едуард“ близо до Сиатъл с кръгове, показващи маршрут по края на парка](../../../../../translated_images/bg/map-path.896832e72dc696ff.webp)

> 💁 Можете да намерите този код в папката [с код](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Предизвикателство

Чудесно е, че можете да показвате статични данни на карта като маркери. Можете ли да подобрите това уеб приложение, като добавите анимация и покажете маршрута на маркерите във времето, използвайки JSON файловете с времеви отметки? Ето [няколко примера](https://azuremapscodesamples.azurewebsites.net/) за използване на анимация в карти.

## Тест след лекцията

[Тест след лекцията](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Преговор и самостоятелно обучение

Azure Maps е особено полезен за работа с IoT устройства.

* Проучете някои от приложенията в [документацията за Azure Maps в Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Задълбочете знанията си за създаването на карти и маршрутни точки с модула за самостоятелно обучение [„Създайте първото си приложение за намиране на маршрути с Azure Maps“ в Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Задание

[Разгърнете приложението си](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->