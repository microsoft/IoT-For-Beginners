# हार्डवेअर

IoT मधील **T** म्हणजे **गोष्टी** आणि आपल्या सभोवतालच्या जगाशी संवाद साधणाऱ्या उपकरणांचा संदर्भ देते. प्रत्येक प्रकल्प विद्यार्थ्यांना आणि छंद म्हणून काम करणाऱ्यांना उपलब्ध असलेल्या वास्तविक हार्डवेअरवर आधारित आहे. वैयक्तिक आवड, प्रोग्रामिंग भाषेचे ज्ञान किंवा आवड, शिकण्याची उद्दिष्टे आणि उपलब्धता यांनुसार वापरण्यासाठी IoT हार्डवेअरचे दोन पर्याय आहेत. ज्यांच्याकडे हार्डवेअर उपलब्ध नाही किंवा खरेदी करण्यापूर्वी अधिक जाणून घ्यायचे आहे, त्यांच्यासाठी आम्ही 'आभासी हार्डवेअर'ची आवृत्तीही उपलब्ध करून दिली आहे.

> 💁 असाइनमेंट पूर्ण करण्यासाठी तुम्हाला कोणतेही IoT हार्डवेअर खरेदी करण्याची गरज नाही. तुम्ही आभासी IoT हार्डवेअर वापरून सर्व काही करू शकता.

प्रत्यक्ष हार्डवेअरचे पर्याय Arduino किंवा Raspberry Pi हे आहेत. प्रत्येक प्लॅटफॉर्मचे फायदे आणि तोटे आहेत आणि प्रारंभीच्या धड्यांपैकी एका धड्यात त्यांची चर्चा केली आहे. तुम्ही हार्डवेअर प्लॅटफॉर्म ठरवला नसेल, तर कोणता हार्डवेअर प्लॅटफॉर्म शिकण्यात तुम्हाला सर्वाधिक रस आहे हे ठरवण्यासाठी तुम्ही [पहिल्या प्रकल्पातील दुसरा धडा](./1-getting-started/lessons/2-deeper-dive/README.md) पाहू शकता.

धडे आणि असाइनमेंटची गुंतागुंत कमी करण्यासाठी विशिष्ट हार्डवेअर निवडले आहे. इतर हार्डवेअरही कदाचित काम करेल, पण अतिरिक्त हार्डवेअरशिवाय तुमच्या डिव्हाइसवर सर्व असाइनमेंट समर्थित असतील याची आम्ही हमी देऊ शकत नाही. उदाहरणार्थ, अनेक Arduino डिव्हाइसमध्ये WiFi नसते, जे क्लाउडशी जोडण्यासाठी आवश्यक आहे - Wio terminal निवडले कारण त्यात WiFi अंगभूत आहे.

तुम्हाला माती किंवा कुंडीतील रोप, तसेच फळे किंवा भाज्या यांसारख्या काही तांत्रिक नसलेल्या वस्तूंचीही गरज असेल.

## किट खरेदी करा

![Seeed studios लोगो](../../translated_images/mr/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios ने अत्यंत उदारपणे सर्व हार्डवेअर सहज खरेदी करता येतील अशा किट्सच्या स्वरूपात उपलब्ध करून दिले आहे:

### Arduino - Wio Terminal

**[Seeed आणि Microsoft सोबत नवशिक्यांसाठी IoT - Wio Terminal स्टार्टर किट](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal हार्डवेअर किट](../../translated_images/mr/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed आणि Microsoft सोबत नवशिक्यांसाठी IoT - Raspberry Pi 4 स्टार्टर किट](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal हार्डवेअर किट](../../translated_images/mr/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino साठीचा सर्व डिव्हाइस कोड C++ मध्ये आहे. सर्व असाइनमेंट पूर्ण करण्यासाठी तुम्हाला पुढील गोष्टींची गरज असेल:

### Arduino हार्डवेअर

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *पर्यायी* - USB-C केबल किंवा USB-A ते USB-C अडॅप्टर. Wio terminal मध्ये USB-C पोर्ट आहे आणि त्यासोबत USB-C ते USB-A केबल येते. तुमच्या PC किंवा Mac मध्ये फक्त USB-C पोर्ट असल्यास, तुम्हाला USB-C केबल किंवा USB-A ते USB-C अडॅप्टर लागेल.

### Arduino साठीचे विशिष्ट सेन्सर आणि अॅक्च्युएटर

हे Wio terminal Arduino डिव्हाइस वापरण्यासाठी विशिष्ट आहेत आणि Raspberry Pi वापरताना लागू होत नाहीत.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [ब्रेडबोर्ड जम्पर वायर्स](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mm जॅक असलेले हेडफोन किंवा अन्य स्पीकर, अथवा JST स्पीकर, उदाहरणार्थ:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB किंवा त्याहून कमी क्षमतेचे microSD कार्ड, तसेच तुमच्या संगणकात अंगभूत कार्ड रीडर नसल्यास SD कार्ड जोडण्यासाठी कनेक्टर. **टीप** - Wio Terminal फक्त 16GB पर्यंतच्या SD कार्डांना समर्थन देते; त्याहून अधिक क्षमतेच्या कार्डांना ते समर्थन देत नाही.

## Raspberry Pi

Raspberry Pi साठीचा सर्व डिव्हाइस कोड Python मध्ये आहे. सर्व असाइनमेंट पूर्ण करण्यासाठी तुम्हाला पुढील गोष्टींची गरज असेल:

### Raspberry Pi हार्डवेअर

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B आणि त्यापुढील आवृत्त्या या धड्यांतील असाइनमेंटसाठी चालायला हव्यात. तुम्ही VS Code थेट Pi वर चालवण्याचा विचार करत असल्यास, 2GB किंवा त्याहून अधिक RAM असलेला Pi 4 आवश्यक आहे. तुम्ही Pi शी दूरस्थपणे जोडणार असल्यास, Pi 2B आणि त्यापुढील कोणतीही आवृत्ती चालेल.
* microSD कार्ड (microSD कार्डसह येणारी Raspberry Pi किट तुम्ही घेऊ शकता), तसेच तुमच्या संगणकात अंगभूत कार्ड रीडर नसल्यास SD कार्ड जोडण्यासाठी कनेक्टरही घेऊ शकता.
* USB वीजपुरवठा (वीजपुरवठ्यासह येणारी Raspberry Pi 4 किट तुम्ही घेऊ शकता). Raspberry Pi 4 वापरत असल्यास तुम्हाला USB-C वीजपुरवठा लागेल; जुन्या डिव्हाइसना micro-USB वीजपुरवठा लागतो.

### Raspberry Pi साठीचे विशिष्ट सेन्सर आणि अॅक्च्युएटर

हे Raspberry Pi वापरण्यासाठी विशिष्ट आहेत आणि Arduino डिव्हाइस वापरताना लागू होत नाहीत.

* [Grove Pi बेस हॅट](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi कॅमेरा मॉड्यूल](https://www.raspberrypi.org/products/camera-module-v2/)
* मायक्रोफोन आणि स्पीकर:

  पुढीलपैकी एक वापरा (किंवा समतुल्य):
  * कोणताही USB मायक्रोफोन आणि कोणताही USB स्पीकर, किंवा 3.5mm जॅक केबल असलेला स्पीकर; अथवा तुमचा Raspberry Pi स्पीकर असलेल्या मॉनिटर किंवा टीव्हीला जोडलेला असल्यास HDMI ऑडिओ आउटपुट वापरा
  * अंगभूत मायक्रोफोन असलेला कोणताही USB हेडसेट
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) सोबत
    * 3.5mm जॅक असलेले हेडफोन किंवा अन्य स्पीकर, अथवा JST स्पीकर, उदाहरणार्थ:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB स्पीकरफोन](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove प्रकाश सेन्सर](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove बटण](https://www.seeedstudio.com/Grove-Button.html)

## सेन्सर आणि अॅक्च्युएटर

आवश्यक असलेले बहुतांश सेन्सर आणि अॅक्च्युएटर Arduino आणि Raspberry Pi या दोन्ही शिकण्याच्या मार्गांमध्ये वापरले जातात:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove आर्द्रता आणि तापमान सेन्सर](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove कॅपॅसिटिव्ह मातीतील ओलावा सेन्सर](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove रिले](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove उड्डाण-वेळ अंतर सेन्सर](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## पर्यायी हार्डवेअर

स्वयंचलित पाणी देण्याचे धडे रिले वापरून काम करतात. पर्याय म्हणून, खाली दिलेले हार्डवेअर वापरून तुम्ही हे रिले USB वर चालणाऱ्या पाण्याच्या पंपाला जोडू शकता.

* [6V पाण्याचा पंप](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB टर्मिनल](https://www.adafruit.com/product/3628)
* सिलिकॉनच्या नळ्या
* लाल आणि काळ्या तारा
* लहान सपाट टोकाचा स्क्रू ड्रायव्हर

## आभासी हार्डवेअर

आभासी हार्डवेअरच्या पर्यायात Python मध्ये तयार केलेले सेन्सर आणि अॅक्च्युएटरचे सिम्युलेटर दिले जातील. तुमच्याकडे उपलब्ध असलेल्या हार्डवेअरनुसार, तुम्ही हे तुमच्या नेहमीच्या विकास उपकरणावर, जसे की Mac किंवा PC वर चालवू शकता; किंवा Raspberry Pi वर चालवून तुमच्याकडे नसलेल्या हार्डवेअरचेच अनुकरण करू शकता. उदाहरणार्थ, तुमच्याकडे Raspberry Pi कॅमेरा आहे पण Grove सेन्सर नाहीत, तर तुम्ही तुमच्या Pi वर आभासी डिव्हाइस कोड चालवून Grove सेन्सरचे अनुकरण करू शकता आणि प्रत्यक्ष कॅमेरा वापरू शकता.

आभासी हार्डवेअरमध्ये [CounterFit प्रकल्प](https://github.com/CounterFit-IoT/CounterFit).

हे धडे पूर्ण करण्यासाठी तुम्हाला वेबकॅम, मायक्रोफोन आणि स्पीकर किंवा हेडफोनसारखे ऑडिओ आउटपुट आवश्यक असेल. हे संगणकात अंगभूत किंवा बाह्य असू शकतात; ते तुमच्या ऑपरेटिंग सिस्टमसोबत काम करण्यासाठी कॉन्फिगर केलेले आणि सर्व अॅप्लिकेशन्समधून वापरण्यास उपलब्ध असणे आवश्यक आहे.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->