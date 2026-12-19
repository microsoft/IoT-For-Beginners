# हार्डवेयर

IoT में **T** का अर्थ **Things** है और यह हमारे आस-पास की दुनिया के साथ परस्पर क्रिया करने वाले उपकरणों को संदर्भित करता है। प्रत्येक प्रोजेक्ट विद्यार्थियों और शौक़ीन लोगों के लिए उपलब्ध वास्तविक हार्डवेयर पर आधारित है। व्यक्तिगत पसंद, प्रोग्रामिंग भाषा के ज्ञान या पसंद, सीखने के लक्ष्यों और उपलब्धता के आधार पर IoT हार्डवेयर के दो विकल्प हैं। हमने उन लोगों के लिए 'वर्चुअल हार्डवेयर' संस्करण भी दिया है जिनके पास हार्डवेयर उपलब्ध नहीं है या जो खरीदने से पहले इसके बारे में और जानना चाहते हैं।

> 💁 असाइनमेंट पूरे करने के लिए आपको कोई IoT हार्डवेयर खरीदने की ज़रूरत नहीं है। आप वर्चुअल IoT हार्डवेयर का उपयोग करके सब कुछ कर सकते हैं।

भौतिक हार्डवेयर के विकल्प Arduino और Raspberry Pi हैं। हर प्लेटफ़ॉर्म के अपने फायदे और नुकसान हैं, और इन सभी को शुरुआती पाठों में से एक में शामिल किया गया है। यदि आपने अभी तक हार्डवेयर प्लेटफ़ॉर्म तय नहीं किया है, तो आप यह देखने के लिए [पहले प्रोजेक्ट का दूसरा पाठ](./1-getting-started/lessons/2-deeper-dive/README.md) देख सकते हैं कि आप किस हार्डवेयर प्लेटफ़ॉर्म के बारे में सीखने में सबसे अधिक रुचि रखते हैं।

पाठों और असाइनमेंट की जटिलता कम करने के लिए विशिष्ट हार्डवेयर चुना गया था। हालांकि अन्य हार्डवेयर भी काम कर सकते हैं, लेकिन हम यह गारंटी नहीं दे सकते कि अतिरिक्त हार्डवेयर के बिना आपके डिवाइस पर सभी असाइनमेंट समर्थित होंगे। उदाहरण के लिए, कई Arduino डिवाइस में WiFi नहीं होता, जिसकी क्लाउड से कनेक्ट होने के लिए ज़रूरत पड़ती है। Wio terminal को इसलिए चुना गया क्योंकि इसमें WiFi पहले से मौजूद है।

आपको कुछ गैर-तकनीकी चीज़ों की भी ज़रूरत होगी, जैसे मिट्टी या गमले में लगा पौधा, और फल या सब्ज़ियाँ।

## किट खरीदें

![Seeed studios का लोगो](../../translated_images/hi/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios ने बहुत उदारतापूर्वक सभी हार्डवेयर आसानी से खरीदी जा सकने वाली किटों के रूप में उपलब्ध कराए हैं:

### Arduino - Wio Terminal

**[शुरुआती लोगों के लिए Seeed और Microsoft के साथ IoT - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal हार्डवेयर किट](../../translated_images/hi/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[शुरुआती लोगों के लिए Seeed और Microsoft के साथ IoT - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal हार्डवेयर किट](../../translated_images/hi/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino के लिए सभी डिवाइस कोड C++ में हैं। सभी असाइनमेंट पूरे करने के लिए आपको निम्नलिखित की आवश्यकता होगी:

### Arduino हार्डवेयर

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *वैकल्पिक* - USB-C केबल या USB-A से USB-C अडैप्टर। Wio terminal में USB-C पोर्ट है और इसके साथ USB-C से USB-A केबल आती है। यदि आपके PC या Mac में केवल USB-C पोर्ट हैं, तो आपको USB-C केबल या USB-A से USB-C अडैप्टर की ज़रूरत होगी।

### Arduino के लिए विशिष्ट सेंसर और एक्चुएटर

ये Wio terminal Arduino डिवाइस के उपयोग के लिए विशिष्ट हैं और Raspberry Pi के उपयोग के लिए प्रासंगिक नहीं हैं।

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [ब्रेडबोर्ड जंपर वायर](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mm जैक वाले हेडफ़ोन या कोई अन्य स्पीकर, या JST स्पीकर, जैसे:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB या उससे कम क्षमता वाला microSD Card, और SD कार्ड को कंप्यूटर से जोड़ने के लिए एक कनेक्टर, यदि आपके कंप्यूटर में ऐसा कनेक्टर पहले से मौजूद नहीं है। **ध्यान दें** - Wio Terminal केवल 16GB तक के SD कार्ड का समर्थन करता है; यह इससे अधिक क्षमता वाले कार्ड का समर्थन नहीं करता।

## Raspberry Pi

Raspberry Pi के लिए सभी डिवाइस कोड Python में हैं। सभी असाइनमेंट पूरे करने के लिए आपको निम्नलिखित की आवश्यकता होगी:

### Raspberry Pi हार्डवेयर

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B और उसके बाद के संस्करण इन पाठों के असाइनमेंट के साथ काम करने चाहिए। यदि आप VS Code को सीधे Pi पर चलाने की योजना बना रहे हैं, तो 2GB या उससे अधिक RAM वाला Pi 4 आवश्यक है। यदि आप Pi को दूरस्थ रूप से एक्सेस करेंगे, तो Pi 2B और उसके बाद का कोई भी संस्करण काम करेगा।
* microSD Card (आपको ऐसी Raspberry Pi किट मिल सकती हैं जिनमें microSD Card शामिल होता है)और SD कार्ड को कंप्यूटर से जोड़ने के लिए एक कनेक्टर भी होता है, यदि आपके कंप्यूटर में ऐसा कनेक्टर पहले से मौजूद नहीं है।
* USB पावर सप्लाई (आपको ऐसी Raspberry Pi 4 किट मिल सकती हैं जिनमें पावर सप्लाई शामिल होती है)। यदि आप Raspberry Pi 4 का उपयोग कर रहे हैं, तो आपको USB-C पावर सप्लाई चाहिए; इससे पहले के डिवाइस के लिए micro-USB पावर सप्लाई चाहिए।

### Raspberry Pi के लिए विशिष्ट सेंसर और एक्चुएटर

ये Raspberry Pi के उपयोग के लिए विशिष्ट हैं और Arduino डिवाइस के उपयोग के लिए प्रासंगिक नहीं हैं।

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* माइक्रोफ़ोन और स्पीकर:

  निम्नलिखित में से किसी एक का उपयोग करें (या इसके समकक्ष):
  * कोई भी USB माइक्रोफ़ोन और USB स्पीकर, या 3.5mm जैक केबल वाला स्पीकर, या यदि आपका Raspberry Pi स्पीकर वाले मॉनिटर या TV से जुड़ा है, तो HDMI ऑडियो आउटपुट
  * अंतर्निर्मित माइक्रोफ़ोन वाला कोई भी USB हेडसेट
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) के साथ
    * 3.5mm जैक वाले हेडफ़ोन या कोई अन्य स्पीकर, या JST स्पीकर, जैसे:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove Light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove button](https://www.seeedstudio.com/Grove-Button.html)

## सेंसर और एक्चुएटर

आवश्यक अधिकांश सेंसर और एक्चुएटर Arduino और Raspberry Pi, दोनों के सीखने के मार्गों में उपयोग किए जाते हैं:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove आर्द्रता और तापमान सेंसर](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove कैपेसिटिव मिट्टी की नमी का सेंसर](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove रिले](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove उड़ान-समय दूरी सेंसर](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## वैकल्पिक हार्डवेयर

स्वचालित पानी देने वाले पाठ रिले का उपयोग करके काम करते हैं। वैकल्पिक रूप से, आप नीचे दिए गए हार्डवेयर का उपयोग करके इस रिले को USB से चलने वाले पानी के पंप से जोड़ सकते हैं।

* [6V पानी का पंप](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB टर्मिनल](https://www.adafruit.com/product/3628)
* सिलिकॉन पाइप
* लाल और काले तार
* छोटा सपाट-सिर वाला स्क्रूड्राइवर

## वर्चुअल हार्डवेयर

वर्चुअल हार्डवेयर वाला विकल्प सेंसर और एक्चुएटर के सिम्युलेटर उपलब्ध कराएगा, जिन्हें Python में बनाया गया है। आपके पास कौन-सा हार्डवेयर उपलब्ध है, इसके आधार पर आप इसे अपने सामान्य विकास डिवाइस, जैसे Mac या PC पर चला सकते हैं, या Raspberry Pi पर चलाकर केवल उस हार्डवेयर का सिमुलेशन कर सकते हैं जो आपके पास नहीं है। उदाहरण के लिए, यदि आपके पास Raspberry Pi camera है लेकिन Grove सेंसर नहीं हैं, तो आप अपने Pi पर वर्चुअल डिवाइस कोड चला पाएँगे और Grove सेंसर का सिमुलेशन कर पाएँगे, लेकिन भौतिक कैमरे का उपयोग कर सकेंगे।

वर्चुअल हार्डवेयर में [CounterFit project](https://github.com/CounterFit-IoT/CounterFit).

इन पाठों को पूरा करने के लिए आपको वेब कैम, माइक्रोफ़ोन और ऑडियो आउटपुट, जैसे स्पीकर या हेडफ़ोन की आवश्यकता होगी। ये डिवाइस में अंतर्निर्मित हो सकते हैं या बाहरी हो सकते हैं, और इन्हें आपके ऑपरेटिंग सिस्टम के साथ काम करने के लिए कॉन्फ़िगर किया जाना चाहिए तथा सभी एप्लिकेशन से उपयोग के लिए उपलब्ध होना चाहिए।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->