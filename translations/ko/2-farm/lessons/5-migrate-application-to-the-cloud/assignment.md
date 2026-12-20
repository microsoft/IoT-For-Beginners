# 수동 릴레이 제어 추가

## 안내

서버리스 코드는 HTTP 요청을 비롯해 여러 가지 이벤트로 트리거될 수 있습니다. HTTP 트리거를 사용하면 릴레이 제어에 수동 재정의 기능을 추가하여 웹 요청으로 릴레이를 켜거나 끌 수 있습니다.

이 과제에서는 Functions App에 HTTP 트리거 두 개를 추가하여 릴레이를 켜고 끄고, 이 단원에서 배운 내용을 활용해 장치에 명령을 보내야 합니다.

몇 가지 참고 사항:

* 다음 명령을 사용하면 기존 Functions App에 HTTP 트리거를 추가할 수 있습니다.

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    다음을 바꾸세요 `<trigger name>` HTTP 트리거의 이름으로 바꾸세요. 다음과 같은 이름을 사용하세요 `relay_on` 그리고 `relay_off`

* HTTP 트리거에는 액세스 제어를 설정할 수 있습니다. 기본적으로 트리거를 실행하려면 URL과 함께 해당 함수 전용 API 키를 전달해야 합니다. 이 과제에서는 누구나 함수를 실행할 수 있도록 이 제한을 제거해도 됩니다. 이렇게 하려면 HTTP 트리거의 `authLevel` 설정을 `function.json` 파일에서 다음과 같이 변경하세요:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 이 액세스 제어에 대한 자세한 내용은 [함수 액세스 키 문서](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP 트리거는 기본적으로 GET 및 POST 요청을 지원합니다. 즉, 웹 브라우저로 호출할 수 있습니다. 웹 브라우저는 GET 요청을 보냅니다.

    Functions App을 로컬에서 실행하면 트리거 URL이 표시됩니다:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    URL을 브라우저에 붙여넣고 `return`을 누르거나 `Ctrl+click` (`Cmd+click` macOS에서) VS Code 터미널 창의 링크를 클릭하면 기본 브라우저에서 열립니다. 이렇게 하면 트리거가 실행됩니다.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Functions App을 배포하면 HTTP 트리거 URL은 다음과 같습니다:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    여기서 `<functions app name>` 는 Functions App의 이름이고, `<trigger name>` 는 트리거의 이름입니다.

## 평가 기준

| 기준 | 탁월함 | 적절함 | 개선 필요 |
| -------- | --------- | -------- | ----------------- |
| HTTP 트리거 만들기 | 릴레이를 켜고 끄는 트리거 2개를 적절한 이름으로 만들었습니다 | 적절한 이름으로 트리거 하나를 만들었습니다 | 트리거를 만들지 못했습니다 |
| HTTP 트리거로 릴레이 제어하기 | 두 트리거를 모두 IoT Hub에 연결하고 릴레이를 적절하게 제어했습니다 | 트리거 하나를 IoT Hub에 연결하고 릴레이를 적절하게 제어했습니다 | 트리거를 IoT Hub에 연결하지 못했습니다 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->