# Tukuyin ang halumigmig ng lupa

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-6.3e493b60eee85adc.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para sa mas malaking bersyon.

Itinuro ang araling ito bilang bahagi ng seryeng [IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) mula sa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Mga sensor ng halumigmig ng lupa at digital na agrikultura](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Pagsusulit bago ang leksiyon

[Pagsusulit bago ang leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Panimula

Sa nakaraang aralin, tiningnan natin ang pagsukat sa katangian ng kapaligiran at paggamit nito para mahulaan ang paglaki ng halaman. Makokontrol ang temperatura, pero magastos itong gawin dahil nangangailangan ito ng mga kontroladong kapaligiran. Ang pinakamadaling kontrolin na katangian ng kapaligiran para sa mga halaman ay tubig — isang bagay na kinokontrol araw-araw, mula sa malalaking sistema ng irigasyon hanggang sa maliliit na batang nagdidilig ng kanilang mga halamanan gamit ang pandilig.

![Isang batang nagdidilig ng halamanan](../../../../../translated_images/tl/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Sa araling ito, matututuhan mo ang tungkol sa pagsukat ng halumigmig ng lupa, at sa susunod na aralin, matututuhan mo kung paano kontrolin ang isang awtomatikong sistema ng pagdidilig. Ipinapakilala ng araling ito ang ikatlong sensor. Gumamit ka na ng sensor ng liwanag at sensor ng temperatura, kaya sa araling ito, matututuhan mo rin ang iba pa tungkol sa pakikipag-ugnayan ng mga sensor at actuator sa mga IoT device upang higit na maunawaan kung paano makapagpapadala ng data ang sensor ng halumigmig ng lupa sa isang IoT device.

Tatalakayin natin sa araling ito ang:

* [Halumigmig ng lupa](#soil-moisture)
* [Kung paano nakikipag-ugnayan ang mga sensor sa mga IoT device](#how-sensors-communicate-with-iot-devices)
* [Sukatin ang mga antas ng halumigmig sa lupa](#measure-the-moisture-levels-in-soil)
* [Pag-calibrate ng sensor](#sensor-calibration)

## Halumigmig ng lupa

Kailangan ng mga halaman ng tubig para lumaki. Sinisipsip nila ang tubig sa buong halaman, at karamihan dito ay sinisipsip ng sistema ng mga ugat. Ginagamit ng halaman ang tubig para sa tatlong bagay:

* [Potosintesis](https://wikipedia.org/wiki/Photosynthesis) - nagdudulot ang mga halaman ng reaksiyong kemikal gamit ang tubig, carbon dioxide at liwanag upang makagawa ng mga carbohydrate at oxygen.
* [Transpirasyon](https://wikipedia.org/wiki/Transpiration) - gumagamit ng tubig ang mga halaman para sa pagsasabog ng carbon dioxide mula sa hangin papasok sa halaman sa pamamagitan ng mga butas sa mga dahon. Dinadala rin ng prosesong ito ang mga sustansiya sa buong halaman, at pinapalamig nito ang halaman, gaya ng pagpapawis ng mga tao.
* Estruktura - kailangan din ng mga halaman ang tubig para mapanatili ang kanilang estruktura — 90% silang tubig (kumpara sa mga tao na 60% lamang), at pinananatiling matigas ng tubig na ito ang mga selula. Kung walang sapat na tubig ang halaman, malalanta ito at kalaunan ay mamamatay.

![Sinisipsip ang tubig sa pamamagitan ng mga ugat ng halaman at ipinapamahagi sa buong halaman; ginagamit ito sa potosintesis at sa estruktura ng halaman](../../../../../translated_images/tl/transpiration.b735aa34e4372e65.webp)

✅ Magsaliksik: gaano karaming tubig ang nawawala dahil sa transpirasyon?

Kumukuha ang sistema ng mga ugat ng tubig mula sa halumigmig ng lupang tinutubuan ng halaman. Kung kulang ang tubig sa lupa, hindi makakasipsip ng sapat ang halaman para lumaki; kung sobra naman ang tubig, hindi makakasipsip ng sapat na oxygen ang mga ugat para gumana. Dahil dito, namamatay ang mga ugat at hindi nakakakuha ng sapat na sustansiya ang halaman para mabuhay.

Para makamit ng magsasaka ang pinakamainam na paglaki ng halaman, hindi dapat masyadong basa o masyadong tuyo ang lupa. Makakatulong dito ang mga IoT device sa pamamagitan ng pagsukat sa halumigmig ng lupa, kaya madidiligan lamang ito ng magsasaka kapag kinakailangan.

### Mga paraan ng pagsukat sa halumigmig ng lupa

May iba't ibang uri ng sensor na magagamit mo para sukatin ang halumigmig ng lupa:

* Resistibo - may 2 probe ang resistibong sensor na ipinapasok sa lupa. Nagpapadala ng kuryente sa isang probe, at tinatanggap naman ito ng isa pa. Pagkatapos, sinusukat ng sensor ang resistansiya ng lupa — sinusukat nito kung gaano kalaki ang ibinaba ng kuryente sa ikalawang probe. Mahusay na konduktor ng kuryente ang tubig, kaya habang mas mataas ang nilalamang tubig ng lupa, mas mababa ang resistansiya.

    ![Isang resistibong sensor ng halumigmig ng lupa](../../../../../translated_images/tl/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Makakagawa ka ng resistibong sensor ng halumigmig ng lupa gamit ang dalawang piraso ng metal, gaya ng mga pako, na may ilang sentimetrong pagitan, at susukatin ang resistansiya sa pagitan ng mga ito gamit ang multimeter.

* Kapasitibo - sinusukat ng kapasitibong sensor ng halumigmig ang dami ng kargang elektrikal na maiimbak sa pagitan ng positibo at negatibong plato, o [kapasitansiya](https://wikipedia.org/wiki/Capacitance). Nagbabago ang kapasitansiya ng lupa habang nagbabago ang antas ng halumigmig, at maaari itong gawing boltahe na masusukat ng IoT device. Habang mas basa ang lupa, mas mababa ang boltahe na lumalabas.

    ![Isang kapasitibong sensor ng halumigmig ng lupa](../../../../../translated_images/tl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Parehong analog sensor ang mga ito, na nagbabalik ng boltahe upang ipahiwatig ang halumigmig ng lupa. Kung gayon, paano nakararating ang boltahe na ito sa iyong code? Bago magpatuloy sa mga sensor na ito, talakayin muna natin kung paano nakikipag-ugnayan ang mga sensor at actuator sa mga IoT device.

## Kung paano nakikipag-ugnayan ang mga sensor sa mga IoT device

Sa ngayon, natutuhan mo na ang tungkol sa ilang sensor at actuator sa mga araling ito, at nakikipag-ugnayan ang mga ito sa iyong IoT dev kit kung ginagawa mo ang mga laboratoryo tungkol sa pisikal na hardware. Pero paano gumagana ang komunikasyong ito? Paano nagiging numerong magagamit mo sa code ang pagsukat ng resistansiya mula sa sensor ng halumigmig ng lupa?

Para makipag-ugnayan sa karamihan ng mga sensor at actuator, kailangan mo ng hardware at protocol ng komunikasyon — isang malinaw na tinukoy na paraan ng pagpapadala at pagtanggap ng data. Halimbawa, isaalang-alang ang isang kapasitibong sensor ng halumigmig ng lupa:

* Paano ikinokonekta ang sensor na ito sa IoT device?
* Kung nagsusukat ito ng boltahe na analog signal, kakailanganin nito ng ADC para makagawa ng digital na representasyon ng halaga, at ipapadala ang halagang ito bilang salit-salitang boltahe upang maipadala ang mga 0 at 1 — pero gaano katagal ipinapadala ang bawat bit?
* Kung digital na halaga ang ibinabalik ng sensor, magiging sunod-sunod na 0 at 1 ito. Muli, gaano katagal ipinapadala ang bawat bit?
* Kung mataas ang boltahe nang 0.1s, iisang 1 bit ba ito, o 2 magkasunod na 1 bit, o 10?
* Saan nagsisimula ang numero? Ang `00001101` ba ay 25, o ang unang 5 bit ba ang dulo ng nakaraang halaga?

Nagbibigay ang hardware ng pisikal na koneksiyon kung saan ipinapadala ang data, tinitiyak naman ng iba't ibang protocol ng komunikasyon na naipapadala o natatanggap nang tama ang data upang mabigyang-kahulugan ito.

### Mga pin na General Purpose Input Output (GPIO)

Pangkat ng mga pin ang GPIO na magagamit mo para ikonekta ang hardware sa iyong IoT device, at madalas na mayroon nito ang mga IoT developer kit gaya ng Raspberry Pi o Wio Terminal. Magagamit mo ang iba't ibang protocol ng komunikasyong tinatalakay sa seksiyong ito sa pamamagitan ng mga GPIO pin. Nagbibigay ng boltahe ang ilang GPIO pin, karaniwang 3.3V o 5V, nakakonekta sa ground ang ilang pin, at maaaring itakda sa pamamagitan ng program ang iba pa para magpadala ng boltahe (output) o tumanggap ng boltahe (input).

> 💁 Kailangang ikonekta ng elektrikal na sirkito ang boltahe sa ground sa pamamagitan ng anumang sirkitong ginagamit mo. Maaari mong isipin ang boltahe bilang positibong (+ve) terminal ng baterya at ang ground bilang negatibong (-ve) terminal.

Magagamit mo nang direkta ang mga GPIO pin kasama ng ilang digital sensor at actuator kapag mga halagang on o off lamang ang mahalaga sa iyo — tinatawag na high ang on at low ang off. Narito ang ilang halimbawa:

* Button. Maaari kang magkabit ng button sa pagitan ng 5V pin at pin na nakatakda bilang input. Kapag pinindot mo ang button, isinasara nito ang sirkito sa pagitan ng 5V pin at ng input pin sa pamamagitan ng button. Mula sa code, mababasa mo ang boltahe sa input pin; kung high ito (5V), nakapindot ang button, at kung low ito (0v), hindi nakapindot ang button. Tandaan na hindi ang mismong boltahe ang binabasa; sa halip, nakakakuha ka ng digital signal na 1 o 0 batay sa kung lampas sa itinakdang hangganan ang boltahe o hindi.

    ![Tumatanggap ang isang button ng 5 volts. Kapag hindi ito pinindot, 0 volts o 0 ang ibinabalik nito; kapag pinindot, 5 volts o 1 ang ibinabalik nito](../../../../../translated_images/tl/button-with-digital.3749edea8eb885af.webp)

* LED. Maaari kang magkabit ng LED sa pagitan ng output pin at ground pin (gamit ang resistor, kung hindi ay masusunog ang LED). Mula sa code, maitatakda mo sa high ang output pin at magpapadala ito ng 3.3V, na bubuo ng sirkito mula sa 3.3V pin, papunta sa LED, at hanggang sa ground pin. Paiilawin nito ang LED.

    ![Pinadadalhan ng signal na 0 (3.3V) ang isang LED kaya umiilaw ito. Kapag pinadalhan ito ng 0 (0v), hindi ito iilaw.](../../../../../translated_images/tl/led-digital-control.13b9be14077ea49f.webp)

Para sa mas masasalimuot na sensor, magagamit mo ang mga GPIO pin para direktang magpadala at tumanggap ng digital na data mula sa mga digital sensor at actuator, o sa pamamagitan ng mga controller board na may ADC at DAC para makipag-ugnayan sa mga analog sensor at actuator.

> 💁 Kung Raspberry Pi ang ginagamit mo para sa mga laboratoryong ito, may hardware ang Grove Base Hat para gawing digital ang mga analog signal ng sensor at ipadala ang mga ito sa pamamagitan ng GPIO.

✅ Kung mayroon kang IoT device na may mga GPIO pin, hanapin ang mga pin na ito at humanap ng diagram na nagpapakita kung aling mga pin ang para sa boltahe, ground o maaaring i-program.

### Mga analog pin

May mga analog pin ang ilang device, gaya ng mga Arduino device. Katulad ito ng mga GPIO pin, pero sa halip na digital signal lamang ang suportahan, mayroon itong ADC para gawing numerikal na halaga ang mga saklaw ng boltahe. Karaniwang may 10-bit na resolusyon ang ADC, ibig sabihin, ginagawa nitong halagang 0-1,023 ang mga boltahe.

Halimbawa, sa 3.3V na board, kung 3.3V ang ibinalik ng sensor, magiging 1,023 ang ibinalik na halaga. Kung 1.65v naman ang ibinalik na boltahe, magiging 511 ang ibinalik na halaga.

![Nagpadala ng 3.3V ang isang sensor ng halumigmig ng lupa at nagbalik ito ng 1.65v, o reading na 511](../../../../../translated_images/tl/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Sa nightlight - lesson 3, nagbalik ang sensor ng liwanag ng halagang mula 0-1,023. Kung Wio Terminal ang ginagamit mo, nakakonekta ang sensor sa isang analog pin. Kung Raspberry Pi naman ang ginagamit mo, nakakonekta ang sensor sa isang analog pin sa base hat na may pinagsamang ADC para makipag-ugnayan sa pamamagitan ng mga GPIO pin. Itinakda ang virtual device na magpadala ng halagang mula 0-1,023 bilang pagtulad sa isang analog pin.

Nakadepende sa mga boltahe ang mga sensor ng halumigmig ng lupa, kaya gagamit ang mga ito ng analog pin at magbibigay ng mga halagang mula 0-1,023.

### Inter Integrated Circuit  (I<sup>2</sup>C)

Ang I<sup>2</sup>C, na binibigkas na *I-squared-C*, ay isang protocol na may maraming controller at maraming peripheral. Maaaring magsilbing controller o peripheral ang anumang nakakonektang device na nakikipag-ugnayan sa I<sup>2</sup>C bus (ang tawag sa sistema ng komunikasyong naglilipat ng data). Ipinapadala ang data bilang mga packet na may address, at naglalaman ang bawat packet ng address ng nakakonektang device na para rito.

> 💁 Dating tinatawag na master/slave ang modelong ito, pero inaalis na ang terminolohiyang ito dahil sa kaugnayan nito sa pang-aalipin. [Pinagtibay ng Open Source Hardware Association ang controller/peripheral](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), pero maaari ka pa ring makakita ng pagtukoy sa dating terminolohiya.

May address ang mga device na ginagamit kapag kumokonekta ang mga ito sa I<sup>2</sup>C bus, at karaniwang nakapirmi na ang address sa device. Halimbawa, pare-pareho ang address ng bawat uri ng Grove sensor mula sa Seeed, kaya iisa ang address ng lahat ng sensor ng liwanag, at iisa rin ang address ng lahat ng button na naiiba sa address ng mga sensor ng liwanag. May mga paraan ang ilang device para baguhin ang address, gaya ng pagbabago sa mga setting ng jumper o paghihinang sa mga pin nang magkakadikit.

Binubuo ang bus ng I<sup>2</sup>C ng 2 pangunahing kawad, kasama ang 2 kawad para sa kuryente:

| Kawad | Pangalan | Paglalarawan |
| ---- | --------- | ----------- |
| SDA | Serial Data | Para sa pagpapadala ng data sa pagitan ng mga device ang kawad na ito. |
| SCL | Serial Clock | Nagpapadala ang kawad na ito ng signal ng orasan sa bilis na itinakda ng controller. |
| VCC | Voltage common collector | Suplay ng kuryente para sa mga device. Ikinokonekta ito sa mga kawad na SDA at SCL para magbigay ng kuryente sa mga ito sa pamamagitan ng pull-up resistor na pinapatay ang signal kapag walang device na nagsisilbing controller. |
| GND | Ground | Nagbibigay ito ng iisang ground para sa elektrikal na sirkito. |

![I2C bus na may 3 device na nakakonekta sa mga kawad na SDA at SCL at gumagamit ng iisang kawad na ground](../../../../../translated_images/tl/i2c.83da845dde02256b.webp)

Para magpadala ng data, maglalabas ang isang device ng kondisyong start para ipakitang handa na itong magpadala ng data. Pagkatapos, ito ang magiging controller. Ipapadala ng controller ang address ng device na gusto nitong kausapin, pati kung gusto nitong magbasa o magsulat ng data. Pagkatapos maipadala ang data, magpapadala ang controller ng kondisyong stop para ipakitang tapos na ito. Pagkatapos nito, maaaring maging controller ang isa pang device at magpadala o tumanggap ng data.

May mga limitasyon sa bilis ang I<sup>2</sup>C, na may 3 magkakaibang mode na gumagana sa mga nakapirming bilis. Pinakamabilis ang High Speed mode, na may pinakamataas na bilis na 3.4Mbps (megabit kada segundo), bagama't napakakaunting device ang sumusuporta sa bilis na iyon. Halimbawa, hanggang fast mode na 400Kbps (kilobit kada segundo) lamang ang kaya ng Raspberry Pi. Gumagana ang Standard mode sa 100Kbps.

> 💁 Kung gumagamit ka ng Raspberry Pi na may Grove Base hat bilang IoT hardware mo, makakakita ka ng ilang I<sup>2</sup>C socket sa board na magagamit mo para makipag-ugnayan sa mga I<sup>2</sup>C sensor. Gumagamit din ng I<sup>2</sup>C na may ADC ang mga analog Grove sensor para magpadala ng mga analog value bilang digital data, kaya ginaya ng light sensor na ginamit mo ang isang analog pin, kung saan ipinadala ang value sa I<sup>2</sup>C dahil digital pin lang ang sinusuportahan ng Raspberry Pi.

### Universal asynchronous receiver-transmitter (UART)

May pisikal na circuitry ang UART na nagpapahintulot sa dalawang device na makipag-ugnayan. May 2 communication pin ang bawat device - transmit (Tx) at receive (Rx), kung saan nakakonekta ang Tx pin ng unang device sa Rx pin ng ikalawang device, at nakakonekta naman ang Tx pin ng ikalawang device sa Rx pin ng una. Nagbibigay-daan ito sa pagpapadala ng data sa parehong direksyon.

* Nagpapadala ng data ang Device 1 mula sa Tx pin nito, at tinatanggap ito ng device 2 sa Rx pin nito
* Tumatanggap ang Device 1 ng data sa Rx pin nito na ipinapadala naman ng device 2 mula sa Tx pin nito

![UART kung saan nakakonekta ang Tx pin ng isang chip sa Rx pin ng isa pa, at gayundin pabalik](../../../../../translated_images/tl/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Ipinapadala ang data nang tig-isang bit, at tinatawag itong *serial* communication. May *serial port* ang karamihan sa mga operating system at microcontroller, ibig sabihin, mga koneksyong nakakapagpadala at nakakatanggap ng serial data na magagamit ng code mo.

May [baud rate](https://wikipedia.org/wiki/Symbol_rate) (kilala rin bilang Symbol rate) ang mga UART device, na siyang bilis ng pagpapadala at pagtanggap ng data sa bits per second. Karaniwang baud rate ang 9,600, na nangangahulugang 9,600 bit (0 at 1) ng data ang ipinapadala bawat segundo.

Gumagamit ang UART ng start at stop bit - ibig sabihin, nagpapadala ito ng start bit para ipahiwatig na magpapadala na ito ng isang byte (8 bit) ng data, at pagkatapos ay ng stop bit kapag naipadala na nito ang 8 bit.

Nakadepende sa hardware ang bilis ng UART, pero kahit ang pinakamabilis na mga implementasyon ay hindi lalampas sa 6.5 Mbps (megabits per second, o milyun-milyong bit, 0 o 1, na ipinapadala bawat segundo).

Magagamit mo ang UART sa mga GPIO pin - maaari mong itakda ang isang pin bilang Tx at ang isa pa bilang Rx, pagkatapos ay ikonekta ang mga ito sa isa pang device.

> 💁 Kung gumagamit ka ng Raspberry Pi na may Grove Base hat bilang IoT hardware mo, makakakita ka ng UART socket sa board na magagamit mo para makipag-ugnayan sa mga sensor na gumagamit ng UART protocol.

### Serial Peripheral Interface (SPI)

Dinisenyo ang SPI para sa pakikipag-ugnayan sa maiikling distansya, gaya ng paggamit ng microcontroller para makipag-usap sa isang storage device tulad ng flash memory. Nakabatay ito sa modelo ng controller/peripheral kung saan nakikipag-ugnayan ang iisang controller (karaniwan ay ang processor ng IoT device) sa maraming peripheral. Kinokontrol ng controller ang lahat sa pamamagitan ng pagpili ng peripheral at pagpapadala o paghiling ng data.

> 💁 Tulad ng I<sup>2</sup>C, kamakailan lang pinalitan ang mga terminong controller at peripheral, kaya maaaring makita mo pa ring ginagamit ang mga lumang termino.

Gumagamit ang mga SPI controller ng 3 wire, kasama ang 1 karagdagang wire para sa bawat peripheral. Gumagamit naman ang mga peripheral ng 4 na wire. Ang mga wire na ito ay:

| Wire | Pangalan | Paglalarawan |
| ---- | --------- | ----------- |
| COPI | Controller Output, Peripheral Input | Para sa pagpapadala ng data mula sa controller papunta sa peripheral ang wire na ito. |
| CIPO | Controller Input, peripheral Output | Para sa pagpapadala ng data mula sa peripheral papunta sa controller ang wire na ito. |
| SCLK | Serial Clock | Nagpapadala ang wire na ito ng clock signal sa bilis na itinakda ng controller. |
| CS   | Chip Select | Maraming wire ang controller, tig-isa para sa bawat peripheral, at nakakonekta ang bawat wire sa CS wire ng katumbas na peripheral. |

![SPI na may isang controller at dalawang peripheral](../../../../../translated_images/tl/spi.297431d6f98b386b.webp)

Ginagamit ang CS wire para isa-isang i-activate ang mga peripheral, habang nakikipag-ugnayan sa pamamagitan ng mga COPI at CIPO wire. Kapag kailangang magpalit ng peripheral ang controller, dini-deactivate nito ang CS wire na nakakonekta sa kasalukuyang aktibong peripheral, at pagkatapos ay ina-activate ang wire na nakakonekta sa peripheral na susunod nitong gustong kausapin.

*Full-duplex* ang SPI, ibig sabihin, maaaring magpadala at tumanggap ng data nang sabay ang controller mula sa iisang peripheral gamit ang mga COPI at CIPO wire. Gumagamit ang SPI ng clock signal sa SCLK wire para manatiling naka-sync ang mga device, kaya hindi nito kailangan ng start at stop bit, di-gaya ng direktang pagpapadala sa UART.

Walang nakatakdang limitasyon sa bilis ng SPI, at kadalasang kayang magpadala ng mga implementasyon nito ng ilang megabyte ng data bawat segundo.

Madalas na sinusuportahan ng mga IoT developer kit ang SPI sa ilan sa mga GPIO pin. Halimbawa, sa Raspberry Pi, magagamit mo ang GPIO pin 19, 21, 23, 24 at 26 para sa SPI.

### Wireless

Nakikipag-ugnayan ang ilang sensor gamit ang mga karaniwang wireless protocol, gaya ng Bluetooth (pangunahing Bluetooth Low Energy, o BLE), LoRaWAN (isang protocol sa networking na **ma**habang **ab**ot at mababa ang konsumo ng kuryente), o WiFi. Nagbibigay-daan ang mga ito sa mga remote sensor na hindi pisikal na nakakonekta sa isang IoT device.

Isang halimbawa nito ang mga komersyal na sensor ng kahalumigmigan ng lupa. Sinusukat ng mga ito ang kahalumigmigan ng lupa sa isang bukid, at pagkatapos ay ipinapadala ang data sa pamamagitan ng LoRaWan papunta sa isang hub device, na magpoproseso sa data o magpapadala nito sa Internet. Nagbibigay-daan ito para malayo ang sensor sa IoT device na namamahala sa data, na nagpapababa sa konsumo ng kuryente at sa pangangailangan para sa malalaking WiFi network o mahahabang cable.

Sikat ang BLE para sa mga advanced na sensor gaya ng mga fitness tracker na isinusuot sa pulsuhan. Pinagsasama ng mga ito ang maraming sensor at ipinapadala ang data ng sensor sa isang IoT device, gaya ng telepono mo, sa pamamagitan ng BLE.

✅ Mayroon ka bang mga Bluetooth sensor sa katawan mo, sa bahay o sa paaralan? Maaaring kabilang dito ang mga sensor ng temperatura, occupancy sensor, tracker ng mga device at fitness device.

Isang sikat na paraan para magkakonekta ang mga komersyal na device ay Zigbee. Gumagamit ang Zigbee ng WiFi para bumuo ng mga mesh network sa pagitan ng mga device, kung saan kumokonekta ang bawat device sa pinakamaraming kalapit na device hangga't maaari, kaya maraming koneksyon ang nabubuo na parang sapot ng gagamba. Kapag gustong magpadala ng mensahe sa Internet ng isang device, maaari itong ipadala sa pinakamalapit na mga device, na magpapasa naman nito sa iba pang kalapit na device, at magpapatuloy ito hanggang makarating sa isang coordinator at maipadala sa Internet.

> 🐝 Tumutukoy ang pangalang Zigbee sa waggle dance ng mga bubuyog pagkabalik ng mga ito sa bahay-pukyutan.

## Sukatin ang antas ng kahalumigmigan ng lupa

Masusukat mo ang antas ng kahalumigmigan ng lupa gamit ang soil moisture sensor, isang IoT device, at isang halamang pambahay o kalapit na bahagi ng lupa.

### Gawain - sukatin ang kahalumigmigan ng lupa

Sundin ang angkop na gabay para sukatin ang kahalumigmigan ng lupa gamit ang IoT device mo:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Single-board computer - Raspberry Pi](pi-soil-moisture.md)
* [Single-board computer - Virtual device](virtual-device-soil-moisture.md)

## Pag-calibrate ng sensor

Umaasa ang mga sensor sa pagsukat ng mga katangiang elektrikal gaya ng resistansiya o kapasidad.

> 🎓 Ang resistansiya, na sinusukat sa ohm (Ω), ay kung gaano kalaki ang pagsalungat sa daloy ng kuryenteng dumaraan sa isang bagay. Kapag nilagyan ng boltahe ang isang materyal, nakadepende sa resistansiya ng materyal ang dami ng kuryenteng dumadaloy dito. Magbasa pa tungkol dito sa [pahina ng electrical resistance sa Wikipedia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Ang kapasidad, na sinusukat sa farad (F), ay ang kakayahan ng isang component o circuit na magtipon at mag-imbak ng enerhiyang elektrikal. Magbasa pa tungkol sa kapasidad sa [pahina ng capacitance sa Wikipedia](https://wikipedia.org/wiki/Capacitance).

Hindi laging kapaki-pakinabang ang mga sukat na ito - isipin ang isang temperature sensor na nagbibigay ng sukat na 22.5KΩ! Sa halip, kailangang i-convert ang nasukat na value sa kapaki-pakinabang na yunit sa pamamagitan ng pag-calibrate - ibig sabihin, pagtutugma sa mga nasukat na value at sa nasukat na dami upang ma-convert sa tamang yunit ang mga bagong sukat.

May mga sensor na naka-calibrate na bago pa gamitin. Halimbawa, naka-calibrate na ang temperature sensor na ginamit mo sa nakaraang aralin kaya nakapagbibigay ito ng sukat ng temperatura sa °C. Sa pabrika, ilalantad sa iba't ibang kilalang temperatura ang unang sensor na ginawa at susukatin ang resistansiya nito. Gagamitin ito para bumuo ng kalkulasyong makakapag-convert mula sa nasukat na value sa Ω (yunit ng resistansiya) tungo sa °C.

> 💁 Ang pormula para kalkulahin ang resistansiya mula sa temperatura ay tinatawag na [Steinhart–Hart equation](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Pag-calibrate ng soil moisture sensor

Sinusukat ang kahalumigmigan ng lupa gamit ang gravimetric o volumetric water content.

* Ang gravimetric ay ang bigat ng tubig sa isang yunit ng timbang ng lupa, na sinusukat bilang bilang ng kilo ng tubig kada kilo ng tuyong lupa
* Ang volumetric ay ang dami ng tubig sa isang yunit ng bolyum ng lupa, na sinusukat bilang bilang ng metro kubiko ng tubig kada metro kubiko ng tuyong lupa

> 🇺🇸 Para sa mga Amerikano, dahil pare-pareho ang mga yunit, maaari itong sukatin sa libra sa halip na kilo o kubikong talampakan sa halip na metro kubiko.

Sinusukat ng mga soil moisture sensor ang electrical resistance o capacitance - hindi lang ito nag-iiba batay sa kahalumigmigan ng lupa, kundi pati sa uri ng lupa dahil maaaring baguhin ng mga sangkap ng lupa ang mga katangiang elektrikal nito. Pinakamainam kung naka-calibrate ang mga sensor - ibig sabihin, kumukuha ng mga reading mula sa sensor at ikinukumpara ang mga ito sa mga sukat na nakuha gamit ang mas siyentipikong pamamaraan. Halimbawa, maaaring kalkulahin ng laboratoryo ang gravimetric soil moisture gamit ang mga sample mula sa isang partikular na bukid na kinukuha nang ilang beses sa isang taon, at gamitin ang mga numerong ito para i-calibrate ang sensor, upang maitugma ang reading ng sensor sa gravimetric soil moisture.

![Isang graph ng boltahe kumpara sa nilalamang kahalumigmigan ng lupa](../../../../../translated_images/tl/soil-moisture-to-voltage.df86d80cda158700.webp)

Ipinapakita ng graph sa itaas kung paano i-calibrate ang isang sensor . Kinukuha ang boltahe mula sa sample ng lupa na susukatin naman sa laboratoryo sa pamamagitan ng paghahambing sa bigat nito kapag basa at kapag tuyo (sinusukat ang bigat kapag basa, pagkatapos ay pinatutuyo sa oven at sinusukat kapag tuyo). Kapag nakakuha na ng ilang reading, maaari itong i-plot sa graph at maglagay ng linyang babagay sa mga punto. Pagkatapos, magagamit ang linyang ito para i-convert ang mga reading ng soil moisture sensor na nakukuha ng IoT device tungo sa aktuwal na mga sukat ng kahalumigmigan ng lupa.

💁 Para sa mga resistive soil moisture sensor, tumataas ang boltahe habang tumataas ang kahalumigmigan ng lupa. Para naman sa mga capacitive soil moisture sensor, bumababa ang boltahe habang tumataas ang kahalumigmigan ng lupa, kaya pababa ang dalisdis ng mga graph para sa mga ito, hindi pataas.

![Isang halaga ng kahalumigmigan ng lupa na tinukoy mula sa graph sa pamamagitan ng interpolation](../../../../../translated_images/tl/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Ipinapakita ng graph sa itaas ang reading ng boltahe mula sa isang soil moisture sensor. Sa pamamagitan ng pagsunod dito hanggang sa linya sa graph, makakalkula ang aktuwal na kahalumigmigan ng lupa.

Sa paraang ito, ilang sukat lang mula sa laboratoryo ang kailangang kunin ng magsasaka para sa isang bukid, at pagkatapos ay maaari na siyang gumamit ng mga IoT device para sukatin ang kahalumigmigan ng lupa - na lubhang nagpapabilis sa pagkuha ng mga sukat.

---

## 🚀 Hamon

Maraming pagkakaiba ang resistive at capacitive soil moisture sensor. Ano ang mga pagkakaibang ito, at aling uri (kung mayroon man) ang pinakamainam gamitin ng isang magsasaka? Nagbabago ba ang sagot dito sa pagitan ng mga umuunlad at maunlad na bansa?

## Pagsusulit pagkatapos ng aralin

[Pagsusulit pagkatapos ng aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Pagrepaso at sariling pag-aaral

Magbasa pa tungkol sa hardware at mga protocol na ginagamit ng mga sensor at actuator:

* [Pahina ng GPIO sa Wikipedia](https://wikipedia.org/wiki/General-purpose_input/output)
* [Pahina ng UART sa Wikipedia](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Pahina ng SPI sa Wikipedia](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Pahina ng I<sup>2</sup>C sa Wikipedia](https://wikipedia.org/wiki/I²C)
* [Pahina ng Zigbee sa Wikipedia](https://wikipedia.org/wiki/Zigbee)

## Takdang-aralin

[I-calibrate ang sensor mo](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->