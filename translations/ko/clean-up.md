# 프로젝트 정리

각 프로젝트를 완료한 후에는 클라우드 리소스를 삭제하는 것이 좋습니다.

각 프로젝트의 강의에서 다음 리소스를 만들었을 수 있습니다.

* 리소스 그룹
* IoT Hub
* IoT 디바이스 등록
* Storage Account
* Functions App
* Azure Maps 계정
* Custom Vision 프로젝트
* Azure Container Registry
* Cognitive Services 리소스

대부분의 이러한 리소스는 완전히 무료이거나 무료 티어를 사용하므로 비용이 발생하지 않습니다. 유료 티어가 필요한 서비스도 무료 허용량에 포함되는 수준으로 사용했거나 몇 센트 정도의 비용만 발생합니다.

비용이 비교적 적더라도 사용을 마친 리소스는 삭제하는 것이 좋습니다. 예를 들어 무료 티어를 사용하는 IoT Hub는 하나만 만들 수 있으므로, 다른 IoT Hub를 만들려면 유료 티어를 사용해야 합니다.

모든 서비스는 리소스 그룹 안에 만들어졌으므로 관리하기가 더 쉽습니다. 리소스 그룹을 삭제하면 해당 그룹의 모든 서비스도 함께 삭제됩니다.

리소스 그룹을 삭제하려면 터미널이나 명령 프롬프트에서 다음 명령을 실행하세요.

```sh
az group delete --name <resource-group-name>
```

다음 `<resource-group-name>` 을 관심 있는 리소스 그룹의 이름으로 바꾸세요.

확인 메시지가 표시됩니다.

```output
Are you sure you want to perform this operation? (y/n): 
```

확인하려면 `y` 를 입력해 리소스 그룹 삭제를 확인하세요.

모든 서비스를 삭제하는 데 시간이 걸립니다.

> 💁 리소스 그룹 삭제에 대한 자세한 내용은 다음 문서를 참조하세요. [Microsoft Docs의 Azure Resource Manager 리소스 그룹 및 리소스 삭제 설명서](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->