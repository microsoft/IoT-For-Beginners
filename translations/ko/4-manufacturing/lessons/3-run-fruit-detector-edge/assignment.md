# 에지에서 다른 서비스 실행

## 지침

에지에서 실행할 수 있는 것은 이미지 분류기만이 아닙니다. 컨테이너로 패키징할 수 있는 것은 무엇이든 IoT Edge 디바이스에 배포할 수 있습니다. 이전 강의에서 만든 트리거와 같은 Azure Functions로 실행되는 서버리스 코드는 컨테이너에서 실행할 수 있으므로 IoT Edge에서도 실행할 수 있습니다.

이전 강의 중 하나를 선택하고 Azure Functions 앱을 IoT Edge 컨테이너에서 실행해 보세요. 다른 Functions 앱 프로젝트를 사용해 이를 수행하는 방법을 보여 주는 가이드는 다음과 같습니다: [자습서: Microsoft 문서에서 Azure Functions를 IoT Edge 모듈로 배포](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## 평가 기준

| 기준 | 우수 | 보통 | 개선 필요 |
| -------- | --------- | -------- | ----------------- |
| Azure Functions 앱을 IoT Edge에 배포 | Azure Functions 앱을 IoT Edge에 배포하고 IoT 디바이스와 함께 사용하여 IoT 데이터에서 트리거를 실행할 수 있었습니다 | Functions 앱을 IoT Edge에 배포할 수 있었지만 트리거가 실행되도록 할 수 없었습니다 | Functions 앱을 IoT Edge에 배포할 수 없었습니다 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->