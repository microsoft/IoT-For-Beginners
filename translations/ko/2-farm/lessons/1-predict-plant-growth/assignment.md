# Jupyter 노트북을 사용해 GDD 데이터 시각화하기

## 안내

이 단원에서는 IoT 센서를 사용해 GDD 데이터를 수집했습니다. 정확한 GDD 데이터를 얻으려면 며칠 동안 데이터를 수집해야 합니다. 온도 데이터를 시각화하고 GDD를 계산하는 데 도움이 되는 도구로는 [Jupyter 노트북](https://jupyter.org) 을 사용해 데이터를 분석할 수 있습니다.

먼저 며칠 동안 데이터를 수집합니다. IoT 장치가 작동하는 동안 서버 코드가 항상 실행되도록 해야 합니다. 전원 관리 설정을 조정하거나 다음과 같은 도구를 실행하면 됩니다. [시스템을 계속 활성 상태로 유지하는 Python 스크립트](https://github.com/jaqsparow/keep-system-active).

온도 데이터를 수집한 다음 이 저장소의 Jupyter 노트북을 사용해 데이터를 시각화하고 GDD를 계산할 수 있습니다. Jupyter 노트북은 코드와 안내를 다음과 같은 블록에 함께 담습니다. <em>셀</em>, 이 블록에는 Python 코드가 포함되는 경우가 많습니다. 안내를 읽은 다음 각 코드 블록을 차례로 실행할 수 있습니다. 코드를 수정할 수도 있습니다. 예를 들어 이 노트북에서는 식물의 GDD를 계산하는 데 사용할 기준 온도를 수정할 수 있습니다.

1. 다음 이름으로 폴더를 만듭니다: `gdd-calculation`

1. 다음 파일을 다운로드한 뒤 [gdd.ipynb](./code-notebook/gdd.ipynb) 파일을 `gdd-calculation` 폴더에 복사합니다.

1. MQTT 서버에서 생성한 `temperature.csv` 파일을 복사합니다.

1. 새 Python 가상 환경을 `gdd-calculation` 폴더에 만듭니다.

1. Jupyter 노트북용 pip 패키지와 데이터를 관리하고 그래프로 표시하는 데 필요한 라이브러리를 설치합니다:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Jupyter에서 노트북을 실행합니다:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter가 시작되고 브라우저에서 노트북이 열립니다. 노트북의 안내에 따라 측정한 온도를 시각화하고 누적온도일을 계산합니다.

    ![The jupyter notebook](../../../../../translated_images/ko/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## 평가 기준

| 평가 항목 | 우수 | 보통 | 개선 필요 |
| -------- | --------- | -------- | ----------------- |
| 데이터 수집 | 최소 2일 동안 빠짐없이 데이터를 수집함 | 최소 1일 동안 빠짐없이 데이터를 수집함 | 데이터를 일부 수집함 |
| GDD 계산 | 노트북을 성공적으로 실행하고 GDD를 계산함 | 노트북을 성공적으로 실행함 | 노트북을 실행하지 못함 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->