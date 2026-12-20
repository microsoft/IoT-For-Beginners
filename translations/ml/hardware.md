# ഹാർഡ്‌വെയർ

IoT-യിലെ **T** എന്നത് **Things** ആണ്; നമുക്ക് ചുറ്റുമുള്ള ലോകവുമായി ഇടപഴകുന്ന ഉപകരണങ്ങളെയാണ് ഇത് സൂചിപ്പിക്കുന്നത്. ഓരോ പ്രോജക്റ്റും വിദ്യാർത്ഥികൾക്കും ഹോബിയിസ്റ്റുകൾക്കും ലഭ്യമായ യഥാർത്ഥ ലോക ഹാർഡ്‌വെയറിനെ അടിസ്ഥാനമാക്കിയുള്ളതാണ്. വ്യക്തിഗത മുൻഗണന, പ്രോഗ്രാമിംഗ് ഭാഷയെക്കുറിച്ചുള്ള അറിവ് അല്ലെങ്കിൽ താൽപ്പര്യം, പഠനലക്ഷ്യങ്ങൾ, ലഭ്യത എന്നിവയെ ആശ്രയിച്ച് ഉപയോഗിക്കാൻ IoT ഹാർഡ്‌വെയറിന്റെ രണ്ട് വഴികളുണ്ട്. ഹാർഡ്‌വെയർ ലഭ്യമല്ലാത്തവർക്കോ വാങ്ങുന്നതിന് മുമ്പ് കൂടുതൽ അറിയാൻ ആഗ്രഹിക്കുന്നവർക്കോ ഉപയോഗിക്കാനായി ഒരു ‘വെർച്വൽ ഹാർഡ്‌വെയർ’ പതിപ്പും നൽകിയിട്ടുണ്ട്.

> 💁 അസൈൻമെന്റുകൾ പൂർത്തിയാക്കാൻ IoT ഹാർഡ്‌വെയർ വാങ്ങേണ്ടതില്ല. വെർച്വൽ IoT ഹാർഡ്‌വെയർ ഉപയോഗിച്ച് എല്ലാം ചെയ്യാം.

ഭൗതിക ഹാർഡ്‌വെയറിനുള്ള തിരഞ്ഞെടുപ്പുകൾ Arduino അല്ലെങ്കിൽ Raspberry Pi ആണ്. ഓരോ പ്ലാറ്റ്‌ഫോമിനും അതിന്റേതായ ഗുണങ്ങളും ദോഷങ്ങളുമുണ്ട്; തുടക്കത്തിലെ പാഠങ്ങളിലൊന്നിൽ ഇവയെല്ലാം വിവരിച്ചിട്ടുണ്ട്. ഹാർഡ്‌വെയർ പ്ലാറ്റ്‌ഫോം ഇതിനകം തിരഞ്ഞെടുത്തിട്ടില്ലെങ്കിൽ, ഏത് പ്ലാറ്റ്‌ഫോമാണ് പഠിക്കാൻ കൂടുതൽ താൽപ്പര്യമെന്ന് തീരുമാനിക്കാൻ [ആദ്യ പ്രോജക്റ്റിലെ രണ്ടാം പാഠം](./1-getting-started/lessons/2-deeper-dive/README.md) പരിശോധിക്കാം.

പാഠങ്ങളുടെയും അസൈൻമെന്റുകളുടെയും സങ്കീർണ്ണത കുറയ്ക്കുന്നതിനാണ് ഈ പ്രത്യേക ഹാർഡ്‌വെയർ തിരഞ്ഞെടുത്തത്. മറ്റ് ഹാർഡ്‌വെയറുകളും പ്രവർത്തിച്ചേക്കാമെങ്കിലും, അധിക ഹാർഡ്‌വെയറില്ലാതെ എല്ലാ അസൈൻമെന്റുകളും നിങ്ങളുടെ ഉപകരണത്തിൽ പിന്തുണയ്ക്കുമെന്ന് ഉറപ്പുനൽകാനാവില്ല. ഉദാഹരണത്തിന്, Arduino ഉപകരണങ്ങളിൽ പലതിനും WiFi ഇല്ല; ക്ലൗഡിലേക്ക് കണക്റ്റുചെയ്യാൻ ഇത് ആവശ്യമാണ്. WiFi ഉൾനിർമ്മിതമായതിനാലാണ് Wio Terminal തിരഞ്ഞെടുത്തത്.

മണ്ണോ ചട്ടിച്ചെടിയോ, പഴങ്ങളോ പച്ചക്കറികളോ പോലുള്ള സാങ്കേതികേതരമായ കുറച്ച് വസ്തുക്കളും നിങ്ങൾക്ക് ആവശ്യമാണ്.

## കിറ്റുകൾ വാങ്ങുക

![Seeed studios ലോഗോ](../../translated_images/ml/seeed-logo.74732b6b482b6e8e.webp)

എല്ലാ ഹാർഡ്‌വെയറുകളും വാങ്ങാൻ എളുപ്പമുള്ള കിറ്റുകളായി ലഭ്യമാക്കാൻ Seeed Studios വളരെ ദയയോടെ തയ്യാറായിട്ടുണ്ട്:

### Arduino - Wio Terminal

**[Seeed, Microsoft എന്നിവരോടൊപ്പം തുടക്കക്കാർക്കായുള്ള IoT - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal ഹാർഡ്‌വെയർ കിറ്റ്](../../translated_images/ml/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed, Microsoft എന്നിവരോടൊപ്പം തുടക്കക്കാർക്കായുള്ള IoT - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal ഹാർഡ്‌വെയർ കിറ്റ്](../../translated_images/ml/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino-യുടെ എല്ലാ ഉപകരണ കോഡും C++-ലാണ്. എല്ലാ അസൈൻമെന്റുകളും പൂർത്തിയാക്കാൻ നിങ്ങൾക്ക് താഴെപ്പറയുന്നവ ആവശ്യമാണ്:

### Arduino ഹാർഡ്‌വെയർ

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *ഐച്ഛികം* - USB-C കേബിൾ അല്ലെങ്കിൽ USB-A മുതൽ USB-C വരെയുള്ള അഡാപ്റ്റർ. Wio Terminal-ൽ USB-C പോർട്ടുണ്ട്; കൂടാതെ USB-C മുതൽ USB-A വരെയുള്ള കേബിളും ഇതോടൊപ്പം ലഭിക്കും. നിങ്ങളുടെ PC അല്ലെങ്കിൽ Mac-ൽ USB-C പോർട്ടുകൾ മാത്രമാണുള്ളതെങ്കിൽ USB-C കേബിളോ USB-A മുതൽ USB-C വരെയുള്ള അഡാപ്റ്ററോ ആവശ്യമാണ്.

### Arduino-നുള്ള പ്രത്യേക സെൻസറുകളും ആക്ചുവേറ്ററുകളും

ഇവ Wio Terminal Arduino ഉപകരണം ഉപയോഗിക്കുന്നതിനുള്ളവയാണ്; Raspberry Pi ഉപയോഗിക്കുന്നവർക്ക് പ്രസക്തമല്ല.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [ബ്രെഡ്‌ബോർഡ് ജമ്പർ വയറുകൾ](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mm ജാക്കുള്ള ഹെഡ്‌ഫോണുകളോ മറ്റൊരു സ്പീക്കറോ, അല്ലെങ്കിൽ താഴെപ്പറയുന്നതുപോലുള്ള JST സ്പീക്കറോ:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB അല്ലെങ്കിൽ അതിൽ കുറഞ്ഞ ശേഷിയുള്ള microSD Card; കമ്പ്യൂട്ടറിൽ SD കാർഡ് ഉപയോഗിക്കാൻ ബിൽറ്റ്-ഇൻ കണക്റ്റർ ഇല്ലെങ്കിൽ അതിനുള്ള ഒരു കണക്റ്ററും വേണം. **ശ്രദ്ധിക്കുക** - Wio Terminal 16GB വരെയുള്ള SD കാർഡുകൾ മാത്രമേ പിന്തുണയ്ക്കൂ; അതിൽ കൂടുതലുള്ള ശേഷിയുള്ളവ പിന്തുണയ്ക്കില്ല.

## Raspberry Pi

Raspberry Pi-യുടെ എല്ലാ ഉപകരണ കോഡും Python-ലാണ്. എല്ലാ അസൈൻമെന്റുകളും പൂർത്തിയാക്കാൻ നിങ്ങൾക്ക് താഴെപ്പറയുന്നവ ആവശ്യമാണ്:

### Raspberry Pi ഹാർഡ്‌വെയർ

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 ഈ പാഠങ്ങളിലെ അസൈൻമെന്റുകൾക്കായി Pi 2B-യും അതിനു ശേഷമുള്ള പതിപ്പുകളും പ്രവർത്തിക്കണം. Pi-യിൽ നേരിട്ട് VS Code പ്രവർത്തിപ്പിക്കാനാണ് ഉദ്ദേശിക്കുന്നതെങ്കിൽ, 2GB അല്ലെങ്കിൽ അതിലധികം RAM ഉള്ള Pi 4 ആവശ്യമാണ്. Pi വിദൂരമായി ആക്‌സസ് ചെയ്യാനാണെങ്കിൽ, Pi 2B-യും അതിനു ശേഷമുള്ള ഏതൊരു പതിപ്പും പ്രവർത്തിക്കും.
* microSD Card (microSD Card ഉൾപ്പെടുന്ന Raspberry Pi കിറ്റുകൾ ലഭ്യമാണ്); കമ്പ്യൂട്ടറിൽ SD കാർഡ് ഉപയോഗിക്കാൻ ബിൽറ്റ്-ഇൻ കണക്റ്റർ ഇല്ലെങ്കിൽ അതിനുള്ള ഒരു കണക്റ്ററും വേണം.
* USB പവർ സപ്ലൈ (പവർ സപ്ലൈ ഉൾപ്പെടുന്ന Raspberry Pi 4 കിറ്റുകൾ ലഭ്യമാണ്). Raspberry Pi 4 ആണ് ഉപയോഗിക്കുന്നതെങ്കിൽ USB-C പവർ സപ്ലൈ വേണം; പഴയ ഉപകരണങ്ങൾക്ക് micro-USB പവർ സപ്ലൈ ആവശ്യമാണ്.

### Raspberry Pi-നുള്ള പ്രത്യേക സെൻസറുകളും ആക്ചുവേറ്ററുകളും

ഇവ Raspberry Pi ഉപയോഗിക്കുന്നതിനുള്ളവയാണ്; Arduino ഉപകരണം ഉപയോഗിക്കുന്നവർക്ക് പ്രസക്തമല്ല.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* മൈക്രോഫോണും സ്പീക്കറും:

  താഴെപ്പറയുന്നവയിൽ ഒന്ന് ഉപയോഗിക്കുക (അല്ലെങ്കിൽ തത്തുല്യമായത്):
  * USB സ്പീക്കറോടുകൂടിയ ഏതെങ്കിലും USB മൈക്രോഫോൺ, 3.5mm ജാക്ക് കേബിളുള്ള സ്പീക്കർ, അല്ലെങ്കിൽ സ്പീക്കറുകളുള്ള മോണിറ്ററിലേക്കോ ടിവിയിലേക്കോ Raspberry Pi കണക്റ്റുചെയ്തിട്ടുണ്ടെങ്കിൽ HDMI ഓഡിയോ ഔട്ട്‌പുട്ട്
  * ബിൽറ്റ്-ഇൻ മൈക്രോഫോണുള്ള ഏതെങ്കിലും USB ഹെഡ്‌സെറ്റ്
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) ഇതിനൊപ്പം
    * 3.5mm ജാക്കുള്ള ഹെഡ്‌ഫോണുകളോ മറ്റൊരു സ്പീക്കറോ, അല്ലെങ്കിൽ താഴെപ്പറയുന്നതുപോലുള്ള JST സ്പീക്കറോ:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove ലൈറ്റ് സെൻസർ](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove ബട്ടൺ](https://www.seeedstudio.com/Grove-Button.html)

## സെൻസറുകളും ആക്ചുവേറ്ററുകളും

ആവശ്യമായ മിക്ക സെൻസറുകളും ആക്ചുവേറ്ററുകളും Arduino, Raspberry Pi പഠനപാതകളിൽ ഒരുപോലെ ഉപയോഗിക്കുന്നു:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove ഈർപ്പവും താപനിലയും അളക്കുന്ന സെൻസർ](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove കപ്പാസിറ്റീവ് മണ്ണിലെ ഈർപ്പ സെൻസർ](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove റിലേ](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove Time of flight ദൂര സെൻസർ](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## ഐച്ഛിക ഹാർഡ്‌വെയർ

ഓട്ടോമാറ്റിക് നനയ്ക്കലിനെക്കുറിച്ചുള്ള പാഠങ്ങൾ റിലേ ഉപയോഗിച്ചാണ് പ്രവർത്തിക്കുന്നത്. ഒരു ഐച്ഛികമായി, താഴെപ്പറയുന്ന ഹാർഡ്‌വെയർ ഉപയോഗിച്ച് ഈ റിലേ USB വഴി പവർ ചെയ്യുന്ന വാട്ടർ പമ്പുമായി ബന്ധിപ്പിക്കാം.

* [6V വാട്ടർ പമ്പ്](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB ടെർമിനൽ](https://www.adafruit.com/product/3628)
* സിലിക്കൺ കുഴലുകൾ
* ചുവപ്പും കറുപ്പും വയറുകൾ
* ചെറിയ ഫ്ലാറ്റ്-ഹെഡ് സ്ക്രൂഡ്രൈവർ

## വെർച്വൽ ഹാർഡ്‌വെയർ

വെർച്വൽ ഹാർഡ്‌വെയർ മാർഗത്തിൽ Python-ൽ നടപ്പാക്കിയ സെൻസറുകൾക്കും ആക്ചുവേറ്ററുകൾക്കുമുള്ള സിമുലേറ്ററുകൾ ലഭ്യമാകും. നിങ്ങളുടെ ഹാർഡ്‌വെയർ ലഭ്യതയെ ആശ്രയിച്ച്, Mac അല്ലെങ്കിൽ PC പോലുള്ള സാധാരണ വികസന ഉപകരണത്തിൽ ഇത് പ്രവർത്തിപ്പിക്കാം; അല്ലെങ്കിൽ Raspberry Pi-യിൽ പ്രവർത്തിപ്പിച്ച് കൈവശമില്ലാത്ത ഹാർഡ്‌വെയർ മാത്രം സിമുലേറ്റ് ചെയ്യാം. ഉദാഹരണത്തിന്, Raspberry Pi ക്യാമറ ഉണ്ടെങ്കിലും Grove സെൻസറുകൾ ഇല്ലെങ്കിൽ, Pi-യിൽ വെർച്വൽ ഉപകരണ കോഡ് പ്രവർത്തിപ്പിച്ച് Grove സെൻസറുകൾ സിമുലേറ്റ് ചെയ്യുന്നതിനൊപ്പം ഭൗതിക ക്യാമറ ഉപയോഗിക്കാനും കഴിയും.

വെർച്വൽ ഹാർഡ്‌വെയർ ഉപയോഗിക്കുന്നത് [CounterFit project](https://github.com/CounterFit-IoT/CounterFit).

ഈ പാഠങ്ങൾ പൂർത്തിയാക്കാൻ വെബ്‌ക്യാം, മൈക്രോഫോൺ, സ്പീക്കറുകളോ ഹെഡ്‌ഫോണുകളോ പോലുള്ള ഓഡിയോ ഔട്ട്‌പുട്ട് എന്നിവ ആവശ്യമാണ്. ഇവ ഉപകരണത്തിൽ ബിൽറ്റ്-ഇൻ ആയിരിക്കാം അല്ലെങ്കിൽ ബാഹ്യമായിരിക്കാം; നിങ്ങളുടെ ഓപ്പറേറ്റിംഗ് സിസ്റ്റവുമായി പ്രവർത്തിക്കാനായി ക്രമീകരിച്ചിരിക്കണം, കൂടാതെ എല്ലാ ആപ്ലിക്കേഷനുകളിൽനിന്നും ഉപയോഗിക്കാൻ ലഭ്യമായിരിക്കണം.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->