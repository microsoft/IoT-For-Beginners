# 위치 데이터 시각화

![이 강의의 개요를 담은 스케치노트](../../../../../translated_images/ko/lesson-13.a259db1485021be7.webp)

> 스케치노트 제작: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 큰 버전을 볼 수 있습니다.

이 동영상에서는 이 강의에서 다룰 IoT용 Azure Maps 서비스를 개괄적으로 살펴봅니다.

[![Azure Maps - Microsoft Azure 엔터프라이즈 위치 플랫폼](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 위 이미지를 클릭하여 동영상을 시청하세요

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## 소개

지난 강의에서는 서버리스 코드를 사용해 센서에서 GPS 데이터를 가져와 클라우드의 저장소 컨테이너에 저장하는 방법을 배웠습니다. 이제 Azure 지도에서 이 지점들을 시각화하는 방법을 알아보겠습니다. 웹 페이지에 지도를 만들고, GeoJSON 데이터 형식과 이를 사용해 지도에 캡처한 모든 GPS 지점을 표시하는 방법을 배우게 됩니다.

이번 강의에서는 다음 내용을 다룹니다.

* [데이터 시각화란 무엇인가](#what-is-data-visualization)
* [지도 서비스](#map-services)
* [Azure Maps 리소스 만들기](#create-an-azure-maps-resource)
* [웹 페이지에 지도 표시하기](#show-a-map-on-a-web-page)
* [GeoJSON 형식](#the-geojson-format)
* [GeoJSON을 사용하여 지도에 GPS 데이터 표시하기](#plot-gps-data-on-a-map-using-geojson)

> 💁 이 강의에는 약간의 HTML과 JavaScript가 사용됩니다. HTML과 JavaScript를 사용한 웹 개발에 대해 더 알아보고 싶다면 다음을 확인해 보세요. [초보자를 위한 웹 개발](https://github.com/microsoft/Web-Dev-For-Beginners).

## 데이터 시각화란 무엇인가

이름에서 알 수 있듯이 데이터 시각화는 사람이 데이터를 더 쉽게 이해할 수 있도록 시각적으로 표현하는 것입니다. 일반적으로 차트와 그래프를 떠올리지만, 데이터를 그림으로 표현하는 모든 방법을 포함합니다. 이를 통해 사람들은 데이터를 더 잘 이해할 뿐만 아니라 의사 결정에도 도움을 받을 수 있습니다.

간단한 예를 들어 보겠습니다. 농장 프로젝트에서 토양 수분 측정값을 수집했습니다. 2021년 6월 1일의 토양 수분 데이터를 매시간 수집한 표는 다음과 같을 수 있습니다.

| 날짜             | 측정값 |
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

사람이 이 데이터를 이해하기는 어려울 수 있습니다. 의미를 알 수 없는 숫자가 빽빽하게 늘어서 있기 때문입니다. 데이터를 시각화하는 첫 단계로 선 그래프에 표시할 수 있습니다.

![위 데이터를 나타낸 선 그래프](../../../../../translated_images/ko/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

토양 수분 측정값이 450일 때 자동 급수 시스템이 작동한 시점을 표시하는 선을 추가하면 이를 더 개선할 수 있습니다.

![450 지점에 선을 표시한 토양 수분 선 그래프](../../../../../translated_images/ko/chart-soil-moisture-relay.fbb391236d34a64d.webp)

이 차트에서는 토양 수분 수준뿐만 아니라 급수 시스템이 작동한 시점도 매우 빠르게 확인할 수 있습니다.

차트만이 데이터를 시각화하는 유일한 도구는 아닙니다. 날씨를 추적하는 IoT 장치에는 날씨 상황을 기호로 나타내는 웹 앱이나 모바일 앱이 있을 수 있습니다. 예를 들어 흐린 날은 구름 기호로, 비 오는 날은 비구름 기호로 표시하는 식입니다. 데이터를 시각화하는 방법은 매우 다양하며, 진지한 방식도 있고 재미있는 방식도 있습니다.

✅ 데이터를 시각화한 사례를 본 적이 있는지 생각해 보세요. 어떤 방법이 가장 명확했고, 가장 빠르게 의사 결정을 내리는 데 도움이 되었나요?

가장 효과적인 시각화는 사람들이 신속하게 의사 결정을 내릴 수 있도록 해줍니다. 예를 들어 산업용 기계의 온갖 측정값을 보여주는 계기판이 빽빽하게 늘어서 있으면 파악하기 어렵지만, 문제가 발생했을 때 빨간불이 깜박이면 사람이 바로 판단할 수 있습니다. 때로는 깜박이는 불빛이 가장 효과적인 시각화입니다!

GPS 데이터로 작업할 때는 지도에 데이터를 표시하는 것이 가장 명확한 시각화 방법일 수 있습니다. 예를 들어 배송 트럭을 표시한 지도는 처리 공장 직원들이 트럭의 도착 시점을 파악하는 데 도움이 됩니다. 이 지도에 현재 위치에 있는 트럭의 그림뿐 아니라 트럭에 실린 화물 정보까지 표시된다면 공장 직원들은 그에 맞춰 계획을 세울 수 있습니다. 냉장 트럭이 가까이 있는 것을 확인하면 냉장 보관 공간을 준비할 수 있습니다.

## 지도 서비스

지도 작업은 흥미로운 분야이며, Bing Maps, Leaflet, Open Street Maps, Google Maps 등 다양한 서비스를 선택할 수 있습니다. 이 강의에서는 [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) 와 이를 사용해 GPS 데이터를 표시하는 방법을 알아보겠습니다.

![Azure Maps 로고](../../../../../translated_images/ko/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps는 “최신 지도 데이터를 사용해 웹 및 모바일 애플리케이션에 지리적 맥락을 제공하는 지리 공간 서비스와 SDK 모음”입니다. 개발자는 추천 교통 경로 제공, 교통 사고 정보 제공, 실내 내비게이션, 검색 기능, 고도 정보, 날씨 서비스 등을 제공하는 아름답고 대화형인 지도를 만들 수 있는 도구를 사용할 수 있습니다.

✅ 다음 [지도 코드 샘플](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

지도를 빈 캔버스, 타일, 위성 이미지, 도로를 겹쳐 표시한 위성 이미지, 다양한 유형의 회색조 지도, 고도를 음영 기복으로 나타낸 지도, 야간 보기 지도, 고대비 지도 등으로 표시할 수 있습니다. 지도에 [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)를 통합하면 실시간 업데이트를 받을 수 있습니다. 다양한 컨트롤을 활성화하여 지도에서 핀치, 드래그, 클릭 등의 이벤트에 반응하도록 해 동작과 모양을 제어할 수 있습니다. 지도 모양을 제어하려면 원, 선, 다각형, 히트맵 등을 포함하는 레이어를 추가할 수 있습니다. 구현할 지도 스타일은 선택한 SDK에 따라 달라집니다.

Azure Maps API는 다음을 활용하여 사용할 수 있습니다. [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)와 [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)또는 모바일 앱을 빌드하는 경우 [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

이 강의에서는 웹 SDK를 사용해 지도를 그린 다음 센서의 GPS 위치 경로를 표시합니다.

## Azure Maps 리소스 만들기

먼저 Azure Maps 계정을 만들어야 합니다.

### 작업 - Azure Maps 리소스 만들기

1. 터미널이나 명령 프롬프트에서 다음 명령을 실행하여 `gps-sensor` 리소스 그룹에 Azure Maps 리소스를 만듭니다.

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    이 명령은 이름이 다음과 같은 Azure Maps 리소스를 만듭니다. `gps-sensor`. 사용되는 계층은 `S1`이며, 다양한 기능을 포함한 유료 계층이지만 무료로 사용할 수 있는 호출 횟수도 넉넉합니다.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. 지도 리소스의 API 키가 필요합니다. 다음 명령을 사용하여 키를 가져오세요.

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    다음 `PrimaryKey` 값을 복사해 두세요.

## 웹 페이지에 지도 표시하기

이제 다음 단계로 넘어가 웹 페이지에 지도를 표시할 수 있습니다. 작은 웹 앱에는 `html` 파일 하나만 사용하겠습니다. 실제 운영 환경이나 팀 환경에서는 웹 앱에 더 많은 구성 요소가 포함될 가능성이 높다는 점을 기억하세요.!

### 작업 - 웹 페이지에 지도 표시하기

1. 로컬 컴퓨터의 원하는 폴더에 index.html이라는 파일을 만듭니다. 지도를 표시할 HTML 마크업을 추가합니다.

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

    지도는 `myMap` `div`에 로드됩니다. 몇 가지 스타일을 적용하면 페이지의 너비와 높이에 맞춰 표시할 수 있습니다.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. 여는 `<head>` 태그 아래에 지도 표시를 제어하는 외부 스타일 시트와 동작을 관리하는 Web SDK의 외부 스크립트를 추가합니다.

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    이 스타일 시트에는 지도의 모양을 제어하는 설정이 들어 있고, 스크립트 파일에는 지도를 로드하는 코드가 들어 있습니다. 이 코드를 추가하는 것은 C++ 헤더 파일을 포함하거나 Python 모듈을 가져오는 것과 비슷합니다.

1. 그 스크립트 아래에 지도 실행을 위한 스크립트 블록을 추가합니다.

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

    다음을 `<subscription_key>` Azure Maps 계정의 API 키로 바꿉니다.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/ko/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 웹 앱을 로컬에서 더 편리하게 사용하려면 [http-server](https://www.npmjs.com/package/http-server)를 설치하는 것이 좋습니다. 이 도구를 사용하기 전에 [node.js](https://nodejs.org/) 와 [npm](https://www.npmjs.com/) 이 설치되어 있어야 합니다. 해당 도구를 설치한 다음, `index.html` 파일이 있는 위치로 이동해 다음을 입력합니다. `http-server`. 그러면 웹 앱이 로컬 웹 서버에서 열립니다. [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON 형식

이제 웹 앱이 준비되어 지도에 표시되고 있으므로 저장소 계정에서 GPS 데이터를 추출해 지도 위에 마커 레이어로 표시해야 합니다. 그 전에 [GeoJSON](https://wikipedia.org/wiki/GeoJSON) 형식이 Azure Maps에서 요구된다는 점을 살펴보겠습니다.

[GeoJSON](https://geojson.org/) 은 지리 관련 데이터를 처리하도록 특별한 형식이 지정된 공개 표준 JSON 사양입니다. 샘플 데이터를 사용해 테스트하며 자세히 알아볼 수 있는 [geojson.io](https://geojson.io)는 GeoJSON 파일을 디버깅할 때도 유용한 도구입니다.

GeoJSON 샘플 데이터는 다음과 같습니다.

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

특히 데이터가 다음과 같이 중첩되는 방식에 주목하세요. 하나의 `Feature` 안에 있는 `FeatureCollection`입니다. 해당 객체 안에는 `geometry` 가 있으며, `coordinates` 에는 위도와 경도를 나타내는 좌표가 들어 있습니다.

✅ GeoJSON을 만들 때 객체에서 `latitude` 와 `longitude` 의 순서에 유의하세요. 그렇지 않으면 지점이 올바른 위치에 표시되지 않습니다.! GeoJSON에서는 지점의 데이터가 다음 순서로 지정되어야 합니다. `lon,lat` 이 아니라 `lat,lon`.

`Geometry` 에는 단일 지점이나 다각형 등 다양한 유형이 있을 수 있습니다. 이 예시에서는 경도와 위도라는 두 좌표로 지정된 지점입니다.

✅ Azure Maps는 표준 GeoJSON 외에도 몇 가지 [향상된 기능](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) 을 지원하며, 여기에는 원이나 기타 도형을 그리는 기능도 포함됩니다.

## GeoJSON을 사용하여 지도에 GPS 데이터 표시하기

이제 이전 강의에서 만든 저장소의 데이터를 사용할 준비가 되었습니다. 다시 말씀드리면 데이터는 Blob Storage에 여러 파일로 저장되어 있으므로, 파일을 가져와 파싱해야 Azure Maps에서 데이터를 사용할 수 있습니다.

### 작업 - 웹 페이지에서 액세스할 수 있도록 저장소 구성하기

데이터를 가져오기 위해 스토리지에 요청하면 브라우저 콘솔에 오류가 표시되어 놀랄 수 있습니다. 외부 웹 앱이 데이터를 읽을 수 있도록 이 스토리지에서 [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) 권한을 설정해야 하기 때문입니다.

> 🎓 CORS는 "Cross-Origin Resource Sharing(교차 출처 리소스 공유)"의 약자로, 보안상의 이유로 보통 Azure에서 명시적으로 설정해야 합니다. 예상하지 못한 사이트가 데이터에 접근하지 못하도록 차단합니다.

1. 다음 명령을 실행하여 CORS를 활성화합니다:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    다음을 `<storage_name>` 스토리지 계정의 이름으로 바꾸세요. 다음을 `<key1>` 스토리지 계정의 계정 키로 바꾸세요.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### 과제 - 스토리지에서 GPS 데이터 불러오기

1. 전체 내용을 다음 코드로 바꾸세요: `init` 함수의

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

    다음을 `<storage_name>` 스토리지 계정의 이름으로 바꾸세요. 다음을 `<subscription_key>` Azure Maps 계정의 API 키로 바꾸세요.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. 스크립트 블록에 `loadJSON` 함수 아래에 `init` 함수를 추가하세요:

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

    이 함수는 가져오기 루틴에서 호출되어 JSON 데이터를 파싱하고, GeoJSON의 경도 및 위도 좌표로 읽을 수 있도록 변환합니다.
    파싱이 끝나면 데이터는 GeoJSON의 일부로 설정됩니다 `Feature`. 지도가 초기화되고 데이터가 표시하는 경로를 따라 작은 원들이 나타납니다:

1. 브라우저에서 HTML 페이지를 여세요. 지도가 로드된 다음 스토리지에서 모든 GPS 데이터를 불러와 지도에 표시합니다.

    ![시애틀 근처의 세인트 에드워드 주립공원 지도. 공원 가장자리를 따라 이어지는 경로를 원으로 표시](../../../../../translated_images/ko/map-path.896832e72dc696ff.webp)

> 💁 이 코드는 [code](../../../../../3-transport/lessons/3-visualize-location-data/code) 폴더에서 찾을 수 있습니다.

---

## 🚀 도전 과제

지도에 마커로 정적 데이터를 표시하는 것도 좋지만, 타임스탬프가 포함된 json 파일을 사용해 마커에 애니메이션을 적용하고 시간에 따른 경로를 표시하도록 이 웹 앱을 개선할 수 있을까요? 지도에서 애니메이션을 사용하는 [몇 가지 예제](https://azuremapscodesamples.azurewebsites.net/) 를 확인해 보세요.

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## 복습 및 자기 주도 학습

Azure Maps는 IoT 디바이스를 다룰 때 특히 유용합니다.

* 다음에서 활용 사례를 조사해 보세요: [Microsoft Docs의 Azure Maps 설명서](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* 다음 자료를 통해 지도 제작과 경유지에 대한 지식을 넓혀 보세요: [Microsoft Learn의 자기 주도 학습 모듈인 Azure Maps로 첫 경로 찾기 앱 만들기](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## 과제

[앱 배포](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->