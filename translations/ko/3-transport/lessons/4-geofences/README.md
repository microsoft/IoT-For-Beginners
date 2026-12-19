# 지오펜스

![이 강의의 개요를 담은 스케치노트](../../../../../translated_images/ko/lesson-14.63980c5150ae3c15.webp)

> 스케치노트 제작: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 크게 볼 수 있습니다.

이 동영상에서는 지오펜스와 Azure Maps에서 지오펜스를 사용하는 방법을 개괄적으로 살펴봅니다. 이 강의에서 다룰 주제는 다음과 같습니다.

[![Microsoft Developer IoT 쇼의 Azure Maps를 사용한 지오펜싱](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 위 이미지를 클릭하면 동영상을 볼 수 있습니다

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## 소개

지난 3개 강의에서는 IoT를 사용해 농장에서 가공 시설까지 농산물을 운반하는 트럭의 위치를 파악했습니다. GPS 데이터를 수집해 클라우드로 전송하여 저장하고 지도에 시각화했습니다. 공급망의 효율성을 높이는 다음 단계는 트럭이 가공 시설에 도착하려 할 때 알림을 받는 것입니다. 그러면 하역 작업에 필요한 인력이 지게차와 기타 장비를 준비해 차량이 도착하자마자 작업을 시작할 수 있습니다. 이렇게 하면 신속하게 하역할 수 있으며, 트럭과 운전자가 대기하는 데 비용을 지불하지 않아도 됩니다.

이번 강의에서는 지오펜스에 대해 알아봅니다. 지오펜스란 가공 시설에서 자동차로 2분 거리에 있는 지역과 같이 지정된 지리적 영역입니다. 또한 GPS 좌표가 지오펜스 안에 있는지 밖에 있는지 확인하는 방법을 배워 GPS 센서가 해당 영역에 도착했거나 영역을 벗어났는지 알아볼 수 있습니다.

이번 강의에서는 다음 내용을 다룹니다.

* [지오펜스란 무엇인가](#what-are-geofences)
* [지오펜스 정의하기](#defining-a-geofence)
* [지오펜스를 기준으로 지점 확인하기](#testing-points-against-a-geofence)
* [서버리스 코드에서 지오펜스 사용하기](#use-geofences-from-serverless-code)

> 🗑 이 프로젝트의 마지막 강의입니다. 따라서 이 강의와 과제를 완료한 후에는 클라우드 서비스를 정리하는 것을 잊지 마세요. 과제를 완료하려면 해당 서비스가 필요하므로 먼저 과제를 끝내세요.
>
> 필요한 경우 [프로젝트 정리 가이드](../../../clean-up.md) 에서 정리 방법을 확인하세요.

## 지오펜스란 무엇인가

지오펜스는 실제 지리적 영역을 둘러싸는 가상의 경계입니다. 지오펜스는 한 지점과 반경으로 정의되는 원일 수 있습니다 (예를 들어 건물을 중심으로 폭이 100m인 원)일 수도 있고, 학교 구역, 시 경계, 대학 캠퍼스 또는 사무실 단지 같은 영역을 덮는 다각형일 수도 있습니다.

![Microsoft 사옥 매장 주변의 원형 지오펜스와 Microsoft 서부 캠퍼스 주변의 다각형 지오펜스 예시](../../../../../translated_images/ko/geofence-examples.172fbc534665769f.webp)

> 💁 지오펜스인 줄 모르고 이미 사용해 본 적이 있을 수도 있습니다. iOS 미리 알림 앱이나 Google Keep에서 위치를 기준으로 미리 알림을 설정했다면 지오펜스를 사용한 것입니다. 이러한 앱은 지정한 위치를 기반으로 지오펜스를 설정하고 휴대전화가 그 안으로 들어오면 알림을 보냅니다.

차량이 지오펜스 안에 있는지 밖에 있는지 알아야 하는 이유는 다양합니다.

* 하역 준비 - 차량이 현장에 도착했다는 알림을 받으면 작업 인력이 하역 준비를 할 수 있어 차량의 대기 시간을 줄일 수 있습니다. 대기 시간을 줄이면 운전자가 하루 동안 더 많은 배송을 할 수 있습니다.
* 세금 준수 - 뉴질랜드와 같은 일부 국가에서는 공공 도로를 주행할 때 차량 중량을 기준으로 디젤 차량에 도로세를 부과합니다. 지오펜스를 사용하면 농장이나 벌목장 같은 사유지의 도로와 공공 도로에서 주행한 거리를 구분해 추적할 수 있습니다.
* 도난 감시 - 차량이 농장처럼 특정 구역에만 있어야 하는데 지오펜스를 벗어난다면 도난당했을 가능성이 있습니다.
* 위치 규정 준수 - 작업 현장, 농장 또는 공장의 일부 구역은 특정 차량의 출입이 금지될 수 있습니다. 예를 들어 유기농 작물을 재배하는 밭에 화학 비료와 살충제를 운반하는 차량이 들어오지 못하게 할 수 있습니다. 지오펜스에 진입하면 차량이 규정을 위반한 것이므로 운전자에게 알릴 수 있습니다.

✅ 지오펜스를 다른 용도로 사용할 방법을 생각해 볼 수 있나요?

지난 강의에서 GPS 데이터를 시각화하는 데 사용한 서비스인 Azure Maps에서는 지오펜스를 정의한 다음 지점이 지오펜스 안에 있는지 밖에 있는지 확인할 수 있습니다.

## 지오펜스 정의하기

지오펜스는 이전 강의에서 지도에 추가한 지점과 마찬가지로 GeoJSON을 사용해 정의합니다. 이 경우에는 `FeatureCollection` 형식의 `Point` 값으로 구성되는 것이 아니라 `FeatureCollection` 을 포함합니다. `Polygon`.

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

다각형의 각 지점은 배열 안에 경도와 위도 쌍으로 정의되며, 이 지점들은 배열 안에 들어가고 해당 배열은 다음과 같이 설정됩니다 `coordinates`에서 `Point` 지난 강의의 `coordinates` 에는 위도와 경도라는 2개의 값을 포함하는 배열이 있었습니다. 반면 `Polygon` 에는 경도와 위도라는 2개의 값을 포함하는 배열들의 배열이 있습니다.

> 💁 GeoJSON에서는 점에 `longitude, latitude` 을 사용한다는 점을 기억하세요. 점에는 `latitude, longitude`

다각형의 좌표 배열에는 다각형을 이루는 점의 수보다 항목이 하나 더 많습니다. 마지막 항목은 첫 번째 항목과 같아 다각형을 닫습니다. 예를 들어 직사각형에는 점이 5개 있습니다.

![좌표가 표시된 직사각형](../../../../../translated_images/ko/polygon-points.302193da381cb415.webp)

위 이미지에는 직사각형이 있습니다. 다각형 좌표는 왼쪽 위의 47,-122에서 시작해 오른쪽으로 47,-121, 아래쪽으로 46,-121, 다시 오른쪽으로 46,-122까지 이동한 다음, 시작점인 47,-122로 돌아갑니다. 따라서 다각형은 왼쪽 위, 오른쪽 위, 오른쪽 아래, 왼쪽 아래, 그리고 닫기 위한 왼쪽 위까지 총 5개의 점으로 구성됩니다.

✅ 집이나 학교 주변의 GeoJSON 다각형을 만들어 보세요. 다음과 같은 도구를 사용하세요: [GeoJSON.io](https://geojson.io/).

### 과제 - 지오펜스 정의하기

Azure Maps에서 지오펜스를 사용하려면 먼저 Azure Maps 계정에 업로드해야 합니다. 업로드하면 지오펜스를 기준으로 지점을 확인할 때 사용할 고유 ID를 받게 됩니다. Azure Maps에 지오펜스를 업로드하려면 Maps 웹 API를 사용해야 합니다. 다음과 같은 도구를 사용해 Azure Maps 웹 API를 호출할 수 있습니다: [curl](https://curl.se).

> 🎓 Curl은 웹 엔드포인트에 요청을 보내는 명령줄 도구입니다

1. Linux, macOS 또는 최신 버전의 Windows 10을 사용하고 있다면 curl이 이미 설치되어 있을 가능성이 큽니다. 터미널이나 명령줄에서 다음 명령을 실행해 확인하세요.

    ```sh
    curl --version
    ```

    curl 버전 정보가 표시되지 않으면 [curl 다운로드 페이지](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. 다각형이 포함된 GeoJSON 파일을 만드세요. GPS 센서를 사용해 테스트할 것이므로 현재 위치 주변에 다각형을 만드세요. 위에 제공된 GeoJSON 예제를 직접 편집해 만들거나 다음과 같은 도구를 사용할 수 있습니다: [GeoJSON.io](https://geojson.io/).

    GeoJSON에는 다음이 포함되어야 합니다 `FeatureCollection`여기에는 다음이 포함됩니다 `Feature` 다음 유형의 `geometry` 가 포함됩니다 `Polygon`.

    또한 <strong>반드시</strong> 요소도 추가해야 합니다 `properties` 요소와 같은 수준에 있는 `geometry` 을 포함해야 합니다 `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    을 사용하는 경우 [GeoJSON.io](https://geojson.io/)비어 있는 항목에 이 항목을 수동으로 추가해야 합니다 `properties` JSON 파일을 다운로드한 뒤 추가하거나 앱의 JSON 편집기에서 추가할 수 있습니다.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. 이 파일을 다음 이름으로 저장하세요 `geofence.json`, 그런 다음 터미널이나 콘솔에서 파일을 저장한 위치로 이동하세요.

1. 다음 curl 명령을 실행해 GeoFence를 만드세요.

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    바꾸세요 `<subscription_key>` URL의 값을 Azure Maps 계정의 API 키로 바꾸세요.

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

    > 🎓 웹 엔드포인트를 호출할 때는 다음을 추가해 호출에 매개 변수를 전달할 수 있습니다 `?` 키-값 쌍 앞에 `key=value`를 붙이고, 키-값 쌍은 다음 문자로 구분합니다 `&`.

1. Azure Maps는 이를 즉시 처리하지 않으므로 업로드 요청이 완료되었는지 확인해야 합니다. 확인할 때는 `location` 헤더에 제공된 URL을 사용하세요. 이 위치로 GET 요청을 보내 상태를 확인하세요. 구독 키를 다음 끝에 추가해야 합니다 `location` URL의 끝에 `&subscription-key=<subscription_key>` 을 추가하고 `<subscription_key>` 은 Azure Maps 계정의 API 키로 바꾸세요. 다음 명령을 실행하세요.

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    바꾸세요 `<location>` 의 값으로 `location` 헤더를, 그리고 `<subscription_key>` 은 Azure Maps 계정의 API 키로 바꾸세요.

1. 응답에서 다음 값을 확인하세요 `status` 의 값이 `Succeeded`이 아니면 1분 기다렸다가 다시 시도하세요.

1. 상태가 `Succeeded`로 반환되면 응답의 `resourceLocation` 을 확인하세요. 여기에는 고유 ID에 대한 세부 정보가 있습니다 (UDID라고도 합니다) GeoJSON 개체의 경우. UDID는 다음 뒤에 오는 값입니다 `metadata/`이며, 다음은 포함하지 않습니다 `api-version`. 예를 들어 `resourceLocation` 의 값이 다음과 같다면

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID는 다음과 같습니다 `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## 지오펜스를 기준으로 지점 확인하기

다각형을 Azure Maps에 업로드한 후에는 지점을 테스트해 지오펜스 안에 있는지 밖에 있는지 확인할 수 있습니다. 웹 API 요청을 보내면서 지오펜스의 UDID와 확인할 지점의 위도 및 경도를 전달하면 됩니다.

이 요청을 보낼 때 다음이라는 값을 전달할 수도 있습니다 `searchBuffer`. 이 값은 결과를 반환할 때 Maps API가 적용할 정확도를 지정합니다. GPS는 완벽하게 정확하지 않으므로 위치가 몇 미터 이상 벗어날 때도 있기 때문입니다. 검색 버퍼의 기본값은 50m이지만 0m에서 500m 사이의 값으로 설정할 수 있습니다.

API 호출에서 결과를 반환할 때 결과의 일부로 다음 항목을 받을 수 있습니다 `distance` 지오펜스 경계에서 가장 가까운 지점까지의 거리입니다. 지점이 지오펜스 바깥에 있으면 양수, 안에 있으면 음수입니다. 이 거리가 검색 버퍼보다 작으면 실제 거리가 미터 단위로 반환됩니다. 그렇지 않으면 값은 999 또는 -999입니다. 999는 지점이 검색 버퍼보다 더 바깥에 있다는 뜻이고, -999는 검색 버퍼보다 더 안쪽에 있다는 뜻입니다.

![검색 버퍼가 50m인 지오펜스](../../../../../translated_images/ko/search-buffer-and-distance.e6a79af3898183c7.webp)

위 이미지에서 지오펜스의 검색 버퍼는 50m입니다.

* 지오펜스 중심에 있고 검색 버퍼 안쪽에 충분히 들어온 지점의 거리는 **-999**
* 검색 버퍼에서 충분히 떨어진 지점의 거리는 **999**
* 지오펜스 안에 있으며 지오펜스에서 6m 떨어져 검색 버퍼 안에 있는 지점의 거리는 **6m입니다**
* 지오펜스 바깥에 있지만 지오펜스에서 39m 떨어져 검색 버퍼 안에 있는 지점의 거리는 **39m입니다**

차량 위치를 바탕으로 결정을 내릴 때는 지오펜스 경계까지의 거리를 알고, 이를 다른 GPS 측정값, 속도 및 도로 데이터와 함께 고려하는 것이 중요합니다.

예를 들어 GPS 측정값에 따르면 차량이 지오펜스 옆을 지나는 도로를 따라 주행 중이라고 가정해 보세요. 단일 GPS 값이 부정확해 차량 접근이 불가능한데도 차량이 지오펜스 안에 있다고 나타내면, 그 값은 무시할 수 있습니다.

![520번 도로에서 Microsoft 캠퍼스를 지나가는 차량의 GPS 경로. 도로를 따라 기록된 GPS 측정값 중 하나가 캠퍼스 안, 지오펜스 내부에 있습니다](../../../../../translated_images/ko/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

위 이미지에는 Microsoft 캠퍼스 일부를 덮는 지오펜스가 있습니다. 빨간색 선은 520번 도로를 따라 주행하는 트럭을 나타내며, 원은 GPS 측정값을 보여 줍니다. 대부분의 측정값은 520번 도로를 따라 정확하게 기록되었지만, 하나는 지오펜스 내부에서 부정확하게 기록되었습니다. 해당 측정값이 정확할 수는 없습니다. 트럭이 520번 도로에서 갑자기 캠퍼스로 들어갔다가 다시 520번 도로로 돌아올 수 있는 도로가 없기 때문입니다. 이 지오펜스를 확인하는 코드는 지오펜스 테스트 결과에 따라 조치를 취하기 전에 이전 측정값을 고려해야 합니다.

✅ GPS 측정값이 정확하다고 볼 수 있는지 확인하려면 어떤 추가 데이터를 확인해야 할까요?

### 작업 - 지오펜스에 대해 지점 테스트하기

1. 먼저 웹 API 쿼리의 URL을 작성합니다. 형식은 다음과 같습니다.

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    다음을 바꾸세요 `<subscription_key>` Azure Maps 계정의 API 키로 바꾸세요.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. curl을 사용하여 이 URL에 GET 요청을 보냅니다.

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 응답 코드가 다음과 같이 `BadRequest`표시되고 오류가 발생한다면:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > GeoJSON에 `properties` 섹션과 다음 항목이 `geometryId`누락된 것입니다. GeoJSON을 수정한 다음 위 단계를 반복하여 다시 업로드하고 새 UDID를 받아야 합니다.

1. 응답에는 `geometries`목록이 포함됩니다. 각 항목은 지오펜스를 만드는 데 사용된 GeoJSON에 정의된 각 다각형에 해당합니다. 각 지오메트리에는 관심 있는 필드가 3개 있습니다. `distance`, `nearestLat` 및 `nearestLon`.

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

    * `nearestLat` 그리고 `nearestLon` 은 테스트 중인 위치에서 가장 가까운 지오펜스 경계의 점의 위도와 경도입니다.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. 지오펜스 내부와 외부의 위치를 사용하여 이 작업을 여러 번 반복합니다.

## 서버리스 코드에서 지오펜스 사용하기

이제 Functions 앱에 새 트리거를 추가하여 IoT Hub GPS 이벤트 데이터를 지오펜스와 비교해 테스트할 수 있습니다.

### 소비자 그룹

이전 단원에서 살펴봤듯이 IoT Hub에서는 허브가 수신했지만 처리하지 않은 이벤트를 다시 재생할 수 있습니다. 하지만 여러 트리거가 연결되면 어떻게 될까요? 어떤 트리거가 어떤 이벤트를 처리했는지 어떻게 알 수 있을까요?

답은 알 수 없다는 것입니다! 대신 이벤트를 읽기 위한 별도의 연결을 여러 개 정의할 수 있으며, 각 연결은 읽지 않은 메시지의 재생을 관리할 수 있습니다. 이를 *소비자 그룹*. 이라고 합니다. 엔드포인트에 연결할 때 연결할 소비자 그룹을 지정할 수 있습니다. 애플리케이션의 각 구성 요소는 서로 다른 소비자 그룹에 연결합니다

![같은 메시지를 3개의 소비자 그룹에 배포하고, 각 그룹에서 3개의 서로 다른 Functions 앱으로 전달하는 IoT Hub](../../../../../translated_images/ko/consumer-groups.a3262e26fc27ba20.webp)

이론적으로는 최대 5개의 애플리케이션이 각 소비자 그룹에 연결할 수 있으며, 메시지가 도착할 때마다 모두 메시지를 받습니다. 메시지가 중복 처리되지 않도록 각 소비자 그룹에 하나의 애플리케이션만 액세스하게 하는 것이 좋습니다. 이렇게 하면 애플리케이션을 다시 시작할 때 대기 중인 모든 메시지가 올바르게 처리됩니다. 예를 들어 Functions 앱을 로컬에서 실행하면서 클라우드에서도 실행하면 두 앱 모두 메시지를 처리하여 스토리지 계정에 Blob이 중복 저장됩니다.

이전에 만든 IoT Hub 트리거의 `function.json` 파일을 살펴보면 Event Hub 트리거 바인딩 섹션에서 소비자 그룹을 확인할 수 있습니다.

```json
"consumerGroup": "$Default"
```

IoT Hub를 만들면 기본적으로 `$Default` 소비자 그룹이 생성됩니다. 트리거를 추가로 만들려면 새 소비자 그룹을 사용하면 됩니다.

> 💁 이 단원에서는 GPS 데이터를 저장하는 데 사용한 함수와 다른 함수를 사용하여 지오펜스를 테스트합니다. 이는 소비자 그룹을 사용하는 방법과 코드를 분리하여 더 쉽게 읽고 이해하는 방법을 보여 주기 위한 것입니다. 프로덕션 애플리케이션에서는 여러 가지 방식으로 이를 설계할 수 있습니다. 두 작업을 하나의 함수에 넣거나, 스토리지 계정 트리거로 함수를 실행해 지오펜스를 확인하거나, 여러 함수를 사용할 수 있습니다. '올바른 방법'은 없으며 나머지 애플리케이션과 요구 사항에 따라 달라집니다.

### 작업 - 새 소비자 그룹 만들기

1. 다음 명령을 실행하여 IoT Hub에 `geofence` 라는 새 소비자 그룹을 만듭니다.

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    다음을 바꾸세요 `<hub_name>` 사용한 IoT Hub 이름으로 바꾸세요.

1. IoT Hub의 모든 소비자 그룹을 보려면 다음 명령을 실행하세요.

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    다음을 바꾸세요 `<hub_name>` 사용한 IoT Hub 이름으로 바꾸세요. 모든 소비자 그룹이 나열됩니다.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 이전 단원에서 IoT Hub 이벤트 모니터를 실행했을 때 `$Default` 소비자 그룹에 연결되었습니다. 그래서 이벤트 모니터와 이벤트 트리거를 동시에 실행할 수 없습니다. 둘 다 실행하려면 모든 함수 앱에 다른 소비자 그룹을 사용하고, 이벤트 모니터에는 `$Default` 를 유지하면 됩니다.

### 작업 - 새 IoT Hub 트리거 만들기

1. 이전에 만든 `gps-trigger` 함수 앱에 새 IoT Hub 이벤트 트리거를 추가합니다. 이 함수의 이름을 `geofence-trigger`.

    > ⚠️ 필요한 경우 [프로젝트 2, 단원 5의 IoT Hub 이벤트 트리거 만들기 지침을 참조하세요](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. IoT Hub 연결 문자열을 `function.json` 파일에서 구성합니다. 이 `local.settings.json` 은 Function App의 모든 트리거에서 공유됩니다.

1. 의 값을 업데이트하여 `consumerGroup` 파일에서 새 `function.json` 소비자 그룹을 참조하도록 합니다. `geofence` 를 지정합니다:

    ```json
    "consumerGroup": "geofence"
    ```

1. 이 트리거에서는 Azure Maps 계정의 구독 키를 사용해야 하므로 `local.settings.json` 파일에 `MAPS_KEY`.

1. 이라는 새 항목을 추가합니다. Functions 앱을 실행하여 연결되고 메시지를 처리하는지 확인합니다. 이전 단원의 `iot-hub-trigger` 도 실행되어 Blob을 스토리지에 업로드합니다.

    > Blob 스토리지에 GPS 측정값이 중복 저장되지 않도록 클라우드에서 실행 중인 Functions 앱을 중지할 수 있습니다. 다음 명령을 사용하세요.
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 다음을 바꾸세요 `<functions_app_name>` 사용한 Functions 앱 이름으로 바꾸세요.
    >
    > 나중에 다음 명령으로 다시 시작할 수 있습니다.
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 다음을 바꾸세요 `<functions_app_name>` 사용한 Functions 앱 이름으로 바꾸세요.

### 작업 - 트리거에서 지오펜스 테스트하기

이 단원 앞부분에서는 curl을 사용하여 지오펜스를 쿼리하고 지점이 내부에 있는지 외부에 있는지 확인했습니다. 트리거 내부에서도 비슷한 웹 요청을 보낼 수 있습니다.

1. 지오펜스를 쿼리하려면 UDID가 필요합니다. `local.settings.json` 파일에 `GEOFENCE_UDID` 이라는 새 항목을 추가하고 이 값을 지정합니다.

1. 새 `__init__.py` 트리거의 `geofence-trigger` 파일을 엽니다.

1. 파일 맨 위에 다음 import를 추가합니다.

    ```python
    import json
    import os
    import requests
    ```

    이 `requests` 패키지를 사용하면 웹 API를 호출할 수 있습니다. Azure Maps에는 Python SDK가 없으므로 Python 코드에서 사용하려면 웹 API를 호출해야 합니다.

1. 다음 두 줄을 `main` 메서드의 시작 부분에 추가하여 Maps 구독 키를 가져옵니다.

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. 의 `for event in events` 루프 안에 다음 코드를 추가하여 각 이벤트에서 위도와 경도를 가져옵니다.

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    이 코드는 이벤트 본문의 JSON을 사전으로 변환한 다음 `lat` 및 `lon` 을 `gps` 필드에서 추출합니다.

1. 을 사용할 때는 `requests`curl에서처럼 긴 URL을 작성하는 대신 URL 부분만 사용하고 매개 변수를 사전으로 전달할 수 있습니다. 호출할 URL을 정의하고 매개 변수를 구성하는 다음 코드를 추가합니다.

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

    의 항목은 `params` 사전에 지정되며, curl로 웹 API를 호출할 때 사용한 키-값 쌍과 일치합니다.

1. 웹 API를 호출하는 다음 코드 줄을 추가합니다.

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    이 코드는 매개 변수와 함께 URL을 호출하고 응답 객체를 가져옵니다.

1. 그 아래에 다음 코드를 추가합니다.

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

    이 코드는 지오메트리가 하나라고 가정하고 해당 단일 지오메트리에서 거리를 추출합니다. 그런 다음 거리에 따라 서로 다른 메시지를 기록합니다.

1. 이 코드를 실행합니다. 로깅 출력에서 GPS 좌표가 지오펜스 내부에 있는지 외부에 있는지 확인할 수 있으며, 지점이 50m 이내에 있으면 거리가 표시됩니다. GPS 센서의 위치에 따라 지오펜스를 바꿔 가며 이 코드를 테스트해 보세요. 센서를 움직여 보거나 (예를 들어 휴대폰의 Wi-Fi에 테더링하거나 가상 IoT 장치에서 좌표를 다르게 지정해 보세요) 변화가 있는지 확인합니다.

1. 준비가 되면 이 코드를 클라우드의 Functions 앱에 배포합니다. 새 애플리케이션 설정을 배포하는 것도 잊지 마세요.

    > ⚠️ 필요한 경우 [프로젝트 2, 단원 5의 애플리케이션 설정 업로드 지침을 참조하세요](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ 필요한 경우 [프로젝트 2, 단원 5의 Functions 앱 배포 지침을 참조하세요](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다: [코드/functions](../../../../../3-transport/lessons/4-geofences/code/functions) 폴더.

---

## 🚀 도전 과제

이 단원에서는 다각형이 하나인 GeoJSON 파일을 사용하여 지오펜스 하나를 추가했습니다. 여러 다각형의 `geometryId` 값이 `properties` 섹션에서 서로 다르기만 하면 여러 다각형을 한 번에 업로드할 수 있습니다.

다각형이 여러 개 있는 GeoJSON 파일을 업로드하고 GPS 좌표와 가장 가까운 다각형 또는 좌표가 포함된 다각형을 찾도록 코드를 수정해 보세요.

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## 복습 및 자기 학습

* 지오펜스와 몇 가지 사용 사례에 대해 자세히 알아보려면 다음을 읽어 보세요: [Wikipedia의 지오펜싱 페이지](https://en.wikipedia.org/wiki/Geo-fence).
* Azure Maps 지오펜싱 API에 대해 자세히 알아보려면 다음을 읽어 보세요: [Microsoft Azure Maps Spatial - Get Geofence 문서](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* 소비자 그룹에 대해 자세히 알아보려면 다음을 읽어 보세요: [Microsoft 문서의 Azure Event Hubs 기능 및 용어 - 이벤트 소비자 문서](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## 과제

[Twilio를 사용하여 알림 보내기](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->