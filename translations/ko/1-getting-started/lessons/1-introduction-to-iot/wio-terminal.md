# Wio Terminal

이 [Seeed Studios의 Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 은 WiFi와 일부 센서 및 액추에이터가 내장되어 있고, Grove라는 하드웨어 생태계를 사용해 더 많은 센서와 액추에이터를 연결할 수 있는 포트도 갖춘 Arduino 호환 마이크로컨트롤러입니다. [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios의 Wio Terminal](../../../../../translated_images/ko/wio-terminal.b8299ee16587db9a.webp)

## 설정

Wio Terminal을 사용하려면 컴퓨터에 무료 소프트웨어를 설치해야 합니다. WiFi에 연결하기 전에 Wio Terminal 펌웨어도 업데이트해야 합니다.

### 작업 - 설정

필요한 소프트웨어를 설치하고 펌웨어를 업데이트하세요.

1. Visual Studio Code 설치 (VS Code). 장치 코드를 C/C++로 작성할 때 사용할 편집기입니다. VS Code 설치 방법은 [VS Code 설명서](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 를 참조하세요.

    > 💁 Arduino 개발에 널리 사용되는 또 다른 IDE는 [Arduino IDE](https://www.arduino.cc/en/software)입니다. 이 도구에 이미 익숙하다면 VS Code와 PlatformIO 대신 사용할 수 있지만, 이 강의에서는 VS Code를 사용하는 방법을 안내합니다.

1. VS Code PlatformIO 확장 프로그램을 설치하세요. 마이크로컨트롤러를 C/C++로 프로그래밍할 수 있도록 지원하는 VS Code 확장 프로그램입니다. VS Code에서 이 확장 프로그램을 설치하는 방법은 [PlatformIO 확장 프로그램 설명서](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) 를 참조하세요. 이 확장 프로그램이 C 및 C++ 코드를 지원하려면 Microsoft C/C++ 확장 프로그램이 필요하며, C/C++ 확장 프로그램은 PlatformIO를 설치할 때 자동으로 설치됩니다.

1. Wio Terminal을 컴퓨터에 연결하세요. Wio Terminal 하단에는 USB-C 포트가 있으며, 이 포트를 컴퓨터의 USB 포트에 연결해야 합니다. Wio Terminal에는 USB-C-USB-A 케이블이 함께 제공되지만, 컴퓨터에 USB-C 포트만 있다면 USB-C 케이블이나 USB-A-USB-C 어댑터가 필요합니다.

1. 의 안내를 따르세요. [Wio Terminal Wiki의 WiFi 개요 설명서](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) 에서 Wio Terminal을 설정하고 펌웨어를 업데이트하는 방법을 확인하세요.

## Hello world

새로운 프로그래밍 언어나 기술을 처음 사용할 때 'Hello World' 애플리케이션을 만드는 것이 관례입니다. 이는 다음과 같은 텍스트를 출력하는 작은 애플리케이션입니다. `"Hello World"` 모든 도구가 올바르게 구성되었음을 보여 주기 위한 것입니다.

Wio Terminal의 Hello World 앱을 만들면 Visual Studio Code가 PlatformIO와 함께 올바르게 설치되고 마이크로컨트롤러 개발용으로 설정되었는지 확인할 수 있습니다.

### PlatformIO 프로젝트 만들기

첫 번째 단계는 Wio Terminal용으로 구성된 PlatformIO 프로젝트를 새로 만드는 것입니다.

#### 작업 - PlatformIO 프로젝트 만들기

PlatformIO 프로젝트를 만드세요.

1. Wio Terminal을 컴퓨터에 연결합니다

1. VS Code를 실행합니다

1. PlatformIO 아이콘이 사이드 메뉴 표시줄에 나타납니다.

    ![PlatformIO 메뉴 옵션](../../../../../translated_images/ko/vscode-platformio-menu.297be26b9733e5c4.webp)

    이 메뉴 항목을 선택한 다음 *PIO Home -> Open을 선택합니다*

    ![PlatformIO 열기 옵션](../../../../../translated_images/ko/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. 시작 화면에서 **+ New Project** 버튼을 선택합니다

    ![새 프로젝트 버튼](../../../../../translated_images/ko/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. 에서 프로젝트를 구성합니다 *Project Wizard*:

    1. 프로젝트 이름을 지정합니다 `nightlight`

    1. 에서 *Board* 드롭다운을 열고, `WIO` 를 입력해 보드 목록을 필터링한 다음 *Seeeduino Wio Terminal을 선택합니다*

    1. 는 *Framework* 로 *Arduino를*

    1. Use default location *확인란은 선택된 상태로 두거나, 선택을 해제하고 프로젝트 위치를 지정합니다* 확인란을 선택 해제하고 프로젝트 위치를 지정할 수도 있습니다

    1. 를 선택합니다 **Finish** 버튼을

    ![완성된 프로젝트 마법사](../../../../../translated_images/ko/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO가 Wio Terminal용 코드를 컴파일하는 데 필요한 구성 요소를 다운로드하고 프로젝트를 만듭니다. 몇 분 정도 걸릴 수 있습니다.

### PlatformIO 프로젝트 살펴보기

VS Code 탐색기에 PlatformIO 마법사가 만든 여러 파일과 폴더가 표시됩니다.

#### 폴더

* `.pio` - 이 폴더에는 라이브러리나 컴파일된 코드처럼 PlatformIO에 필요한 임시 데이터가 들어 있습니다. 삭제하면 자동으로 다시 생성되며, GitHub 같은 사이트에서 프로젝트를 공유하더라도 소스 코드 관리에 포함할 필요가 없습니다.
* `.vscode` - 이 폴더에는 PlatformIO와 VS Code에서 사용하는 구성이 들어 있습니다. 삭제하면 자동으로 다시 생성되며, GitHub 같은 사이트에서 프로젝트를 공유하더라도 소스 코드 관리에 포함할 필요가 없습니다.
* `include` - 이 폴더는 코드에 라이브러리를 추가할 때 필요한 외부 헤더 파일을 저장하는 곳입니다. 이 강의에서는 이 폴더를 사용하지 않습니다.
* `lib` - 이 폴더는 코드에서 호출할 외부 라이브러리를 저장하는 곳입니다. 이 강의에서는 이 폴더를 사용하지 않습니다.
* `src` - 이 폴더에는 애플리케이션의 기본 소스 코드가 들어 있습니다. 처음에는 파일 하나, 즉 `main.cpp`.
* `test` - 이 폴더에는 코드의 단위 테스트를 저장합니다

#### 파일

* `main.cpp` - 이 파일은 `src` 폴더에 있으며 애플리케이션의 진입점을 포함합니다. 이 파일을 열면 다음 코드가 들어 있습니다.

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    장치가 시작되면 Arduino 프레임워크가 `setup` 함수를 한 번 실행한 다음, 장치가 꺼질 때까지 `loop` 함수를 반복해서 실행합니다.

* `.gitignore` - 이 파일에는 GitHub 저장소에 업로드하는 경우처럼 코드를 Git 소스 코드 관리에 추가할 때 무시할 파일과 디렉터리가 나열됩니다.

* `platformio.ini` - 이 파일에는 장치와 앱의 구성이 들어 있습니다. 이 파일을 열면 다음 코드가 들어 있습니다.

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    의 `[env:seeed_wio_terminal]` 섹션에는 Wio Terminal 구성이 들어 있습니다. 여러 보드용으로 코드를 컴파일하도록 `env` 섹션을 여러 개 지정할 수 있습니다.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` 은 Wio Terminal에서 사용하는 하드웨어를 정의합니다 (ATSAMD51 기반 마이크로컨트롤러)
  * `board = seeed_wio_terminal` 은 마이크로컨트롤러 보드 유형을 정의합니다 (Wio Terminal)
  * `framework = arduino` 은 이 프로젝트에서 Arduino 프레임워크를 사용함을 정의합니다.

### Hello World 앱 작성

이제 Hello World 앱을 작성할 준비가 되었습니다.

#### 작업 - Hello World 앱 작성

Hello World 앱을 작성하세요.

1. 를 엽니다 `main.cpp` VS Code에서 파일을 엽니다

1. 코드를 다음과 같이 변경합니다.

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    의 `setup` 함수는 직렬 포트에 대한 연결을 초기화합니다. 여기서는 Wio Terminal을 컴퓨터에 연결하는 데 사용하는 USB 포트입니다. 매개변수 `9600` 는 [보드레이트](https://wikipedia.org/wiki/Symbol_rate) ((심볼 레이트라고도 함))또는 직렬 포트를 통해 초당 전송되는 데이터 비트 수를 나타내는 속도입니다. 이 설정은 초당 9,600비트, 즉 (0과 1) 의 데이터를 전송한다는 뜻입니다. 그런 다음 직렬 포트가 준비될 때까지 기다립니다.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Wio Terminal을 업로드 모드로 전환합니다. 장치에 새 코드를 업로드할 때마다 이 작업을 해야 합니다.

    1. 전원 스위치를 빠르게 두 번 아래로 내립니다. 스위치는 매번 켜짐 위치로 돌아옵니다.

    1. USB 포트 오른쪽에 있는 파란색 상태 LED를 확인합니다. 깜박이고 있어야 합니다.
    
    [![Wio Terminal을 업로드 모드로 전환하는 방법을 보여 주는 동영상](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    방법을 보여 주는 동영상을 보려면 위 이미지를 클릭하세요.

1. Wio Terminal에 코드를 빌드하고 업로드합니다

    1. VS Code 명령 팔레트를 엽니다

    1. 를 입력해 `PlatformIO Upload` 업로드 옵션을 검색한 다음 *PlatformIO: Upload를 선택합니다*

        ![명령 팔레트의 PlatformIO 업로드 옵션](../../../../../translated_images/ko/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO는 필요한 경우 업로드 전에 코드를 자동으로 빌드합니다.

    1. 코드가 컴파일되어 Wio Terminal에 업로드됩니다

        > 💁 macOS를 사용하는 경우 *디스크가 올바르게 추출되지 않음* 이라는 알림이 표시됩니다. 플래시 과정의 일부로 Wio Terminal이 드라이브로 마운트되고, 컴파일된 코드가 장치에 기록될 때 연결이 끊기기 때문입니다. 이 알림은 무시해도 됩니다.

    ⚠️ 업로드 포트를 사용할 수 없다는 오류가 발생하면 먼저 Wio Terminal이 컴퓨터에 연결되어 있고, 화면 왼쪽의 스위치로 전원이 켜져 있으며, 업로드 모드인지 확인하세요. 하단의 초록색 불이 켜져 있고 파란색 불이 깜박여야 합니다. 그래도 오류가 발생하면 켜짐/꺼짐 스위치를 빠르게 두 번 다시 내려 Wio Terminal을 강제로 업로드 모드로 전환한 다음 다시 업로드해 보세요.

PlatformIO에는 Wio Terminal에서 USB 케이블을 통해 전송되는 데이터를 모니터링할 수 있는 시리얼 모니터가 있습니다. 이를 통해 `Serial.println("Hello World");` 명령으로 전송되는 데이터를 모니터링할 수 있습니다.

1. VS Code 명령 팔레트를 엽니다

1. 를 입력해 `PlatformIO Serial` 시리얼 모니터 옵션을 검색한 다음 *PlatformIO: Serial Monitor를 선택합니다*

    ![명령 팔레트의 PlatformIO 시리얼 모니터 옵션](../../../../../translated_images/ko/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    새 터미널이 열리고 직렬 포트로 전송되는 데이터가 이 터미널에 표시됩니다.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` 는 5초마다 시리얼 모니터에 출력됩니다.

> 💁 이 코드는 [코드의/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 'Hello World' 프로그램이 성공적으로 실행되었습니다.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->