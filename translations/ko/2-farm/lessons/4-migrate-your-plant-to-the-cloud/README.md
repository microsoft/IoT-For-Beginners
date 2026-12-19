# 식물을 클라우드로 마이그레이션하기

![이 강의의 스케치 노트 개요](../../../../../translated_images/ko/lesson-8.3f21f3c11159e6a0.webp)

> 스케치 노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 큰 버전을 볼 수 있습니다.

이 강의는 다음 과정의 일부로 진행되었습니다: [초보자를 위한 IoT 프로젝트 2 - 디지털 농업 시리즈](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) — [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Azure IoT Hub를 사용해 디바이스를 클라우드에 연결하기](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## 소개

지난 강의에서는 식물을 MQTT 브로커에 연결하고, 로컬에서 실행되는 서버 코드로 릴레이를 제어하는 방법을 배웠습니다. 이는 가정의 개별 식물부터 상업용 농장까지 사용하는 인터넷 연결 자동 급수 시스템의 핵심을 이룹니다.

원리를 설명하기 위해 IoT 디바이스가 공용 MQTT 브로커와 통신했지만, 이는 가장 안정적이거나 안전한 방법은 아닙니다. 이번 강의에서는 클라우드와 공용 클라우드 서비스가 제공하는 IoT 기능에 대해 알아봅니다. 또한 공용 MQTT 브로커에서 이러한 클라우드 서비스 중 하나로 식물을 마이그레이션하는 방법도 배웁니다.

이번 강의에서는 다음 내용을 다룹니다:

* [클라우드란 무엇인가?](#what-is-the-cloud)
* [클라우드 구독 만들기](#create-a-cloud-subscription)
* [클라우드 IoT 서비스](#cloud-iot-services)
* [클라우드에서 IoT 서비스 만들기](#create-an-iot-service-in-the-cloud)
* [IoT Hub와 통신하기](#communicate-with-iot-hub)
* [디바이스를 IoT 서비스에 연결하기](#connect-your-device-to-the-iot-service)

## 클라우드란 무엇인가?

클라우드가 등장하기 전, 기업이 직원에게 (데이터베이스나 파일 저장소 같은)서비스를 제공하거나 대중에게 (웹사이트 같은)서비스를 제공하려면 데이터 센터를 구축하고 운영해야 했습니다. 데이터 센터는 컴퓨터 몇 대가 있는 방부터 컴퓨터가 많은 건물까지 다양했습니다. 기업은 다음을 포함해 모든 것을 관리해야 했습니다:

* 컴퓨터 구매
* 하드웨어 유지 관리
* 전력 및 냉방
* 네트워킹
* 건물 보안과 컴퓨터의 소프트웨어 보안을 포함한 보안
* 소프트웨어 설치 및 업데이트

이 방식은 비용이 많이 들고 다양한 숙련된 직원이 필요했으며, 필요할 때 변경하는 데도 시간이 오래 걸렸습니다. 예를 들어 온라인 상점이 바쁜 연말연시를 대비해야 한다면, 하드웨어를 추가로 구매하고 구성한 뒤 설치하고 판매 프로세스를 실행할 소프트웨어까지 설치하기 위해 몇 달 전부터 계획해야 했습니다. 연말연시가 지나 판매량이 다시 줄어들면, 다음 성수기까지 비용을 지불한 컴퓨터가 유휴 상태로 남게 됩니다.

✅ 이런 방식으로 기업이 신속하게 대응할 수 있을까요? 유명인이 특정 의류를 입은 모습이 포착되어 갑자기 인기를 얻은 온라인 의류 소매업체가 있다면, 급증한 주문을 처리할 만큼 컴퓨팅 성능을 충분히 빠르게 늘릴 수 있을까요?

### 다른 사람의 컴퓨터

클라우드는 흔히 농담 삼아 '다른 사람의 컴퓨터'라고 불립니다. 처음의 발상은 간단했습니다. 컴퓨터를 직접 구매하는 대신 다른 사람의 컴퓨터를 빌리는 것입니다. 클라우드 컴퓨팅 공급자인 다른 누군가가 거대한 데이터 센터를 관리합니다. 하드웨어 구매 및 설치, 전력과 냉방 관리, 네트워킹, 건물 보안, 하드웨어 및 소프트웨어 업데이트 등 모든 것을 책임집니다. 고객은 필요한 컴퓨터를 빌리고, 수요가 급증하면 더 많이 빌렸다가 수요가 줄면 빌리는 수를 줄이면 됩니다. 이러한 클라우드 데이터 센터는 전 세계 곳곳에 있습니다.

![Microsoft 클라우드 데이터 센터](../../../../../translated_images/ko/azure-region-existing.73f704604f2aa6cb.webp)
![확장 계획이 있는 Microsoft 클라우드 데이터 센터](../../../../../translated_images/ko/azure-region-planned-expansion.a5074a1e8af74f15.webp)

이러한 데이터 센터는 면적이 수 제곱킬로미터에 달할 수 있습니다. 위 이미지는 몇 년 전 Microsoft 클라우드 데이터 센터에서 촬영한 것으로, 초기 규모와 계획된 확장 모습을 보여줍니다. 확장을 위해 정리된 부지는 5제곱킬로미터가 넘습니다.

> 💁 이러한 데이터 센터는 전력 사용량이 매우 많아 자체 발전소를 보유한 곳도 있습니다. 규모가 크고 클라우드 공급자가 대규모 투자를 하기 때문에 대체로 환경친화적입니다. 수많은 소규모 데이터 센터보다 효율적이고, 대부분 재생 에너지를 사용합니다. 또한 클라우드 공급자는 낭비를 줄이고 물 사용량을 절감하며, 데이터 센터 건설 공간을 확보하기 위해 벌목한 숲을 보충할 수 있도록 나무를 다시 심는 데 힘씁니다. 한 클라우드 공급자의 지속 가능성 활동에 관한 자세한 내용은 다음에서 확인할 수 있습니다: [Azure 지속 가능성 사이트](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ 조사해 보세요: 다음과 같은 주요 클라우드 서비스를 살펴보세요: [Microsoft의 Azure](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) 또는 [Google의 GCP](https://cloud.google.com). 데이터 센터는 몇 개이며 전 세계 어디에 있을까요?

클라우드를 사용하면 기업의 비용을 절감하고, 클라우드 컴퓨팅 전문성을 공급자에게 맡긴 채 기업이 가장 잘하는 일에 집중할 수 있습니다. 기업은 더 이상 데이터 센터 공간을 임대하거나 구매하고, 연결 및 전력을 위해 여러 공급자에게 비용을 지불하거나, 전문가를 고용할 필요가 없습니다. 대신 클라우드 공급자에게 월별 요금 한 번만 지불하면 모든 서비스를 이용할 수 있습니다.

그러면 클라우드 공급자는 규모의 경제를 활용해 비용을 낮출 수 있습니다. 컴퓨터를 대량으로 저렴하게 구매하고, 유지 관리 업무를 줄이는 도구에 투자하며, 클라우드 서비스를 개선하기 위해 자체 하드웨어를 설계하고 제작하기도 합니다.

### Microsoft Azure

Azure는 Microsoft의 개발자용 클라우드이며, 이번 강의에서 사용할 클라우드입니다. 아래 동영상에서 Azure를 간략하게 소개합니다:

[![Azure 개요 동영상](../../../../../translated_images/ko/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## 클라우드 구독 만들기

클라우드 서비스를 사용하려면 클라우드 공급자에 가입해 구독을 만들어야 합니다. 이번 강의에서는 Microsoft Azure 구독에 가입합니다. 이미 Azure 구독이 있다면 이 작업을 건너뛰어도 됩니다. 여기에 설명된 구독 세부 정보는 작성 시점에 정확하지만 변경될 수 있습니다.

> 💁 학교를 통해 이 강의를 이용하고 있다면 이미 Azure 구독을 사용할 수 있을지도 모릅니다. 선생님에게 확인해 보세요.

가입할 수 있는 Azure 무료 구독은 두 가지입니다:

* **학생용 Azure** - 만 18세 이상 학생을 위한 구독입니다. 가입할 때 신용카드가 필요하지 않으며, 학교 이메일 주소를 사용해 학생 신분을 확인합니다. 가입하면 클라우드 리소스에 사용할 수 있는 미화$100달러와 IoT 서비스 무료 버전을 포함한 무료 서비스를 제공받습니다. 이 혜택은 12개월 동안 지속되며, 학생 신분을 유지하는 동안 매년 갱신할 수 있습니다.

* **Azure 무료 구독** - 학생이 아닌 누구나 사용할 수 있는 구독입니다. 가입하려면 신용카드가 필요하지만 카드에 요금이 청구되지는 않습니다. 실제 사람인지 봇이 아닌지 확인하는 용도로만 사용됩니다. 첫 30일 동안 모든 서비스에 사용할 수 있는 $200달러의 크레딧과 Azure 서비스 무료 티어를 제공받습니다. 크레딧을 모두 사용해도 종량제 구독으로 전환하지 않는 한 카드에 요금이 청구되지 않습니다.

> 💁 Microsoft는 만 18세 미만 학생을 위한 Azure for Students Starter 구독도 제공하지만, 작성 시점에는 IoT 서비스를 지원하지 않습니다.

### 작업 - 무료 클라우드 구독 신청하기

만 18세 이상 학생이라면 Azure for Students 구독에 가입할 수 있습니다. 학교 이메일 주소로 학생 신분을 확인해야 합니다. 다음 두 가지 방법 중 하나를 이용할 수 있습니다:

* 다음에서 GitHub Student Developer Pack에 가입하세요: [education.github.com/pack](https://education.github.com/pack). GitHub와 Microsoft Azure를 비롯한 다양한 도구와 혜택을 이용할 수 있습니다. Developer Pack에 가입한 뒤 Azure for Students 혜택을 활성화하면 됩니다.

* 다음에서 Azure for Students 계정에 직접 가입하세요: [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ 학교 이메일 주소가 인식되지 않으면 다음에 [이 저장소에서 이슈를 등록해 주세요](https://github.com/Microsoft/IoT-For-Beginners/issues) Azure for Students 허용 목록에 추가할 수 있는지 확인해 보겠습니다.

학생이 아니거나 유효한 학교 이메일 주소가 없다면 Azure 무료 구독에 가입할 수 있습니다.

* 다음에서 Azure 무료 구독에 가입하세요: [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## 클라우드 IoT 서비스

지금까지 사용한 공용 테스트 MQTT 브로커는 학습에 훌륭한 도구지만, 상업적 환경에서 사용하기에는 여러 단점이 있습니다:

* 안정성 - 보장이 없는 무료 서비스이며 언제든 중단될 수 있습니다
* 보안 - 공개되어 있으므로 누구나 원격 분석 데이터를 듣거나 하드웨어를 제어하는 명령을 보낼 수 있습니다
* 성능 - 테스트 메시지를 몇 개 처리하도록 설계되어 있어, 많은 메시지가 전송되면 감당하지 못합니다
* 탐색 - 어떤 디바이스가 연결되어 있는지 확인할 방법이 없습니다

클라우드의 IoT 서비스는 이러한 문제를 해결합니다. 안정성에 대규모 투자를 하는 대형 클라우드 공급자가 서비스를 유지 관리하고, 발생할 수 있는 문제를 해결할 준비를 갖추고 있습니다. 해커가 데이터를 읽거나 악의적인 명령을 보내지 못하도록 보안 기능이 내장되어 있습니다. 또한 성능이 뛰어나 하루에 수백만 개의 메시지를 처리할 수 있으며, 필요에 따라 클라우드의 확장성을 활용합니다.

> 💁 이러한 장점을 이용하려면 월별 요금을 내야 하지만, 대부분의 클라우드 공급자는 하루에 처리할 수 있는 메시지 수나 연결 가능한 디바이스 수가 제한된 IoT 서비스 무료 버전을 제공합니다. 이 무료 버전은 보통 개발자가 서비스를 학습하기에 충분합니다. 이번 강의에서는 무료 버전을 사용합니다.

IoT 디바이스는 디바이스 SDK, 즉 (서비스 기능을 사용하는 코드를 제공하는 라이브러리)를 사용하거나 MQTT 또는 HTTP와 같은 통신 프로토콜을 통해 직접 클라우드 서비스에 연결합니다. 디바이스 SDK는 게시하거나 구독할 토픽과 보안 처리 방법 등을 알아서 처리하므로 대개 가장 간편한 방법입니다.

![디바이스는 디바이스 SDK를 사용해 서비스에 연결합니다. 서버 코드도 SDK를 통해 서비스에 연결합니다](../../../../../translated_images/ko/iot-service-connectivity.7e873847921a5d6f.webp)

그러면 디바이스는 이 서비스를 통해 애플리케이션의 다른 부분과 통신합니다. MQTT를 통해 원격 분석 데이터를 보내고 명령을 받았던 방식과 비슷합니다. 일반적으로 서비스 SDK나 유사한 라이브러리를 사용합니다. 디바이스에서 서비스로 메시지를 보내면 애플리케이션의 다른 구성 요소가 메시지를 읽을 수 있고, 다시 디바이스로 메시지를 보낼 수도 있습니다.

![유효한 비밀 키가 없는 디바이스는 IoT 서비스에 연결할 수 없습니다](../../../../../translated_images/ko/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

이러한 서비스는 연결해 데이터를 보낼 수 있는 모든 디바이스를 파악하는 방식으로 보안을 구현합니다. 디바이스를 서비스에 미리 등록하거나, 디바이스가 처음 연결할 때 서비스에 등록하는 데 사용할 비밀 키 또는 인증서를 제공합니다. 알 수 없는 디바이스는 연결할 수 없으며, 연결을 시도하면 서비스가 연결을 거부하고 해당 디바이스가 보낸 메시지를 무시합니다.

✅ 조사해 보세요: 어떤 디바이스나 코드든 연결할 수 있는 개방형 IoT 서비스에는 어떤 단점이 있을까요? 해커가 이를 악용한 구체적인 사례를 찾을 수 있나요?

애플리케이션의 다른 구성 요소는 IoT 서비스에 연결해 연결되었거나 등록된 모든 디바이스를 확인하고, 여러 디바이스를 한꺼번에 또는 개별적으로 직접 통신할 수 있습니다.

> 💁 IoT 서비스는 추가 기능도 구현하며, 클라우드 공급자는 서비스에 연결할 수 있는 추가 서비스와 애플리케이션도 제공합니다. 예를 들어 모든 디바이스에서 전송한 원격 분석 메시지를 데이터베이스에 저장하려면, 클라우드 공급자의 구성 도구에서 몇 번만 클릭하면 서비스를 데이터베이스에 연결하고 데이터를 스트리밍할 수 있습니다.

## 클라우드에서 IoT 서비스 만들기

이제 Azure 구독이 있으므로 IoT 서비스에 가입할 수 있습니다. Microsoft의 IoT 서비스는 Azure IoT Hub라고 합니다.

![Azure IoT Hub 로고](../../../../../translated_images/ko/azure-iot-hub-logo.28a19de76d0a1932.webp)

아래 동영상에서 Azure IoT Hub를 간략하게 소개합니다:

[![Azure IoT Hub 개요 동영상](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 동영상을 보려면 위 이미지를 클릭하세요

✅ 잠시 시간을 내어 조사하고 다음에서 IoT Hub 개요를 읽어 보세요: [Microsoft IoT Hub 설명서](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Azure에서 사용할 수 있는 클라우드 서비스는 웹 기반 포털이나 명령줄 인터페이스를 통해 구성할 수 있습니다 (CLI). 이번 작업에서는 CLI를 사용합니다.

### 작업 - Azure CLI 설치하기

Azure CLI를 사용하려면 먼저 PC 또는 Mac에 설치해야 합니다.

1. 다음의 안내를 따르세요: [Azure CLI 설명서](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) CLI를 설치하세요.

1. Azure CLI는 다양한 Azure 서비스를 관리하는 기능을 추가하는 여러 확장을 지원합니다. 명령줄이나 터미널에서 다음 명령을 실행해 IoT 확장을 설치하세요:

    ```sh
    az extension add --name azure-iot
    ```

1. 명령줄이나 터미널에서 다음 명령을 실행해 Azure CLI를 통해 Azure 구독에 로그인하세요.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. 학교에서 제공한 Azure 구독과 개인 Azure for Students 구독처럼 Azure 구독이 여러 개 있는 경우, 사용할 구독을 선택해야 합니다. 다음 명령을 실행하여 액세스할 수 있는 모든 구독을 나열하세요:

    ```sh
    az account list --output table
    ```

    출력에는 각 구독의 이름과 해당 `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    사용하려는 구독을 선택하려면 다음 명령을 사용하세요:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    을(를) `<SubscriptionId>` 사용하려는 구독의 Id로 바꾸세요. 이 명령을 실행한 후 계정을 나열하는 명령을 다시 실행하세요. 방금 설정한 구독의 `IsDefault` 열이 `True` 로 표시됩니다.

### 작업 - 리소스 그룹 만들기

IoT Hub 인스턴스, 가상 머신, 데이터베이스 또는 AI 서비스와 같은 Azure 서비스는 <strong>리소스</strong>. 라고 합니다. 모든 리소스는 **리소스 그룹**, 안에 있어야 합니다. 리소스 그룹은 하나 이상의 리소스를 논리적으로 묶은 것입니다.

> 💁 리소스 그룹을 사용하면 여러 서비스를 한 번에 관리할 수 있습니다. 예를 들어, 이 프로젝트의 모든 강의를 마친 뒤 리소스 그룹을 삭제하면 그 안의 모든 리소스가 자동으로 삭제됩니다.

1. 전 세계에는 여러 Azure 데이터 센터가 있으며, 이는 지역으로 나뉩니다. Azure 리소스나 리소스 그룹을 만들 때는 만들 위치를 지정해야 합니다. 다음 명령을 실행하여 위치 목록을 확인하세요:

    ```sh
    az account list-locations --output table
    ```

    위치 목록이 표시됩니다. 목록이 길 것입니다.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    가장 가까운 지역의 `Name` 열에 있는 값을 적어 두세요. 지역은 [Azure 지역 페이지](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. 다음 명령을 실행하여 이름이 `soil-moisture-sensor`인 리소스 그룹을 만드세요. 리소스 그룹 이름은 구독 내에서 고유해야 합니다.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    을(를) `<location>` 이전 단계에서 선택한 위치로 바꾸세요.

### 작업 - IoT Hub 만들기

이제 리소스 그룹에 IoT Hub 리소스를 만들 수 있습니다.

1. 다음 명령을 사용하여 IoT Hub 리소스를 만드세요:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    을(를) `<hub_name>` 허브 이름으로 바꾸세요. 이 이름은 전역적으로 고유해야 합니다. 즉, 다른 누구도 같은 이름의 IoT Hub를 만들 수 없습니다. 이 이름은 허브를 가리키는 URL에 사용되므로 고유해야 합니다. 예를 들어 `soil-moisture-sensor-` 와 같은 이름을 사용하고, 끝에 임의의 단어나 이름 등 고유한 식별자를 추가하세요.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub가 생성됩니다. 완료될 때까지 1분 정도 걸릴 수 있습니다.

## IoT Hub와 통신하기

이전 강의에서는 MQTT를 사용하여 서로 다른 주제에 메시지를 주고받았으며, 주제마다 용도가 달랐습니다. 서로 다른 주제로 메시지를 보내는 대신 IoT Hub에는 장치가 허브와 통신하거나 허브가 장치와 통신할 수 있도록 정의된 여러 방법이 있습니다.

> 💁 내부적으로 IoT Hub와 장치 간 통신에는 MQTT, HTTPS 또는 AMQP를 사용할 수 있습니다.

* 장치에서 클라우드로 (D2C) 메시지 - 원격 분석과 같이 장치에서 IoT Hub로 보내는 메시지입니다. 그러면 애플리케이션 코드가 IoT Hub에서 이 메시지를 읽을 수 있습니다.

    > 🎓 내부적으로 IoT Hub는 [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn)라는 Azure 서비스를 사용합니다. 허브로 전송된 메시지를 읽는 코드를 작성할 때는 이러한 메시지를 흔히 이벤트라고 합니다.

* 클라우드에서 장치로 (C2D) 메시지 - 애플리케이션 코드에서 IoT Hub를 거쳐 IoT 장치로 보내는 메시지입니다.

* 직접 메서드 요청 - 액추에이터 제어와 같이 장치가 무언가를 수행하도록 요청하기 위해 애플리케이션 코드에서 IoT Hub를 거쳐 IoT 장치로 보내는 메시지입니다. 이러한 메시지에는 응답이 필요하므로 애플리케이션 코드에서 요청이 성공적으로 처리되었는지 확인할 수 있습니다.

* 장치 트윈 - 장치와 IoT Hub 간에 동기화되는 JSON 문서로, 장치가 보고한 설정이나 기타 속성을 저장하거나 장치에 설정해야 할 값을 저장하는 데 사용됩니다. (desired(원하는 속성)) 라고 합니다.

IoT Hub는 구성 가능한 기간 동안 메시지와 직접 메서드 요청을 저장할 수 있습니다. (기본값은 하루입니다.)따라서 장치나 애플리케이션 코드의 연결이 끊겨도 다시 연결한 후 오프라인 상태일 때 전송된 메시지를 가져올 수 있습니다. 장치 트윈은 IoT Hub에 영구적으로 보관되므로 장치는 언제든지 다시 연결하여 최신 장치 트윈을 가져올 수 있습니다.

✅ 조사해 보기: IoT Hub 설명서에서 이러한 메시지 유형에 대한 자세한 내용은 [장치-클라우드 통신 지침](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)및 [클라우드-장치 통신 지침](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) 을 읽어 보세요.

## 장치를 IoT 서비스에 연결하기

허브가 생성되면 IoT 장치를 허브에 연결할 수 있습니다. 등록된 장치만 서비스에 연결할 수 있으므로 먼저 장치를 등록해야 합니다. 등록하면 장치가 연결에 사용할 수 있는 연결 문자열을 받을 수 있습니다. 이 연결 문자열은 장치별로 다르며, IoT Hub와 장치에 관한 정보 및 이 장치의 연결을 허용하는 비밀 키를 포함합니다.

> 🎓 연결 문자열은 연결 세부 정보가 포함된 텍스트를 가리키는 일반적인 용어입니다. IoT Hub, 데이터베이스 및 기타 여러 서비스에 연결할 때 사용됩니다. 보통 URL과 같은 서비스 식별자와 비밀 키와 같은 보안 정보로 구성됩니다. 이러한 정보는 서비스에 연결하기 위해 SDK에 전달됩니다.

> ⚠️ 연결 문자열은 안전하게 보관해야 합니다! 보안은 이후 강의에서 더 자세히 다룹니다.

### 작업 - IoT 장치 등록하기

Azure CLI를 사용하여 IoT 장치를 IoT Hub에 등록할 수 있습니다.

1. 다음 명령을 실행하여 장치를 등록하세요:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    을(를) `<hub_name>` IoT Hub에 사용한 이름으로 바꾸세요.

    This will create a device with an ID of `soil-moisture-sensor`.

1. IoT 장치가 SDK를 사용하여 IoT Hub에 연결할 때는 허브 URL과 비밀 키가 포함된 연결 문자열을 사용해야 합니다. 다음 명령을 실행하여 연결 문자열을 가져오세요:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    을(를) `<hub_name>` IoT Hub에 사용한 이름으로 바꾸세요.

1. 출력에 표시된 연결 문자열을 저장하세요. 나중에 필요합니다.

### 작업 - IoT 장치를 클라우드에 연결하기

관련 가이드에 따라 IoT 장치를 클라우드에 연결하세요:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [단일 보드 컴퓨터 - Raspberry Pi/가상 IoT 장치](single-board-computer-connect-hub.md)

### 작업 - 이벤트 모니터링하기

지금은 서버 코드를 업데이트하지 않습니다. 대신 Azure CLI를 사용하여 IoT 장치의 이벤트를 모니터링할 수 있습니다.

1. IoT 장치가 실행 중이고 토양 수분 원격 분석 값을 전송하는지 확인하세요.

1. 명령 프롬프트나 터미널에서 다음 명령을 실행하여 IoT Hub로 전송된 메시지를 모니터링하세요:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    을(를) `<hub_name>` IoT Hub에 사용한 이름으로 바꾸세요.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    의 내용은 `payload` IoT 장치가 보낸 메시지와 일치합니다.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. 이러한 메시지에는 전송 시각과 같은 여러 속성이 자동으로 추가됩니다. 이를 <em>주석</em>. 이라고 합니다. 모든 메시지 주석을 확인하려면 다음 명령을 사용하세요:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    을(를) `<hub_name>` IoT Hub에 사용한 이름으로 바꾸세요.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    주석의 시간 값은 [UNIX 시간](https://wikipedia.org/wiki/Unix_time)으로, 1970년 1월 1일 자정 이후 경과한 초를 나타냅니다<sup>일</sup> .

    Exit the event monitor when you are done.

### 작업 - IoT 장치 제어하기

Azure CLI를 사용하여 IoT 장치에서 직접 메서드를 호출할 수도 있습니다.

1. 명령 프롬프트나 터미널에서 다음 명령을 실행하여 IoT 장치의 `relay_on` 메서드를 호출하세요:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    을(를) `<hub_name>` IoT Hub에 사용한 이름으로 바꾸세요.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. 위 단계를 반복하되 `--method-name` 을(를) `relay_off`(으)로 설정하세요. 릴레이가 꺼지고 IoT 장치에서 그에 해당하는 출력이 표시됩니다.

---

## 🚀 도전 과제

IoT Hub 무료 계층에서는 하루에 8,000개의 메시지를 허용합니다. 작성한 코드는 10초마다 원격 분석 메시지를 보냅니다. 10초마다 메시지 하나를 보내면 하루에 몇 개의 메시지를 보내게 될까요?

토양 수분 측정값을 얼마나 자주 전송해야 하는지 생각해 보세요. 필요한 만큼 자주 확인하되 지나치게 자주 확인하지 않으면서 무료 계층 한도 내에 머물도록 코드를 어떻게 변경할 수 있을까요? 두 번째 장치를 추가하려면 어떻게 해야 할까요?

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## 복습 및 자기 학습

Arduino와 Python용 IoT Hub SDK는 모두 오픈 소스입니다. GitHub의 코드 저장소에는 다양한 IoT Hub 기능을 사용하는 방법을 보여 주는 여러 샘플이 있습니다.

* Wio Terminal을 사용한다면 다음을 확인하세요: [GitHub의 Arduino 샘플](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Raspberry Pi 또는 가상 장치를 사용한다면 다음을 확인하세요: [GitHub의 Python 샘플](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## 과제

[클라우드 서비스 알아보기](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->