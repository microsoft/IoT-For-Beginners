# 마이크와 스피커 구성하기 - Wio Terminal

이 수업에서는 Wio Terminal에 스피커를 추가합니다. Wio Terminal에는 마이크가 내장되어 있으며, 이를 사용해 음성을 녹음할 수 있습니다.

## 하드웨어

Wio Terminal에는 마이크가 내장되어 있으며, 이를 음성 인식을 위한 오디오 캡처에 사용할 수 있습니다.

![Wio Terminal의 마이크](../../../../../translated_images/ko/wio-mic.3f8c843dbe8ad917.webp)

스피커를 추가하려면 [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)을 사용할 수 있습니다. 이 외장 보드에는 MEMS 마이크 2개와 스피커 커넥터, 헤드폰 잭이 있습니다.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/ko/respeaker.f5d19d1c6b14ab16.webp)

헤드폰, 3.5mm 잭이 있는 스피커 또는 다음과 같이 JST 연결부가 있는 스피커를 추가해야 합니다. [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

ReSpeaker 2-Mics Pi Hat을 연결하려면 40핀 수-수 (수-수라고도 하는) 점퍼 케이블이 필요합니다.

> 💁 납땜에 익숙하다면 [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) 을 사용해 ReSpeaker를 연결할 수 있습니다.

오디오를 다운로드하고 재생하는 데 사용할 SD 카드도 필요합니다. Wio Terminal은 최대 16GB 크기의 SD 카드만 지원하며, 카드는 FAT32 또는 exFAT로 포맷해야 합니다.

### 작업 - ReSpeaker Pi Hat 연결하기

1. Wio Terminal의 전원을 끈 상태에서 점퍼 케이블과 Wio Terminal 뒷면의 GPIO 소켓을 사용해 ReSpeaker 2-Mics Pi Hat을 Wio Terminal에 연결합니다.

    핀은 다음과 같이 연결해야 합니다.

    ![핀 배치도](../../../../../translated_images/ko/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. ReSpeaker와 Wio Terminal을 GPIO 소켓이 위를 향하고 왼쪽에 오도록 놓습니다.

1. ReSpeaker의 GPIO 소켓 맨 왼쪽 위에 있는 소켓부터 시작합니다. 수-수 점퍼 케이블을 사용해 ReSpeaker의 맨 왼쪽 위 소켓을 Wio Terminal의 맨 왼쪽 위 소켓에 연결합니다.

1. 왼쪽 GPIO 소켓을 따라 아래쪽 끝까지 같은 작업을 반복합니다. 핀이 단단히 꽂혔는지 확인합니다.

    ![왼쪽 핀이 Wio Terminal의 왼쪽 핀에 연결된 ReSpeaker](../../../../../translated_images/ko/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![왼쪽 핀이 Wio Terminal의 왼쪽 핀에 연결된 ReSpeaker](../../../../../translated_images/ko/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 점퍼 케이블이 리본 형태로 연결되어 있다면 모두 함께 묶어 두세요. 케이블을 순서대로 모두 연결했는지 확인하기가 더 쉽습니다.

1. ReSpeaker와 Wio Terminal의 오른쪽 GPIO 소켓을 사용해 같은 작업을 반복합니다. 이 케이블은 이미 연결된 케이블을 피해 둘러서 연결해야 합니다.

    ![오른쪽 핀이 Wio Terminal의 오른쪽 핀에 연결된 ReSpeaker](../../../../../translated_images/ko/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![오른쪽 핀이 Wio Terminal의 오른쪽 핀에 연결된 ReSpeaker](../../../../../translated_images/ko/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 점퍼 케이블이 리본 형태로 연결되어 있다면 리본을 두 개로 나누세요. 기존 케이블의 양쪽으로 하나씩 통과시키세요.

    > 💁 케이블을 모두 연결하는 동안 핀이 빠지지 않도록 접착테이프로 핀을 한데 고정할 수 있습니다.
    >
    > ![테이프로 고정한 핀](../../../../../translated_images/ko/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. 스피커를 추가해야 합니다.

    * JST 케이블이 있는 스피커를 사용하는 경우 ReSpeaker의 JST 포트에 연결합니다.

      ![JST 케이블로 ReSpeaker에 연결된 스피커](../../../../../translated_images/ko/respeaker-jst-speaker.a441d177809df945.webp)

    * 3.5mm 잭이 있는 스피커나 헤드폰을 사용하는 경우 3.5mm 잭 소켓에 꽂습니다.

      ![3.5mm 잭 소켓을 통해 ReSpeaker에 연결된 스피커](../../../../../translated_images/ko/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### 작업 - SD 카드 설정하기

1. SD 카드를 컴퓨터에 연결합니다. SD 카드 슬롯이 없으면 외장 카드 리더기를 사용합니다.

1. 컴퓨터에서 적절한 도구를 사용해 SD 카드를 포맷하고, FAT32 또는 exFAT 파일 시스템을 사용해야 합니다.

1. Wio Terminal 왼쪽의 전원 버튼 바로 아래에 있는 SD 카드 슬롯에 SD 카드를 넣습니다. 카드가 끝까지 들어가 딸깍 소리가 나도록 합니다. 끝까지 밀어 넣으려면 얇은 도구나 다른 SD 카드가 필요할 수 있습니다.

    ![전원 스위치 아래의 SD 카드 슬롯에 SD 카드 넣기](../../../../../translated_images/ko/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 SD 카드를 꺼내려면 카드를 살짝 눌러 주면 튀어나옵니다. 일자 드라이버나 다른 SD 카드처럼 얇은 도구가 필요합니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->