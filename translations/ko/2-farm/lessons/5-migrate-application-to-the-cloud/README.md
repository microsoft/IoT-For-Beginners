# 애플리케이션 로직을 클라우드로 마이그레이션하기

![이 강의의 스케치 노트 개요](../../../../../translated_images/ko/lesson-9.dfe99c8e891f48e1.webp)

> 스케치 노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 크게 볼 수 있습니다.


이 강의는 다음 과정의 일부로 진행되었습니다: [초보자를 위한 IoT 프로젝트 2 - 디지털 농업 시리즈](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) 의 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![서버리스 코드로 IoT 장치 제어하기](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## 소개

지난 강의에서는 식물 토양 수분 모니터링과 릴레이 제어를 클라우드 기반 IoT 서비스에 연결하는 방법을 배웠습니다. 다음 단계는 릴레이의 타이밍을 제어하는 서버 코드를 클라우드로 옮기는 것입니다. 이 강의에서는 서버리스 함수를 사용해 이를 수행하는 방법을 배웁니다.

이 강의에서 다룰 내용:

* [서버리스란?](#what-is-serverless)
* [서버리스 애플리케이션 만들기](#create-a-serverless-application)
* [IoT Hub 이벤트 트리거 만들기](#create-an-iot-hub-event-trigger)
* [서버리스 코드에서 직접 메서드 요청 보내기](#send-direct-method-requests-from-serverless-code)
* [서버리스 코드를 클라우드에 배포하기](#deploy-your-serverless-code-to-the-cloud)

## 서버리스란?

서버리스 또는 서버리스 컴퓨팅은 다양한 종류의 이벤트에 응답하여 클라우드에서 실행되는 작은 코드 블록을 만드는 것을 말합니다. 이벤트가 발생하면 코드가 실행되고 이벤트에 관한 데이터가 코드에 전달됩니다. 이러한 이벤트는 웹 요청, 큐에 추가된 메시지, 데이터베이스의 데이터 변경, IoT 장치가 IoT 서비스로 보낸 메시지 등 여러 곳에서 발생할 수 있습니다.

![IoT 서비스에서 서버리스 서비스로 이벤트가 전송되고, 여러 함수가 동시에 실행되어 모든 이벤트를 처리하는 모습](../../../../../translated_images/ko/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 이전에 데이터베이스 트리거를 사용해 본 적이 있다면, 행을 삽입하는 것과 같은 이벤트에 의해 코드가 트리거되는 동일한 개념으로 생각할 수 있습니다.

![여러 이벤트가 동시에 전송되면 서버리스 서비스가 확장되어 모든 이벤트를 동시에 실행합니다](../../../../../translated_images/ko/serverless-scaling.f8c769adf0413fd1.webp)

이벤트가 발생할 때만 코드가 실행되므로 다른 시간에는 코드를 계속 실행 상태로 유지할 필요가 없습니다. 이벤트가 발생하면 코드가 로드되어 실행됩니다. 따라서 서버리스는 확장성이 매우 뛰어납니다. 여러 이벤트가 동시에 발생하면 클라우드 공급자는 사용 가능한 서버 어디에서든 필요한 만큼 함수를 동시에 실행할 수 있습니다. 단점은 이벤트 간에 정보를 공유해야 하는 경우, 메모리에 저장하는 대신 데이터베이스 같은 곳에 저장해야 한다는 점입니다.

코드는 이벤트의 세부 정보를 매개변수로 받는 함수로 작성됩니다. 다양한 프로그래밍 언어를 사용해 이러한 서버리스 함수를 작성할 수 있습니다.

> 🎓 서버리스는 Functions as a Service라고도 합니다 (FaaS) 각 이벤트 트리거가 코드의 함수로 구현되기 때문입니다.

이름과 달리 서버리스도 실제로는 서버를 사용합니다. 이 이름이 붙은 이유는 개발자인 여러분이 코드를 실행하는 데 필요한 서버에는 신경 쓸 필요가 없고, 이벤트에 응답하여 코드가 실행되는지만 신경 쓰면 되기 때문입니다. 클라우드 공급자는 코드를 실행하는 서버리스 <em>런타임</em> 을 제공하며, 이 런타임은 코드 실행에 필요한 서버, 네트워킹, 스토리지, CPU, 메모리 및 그 밖의 모든 요소를 할당하고 관리합니다. 이 모델에서는 서버가 없으므로 서버별로 서비스 비용을 지불하지 않습니다. 대신 코드 실행 시간과 사용한 메모리 양에 따라 비용을 지불합니다.

> 💰 서버리스는 클라우드에서 코드를 실행하는 가장 저렴한 방법 중 하나입니다. 예를 들어, 이 글을 작성하는 시점에 한 클라우드 공급자는 서버리스 함수를 월간 총 1,000,000회까지 실행할 수 있도록 허용하며, 그 횟수를 초과하면 미국 달러로$실행 1,000,000회당 0.20달러를 청구합니다. 코드가 실행되지 않을 때는 비용이 발생하지 않습니다.

IoT 개발자에게 서버리스 모델은 이상적입니다. 클라우드 호스팅 IoT 서비스에 연결된 모든 IoT 장치에서 보낸 메시지에 응답하는 함수를 작성할 수 있습니다. 코드는 전송된 모든 메시지를 처리하지만, 필요할 때만 실행됩니다.

✅ MQTT를 통해 메시지를 수신 대기하는 서버 코드로 작성한 코드를 다시 살펴보세요. 서버리스를 사용하면 이 코드가 클라우드에서 어떻게 실행될 수 있을까요? 서버리스 컴퓨팅을 지원하려면 코드가 어떻게 바뀌어야 할까요?

> 💁 서버리스 모델은 코드 실행뿐 아니라 다른 클라우드 서비스에도 도입되고 있습니다. 예를 들어 클라우드에서는 서버리스 가격 모델을 사용하는 서버리스 데이터베이스를 이용할 수 있습니다. 이 모델에서는 쿼리나 삽입처럼 데이터베이스에 요청을 보낼 때마다 비용을 지불하며, 일반적으로 요청을 처리하는 데 필요한 작업량을 기준으로 요금이 책정됩니다. 예를 들어 기본 키를 사용해 한 행을 선택하는 작업은 여러 테이블을 조인하고 수천 개의 행을 반환하는 복잡한 작업보다 비용이 적게 듭니다.

## 서버리스 애플리케이션 만들기

Microsoft의 서버리스 컴퓨팅 서비스는 Azure Functions라고 합니다.

![Azure Functions 로고](../../../../../translated_images/ko/azure-functions-logo.1cfc8e3204c9c44a.webp)

아래의 짧은 동영상에서 Azure Functions의 개요를 확인할 수 있습니다

[![Azure Functions 개요 동영상](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 위 이미지를 클릭하여 동영상을 시청하세요

✅ 잠시 시간을 내어 [Microsoft Azure Functions 문서](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

에서 Azure Functions 개요를 조사하고 읽어 보세요.#Azure Functions를 작성하려면 원하는 언어로 Azure Functions 앱을 시작하면 됩니다. 기본적으로 Azure Functions는 Python, JavaScript, TypeScript, C#, F

> , Java, PowerShell을 지원합니다. 이 강의에서는 Python으로 Azure Functions 앱을 작성하는 방법을 배웁니다.

💁 Azure Functions는 사용자 지정 핸들러도 지원하므로 COBOL과 같은 오래된 언어를 포함해 HTTP 요청을 지원하는 모든 언어로 함수를 작성할 수 있습니다. *Functions 앱은 하나 이상의* 트리거

### (이벤트에 응답하는 함수)로 구성됩니다. 하나의 Functions 앱 안에 여러 트리거를 둘 수 있으며, 모두 공통 구성을 공유합니다. 예를 들어 Functions 앱의 구성 파일에 IoT Hub 연결 정보를 설정하면 앱에 있는 모든 함수가 이를 사용해 연결하고 이벤트를 수신 대기할 수 있습니다.

> 작업 - Azure Functions 도구 설치하기

이 문서를 작성하는 시점에는 Python 프로젝트에서 Azure Functions 코드 도구가 Apple Silicon에서 완전히 작동하지 않습니다. 대신 Intel 기반 Mac, Windows PC 또는 Linux PC를 사용해야 합니다.

Azure Functions의 뛰어난 기능 중 하나는 로컬에서 실행할 수 있다는 점입니다. 클라우드에서 사용하는 것과 동일한 런타임을 컴퓨터에서 실행할 수 있으므로 IoT 메시지에 응답하는 코드를 작성해 로컬에서 실행할 수 있습니다. 이벤트가 처리되는 동안 코드를 디버그할 수도 있습니다. 코드가 만족스러우면 클라우드에 배포할 수 있습니다.

1. Azure Functions 도구는 Azure Functions Core Tools라고 하는 CLI로 제공됩니다. [의 지침에 따라 Azure Functions Core Tools를 설치하세요.](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code용 Azure Functions 확장을 설치하세요. 이 확장은 Azure Functions를 만들고 디버그하고 배포하는 기능을 제공합니다. 설치 지침은 [Azure Functions 확장 문서](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) 를 참조하세요.

Azure Functions 앱을 클라우드에 배포하면 애플리케이션 파일과 로그 파일 같은 항목을 저장하기 위해 소량의 클라우드 스토리지를 사용해야 합니다. Functions 앱을 로컬에서 실행할 때도 클라우드 스토리지에 연결해야 하지만, 실제 클라우드 스토리지 대신 [Azurite](https://github.com/Azure/Azurite)라는 스토리지 에뮬레이터를 사용할 수 있습니다. 이 프로그램은 로컬에서 실행되지만 클라우드 스토리지처럼 작동합니다.

> 🎓 Azure에서 Azure Functions가 사용하는 스토리지는 Azure Storage Account입니다. 이 계정에는 파일, Blob, 테이블의 데이터 또는 큐의 데이터를 저장할 수 있습니다. Functions 앱과 웹 앱처럼 여러 앱에서 하나의 스토리지 계정을 공유할 수 있습니다.

1. Azurite는 Node.js 앱이므로 Node.js를 설치해야 합니다. 다운로드 및 설치 지침은 [Node.js 웹 사이트](https://nodejs.org/)에서 확인할 수 있습니다. Mac을 사용한다면 [Homebrew](https://formulae.brew.sh/formula/node).

1. 로 설치할 수도 있습니다. (`npm` 다음 명령을 사용해 Azurite를 설치하세요):

    ```sh
    npm install -g azurite
    ```

1. 은 Node.js를 설치할 때 함께 설치되는 도구입니다 `azurite` 데이터를 저장하는 데 사용할 폴더를

    ```sh
    mkdir azurite
    ```

1. 이라는 이름으로 만드세요:

    ```sh
    azurite --location azurite
    ```

    다음 명령을 실행해 새 폴더를 전달하세요:

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Azurite 스토리지 에뮬레이터가 시작되고 로컬 Functions 런타임의 연결을 기다립니다.

작업 - Azure Functions 프로젝트 만들기

1. Azure Functions CLI를 사용해 새 Functions 앱을 만들 수 있습니다. `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Functions 앱을 위한 폴더를 만들고 해당 폴더로 이동하세요. 폴더 이름을

    ```sh
    python3 -m venv .venv
    ```

1. 로 지정하세요.

    * 이 폴더 안에 Python 가상 환경을 만드세요:
        * 가상 환경을 활성화하세요:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Windows의 경우:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * 명령 프롬프트 또는 Windows Terminal의 명령 프롬프트를 사용하는 경우 다음을 실행하세요:

        ```cmd
        source ./.venv/bin/activate
        ```

    > PowerShell을 사용하는 경우 다음을 실행하세요: `.venv` macOS 또는 Linux의 경우 다음을 실행하세요:

1. 💁 이 명령은 가상 환경을 만드는 명령을 실행한 위치에서 실행해야 합니다. 절대로

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    폴더 안으로 이동할 필요가 없습니다. 항상 가상 환경을 만든 폴더에서 활성화 명령과 패키지 설치 또는 코드 실행 명령을 실행해야 합니다.

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. 다음 명령을 실행해 이 폴더에 Functions 앱을 만드세요: `local.settings.json` 파일에는 Functions 앱이 사용할 스토리지 계정 설정이 들어 있습니다. 기본값은 빈 설정이므로 값을 지정해야 합니다. Azurite 로컬 스토리지 에뮬레이터에 연결하려면 다음 값으로 설정하세요:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements 파일을 사용해 필요한 Pip 패키지를 설치하세요:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Functions 앱을 클라우드에 배포할 때 런타임이 올바른 패키지를 설치하도록 하려면 필요한 Pip 패키지가 이 파일에 있어야 합니다.

1. 모든 것이 제대로 작동하는지 확인하려면 Functions 런타임을 시작하면 됩니다. 다음 명령을 실행하세요:

    ```sh
    func start
    ```

    런타임이 시작되고 작업 함수 (트리거).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > 를 찾지 못했다는 메시지가 표시됩니다. `func` ⚠️ 방화벽 알림이 표시되면

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > 애플리케이션이 네트워크를 읽고 쓸 수 있어야 합니다. [Functions 앱이 제대로 시작되고 실행 중인 함수를 표시한다면 이 경고는 무시해도 됩니다. 앞서 언급한](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) Microsoft Docs Q&A의 이 질문

1. 에서 설명했듯이, 이 경고는 무시해도 됩니다. `ctrl+c`.

1. 를 눌러 Functions 앱을 중지하세요.

    ```sh
    code .
    ```

    VS Code를 연 다음 이 폴더를 열거나 다음 명령을 실행해 현재 폴더를 VS Code에서 여세요:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![VS Code가 Functions 프로젝트를 감지하고 다음 알림을 표시합니다:](../../../../../translated_images/ko/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code 터미널에서 Python 가상 환경이 실행 중인지 확인하세요. 필요한 경우 가상 환경을 종료한 후 다시 시작하세요.

## IoT Hub 이벤트 트리거 만들기

Functions 앱은 서버리스 코드의 기본 틀입니다. IoT Hub 이벤트에 응답하려면 이 앱에 IoT Hub 트리거를 추가할 수 있습니다. 이 트리거는 IoT Hub로 전송되는 메시지 스트림에 연결하여 메시지에 응답해야 합니다. 이 메시지 스트림을 가져오려면 트리거가 IoT Hub의 *이벤트 허브 호환 엔드포인트*.

IoT Hub는 Azure Event Hubs라는 다른 Azure 서비스를 기반으로 합니다. Event Hubs는 메시지를 보내고 받을 수 있는 서비스이며, IoT Hub는 여기에 IoT 장치용 기능을 추가합니다. IoT Hub에서 메시지를 읽기 위해 연결하는 방법은 Event Hubs를 사용할 때와 같습니다.

✅ 조사해 보기: 다음 문서에서 Event Hubs 개요를 읽어 보세요. [Azure Event Hubs 설명서](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). 기본 기능은 IoT Hub와 어떻게 비교되나요?

IoT 장치가 IoT Hub에 연결하려면 허용된 장치만 연결할 수 있도록 하는 비밀 키를 사용해야 합니다. 메시지를 읽기 위해 연결할 때도 마찬가지입니다. 코드에는 비밀 키와 IoT Hub 세부 정보가 포함된 연결 문자열이 필요합니다.

> 💁 기본 연결 문자열에는 **iothubowner** 권한이 있으며, 이 연결 문자열을 사용하는 모든 코드에 IoT Hub에 대한 전체 권한을 부여합니다. 이상적으로는 필요한 최소 권한으로 연결해야 합니다. 이에 대해서는 다음 강의에서 다룹니다.

트리거가 연결되면, 어떤 장치에서 보낸 메시지인지에 관계없이 IoT Hub로 전송되는 모든 메시지마다 함수 내부의 코드가 호출됩니다. 메시지는 매개 변수로 트리거에 전달됩니다.

### 작업 - Event Hub 호환 엔드포인트 연결 문자열 가져오기

1. VS Code 터미널에서 다음 명령을 실행하여 IoT Hub의 Event Hub 호환 엔드포인트에 대한 연결 문자열을 가져옵니다:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    다음을 바꾸세요. `<hub_name>` IoT Hub에 사용한 이름으로 바꾸세요.

1. VS Code에서 `local.settings.json` 파일을 엽니다. 다음 추가 값을 `Values` 섹션 안에 넣습니다:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    다음을 바꾸세요. `<connection string>` 이전 단계의 값으로 바꾸세요. 유효한 JSON이 되도록 위 줄 끝에 쉼표를 추가해야 합니다.

### 작업 - 이벤트 트리거 만들기

이제 이벤트 트리거를 만들 준비가 되었습니다.

1. VS Code 터미널에서 다음 명령을 `soil-moisture-trigger` 폴더 안에서 실행합니다:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    이 명령은 `iot-hub-trigger`이라는 새 Function을 만듭니다. 트리거는 IoT Hub의 Event Hub 호환 엔드포인트에 연결하므로 이벤트 허브 트리거를 사용할 수 있습니다. IoT Hub 전용 트리거는 없습니다.

이 명령은 `soil-moisture-trigger` 폴더 안에 `iot-hub-trigger` 이라는 폴더를 만들고, 이 함수가 포함된 파일을 그 안에 넣습니다. 이 폴더에는 다음 파일이 들어 있습니다:

* `__init__.py` - 이 파일은 트리거가 들어 있는 Python 코드 파일입니다. 폴더를 Python 모듈로 만들기 위해 표준 Python 파일 이름 규칙을 따릅니다.

    이 파일에는 다음 코드가 들어 있습니다:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    트리거의 핵심은 `main` 함수입니다. IoT Hub의 이벤트를 받아 호출되는 함수가 바로 이 함수입니다. 이 함수에는 `event` 이라는 매개 변수가 있으며, 이 매개 변수에는 `EventHubEvent`가 들어 있습니다. IoT Hub로 메시지가 전송될 때마다 이 함수가 호출되고, 해당 메시지는 `event`로 전달되며, 지난 강의에서 본 주석과 동일한 속성도 함께 전달됩니다.

    The core of this function logs the event.

* `function.json` - 이 파일에는 트리거 구성이 들어 있습니다. 주요 구성은 `bindings`이라는 섹션에 있습니다. 바인딩은 Azure Functions와 다른 Azure 서비스 간의 연결을 뜻합니다. 이 함수에는 이벤트 허브에 대한 입력 바인딩이 있습니다. 즉, 이벤트 허브에 연결하여 데이터를 받습니다.

    > 💁 출력 바인딩을 사용해 함수의 출력을 다른 서비스로 보낼 수도 있습니다. 예를 들어 데이터베이스에 출력 바인딩을 추가하고 함수에서 IoT Hub 이벤트를 반환하면, 해당 이벤트가 자동으로 데이터베이스에 삽입됩니다.

    ✅ 조사해 보기: 다음 문서에서 바인딩에 대해 읽어 보세요. [Azure Functions 트리거 및 바인딩 개념 설명서](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    의 `bindings` 섹션에는 바인딩 구성이 들어 있습니다. 중요한 값은 다음과 같습니다:

  * `"type": "eventHubTrigger"` - 이 값은 함수가 Event Hub의 이벤트를 수신해야 함을 나타냅니다.
  * `"name": "events"` - 이 값은 Event Hub 이벤트에 사용할 매개 변수 이름입니다. Python 코드의 `main` 함수에 있는 매개 변수 이름과 일치합니다.
  * `"direction": "in"` - 입력 바인딩입니다. 이벤트 허브의 데이터가 함수로 전달됩니다.
  * `"connection": ""` - 연결 문자열을 가져올 설정의 이름을 정의합니다. 로컬에서 실행할 때는 이 설정을 `local.settings.json` 파일에서 읽습니다.

    > 💁 연결 문자열은 `function.json` 파일에 저장할 수 없으며 설정에서 읽어야 합니다. 이는 실수로 연결 문자열을 노출하지 않도록 하기 위한 것입니다.

1. Azure Functions 템플릿의 [버그 때문에](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` 에 있는 `cardinality` 필드의 값이 잘못되어 있습니다. 이 필드의 값을 `many` 에서 `one`:

    ```json
    "cardinality": "one",
    ```

1. 의 값을 업데이트하여 `"connection"` 파일에서 `function.json` 파일에 추가한 새 값을 가리키도록 합니다: `local.settings.json` 파일:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 기억하세요. 실제 연결 문자열이 아니라 설정을 가리켜야 합니다.

1. 연결 문자열에는 `eventHubName` 값이 포함되어 있으므로 `function.json` 파일에서 이 값은 지워야 합니다. 이 값을 빈 문자열로 업데이트하세요:

    ```json
    "eventHubName": "",
    ```

### 작업 - 이벤트 트리거 실행하기

1. IoT Hub 이벤트 모니터가 실행 중이지 않은지 확인하세요. Functions 앱과 동시에 실행되면 Functions 앱이 연결하여 이벤트를 수신할 수 없습니다.

    > 💁 여러 앱이 서로 다른 *소비자 그룹*. 을 사용하여 IoT Hub 엔드포인트에 연결할 수 있습니다. 이 내용은 이후 강의에서 다룹니다.

1. Functions 앱을 실행하려면 VS Code 터미널에서 다음 명령을 실행합니다.

    ```sh
    func start
    ```

    Functions 앱이 시작되고 `iot-hub-trigger` 함수를 검색합니다. 그런 다음 지난 하루 동안 IoT Hub로 전송된 이벤트를 처리합니다.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    함수가 호출될 때마다 출력에 `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` 블록이 표시되므로 함수가 호출될 때마다 처리된 메시지 수를 확인할 수 있습니다.

1. IoT 장치가 실행 중인지 확인하세요. Functions 앱에 새 토양 수분 메시지가 표시됩니다.

1. Functions 앱을 중지했다가 다시 시작하세요. 이전 메시지를 다시 처리하지 않고 새 메시지만 처리하는 것을 확인할 수 있습니다.

> 💁 VS Code는 Functions 디버깅도 지원합니다. 코드 각 줄의 시작 부분 옆 테두리를 클릭하거나 코드 줄에 커서를 놓고 *실행 -> 중단점 전환*, 을 선택하거나 `F9`를 눌러 중단점을 설정할 수 있습니다. 디버거를 시작하려면 *실행 -> 디버깅 시작*, 을 누르거나 `F5`를 선택하거나 *실행 및 디버그* 창을 선택한 다음 **디버깅 시작** 버튼을 선택합니다. 이렇게 하면 처리 중인 이벤트의 세부 정보를 확인할 수 있습니다.

#### 문제 해결

* 다음 오류가 발생하면:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite가 실행 중인지 확인하고, `AzureWebJobsStorage` 파일에서 `local.settings.json` 을 다음과 같이 설정했는지 확인하세요. `UseDevelopmentStorage=true`.

* 다음 오류가 발생하면:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    다음 항목을 설정했는지 확인하세요. `cardinality` 파일에서 `function.json` 을 다음과 같이 설정했는지 확인하세요. `one`.

* 다음 오류가 발생하면:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    다음 항목을 설정했는지 확인하세요. `eventHubName` 파일에서 `function.json` 을 빈 문자열로 설정했는지 확인하세요.

## 서버리스 코드에서 직접 메서드 요청 보내기

지금까지 Functions 앱은 Event Hub 호환 엔드포인트를 사용해 IoT Hub의 메시지를 수신했습니다. 이제 IoT 장치에 명령을 보내야 합니다. 이는 *레지스트리 관리자*. 를 통해 IoT Hub에 다른 방식으로 연결하여 수행합니다. 레지스트리 관리자는 IoT Hub에 등록된 장치를 확인하고, 클라우드에서 장치로 보내는 메시지 전송, 직접 메서드 요청 또는 장치 쌍 업데이트를 통해 장치와 통신할 수 있는 도구입니다. 또한 이 도구를 사용해 IoT Hub에서 IoT 장치를 등록, 업데이트 또는 삭제할 수 있습니다.

레지스트리 관리자에 연결하려면 연결 문자열이 필요합니다.

### 작업 - 레지스트리 관리자 연결 문자열 가져오기

1. 연결 문자열을 가져오려면 다음 명령을 실행합니다:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    다음을 바꾸세요. `<hub_name>` IoT Hub에 사용한 이름으로 바꾸세요.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code에서 `local.settings.json` 파일을 엽니다. 다음 추가 값을 `Values` 섹션 안에 넣습니다:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    다음을 바꾸세요. `<connection string>` 이전 단계의 값으로 바꾸세요. 유효한 JSON이 되도록 위 줄 끝에 쉼표를 추가해야 합니다.

### 작업 - 장치에 직접 메서드 요청 보내기

1. 레지스트리 관리자의 SDK는 Pip 패키지로 제공됩니다. 이 패키지에 대한 종속성을 추가하려면 다음 줄을 `requirements.txt` 파일에 넣습니다:

    ```sh
    azure-iot-hub
    ```

1. VS Code 터미널에서 가상 환경이 활성화되어 있는지 확인하고, 다음 명령을 실행해 Pip 패키지를 설치합니다:

    ```sh
    pip install -r requirements.txt
    ```

1. 다음 import 문을 `__init__.py` 파일에 추가합니다:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    이 코드는 시스템 라이브러리와 레지스트리 관리자와 상호 작용하고 직접 메서드 요청을 보내는 라이브러리를 가져옵니다.

1. 다음 내부의 코드를 제거하되 `main` 메서드 자체는 남겨 둡니다.

1. 메서드에서 `main` 다음 코드를 추가합니다:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    이 코드는 IoT 장치가 보낸 JSON 메시지가 들어 있는 이벤트 본문을 추출합니다.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. 그 아래에 다음 코드를 추가합니다:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    이 코드는 메시지에서 토양 수분 값을 가져옵니다. 그런 다음 토양 수분을 확인하고 값에 따라 직접 메서드 요청을 위한 도우미 클래스를 만듭니다. 이 클래스는 `relay_on` 또는 `relay_off` 직접 메서드에 사용됩니다. 메서드 요청에는 페이로드가 필요하지 않으므로 빈 JSON 문서를 보냅니다.

1. 그 아래에 다음 코드를 추가합니다:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    이 코드는 `REGISTRY_MANAGER_CONNECTION_STRING` 을 `local.settings.json` 파일에서 불러옵니다. 이 파일의 값은 환경 변수로 제공되며, 모든 환경 변수의 딕셔너리를 반환하는 `os.environ` 함수를 사용해 읽을 수 있습니다.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. 아래에 다음 코드를 추가합니다:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    이 코드는 레지스트리 관리자가 원격 분석 데이터를 보낸 장치에 직접 메서드 요청을 보내도록 합니다.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions 앱을 실행하고 IoT 장치가 데이터를 보내고 있는지 확인합니다. 메시지가 처리되고 직접 메서드 요청이 전송되는 것을 볼 수 있습니다. 토양 수분 센서를 흙에 넣었다 빼면서 값이 변하고 릴레이가 켜졌다 꺼지는 것을 확인합니다.

> 💁 이 코드는 [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) 폴더에서 찾을 수 있습니다.

## 서버리스 코드를 클라우드에 배포하기

이제 코드가 로컬에서 작동하므로, 다음 단계는 Functions App을 클라우드에 배포하는 것입니다.

### 작업 - 클라우드 리소스 만들기

Functions 앱은 IoT Hub용으로 만든 리소스 그룹 안에 있는 Azure의 Functions App 리소스에 배포해야 합니다. 또한 로컬에서 실행 중인 에뮬레이터를 대체할 Storage Account를 Azure에 만들어야 합니다.

1. 다음 명령을 실행하여 Storage Account를 만듭니다:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    바꿉니다 `<storage_name>` Storage Account의 이름으로 바꿉니다. 이 이름은 Storage Account에 액세스하는 데 사용되는 URL의 일부이므로 전역적으로 고유해야 합니다. 이름에는 소문자와 숫자만 사용할 수 있으며, 다른 문자는 허용되지 않고 길이는 최대 24자입니다. 다음과 같은 이름을 사용하고 `sms` 끝에 임의의 단어나 이름처럼 고유한 식별자를 추가합니다.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. 다음 명령을 실행하여 Function App을 만듭니다:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    바꿉니다 `<location>` 이전 단원에서 리소스 그룹을 만들 때 사용한 위치로 바꿉니다.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### 작업 - 애플리케이션 설정 업로드하기

Functions App을 개발할 때 일부 설정을 `local.settings.json` 파일에 저장하여 IoT Hub의 연결 문자열을 보관했습니다. 이 설정을 Azure의 Function App에 있는 Application Settings에 기록해야 코드에서 사용할 수 있습니다.

> 🎓 `local.settings.json` 파일은 로컬 개발 설정 전용이며, GitHub와 같은 소스 코드 관리에 커밋해서는 안 됩니다. 클라우드에 배포하면 Application Settings를 사용합니다. Application Settings는 클라우드에 저장되는 키/값 쌍이며, 코드 또는 런타임이 IoT Hub에 연결할 때 환경 변수에서 읽습니다.

1. 다음 명령을 실행하여 Functions App의 Application Settings에 `IOT_HUB_CONNECTION_STRING` 설정을 지정합니다:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    바꿉니다 `<functions_app_name>` Functions App에 사용한 이름으로 바꿉니다.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. 위 단계를 반복하되, `REGISTRY_MANAGER_CONNECTION_STRING` 의 값을 `local.settings.json` 파일의 해당 값으로 설정합니다.

이러한 명령을 실행하면 함수 앱의 모든 Application Settings 목록도 출력됩니다. 이를 사용하여 값이 올바르게 설정되었는지 확인할 수 있습니다.

> 💁 이미 `AzureWebJobsStorage`에 대한 값이 설정되어 있는 것을 볼 수 있습니다. 사용자의 `local.settings.json` 파일에서는 로컬 스토리지 에뮬레이터를 사용하도록 이 값이 설정되었습니다. Functions App을 만들 때 Storage Account를 매개 변수로 전달했으며, 이 설정에는 해당 값이 자동으로 설정됩니다.

### 작업 - Functions App을 클라우드에 배포하기

이제 Functions App이 준비되었으므로 코드를 배포할 수 있습니다.

1. VS Code 터미널에서 다음 명령을 실행하여 Functions App을 게시합니다:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    바꿉니다 `<functions_app_name>` Functions App에 사용한 이름으로 바꿉니다.

코드가 패키징되어 Functions App으로 전송된 후 배포되고 시작됩니다. 콘솔 출력이 많이 표시되며, 마지막에는 배포 확인 메시지와 배포된 함수 목록이 나옵니다. 이 경우 목록에는 트리거만 포함됩니다.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

IoT 장치가 실행 중인지 확인합니다. 토양 수분을 조절하거나 센서를 흙에 넣었다 빼서 수분 수준을 변경합니다. 토양 수분이 변하면서 릴레이가 켜지고 꺼지는 것을 볼 수 있습니다.

---

## 🚀 도전 과제

이전 단원에서는 릴레이가 켜져 있는 동안과 릴레이가 꺼진 직후 잠시 동안 MQTT 메시지 구독을 해제하여 릴레이의 타이밍을 관리했습니다. 여기서는 이 방법을 사용할 수 없습니다. IoT Hub 트리거의 구독을 해제할 수 없기 때문입니다.

Functions App에서 이 문제를 처리할 수 있는 여러 가지 방법을 생각해 보세요.

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## 복습 및 자기 주도 학습

* 서버리스 컴퓨팅에 대해 다음 페이지에서 읽어 보세요: [Wikipedia의 서버리스 컴퓨팅 페이지](https://wikipedia.org/wiki/Serverless_computing)
* 몇 가지 추가 예제를 포함해 Azure에서 서버리스를 사용하는 방법을 다음 페이지에서 읽어 보세요: [Azure 블로그 게시물: IoT 요구 사항에 서버리스 사용하기](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions에 대해 다음에서 자세히 알아보세요: [Azure Functions YouTube 채널](https://www.youtube.com/c/AzureFunctions)

## 과제

[수동 릴레이 제어 추가하기](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->