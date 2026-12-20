# Hardware

La **T** de IoT es **Things** (cosas) y se refiere a dispositivos que interactúan con el mundo que nos rodea. Cada proyecto se basa en hardware del mundo real disponible para estudiantes y aficionados. Tenemos dos opciones de hardware para IoT, según las preferencias personales, los conocimientos o las preferencias de lenguaje de programación, los objetivos de aprendizaje y la disponibilidad. También hemos proporcionado una versión de «hardware virtual» para quienes no tengan acceso a hardware o quieran aprender más antes de comprometerse a comprarlo.

> 💁 No es necesario comprar hardware para IoT para completar las tareas. Puedes hacerlo todo con hardware virtual para IoT.

Las opciones de hardware físico son Arduino y Raspberry Pi. Cada plataforma tiene sus propias ventajas e inconvenientes, que se explican en una de las lecciones iniciales. Si aún no has decidido qué plataforma de hardware usar, puedes consultar [la lección dos del primer proyecto](./1-getting-started/lessons/2-deeper-dive/README.md) para decidir qué plataforma de hardware te interesa más aprender a usar.

El hardware específico se eligió para reducir la complejidad de las lecciones y las tareas. Aunque es posible que funcione otro hardware, no podemos garantizar que todas las tareas sean compatibles con tu dispositivo sin hardware adicional. Por ejemplo, muchos dispositivos Arduino no tienen WiFi, que se necesita para conectarse a la nube; se eligió el terminal Wio porque tiene WiFi integrado.

También necesitarás algunos artículos no técnicos, como tierra o una planta en maceta, y fruta o verduras.

## Comprar los kits

![El logotipo de Seeed Studios](../../translated_images/es/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios ha tenido la amabilidad de ofrecer todo el hardware en kits fáciles de comprar:

### Arduino - Wio Terminal

**[IoT for beginners with Seeed and Microsoft - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![El kit de hardware Wio Terminal](../../translated_images/es/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT for beginners with Seeed and Microsoft - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![El kit de hardware Raspberry Pi Terminal](../../translated_images/es/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Todo el código de los dispositivos Arduino está en C++. Para completar todas las tareas, necesitarás lo siguiente:

### Hardware Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opcional* - Cable USB-C o adaptador de USB-A a USB-C. El terminal Wio tiene un puerto USB-C e incluye un cable de USB-C a USB-A. Si tu PC o Mac solo tiene puertos USB-C, necesitarás un cable USB-C o un adaptador de USB-A a USB-C.

### Sensores y actuadores específicos de Arduino

Estos son específicos para usar el dispositivo Arduino Wio Terminal y no son necesarios para usar Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Cables puente para protoboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Auriculares u otro altavoz con conector de 3,5 mm, o un altavoz JST como:
  * [Altavoz mono cerrado - 2 W, 6 ohmios](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Tarjeta microSD de 16 GB o menos, junto con un conector para usar la tarjeta SD con el ordenador si no tiene uno integrado. **NOTA** : el Wio Terminal solo admite tarjetas SD de hasta 16 GB; no admite capacidades superiores.

## Raspberry Pi

Todo el código de los dispositivos Raspberry Pi está en Python. Para completar todas las tareas, necesitarás lo siguiente:

### Hardware Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Las versiones a partir de la Pi 2B deberían funcionar con las tareas de estas lecciones. Si piensas ejecutar VS Code directamente en la Pi, necesitas una Pi 4 con 2 GB de RAM o más. Si vas a acceder a la Pi de forma remota, cualquier Pi 2B o posterior funcionará.
* Tarjeta microSD (Puedes conseguir kits de Raspberry Pi que incluyen una tarjeta microSD), junto con un conector para usar la tarjeta SD con el ordenador si no tiene uno integrado.
* Fuente de alimentación USB (Puedes conseguir kits de Raspberry Pi 4 que incluyen una fuente de alimentación). Si usas una Raspberry Pi 4, necesitas una fuente de alimentación USB-C; los dispositivos anteriores necesitan una fuente de alimentación micro-USB.

### Sensores y actuadores específicos de Raspberry Pi

Estos son específicos para usar Raspberry Pi y no son necesarios para usar el dispositivo Arduino.

* [Grove Pi Base Hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Módulo de cámara Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Micrófono y altavoz:

  Usa uno de los siguientes (o equivalente):
  * Cualquier micrófono USB con cualquier altavoz USB, o un altavoz con cable con conector de 3,5 mm; también puedes usar la salida de audio HDMI si tu Raspberry Pi está conectada a un monitor o televisor con altavoces
  * Cualquier auricular USB con micrófono integrado
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) con
    * auriculares u otro altavoz con conector de 3,5 mm, o un altavoz JST como:
    * [Altavoz mono cerrado - 2 W, 6 ohmios](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Altavoz USB para conferencias](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Sensor de luz Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Botón Grove](https://www.seeedstudio.com/Grove-Button.html)

## Sensores y actuadores

La mayoría de los sensores y actuadores necesarios se utilizan tanto en las rutas de aprendizaje de Arduino como en las de Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Sensor de humedad y temperatura Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Sensor capacitivo de humedad del suelo Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relé Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Sensor de distancia de tiempo de vuelo Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Hardware opcional

Las lecciones sobre el riego automatizado funcionan con un relé. Como opción, puedes conectar este relé a una bomba de agua alimentada por USB usando el hardware que se indica a continuación.

* [Bomba de agua de 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Terminal USB](https://www.adafruit.com/product/3628)
* Tubos de silicona
* Cables rojos y negros
* Destornillador plano pequeño

## Hardware virtual

La ruta de hardware virtual proporciona simuladores para los sensores y actuadores, implementados en Python. Según el hardware del que dispongas, puedes ejecutarlo en tu dispositivo de desarrollo habitual, como un Mac o un PC, o hacerlo en una Raspberry Pi y simular solo el hardware que no tengas. Por ejemplo, si tienes la cámara Raspberry Pi pero no los sensores Grove, podrás ejecutar el código del dispositivo virtual en tu Pi y simular los sensores Grove, pero usar una cámara física.

El hardware virtual utilizará el [proyecto CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Para completar estas lecciones, necesitarás una cámara web, un micrófono y una salida de audio, como altavoces o auriculares. Pueden ser integrados o externos, y deben estar configurados para funcionar con tu sistema operativo y estar disponibles para todas las aplicaciones.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->