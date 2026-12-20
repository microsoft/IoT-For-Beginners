# Визуелизација података о локацији

![Илустровани преглед ове лекције](../../../../../translated_images/sr/lesson-13.a259db1485021be7.webp)

> Илустрацију је направила [Nitya Narasimhan](https://github.com/nitya). Кликните на слику да бисте је видели у већој резолуцији.

Овај видео даје преглед услуге Azure Maps са IoT-ом, која ће бити обрађена у овој лекцији.

[![Azure Maps — Microsoft Azure платформа за пословна решења заснована на локацији](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Кликните на горњу слику да бисте погледали видео

## Квиз пре предавања

[Квиз пре предавања](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Увод

На претходној лекцији сте научили како да преузимате GPS податке са сензора и чувате их у облаку, у контејнеру за складиштење, помоћу безсерверског кода. Сада ћете открити како да визуелизујете те тачке на мапи Azure Maps. Научићете како да направите мапу на веб-страници, упознати се са форматом података GeoJSON и сазнати како да га користите за исцртавање свих прикупљених GPS тачака на мапи.

У овој лекцији обрадићемо:

* [Шта је визуелизација података](#what-is-data-visualization)
* [Картографске услуге](#map-services)
* [Креирање ресурса Azure Maps](#create-an-azure-maps-resource)
* [Приказ мапе на веб-страници](#show-a-map-on-a-web-page)
* [Формат GeoJSON](#the-geojson-format)
* [Исцртавање GPS података на мапи помоћу формата GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Ова лекција подразумева мало HTML-а и JavaScript-а. Ако желите да сазнате више о веб-развоју помоћу HTML-а и JavaScript-а, погледајте курс [Веб-развој за почетнике](https://github.com/microsoft/Web-Dev-For-Beginners).

## Шта је визуелизација података

Визуелизација података, као што и сам назив говори, подразумева приказивање података на начине који људима олакшавају њихово разумевање. Обично се повезује са дијаграмима и графиконима, али обухвата сваки сликовни приказ података који људима помаже не само да их боље разумеју већ и да доносе одлуке.

Једноставан пример — у пројекту о фарми бележили сте подешавања влажности земљишта. Табела података о влажности земљишта прикупљених сваког сата 1. јуна 2021. могла би да изгледа овако:

| Датум             | Очитавање |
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

Људима може бити тешко да разумеју ове податке. То је низ бројева без икаквог значења. Као први корак у визуелизацији ових података, можемо их приказати на линијском графикону:

![Линијски графикон са горњим подацима](../../../../../translated_images/sr/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Ово се може додатно побољшати додавањем линије која показује када је аутоматски систем за заливање укључен, при очитавању влажности земљишта од 450:

![Линијски графикон влажности земљишта са линијом на вредности 450](../../../../../translated_images/sr/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Овај графикон јасно показује не само колики је био ниво влажности земљишта већ и тачке у којима се систем за заливање укључио.

Графикони нису једини начин за визуелизацију података. IoT уређаји који прате временске прилике могу да користе веб-апликације или мобилне апликације за приказ временских услова помоћу симбола, као што су облак за облачне дане, кишни облак за кишне дане и тако даље. Постоји огроман број начина за визуелизацију података — неки су озбиљни, а неки забавни.

✅ Размислите о начинима на које сте видели визуелизоване податке. Које методе су биле најјасније и омогућиле вам да најбрже доносите одлуке?

Најбоље визуелизације омогућавају људима да брзо доносе одлуке. На пример, низ мерних инструмената који приказују све могуће очитане вредности са индустријских машина тешко је брзо разумети, али црвено трепћуће светло када нешто крене наопако омогућава човеку да донесе одлуку. Понекад је најбоља визуелизација трепћуће светло!

Када радите са GPS подацима, најјасније их је приказати на мапи. На пример, мапа на којој су приказани камиони за доставу може помоћи радницима у постројењу за обраду да виде када ће камиони стићи. Ако мапа приказује више од самих слика камиона на њиховим тренутним локацијама и пружа увид у садржај камиона, радници у постројењу могу да се припреме — ако виде да је камион-хладњача близу, знаће да треба да припреме место у фрижидеру.

## Картографске услуге

Рад са мапама је занимљив подухват, а постоји много услуга које можете да изаберете, као што су Bing Maps, Leaflet, Open Street Maps и Google Maps. У овој лекцији сазнаћете више о услузи [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) и о томе како она може да прикаже ваше GPS податке.

![Логотип услуге Azure Maps](../../../../../translated_images/sr/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps је „колекција геопросторних услуга и SDK-ова који користе ажурне картографске податке да би веб и мобилним апликацијама пружили географски контекст“. Програмери добијају алате за израду лепих, интерактивних мапа које могу, на пример, да предлажу најбоље руте у складу са саобраћајем, приказују информације о саобраћајним инцидентима, омогућавају навигацију у затвореном простору и претрагу, приказују надморску висину и временске прилике и још много тога.

✅ Испробајте неке [примере кода за мапе](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Мапе можете приказати као празно платно, плочице, сателитске снимке, сателитске снимке са преклопљеним путевима, разне врсте мапа у нијансама сиве, мапе са сенчењем рељефа које приказују надморску висину, ноћне мапе и мапе са високим контрастом. Мапе можете ажурирати у реалном времену тако што ћете их интегрисати са услугом [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Понашање и изглед мапа можете контролисати тако што ћете омогућити разне контроле које мапи дозвољавају да реагује на догађаје као што су стискање прстију, превлачење и клик. Да бисте контролисали изглед мапе, можете да додате слојеве са круговима, линијама, полигонима, топлотним мапама и другим елементима. Избор стила мапе зависи од SDK-а који одаберете.

Azure Maps API-јима можете да приступите помоћу [REST API-ја](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK-а](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)или, ако правите мобилну апликацију, помоћу [Android SDK-а](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

У овој лекцији користићете Web SDK за исцртавање мапе и приказ путање GPS локације вашег сензора.

## Креирање ресурса Azure Maps

Први корак је да направите налог за Azure Maps.

### Задатак — креирајте ресурс Azure Maps

1. Покрените следећу команду у терминалу или командној линији да бисте креирали ресурс Azure Maps у својој `gps-sensor` групи ресурса:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Овом командом ће се креирати ресурс Azure Maps под називом `gps-sensor`. Користи се ниво `S1`, који се плаћа и обухвата низ функција, али нуди и издашан број бесплатних позива.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Биће вам потребан API кључ за ресурс мапа. Користите следећу команду да бисте га преузели:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Копирајте `PrimaryKey` вредност.

## Приказ мапе на веб-страници

Сада можете да пређете на следећи корак — приказивање мапе на веб-страници. Користићемо само једну `html` датотеку за вашу малу веб-апликацију; имајте на уму да ће ваша веб-апликација у продукционом или тимском окружењу највероватније имати више компоненти!

### Задатак — прикажите мапу на веб-страници

1. Направите датотеку под називом index.html у фасцикли на свом локалном рачунару. Додајте HTML ознаке за приказ мапе:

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

    Мапа ће се учитати у `myMap` `div`. Неколико стилова омогућава да се она простире целом ширином и висином странице.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Испод почетне `<head>` ознаке додајте спољну табелу стилова за контролу приказа мапе и спољну скрипту из Web SDK-а за управљање њеним понашањем:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Ова табела стилова садржи подешавања изгледа мапе, а датотека скрипте садржи код за њено учитавање. Додавање овог кода слично је укључивању заглавних датотека C++-а или увозу Python модула.

1. Испод те скрипте додајте блок скрипте за покретање мапе.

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

    Замените `<subscription_key>` API кључем за свој налог услуге Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/sr/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Бољи начин за локални рад са веб-апликацијама је да инсталирате алатку [http-server](https://www.npmjs.com/package/http-server). Пре коришћења ове алатке треба да инсталирате [node.js](https://nodejs.org/) и [npm](https://www.npmjs.com/) . Када инсталирате ове алатке, можете да одете до локације своје `index.html` датотеке и унесете `http-server`. Веб-апликација ће се отворити на локалном веб-серверу [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Формат GeoJSON

Сада када сте припремили веб-апликацију и приказали мапу, треба да издвојите GPS податке из налога за складиштење и прикажете их као слој маркера на мапи. Пре него што то урадимо, погледајмо формат [GeoJSON](https://wikipedia.org/wiki/GeoJSON) који захтева Azure Maps.

[GeoJSON](https://geojson.org/) је отворена JSON спецификација са посебним обликовањем намењеним обради географских података. Можете је упознати испробавањем примера података на [geojson.io](https://geojson.io), који је такође користан алат за отклањање грешака у GeoJSON датотекама.

Пример GeoJSON података изгледа овако:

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

Посебно је занимљив начин на који су подаци угнежђени као `Feature` унутар `FeatureCollection`. Унутар тог објекта можете пронаћи `geometry` са `coordinates` који означавају географску ширину и дужину.

✅ Приликом израде GeoJSON-а обратите пажњу на редослед `latitude` и `longitude` у објекту, иначе се ваше тачке неће приказати на правим местима! GeoJSON за тачке очекује податке у редоследу `lon,lat` , а не `lat,lon`.

`Geometry` може да има различите типове, као што су појединачна тачка или полигон. У овом примеру то је тачка са наведеним координатама географске дужине и географске ширине.

✅ Azure Maps подржава стандардни GeoJSON, као и неке [додатне функције](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) укључујући могућност исцртавања кругова и других геометријских облика.

## Исцртавање GPS података на мапи помоћу формата GeoJSON

Сада сте спремни да преузимате податке из складишта које сте направили на претходној лекцији. Подсетимо се да су подаци сачувани као више датотека у складишту blob, па ћете морати да преузмете датотеке и анализирате их да би Azure Maps могао да користи те податке.

### Задатак — подесите приступ складишту са веб-странице

Ако позовете складиште да бисте преузели податке, можда ћете се изненадити када у конзоли прегледача видите грешке. То је зато што морате да подесите дозволе за [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) у овом складишту како бисте спољним веб-апликацијама омогућили да читају његове податке.

> 🎓 CORS је скраћеница од „Cross-Origin Resource Sharing“ (дељење ресурса између различитих извора) и обично га је из безбедносних разлога потребно изричито подесити у Azure-у. Он спречава неочекиване сајтове да приступају вашим подацима.

1. Покрените следећу команду да бисте омогућили CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Замените `<storage_name>` именом свог налога за складиштење. Замените `<key1>` кључем свог налога за складиштење.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Задатак – учитајте GPS податке из складишта

1. Замените целокупан садржај функције `init` следећим кодом:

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

    Замените `<storage_name>` именом свог налога за складиштење. Замените `<subscription_key>` API кључем свог Azure Maps налога.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Додајте функцију `loadJSON` у блок скрипте, испод функције `init` :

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

    Ову функцију позива рутина fetch да би обрадила JSON податке и конвертовала их у GeoJSON координате географске дужине и ширине.
    Када се обраде, подаци се постављају као део GeoJSON `Feature`. Мапа ће се иницијализовати и око путање коју подаци исцртавају појавиће се мали кружићи:

1. Отворите HTML страницу у прегледачу. Учитаће се мапа, затим сви GPS подаци из складишта, који ће бити приказани на мапи.

    ![Мапа парка Saint Edward State Park у близини Сијетла, са круговима који показују путању око ивице парка](../../../../../translated_images/sr/map-path.896832e72dc696ff.webp)

> 💁 Овај код можете пронаћи у фасцикли [code](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Изазов

Лепо је приказивати статичне податке на мапи као маркере. Можете ли да унапредите ову веб-апликацију додавањем анимације која приказује путању маркера током времена, користећи JSON датотеке са временским ознакама? Ево [неколико примера](https://azuremapscodesamples.azurewebsites.net/) коришћења анимације на мапама.

## Квиз после предавања

[Квиз после предавања](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Обнављање градива и самостално учење

Azure Maps је нарочито користан за рад са IoT уређајима.

* Истражите неке од примена у [документацији за Azure Maps на Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Продубите своје знање о изради мапа и путним тачкама помоћу [модула за самостално учење на Microsoft Learn-у „Направите своју прву апликацију за проналажење руте помоћу Azure Maps“](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Задатак

[Разместите своју апликацију](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->