# 위치 데이터 저장

![이 강의의 스케치 노트 개요](../../../../../translated_images/ko/lesson-12.ca7f53039712a3ec.webp)

> 스케치 노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 크게 볼 수 있습니다.

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## 소개

지난 강의에서는 GPS 센서를 사용해 위치 데이터를 캡처하는 방법을 배웠습니다. 이 데이터를 사용해 음식물을 실은 트럭의 위치와 이동 경로를 시각화하려면 클라우드의 IoT 서비스로 전송한 다음 어딘가에 저장해야 합니다.

이 강의에서는 IoT 데이터를 저장하는 다양한 방법을 알아보고, 서버리스 코드를 사용해 IoT 서비스의 데이터를 저장하는 방법을 배웁니다.

이 강의에서 다룰 내용:

* [정형 데이터와 비정형 데이터](#structured-and-unstructured-data)
* [GPS 데이터를 IoT Hub로 전송하기](#send-gps-data-to-an-iot-hub)
* [핫, 웜, 콜드 경로](#hot-warm-and-cold-paths)
* [서버리스 코드를 사용해 GPS 이벤트 처리하기](#handle-gps-events-using-serverless-code)
* [Azure Storage 계정](#azure-storage-accounts)
* [서버리스 코드를 스토리지에 연결하기](#connect-your-serverless-code-to-storage)

## 정형 데이터와 비정형 데이터

컴퓨터 시스템은 데이터를 다루며, 데이터는 다양한 형태와 크기로 제공됩니다. 단일 숫자부터 방대한 텍스트, 동영상과 이미지, IoT 데이터까지 다양합니다. 데이터는 일반적으로 다음 두 가지 범주 중 하나로 나눌 수 있습니다. 즉, <em>정형</em> 데이터와 <em>비정형</em> 데이터입니다.

* **정형 데이터** 는 잘 정의된 엄격한 구조를 갖고 있으며 변경되지 않는 데이터로, 일반적으로 관계가 있는 데이터 테이블에 대응합니다. 예를 들어 이름, 생년월일, 주소를 포함한 개인 정보가 있습니다.

* **비정형 데이터** 는 잘 정의된 엄격한 구조가 없는 데이터로, 구조가 자주 바뀔 수 있는 데이터도 포함합니다. 예를 들어 문서나 스프레드시트 같은 자료가 있습니다.

✅ 조사해 보세요: 정형 데이터와 비정형 데이터의 다른 예를 생각해 볼 수 있나요?

> 💁 고정된 데이터 테이블에는 맞지 않지만 구조를 갖춘 반정형 데이터도 있습니다.

IoT 데이터는 대개 비정형 데이터로 간주됩니다.

대규모 상업 농장의 차량에 IoT 장치를 추가한다고 상상해 보세요. 차량 종류마다 다른 장치를 사용하고 싶을 수 있습니다. 예를 들면 다음과 같습니다.

* 트랙터 같은 농업 차량에는 올바른 밭에서 작업하고 있는지 확인하기 위한 GPS 데이터가 필요합니다.
* 창고로 식품을 운반하는 배송 트럭에는 운전자가 안전하게 운전하고 있는지 확인하기 위해 GPS 데이터뿐 아니라 속도와 가속도 데이터, 운전자 신원 및 근무 시작/및 종료 데이터가 필요합니다. 이를 통해 운전자가 현지 근무 시간 관련 법규를 준수하는지 확인할 수 있습니다.
* 냉장 트럭에는 운송 중 식품이 너무 뜨겁거나 차가워져 상하지 않도록 온도 데이터도 필요합니다.

이 데이터는 계속 바뀔 수 있습니다. 예를 들어 IoT 장치가 트럭 운전석에 있다면 트레일러가 바뀔 때 전송하는 데이터도 달라질 수 있습니다. 냉장 트레일러를 사용하는 경우에만 온도 데이터를 전송할 수도 있습니다.

✅ 그 밖에 어떤 IoT 데이터를 수집할 수 있을까요? 트럭에 실을 수 있는 화물의 종류와 유지 관리 데이터를 생각해 보세요.

이 데이터는 차량마다 다르지만, 모두 동일한 IoT 서비스로 전송되어 처리됩니다. IoT 서비스는 이 비정형 데이터를 처리하고 검색하거나 분석할 수 있는 방식으로 저장하면서, 다양한 데이터 구조도 지원해야 합니다.

### SQL과 NoSQL 스토리지

데이터베이스는 데이터를 저장하고 쿼리할 수 있게 해 주는 서비스입니다. 데이터베이스는 SQL과 NoSQL, 두 가지 유형으로 나뉩니다.

#### SQL 데이터베이스

최초의 데이터베이스는 관계형 데이터베이스 관리 시스템 (RDBMS)또는 관계형 데이터베이스였습니다. 구조화된 쿼리 언어 (SQL) 를 사용해 데이터를 추가, 삭제, 업데이트하거나 쿼리하기 때문에 SQL 데이터베이스라고도 합니다. 이러한 데이터베이스는 스키마, 즉 스프레드시트와 비슷하게 잘 정의된 데이터 테이블 집합으로 구성됩니다. 각 테이블에는 이름이 지정된 열이 여러 개 있습니다. 데이터를 삽입할 때는 테이블에 행을 추가하고 각 열에 값을 입력합니다. 이렇게 하면 데이터가 매우 엄격한 구조로 유지됩니다. 원한다면 열을 비워 둘 수 있지만, 새 열을 추가하려면 데이터베이스에서 추가하고 기존 행의 값을 채워야 합니다. 이러한 데이터베이스는 관계형입니다. 한 테이블이 다른 테이블과 관계를 맺을 수 있기 때문입니다.

![사용자 테이블의 ID가 구매 테이블의 사용자 ID 열과 연결되고, 제품 테이블의 ID가 구매 테이블의 제품 ID와 연결된 관계형 데이터베이스](../../../../../translated_images/ko/sql-database.be160f12bfccefd3.webp)

예를 들어 사용자의 개인 정보를 테이블에 저장한다면, 사용자별로 내부 고유 ID를 두고 사용자 이름과 주소가 들어 있는 테이블의 행에서 이 ID를 사용할 수 있습니다. 그 사용자의 구매 내역 같은 다른 정보를 다른 테이블에 저장하려면, 새 테이블에 해당 사용자의 ID를 저장하는 열을 하나 두면 됩니다. 사용자를 조회할 때 ID를 사용해 한 테이블에서는 개인 정보를, 다른 테이블에서는 구매 내역을 가져올 수 있습니다.

SQL 데이터베이스는 정형 데이터를 저장하고 데이터가 스키마와 일치하도록 보장하려는 경우에 적합합니다.

✅ SQL을 사용해 본 적이 없다면 잠시 시간을 내어 다음에서 관련 내용을 읽어 보세요: [Wikipedia의 SQL 페이지](https://wikipedia.org/wiki/SQL).

잘 알려진 SQL 데이터베이스로는 Microsoft SQL Server, MySQL, PostgreSQL이 있습니다.

✅ 조사해 보세요: 이러한 SQL 데이터베이스와 그 기능에 대해 알아보세요.

#### NoSQL 데이터베이스

NoSQL 데이터베이스는 SQL 데이터베이스와 같은 엄격한 구조를 갖고 있지 않기 때문에 NoSQL이라고 불립니다. 문서와 같은 비정형 데이터를 저장할 수 있어 문서 데이터베이스라고도 합니다.

> 💁 이름과 달리 일부 NoSQL 데이터베이스에서는 SQL을 사용해 데이터를 쿼리할 수 있습니다.

![NoSQL 데이터베이스의 폴더에 저장된 문서](../../../../../translated_images/ko/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL 데이터베이스에는 데이터 저장 방식을 제한하는 사전 정의된 스키마가 없습니다. 대신 보통 JSON 문서를 사용해 임의의 비정형 데이터를 삽입할 수 있습니다. 이러한 문서는 컴퓨터의 파일처럼 폴더로 정리할 수 있습니다. 각 문서는 다른 문서와 다른 필드를 가질 수 있습니다. 예를 들어 농업 차량의 IoT 데이터를 저장한다면 일부 문서에는 가속도계와 속도 데이터 필드가 있고, 다른 문서에는 트레일러 온도 필드가 있을 수 있습니다. 운반하는 농산물의 무게를 추적하는 저울이 내장된 트럭 같은 새 유형의 트럭을 추가하더라도 IoT 장치에서 새 필드를 추가하면 데이터베이스를 변경하지 않고 저장할 수 있습니다.

잘 알려진 NoSQL 데이터베이스로는 Azure CosmosDB, MongoDB, CouchDB가 있습니다.

✅ 조사해 보세요: 이러한 NoSQL 데이터베이스와 그 기능에 대해 알아보세요.

이 강의에서는 NoSQL 스토리지를 사용해 IoT 데이터를 저장합니다.

## GPS 데이터를 IoT Hub로 전송하기

지난 강의에서는 IoT 장치에 연결된 GPS 센서에서 GPS 데이터를 캡처했습니다. 이 IoT 데이터를 클라우드에 저장하려면 IoT 서비스로 전송해야 합니다. 이번에도 이전 프로젝트에서 사용한 것과 동일한 IoT 클라우드 서비스인 Azure IoT Hub를 사용합니다.

![IoT 장치에서 IoT Hub로 GPS 원격 분석 데이터 전송](../../../../../translated_images/ko/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### 작업 - GPS 데이터를 IoT Hub로 전송하기

1. 무료 계층을 사용해 새 IoT Hub를 만듭니다.

    > ⚠️ 필요하면 다음의 [프로젝트 2, 강의 4의 IoT Hub 만들기 지침](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) 을 참고하세요.

    새 Resource Group을 만들고 이름을 `gps-sensor`로 지정합니다. 새 IoT Hub에는 다음을 기반으로 고유한 이름을 지정합니다. `gps-sensor`예를 들면 `gps-sensor-<your name>`.

    > 💁 이전 프로젝트의 IoT Hub가 아직 있다면 재사용해도 됩니다. 다른 서비스를 만들 때는 이 IoT Hub의 이름과 해당 IoT Hub가 속한 Resource Group의 이름을 사용하세요.

1. IoT Hub에 새 장치를 추가합니다. 장치 이름은 `gps-sensor`으로 지정합니다. 장치의 연결 문자열을 가져옵니다.

1. 이전 단계의 장치 연결 문자열을 사용해 새 IoT Hub로 GPS 데이터를 전송하도록 장치 코드를 업데이트합니다.

    > ⚠️ 필요하면 다음의 [프로젝트 2, 강의 4의 IoT에 장치 연결 지침](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) 을 참고하세요.

1. GPS 데이터를 전송할 때는 다음 형식의 JSON으로 전송합니다:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. 일일 메시지 할당량을 모두 사용하지 않도록 GPS 데이터를 매분 전송합니다.

Wio Terminal을 사용하는 경우 필요한 라이브러리를 모두 추가하고 NTP 서버를 사용해 시간을 설정하세요. 또한 지난 강의의 기존 코드를 사용해 GPS 위치를 전송하기 전에 직렬 포트의 데이터를 모두 읽었는지 확인해야 합니다. 다음 코드를 사용해 JSON 문서를 구성하세요:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Virtual IoT 장치를 사용하는 경우 가상 환경을 사용해 필요한 라이브러리를 모두 설치하세요.

Raspberry Pi와 Virtual IoT 장치 모두 지난 강의의 기존 코드를 사용해 위도와 경도 값을 가져온 다음, 다음 코드로 올바른 JSON 형식에 담아 전송하세요:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 이 코드는 다음 폴더에서 찾을 수 있습니다: [코드/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [코드/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) 또는 [코드/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) 폴더.

장치 코드를 실행하고 다음을 사용해 IoT Hub로 메시지가 들어오는지 확인합니다: `az iot hub monitor-events` CLI 명령.

## 핫, 웜, 콜드 경로

IoT 장치에서 클라우드로 전달되는 데이터가 항상 실시간으로 처리되는 것은 아닙니다. 일부 데이터는 실시간 처리가 필요하고, 일부는 잠시 후에 처리할 수 있으며, 또 다른 일부는 훨씬 나중에 처리할 수 있습니다. 서로 다른 시간에 데이터를 처리하는 여러 서비스로 데이터가 전달되는 흐름을 핫, 웜, 콜드 경로라고 합니다.

### 핫 경로

핫 경로는 실시간 또는 거의 실시간으로 처리해야 하는 데이터를 가리킵니다. 차량이 차고지에 접근하고 있거나 냉장 트럭의 온도가 너무 높다는 알림처럼 경고를 제공할 때 핫 경로 데이터를 사용합니다.

핫 경로 데이터를 사용하려면 클라우드 서비스가 이벤트를 수신하는 즉시 코드에서 이에 응답해야 합니다.

### 웜 경로

웜 경로는 수신 후 잠시 뒤 처리해도 되는 데이터를 가리킵니다. 예를 들어 보고서 작성이나 단기 분석에 사용할 수 있습니다. 전날 수집한 데이터를 사용해 차량의 일일 주행 거리를 보고할 때 웜 경로 데이터를 사용합니다.

웜 경로 데이터는 수신되면 클라우드 서비스 내부의 빠르게 액세스할 수 있는 스토리지에 저장됩니다.

### 콜드 경로

콜드 경로는 과거 데이터를 가리킵니다. 데이터를 장기간 저장해 필요할 때 처리합니다. 예를 들어 차량의 연간 주행 거리 보고서를 작성하거나 경로를 분석해 연료 비용을 줄일 수 있는 최적의 경로를 찾는 데 콜드 경로를 사용할 수 있습니다.

콜드 경로 데이터는 대량의 변경되지 않는 데이터를 저장하고 빠르고 쉽게 쿼리할 수 있도록 설계된 데이터베이스인 데이터 웨어하우스에 저장됩니다. 일반적으로 클라우드 애플리케이션에서 매일, 매주 또는 매월 정해진 시간에 실행되는 정기 작업을 두어 웜 경로 스토리지의 데이터를 데이터 웨어하우스로 옮깁니다.

✅ 지금까지 이 강의에서 수집한 데이터를 생각해 보세요. 핫, 웜, 콜드 경로 데이터 중 무엇인가요?

## 서버리스 코드를 사용해 GPS 이벤트 처리하기

IoT Hub로 데이터가 들어오기 시작하면 Event Hub 호환 엔드포인트에 게시되는 이벤트를 수신하는 서버리스 코드를 작성할 수 있습니다. 이것이 웜 경로입니다. 이 데이터는 저장되며 다음 강의에서 이동 경로를 보고하는 데 사용됩니다.

![IoT 장치에서 IoT Hub로 GPS 원격 분석 데이터를 전송한 다음 이벤트 허브 트리거를 통해 Azure Functions로 전송](../../../../../translated_images/ko/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### 작업 - 서버리스 코드를 사용해 GPS 이벤트 처리하기

1. Azure Functions CLI를 사용해 Azure Functions 앱을 만듭니다. Python 런타임을 사용하고, 이름이 `gps-trigger`인 폴더에 앱을 만들며 Functions App 프로젝트에도 같은 이름을 사용합니다. 이 앱에서 사용할 가상 환경을 반드시 만드세요.

    > ⚠️ 필요하면 다음의 [프로젝트 2, 강의 5의 Azure Functions 프로젝트 만들기 지침](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) 을 참고하세요.

1. IoT Hub의 Event Hub 호환 엔드포인트를 사용하는 IoT Hub 이벤트 트리거를 추가합니다.

    > ⚠️ 필요하면 다음의 [프로젝트 2, 강의 5의 IoT Hub 이벤트 트리거 만들기 지침](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) 을 참고하세요.

1. Event Hub 호환 엔드포인트 연결 문자열을 `local.settings.json` 파일에 설정하고, 해당 항목의 키를 `function.json` 파일에서 사용합니다.

1. Azurite 앱을 로컬 스토리지 에뮬레이터로 사용합니다.

1. Functions 앱을 실행해 GPS 장치에서 이벤트를 수신하는지 확인합니다. IoT 장치도 실행 중이며 GPS 데이터를 전송하고 있는지 확인하세요.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage 계정

![Azure Storage 로고](../../../../../translated_images/ko/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage 계정은 다양한 방식으로 데이터를 저장할 수 있는 범용 저장소 서비스입니다. 데이터를 Blob, 큐, 테이블 또는 파일로 저장할 수 있으며, 이 모든 방식을 동시에 사용할 수도 있습니다.

### Blob 저장소

‘Blob’이라는 단어는 *Blob* 는 ‘binary large objects(대용량 바이너리 개체)’를 의미하지만, 비정형 데이터를 가리키는 용어로 자리 잡았습니다. IoT 데이터가 포함된 JSON 문서부터 이미지 및 동영상 파일까지 모든 데이터를 Blob 저장소에 저장할 수 있습니다. Blob 저장소에는 <em>컨테이너</em>, 라는 개념이 있습니다. 관계형 데이터베이스의 테이블과 비슷하게, 데이터를 저장할 이름이 지정된 버킷입니다. 이러한 컨테이너에는 Blob을 저장하기 위한 폴더가 하나 이상 있을 수 있으며, 각 폴더에는 컴퓨터 하드 디스크에 파일을 저장하는 방식과 비슷하게 다른 폴더가 포함될 수 있습니다.

이 단원에서는 IoT 데이터를 저장하는 데 Blob 저장소를 사용합니다.

✅ 조사해 보기: 다음에 대해 읽어 보세요. [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### 테이블 저장소

테이블 저장소를 사용하면 반정형 데이터를 저장할 수 있습니다. 테이블 저장소는 실제로 NoSQL 데이터베이스이므로 미리 정의된 테이블 집합이 필요하지 않습니다. 대신 하나 이상의 테이블에 데이터를 저장하고 고유 키로 각 행을 식별하도록 설계되었습니다.

✅ 조사해 보기: 다음에 대해 읽어 보세요. [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### 큐 저장소

큐 저장소를 사용하면 최대 64KB 크기의 메시지를 큐에 저장할 수 있습니다. 메시지를 큐의 뒤쪽에 추가하고 앞쪽에서 읽을 수 있습니다. 저장 공간이 남아 있는 한 메시지는 큐에 무기한 저장되므로, 메시지를 장기간 보관했다가 필요할 때 읽을 수 있습니다. 예를 들어 GPS 데이터를 처리하는 월간 작업을 실행하려는 경우, 한 달 동안 매일 데이터를 큐에 추가한 다음 월말에 큐에서 모든 메시지를 꺼내 처리할 수 있습니다.

✅ 조사해 보기: 다음에 대해 읽어 보세요. [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### 파일 저장소

파일 저장소는 클라우드에 파일을 저장하는 방식으로, 모든 앱이나 장치가 업계 표준 프로토콜을 사용해 연결할 수 있습니다. 파일 저장소에 파일을 쓴 다음 PC나 Mac에서 드라이브로 탑재할 수 있습니다.

✅ 조사해 보기: 다음에 대해 읽어 보세요. [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## 서버리스 코드와 저장소 연결

이제 함수 앱에서 IoT Hub의 메시지를 저장하기 위해 Blob 저장소에 연결해야 합니다. 이 작업에는 두 가지 방법이 있습니다.

* 함수 코드에서 Blob 저장소 Python SDK를 사용해 Blob 저장소에 연결하고 데이터를 Blob으로 쓰기
* 출력 함수 바인딩을 사용해 함수의 반환 값을 Blob 저장소에 바인딩하고 Blob을 자동으로 저장하기

이 단원에서는 Python SDK를 사용해 Blob 저장소와 상호 작용하는 방법을 알아봅니다.

![IoT 장치에서 IoT Hub로 GPS 원격 분석 데이터를 보내고, 이벤트 허브 트리거를 통해 Azure Functions로 전달한 다음, Blob 저장소에 저장](../../../../../translated_images/ko/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

데이터는 다음 형식의 JSON Blob으로 저장됩니다.

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### 과제 - 서버리스 코드와 저장소 연결

1. Azure Storage 계정을 만듭니다. 예를 들어 다음과 같은 이름을 지정하세요. `gps<your name>`.

    > ⚠️ [프로젝트 2, 단원 5의 저장소 계정 만들기 지침](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  을 필요한 경우 참고할 수 있습니다.

    이전 프로젝트에서 만든 저장소 계정이 아직 있다면 다시 사용할 수 있습니다.

    > 💁 이 단원 후반에 Azure Functions 앱을 배포할 때도 같은 저장소 계정을 사용할 수 있습니다.

1. 다음 명령을 실행하여 저장소 계정의 연결 문자열을 가져옵니다.

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    다음 항목을 `<storage_name>` 이전 단계에서 만든 저장소 계정의 이름으로 바꾸세요.

1. 저장소 계정 연결 문자열을 `local.settings.json` 파일에 새 항목으로 추가하고, 이전 단계의 값을 사용하세요. 항목 이름은 `STORAGE_CONNECTION_STRING`

1. 에 다음 내용을 추가하여 Azure Storage용 Pip 패키지를 설치합니다. `requirements.txt` 파일에 다음 내용을 추가하세요.

    ```sh
    azure-storage-blob
    ```

    이 파일의 패키지를 가상 환경에 설치합니다.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 파일에서 `__init__.py` 에 대해 `iot-hub-trigger`다음 import 문을 추가하세요.

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    이 `json` system 모듈은 JSON을 읽고 쓰는 데 사용되며, `os` system 모듈은 연결 문자열을 읽는 데 사용됩니다. 또한 `uuid` system 모듈은 GPS 측정값의 고유 ID를 생성하는 데 사용됩니다.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. 메서드 앞에 `main` 다음 도우미 함수를 추가하세요.

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python Blob SDK에는 컨테이너가 없을 때 컨테이너를 만드는 도우미 메서드가 없습니다. 이 코드는 연결 문자열을 `local.settings.json` 파일 (또는 클라우드에 배포한 후에는 Application Settings에서 불러온 다음,)을 만들어 `BlobServiceClient` 클래스로 Blob 저장소 계정과 상호 작용합니다. 그런 다음 Blob 저장소 계정의 모든 컨테이너를 반복하며 지정된 이름의 컨테이너를 찾습니다. 찾으면 Blob을 만들 수 있는 `ContainerClient` 클래스를 반환합니다. 찾지 못하면 컨테이너를 만든 후 새 컨테이너의 클라이언트를 반환합니다.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. 토양 수분과 달리, 이 코드에서는 모든 이벤트를 저장해야 합니다. 따라서 다음 코드를 `for event in events:` 루프 안, `main` 함수의 `logging` 문 아래에 추가하세요.

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    이 코드는 이벤트 메타데이터에서 장치 ID를 가져온 다음 이를 사용해 Blob 이름을 만듭니다. Blob은 폴더에 저장할 수 있으며, 장치 ID를 폴더 이름으로 사용하므로 각 장치의 모든 GPS 이벤트가 하나의 폴더에 저장됩니다. Blob 이름은 이 폴더 이름 뒤에 문서 이름이 이어지는 형식이며, Linux 및 macOS 경로와 마찬가지로 슬래시로 구분됩니다. (Windows에서도 마찬가지지만, Windows에서는 백슬래시를 사용합니다.)문서 이름은 Python의 `uuid` 모듈을 사용해 생성한 고유 ID이며, 파일 형식은 `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. 아래에 다음 코드를 추가하세요.

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    이 코드는 `get_or_create_container` 도우미 클래스를 사용해 컨테이너 클라이언트를 가져온 다음, Blob 이름을 사용해 Blob 클라이언트 개체를 가져옵니다. 이러한 Blob 클라이언트는 기존 Blob이나 이 경우처럼 새 Blob을 가리킬 수 있습니다.

1. 그 아래에 다음 코드를 추가하세요.

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    이 코드는 Blob 저장소에 쓸 Blob 본문을 만듭니다. 장치 ID, 원격 분석 데이터가 IoT Hub로 전송된 시간, 원격 분석 데이터의 GPS 좌표가 포함된 JSON 문서입니다.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. 이 코드 아래에 다음을 추가하세요.

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    이 코드는 세부 정보와 함께 Blob을 쓰기 직전임을 로그에 기록한 다음, 새 Blob의 콘텐츠로 Blob 본문을 업로드합니다.

1. Functions 앱을 실행합니다. 출력에 모든 GPS 이벤트의 Blob이 기록되는 것을 볼 수 있습니다.

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 IoT Hub 이벤트 모니터를 동시에 실행하고 있지 않은지 확인하세요.

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다. [코드/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) 폴더입니다.

### 과제 - 업로드된 Blob 확인

1. 만든 Blob을 보려면 [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn)를 사용할 수 있습니다. 저장소 계정을 보고 관리할 수 있는 무료 도구입니다. 또는 CLI를 사용할 수도 있습니다.

    1. CLI를 사용하려면 먼저 계정 키가 필요합니다. 다음 명령을 실행하여 키를 가져옵니다.

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        다음 항목을 `<storage_name>` 저장소 계정의 이름으로 바꾸세요.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        다음 항목을 `<storage_name>` 저장소 계정의 이름으로, 그리고 `<key1>` 다음 항목을 `key1` 마지막 단계에서 복사한 값으로 바꾸세요.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. 다음 명령을 사용하여 Blob 하나를 다운로드합니다.

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        다음 항목을 `<storage_name>` 저장소 계정의 이름으로, 그리고 `<key1>` 다음 항목을 `key1` 앞 단계에서 복사한 값으로 바꾸세요.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### 과제 - Functions 앱을 클라우드에 배포

이제 Function 앱이 작동하므로 클라우드에 배포할 수 있습니다.

1. 앞서 만든 저장소 계정을 사용해 새 Azure Functions 앱을 만듭니다. 예를 들어 다음과 같은 이름을 지정하고 `gps-sensor-` 끝에 임의의 단어나 이름 등 고유 식별자를 추가하세요.

    > ⚠️ [프로젝트 2, 단원 5의 Functions 앱 만들기 지침](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) 을 필요한 경우 참고할 수 있습니다.

1. 및 `IOT_HUB_CONNECTION_STRING` 값을 `STORAGE_CONNECTION_STRING` Application Settings에 업로드하세요.

    > ⚠️ [프로젝트 2, 단원 5의 Application Settings 업로드 지침](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) 을 필요한 경우 참고할 수 있습니다.

1. 로컬 Functions 앱을 클라우드에 배포합니다.

    > ⚠️ [프로젝트 2, 단원 5의 Functions 앱 배포 지침](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) 을 필요한 경우 참고할 수 있습니다.

---

## 🚀 도전 과제

GPS 데이터는 완벽하게 정확하지 않습니다. 특히 터널이나 고층 건물이 있는 지역에서는 감지된 위치가 몇 미터, 또는 그 이상 어긋날 수 있습니다.

위성 항법이 이 문제를 어떻게 해결할 수 있을지 생각해 보세요. 위성 내비게이션 장치는 위치를 더 정확하게 예측하는 데 어떤 데이터를 사용할까요?

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## 복습 및 자기 학습

* 다음에서 구조화된 데이터에 대해 읽어 보세요. [위키백과의 데이터 모델 페이지](https://wikipedia.org/wiki/Data_model)
* 다음에서 반정형 데이터에 대해 읽어 보세요. [위키백과의 반정형 데이터 페이지](https://wikipedia.org/wiki/Semi-structured_data)
* 다음에서 비정형 데이터에 대해 읽어 보세요. [위키백과의 비정형 데이터 페이지](https://wikipedia.org/wiki/Unstructured_data)
* 다음에서 Azure Storage와 다양한 저장소 유형에 대해 더 알아보세요. [Azure Storage 설명서](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## 과제

[함수 바인딩 조사하기](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->