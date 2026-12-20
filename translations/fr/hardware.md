# Matériel

Le **T** dans IoT signifie **objets** et désigne des appareils qui interagissent avec le monde qui nous entoure. Chaque projet repose sur du matériel réel disponible pour les étudiants et les amateurs. Nous proposons deux options de matériel IoT, à choisir selon vos préférences personnelles, votre connaissance ou vos préférences en matière de langages de programmation, vos objectifs d’apprentissage et la disponibilité du matériel. Nous proposons également une version « matériel virtuel » pour les personnes qui n’ont pas accès au matériel ou qui souhaitent en apprendre davantage avant de s’engager dans un achat.

> 💁 Vous n’avez pas besoin d’acheter du matériel IoT pour réaliser les exercices. Vous pouvez tout faire avec du matériel IoT virtuel.

Les options de matériel physique sont Arduino ou Raspberry Pi. Chaque plateforme a ses avantages et ses inconvénients, qui sont tous abordés dans l’une des premières leçons. Si vous n’avez pas encore choisi de plateforme matérielle, vous pouvez consulter la [deuxième leçon du premier projet](./1-getting-started/lessons/2-deeper-dive/README.md) pour décider quelle plateforme matérielle vous intéresse le plus.

Le matériel spécifique a été choisi afin de réduire la complexité des leçons et des exercices. Bien que d’autres matériels puissent fonctionner, nous ne pouvons pas garantir que tous les exercices seront pris en charge par votre appareil sans matériel supplémentaire. Par exemple, de nombreux appareils Arduino ne disposent pas du Wi-Fi, nécessaire pour se connecter au cloud : le terminal Wio a été choisi parce qu’il intègre le Wi-Fi.

Vous aurez également besoin de quelques éléments non techniques, comme de la terre ou une plante en pot, ainsi que des fruits ou des légumes.

## Acheter les kits

![Le logo de Seeed Studios](../../translated_images/fr/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios a eu la grande gentillesse de proposer tout le matériel sous forme de kits faciles à acheter :

### Arduino - Wio Terminal

**[IoT for beginners with Seeed and Microsoft - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Le kit matériel Wio Terminal](../../translated_images/fr/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT for beginners with Seeed and Microsoft - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Le kit matériel Raspberry Pi Terminal](../../translated_images/fr/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Tout le code des appareils Arduino est écrit en C++. Pour réaliser tous les exercices, vous aurez besoin des éléments suivants :

### Matériel Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Facultatif* - Câble USB-C ou adaptateur USB-A vers USB-C. Le Wio Terminal possède un port USB-C et est fourni avec un câble USB-C vers USB-A. Si votre PC ou Mac ne dispose que de ports USB-C, vous aurez besoin d’un câble USB-C ou d’un adaptateur USB-A vers USB-C.

### Capteurs et actionneurs spécifiques à Arduino

Ces éléments sont spécifiques à l’utilisation de l’appareil Arduino Wio Terminal et ne sont pas nécessaires pour utiliser le Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Fils de connexion pour plaque d’essai](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Casque ou autre haut-parleur avec une prise de 3,5 mm, ou haut-parleur JST, par exemple :
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Carte microSD de 16 Go maximum, ainsi qu’un lecteur permettant d’utiliser la carte SD avec votre ordinateur si celui-ci n’en possède pas de lecteur intégré. **REMARQUE** - le Wio Terminal ne prend en charge que les cartes SD d’une capacité maximale de 16 Go.

## Raspberry Pi

Tout le code des appareils Raspberry Pi est écrit en Python. Pour réaliser tous les exercices, vous aurez besoin des éléments suivants :

### Matériel Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Les versions à partir du Pi 2B devraient fonctionner avec les exercices de ces leçons. Si vous prévoyez d’exécuter VS Code directement sur le Pi, il vous faudra un Pi 4 avec au moins 2 Go de RAM. Si vous comptez accéder au Pi à distance, n’importe quel modèle à partir du Pi 2B conviendra.
* Carte microSD (Vous pouvez obtenir des kits Raspberry Pi fournis avec une carte microSD), ainsi qu’un lecteur permettant d’utiliser la carte SD avec votre ordinateur si celui-ci n’en possède pas de lecteur intégré.
* Alimentation USB (Vous pouvez obtenir des kits Raspberry Pi 4 fournis avec une alimentation). Si vous utilisez un Raspberry Pi 4, vous aurez besoin d’une alimentation USB-C ; les appareils antérieurs nécessitent une alimentation micro-USB.

### Capteurs et actionneurs spécifiques à Raspberry Pi

Ces éléments sont spécifiques à l’utilisation du Raspberry Pi et ne sont pas nécessaires pour utiliser l’appareil Arduino.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Module caméra Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Microphone et haut-parleur :

  Utilisez l’un des éléments suivants (ou un équivalent):
  * N’importe quel microphone USB avec un haut-parleur USB, ou un haut-parleur doté d’un câble avec prise de 3,5 mm, ou la sortie audio HDMI si votre Raspberry Pi est connecté à un moniteur ou à un téléviseur équipé de haut-parleurs
  * N’importe quel casque USB avec microphone intégré
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) avec
    * un casque ou un autre haut-parleur avec une prise de 3,5 mm, ou un haut-parleur JST, par exemple :
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Téléphone à haut-parleur USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Capteur de luminosité Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Bouton Grove](https://www.seeedstudio.com/Grove-Button.html)

## Capteurs et actionneurs

La plupart des capteurs et actionneurs nécessaires sont utilisés dans les parcours d’apprentissage Arduino et Raspberry Pi :

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Capteur d’humidité et de température Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Capteur capacitif d’humidité du sol Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relais Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Capteur de distance à temps de vol Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Matériel facultatif

Les leçons sur l’arrosage automatisé utilisent un relais. En option, vous pouvez connecter ce relais à une pompe à eau alimentée par USB à l’aide du matériel répertorié ci-dessous.

* [Pompe à eau 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Bornier USB](https://www.adafruit.com/product/3628)
* Tuyaux en silicone
* Fils rouge et noir
* Petit tournevis plat

## Matériel virtuel

Le parcours avec matériel virtuel fournit des simulateurs de capteurs et d’actionneurs, implémentés en Python. Selon le matériel dont vous disposez, vous pouvez exécuter ces simulateurs sur votre appareil de développement habituel, comme un Mac ou un PC, ou sur un Raspberry Pi afin de simuler uniquement le matériel qui vous manque. Par exemple, si vous possédez la caméra Raspberry Pi mais pas les capteurs Grove, vous pourrez exécuter le code de l’appareil virtuel sur votre Pi et simuler les capteurs Grove tout en utilisant une caméra physique.

Le matériel virtuel utilisera le [projet CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Pour réaliser ces leçons, vous aurez besoin d’une webcam, d’un microphone et d’une sortie audio, comme des haut-parleurs ou un casque. Ces éléments peuvent être intégrés ou externes et doivent être configurés pour fonctionner avec votre système d’exploitation et être accessibles à toutes les applications.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->