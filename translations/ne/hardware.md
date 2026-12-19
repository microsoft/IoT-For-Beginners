# हार्डवेयर

IoT मा **T** भनेको **Things** हो र यसले हाम्रो वरपरको संसारसँग अन्तरक्रिया गर्ने उपकरणहरूलाई जनाउँछ। प्रत्येक परियोजना विद्यार्थी र शौकिया प्रयोगकर्ताहरूका लागि उपलब्ध वास्तविक हार्डवेयरमा आधारित छ। व्यक्तिगत रुचि, प्रोग्रामिङ भाषासम्बन्धी ज्ञान वा रुचि, सिकाइका लक्ष्य र उपलब्धताका आधारमा प्रयोग गर्नका लागि हामीसँग IoT हार्डवेयरका दुई विकल्प छन्। हार्डवेयरमा पहुँच नभएकाहरू वा खरिद गर्ने निर्णय गर्नुअघि अझ बढी जान्न चाहनेहरूका लागि हामीले 'भर्चुअल हार्डवेयर' संस्करण पनि उपलब्ध गराएका छौँ।

> 💁 असाइनमेन्टहरू पूरा गर्न तपाईंले कुनै पनि IoT हार्डवेयर खरिद गर्नुपर्दैन। भर्चुअल IoT हार्डवेयर प्रयोग गरेर सबै काम गर्न सक्नुहुन्छ।

भौतिक हार्डवेयरका विकल्पहरू Arduino वा Raspberry Pi हुन्। प्रत्येक प्लेटफर्मका आफ्नै फाइदा र बेफाइदा छन्, र यी सबै कुरा प्रारम्भिक पाठहरूमध्ये एउटामा समेटिएका छन्। यदि तपाईंले अहिलेसम्म हार्डवेयर प्लेटफर्म छनोट गर्नुभएको छैन भने, कुन प्लेटफर्म सिक्न तपाईं बढी इच्छुक हुनुहुन्छ भनेर निर्णय गर्न [पहिलो परियोजनाको दोस्रो पाठ](./1-getting-started/lessons/2-deeper-dive/README.md) हेर्न सक्नुहुन्छ।

पाठ र असाइनमेन्टहरूको जटिलता कम गर्न विशिष्ट हार्डवेयर छनोट गरिएको हो। अन्य हार्डवेयरले काम गर्न सक्ने भए पनि, अतिरिक्त हार्डवेयरबिना सबै असाइनमेन्टहरू तपाईंको उपकरणमा चल्नेछन् भनेर हामी सुनिश्चित गर्न सक्दैनौँ। उदाहरणका लागि, धेरै Arduino उपकरणहरूमा WiFi हुँदैन, जुन क्लाउडमा जडान हुन आवश्यक छ—Wio terminal मा WiFi अन्तर्निर्मित भएकाले यसलाई छनोट गरिएको हो।

तपाईंलाई माटो वा गमलाको बिरुवा, अनि फलफूल वा तरकारीजस्ता केही गैर-प्राविधिक सामग्री पनि चाहिन्छ।

## किटहरू किन्नुहोस्

![Seeed studios को लोगो](../../translated_images/ne/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios ले सबै हार्डवेयरलाई सजिलै किन्न मिल्ने किटका रूपमा उपलब्ध गराउन निकै उदारता देखाएको छ:

### Arduino - Wio Terminal

**[IoT for beginners with Seeed and Microsoft - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal हार्डवेयर किट](../../translated_images/ne/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT for beginners with Seeed and Microsoft - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal हार्डवेयर किट](../../translated_images/ne/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino का सबै उपकरण कोड C++ मा छन्। सबै असाइनमेन्टहरू पूरा गर्न तपाईंलाई निम्न सामग्री चाहिन्छ:

### Arduino हार्डवेयर

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *वैकल्पिक* - USB-C केबल वा USB-A देखि USB-C एडाप्टर। Wio terminal मा USB-C पोर्ट छ र यससँग USB-C देखि USB-A केबल आउँछ। तपाईंको PC वा Mac मा USB-C पोर्ट मात्र छन् भने तपाईंलाई USB-C केबल वा USB-A देखि USB-C एडाप्टर चाहिन्छ।

### Arduino का विशिष्ट सेन्सर र एक्ट्युएटरहरू

यी Wio terminal Arduino उपकरण प्रयोग गर्नका लागि विशिष्ट हुन् र Raspberry Pi प्रयोग गर्दा आवश्यक पर्दैनन्।

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [ब्रेडबोर्ड जम्पर तारहरू](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mm ज्याक भएको हेडफोन वा अन्य स्पिकर, वा यस्तो JST स्पिकर:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* १६GB वा कम क्षमताको microSD Card, र कम्प्युटरमा SD कार्ड पढ्ने सुविधा अन्तर्निर्मित नभए त्यसलाई कम्प्युटरमा प्रयोग गर्नका लागि कनेक्टर। **ध्यान दिनुहोस्** - Wio Terminal ले १६GB सम्मका SD कार्ड मात्र समर्थन गर्छ; यसले योभन्दा बढी क्षमताका कार्डहरू समर्थन गर्दैन।

## Raspberry Pi

Raspberry Pi का सबै उपकरण कोड Python मा छन्। सबै असाइनमेन्टहरू पूरा गर्न तपाईंलाई निम्न सामग्री चाहिन्छ:

### Raspberry Pi हार्डवेयर

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B र त्यसपछिका संस्करणहरूले यी पाठका असाइनमेन्टहरूमा काम गर्नुपर्छ। यदि तपाईं Pi मै VS Code चलाउने योजना गर्दै हुनुहुन्छ भने, 2GB वा सोभन्दा बढी RAM भएको Pi 4 चाहिन्छ। यदि तपाईं Pi लाई टाढाबाट पहुँच गर्ने हो भने Pi 2B वा त्यसपछिका कुनै पनि संस्करणले काम गर्नेछ।
* microSD Card (microSD Card सहित आउने Raspberry Pi किटहरू किन्न सक्नुहुन्छ); कम्प्युटरमा SD कार्ड पढ्ने सुविधा अन्तर्निर्मित नभए त्यसलाई कम्प्युटरमा प्रयोग गर्नका लागि कनेक्टर पनि चाहिन्छ।
* USB पावर सप्लाई (पावर सप्लाईसहित आउने Raspberry Pi 4 किटहरू किन्न सक्नुहुन्छ)। Raspberry Pi 4 प्रयोग गर्दै हुनुहुन्छ भने तपाईंलाई USB-C पावर सप्लाई चाहिन्छ; पुराना उपकरणहरूलाई micro-USB पावर सप्लाई चाहिन्छ।

### Raspberry Pi का विशिष्ट सेन्सर र एक्ट्युएटरहरू

यी Raspberry Pi प्रयोग गर्नका लागि विशिष्ट हुन् र Arduino उपकरण प्रयोग गर्दा आवश्यक पर्दैनन्।

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* माइक्रोफोन र स्पिकर:

  निम्नमध्ये एउटा प्रयोग गर्नुहोस् (वा त्यसको समकक्ष):
  * कुनै पनि USB माइक्रोफोनसँग कुनै पनि USB स्पिकर, वा 3.5mm ज्याक केबल भएको स्पिकर; अथवा तपाईंको Raspberry Pi स्पिकर भएको मनिटर वा TV मा जडान गरिएको छ भने HDMI अडियो आउटपुट प्रयोग गर्नुहोस्
  * अन्तर्निर्मित माइक्रोफोन भएको कुनै पनि USB हेडसेट
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) सँग
    * 3.5mm ज्याक भएको हेडफोन वा अन्य स्पिकर, वा यस्तो JST स्पिकर:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove Light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove button](https://www.seeedstudio.com/Grove-Button.html)

## सेन्सर र एक्ट्युएटरहरू

आवश्यक पर्ने अधिकांश सेन्सर र एक्ट्युएटरहरू Arduino र Raspberry Pi दुवै सिकाइ मार्गमा प्रयोग हुन्छन्:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) २ वटा
* [Grove आर्द्रता र तापक्रम सेन्सर](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove क्यापेसिटिभ माटोको ओसिलोपन सेन्सर](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove उडान-समय दूरी सेन्सर](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## वैकल्पिक हार्डवेयर

स्वचालित पानी हाल्ने पाठहरू relay प्रयोग गरेर काम गर्छन्। वैकल्पिक रूपमा, तल सूचीबद्ध हार्डवेयर प्रयोग गरेर तपाईं यो relay लाई USB बाट चल्ने पानी पम्पमा जडान गर्न सक्नुहुन्छ।

* [६V पानी पम्प](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB टर्मिनल](https://www.adafruit.com/product/3628)
* सिलिकोन पाइपहरू
* रातो र कालो तारहरू
* सानो फ्ल्याट-हेड स्क्रुड्राइभर

## भर्चुअल हार्डवेयर

भर्चुअल हार्डवेयर मार्गले Python मा कार्यान्वयन गरिएका सेन्सर र एक्ट्युएटरका सिमुलेटरहरू उपलब्ध गराउनेछ। तपाईंको हार्डवेयरको उपलब्धताअनुसार, तपाईं यसलाई Mac वा PC जस्ता आफ्नो सामान्य विकास उपकरणमा चलाउन सक्नुहुन्छ, वा Raspberry Pi मा चलाएर आफूसँग नभएको हार्डवेयर मात्र सिमुलेट गर्न सक्नुहुन्छ। उदाहरणका लागि, तपाईंसँग Raspberry Pi क्यामेरा छ तर Grove सेन्सरहरू छैनन् भने, तपाईं आफ्नो Pi मा भर्चुअल उपकरण कोड चलाएर Grove सेन्सरहरू सिमुलेट गर्न र भौतिक क्यामेरा प्रयोग गर्न सक्नुहुन्छ।

भर्चुअल हार्डवेयरले [CounterFit project](https://github.com/CounterFit-IoT/CounterFit).

यी पाठहरू पूरा गर्न तपाईंलाई वेबक्याम, माइक्रोफोन र स्पिकर वा हेडफोनजस्ता अडियो आउटपुट चाहिन्छ। यी उपकरणहरू अन्तर्निर्मित वा बाह्य हुन सक्छन्, र तपाईंको अपरेटिङ सिस्टमसँग काम गर्ने गरी कन्फिगर गरिएको तथा सबै एप्लिकेसनबाट प्रयोग गर्न मिल्ने हुनुपर्छ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->