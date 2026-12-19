# GPS 데이터 읽기 - Raspberry Pi

이 수업에서는 Raspberry Pi에 GPS 센서를 추가하고 센서에서 값을 읽어 보겠습니다.

## 하드웨어

Raspberry Pi에는 GPS 센서가 필요합니다.

사용할 센서는 [Grove GPS Air530 센서](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)입니다. 이 센서는 여러 GPS 시스템에 연결할 수 있어 빠르고 정확하게 위치를 확인합니다. 센서는 두 부분으로 구성되어 있습니다. 센서의 핵심 전자 부품과, 위성에서 오는 전파를 수신하기 위해 가는 전선으로 연결된 외부 안테나입니다.

이 센서는 UART 센서이므로 UART를 통해 GPS 데이터를 전송합니다.

## GPS 센서 연결하기

Grove GPS 센서를 Raspberry Pi에 연결할 수 있습니다.

### 작업 - GPS 센서 연결하기

GPS 센서를 연결합니다.

![Grove GPS 센서](../../../../../translated_images/ko/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove 케이블의 한쪽 끝을 GPS 센서의 소켓에 꽂습니다. 한 방향으로만 들어갑니다.

1. Raspberry Pi의 전원이 꺼진 상태에서 Grove 케이블의 다른 쪽 끝을 다음 표시가 있는 UART 소켓에 연결합니다. **UART** Pi에 연결된 Grove Base hat의 소켓에 연결합니다. 이 소켓은 가운데 줄에 있으며, SD 카드 슬롯과 가까운 쪽, USB 포트와 이더넷 소켓의 반대쪽에 있습니다.

    ![UART 소켓에 연결된 Grove GPS 센서](../../../../../translated_images/ko/pi-gps-sensor.1f99ee2b2f652891.webp)

1. 연결된 안테나가 하늘을 향하도록 GPS 센서를 놓습니다. 가능하면 열린 창가나 실외에 놓으세요. 안테나 앞을 가리는 것이 없으면 더 선명한 신호를 수신할 수 있습니다.

## GPS 센서 프로그래밍하기

이제 Raspberry Pi에서 연결된 GPS 센서를 사용할 수 있도록 프로그래밍할 수 있습니다.

### 작업 - GPS 센서 프로그래밍하기

장치를 프로그래밍합니다.

1. Pi의 전원을 켜고 부팅될 때까지 기다립니다.

1. GPS 센서에는 LED가 두 개 있습니다. 데이터가 전송될 때 깜박이는 파란색 LED와 위성에서 데이터를 수신할 때마다 1초 간격으로 깜박이는 녹색 LED입니다. Pi의 전원을 켰을 때 파란색 LED가 깜박이는지 확인합니다. 몇 분 후 녹색 LED가 깜박입니다. 그렇지 않으면 안테나의 위치를 옮겨야 할 수 있습니다.

1. Pi에서 직접 VS Code를 실행하거나 Remote SSH 확장을 통해 연결하여 VS Code를 엽니다.

    > ⚠️ 필요한 경우 [1과에서 VS Code를 설정하고 실행하는 방법에 관한 안내를 참조할 수 있습니다](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth를 지원하는 최신 Raspberry Pi 버전에서는 Bluetooth에 사용되는 직렬 포트와 Grove UART 포트에 사용되는 직렬 포트가 충돌합니다. 이를 해결하려면 다음을 수행하세요.

    1. VS Code 터미널에서 다음 파일을 편집합니다 `/boot/config.txt` 다음 명령을 사용하여 파일을 편집합니다 `nano`내장 터미널 텍스트 편집기인 nano를 사용해 다음 명령으로 파일을 편집합니다:

        ```sh
        sudo nano /boot/config.txt
        ```

        > 이 파일은 VS Code에서 편집할 수 없습니다. 다음을 사용해 편집해야 합니다 `sudo` 권한, 즉 상승된 권한이 필요합니다. VS Code는 이 권한으로 실행되지 않습니다.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        사용 중인 장치의 일반적인 키보드 단축키를 사용하여 붙여넣을 수 있습니다 (`Ctrl+v` Windows, Linux 또는 Raspberry Pi OS에서는 `Cmd+v` macOS에서는).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. 이 파일에는 여러 개의 키/값 쌍이 공백으로 구분되어 있습니다. 키/에 해당하는 키-값 쌍을 모두 삭제합니다 `console`. 다음과 같은 형태일 것입니다:

        ```output
        console=serial0,115200 console=tty1 
        ```

        커서 키를 사용하여 이러한 항목으로 이동한 다음 일반적인 `del` 또는 `backspace` 키를 사용하여 삭제할 수 있습니다.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        새 버전은 다음과 같습니다:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. 위의 단계를 따라 파일을 저장하고 nano를 종료합니다

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. 터미널에서 다음 위치에 새 폴더를 만듭니다 `pi` 사용자의 홈 디렉터리에 다음 이름으로 폴더를 만듭니다 `gps-sensor`. 이 폴더 안에 다음 이름으로 파일을 만듭니다 `app.py`.

1. VS Code에서 이 폴더를 엽니다

1. GPS 모듈은 직렬 포트를 통해 UART 데이터를 전송합니다. 다음을 설치합니다 `pyserial` Python 코드에서 직렬 포트와 통신하기 위한 pip 패키지:

    ```sh
    pip3 install pyserial
    ```

1. 다음 코드를 추가합니다 `app.py` 파일:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    이 코드는 다음을 가져옵니다 `serial` 모듈을 다음에서 가져옵니다 `pyserial` pip 패키지. 그런 다음 다음에 연결합니다 `/dev/ttyAMA0` 직렬 포트입니다. Grove Pi Base Hat의 UART 포트에서 사용하는 직렬 포트의 주소입니다. 그런 다음 이 직렬 연결에 남아 있는 데이터를 모두 지웁니다.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 이 코드를 실행합니다. 다음과 같은 GPS 센서의 원시 출력을 볼 수 있습니다:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > 코드를 중지했다가 다시 시작할 때 다음 오류 중 하나가 발생하면 while 루프에 다음을 추가합니다 `try - except` 블록을 추가합니다.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 이 코드는 다음 위치에서 찾을 수 있습니다 [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) 폴더.

😀 GPS 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->