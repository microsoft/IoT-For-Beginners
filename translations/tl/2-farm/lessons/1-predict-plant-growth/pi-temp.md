# Sukatin ang temperatura - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng sensor ng temperatura sa iyong Raspberry Pi.

## Hardware

Ang sensor na gagamitin mo ay isang [DHT11 humidity at temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), na pinagsasama ang 2 sensor sa iisang pakete. Medyo popular ito, at maraming sensor na mabibili sa merkado ang pinagsasama ang temperatura, halumigmig, at kung minsan ay presyur ng atmospera. Ang bahagi ng sensor na sumusukat sa temperatura ay isang (NTC) thermistor, isang thermistor na bumababa ang resistansiya habang tumataas ang temperatura.

Isa itong digital sensor, kaya mayroon itong nakalaang ADC na lumilikha ng digital signal na naglalaman ng datos ng temperatura at halumigmig na mababasa ng microcontroller.

### Ikonekta ang sensor ng temperatura

Maaaring ikonekta ang Grove temperature sensor sa Raspberry Pi.

#### Gawain

Ikonekta ang sensor ng temperatura

![Isang Grove temperature sensor](../../../../../translated_images/tl/grove-dht11.07f8eafceee17004.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng humidity at temperature sensor. Isang direksiyon lang ang pagkakasaksak nito.

1. Habang nakapatay ang Raspberry Pi, ikonekta ang kabilang dulo ng Grove cable sa digital socket na may markang **D5** sa Grove Base hat na nakakabit sa Pi. Ito ang ikalawang socket mula sa kaliwa, sa hanay ng mga socket sa tabi ng mga GPIO pin.

![Nakakonekta ang Grove temperature sensor sa socket A0](../../../../../translated_images/tl/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Iprograma ang sensor ng temperatura

Maaari nang iprograma ang device para gamitin ang nakakabit na sensor ng temperatura.

### Gawain

Iprograma ang device.

1. Buksan ang Pi at hintayin itong mag-boot

1. Ilunsad ang VS Code nang direkta sa Pi o kumonekta rito gamit ang Remote SSH extension.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pag-set up at paglulunsad ng VS Code sa aralin 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Mula sa terminal, gumawa ng bagong folder sa `pi` home directory ng user na may pangalang `temperature-sensor`. Gumawa ng file sa folder na ito na may pangalang `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Buksan ang folder na ito sa VS Code

1. Para magamit ang humidity at temperature sensor, kailangang mag-install ng karagdagang Pip package. Mula sa Terminal sa VS Code, patakbuhin ang sumusunod na command para i-install ang Pip package na ito sa Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Idagdag ang sumusunod na code sa `app.py` file para i-import ang mga kinakailangang library:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Ang `from seeed_dht import DHT` pahayag na `DHT` ay nag-i-import ng klase ng sensor para makipag-ugnayan sa Grove temperature sensor mula sa `seeed_dht` module.

1. Idagdag ang sumusunod na code pagkatapos ng code sa itaas para gumawa ng instance ng klase na namamahala sa sensor ng temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Nagdedeklara ito ng instance ng `DHT` klase na namamahala sa **D**igital **H**umidity and **T**emperature sensor. Ipinapaalam ng unang parameter sa code na ang ginagamit na sensor ay ang *DHT11* sensor - sinusuportahan ng library na ginagamit mo ang iba pang variant ng sensor na ito. Ipinapaalam ng ikalawang parameter sa code na nakakonekta ang sensor sa digital port `D5` sa Grove base hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Magdagdag ng walang-hanggang loop pagkatapos ng code sa itaas para kunin nang paulit-ulit ang halaga ng sensor ng temperatura at i-print ito sa console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Ang pagtawag sa `sensor.read()` ay nagbabalik ng tuple na naglalaman ng halumigmig at temperatura. Temperatura lang ang kailangan mo, kaya hindi isinasama ang halumigmig. Pagkatapos, ini-print sa console ang halaga ng temperatura.

1. Magdagdag ng maikling paghinto na sampung segundo sa dulo ng `loop` dahil hindi kailangang patuloy na suriin ang mga antas ng temperatura. Nababawasan ng paghinto ang konsumo ng kuryente ng device.

    ```python
    time.sleep(10)
    ```

1. Mula sa VS Code Terminal, patakbuhin ang sumusunod para patakbuhin ang iyong Python app:

    ```sh
    python3 app.py
    ```

    Dapat mong makita sa console ang mga inilalabas na halaga ng temperatura. Gumamit ng bagay na magpapainit sa sensor, gaya ng pagdiin dito ng hinlalaki o paggamit ng bentilador, para makita ang pagbabago ng mga halaga:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Matagumpay ang iyong programa para sa sensor ng temperatura!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->