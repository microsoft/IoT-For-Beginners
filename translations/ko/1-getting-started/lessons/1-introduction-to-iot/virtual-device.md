# 가상 단일 보드 컴퓨터

센서와 액추에이터가 포함된 IoT 기기를 구매하는 대신, 컴퓨터를 사용해 IoT 하드웨어를 시뮬레이션할 수 있습니다. [CounterFit 프로젝트](https://github.com/CounterFit-IoT/CounterFit) 를 사용하면 센서와 액추에이터 같은 IoT 하드웨어를 시뮬레이션하는 앱을 로컬에서 실행할 수 있으며, Raspberry Pi에서 실제 하드웨어를 사용해 작성할 코드와 같은 방식으로 작성한 로컬 Python 코드에서 센서와 액추에이터에 액세스할 수 있습니다.

## 설정

CounterFit을 사용하려면 컴퓨터에 무료 소프트웨어를 설치해야 합니다.

### 작업

필요한 소프트웨어를 설치합니다.

1. Python을 설치합니다. 최신 버전의 Python을 설치하는 방법은 [Python 다운로드 페이지](https://www.python.org/downloads/) 를 참조하세요.

1. Visual Studio Code를 설치합니다 (VS Code). 가상 기기 코드를 Python으로 작성할 때 사용할 편집기입니다. VS Code 설치 방법은 [VS Code 설명서](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 를 참조하세요.

    > 💁 이 강의에서는 원하는 Python IDE나 편집기를 자유롭게 사용할 수 있지만, VS Code 사용을 기준으로 안내합니다.

1. VS Code Pylance 확장을 설치합니다. 이 확장은 VS Code에 Python 언어 지원 기능을 제공합니다. VS Code에 이 확장을 설치하는 방법은 [Pylance 확장 설명서](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 를 참조하세요.

CounterFit 앱은 프로젝트별로 설치되므로, 설치 및 구성 방법은 과제 안내의 해당 시점에 제공됩니다.

## Hello world

새 프로그래밍 언어나 기술을 시작할 때는 일반적으로 다음과 같은 텍스트를 출력하는 작은 애플리케이션인 'Hello World' 애플리케이션을 만듭니다. `"Hello World"` 이는 모든 도구가 올바르게 구성되었는지 확인하기 위한 것입니다.

가상 IoT 하드웨어용 Hello World 앱을 통해 Python과 Visual Studio Code가 올바르게 설치되었는지 확인할 수 있습니다. 또한 가상 IoT 센서와 액추에이터를 사용하기 위해 CounterFit에 연결합니다. 하드웨어는 사용하지 않고, 모든 것이 작동하는지 확인하기 위해 연결만 합니다.

이 앱은 다음과 같은 이름의 폴더에 저장됩니다. `nightlight`. 과제의 이후 부분에서 다른 코드를 사용해 야간 조명 애플리케이션을 만들 때 다시 사용합니다.

### Python 가상 환경 구성

Python의 강력한 기능 중 하나는 [Pip 패키지](https://pypi.org) 를 설치할 수 있다는 점입니다. 이는 다른 사람들이 작성해 인터넷에 공개한 코드 패키지입니다. 명령 하나로 컴퓨터에 Pip 패키지를 설치한 다음 코드에서 해당 패키지를 사용할 수 있습니다. CounterFit과 통신하는 패키지를 설치할 때 Pip을 사용합니다.

기본적으로 패키지를 설치하면 컴퓨터의 어디서나 사용할 수 있습니다. 이 경우 패키지 버전과 관련된 문제가 발생할 수 있습니다. 예를 들어 어떤 애플리케이션이 특정 패키지 버전에 의존하는데, 다른 애플리케이션을 위해 새 버전을 설치하면 작동하지 않을 수 있습니다. 이 문제를 해결하려면 [Python 가상 환경](https://docs.python.org/3/library/venv.html)을 사용할 수 있습니다. 이는 전용 폴더에 Python을 복사해 둔 것과 같은 방식으로 작동하며, Pip 패키지를 설치하면 해당 폴더에만 설치됩니다.

> 💁 Raspberry Pi를 사용한다면 Pip 패키지를 관리하기 위해 해당 기기에 가상 환경을 설정하지 않았습니다. 대신 설치 스크립트가 Grove 패키지를 전역으로 설치하므로 전역 패키지를 사용합니다.

#### 작업 - Python 가상 환경 구성

Python 가상 환경을 구성하고 CounterFit용 Pip 패키지를 설치합니다.

1. 터미널이나 명령줄에서 원하는 위치로 이동한 후 다음을 실행해 새 디렉터리를 만들고 해당 디렉터리로 이동합니다.

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. 이제 다음을 실행해 `.venv` 폴더에 가상 환경을 만듭니다.

    ```sh
    python3 -m venv .venv
    ```

    > 💁 가상 환경을 만들려면 명시적으로 `python3` 를 호출해야 합니다. Python 3 외에 Python 2도 설치되어 있을 수 있기 때문입니다. (최신 버전)입니다. Python 2가 설치되어 있다면 `python` 를 호출하면 Python 3 대신 Python 2가 사용됩니다.

1. 가상 환경을 활성화합니다.

    * Windows의 경우:
        * 명령 프롬프트 또는 Windows 터미널의 명령 프롬프트를 사용하는 경우 다음을 실행합니다.

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell을 사용하는 경우 다음을 실행합니다.

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > 이 시스템에서 스크립트 실행이 비활성화되었다는 오류가 표시되면 적절한 실행 정책을 설정해 스크립트 실행을 허용해야 합니다. 관리자 권한으로 PowerShell을 실행한 다음 다음 명령을 실행하면 됩니다.

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            확인 요청이 나타나면 `Y` 를 입력합니다. 그런 다음 PowerShell을 다시 실행하고 다시 시도합니다.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 이 명령은 가상 환경을 만드는 명령을 실행했던 것과 같은 위치에서 실행해야 합니다. `.venv` 폴더 안으로 이동할 필요는 없습니다. 항상 활성화 명령과 패키지 설치 또는 코드 실행 명령을 가상 환경을 만들었던 폴더에서 실행해야 합니다.

1. 가상 환경이 활성화되면 기본 `python` 명령은 가상 환경을 만드는 데 사용한 Python 버전을 실행합니다. 다음을 실행해 버전을 확인합니다.

    ```sh
    python --version
    ```

    출력에 다음 내용이 포함되어야 합니다.

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Python 버전은 다를 수 있습니다. 3.6 이상이면 괜찮습니다. 그렇지 않으면 이 폴더를 삭제하고 최신 버전의 Python을 설치한 다음 다시 시도하세요.

1. 다음 명령을 실행해 CounterFit용 Pip 패키지를 설치합니다. 이 패키지에는 기본 CounterFit 앱과 Grove 하드웨어용 shim이 포함됩니다. 이 shim을 사용하면 Grove 생태계의 실제 센서와 액추에이터를 사용해 프로그래밍하는 것처럼 코드를 작성하면서도 가상 IoT 기기에 연결할 수 있습니다.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    이 pip 패키지는 가상 환경에만 설치되며, 가상 환경 밖에서는 사용할 수 없습니다.

### 코드 작성

Python 가상 환경이 준비되면 'Hello World' 애플리케이션의 코드를 작성할 수 있습니다.

#### 작업 - 코드 작성

콘솔에 `"Hello World"` 를 출력하는 Python 애플리케이션을 만듭니다.

1. 터미널이나 명령줄에서 가상 환경 안에서 다음을 실행해 `app.py`:

    * 라는 Python 파일을 만듭니다. Windows에서는 다음을 실행합니다.

        ```cmd
        type nul > app.py
        ```

    * macOS 또는 Linux에서는 다음을 실행합니다.

        ```cmd
        touch app.py
        ```

1. VS Code에서 현재 폴더를 엽니다.

    ```sh
    code .
    ```

    > 💁 터미널에서 `command not found` 라고 표시되면 macOS에 VS Code가 PATH에 추가되지 않은 것입니다. [VS Code 설명서의 명령줄에서 실행하기 섹션](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) 의 안내에 따라 VS Code를 PATH에 추가하고 나중에 해당 명령을 실행할 수 있습니다. Windows와 Linux에서는 VS Code가 기본적으로 PATH에 설치됩니다.

1. VS Code가 실행되면 Python 가상 환경이 활성화됩니다. 선택한 가상 환경은 하단 상태 표시줄에 표시됩니다.

    ![선택한 가상 환경을 표시하는 VS Code](../../../../../translated_images/ko/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Code가 시작될 때 VS Code 터미널이 이미 실행 중이었다면 해당 터미널에서는 가상 환경이 활성화되지 않습니다. 가장 간단한 방법은 **활성 터미널 인스턴스 종료** 버튼을 사용해 터미널을 종료하는 것입니다.

    ![VS Code의 활성 터미널 인스턴스 종료 버튼](../../../../../translated_images/ko/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    터미널 프롬프트 앞에 가상 환경 이름이 붙어 있으면 터미널에서 가상 환경이 활성화된 것입니다. 예를 들면 다음과 같습니다.

    ```sh
    (.venv) ➜  nightlight
    ```

    프롬프트 앞에 `.venv` 가 표시되지 않는다면 터미널에서 가상 환경이 활성화되지 않은 것입니다.

1. 다음을 선택해 새 VS Code 터미널을 엽니다: *터미널 -> 새 터미널. 또는 `` CTRL+` ``를 누릅니다. 새 터미널에서 가상 환경이 로드되고, 터미널에 활성화 명령이 표시됩니다. 프롬프트에도 가상 환경 이름이 표시됩니다. (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. VS Code 탐색기에서 `app.py` 파일을 열고 다음 코드를 추가합니다.

    ```python
    print('Hello World!')
    ```

    이 `print` 함수는 전달된 값을 콘솔에 출력합니다.

1. VS Code 터미널에서 다음을 실행해 Python 앱을 실행합니다.

    ```sh
    python app.py
    ```

    출력에 다음 내용이 표시됩니다.

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 'Hello World' 프로그램이 성공적으로 실행되었습니다!

### '하드웨어' 연결

두 번째 'Hello World' 단계에서는 CounterFit 앱을 실행하고 코드를 앱에 연결합니다. 이는 IoT 하드웨어를 개발 키트에 연결하는 것과 같은 가상 작업입니다.

#### 작업 - '하드웨어' 연결

1. VS Code 터미널에서 다음 명령을 사용해 CounterFit 앱을 실행합니다.

    ```sh
    counterfit
    ```

    앱이 실행되고 웹 브라우저에서 열립니다.

    ![The Counter Fit app running in a browser](../../../../../translated_images/ko/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. 다음 코드를 `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    의 맨 위에 추가합니다. 이 코드는 `CounterFitConnection` 클래스를 `counterfit_connection` 모듈에서 가져옵니다. 이 모듈은 앞서 설치한 `counterfit-connection` pip 패키지에 포함되어 있습니다. 그런 다음 `127.0.0.1`에서 실행 중인 CounterFit 앱에 연결을 초기화합니다. 이 IP 주소를 사용하면 언제든지 로컬 컴퓨터에 액세스할 수 있습니다. (이는 흔히 *이라고도 하며*), 포트 5000에서 실행됩니다.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. 다음을 선택해 새 VS Code 터미널을 실행해야 합니다: **새 통합 터미널 만들기** 버튼. CounterFit 앱이 현재 터미널에서 실행 중이기 때문입니다.

    ![VS Code의 새 통합 터미널 만들기 버튼](../../../../../translated_images/ko/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. 새 터미널에서 이전과 같이 `app.py` 파일을 실행합니다. 그러면 CounterFit의 상태가 <strong>연결됨</strong> 으로 바뀌고 LED에 불이 들어옵니다.

    ![연결된 상태로 표시되는 CounterFit](../../../../../translated_images/ko/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 이 코드는 [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) 폴더에서 찾을 수 있습니다.

😀 하드웨어 연결이 성공했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->