# 지오펜스

![이 강의의 개요를 담은 스케치노트](../../../../../translated_images/ko/lesson-14.63980c5150ae3c15.webp)

> 스케치노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 크게 볼 수 있습니다.

이 동영상에서는 지오펜스와 Azure Maps에서 지오펜스를 사용하는 방법을 개괄적으로 설명합니다. 이 강의에서 다룰 내용은 다음과 같습니다.

[![Microsoft Developer IoT 쇼에서 소개하는 Azure Maps 지오펜싱](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 위 이미지를 클릭하여 동영상을 시청하세요

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## 소개

지난 3개 강의에서는 IoT를 사용해 농장에서 가공 시설까지 농산물을 운반하는 트럭의 위치를 파악했습니다. GPS 데이터를 수집해 클라우드로 전송하여 저장하고 지도에 시각화했습니다. 공급망 효율성을 높이기 위한 다음 단계는 트럭이 가공 시설에 도착하기 직전에 알림을 받는 것입니다. 그러면 하역 작업에 필요한 인원이 지게차와 기타 장비를 준비해 차량이 도착하자마자 하역을 시작할 수 있습니다. 이렇게 하면 신속하게 하역할 수 있어 트럭과 운전자가 기다리는 동안 비용을 지불하지 않아도 됩니다.

이 강의에서는 지오펜스에 대해 알아봅니다. 지오펜스란 가공 시설에서 차로 2분 거리에 있는 구역처럼 정의된 지리적 영역입니다. GPS 좌표가 지오펜스 안에 있는지 밖에 있는지 확인하는 방법도 배워 GPS 센서가 해당 영역에 도착했는지 또는 영역을 벗어났는지 알아볼 수 있습니다.

이 강의에서 다룰 내용:

* [지오펜스란 무엇인가](#what-are-geofences)
* [지오펜스 정의하기](#defining-a-geofence)
* [지오펜스에 대해 지점 확인하기](#testing-points-against-a-geofence)
* [서버리스 코드에서 지오펜스 사용하기](#use-geofences-from-serverless-code)

> 🗑 이 강의는 이 프로젝트의 마지막 강의입니다. 따라서 강의와 과제를 마친 뒤에는 클라우드 서비스를 정리하는 것을 잊지 마세요. 과제를 완료하는 데 서비스가 필요하므로 먼저 과제를 끝내세요.
>
> 필요한 경우 [프로젝트 정리 가이드](../../../clean-up.md) 에서 정리 방법을 확인하세요.

## 지오펜스란 무엇인가

지오펜스는 실제 지리적 영역을 둘러싼 가상의 경계입니다. 지오펜스는 지점과 반경으로 정의되는 원일 수 있습니다 (예를 들어 건물 주변의 폭 100m 원)이거나 학교 구역, 도시 경계 또는 대학교나 사무실 캠퍼스와 같은 영역을 포함하는 다각형일 수 있습니다.

![Microsoft 회사 매장 주변의 원형 지오펜스와 Microsoft 서부 캠퍼스 주변의 다각형 지오펜스 예시](../../../../../translated_images/ko/geofence-examples.172fbc534665769f.webp)

> 💁 이미 모르는 사이에 지오펜스를 사용했을 수도 있습니다. iOS 미리 알림 앱이나 Google Keep에서 위치를 기반으로 알림을 설정했다면 지오펜스를 사용한 것입니다. 이러한 앱은 지정된 위치를 기준으로 지오펜스를 설정하고 휴대전화가 지오펜스에 진입하면 알림을 보냅니다.

차량이 지오펜스 안에 있는지 밖에 있는지 알고 싶은 이유는 다양합니다.

* 하역 준비 - 차량이 현장에 도착했다는 알림을 받으면 작업 인원이 하역을 준비할 수 있어 차량의 대기 시간을 줄일 수 있습니다. 대기 시간이 줄어들면 운전자는 하루에 더 많은 배송을 할 수 있습니다.
* 세금 규정 준수 - 뉴질랜드와 같은 일부 국가에서는 디젤 차량이 공공 도로를 주행할 때만 차량 중량을 기준으로 도로세를 부과합니다. 지오펜스를 사용하면 농장이나 벌목장 같은 사유지 도로가 아닌 공공 도로에서 주행한 거리를 추적할 수 있습니다.
* 도난 감시 - 차량이 농장처럼 특정 구역에만 있어야 하는데 지오펜스를 벗어난다면 도난당했을 수 있습니다.
* 위치 규정 준수 - 작업 현장, 농장 또는 공장의 일부 구역은 특정 차량의 출입이 금지될 수 있습니다. 예를 들어 인공 비료와 살충제를 운반하는 차량은 유기농 농산물을 재배하는 밭에 들어가지 못하게 할 수 있습니다. 지오펜스에 진입하면 차량이 규정을 위반한 것이므로 운전자에게 알림을 보낼 수 있습니다.

✅ 지오펜스를 다른 용도로 사용할 방법이 떠오르나요?

지난 강의에서 GPS 데이터를 시각화하는 데 사용한 서비스인 Azure Maps를 사용하면 지오펜스를 정의한 다음 지점이 지오펜스 안에 있는지 밖에 있는지 확인할 수 있습니다.

## 지오펜스 정의하기

지오펜스는 이전 강의에서 지도에 추가한 점과 마찬가지로 GeoJSON을 사용해 정의합니다. 이 경우에는 `FeatureCollection` 의 `Point` 값으로 이루어진 것이 아니라 `FeatureCollection` 을 포함하는 `Polygon`.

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

다각형의 각 지점은 배열에서 경도와 위도의 쌍으로 정의되며, 이러한 지점은 `coordinates`로 설정된 배열 안에 있습니다. `Point` 의 경우 `coordinates` 는 다각형의 `Polygon` 에는 경도와 위도 값 두 개가 들어 있는 배열들의 배열이 있습니다.

> 💁 GeoJSON에서는 지점에 `longitude, latitude` 을 사용한다는 점을 기억하세요. `latitude, longitude`

다각형의 좌표 배열에는 항상 다각형의 지점 수보다 항목이 하나 더 많으며, 마지막 항목은 첫 번째 항목과 같아 다각형을 닫습니다. 예를 들어 직사각형에는 지점이 5개 있습니다.

![좌표가 표시된 직사각형](../../../../../translated_images/ko/polygon-points.302193da381cb415.webp)

위 이미지에서 직사각형의 좌표는 왼쪽 위의 47,-122에서 시작해 오른쪽으로 이동하여 47,-121, 아래로 이동하여 46,-121, 오른쪽으로 이동하여 46,-122가 된 다음 시작점인 47,-122로 돌아갑니다. 따라서 다각형은 왼쪽 위, 오른쪽 위, 오른쪽 아래, 왼쪽 아래, 그리고 도형을 닫기 위한 왼쪽 위까지 총 5개의 지점으로 이루어집니다.

✅ 집이나 학교 주변을 둘러싸는 GeoJSON 다각형을 만들어 보세요. 다음과 같은 도구를 사용할 수 있습니다. [GeoJSON.io](https://geojson.io/).

### 과제 - 지오펜스 정의하기

Azure Maps에서 지오펜스를 사용하려면 먼저 Azure Maps 계정에 업로드해야 합니다. 업로드하면 지점이 지오펜스에 속하는지 확인할 때 사용할 고유 ID를 받게 됩니다. Azure Maps에 지오펜스를 업로드하려면 Maps 웹 API를 사용해야 합니다. 다음과 같은 도구를 사용하여 Azure Maps 웹 API를 호출할 수 있습니다. [curl](https://curl.se).

> 🎓 Curl은 웹 엔드포인트에 요청을 보내는 명령줄 도구입니다.

1. Linux, macOS 또는 최신 버전의 Windows 10을 사용한다면 curl이 이미 설치되어 있을 것입니다. 설치 여부를 확인하려면 터미널이나 명령줄에서 다음을 실행하세요.

    ```sh
    curl --version
    ```

    curl 다운로드 페이지에서 다운로드하여 설치해야 합니다. [curl 다운로드 페이지](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. 다각형이 포함된 GeoJSON 파일을 만드세요. GPS 센서를 사용해 이를 테스트할 것이므로 현재 위치 주변을 둘러싸는 다각형을 만드세요. 위에 제시된 GeoJSON 예제를 편집해 직접 만들거나 다음과 같은 도구를 사용할 수 있습니다. [GeoJSON.io](https://geojson.io/).

    GeoJSON에는 `FeatureCollection`이 포함되어야 하며, 여기에는 `Feature` 이 포함되어야 합니다. 유형은 `geometry` 이어야 합니다. `Polygon`.

    또한 <strong>반드시</strong> 요소도 추가해야 합니다. 이 요소는 `properties` 요소와 같은 수준에 있어야 하며, 여기에는 `geometry` 이 포함되어야 합니다. `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    을 사용하는 경우 [GeoJSON.io](https://geojson.io/)빈 `properties` 요소에 이 항목을 직접 추가해야 합니다. JSON 파일을 다운로드한 뒤 추가하거나 앱의 JSON 편집기에서 추가할 수 있습니다.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. 이 파일을 `geofence.json`로 저장하고 터미널이나 콘솔에서 저장된 위치로 이동하세요.

1. 지오펜스를 만들려면 다음 curl 명령을 실행하세요.

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    바꾸세요 `<subscription_key>` URL의 이 부분을 Azure Maps 계정의 API 키로 바꾸세요.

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

    > 🎓 웹 엔드포인트를 호출할 때는 호출에 `?` 를 추가한 다음 키-값 쌍을 `key=value`로 구분하여 매개변수를 전달할 수 있습니다. `&`.

1. Azure Maps는 이 작업을 즉시 처리하지 않으므로 `location` 헤더에 지정된 URL을 사용해 업로드 요청이 완료되었는지 확인해야 합니다. 상태를 확인하려면 해당 위치에 GET 요청을 보내세요. 구독 키를 `location` URL 끝에 `&subscription-key=<subscription_key>` 을 추가하여 붙여야 합니다. `<subscription_key>` 을 Azure Maps 계정의 API 키로 바꾸고 다음 명령을 실행하세요.

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    바꾸세요 `<location>` 을 `location` 헤더의 값으로, `<subscription_key>` 을 Azure Maps 계정의 API 키로 바꾸세요.

1. 응답에서 `status` 의 값을 확인하세요. 값이 `Succeeded`이 아니면 1분 기다렸다가 다시 시도하세요.

1. 상태가 `Succeeded`로 반환되면 응답의 `resourceLocation` 을 확인하세요. 여기에는 고유 ID에 대한 세부 정보가 포함됩니다. (UDID라고도 함) GeoJSON 개체의 UDID입니다. UDID는 `metadata/`뒤에 오는 값이며 `api-version`은 포함하지 않습니다. 예를 들어 `resourceLocation` 가 다음과 같다면:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID는 `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## 지오펜스에 대해 지점 확인하기

다각형을 Azure Maps에 업로드한 뒤에는 지점이 지오펜스 안에 있는지 밖에 있는지 확인할 수 있습니다. 이를 위해 웹 API 요청을 보내면서 지오펜스의 UDID와 확인하려는 지점의 위도 및 경도를 전달합니다.

이 요청을 보낼 때는 `searchBuffer`라는 값도 전달할 수 있습니다. 이 값은 결과를 반환할 때 Maps API가 얼마나 정확하게 처리할지 지정합니다. GPS는 완벽하게 정확하지 않으며 위치가 몇 미터 이상 벗어날 때도 있기 때문입니다. 검색 버퍼의 기본값은 50m이지만 0m에서 500m 사이의 값으로 설정할 수 있습니다.

API 호출의 결과가 반환되면 결과의 일부로 `distance` 이 포함됩니다. 이는 지오펜스 경계의 가장 가까운 지점까지의 거리로, 지점이 지오펜스 밖에 있으면 양수, 안에 있으면 음수입니다. 이 거리가 검색 버퍼보다 작으면 실제 거리가 미터 단위로 반환되고, 그렇지 않으면 값은 999 또는 -999가 됩니다. 999는 지점이 검색 버퍼보다 더 멀리 지오펜스 밖에 있음을, -999는 검색 버퍼보다 더 멀리 지오펜스 안에 있음을 의미합니다.

![안쪽에 50m 검색 버퍼가 있는 지오펜스](../../../../../translated_images/ko/search-buffer-and-distance.e6a79af3898183c7.webp)

위 이미지에서 지오펜스에는 50m 검색 버퍼가 설정되어 있습니다.

* 지오펜스 중앙에 있고 검색 버퍼 안쪽 깊숙이 있는 지점의 거리는 **-999**
* 검색 버퍼에서 멀리 떨어진 바깥쪽 지점의 거리는 **999**
* 지오펜스 안쪽이면서 검색 버퍼 안에 있고 지오펜스에서 6m 떨어진 지점의 거리는 **6m**
* 지오펜스 바깥쪽이면서 검색 버퍼 안에 있고 지오펜스에서 39m 떨어진 지점의 거리는 **39m**

지오펜스 경계까지의 거리를 파악하고, 차량 위치를 바탕으로 결정을 내릴 때 다른 GPS 측정값, 속도, 도로 데이터와 같은 정보도 함께 고려하는 것이 중요합니다.

예를 들어 GPS 측정값에 차량이 지오펜스 옆을 지나는 도로를 따라 주행하는 것으로 나타났다고 가정해 보세요. GPS 값 하나가 부정확해 차량이 지오펜스 안에 있는 것으로 표시되더라도, 차량이 진입할 수 없는 곳이라면 해당 값은 무시할 수 있습니다.

![520번 도로에서 Microsoft 캠퍼스를 지나가는 차량의 GPS 경로. 도로를 따라 기록된 GPS 위치 중 하나가 지오펜스 안의 캠퍼스에 표시되어 있음](../../../../../translated_images/ko/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

위 이미지에는 Microsoft 캠퍼스 일부를 둘러싼 지오펜스가 있습니다. 빨간 선은 520번 도로를 따라 주행하는 트럭을 나타내고, 원은 GPS 위치 기록을 보여 줍니다. 대부분은 정확하게 520번 도로를 따라 기록되었지만, 부정확한 위치 하나가 지오펜스 안에 있습니다. 이 위치 기록은 올바를 수 없습니다. 트럭이 520번 도로에서 갑자기 캠퍼스로 빠져나갔다가 다시 520번 도로로 돌아올 만한 도로가 없기 때문입니다. 이 지오펜스를 확인하는 코드는 지오펜스 테스트 결과에 따라 동작하기 전에 이전 위치 기록을 고려해야 합니다.

✅ GPS 위치 기록이 올바른지 판단하려면 어떤 추가 데이터를 확인해야 할까요?

### 작업 - 지오펜스에 대해 지점 테스트하기

1. 먼저 웹 API 쿼리의 URL을 구성합니다. 형식은 다음과 같습니다.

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

    > 💁 다음 응답 코드가 표시되고 `BadRequest`오류 메시지가 다음과 같다면:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > GeoJSON에 다음 섹션이 `properties` 누락된 것입니다. `geometryId`GeoJSON을 수정한 다음 위 단계를 반복하여 다시 업로드하고 새 UDID를 받아야 합니다.

1. 응답에는 `geometries`목록이 포함됩니다. 각 항목은 지오펜스를 만드는 데 사용한 GeoJSON에 정의된 각 다각형에 해당합니다. 각 도형에서 중요한 필드는 3개이며, `distance`, `nearestLat` 및 `nearestLon`.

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

    * `nearestLat` 그리고 `nearestLon` 는 테스트 대상 위치와 가장 가까운 지오펜스 경계상의 한 지점의 위도와 경도입니다.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. 지오펜스 안팎의 위치를 사용하여 여러 번 반복합니다.

## 서버리스 코드에서 지오펜스 사용하기

이제 Functions 앱에 새 트리거를 추가하여 IoT Hub의 GPS 이벤트 데이터를 지오펜스와 대조해 테스트할 수 있습니다.

### 소비자 그룹

이전 단원에서 배웠듯이 IoT Hub에서는 허브가 수신했지만 처리되지 않은 이벤트를 다시 재생할 수 있습니다. 하지만 여러 트리거가 연결되면 어떻게 될까요? 어떤 트리거가 어떤 이벤트를 처리했는지 어떻게 알 수 있을까요?

답은 알 수 없다는 것입니다! 대신 이벤트를 읽기 위한 별도의 연결을 여러 개 정의할 수 있으며, 각 연결은 읽지 않은 메시지를 다시 재생할 수 있습니다. 이를 *소비자 그룹*. 이라고 합니다. 엔드포인트에 연결할 때 연결할 소비자 그룹을 지정할 수 있습니다. 애플리케이션의 각 구성 요소는 서로 다른 소비자 그룹에 연결합니다

![동일한 메시지를 3개의 소비자 그룹을 통해 3개의 서로 다른 함수 앱에 전달하는 IoT Hub](../../../../../translated_images/ko/consumer-groups.a3262e26fc27ba20.webp)

이론상 각 소비자 그룹에는 최대 5개의 애플리케이션이 연결될 수 있으며, 메시지가 도착하면 모두 메시지를 받습니다. 메시지가 중복 처리되는 것을 방지하고 재시작 시 대기 중인 모든 메시지가 올바르게 처리되도록 하려면 각 소비자 그룹에 하나의 애플리케이션만 액세스하도록 하는 것이 좋습니다. 예를 들어 Functions 앱을 로컬에서 실행하면서 클라우드에서도 실행하면 두 앱이 모두 메시지를 처리하여 스토리지 계정에 중복된 blob이 저장됩니다.

이전에 만든 IoT Hub 트리거의 `function.json` 파일을 살펴보면 이벤트 허브 트리거 바인딩 섹션에서 소비자 그룹을 확인할 수 있습니다.

```json
"consumerGroup": "$Default"
```

IoT Hub를 만들면 기본적으로 `$Default` 소비자 그룹이 생성됩니다. 트리거를 추가하려면 새 소비자 그룹을 사용하면 됩니다.

> 💁 이 단원에서는 GPS 데이터를 저장하는 데 사용한 함수와 다른 함수를 사용하여 지오펜스를 테스트합니다. 이는 소비자 그룹을 사용하는 방법과 코드를 분리하여 더 쉽게 읽고 이해할 수 있도록 하는 방법을 보여 주기 위한 것입니다. 프로덕션 애플리케이션에서는 두 작업을 하나의 함수에 넣거나, 스토리지 계정 트리거를 사용해 지오펜스를 확인하는 함수를 실행하거나, 여러 함수를 사용하는 등 다양한 방식으로 아키텍처를 구성할 수 있습니다. 정답은 하나가 아니며, 나머지 애플리케이션과 요구 사항에 따라 달라집니다.

### 작업 - 새 소비자 그룹 만들기

1. 다음 명령을 실행하여 IoT Hub에 `geofence` 이라는 새 소비자 그룹을 만듭니다.

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    다음을 바꾸세요 `<hub_name>` 사용 중인 IoT Hub 이름으로 바꾸세요.

1. IoT Hub의 모든 소비자 그룹을 보려면 다음 명령을 실행합니다.

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    다음을 바꾸세요 `<hub_name>` 사용 중인 IoT Hub 이름으로 바꾸세요. 모든 소비자 그룹이 나열됩니다.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 이전 단원에서 IoT Hub 이벤트 모니터를 실행했을 때 `$Default` 소비자 그룹에 연결되었습니다. 따라서 이벤트 모니터와 이벤트 트리거를 동시에 실행할 수 없었던 것입니다. 둘 다 실행하려면 모든 함수 앱에 다른 소비자 그룹을 사용하고, 이벤트 모니터에는 `$Default` 를 유지하세요.

### 작업 - 새 IoT Hub 트리거 만들기

1. 이전에 만든 `gps-trigger` 함수 앱에 새 IoT Hub 이벤트 트리거를 추가합니다. 이 함수의 이름을 `geofence-trigger`.

    > ⚠️ 필요하면 [프로젝트 2, 단원 5의 IoT Hub 이벤트 트리거 만들기 지침을 참조하세요](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. 에서 IoT Hub 연결 문자열을 구성합니다. 이 `function.json` 파일의 `local.settings.json` 은 Function App의 모든 트리거에서 공유됩니다.

1. 의 값을 `consumerGroup` 파일에서 업데이트하여 새 `function.json` 를 참조하도록 합니다. `geofence` 소비자 그룹:

    ```json
    "consumerGroup": "geofence"
    ```

1. 이 트리거에서 Azure Maps 계정의 구독 키를 사용해야 하므로, `local.settings.json` 파일에 `MAPS_KEY`.

1. 이라는 새 항목을 추가합니다. Functions 앱을 실행하여 연결되고 메시지가 처리되는지 확인합니다. 이전 단원의 `iot-hub-trigger` 도 실행되어 blob을 스토리지에 업로드합니다.

    > blob 스토리지에 GPS 위치 기록이 중복 저장되지 않게 하려면 클라우드에서 실행 중인 Functions 앱을 중지할 수 있습니다. 다음 명령을 사용하세요.
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 다음을 바꾸세요 `<functions_app_name>` 사용 중인 Functions 앱 이름으로 바꾸세요.
    >
    > 나중에 다음 명령을 사용하여 다시 시작할 수 있습니다.
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 다음을 바꾸세요 `<functions_app_name>` 사용 중인 Functions 앱 이름으로 바꾸세요.

### 작업 - 트리거에서 지오펜스 테스트하기

이 단원 앞부분에서는 curl을 사용해 지오펜스를 쿼리하고 지점이 안쪽에 있는지 바깥쪽에 있는지 확인했습니다. 트리거 내부에서도 비슷한 웹 요청을 보낼 수 있습니다.

1. 지오펜스를 쿼리하려면 해당 지오펜스의 UDID가 필요합니다. 파일에 새 항목을 추가하고 `local.settings.json` 라는 이름을 지정한 다음 `GEOFENCE_UDID` 이 값을 입력합니다.

1. 새 `__init__.py` 트리거의 `geofence-trigger` 파일을 엽니다.

1. 파일 맨 위에 다음 import를 추가합니다.

    ```python
    import json
    import os
    import requests
    ```

    패키지를 사용하면 웹 API를 호출할 수 있습니다. Azure Maps에는 Python SDK가 없으므로 Python 코드에서 사용하려면 웹 API를 호출해야 합니다. `requests` 패키지를 사용하면 웹 API를 호출할 수 있습니다. Azure Maps에는 Python SDK가 없으므로 Python 코드에서 사용하려면 웹 API를 호출해야 합니다.

1. 다음 두 줄을 `main` 메서드의 시작 부분에 추가하여 Maps 구독 키를 가져옵니다.

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. 반복문 안에 있는 `for event in events` 각 이벤트에서 위도와 경도를 가져오려면 다음 코드를 추가합니다.

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    이 코드는 이벤트 본문의 JSON을 사전으로 변환한 다음 `lat` 및 `lon` 필드에서 `gps` 를 추출합니다.

1. 을 사용할 때는 `requests`curl에서처럼 긴 URL을 구성하는 대신 URL 부분만 사용하고 매개 변수를 사전으로 전달할 수 있습니다. 호출할 URL을 정의하고 매개 변수를 구성하는 다음 코드를 추가합니다.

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

    사전에 있는 항목은 `params` curl을 통해 웹 API를 호출할 때 사용한 키-값 쌍과 일치합니다.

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

    이 코드는 도형이 하나라고 가정하고 해당 도형 하나에서 거리를 추출합니다. 그런 다음 거리에 따라 서로 다른 메시지를 기록합니다.

1. 이 코드를 실행합니다. 로깅 출력에서 GPS 좌표가 지오펜스 안에 있는지 바깥에 있는지 확인할 수 있으며, 지점이 50m 이내에 있으면 거리도 표시됩니다. GPS 센서 위치에 따라 지오펜스를 달리하거나 센서를 움직여 이 코드를 테스트해 보세요. (예를 들어 휴대폰의 Wi-Fi에 테더링하거나 가상 IoT 장치에서 다른 좌표를 사용해 보세요.) 변화가 나타나는지 확인합니다.

1. 준비되면 이 코드를 클라우드의 Functions 앱에 배포합니다. 새 애플리케이션 설정도 배포하는 것을 잊지 마세요.

    > ⚠️ 필요하면 [프로젝트 2, 단원 5의 애플리케이션 설정 업로드 지침을 참조하세요](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ 필요하면 [프로젝트 2, 단원 5의 Functions 앱 배포 지침을 참조하세요](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다. [코드/functions](../../../../../3-transport/lessons/4-geofences/code/functions) 폴더.

---

## 🚀 도전 과제

이 단원에서는 다각형 하나가 포함된 GeoJSON 파일을 사용하여 지오펜스 하나를 추가했습니다. 여러 다각형의 `geometryId` 값이 `properties` 섹션에서 서로 다르기만 하면 다각형을 여러 개 한 번에 업로드할 수 있습니다.

다각형이 여러 개 포함된 GeoJSON 파일을 업로드하고, GPS 좌표와 가장 가까운 다각형 또는 GPS 좌표가 포함된 다각형을 찾도록 코드를 수정해 보세요.

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## 복습 및 자기 학습

* 지오펜스와 몇 가지 활용 사례에 대해 자세히 알아보려면 [Wikipedia의 지오펜싱 페이지](https://en.wikipedia.org/wiki/Geo-fence).
* Azure Maps 지오펜싱 API에 대해 자세히 알아보려면 [Microsoft Azure Maps Spatial - 지오펜스 가져오기 문서](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* 소비자 그룹에 대해 자세히 알아보려면 [Microsoft 문서의 Azure Event Hubs 기능 및 용어 - 이벤트 소비자 문서](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## 과제

[Twilio를 사용하여 알림 보내기](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->