# 함수 바인딩 조사

## 지침

함수 바인딩을 사용하면 코드에서 블롭을 블롭 스토리지에 저장할 수 있도록 반환하는 `main` 입니다. Azure Storage 계정, 컬렉션 및 기타 세부 정보는 `function.json` 파일에서 구성됩니다.

Azure 또는 기타 Microsoft 기술을 사용할 때 가장 좋은 정보 출처는 [docs.com의 Microsoft 문서](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)입니다. 이 과제에서는 출력 바인딩을 설정하는 방법을 알아보기 위해 Azure Functions 바인딩 문서를 읽어야 합니다.

시작할 때 살펴볼 만한 페이지는 다음과 같습니다.

* [Azure Functions 트리거 및 바인딩 개념](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions용 Azure Blob Storage 바인딩 개요](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions용 Azure Blob Storage 출력 바인딩](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## 평가 기준표

| 평가 기준 | 우수 | 보통 | 개선 필요 |
| -------- | --------- | -------- | ----------------- |
| Blob Storage 출력 바인딩 구성 | 출력 바인딩을 구성하고 블롭을 반환하여 Blob Storage에 성공적으로 저장할 수 있었습니다. | 출력 바인딩을 구성하거나 블롭을 반환할 수는 있었지만, Blob Storage에 성공적으로 저장하지 못했습니다. |  출력 바인딩을 구성하지 못했습니다. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->