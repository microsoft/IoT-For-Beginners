# Twilio를 사용해 알림 보내기

## 지침

지금까지는 코드에서 지오펜스까지의 거리만 기록했습니다. 이 과제에서는 GPS 좌표가 지오펜스 안에 있을 때 문자 메시지나 이메일 알림을 추가해야 합니다.

Azure Functions에는 Twilio와 같은 통신 플랫폼을 비롯한 타사 서비스와 연결하는 바인딩 등 다양한 바인딩 옵션이 있습니다.

* 에서 무료 계정에 가입하세요 [Twilio.com](https://www.twilio.com)
* Azure Functions를 Twilio SMS에 바인딩하는 방법에 대한 문서를 다음에서 읽어 보세요 [Microsoft 문서의 Azure Functions용 Twilio 바인딩 페이지](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* 이메일을 보내기 위해 Azure Functions를 Twilio SendGrid에 바인딩하는 방법에 대한 문서를 다음에서 읽어 보세요 [Microsoft 문서의 Azure Functions SendGrid 바인딩 페이지](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* GPS 좌표가 지오펜스 안에 있거나 밖에 있을 때 알림을 받도록 Functions 앱에 바인딩을 추가하세요. 두 경우 모두 설정하지는 마세요.

## 평가 기준

| 기준 | 우수 | 적절 | 개선 필요 |
| -------- | --------- | -------- | ----------------- |
| 함수 바인딩을 구성하고 이메일 또는 SMS 수신 | 함수 바인딩을 구성하고 지오펜스 안이나 밖에 있을 때 이메일 또는 SMS를 수신할 수 있었지만, 두 경우 모두 수신할 수는 없었음 | 바인딩을 구성할 수 있었지만 이메일이나 SMS를 보낼 수 없었거나, 좌표가 지오펜스 안팎에 모두 해당할 때만 보낼 수 있었음 | 바인딩을 구성하고 이메일이나 SMS를 보낼 수 없었음 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->