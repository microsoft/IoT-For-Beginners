# Sprzęt

Litera **T** w IoT to **rzeczy** i odnosi się do urządzeń, które wchodzą w interakcję z otaczającym nas światem. Każdy projekt opiera się na rzeczywistym sprzęcie dostępnym dla uczniów i hobbystów. Do wyboru są dwie platformy sprzętowe IoT, zależnie od osobistych preferencji, znajomości lub preferowanego języka programowania, celów nauki i dostępności. Przygotowaliśmy również wersję z „wirtualnym sprzętem” dla osób, które nie mają dostępu do sprzętu albo chcą dowiedzieć się więcej przed zakupem.

> 💁 Do wykonania zadań nie musisz kupować żadnego sprzętu IoT. Możesz wykonać wszystkie zadania, korzystając z wirtualnego sprzętu IoT.

Do wyboru jest sprzęt fizyczny Arduino lub Raspberry Pi. Każda platforma ma swoje zalety i wady, które omówiono w jednej z pierwszych lekcji. Jeśli jeszcze nie zdecydowano, z której platformy sprzętowej skorzystać, można zapoznać się z [drugą lekcją pierwszego projektu](./1-getting-started/lessons/2-deeper-dive/README.md) aby zdecydować, o której platformie sprzętowej chcesz dowiedzieć się więcej.

Konkretny sprzęt wybrano, aby zmniejszyć złożoność lekcji i zadań. Inny sprzęt może działać, ale nie możemy zagwarantować, że wszystkie zadania będą obsługiwane na Twoim urządzeniu bez dodatkowego sprzętu. Na przykład wiele urządzeń Arduino nie ma Wi-Fi, które jest potrzebne do łączenia się z chmurą — wybrano Wio Terminal, ponieważ ma wbudowane Wi-Fi.

Potrzebnych będzie również kilka przedmiotów niezwiązanych z techniką, takich jak ziemia lub roślina doniczkowa oraz owoce lub warzywa.

## Kup zestawy

![Logo Seeed Studio](../../translated_images/pl/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios uprzejmie udostępniło cały sprzęt w postaci łatwych do kupienia zestawów:

### Arduino — Wio Terminal

**[IoT dla początkujących z Seeed i Microsoft — zestaw startowy Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Zestaw sprzętowy Wio Terminal](../../translated_images/pl/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT dla początkujących z Seeed i Microsoft — zestaw startowy Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Zestaw sprzętowy Raspberry Pi Terminal](../../translated_images/pl/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Cały kod urządzeń Arduino jest napisany w C++. Do wykonania wszystkich zadań potrzebny będzie następujący sprzęt:

### Sprzęt Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opcjonalnie* - kabel USB-C lub adapter USB-A na USB-C. Wio Terminal ma port USB-C i jest dostarczany z kablem USB-C na USB-A. Jeśli komputer PC lub Mac ma wyłącznie porty USB-C, potrzebny będzie kabel USB-C albo adapter USB-A na USB-C.

### Czujniki i elementy wykonawcze do Arduino

Są one przeznaczone do użycia z urządzeniem Arduino Wio Terminal i nie są potrzebne w przypadku Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Przewody połączeniowe do płytki stykowej](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Słuchawki lub inny głośnik z wtykiem 3,5 mm albo głośnik JST, na przykład:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Karta microSD o pojemności maksymalnie 16 GB oraz czytnik umożliwiający podłączenie karty SD do komputera, jeśli nie ma on wbudowanego czytnika. **UWAGA** - Wio Terminal obsługuje karty SD o pojemności maksymalnie 16 GB, nie obsługuje kart o większej pojemności.

## Raspberry Pi

Cały kod urządzeń Raspberry Pi jest napisany w Pythonie. Do wykonania wszystkich zadań potrzebny będzie następujący sprzęt:

### Sprzęt Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Wersje od Pi 2B wzwyż powinny działać z zadaniami z tych lekcji. Jeśli planujesz uruchamiać VS Code bezpośrednio na Pi, potrzebne będzie Pi 4 z co najmniej 2 GB pamięci RAM. Jeśli będziesz uzyskiwać zdalny dostęp do Pi, wystarczy dowolne Pi 2B lub nowsze.
* Karta microSD (Można kupić zestawy Raspberry Pi zawierające kartę microSD), a także czytnik umożliwiający podłączenie karty SD do komputera, jeśli nie ma on wbudowanego czytnika.
* Zasilacz USB (Można kupić zestawy Raspberry Pi 4 zawierające zasilacz). W przypadku Raspberry Pi 4 potrzebny jest zasilacz USB-C, a starsze urządzenia wymagają zasilacza micro-USB.

### Czujniki i elementy wykonawcze do Raspberry Pi

Są one przeznaczone do użycia z Raspberry Pi i nie są potrzebne w przypadku urządzenia Arduino.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Moduł kamery Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon i głośnik:

  Użyj jednego z poniższych urządzeń (lub odpowiednika):
  * Dowolny mikrofon USB wraz z głośnikiem USB, głośnikiem z przewodem zakończonym wtykiem 3,5 mm albo wyjściem audio HDMI, jeśli Raspberry Pi jest podłączone do monitora lub telewizora z głośnikami
  * Dowolny zestaw słuchawkowy USB z wbudowanym mikrofonem
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) z
    * słuchawkami lub innym głośnikiem z wtykiem 3,5 mm albo głośnikiem JST, na przykład:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Głośnik USB z mikrofonem](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove Light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove button](https://www.seeedstudio.com/Grove-Button.html)

## Czujniki i elementy wykonawcze

Większość potrzebnych czujników i elementów wykonawczych jest używana zarówno w ścieżce nauki Arduino, jak i Raspberry Pi:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove humidity and temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove capacitive soil moisture sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove Time of flight Distance Sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Opcjonalny sprzęt

Lekcje dotyczące automatycznego podlewania wykorzystują przekaźnik. Opcjonalnie można podłączyć go do zasilanej przez USB pompy wodnej, korzystając z wymienionego poniżej sprzętu.

* [Pompa wodna 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Złącze USB](https://www.adafruit.com/product/3628)
* Rurki silikonowe
* Czerwone i czarne przewody
* Mały płaski śrubokręt

## Wirtualny sprzęt

Ścieżka z wirtualnym sprzętem udostępnia symulatory czujników i elementów wykonawczych zaimplementowane w Pythonie. W zależności od dostępnego sprzętu można uruchomić je na zwykłym urządzeniu deweloperskim, takim jak Mac lub PC, albo na Raspberry Pi, symulując tylko brakujący sprzęt. Na przykład, jeśli masz kamerę Raspberry Pi, ale nie masz czujników Grove, możesz uruchomić na Pi kod wirtualnego urządzenia i symulować czujniki Grove, korzystając jednocześnie z fizycznej kamery.

Wirtualny sprzęt będzie korzystać z [projektu CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Do wykonania tych lekcji potrzebna będzie kamera internetowa, mikrofon i wyjście audio, na przykład głośniki lub słuchawki. Mogą być wbudowane lub zewnętrzne; należy je skonfigurować tak, aby działały z systemem operacyjnym i były dostępne dla wszystkich aplikacji.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->