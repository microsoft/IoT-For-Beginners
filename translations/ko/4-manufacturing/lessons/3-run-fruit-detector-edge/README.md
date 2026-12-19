# 엣지에서 과일 감지기 실행하기

![이 강의의 개략적인 스케치 노트](../../../../../translated_images/ko/lesson-17.bc333c3c35ba8e42.webp)

> 스케치 노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 크게 볼 수 있습니다.

이 동영상에서는 이 강의의 주제인 IoT 장치에서 이미지 분류기를 실행하는 방법을 개괄적으로 설명합니다.

[![Azure IoT Edge의 Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## 소개

지난 강의에서는 이미지 분류기를 사용해 익은 과일과 덜 익은 과일을 분류했습니다. IoT 장치의 카메라로 촬영한 이미지를 인터넷을 통해 클라우드 서비스로 전송했죠. 이러한 호출은 시간이 걸리고 비용이 들며, 사용하는 이미지 데이터의 종류에 따라 개인정보 보호와 관련된 문제를 일으킬 수도 있습니다.

이번 강의에서는 머신 러닝 (ML) 모델을 엣지, 즉 클라우드가 아니라 자체 네트워크에서 실행되는 IoT 장치에서 실행하는 방법을 배웁니다. 클라우드 컴퓨팅과 비교한 엣지 컴퓨팅의 이점과 단점, AI 모델을 엣지에 배포하는 방법, IoT 장치에서 모델에 액세스하는 방법을 알아봅니다.

이번 강의에서 다룰 내용:

* [엣지 컴퓨팅](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge 장치 등록](#register-an-iot-edge-device)
* [IoT Edge 장치 설정](#set-up-an-iot-edge-device)
* [모델 내보내기](#export-your-model)
* [배포용 컨테이너 준비](#prepare-your-container-for-deployment)
* [컨테이너 배포](#deploy-your-container)
* [IoT Edge 장치 사용](#use-your-iot-edge-device)

## 엣지 컴퓨팅

엣지 컴퓨팅은 IoT 데이터를 처리하는 컴퓨터를 데이터가 생성되는 곳에 최대한 가깝게 두는 방식입니다. 이 처리를 클라우드에서 수행하는 대신 클라우드의 가장자리, 즉 내부 네트워크로 옮깁니다.

![클라우드의 인터넷 서비스와 로컬 네트워크의 IoT 장치를 보여 주는 아키텍처 다이어그램](../../../../../translated_images/ko/cloud-without-edge.b4da641f6022c95e.webp)

지금까지의 강의에서는 장치가 데이터를 수집해 클라우드로 전송하고, 클라우드에서 데이터를 분석하거나 서버리스 함수 또는 AI 모델을 실행했습니다.

![로컬 네트워크의 IoT 장치가 엣지 장치에 연결되고, 엣지 장치가 클라우드에 연결되는 모습을 보여 주는 아키텍처 다이어그램](../../../../../translated_images/ko/cloud-with-edge.1e26462c62c126fe.webp)

엣지 컴퓨팅은 일부 클라우드 서비스를 클라우드에서 IoT 장치와 같은 네트워크에 있는 컴퓨터로 옮기고, 필요한 경우에만 클라우드와 통신하는 방식입니다. 예를 들어 엣지 장치에서 AI 모델을 실행해 과일의 숙성도를 분석하고, 덜 익은 과일에 비해 익은 과일이 몇 개인지와 같은 분석 결과만 클라우드로 전송할 수 있습니다.

✅ 지금까지 만든 IoT 애플리케이션을 생각해 보세요. 그중 어떤 부분을 엣지로 옮길 수 있을까요?

### 장점

엣지 컴퓨팅의 장점은 다음과 같습니다.

1. <strong>속도</strong> - 엣지 컴퓨팅은 장치와 같은 네트워크에서 작업을 수행하므로 인터넷을 통해 호출하지 않아도 되어 시간에 민감한 데이터에 적합합니다. 내부 네트워크는 인터넷 연결보다 훨씬 빠르게 동작할 수 있고 데이터가 이동하는 거리도 훨씬 짧기 때문에 속도가 더 빨라집니다.

    > 💁 인터넷 연결에 광케이블을 사용하면 데이터가 빛의 속도로 이동하지만, 데이터가 전 세계를 지나 클라우드 제공업체에 도달하는 데는 시간이 걸릴 수 있습니다. 예를 들어 유럽에서 미국의 클라우드 서비스로 데이터를 보내면, 대서양을 건너는 데만 광케이블로 최소 28ms가 걸립니다. 데이터를 대서양 횡단 케이블까지 보내고, 전기 신호를 빛 신호로 변환한 뒤 반대편에서 다시 변환하고, 광케이블에서 클라우드 제공업체까지 보내는 데 걸리는 시간은 여기에 포함되지 않습니다.

    또한 엣지 컴퓨팅은 네트워크 트래픽이 적어 인터넷 연결에 사용할 수 있는 제한된 대역폭의 혼잡으로 데이터 전송 속도가 느려질 위험을 줄입니다.

1. **원격 접근성** - 연결이 제한적이거나 연결할 수 없을 때, 또는 연결을 계속 사용하는 비용이 너무 비쌀 때 엣지 컴퓨팅을 활용할 수 있습니다. 예를 들어 기반 시설이 부족한 인도주의적 재난 지역이나 개발도상국에서 작업할 때 유용합니다.

1. **비용 절감** - 엣지 장치에서 데이터 수집, 저장, 분석 및 작업 트리거를 수행하면 클라우드 서비스 사용량이 줄어 IoT 애플리케이션의 전체 비용을 절감할 수 있습니다. 최근에는 NVIDIA의 [Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)와 같은 AI 가속기 보드 등 엣지 컴퓨팅용으로 설계된 장치가 늘고 있습니다. 이러한 장치는 GPU 기반 하드웨어를 사용해 미화$100.

1. **개인정보 보호 및 보안** - 엣지 컴퓨팅에서는 데이터가 네트워크에 머물고 클라우드에 업로드되지 않습니다. 민감한 정보와 개인 식별 정보의 경우 특히 선호되는 방식입니다. 데이터를 분석한 후 저장할 필요가 없으므로 데이터 유출 위험을 크게 줄일 수 있기 때문입니다. 의료 데이터와 보안 카메라 영상이 그 예입니다.

1. **보안이 취약한 장치 처리** - 알려진 보안 취약점이 있어 네트워크나 인터넷에 직접 연결하고 싶지 않은 장치가 있다면, 해당 장치를 IoT Edge 게이트웨이 장치와 별도의 네트워크에 연결할 수 있습니다. 그런 다음 이 엣지 장치를 더 넓은 네트워크나 인터넷에도 연결해 데이터 흐름을 양방향으로 관리할 수 있습니다.

1. **호환되지 않는 장치 지원** - HTTP 연결만 지원하거나 Bluetooth로만 연결할 수 있는 장치처럼 IoT Hub에 연결할 수 없는 장치가 있다면, IoT Edge 장치를 게이트웨이로 사용해 메시지를 IoT Hub로 전달할 수 있습니다.

✅ 조사해 보세요. 엣지 컴퓨팅에는 또 어떤 장점이 있을까요?

### 단점

엣지 컴퓨팅에는 다음과 같이 클라우드를 사용하는 편이 나을 수 있는 단점도 있습니다.

1. **확장성 및 유연성** - 클라우드 컴퓨팅은 서버와 기타 리소스를 추가하거나 줄여 네트워크 및 데이터 요구 사항에 실시간으로 대응할 수 있습니다. 엣지 컴퓨터를 더 추가하려면 장치를 직접 추가해야 합니다.

1. **안정성 및 복원력** - 클라우드 컴퓨팅은 중복성 및 재해 복구를 위해 여러 위치에 여러 서버를 제공하는 경우가 많습니다. 엣지에서 동일한 수준의 중복성을 확보하려면 많은 투자가 필요하고 구성 작업도 상당히 많습니다.

1. **유지 관리** - 클라우드 서비스 제공업체가 시스템 유지 관리 및 업데이트를 제공합니다.

✅ 조사해 보세요. 엣지 컴퓨팅에는 또 어떤 단점이 있을까요?

엣지 컴퓨팅의 단점은 실제로 클라우드 사용의 장점과 정반대입니다. 클라우드 제공업체의 전문성과 규모에 의존하는 대신, 직접 장치를 구축하고 관리해야 합니다.

엣지 컴퓨팅의 특성 덕분에 일부 위험은 완화됩니다. 예를 들어 공장에서 기계 데이터를 수집하는 엣지 장치를 실행하는 경우, 일부 재해 복구 상황은 고려하지 않아도 됩니다. 공장의 전원이 끊기면 엣지 장치가 처리하는 데이터를 생성하는 기계도 전원이 끊기므로 백업 엣지 장치가 필요하지 않습니다.

IoT 시스템에서는 시스템과 고객, 유지 관리 담당자의 요구에 따라 각 서비스를 활용하면서 클라우드 컴퓨팅과 엣지 컴퓨팅을 함께 사용하는 경우가 많습니다.

## Azure IoT Edge

![Azure IoT Edge 로고](../../../../../translated_images/ko/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge는 워크로드를 클라우드에서 엣지로 옮기는 데 도움이 되는 서비스입니다. 장치를 엣지 장치로 설정한 다음 클라우드에서 해당 엣지 장치로 코드를 배포할 수 있습니다. 이를 통해 클라우드와 엣지의 기능을 함께 활용할 수 있습니다.

> 🎓 <em>워크로드</em> 는 AI 모델, 애플리케이션 또는 서버리스 함수와 같이 어떤 종류의 작업을 수행하는 서비스를 가리키는 용어입니다.

예를 들어 클라우드에서 이미지 분류기를 학습시킨 다음, 클라우드에서 엣지 장치로 배포할 수 있습니다. 그러면 IoT 장치는 이미지를 인터넷으로 보내는 대신 분류를 위해 엣지 장치로 보냅니다. 모델의 새 버전을 배포해야 할 경우 클라우드에서 모델을 학습시키고 IoT Edge를 사용해 엣지 장치의 모델을 새 버전으로 업데이트할 수 있습니다.

> 🎓 IoT Edge에 배포되는 소프트웨어를 <em>모듈</em>. 이라고 합니다. 기본적으로 IoT Edge는 IoT Hub와 통신하는 모듈을 실행합니다. 예를 들면 `edgeAgent` 및 `edgeHub` 모듈이 있습니다. 이미지 분류기를 배포하면 추가 모듈로 배포됩니다.

IoT Edge는 IoT Hub에 통합되어 있으므로 IoT 장치를 관리할 때 사용하는 것과 동일한 서비스를 사용하고 동일한 수준의 보안을 유지하면서 엣지 장치를 관리할 수 있습니다.

IoT Edge는 <em>컨테이너</em> 의 코드를 실행합니다. 컨테이너는 컴퓨터의 나머지 애플리케이션과 격리되어 실행되는 독립형 애플리케이션입니다. 컨테이너를 실행하면 컴퓨터 안에서 실행되는 별도의 컴퓨터처럼 동작하며, 자체 소프트웨어, 서비스 및 애플리케이션을 실행합니다. 폴더 같은 항목을 컨테이너와 공유하도록 지정하지 않으면 대부분의 경우 컨테이너는 컴퓨터의 다른 항목에 액세스할 수 없습니다. 그런 다음 컨테이너는 연결하거나 네트워크에 노출할 수 있는 열린 포트를 통해 서비스를 제공합니다.

![컨테이너로 리디렉션되는 웹 요청](../../../../../translated_images/ko/container-web-browser.4ee81dd4f0d8838c.webp)

예를 들어 기본 HTTP 포트인 80번 포트에서 웹 사이트를 실행하는 컨테이너를 만들고, 컴퓨터에서도 80번 포트로 해당 사이트를 노출할 수 있습니다.

✅ 조사해 보세요. Docker나 Moby 같은 컨테이너 및 서비스에 대해 알아보세요.

Custom Vision을 사용해 이미지 분류기를 다운로드하고 컨테이너로 배포할 수 있습니다. 장치에서 직접 실행하거나 IoT Edge를 통해 배포할 수 있습니다. 컨테이너에서 실행되면 클라우드 버전과 동일한 REST API를 사용해 액세스할 수 있지만, 엔드포인트는 컨테이너를 실행하는 엣지 장치를 가리킵니다.

## IoT Edge 장치 등록

IoT Edge 장치를 사용하려면 IoT Hub에 등록해야 합니다.

### 작업 - IoT Edge 장치 등록

1. 다음 리소스 그룹에 IoT Hub를 만듭니다. `fruit-quality-detector` 를 기반으로 고유한 이름을 지정합니다. `fruit-quality-detector`.

1. 이라는 IoT Edge 장치를 `fruit-quality-detector-edge` IoT Hub에 등록합니다. 이 작업에 사용하는 명령은 엣지가 아닌 장치를 등록할 때 사용한 명령과 비슷하지만, `--edge-enabled` 플래그를 전달합니다.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    를 다음으로 바꿉니다. `<hub_name>` IoT Hub의 이름

1. 다음 명령을 사용해 장치의 연결 문자열을 가져옵니다.

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    를 다음으로 바꿉니다. `<hub_name>` IoT Hub의 이름

    Take a copy of the connection string that is shown in the output.

## IoT Edge 장치 설정

IoT Hub에 엣지 장치 등록을 만들었으면 엣지 장치를 설정할 수 있습니다.

### 작업 - IoT Edge 런타임 설치 및 시작

**IoT Edge 런타임은 Linux 컨테이너만 실행합니다..** Linux에서 실행하거나, Linux 가상 머신을 사용해 Windows에서 실행할 수 있습니다.

* Raspberry Pi를 IoT 장치로 사용하는 경우 지원되는 Linux 버전이 실행되므로 IoT Edge 런타임을 호스팅할 수 있습니다. 다음 안내를 따르세요. [Microsoft 문서의 Linux용 Azure IoT Edge 설치 가이드](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 에 따라 IoT Edge를 설치하고 연결 문자열을 설정합니다.

    > 💁 Raspberry Pi OS는 Debian Linux의 변형 버전입니다.

* Raspberry Pi가 아닌 Linux 컴퓨터를 사용한다면 해당 컴퓨터에서 IoT Edge 런타임을 실행할 수 있습니다. 다음 안내를 따르세요. [Microsoft 문서의 Linux용 Azure IoT Edge 설치 가이드](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 에 따라 IoT Edge를 설치하고 연결 문자열을 설정합니다.

<em> Windows를 사용하는 경우 다음 안내에 따라 Linux 가상 머신에 IoT Edge 런타임을 설치할 수 있습니다. [Microsoft 문서의 Windows 장치에 첫 IoT Edge 모듈 배포 빠른 시작 중 IoT Edge 런타임 설치 및 시작 섹션](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). 다음에 나오는 </em>모듈 배포* 섹션까지 진행하면 됩니다.

* macOS를 사용하는 경우 클라우드에서 가상 머신을 만들 수 있습니다. (VM) 을 IoT Edge 장치로 사용할 수 있습니다. 클라우드에서 만들고 인터넷을 통해 액세스할 수 있는 컴퓨터입니다. IoT Edge가 설치된 Linux VM을 만들 수 있습니다. 다음 안내를 따르세요. [IoT Edge를 실행하는 가상 머신 만들기 가이드](vm-iotedge.md) 에서 방법을 확인하세요.

## 모델 내보내기

엣지에서 분류기를 실행하려면 Custom Vision에서 내보내야 합니다. Custom Vision에서는 표준 모델과 압축 모델, 두 가지 유형을 생성할 수 있습니다. 압축 모델은 다양한 기법을 사용해 모델 크기를 줄이므로 IoT 장치에 다운로드하고 배포할 수 있을 만큼 작아집니다.

이미지 분류기를 만들 때 *Food* 도메인을 사용했습니다. 이 모델 버전은 식품 이미지 학습에 최적화되어 있습니다. Custom Vision에서는 학습 데이터를 사용해 새 도메인의 새 모델을 학습하도록 프로젝트의 도메인을 변경할 수 있습니다. Custom Vision에서 지원하는 모든 도메인은 표준 및 압축 버전으로 제공됩니다.

### 작업 - Food (압축) 도메인을 사용해 모델 학습

1. 다음 주소에서 Custom Vision 포털을 엽니다. [CustomVision.ai](https://customvision.ai) 를 열고, 아직 로그인하지 않았다면 로그인합니다. 그런 다음 `fruit-quality-detector` 프로젝트를 엽니다.

1. 를 선택합니다. <strong>설정</strong> 버튼 (⚙ 아이콘)

1. 목록에서 <em>도메인</em> 을 선택하고 *Food (압축)*

1. 아래의 *내보내기 기능*, 다음을 확인하고 *기본 플랫폼 (Tensorflow, CoreML, ONNX, ...)* 이 선택되어 있는지 확인합니다.

1. 설정 페이지 하단에서 **변경 사항 저장**.

1. 모델을 다시 학습시키려면 <strong>학습</strong> 버튼을 선택하고 *빠른 학습*.

### 작업 - 모델 내보내기

모델 학습이 완료되면 컨테이너로 내보내야 합니다.

1. 선택합니다 <strong>성능</strong> 탭에서 컴팩트 도메인으로 학습된 최신 반복을 찾습니다.

1. 선택합니다 <strong>내보내기</strong> 버튼을 상단에서 클릭합니다.

1. 선택합니다 **DockerFile**, 그런 다음 엣지 디바이스에 맞는 버전을 선택합니다:

    * Linux 컴퓨터, Windows 컴퓨터 또는 가상 머신에서 IoT Edge를 실행하는 경우 *Linux* 버전을 선택합니다.
    * Raspberry Pi에서 IoT Edge를 실행하는 경우 *ARM (Raspberry Pi 3)* 버전을 선택합니다.

    > 🎓 Docker는 컨테이너 관리에 가장 널리 사용되는 도구 중 하나이며, DockerFile은 컨테이너를 설정하는 방법을 설명하는 일련의 지침입니다.

1. 선택합니다 <strong>내보내기</strong> 를 선택하여 Custom Vision이 관련 파일을 만들도록 한 다음 <strong>다운로드</strong> 를 선택하여 ZIP 파일로 다운로드합니다.

1. 파일을 컴퓨터에 저장한 다음 폴더의 압축을 풉니다.

## 배포할 컨테이너 준비

![컨테이너를 빌드한 다음 컨테이너 레지스트리로 푸시하고, IoT Edge를 사용해 컨테이너 레지스트리에서 엣지 디바이스로 배포합니다](../../../../../translated_images/ko/container-edge-flow.c246050dd60ceefd.webp)

모델을 다운로드한 후에는 컨테이너로 빌드한 다음 컨테이너를 저장할 수 있는 온라인 위치인 컨테이너 레지스트리로 푸시해야 합니다. 그러면 IoT Edge가 레지스트리에서 컨테이너를 다운로드하여 디바이스로 푸시할 수 있습니다.

![Azure Container Registry 로고](../../../../../translated_images/ko/azure-container-registry-logo.09494206991d4b29.webp)

이 단원에서 사용할 컨테이너 레지스트리는 Azure Container Registry입니다. 이는 무료 서비스가 아니므로 비용을 절약하려면 [프로젝트를 정리](../../../clean-up.md) 하는 것을 잊지 마세요.

> 💁 Azure Container Registry 사용 비용은 [Azure Container Registry 가격 페이지](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### 작업 - Docker 설치

분류기를 빌드하고 배포하려면 [Docker](https://www.docker.com/).

IoT Edge를 설치한 디바이스가 아닌 다른 디바이스에서 컨테이너를 빌드하려는 경우에만 Docker를 설치해야 합니다. IoT Edge를 설치하는 과정에서 Docker도 함께 설치됩니다.

1. IoT Edge 디바이스와 다른 디바이스에서 Docker 컨테이너를 빌드하는 경우, [Docker 설치 페이지](https://www.docker.com/products/docker-desktop) 의 Docker 설치 지침에 따라 Docker Desktop 또는 Docker 엔진을 설치합니다. 설치 후 실행 중인지 확인하세요.

### 작업 - 컨테이너 레지스트리 리소스 만들기

1. 터미널 또는 명령 프롬프트에서 다음 명령을 실행하여 Azure Container Registry 리소스를 만듭니다:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    바꿉니다 `<Container registry name>` 컨테이너 레지스트리에 사용할 고유한 이름으로 바꾸세요. 문자와 숫자만 사용하고 `fruitqualitydetector`를 기준으로 이름을 정합니다. 이 이름은 컨테이너 레지스트리에 액세스하는 URL의 일부가 되므로 전역적으로 고유해야 합니다.

1. 다음 명령을 사용하여 Azure Container Registry에 로그인합니다:

    ```sh
    az acr login --name <Container registry name>
    ```

    바꿉니다 `<Container registry name>` 컨테이너 레지스트리에 사용한 이름으로 바꾸세요.

1. 다음 명령을 사용하여 컨테이너 레지스트리를 관리자 모드로 설정하고 암호를 생성할 수 있도록 합니다:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    바꿉니다 `<Container registry name>` 컨테이너 레지스트리에 사용한 이름으로 바꾸세요.

1. 다음 명령을 사용하여 컨테이너 레지스트리의 암호를 생성합니다:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    바꿉니다 `<Container registry name>` 컨테이너 레지스트리에 사용한 이름으로 바꾸세요.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### 작업 - 컨테이너 빌드

Custom Vision에서 다운로드한 항목은 컨테이너 빌드 방법을 설명하는 지침이 담긴 DockerFile과 컨테이너 내에서 실행되어 사용자 지정 비전 모델을 호스팅하고 이를 호출하는 REST API를 제공하는 애플리케이션 코드입니다. Docker를 사용해 DockerFile로 태그가 지정된 컨테이너를 빌드한 다음 컨테이너 레지스트리로 푸시할 수 있습니다.

> 🎓 컨테이너에는 이름과 버전을 정의하는 태그가 지정됩니다. 컨테이너를 업데이트해야 할 때 같은 태그를 사용하되 더 높은 버전으로 빌드할 수 있습니다.

1. 터미널 또는 명령 프롬프트를 열고 Custom Vision에서 다운로드한 압축 해제된 모델 폴더로 이동합니다.

1. 다음 명령을 실행하여 이미지를 빌드하고 태그를 지정합니다:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    바꿉니다 `<platform>` 이 컨테이너를 실행할 플랫폼으로 바꾸세요. IoT Edge를 Raspberry Pi에서 실행하는 경우 다음으로 설정합니다 `linux/armhf`, 그렇지 않으면 다음으로 설정합니다 `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### 작업 - 컨테이너를 컨테이너 레지스트리로 푸시

1. 다음 명령을 사용하여 컨테이너를 컨테이너 레지스트리로 푸시합니다:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    바꿉니다 `<Container registry name>` 컨테이너 레지스트리에 사용한 이름으로 바꾸세요.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. 푸시가 성공했는지 확인하려면 다음 명령을 사용하여 레지스트리의 컨테이너를 나열할 수 있습니다:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    바꿉니다 `<Container registry name>` 컨테이너 레지스트리에 사용한 이름으로 바꾸세요.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    출력에서 분류기가 표시됩니다.

## 컨테이너 배포

이제 컨테이너를 IoT Edge 디바이스에 배포할 수 있습니다. 배포하려면 배포 매니페스트, 즉 엣지 디바이스에 배포할 모듈을 나열하는 JSON 문서를 정의해야 합니다.

### 작업 - 배포 매니페스트 만들기

1. 다음 이름의 새 파일을 만듭니다 `deployment.json` 컴퓨터의 원하는 위치에 저장합니다.

1. 이 파일에 다음 내용을 추가합니다:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 이 파일은 다음 위치에서 찾을 수 있습니다 [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) 폴더입니다.

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. 배포 매니페스트가 들어 있는 폴더에서 다음 명령을 실행합니다:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    바꿉니다 `<hub_name>` IoT Hub의 이름으로 바꾸세요.

    The image classifier module will be deployed to your edge device.

### 작업 - 분류기 실행 확인

1. IoT Edge 디바이스에 연결합니다:

    * IoT Edge를 실행하는 데 Raspberry Pi를 사용하는 경우, 터미널에서 SSH를 사용하거나 VS Code의 원격 SSH 세션을 통해 연결합니다
    * Windows의 Linux 컨테이너에서 IoT Edge를 실행하는 경우 [구성 성공 확인 가이드](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) 의 단계에 따라 IoT Edge 디바이스에 연결합니다.
    * 가상 머신에서 IoT Edge를 실행하는 경우 다음을 사용하여 머신에 SSH로 연결할 수 있습니다 `adminUsername` 및 `password` VM을 만들 때 설정한 값을 사용하고, IP 주소 또는 DNS 이름을 사용합니다:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        또는:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        메시지가 나타나면 암호를 입력합니다

1. 연결되면 다음 명령을 실행하여 IoT Edge 모듈 목록을 가져옵니다:

    ```sh
    iotedge list
    ```

    > 💁 이 명령을 실행할 때 다음을 사용해야 할 수도 있습니다 `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. 다음 명령을 사용하여 이미지 분류기 모듈의 로그를 확인합니다:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 이 명령을 실행할 때 다음을 사용해야 할 수도 있습니다 `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### 작업 - 이미지 분류기 테스트

1. IoT Edge 에이전트를 실행하는 컴퓨터의 IP 주소 또는 호스트 이름을 사용하여 CURL로 이미지 분류기를 테스트할 수 있습니다. IP 주소를 확인합니다:

    * IoT Edge가 실행 중인 컴퓨터에서 작업한다면 다음을 사용할 수 있습니다 `localhost` 호스트 이름으로 사용합니다.
    * VM을 사용하는 경우 VM의 IP 주소 또는 DNS 이름을 사용할 수 있습니다
    * 그렇지 않으면 IoT Edge를 실행하는 컴퓨터의 IP 주소를 확인할 수 있습니다:
      * Windows 10에서는 다음을 따릅니다 [IP 주소 찾기 가이드](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS에서는 다음을 따릅니다 [Mac에서 IP 주소를 찾는 방법 가이드](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux에서는 다음의 비공개 IP 주소 찾기 섹션을 따릅니다 [Linux에서 IP 주소를 찾는 방법 가이드](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. 다음 curl 명령을 실행하여 로컬 파일로 컨테이너를 테스트할 수 있습니다:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    바꿉니다 `<IP address or name>` IoT Edge를 실행하는 컴퓨터의 IP 주소 또는 호스트 이름으로 바꾸세요. 다음을 바꿉니다 `<file_Name>` 테스트할 파일의 이름으로 바꾸세요.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 여기서는 Azure 리소스를 사용하지 않으므로 예측 키를 제공할 필요가 없습니다. 대신 공개 엔드포인트와 API 키에 의존하지 않고 내부 보안 요구 사항에 따라 내부 네트워크에서 보안을 구성합니다.

## IoT Edge 디바이스 사용

이제 이미지 분류기가 IoT Edge 디바이스에 배포되었으므로 IoT 디바이스에서 이를 사용할 수 있습니다.

### 작업 - IoT Edge 디바이스 사용

IoT Edge 분류기를 사용하여 이미지를 분류하려면 해당 가이드를 따라 진행합니다:

* [Arduino - Wio Terminal](wio-terminal.md)
* [싱글 보드 컴퓨터 - Raspberry Pi/가상 IoT 디바이스](single-board-computer.md)

### 모델 재학습

IoT Edge에서 이미지 분류기를 실행할 때의 단점 중 하나는 Custom Vision 프로젝트에 연결되지 않는다는 것입니다. Custom Vision의 <strong>예측</strong> 탭을 보면 엣지 기반 분류기를 사용해 분류한 이미지가 표시되지 않습니다.

이는 예상된 동작입니다. 분류를 위해 이미지가 클라우드로 전송되지 않으므로 클라우드에서 사용할 수 없습니다. IoT Edge를 사용하는 장점 중 하나는 개인정보 보호입니다. 이미지가 네트워크 외부로 전송되지 않습니다. 또 다른 장점은 오프라인으로 작업할 수 있다는 점으로, 디바이스가 인터넷에 연결되어 있지 않을 때 이미지를 업로드할 필요가 없습니다. 단점은 모델을 개선하는 일입니다. 이미지 분류기를 개선하고 다시 학습시키기 위해 수동으로 재분류할 이미지를 저장하는 다른 방법을 구현해야 합니다.

✅ 분류기를 재학습시키기 위해 이미지를 업로드할 방법을 생각해 보세요.

---

## 🚀 도전 과제

엣지 디바이스에서 AI 모델을 실행하면 네트워크 이동 거리가 짧아 클라우드에서 실행하는 것보다 빠를 수 있습니다. 모델을 실행하는 하드웨어가 클라우드만큼 강력하지 않을 수 있기 때문에 더 느릴 수도 있습니다.

시간을 측정하고 엣지 디바이스에 요청하는 것이 클라우드에 요청하는 것보다 빠른지 느린지 비교해 보세요. 차이가 있거나 없는 이유를 생각해 보세요. 특수 하드웨어를 사용해 엣지에서 AI 모델을 더 빠르게 실행하는 방법을 조사해 보세요.

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## 복습 및 자기 학습

* 컨테이너에 대해 더 알아보려면 다음을 읽어 보세요 [Wikipedia의 OS 수준 가상화 페이지](https://wikipedia.org/wiki/OS-level_virtualization)
* 5G가 엣지 컴퓨팅 확장에 어떻게 도움이 되는지 중점적으로 다룬 엣지 컴퓨팅에 대한 자세한 내용은 다음을 읽어 보세요 [NetworkWorld의 엣지 컴퓨팅이란 무엇이며 왜 중요한가? 기사](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge에서 AI 서비스를 실행하는 방법을 더 알아보려면 다음을 시청하세요 [Microsoft Channel9의 Learn Live 에피소드: 사전 구축된 엣지 AI 서비스에서 Azure IoT Edge를 사용하여 언어 감지하기](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## 과제

[엣지에서 다른 서비스 실행](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->