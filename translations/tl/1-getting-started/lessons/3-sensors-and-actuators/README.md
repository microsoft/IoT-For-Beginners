# Makipag-ugnayan sa pisikal na mundo gamit ang mga sensor at actuator

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para sa mas malaking bersyon.

Itinuro ang araling ito bilang bahagi ng seryeng [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) mula sa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Itinuro ang aralin sa 2 video—isang 1 oras na aralin at isang 1 oras na sesyon sa opisina na mas malalim na tumalakay sa ilang bahagi ng aralin at sumagot sa mga tanong.

[![Aralin 3: Makipag-ugnayan sa Pisikal na Mundo gamit ang mga Sensor at Actuator](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Aralin 3: Makipag-ugnayan sa Pisikal na Mundo gamit ang mga Sensor at Actuator - Mga oras ng konsultasyon](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 I-click ang mga larawan sa itaas para panoorin ang mga video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Panimula

Ipinapakilala sa araling ito ang dalawang mahahalagang konsepto para sa iyong IoT device—mga sensor at actuator. Gagamit ka rin mismo ng dalawang ito: magdaragdag ka ng light sensor sa iyong IoT project, at pagkatapos ay LED na kinokontrol ng mga antas ng liwanag, para makabuo ng ilaw-panggabi.

Tatalakayin sa araling ito ang:

* [Ano ang mga sensor?](#what-are-sensors)
* [Gumamit ng sensor](#use-a-sensor)
* [Mga uri ng sensor](#sensor-types)
* [Ano ang mga actuator?](#what-are-actuators)
* [Gumamit ng actuator](#use-an-actuator)
* [Mga uri ng actuator](#actuator-types)

## Ano ang mga sensor?

Mga hardware device ang mga sensor na nakakaramdam sa pisikal na mundo—sinusukat nila ang isa o higit pang katangian sa paligid ng mga ito at ipinadadala ang impormasyon sa isang IoT device. Napakaraming uri ng sensor dahil maraming bagay ang masusukat, mula sa mga likas na katangian gaya ng temperatura ng hangin hanggang sa mga pisikal na interaksiyon gaya ng paggalaw.

Kabilang sa ilang karaniwang sensor ang:

* Mga sensor ng temperatura—sinusukat ng mga ito ang temperatura ng hangin o ng bagay na nakalubog sa mga ito. Para sa mga mahilig gumawa ng proyekto at developer, madalas na pinagsasama ang mga ito sa isang sensor kasama ng pagsukat ng presyon ng hangin at halumigmig.
* Mga button—nadidetect ng mga ito kapag pinindot ang mga ito.
* Mga light sensor—natutukoy ng mga ito ang antas ng liwanag at maaaring para sa mga partikular na kulay, UV light, IR light, o pangkalahatang nakikitang liwanag.
* Mga camera—nakakakuha ang mga ito ng biswal na representasyon ng mundo sa pamamagitan ng pagkuha ng litrato o pag-stream ng video.
* Mga accelerometer—natutukoy ng mga ito ang paggalaw sa maraming direksiyon.
* Mga mikropono—natutukoy ng mga ito ang tunog, alinman sa pangkalahatang antas ng tunog o tunog na nagmumula sa isang partikular na direksiyon.

✅ Magsaliksik. Anong mga sensor ang mayroon ang telepono mo?

Iisa ang katangian ng lahat ng sensor—ginagawa nilang electrical signal ang anumang nadarama ng mga ito, at nabibigyang-kahulugan ito ng isang IoT device. Depende sa sensor at sa protocol ng komunikasyong ginagamit para makipag-ugnayan sa IoT device kung paano bibigyang-kahulugan ang electrical signal na ito.

## Gumamit ng sensor

Sundin ang naaangkop na gabay sa ibaba para magdagdag ng sensor sa iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Single-board computer - Raspberry Pi](pi-sensor.md)
* [Single-board computer - Virtual device](virtual-device-sensor.md)

## Mga uri ng sensor

Analog o digital ang mga sensor.

### Mga analog sensor

Ilan sa mga pinakasimpleng sensor ay mga analog sensor. Tumatanggap ang mga sensor na ito ng boltahe mula sa IoT device, binabago ng mga bahagi ng sensor ang boltahe na ito, at sinusukat ang boltahe na ibinabalik ng sensor upang makuha ang halaga ng sensor.

> 🎓 Sukat ang boltahe kung gaano kalakas ang puwersang nagtutulak sa kuryente mula sa isang lugar papunta sa iba, gaya ng mula sa positibong terminal ng baterya papunta sa negatibong terminal. Halimbawa, 1.5V ang boltahe ng karaniwang AA na baterya (Ang V ang simbolo para sa volts) at kaya nitong itulak ang kuryente nang may lakas na 1.5V mula sa positibong terminal nito papunta sa negatibong terminal. Iba-iba ang boltahe na kailangan ng iba't ibang kagamitang de-kuryente para gumana; halimbawa, maaaring umilaw ang LED sa 2-3V, pero mangangailangan ng 240V ang 100W na bombilyang may filament. Magbasa pa tungkol sa boltahe sa [pahina ng Wikipedia tungkol sa boltahe](https://wikipedia.org/wiki/Voltage).

Isang halimbawa nito ang potentiometer. Isa itong dial na maaari mong ikutin sa pagitan ng dalawang posisyon, at sinusukat ng sensor ang pag-ikot nito.

![Isang potentiometer na nasa gitnang posisyon; pinadalhan ito ng 5 volts at nagbalik ito ng 3.8 volts](../../../../../translated_images/tl/potentiometer.35a348b9ce22f6ec.webp)

Magpapadala ang IoT device ng electrical signal na may boltahe, gaya ng 5 volts, papunta sa potentiometer (5V). Habang inaayos ang potentiometer, nagbabago ang boltahe na lumalabas sa kabilang panig nito. Isipin mong may label ang dial ng potentiometer na mula 0 hanggang [11](https://wikipedia.org/wiki/Up_to_eleven), gaya ng volume knob sa isang amplifier. Kapag nakatakda sa ganap na patay na posisyon ang potentiometer (0) ay 0V (0 volts) ang lalabas. Kapag nakatakda naman ito sa ganap na bukas na posisyon (11), 5V (5 volts) ang lalabas.

> 🎓 Pinasimple lamang ito; magbasa pa tungkol sa mga potentiometer at variable resistor sa [pahina ng Wikipedia tungkol sa potentiometer](https://wikipedia.org/wiki/Potentiometer).

Binabasa ng IoT device ang boltahe na lumalabas sa sensor, at maaari itong tumugon batay rito. Depende sa sensor kung di-tiyak na halaga ito o tumutugma sa isang pamantayang yunit. Halimbawa, ang analog temperature sensor na batay sa [thermistor](https://wikipedia.org/wiki/Thermistor) ay nagbabago ng resistansiya nito depende sa temperatura. Maaari namang kalkulahin sa code ang temperatura sa Kelvin mula sa boltahe ng output, at mula rito ay makuha ang katumbas nito sa °C o °F.

✅ Ano sa palagay mo ang mangyayari kung mas mataas ang boltahe na ibabalik ng sensor kaysa sa ipinadala (halimbawa, kung nagmula ito sa panlabas na power supply)? ⛔️ HUWAG itong subukan.

#### Pag-convert mula analog tungong digital

Digital ang mga IoT device—hindi gumagana ang mga ito sa mga analog na halaga, 0 at 1 lamang ang ginagamit ng mga ito. Nangangahulugan ito na kailangang gawing digital signal ang mga halaga mula sa analog sensor bago maproseso ang mga ito. Maraming IoT device ang may analog-to-digital converter (ADCs) para gawing digital na representasyon ng halaga ang mga analog input. Maaari ring gumana ang mga sensor kasama ng ADC sa pamamagitan ng connector board. Halimbawa, sa Seeed Grove ecosystem na may Raspberry Pi, ikinakabit ang mga analog sensor sa mga partikular na port sa isang 'hat' na nakapatong sa Pi at nakakonekta sa mga GPIO pin nito. May ADC ang hat na ito para gawing digital signal ang boltahe na maaaring ipadala palabas sa mga GPIO pin ng Pi.

Isipin mong nakakonekta sa IoT device na gumagamit ng 3.3V ang isang analog light sensor at nagbabalik ito ng halagang 1V. Walang kahulugan ang 1V na ito sa digital na mundo, kaya kailangang i-convert ito. Gagawing analog na halaga ang boltahe gamit ang iskala na nakadepende sa device at sensor. Halimbawa, naglalabas ng mga halagang 0 hanggang 1,023 ang Seeed Grove light sensor. Para sa sensor na ito na gumagana sa 3.3V, katumbas ng halagang 300 ang output na 1V. Hindi kayang hawakan ng IoT device ang 300 bilang analog na halaga, kaya iko-convert ang halaga sa `0000000100101100`, ang binary na representasyon ng 300 ng Grove hat. Ipoproseso ito pagkatapos ng IoT device.

✅ Kung hindi mo alam ang binary, magsaliksik nang kaunti para malaman kung paano kinakatawan ang mga numero gamit ang 0 at 1. Magandang panimula ang [aralin ng BBC Bitesize tungkol sa binary](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Karaniwang mga library na kasama ng mga sensor ang humahawak sa lahat ng ito mula sa pananaw ng pagko-code, kaya hindi mo kailangang ikaw mismo ang mag-asikaso sa conversion. Para sa Grove light sensor, gagamitin mo ang Python library at tatawagin ang `light` property, o gagamitin ang Arduino library at tatawagin ang `analogRead` para makuha ang halagang 300.

### Mga digital sensor

Gaya ng mga analog sensor, nadedetect ng mga digital sensor ang paligid sa pamamagitan ng mga pagbabago sa boltahe ng kuryente. Ang kaibahan, digital signal ang inilalabas ng mga ito, sa pamamagitan man ng pagsukat sa dalawang estado lamang o paggamit ng built-in na ADC. Lalong nagiging karaniwan ang mga digital sensor upang hindi na kailangang gumamit ng ADC sa connector board o sa mismong IoT device.

Ang pinakasimpleng digital sensor ay button o switch. Sensor ito na may dalawang estado: nakabukas o nakapatay.

![Pinadadalhan ng 5 volts ang isang button. Kapag hindi ito pinindot, nagbabalik ito ng 0 volts; kapag pinindot, nagbabalik ito ng 5 volts](../../../../../translated_images/tl/button.eadb560b77ac45e5.webp)

Direktang masusukat ng mga pin sa IoT device, gaya ng GPIO pin, ang signal na ito bilang 0 o 1. Kung kapareho ng ipinadalang boltahe ang boltahe na ibinalik, 1 ang halagang mababasa; kung hindi, 0 ang mababasa. Hindi kailangang i-convert ang signal dahil 1 o 0 lamang ang maaari nitong maging halaga.

> 💁 Hindi kailanman eksakto ang mga boltahe, lalo na dahil may kaunting resistansiya ang mga bahagi ng sensor, kaya karaniwang may tinatanggap na saklaw ng paglihis. Halimbawa, gumagana sa 3.3V ang mga GPIO pin ng Raspberry Pi, at binabasa bilang 1 ang ibinalik na signal na mas mataas sa 1.8V at bilang 0 ang mas mababa sa 1.8V.

* Pumapasok sa button ang 3.3V. Naka-off ang button kaya 0V ang lumalabas, na nagbibigay ng halagang 0
* Pumapasok sa button ang 3.3V. Naka-on ang button kaya 3.3V ang lumalabas, na nagbibigay ng halagang 1

Nagbabasa ng mga analog na halaga ang mas masulong na digital sensor, pagkatapos ay kino-convert ang mga ito gamit ang mga ADC na nasa mismong board upang maging digital signal. Halimbawa, gumagamit pa rin ng thermocouple ang digital temperature sensor, gaya ng analog sensor, at sinusukat pa rin nito ang pagbabago sa boltahe na dulot ng resistansiya ng thermocouple sa kasalukuyang temperatura. Sa halip na magbalik ng analog na halaga at umasa sa device o connector board para i-convert ito sa digital signal, kino-convert ng ADC na nakapaloob sa sensor ang halaga at ipinadadala ito sa IoT device bilang sunod-sunod na 0 at 1. Ipinadadala ang mga 0 at 1 na ito gaya ng digital signal para sa button: buong boltahe ang katumbas ng 1 at 0V ang katumbas ng 0.

![Isang digital temperature sensor na nagko-convert ng analog na pagbasa tungo sa binary data, kung saan 0 ang katumbas ng 0 volts at 1 ang katumbas ng 5 volts, bago ito ipadala sa IoT device](../../../../../translated_images/tl/temperature-as-digital.85004491b977bae1.webp)

Dahil nagpapadala ng digital data, mas nagiging masalimuot ang mga sensor at nakapagpapadala ang mga ito ng mas detalyadong data, maging naka-encrypt na data para sa mga sensor na kailangang maging ligtas. Isang halimbawa ang camera. Kumukuha ng larawan ang sensor na ito at ipinadadala iyon bilang digital data na naglalaman ng larawan, karaniwan sa naka-compress na format gaya ng JPEG, upang mabasa ng IoT device. Maaari rin itong mag-stream ng video sa pamamagitan ng pagkuha ng mga larawan at pagpapadala ng kumpletong frame nang paisa-isa o ng naka-compress na video stream.

## Ano ang mga actuator?

Kabaligtaran ng mga sensor ang mga actuator—ginagawa nilang interaksiyon sa pisikal na mundo ang electrical signal mula sa iyong IoT device, gaya ng pagpapalabas ng liwanag o tunog, o pagpapaandar ng motor.

Kabilang sa ilang karaniwang actuator ang:

* LED—nagpapalabas ito ng liwanag kapag binuksan
* Speaker—nagpapalabas ito ng tunog batay sa ipinadalang signal, mula sa simpleng buzzer hanggang sa audio speaker na nakapagpapatugtog ng musika
* Stepper motor—ginagawa nitong takdang dami ng pag-ikot ang isang signal, gaya ng pag-ikot ng dial nang 90°
* Relay—mga switch ang mga ito na maaaring buksan o patayin gamit ang electrical signal. Pinahihintulutan ng mga ito ang maliit na boltahe mula sa IoT device na magpaandar ng mas mataas na boltahe.
* Mga screen—mas masalimuot na actuator ang mga ito na nagpapakita ng impormasyon sa isang display na may maraming segment. Iba-iba ang mga screen, mula sa simpleng LED display hanggang sa high-resolution na video monitor.

✅ Magsaliksik. Anong mga actuator ang mayroon ang telepono mo?

## Gumamit ng actuator

Sundin ang naaangkop na gabay sa ibaba para magdagdag ng actuator na kontrolado ng sensor sa iyong IoT device, at bumuo ng ilaw-panggabi para sa IoT. Kukuha ito ng antas ng liwanag mula sa light sensor at gagamit ng LED bilang actuator upang magpalabas ng liwanag kapag masyadong mababa ang natukoy na antas ng liwanag.

![Flow chart ng takdang-aralin na nagpapakita ng pagbasa at pagsusuri sa antas ng liwanag, at pagsisimula ng LED](../../../../../translated_images/tl/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Single-board computer - Raspberry Pi](pi-actuator.md)
* [Single-board computer - Virtual device](virtual-device-actuator.md)

## Mga uri ng actuator

Gaya ng mga sensor, analog o digital ang mga actuator.

### Mga analog actuator

Tumatanggap ang mga analog actuator ng analog signal at ginagawa itong isang uri ng interaksiyon; nagbabago ang interaksiyon batay sa ibinigay na boltahe.

Isang halimbawa ang ilaw na maaaring hinaan o lakasan, gaya ng mga ilaw na maaaring mayroon ka sa bahay. Tinutukoy ng dami ng boltahe na ibinibigay sa ilaw kung gaano ito kaliwanag.

![Isang ilaw na mahina ang ningning sa mababang boltahe at mas maliwanag sa mas mataas na boltahe](../../../../../translated_images/tl/dimmable-light.9ceffeb195dec1a8.webp)

Gaya ng mga sensor, gumagamit ng mga digital signal ang mismong IoT device, hindi analog. Nangangahulugan ito na para makapagpadala ng analog signal, kailangan ng IoT device ng digital-to-analog converter (DAC), alinman sa mismong IoT device o sa isang connector board. Kino-convert nito ang mga 0 at 1 mula sa IoT device tungo sa analog na boltahe na magagamit ng actuator.

✅ Ano sa palagay mo ang mangyayari kung magpadala ang IoT device ng boltahe na mas mataas kaysa sa kayang hawakan ng actuator?
⛔️ HUWAG itong subukan.

#### Modulasyon ng Lapad ng Pulso

Ang isa pang paraan para i-convert ang mga digital signal mula sa IoT device tungo sa analog signal ay ang modulasyon ng lapad ng pulso. Kabilang dito ang pagpapadala ng maraming maiikling digital pulse na kumikilos na para bang analog signal ang mga ito.

Halimbawa, maaari mong gamitin ang PWM para kontrolin ang bilis ng isang motor.

Isipin na kinokontrol mo ang isang motor gamit ang suplay na 5V. Nagpapadala ka ng maikling pulso sa motor mo, at inililipat ang boltahe sa mataas na antas (5V) sa loob ng dalawang sandaang bahagi ng isang segundo (0.02s). Sa panahong iyon, makak umikot ang motor mo nang ikasampu ng isang ikot, o 36°. Pagkatapos, hihinto ang signal nang dalawang sandaang bahagi ng isang segundo (0.02s), habang nagpapadala ng mababang signal (0V). Tumatagal nang 0.04s ang bawat siklo ng pag-on at pag-off. Pagkatapos, mauulit ang siklo.

![Pag-ikot ng motor sa 150 RPM gamit ang modulasyon ng lapad ng pulso](../../../../../translated_images/tl/pwm-motor-150rpm.83347ac04ca38482.webp)

Nangangahulugan ito na sa loob ng isang segundo, mayroon kang 25 pulso na 5V at tumatagal nang 0.02s, na nagpapaikot sa motor. Sinusundan ang bawat isa ng paghintong 0.02s na may 0V, kung kailan hindi umiikot ang motor. Pinaiikot ng bawat pulso ang motor nang ikasampu ng isang ikot, kaya nakakumpleto ang motor ng 2.5 ikot kada segundo. Gumamit ka ng digital signal para paikutin ang motor nang 2.5 ikot kada segundo, o 150 [ikot kada minuto](https://wikipedia.org/wiki/Revolutions_per_minute) (isang hindi pamantayang panukat ng bilis ng pag-ikot).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Kapag naka-on ang isang PWM signal nang kalahati ng oras at naka-off naman nang kalahati, tinatawag itong [50% duty cycle](https://wikipedia.org/wiki/Duty_cycle). Sinusukat ang mga duty cycle bilang porsiyento ng panahong nasa naka-on na estado ang signal kumpara sa naka-off na estado.

![Pag-ikot ng motor sa 75 RPM gamit ang modulasyon ng lapad ng pulso](../../../../../translated_images/tl/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Mababago mo ang bilis ng motor sa pamamagitan ng pagbabago sa haba ng mga pulso. Halimbawa, gamit ang parehong motor, maaari mong panatilihin ang parehong haba ng siklo na 0.04s, paikliin sa 0.01s ang naka-on na pulso, at pahabain sa 0.03s ang naka-off na pulso. Pareho pa rin ang bilang ng mga pulso kada segundo (25), pero kalahati na lang ang haba ng bawat naka-on na pulso. Isang ikadalawampu lang ng isang ikot ang maipapaikot ng pulso na kalahati ang haba, at sa 25 pulso kada segundo, makakakumpleto ito ng 1.25 ikot kada segundo o 75rpm. Sa pagbabago sa bilis ng pulso ng digital signal, nahati sa kalahati ang bilis ng analog na motor.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Paano mo mapananatiling maayos ang pag-ikot ng motor, lalo na sa mabababang bilis? Gagamit ka ba ng kaunting mahahabang pulso na may mahahabang paghinto, o maraming napakaikling pulso na may napakaikling paghinto?

> 💁 Gumagamit din ang ilang sensor ng PWM para i-convert ang mga analog signal tungo sa mga digital signal.

> 🎓 Maaari kang magbasa pa tungkol sa modulasyon ng lapad ng pulso sa [pahina tungkol sa modulasyon ng lapad ng pulso sa Wikipedia](https://wikipedia.org/wiki/Pulse-width_modulation).

### Mga digital actuator

Gaya ng mga digital sensor, may dalawang estadong kinokontrol ng mataas o mababang boltahe ang mga digital actuator, o kaya naman ay may nakapaloob na DAC ang mga ito para makapag-convert ng digital signal tungo sa analog.

Isang payak na digital actuator ang LED. Kapag nagpadala ang isang device ng digital signal na 1, magpapadala ito ng mataas na boltahe na magpapailaw sa LED. Kapag nagpadala naman ito ng digital signal na 0, bababa sa 0V ang boltahe at mamamatay ang LED.

![Naka-off ang LED sa 0 volts at naka-on sa 5V](../../../../../translated_images/tl/led.ec6d94f66676a174.webp)

✅ Ano pang ibang payak na actuator na may dalawang estado ang naiisip mo? Halimbawa nito ang solenoid, isang electromagnet na maaaring paganahin para gumawa ng mga bagay gaya ng paggalaw ng trangka ng pinto para i-lock/at i-unlock ang pinto.

Para makontrol ang mas masulong na mga digital actuator, gaya ng mga screen, kailangang ipadala ang digital data sa mga partikular na format. Karaniwang may kasama ang mga ito na mga library na nagpapadali sa pagpapadala ng tamang data para makontrol ang mga ito.

---

## 🚀 Hamon

Sa hamon sa nakaraang dalawang aralin, inilista mo ang pinakamaraming IoT device na kaya mong makita sa bahay, paaralan o lugar ng trabaho, at tinukoy kung nakabatay ang mga ito sa mga microcontroller o single-board computer, o pinaghalong dalawa.

Para sa bawat device na inilista mo, anong mga sensor at actuator ang nakakonekta rito? Ano ang layunin ng bawat sensor at actuator na nakakonekta sa mga device na ito?

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa tungkol sa kuryente at mga circuit sa [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Magbasa tungkol sa iba't ibang uri ng mga sensor ng temperatura sa [gabay ng Seeed Studios tungkol sa mga sensor ng temperatura](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Magbasa tungkol sa mga LED sa [pahina ng Wikipedia tungkol sa mga LED](https://wikipedia.org/wiki/Light-emitting_diode)

## Takdang-aralin

[Magsaliksik tungkol sa mga sensor at actuator](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->