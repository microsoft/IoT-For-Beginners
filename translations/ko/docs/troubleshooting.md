# Raspberry Pi 문제 해결 가이드

이 가이드는 Raspberry Pi 장치에서 IoT 프로젝트를 실행할 때 흔히 발생하는 문제에 대한 해결 방법을 제공합니다.  
IoT-For-Beginners 교육 과정을 따르는 초보자를 위해 작성되었지만, 일반적인 Pi 개발에도 유용합니다.

---

## 1. 설치 및 종속성 오류

### ❗ `ModuleNotFoundError: No module named 'xyz'`
필요한 Python 모듈이 설치되지 않은 경우 발생합니다.

**해결 방법:**
```bash
pip3 install <module_name>
```

### ❗ 스크립트 실행 시 권한 거부
권한이 필요한 GPIO, I2C 또는 시스템 하드웨어에 접근할 때 자주 발생합니다.

**빠른 해결 방법:**
```bash
sudo python3 script.py
```

**권장 해결 방법 (사용하지 않습니다 `sudo` 매번):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI가 작동하지 않음

### ❗ `RuntimeError: No access to GPIO`

사용자를 GPIO 그룹에 추가합니다:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI 장치가 감지되지 않음

1. 인터페이스 활성화:
   ```bash
   sudo raspi-config
   ```
   → **인터페이스 옵션**
   
   → **I2C 활성화** / **SPI 활성화**
2. I2C 장치가 표시되는지 확인합니다:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. 카메라 / 비디오 문제
❗ 카메라가 감지되지 않거나 시작되지 않음

1. 카메라 인터페이스 활성화:
   ```bash
   sudo raspi-config
   ```
   → **인터페이스 옵션** → <strong>카메라</strong> → <strong>활성화</strong>
2. 시스템 재부팅:
   ```bash
   sudo reboot
   ```
3. 카메라가 표시되는지 확인합니다:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / 연결 문제

| 문제                          | 해결 방법                                           |
| -------------------------------- | --------------------------------------------- |
| SSH 연결이 거부됨           | `sudo raspi-config → Interface Options → SSH` |
| 네트워크에 장치가 표시되지 않음    | 다음을 사용하여 IP 확인: `hostname -I`                 |
| 느린 Wi-Fi / 불안정한 연결 | 2.4 GHz 대역 사용, OS 업데이트                |
| 헤드리스 상태에서 Pi에 접근할 수 없음     | 추가 `ssh` 파일을 부팅 파티션에 추가              |

---

## 5. 성능 문제

### ❗ Raspberry Pi가 느리게 실행됨 / 버벅거림

사용하지 않는 애플리케이션 닫기

백그라운드 서비스 줄이기

데스크톱이 필요하지 않다면 Lite OS 사용

전원 공급이 충분한지 확인 (5V/3A 이상)

* **CPU 확인 / 메모리 사용량:** 
  ```bash
  top
  htop
  ```
* **저장 장치 문제:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->