# Hardware

O **T** em IoT é **Things** e refere-se a dispositivos que interagem com o mundo que nos rodeia. Cada projeto baseia-se em hardware do mundo real, disponível para estudantes e entusiastas. Temos duas opções de hardware IoT, consoante as preferências pessoais, os conhecimentos ou preferências de linguagens de programação, os objetivos de aprendizagem e a disponibilidade. Também disponibilizámos uma versão de «hardware virtual» para quem não tem acesso a hardware ou quer aprender mais antes de decidir comprar.

> 💁 Não precisa de comprar hardware IoT para concluir os exercícios. Pode fazer tudo utilizando hardware IoT virtual.

As opções de hardware físico são Arduino ou Raspberry Pi. Cada plataforma tem vantagens e desvantagens, que são abordadas numa das primeiras lições. Se ainda não decidiu qual a plataforma de hardware a utilizar, pode consultar a [segunda lição do primeiro projeto](./1-getting-started/lessons/2-deeper-dive/README.md) para decidir qual a plataforma de hardware que tem mais interesse em aprender a utilizar.

O hardware específico foi escolhido para reduzir a complexidade das lições e dos exercícios. Embora outros equipamentos possam funcionar, não podemos garantir que todos os exercícios sejam compatíveis com o seu dispositivo sem hardware adicional. Por exemplo, muitos dispositivos Arduino não têm Wi-Fi, necessário para estabelecer ligação à cloud. O terminal Wio foi escolhido por ter Wi-Fi integrado.

Também vai precisar de alguns artigos não técnicos, como terra ou uma planta num vaso, e fruta ou legumes.

## Comprar os kits

![O logótipo da Seeed Studios](../../translated_images/pt-PT/seeed-logo.74732b6b482b6e8e.webp)

A Seeed Studios teve a gentileza de disponibilizar todo o hardware em kits fáceis de comprar:

### Arduino - Wio Terminal

**[IoT para principiantes com a Seeed e a Microsoft - Kit inicial Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![O kit de hardware Wio Terminal](../../translated_images/pt-PT/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT para principiantes com a Seeed e a Microsoft - Kit inicial Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![O kit de hardware Raspberry Pi Terminal](../../translated_images/pt-PT/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Todo o código dos dispositivos Arduino está em C++. Para concluir todos os exercícios, vai precisar do seguinte:

### Hardware Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opcional* - Cabo USB-C ou adaptador USB-A para USB-C. O Wio Terminal tem uma porta USB-C e é fornecido com um cabo USB-C para USB-A. Se o seu PC ou Mac só tiver portas USB-C, vai precisar de um cabo USB-C ou de um adaptador USB-A para USB-C.

### Sensores e atuadores específicos do Arduino

Estes são específicos da utilização do dispositivo Arduino Wio Terminal e não são relevantes para a utilização do Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Fios de ligação para breadboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Auscultadores ou outra coluna com uma ficha de 3,5 mm, ou uma coluna JST, como:
  * [Coluna mono fechada - 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Cartão microSD de 16 GB ou menos, juntamente com um leitor para utilizar o cartão SD com o computador, caso este não tenha um integrado. **NOTA** - o Wio Terminal só suporta cartões SD até 16 GB; não suporta capacidades superiores.

## Raspberry Pi

Todo o código dos dispositivos Raspberry Pi está em Python. Para concluir todos os exercícios, vai precisar do seguinte:

### Hardware Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 As versões a partir do Pi 2B deverão funcionar com os exercícios destas lições. Se tenciona executar o VS Code diretamente no Pi, será necessário um Pi 4 com 2 GB de RAM ou mais. Se aceder ao Pi remotamente, qualquer Pi 2B ou posterior deverá funcionar.
* Cartão microSD (Pode adquirir kits Raspberry Pi que incluem um cartão microSD), juntamente com um leitor para utilizar o cartão SD com o computador, caso este não tenha um integrado.
* Fonte de alimentação USB (Pode adquirir kits Raspberry Pi 4 que incluem uma fonte de alimentação). Se estiver a utilizar um Raspberry Pi 4, precisa de uma fonte de alimentação USB-C; os dispositivos anteriores precisam de uma fonte de alimentação micro-USB.

### Sensores e atuadores específicos do Raspberry Pi

Estes são específicos da utilização do Raspberry Pi e não são relevantes para a utilização do dispositivo Arduino.

* [Placa de expansão Grove Pi](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Módulo de câmara Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Microfone e coluna:

  Utilize uma das seguintes opções (ou equivalente):
  * Qualquer microfone USB com qualquer coluna USB, ou uma coluna com cabo de ficha de 3,5 mm, ou saída de áudio HDMI, se o Raspberry Pi estiver ligado a um monitor ou televisor com colunas
  * Qualquer headset USB com microfone incorporado
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) com
    * Auscultadores ou outra coluna com uma ficha de 3,5 mm, ou uma coluna JST, como:
    * [Coluna mono fechada - 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Altifalante USB com microfone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Sensor de luz Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Botão Grove](https://www.seeedstudio.com/Grove-Button.html)

## Sensores e atuadores

A maioria dos sensores e atuadores necessários é utilizada tanto nos percursos de aprendizagem Arduino como Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Sensor de humidade e temperatura Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Sensor capacitivo de humidade do solo Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relé Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Sensor de distância por tempo de voo Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Hardware opcional

As lições sobre rega automatizada utilizam um relé. Opcionalmente, pode ligar este relé a uma bomba de água alimentada por USB, utilizando o hardware indicado abaixo.

* [Bomba de água de 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Terminal USB](https://www.adafruit.com/product/3628)
* Tubos de silicone
* Fios vermelho e preto
* Chave de fendas pequena de ponta plana

## Hardware virtual

O percurso de hardware virtual disponibiliza simuladores para os sensores e atuadores, implementados em Python. Consoante o hardware de que dispõe, pode executá-lo no seu dispositivo de desenvolvimento habitual, como um Mac ou PC, ou num Raspberry Pi, simulando apenas o hardware que não tem. Por exemplo, se tiver a câmara Raspberry Pi, mas não os sensores Grove, poderá executar o código do dispositivo virtual no seu Pi e simular os sensores Grove, utilizando uma câmara física.

O hardware virtual utilizará o [projeto CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Para concluir estas lições, vai precisar de uma câmara Web, um microfone e uma saída de áudio, como colunas ou auscultadores. Estes podem ser integrados ou externos e têm de estar configurados para funcionar com o seu sistema operativo e disponíveis para utilização em todas as aplicações.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->