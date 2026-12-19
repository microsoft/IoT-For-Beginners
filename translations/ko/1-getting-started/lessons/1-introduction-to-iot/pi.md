# Raspberry Pi

다음 [Raspberry Pi](https://raspberrypi.org) 는 단일 보드 컴퓨터입니다. 다양한 장치와 생태계를 사용해 센서와 액추에이터를 추가할 수 있으며, 이 수업에서는 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)라는 하드웨어 생태계를 사용합니다. Raspberry Pi를 프로그래밍하고 Python으로 Grove 센서에 접근합니다.

![Raspberry Pi 4](../../../../../translated_images/ko/raspberry-pi-4.fd4590d308c3d456.webp)

## 설정

IoT 하드웨어로 Raspberry Pi를 사용하는 경우 두 가지 방법이 있습니다. 모든 수업을 진행하며 Pi에서 직접 코드를 작성하거나, 키보드, 마우스, 모니터 없이 실행되는 '헤드리스' Pi에 원격으로 연결해 컴퓨터에서 코드를 작성할 수 있습니다.

시작하기 전에 Grove Base Hat을 Pi에 연결해야 합니다.

### 작업 - 설정

Pi에 Grove Base Hat을 장착하고 Pi를 구성합니다

1. Grove Base Hat을 Pi에 연결합니다. Hat의 소켓을 Pi의 모든 GPIO 핀 위에 맞춰 끼우고, 핀을 따라 끝까지 밀어 단단히 고정합니다. Pi 위에 덮이도록 장착됩니다.

    ![Grove Hat 장착](../../../../../images/pi-grove-hat-fitting.gif)

1. Pi를 어떤 방식으로 프로그래밍할지 결정한 다음 아래의 해당 섹션으로 이동하세요:

    * [Pi에서 직접 작업하기](#work-directly-on-your-pi)
    * [Pi를 원격으로 접속해 프로그래밍하기](#remote-access-to-code-the-pi)

### Pi에서 직접 작업하기

Pi에서 직접 작업하려면 Raspberry Pi OS 데스크톱 버전을 사용하고 필요한 도구를 모두 설치할 수 있습니다.

#### 작업 - Pi에서 직접 작업하기

개발을 위해 Pi를 설정합니다.

1. 의 안내에 따라 [Raspberry Pi 설정 가이드](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) Pi를 설정하고 키보드/마우스/모니터를 연결한 다음 Wi-Fi 또는 이더넷 네트워크에 연결하고 소프트웨어를 업데이트하세요.

Grove 센서와 액추에이터를 사용해 Pi를 프로그래밍하려면 장치 코드를 작성할 편집기와 Grove 하드웨어와 상호 작용하는 다양한 라이브러리 및 도구를 설치해야 합니다.

1. Pi가 재부팅되면 상단 메뉴 표시줄의 <strong>터미널</strong> 아이콘을 클릭하거나 *메뉴 -> 보조 프로그램 -> 터미널*

1. 다음 명령을 실행해 OS와 설치된 소프트웨어가 최신 상태인지 확인합니다:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. 다음 명령을 실행해 Grove 하드웨어에 필요한 모든 라이브러리를 설치합니다:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    먼저 Git을 설치하고, Python 패키지를 설치하기 위한 Pip도 설치합니다.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 메뉴를 사용하거나 터미널에서 다음 명령을 실행해 Pi를 재부팅합니다:

    ```sh
    sudo reboot
    ```

1. Pi가 재부팅되면 터미널을 다시 실행하고 다음 명령을 실행해 [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 를 설치합니다. Python으로 장치 코드를 작성할 때 사용할 편집기입니다.

    ```sh
    sudo apt install code
    ```

    설치가 완료되면 상단 메뉴에서 VS Code를 실행할 수 있습니다.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance를 설치합니다. Python 언어 지원을 제공하는 VS Code 확장 프로그램입니다. 다음 [Pylance 확장 프로그램 문서](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 에서 VS Code에 이 확장 프로그램을 설치하는 방법을 확인하세요.

### Pi를 원격으로 접속해 프로그래밍하기

Pi에서 직접 코드를 작성하는 대신 Pi를 키보드/마우스/모니터에 연결하지 않은 '헤드리스' 상태로 실행하고, 컴퓨터에서 Visual Studio Code를 사용해 설정하고 코드를 작성할 수 있습니다.

#### Pi OS 설정

원격으로 코드를 작성하려면 SD 카드에 Pi OS를 설치해야 합니다.

##### 작업 - Pi OS 설정

헤드리스 Pi OS를 설정합니다.

1. 다음에서 **Raspberry Pi Imager** 를 다운로드하세요. [Raspberry Pi OS 소프트웨어 페이지](https://www.raspberrypi.org/software/) 에서 다운로드해 설치합니다

1. 필요한 경우 어댑터를 사용해 SD 카드를 컴퓨터에 삽입합니다

1. Raspberry Pi Imager를 실행합니다

1. Raspberry Pi Imager에서 **CHOOSE OS** 버튼을 선택한 다음 *Raspberry Pi OS (Other)*, 를 선택하고 *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Lite가 선택된 Raspberry Pi Imager](../../../../../translated_images/ko/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite는 데스크톱 UI나 UI 기반 도구가 없는 Raspberry Pi OS 버전입니다. 헤드리스 Pi에는 이런 기능이 필요하지 않으며, 이 버전은 설치 용량이 작고 부팅 시간도 빠릅니다.

1. 다음 **CHOOSE STORAGE** 버튼을 선택한 다음 SD 카드를 선택합니다

1. 다음을 눌러 **Advanced Options** 를 실행합니다 `Ctrl+Shift+X`. 이 옵션을 사용하면 OS 이미지를 SD 카드에 기록하기 전에 Raspberry Pi OS의 일부 설정을 미리 구성할 수 있습니다.

    1. 다음을 선택합니다: **Enable SSH** 확인란을 선택하고 `pi` 사용자의 비밀번호를 설정합니다. 나중에 Pi에 로그인할 때 사용할 비밀번호입니다.

    1. Wi-Fi를 통해 Pi에 연결할 예정이라면 **Configure WiFi** 확인란을 선택하고 Wi-Fi SSID와 비밀번호를 입력한 다음 Wi-Fi 국가를 선택합니다. 이더넷 케이블을 사용할 경우에는 이 설정이 필요하지 않습니다. 연결할 네트워크가 컴퓨터가 연결된 네트워크와 동일한지 확인하세요.

    1. 다음을 선택합니다: **Set locale settings** 확인란을 선택하고 국가와 시간대를 설정합니다

    1. 다음을 선택합니다: **SAVE** 버튼

1. 다음을 선택합니다: **WRITE** 버튼을 눌러 OS를 SD 카드에 기록합니다. macOS를 사용하는 경우 디스크 이미지를 기록하는 기본 도구에 관리자 권한이 필요하므로 비밀번호를 입력하라는 메시지가 표시됩니다.

OS가 SD 카드에 기록됩니다. 완료되면 OS가 카드를 꺼내고 알림을 표시합니다. 컴퓨터에서 SD 카드를 꺼내 Pi에 삽입하고 전원을 켠 뒤 정상적으로 부팅될 때까지 약 2분간 기다립니다.

#### Pi에 연결하기

다음 단계는 Pi에 원격으로 접근하는 것입니다. 이 작업에는 `ssh`를 사용할 수 있으며, macOS, Linux 및 최신 버전의 Windows에서 사용할 수 있습니다.

##### 작업 - Pi에 연결하기

Pi에 원격으로 접근합니다.

1. 터미널 또는 명령 프롬프트를 실행하고 다음 명령을 입력해 Pi에 연결합니다:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Windows를 사용 중이며 `ssh` 가 설치되지 않은 이전 버전이라면 OpenSSH를 사용할 수 있습니다. 설치 방법은 다음을 참조하세요: [OpenSSH 설치 문서](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. 이 명령을 실행하면 Pi에 연결되고 비밀번호를 묻는 메시지가 표시됩니다.

    를 사용해 네트워크에서 컴퓨터를 찾는 기능은 Linux와 Windows에 비교적 최근에 추가되었습니다. Linux 또는 Windows를 사용 중인데 호스트 이름을 찾을 수 없다는 오류가 발생하면 ZeroConf 네트워킹을 사용하기 위한 추가 소프트웨어를 설치해야 합니다 `<hostname>.local` 이 기능은 Apple에서 Bonjour라고도 부릅니다 (Linux를 사용하는 경우 다음 명령으로 Avahi를 설치합니다:):

    1. Windows를 사용하는 경우 ZeroConf를 사용하는 가장 쉬운 방법은 다음을 설치하는 것입니다:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Bonjour Print Services for Windows [를 설치합니다](http://support.apple.com/kb/DL999)다음을 설치할 수도 있습니다: [iTunes for Windows](https://www.apple.com/itunes/download/) 그러면 최신 버전의 유틸리티를 설치할 수 있습니다 (이 유틸리티는 단독으로는 제공되지 않습니다).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager의 Advanced Options에서 설정한 비밀번호를 입력합니다

#### Pi에 소프트웨어 구성하기

Pi에 연결한 후 OS가 최신 상태인지 확인하고 Grove 하드웨어와 상호 작용하는 다양한 라이브러리와 도구를 설치해야 합니다.

##### 작업 - Pi에 소프트웨어 구성하기

설치된 Pi 소프트웨어를 구성하고 Grove 라이브러리를 설치합니다.

1. 연결된 `ssh` 세션에서 다음 명령을 실행해 Pi를 업데이트한 다음 재부팅합니다:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi가 업데이트되고 재부팅됩니다. `ssh` 세션은 Pi가 재부팅될 때 종료되므로 약 30초 기다린 후 다시 연결합니다.

1. 다시 연결된 `ssh` 세션에서 다음 명령을 실행해 Grove 하드웨어에 필요한 모든 라이브러리를 설치합니다:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    먼저 Git을 설치하고, Python 패키지를 설치하기 위한 Pip도 설치합니다.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 다음 명령을 실행해 Pi를 재부팅합니다:

    ```sh
    sudo reboot
    ```

    세션은 Pi가 재부팅될 때 종료됩니다. 다시 연결할 필요는 없습니다. `ssh` VS Code 원격 접속 구성하기

#### Pi를 구성한 후 컴퓨터에서 Visual Studio Code

(VS Code) (를 사용해 Pi에 연결할 수 있습니다. 이 무료 개발자용 텍스트 편집기를 사용해 Python으로 장치 코드를 작성하게 됩니다.) 작업 - VS Code 원격 접속 구성하기

##### 필요한 소프트웨어를 설치하고 Pi에 원격으로 연결합니다.

다음 안내에 따라 컴퓨터에 VS Code를 설치합니다:

1. VS Code 문서 [다음 문서의 안내를 따릅니다:](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. VS Code Remote Development using SSH 문서 [필요한 구성 요소를 설치합니다](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) 같은 안내에 따라 VS Code를 Pi에 연결합니다

1. 연결되면 다음의

1. 확장 프로그램 관리 [안내에 따라](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) Pylance 확장 프로그램 [을 Pi에 원격으로 설치합니다](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Hello world

## 새로운 프로그래밍 언어나 기술을 시작할 때는 일반적으로 텍스트와 같은 내용을 출력하는 작은 애플리케이션인 'Hello World' 애플리케이션을 만듭니다:

모든 도구가 올바르게 구성되었는지 확인하기 위한 것입니다. `"Hello World"` Pi용 Hello World 앱을 통해 Python과 Visual Studio Code가 제대로 설치되었는지 확인할 수 있습니다.

이 앱은

라는 폴더에 저장되며, 이후 이 과제의 여러 부분에서 코드를 바꿔 야간 조명 애플리케이션을 만드는 데 다시 사용됩니다. `nightlight`작업 - Hello World

### Hello World 앱을 만듭니다.

Pi에서 직접 VS Code를 실행하거나, 컴퓨터에서 Remote SSH 확장을 사용해 Pi에 연결한 상태로 VS Code를 실행합니다.

1. VS Code를 실행합니다.

1. VS Code 터미널을 열려면 *터미널 -> 새 터미널을 선택하거나 `` CTRL+` ``. `pi` 사용자의 홈 디렉터리에서 열립니다.

1. 다음 명령을 실행하여 코드용 디렉터리를 만들고, Python 파일을 다음 이름으로 만듭니다 `app.py` 해당 디렉터리 안에:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. VS Code에서 이 폴더를 열려면 *파일 -> 열기...* 를 선택하고 *nightlight* 폴더를 선택한 다음 <strong>확인</strong>

    ![nightlight 폴더가 표시된 VS Code 열기 대화 상자](../../../../../translated_images/ko/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. VS Code 탐색기에서 `app.py` 파일을 열고 다음 코드를 추가합니다:

    ```python
    print('Hello World!')
    ```

    이 `print` 함수는 전달된 값을 콘솔에 출력합니다.

1. VS Code 터미널에서 다음 명령을 실행하여 Python 앱을 실행합니다:

    ```sh
    python app.py
    ```

    > 💁 이 코드를 실행하려면 명시적으로 `python3` 을 호출해야 할 수도 있습니다. Python 3 외에 Python 2도 설치되어 있는 경우 (최신 버전). `python` 을 호출하면 Python 3 대신 Python 2가 사용됩니다. 기본적으로 최신 Raspberry Pi OS 버전에는 Python 3만 설치되어 있습니다.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 이 코드는 [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) 폴더에서 찾을 수 있습니다.

😀 'Hello World' 프로그램이 성공적으로 실행되었습니다.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->