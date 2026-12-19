# Hardware

O **T** em IoT é **Things** e se refere a dispositivos que interagem com o mundo ao nosso redor. Cada projeto é baseado em hardware do mundo real disponível para estudantes e entusiastas. Temos duas opções de hardware de IoT, para escolher de acordo com suas preferências pessoais, seu conhecimento ou suas preferências em relação a linguagens de programação, seus objetivos de aprendizagem e a disponibilidade. Também disponibilizamos uma versão de "hardware virtual" para quem não tem acesso a hardware ou quer aprender mais antes de se comprometer com uma compra.

> 💁 Você não precisa comprar nenhum hardware de IoT para concluir as tarefas. Você pode fazer tudo usando hardware virtual de IoT.

As opções de hardware físico são Arduino ou Raspberry Pi. Cada plataforma tem suas vantagens e desvantagens, e tudo isso é abordado em uma das primeiras aulas. Se você ainda não decidiu qual plataforma de hardware usar, pode consultar [a segunda aula do primeiro projeto](./1-getting-started/lessons/2-deeper-dive/README.md) para decidir qual plataforma de hardware você tem mais interesse em aprender.

O hardware específico foi escolhido para reduzir a complexidade das aulas e das tarefas. Embora outros hardwares possam funcionar, não podemos garantir que todas as tarefas serão compatíveis com seu dispositivo sem hardware adicional. Por exemplo, muitos dispositivos Arduino não têm Wi-Fi, necessário para se conectar à nuvem. O terminal Wio foi escolhido por ter Wi-Fi integrado.

Você também precisará de alguns itens não técnicos, como terra ou uma planta em um vaso, além de frutas ou vegetais.

## Compre os kits

![O logotipo da Seeed Studios](../../translated_images/pt-BR/seeed-logo.74732b6b482b6e8e.webp)

A Seeed Studios gentilmente disponibilizou todo o hardware em kits fáceis de comprar:

### Arduino - Wio Terminal

**[IoT para iniciantes com Seeed e Microsoft - Kit inicial do Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![O kit de hardware Wio Terminal](../../translated_images/pt-BR/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT para iniciantes com Seeed e Microsoft - Kit inicial do Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![O kit de hardware Raspberry Pi Terminal](../../translated_images/pt-BR/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Todo o código dos dispositivos Arduino está em C++. Para concluir todas as tarefas, você precisará do seguinte:

### Hardware Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opcional* - Cabo USB-C ou adaptador USB-A para USB-C. O Wio Terminal tem uma porta USB-C e vem com um cabo USB-C para USB-A. Se o seu PC ou Mac tiver apenas portas USB-C, você precisará de um cabo USB-C ou de um adaptador USB-A para USB-C.

### Sensores e atuadores específicos para Arduino

Estes são específicos para o uso do dispositivo Arduino Wio Terminal e não são relevantes para o uso do Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Fios jumper para protoboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Fones de ouvido ou outro alto-falante com conector de 3,5 mm, ou um alto-falante JST, como:
  * [Alto-falante mono fechado - 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Cartão microSD de 16 GB ou menos, além de um leitor para usar o cartão SD com o computador, caso ele não tenha um integrado. **OBSERVAÇÃO** - o Wio Terminal aceita apenas cartões SD de até 16 GB; cartões com capacidade maior não são compatíveis.

## Raspberry Pi

Todo o código dos dispositivos Raspberry Pi está em Python. Para concluir todas as tarefas, você precisará do seguinte:

### Hardware Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 As versões a partir do Pi 2B devem funcionar com as tarefas destas aulas. Se você pretende executar o VS Code diretamente no Pi, será necessário um Pi 4 com pelo menos 2 GB de RAM. Se você pretende acessar o Pi remotamente, qualquer Pi 2B ou posterior funcionará.
* Cartão microSD (Você pode comprar kits Raspberry Pi que vêm com um cartão microSD), além de um leitor para usar o cartão SD com o computador, caso ele não tenha um integrado.
* Fonte de alimentação USB (Você pode comprar kits Raspberry Pi 4 que vêm com uma fonte de alimentação). Se estiver usando um Raspberry Pi 4, você precisará de uma fonte USB-C; dispositivos mais antigos precisam de uma fonte micro-USB.

### Sensores e atuadores específicos para Raspberry Pi

Estes são específicos para o uso do Raspberry Pi e não são relevantes para o uso do dispositivo Arduino.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Módulo de câmera Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Microfone e alto-falante:

  Use uma das opções a seguir (ou equivalente):
  * Qualquer microfone USB com um alto-falante USB, ou um alto-falante com cabo de conector de 3,5 mm, ou a saída de áudio HDMI, caso o Raspberry Pi esteja conectado a um monitor ou TV com alto-falantes
  * Qualquer headset USB com microfone integrado
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) com
    * Fones de ouvido ou outro alto-falante com conector de 3,5 mm, ou um alto-falante JST, como:
    * [Alto-falante mono fechado - 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Viva-voz USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Sensor de luz Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Botão Grove](https://www.seeedstudio.com/Grove-Button.html)

## Sensores e atuadores

A maioria dos sensores e atuadores necessários é usada tanto nos percursos de aprendizagem de Arduino quanto nos de Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Sensor de umidade e temperatura Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Sensor capacitivo de umidade do solo Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relé Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Sensor de distância Time of Flight Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Hardware opcional

As aulas sobre irrigação automatizada usam um relé. Opcionalmente, você pode conectar esse relé a uma bomba d'água alimentada por USB usando o hardware listado abaixo.

* [Bomba d'água de 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Terminal USB](https://www.adafruit.com/product/3628)
* Tubos de silicone
* Fios vermelho e preto
* Chave de fenda pequena de ponta chata

## Hardware virtual

A opção de hardware virtual disponibilizará simuladores para os sensores e atuadores, implementados em Python. Dependendo da disponibilidade de hardware, você pode executá-los no seu dispositivo de desenvolvimento habitual, como um Mac ou PC, ou em um Raspberry Pi, simulando apenas o hardware que não tem. Por exemplo, se você tiver a câmera do Raspberry Pi, mas não os sensores Grove, poderá executar o código do dispositivo virtual no seu Pi e simular os sensores Grove, usando a câmera física.

O hardware virtual usará o [projeto CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Para concluir estas aulas, você precisará de uma webcam, um microfone e uma saída de áudio, como alto-falantes ou fones de ouvido. Eles podem ser integrados ou externos e precisam estar configurados para funcionar com seu sistema operacional e disponíveis para uso em todos os aplicativos.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->