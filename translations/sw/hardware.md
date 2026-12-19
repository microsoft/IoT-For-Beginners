# Vifaa

Herufi **T** katika IoT ni **Vitu** na hurejelea vifaa vinavyoingiliana na ulimwengu unaotuzunguka. Kila mradi unategemea vifaa halisi vinavyopatikana kwa wanafunzi na wapenda teknolojia. Tuna chaguo mbili za vifaa vya IoT vya kutumia, kulingana na mapendeleo binafsi, ujuzi au mapendeleo ya lugha za programu, malengo ya kujifunza na upatikanaji. Pia tumetoa toleo la 'vifaa pepe' kwa wale ambao hawawezi kupata vifaa, au wanaotaka kujifunza zaidi kabla ya kuamua kuvinunua.

> 💁 Huhitaji kununua vifaa vyovyote vya IoT ili kukamilisha kazi. Unaweza kufanya kila kitu kwa kutumia vifaa pepe vya IoT.

Chaguo za vifaa halisi ni Arduino au Raspberry Pi. Kila jukwaa lina faida na hasara zake, na yote haya yanaelezwa katika mojawapo ya masomo ya mwanzo. Ikiwa bado hujaamua kuhusu jukwaa la vifaa, unaweza kupitia [somo la pili la mradi wa kwanza](./1-getting-started/lessons/2-deeper-dive/README.md) ili uamue ni jukwaa gani la vifaa unalotaka kujifunza zaidi.

Vifaa mahususi vilichaguliwa ili kupunguza ugumu wa masomo na kazi. Ingawa vifaa vingine vinaweza kufanya kazi, hatuwezi kuhakikisha kuwa kazi zote zitaweza kufanywa kwenye kifaa chako bila vifaa vya ziada. Kwa mfano, vifaa vingi vya Arduino havina WiFi, ambayo inahitajika ili kuunganisha kwenye wingu - terminal ya Wio ilichaguliwa kwa sababu ina WiFi iliyojengewa ndani.

Utahitaji pia vitu vichache visivyo vya kiufundi, kama vile udongo au mmea wa kwenye chungu, na matunda au mboga.

## Nunua vifaa

![Nembo ya Seeed studios](../../translated_images/sw/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios wamefanya wema mkubwa kwa kuweka vifaa vyote vinavyouzwa kama vifaa vilivyofungashwa kwa urahisi:

### Arduino - Wio Terminal

**[IoT kwa wanaoanza pamoja na Seeed na Microsoft - Kifaa cha kuanzia cha Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Kifaa cha vifaa vya Wio Terminal](../../translated_images/sw/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT kwa wanaoanza pamoja na Seeed na Microsoft - Kifaa cha kuanzia cha Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Kifaa cha vifaa vya Raspberry Pi Terminal](../../translated_images/sw/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Msimbo wote wa kifaa cha Arduino umeandikwa kwa C++. Ili kukamilisha kazi zote utahitaji yafuatayo:

### Vifaa vya Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Si lazima* - Kebo ya USB-C au adapta ya USB-A kwenda USB-C. Wio Terminal ina mlango wa USB-C na huja na kebo ya USB-C kwenda USB-A. Ikiwa kompyuta yako ya PC au Mac ina milango ya USB-C pekee, utahitaji kebo ya USB-C au adapta ya USB-A kwenda USB-C.

### Vihisi na viamilishi mahususi vya Arduino

Hivi vinahitajika mahususi kwa kutumia kifaa cha Arduino cha Wio Terminal, na havihusiani na matumizi ya Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Waya za kuunganisha kwenye ubao wa majaribio](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Vipokea sauti au spika nyingine yenye tundu la 3.5mm, au spika ya JST kama vile:
  * [Spika ya mono iliyofungwa - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Kadi ya microSD ya GB 16 au chini, pamoja na kiunganishi cha kutumia kadi ya SD na kompyuta yako ikiwa haina kilichojengewa ndani. **KUMBUKA** - Wio Terminal inatumia kadi za SD zenye ukubwa wa hadi GB 16 pekee; haitumii zenye uwezo mkubwa zaidi.

## Raspberry Pi

Msimbo wote wa kifaa cha Raspberry Pi umeandikwa kwa Python. Ili kukamilisha kazi zote utahitaji yafuatayo:

### Vifaa vya Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Matoleo kuanzia Pi 2B na kuendelea yanapaswa kufanya kazi na kazi za masomo haya. Ikiwa unapanga kutumia VS Code moja kwa moja kwenye Pi, unahitaji Pi 4 yenye RAM ya GB 2 au zaidi. Ikiwa utaifikia Pi ukiwa mbali, Pi 2B yoyote au ya toleo la juu zaidi itafanya kazi.
* Kadi ya microSD (Unaweza kupata vifaa vya Raspberry Pi vinavyokuja na kadi ya microSD), pamoja na kiunganishi cha kutumia kadi ya SD na kompyuta yako ikiwa haina kilichojengewa ndani.
* Chanzo cha umeme cha USB (Unaweza kupata vifaa vya Raspberry Pi 4 vinavyokuja na chanzo cha umeme). Ikiwa unatumia Raspberry Pi 4, unahitaji chanzo cha umeme cha USB-C; vifaa vya awali vinahitaji chanzo cha umeme cha micro-USB.

### Vihisi na viamilishi mahususi vya Raspberry Pi

Hivi vinahitajika mahususi kwa kutumia Raspberry Pi, na havihusiani na matumizi ya kifaa cha Arduino.

* [Kofia ya msingi ya Grove Pi](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Moduli ya kamera ya Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Maikrofoni na spika:

  Tumia mojawapo ya vifuatavyo (au kifaa sawia):
  * Maikrofoni yoyote ya USB pamoja na spika yoyote ya USB, au spika yenye kebo ya tundu la 3.5mm, au tumia sauti ya HDMI ikiwa Raspberry Pi yako imeunganishwa kwenye skrini au televisheni yenye spika
  * Kifaa chochote cha sauti cha USB chenye maikrofoni iliyojengewa ndani
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) pamoja na
    * Vipokea sauti au spika nyingine yenye tundu la 3.5mm, au spika ya JST kama vile:
    * [Spika ya mono iliyofungwa - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Spika ya mkutano ya USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Kihisi cha mwanga cha Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Kitufe cha Grove](https://www.seeedstudio.com/Grove-Button.html)

## Vihisi na viamilishi

Vihisi na viamilishi vingi vinavyohitajika hutumiwa na njia za kujifunza za Arduino na Raspberry Pi:

* [LED ya Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Kihisi cha unyevunyevu na halijoto cha Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Kihisi cha unyevunyevu wa udongo cha Grove chenye uwezo wa kuhisi mabadiliko ya kapasitansi](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relay ya Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS ya Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Kihisi cha umbali cha Grove cha Time of flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Vifaa vya ziada vya hiari

Masomo kuhusu umwagiliaji wa kiotomatiki hutumia relay. Kama chaguo, unaweza kuunganisha relay hii kwenye pampu ya maji inayotumia USB kwa kutumia vifaa vilivyoorodheshwa hapa chini.

* [Pampu ya maji ya 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Kiunganishi cha USB](https://www.adafruit.com/product/3628)
* Mabomba ya silikoni
* Waya nyekundu na nyeusi
* Bisibisi ndogo yenye ncha bapa

## Vifaa pepe

Njia ya vifaa pepe itatoa viigaji vya vihisi na viamilishi, vilivyotekelezwa kwa Python. Kulingana na upatikanaji wa vifaa vyako, unaweza kuendesha hivi kwenye kifaa chako cha kawaida cha kuendeleza programu, kama vile Mac au PC, au kuviendesha kwenye Raspberry Pi na kuiga vifaa ambavyo huna pekee. Kwa mfano, ikiwa una kamera ya Raspberry Pi lakini huna vihisi vya Grove, utaweza kuendesha msimbo wa kifaa pepe kwenye Pi yako na kuiga vihisi vya Grove, huku ukitumia kamera halisi.

Vifaa pepe vitatumia mradi wa [CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Ili kukamilisha masomo haya utahitaji kuwa na kamera ya wavuti, maikrofoni na kifaa cha kutoa sauti kama vile spika au vipokea sauti. Vinaweza kuwa vimejengewa ndani au vya nje, na vinahitaji kusanidiwa ili vifanye kazi na mfumo wako wa uendeshaji na viweze kutumiwa na programu zote.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->