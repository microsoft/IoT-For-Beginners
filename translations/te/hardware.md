# హార్డ్‌వేర్

IoTలోని **T** అంటే **Things** మన చుట్టూ ఉన్న ప్రపంచంతో పరస్పర చర్య చేసే పరికరాలను సూచిస్తుంది. ప్రతి ప్రాజెక్ట్ విద్యార్థులు, అభిరుచి గలవారికి అందుబాటులో ఉన్న వాస్తవ ప్రపంచ హార్డ్‌వేర్‌పై ఆధారపడి ఉంటుంది. వ్యక్తిగత అభిరుచి, ప్రోగ్రామింగ్ భాషపై పరిజ్ఞానం లేదా అభిరుచులు, అభ్యాస లక్ష్యాలు, లభ్యతను బట్టి ఉపయోగించడానికి మాకు రెండు IoT హార్డ్‌వేర్ ఎంపికలు ఉన్నాయి. హార్డ్‌వేర్ అందుబాటులో లేనివారికి లేదా కొనుగోలు చేయడానికి ముందుగా మరింత తెలుసుకోవాలనుకునేవారికి 'వర్చువల్ హార్డ్‌వేర్' వెర్షన్‌ను కూడా అందించాము.

> 💁 అసైన్‌మెంట్‌లను పూర్తి చేయడానికి మీరు ఎలాంటి IoT హార్డ్‌వేర్ కొనుగోలు చేయాల్సిన అవసరం లేదు. వర్చువల్ IoT హార్డ్‌వేర్‌ను ఉపయోగించి అన్నీ చేయవచ్చు.

భౌతిక హార్డ్‌వేర్ ఎంపికలు Arduino లేదా Raspberry Pi. ప్రతి ప్లాట్‌ఫారమ్‌కు దాని స్వంత ప్రయోజనాలు, పరిమితులు ఉన్నాయి; ఇవన్నీ ప్రారంభ పాఠాల్లో ఒకదానిలో వివరించబడ్డాయి. మీరు ఇంకా హార్డ్‌వేర్ ప్లాట్‌ఫారమ్‌ను ఎంచుకోకపోతే, ఏ హార్డ్‌వేర్ ప్లాట్‌ఫారమ్ గురించి నేర్చుకోవాలనుకుంటున్నారో నిర్ణయించడానికి [మొదటి ప్రాజెక్ట్‌లోని రెండవ పాఠాన్ని](./1-getting-started/lessons/2-deeper-dive/README.md) సమీక్షించవచ్చు.

పాఠాలు, అసైన్‌మెంట్‌ల సంక్లిష్టతను తగ్గించేందుకు నిర్దిష్ట హార్డ్‌వేర్‌ను ఎంచుకున్నాము. ఇతర హార్డ్‌వేర్ పనిచేయవచ్చు, అయినప్పటికీ అదనపు హార్డ్‌వేర్ లేకుండా మీ పరికరంలో అన్ని అసైన్‌మెంట్‌లకు మద్దతు లభిస్తుందని మేము హామీ ఇవ్వలేము. ఉదాహరణకు, చాలా Arduino పరికరాల్లో WiFi ఉండదు; క్లౌడ్‌కు కనెక్ట్ కావడానికి అది అవసరం. Wio terminalలో WiFi అంతర్నిర్మితంగా ఉన్నందున దాన్ని ఎంచుకున్నాము.

మట్టీ లేదా కుండీలోని మొక్క, పండ్లు లేదా కూరగాయలు వంటి కొన్ని సాంకేతికతకు సంబంధం లేని వస్తువులు కూడా మీకు అవసరం.

## కిట్‌లను కొనుగోలు చేయండి

![Seeed studios లోగో](../../translated_images/te/seeed-logo.74732b6b482b6e8e.webp)

అన్ని హార్డ్‌వేర్‌లను సులభంగా కొనుగోలు చేయగల కిట్‌లుగా అందుబాటులో ఉంచిన Seeed Studios వారికి మా కృతజ్ఞతలు:

### Arduino - Wio Terminal

**[IoT for beginners with Seeed and Microsoft - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal హార్డ్‌వేర్ కిట్](../../translated_images/te/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT for beginners with Seeed and Microsoft - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal హార్డ్‌వేర్ కిట్](../../translated_images/te/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino కోసం పరికర కోడ్ అంతా C++లో ఉంటుంది. అన్ని అసైన్‌మెంట్‌లను పూర్తి చేయడానికి మీకు ఇవి అవసరం:

### Arduino హార్డ్‌వేర్

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *ఐచ్ఛికం* - USB-C కేబుల్ లేదా USB-A నుండి USB-C అడాప్టర్. Wio terminalలో USB-C పోర్ట్ ఉంది, దానితో పాటు USB-C నుండి USB-A కేబుల్ వస్తుంది. మీ PC లేదా Macలో USB-C పోర్ట్‌లు మాత్రమే ఉంటే, మీకు USB-C కేబుల్ లేదా USB-A నుండి USB-C అడాప్టర్ అవసరం.

### Arduinoకు ప్రత్యేకమైన సెన్సర్‌లు, యాక్చుయేటర్‌లు

ఇవి Wio terminal Arduino పరికరాన్ని ఉపయోగించడానికి మాత్రమే అవసరం; Raspberry Pi ఉపయోగించేవారికి అవసరం లేదు.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [బ్రెడ్‌బోర్డ్ జంపర్ వైర్లు](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mm జాక్ ఉన్న హెడ్‌ఫోన్‌లు లేదా ఇతర స్పీకర్, లేదా JST స్పీకర్; ఉదాహరణకు:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB లేదా అంతకంటే తక్కువ సామర్థ్యం గల microSD Card, అలాగే మీ కంప్యూటర్‌లో SD కార్డ్‌ను ఉపయోగించేందుకు అంతర్నిర్మిత కనెక్టర్ లేకపోతే దానికి ఒక కనెక్టర్. **గమనిక** - Wio Terminal 16GB వరకు ఉన్న SD కార్డ్‌లకు మాత్రమే మద్దతు ఇస్తుంది; అంతకంటే ఎక్కువ సామర్థ్యం ఉన్న కార్డ్‌లకు మద్దతు ఇవ్వదు.

## Raspberry Pi

Raspberry Pi కోసం పరికర కోడ్ అంతా Pythonలో ఉంటుంది. అన్ని అసైన్‌మెంట్‌లను పూర్తి చేయడానికి మీకు ఇవి అవసరం:

### Raspberry Pi హార్డ్‌వేర్

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B, అంతకంటే కొత్త వెర్షన్‌లు ఈ పాఠాల్లోని అసైన్‌మెంట్‌లతో పనిచేయాలి. VS Codeను నేరుగా Piలో నడపాలనుకుంటే, 2GB లేదా అంతకంటే ఎక్కువ RAM ఉన్న Pi 4 అవసరం. Piని రిమోట్‌గా యాక్సెస్ చేయబోతే, Pi 2B లేదా అంతకంటే కొత్తది ఏదైనా పనిచేస్తుంది.
* microSD Card (microSD Cardతో పాటు వచ్చే Raspberry Pi కిట్‌లను మీరు పొందవచ్చు)మీ కంప్యూటర్‌లో SD కార్డ్‌ను ఉపయోగించేందుకు అంతర్నిర్మిత కనెక్టర్ లేకపోతే, దానికి ఒక కనెక్టర్ కూడా అవసరం.
* USB విద్యుత్ సరఫరా (విద్యుత్ సరఫరాతో వచ్చే Raspberry Pi 4 కిట్‌లను మీరు పొందవచ్చు)మీరు Raspberry Pi 4 ఉపయోగిస్తుంటే USB-C విద్యుత్ సరఫరా అవసరం; పాత పరికరాలకు micro-USB విద్యుత్ సరఫరా అవసరం.

### Raspberry Piకు ప్రత్యేకమైన సెన్సర్‌లు, యాక్చుయేటర్‌లు

ఇవి Raspberry Piని ఉపయోగించడానికి మాత్రమే అవసరం; Arduino పరికరాన్ని ఉపయోగించేవారికి అవసరం లేదు.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* మైక్రోఫోన్, స్పీకర్:

  కింది వాటిలో ఒకదాన్ని ఉపయోగించండి (లేదా దానికి సమానమైనది):
  * ఏదైనా USB మైక్రోఫోన్‌తో ఏదైనా USB స్పీకర్, లేదా 3.5mm జాక్ కేబుల్ ఉన్న స్పీకర్; లేదా మీ Raspberry Pi స్పీకర్లు ఉన్న మానిటర్ లేదా TVకి కనెక్ట్ అయి ఉంటే HDMI ఆడియో అవుట్‌పుట్‌ను ఉపయోగించండి
  * అంతర్నిర్మిత మైక్రోఫోన్ ఉన్న ఏదైనా USB హెడ్‌సెట్
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) తో పాటు
    * 3.5mm జాక్ ఉన్న హెడ్‌ఫోన్‌లు లేదా ఇతర స్పీకర్, లేదా JST స్పీకర్; ఉదాహరణకు:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove Light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove button](https://www.seeedstudio.com/Grove-Button.html)

## సెన్సర్‌లు, యాక్చుయేటర్‌లు

అవసరమైన చాలా సెన్సర్‌లు, యాక్చుయేటర్‌లను Arduino, Raspberry Pi అభ్యాస మార్గాలు రెండింటిలోనూ ఉపయోగిస్తారు:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove humidity and temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove capacitive soil moisture sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove Time of flight Distance Sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## ఐచ్ఛిక హార్డ్‌వేర్

ఆటోమేటెడ్ వాటరింగ్‌కు సంబంధించిన పాఠాల్లో రిలేను ఉపయోగిస్తారు. ఐచ్ఛికంగా, కింద పేర్కొన్న హార్డ్‌వేర్‌ను ఉపయోగించి ఈ రిలేను USB ద్వారా విద్యుత్ పొందే నీటి పంపుకు కనెక్ట్ చేయవచ్చు.

* [6V నీటి పంపు](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB terminal](https://www.adafruit.com/product/3628)
* సిలికాన్ గొట్టాలు
* ఎరుపు, నలుపు వైర్లు
* చిన్న ఫ్లాట్-హెడ్ స్క్రూడ్రైవర్

## వర్చువల్ హార్డ్‌వేర్

వర్చువల్ హార్డ్‌వేర్ మార్గంలో Pythonలో అమలు చేసిన సెన్సర్‌లు, యాక్చుయేటర్‌ల సిమ్యులేటర్‌లు అందించబడతాయి. మీకు అందుబాటులో ఉన్న హార్డ్‌వేర్‌ను బట్టి, దీన్ని మీ సాధారణ అభివృద్ధి పరికరమైన Mac లేదా PCలో నడపవచ్చు, లేదా Raspberry Piలో నడిపి మీ దగ్గర లేని హార్డ్‌వేర్‌ను మాత్రమే సిమ్యులేట్ చేయవచ్చు. ఉదాహరణకు, మీ దగ్గర Raspberry Pi కెమెరా ఉండి Grove సెన్సర్‌లు లేకపోతే, మీరు Piలో వర్చువల్ పరికర కోడ్‌ను నడిపి Grove సెన్సర్‌లను సిమ్యులేట్ చేస్తూనే, భౌతిక కెమెరాను ఉపయోగించవచ్చు.

వర్చువల్ హార్డ్‌వేర్‌లో [CounterFit project](https://github.com/CounterFit-IoT/CounterFit).

ఈ పాఠాలను పూర్తి చేయడానికి మీకు వెబ్‌క్యామ్, మైక్రోఫోన్, అలాగే స్పీకర్‌లు లేదా హెడ్‌ఫోన్‌ల వంటి ఆడియో అవుట్‌పుట్ అవసరం. ఇవి పరికరంలో అంతర్నిర్మితంగా ఉండవచ్చు లేదా బాహ్య పరికరాలై ఉండవచ్చు. ఇవి మీ ఆపరేటింగ్ సిస్టమ్‌తో పనిచేసేలా కాన్ఫిగర్ చేసి, అన్ని అప్లికేషన్‌లలో ఉపయోగించడానికి అందుబాటులో ఉంచాలి.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->