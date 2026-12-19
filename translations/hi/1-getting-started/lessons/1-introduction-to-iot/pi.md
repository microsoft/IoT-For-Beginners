# Raspberry Pi

यह [Raspberry Pi](https://raspberrypi.org) एक सिंगल-बोर्ड कंप्यूटर है। आप कई तरह के उपकरणों और इकोसिस्टम का उपयोग करके सेंसर और एक्चुएटर जोड़ सकते हैं। इन पाठों में हम एक हार्डवेयर इकोसिस्टम का उपयोग करेंगे, जिसे [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)कहा जाता है। आप अपने Pi के लिए कोड लिखेंगे और Python का उपयोग करके Grove सेंसरों तक पहुँचेंगे।

![एक Raspberry Pi 4](../../../../../translated_images/hi/raspberry-pi-4.fd4590d308c3d456.webp)

## सेटअप

यदि आप अपने IoT हार्डवेयर के रूप में Raspberry Pi का उपयोग कर रहे हैं, तो आपके पास दो विकल्प हैं—आप ये सभी पाठ Pi पर सीधे काम करते हुए और कोड लिखते हुए पूरा कर सकते हैं, या फिर 'हेडलेस' Pi से दूरस्थ रूप से जुड़कर अपने कंप्यूटर से कोड लिख सकते हैं।

शुरू करने से पहले, आपको Grove Base Hat को भी अपने Pi से जोड़ना होगा।

### कार्य - सेटअप

अपने Pi पर Grove Base Hat लगाएँ और Pi को कॉन्फ़िगर करें

1. Grove Base Hat को अपने Pi से जोड़ें। Hat का सॉकेट Pi के सभी GPIO पिनों पर फिट होता है। इसे पिनों पर नीचे तक सरकाएँ ताकि यह आधार पर मज़बूती से बैठ जाए। यह Pi के ऊपर बैठता है और उसे ढक लेता है।

    ![Grove Hat लगाना](../../../../../images/pi-grove-hat-fitting.gif)

1. तय करें कि आप अपने Pi को कैसे प्रोग्राम करना चाहते हैं, फिर नीचे दिए गए संबंधित अनुभाग पर जाएँ:

    * [सीधे अपने Pi पर काम करें](#work-directly-on-your-pi)
    * [Pi पर कोड लिखने के लिए दूरस्थ पहुँच](#remote-access-to-code-the-pi)

### सीधे अपने Pi पर काम करें

यदि आप सीधे अपने Pi पर काम करना चाहते हैं, तो Raspberry Pi OS के डेस्कटॉप संस्करण का उपयोग कर सकते हैं और अपने लिए आवश्यक सभी टूल इंस्टॉल कर सकते हैं।

#### कार्य - सीधे अपने Pi पर काम करें

अपने Pi को डेवलपमेंट के लिए सेट अप करें।

1. दिए गए निर्देशों का पालन करें [Raspberry Pi सेटअप गाइड](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) अपने Pi को सेट अप करने के लिए, उसे कीबोर्ड से जोड़ें/माउस/और मॉनिटर से जोड़ें, उसे अपने WiFi या ईथरनेट नेटवर्क से कनेक्ट करें और सॉफ़्टवेयर अपडेट करें।

Grove सेंसरों और एक्चुएटरों का उपयोग करके Pi को प्रोग्राम करने के लिए, आपको ऐसा एडिटर इंस्टॉल करना होगा जिसमें डिवाइस का कोड लिखा जा सके, साथ ही Grove हार्डवेयर के साथ काम करने वाली विभिन्न लाइब्रेरी और टूल भी इंस्टॉल करने होंगे।

1. Pi के रीबूट होने के बाद, ऊपर के मेनू बार में **Terminal** आइकन पर क्लिक करके या *Menu -> Accessories -> Terminal*

1. यह सुनिश्चित करने के लिए कि OS और इंस्टॉल किया गया सॉफ़्टवेयर नवीनतम हैं, निम्न कमांड चलाएँ:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove हार्डवेयर के लिए आवश्यक सभी लाइब्रेरी इंस्टॉल करने के लिए निम्न कमांड चलाएँ:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    इससे सबसे पहले Git इंस्टॉल होगा और Python पैकेज इंस्टॉल करने के लिए Pip भी इंस्टॉल होगा।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. मेनू का उपयोग करके या Terminal में निम्न कमांड चलाकर Pi को रीबूट करें:

    ```sh
    sudo reboot
    ```

1. Pi के रीबूट होने के बाद, Terminal फिर से खोलें और इंस्टॉल करने के लिए निम्न कमांड चलाएँ [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) —यह वह एडिटर है जिसका उपयोग आप Python में अपने डिवाइस का कोड लिखने के लिए करेंगे।

    ```sh
    sudo apt install code
    ```

    इंस्टॉल होने के बाद, VS Code ऊपर के मेनू में उपलब्ध होगा।

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance इंस्टॉल करें। यह VS Code का एक एक्सटेंशन है, जो Python भाषा के लिए सहायता देता है। इसे इंस्टॉल करने के निर्देशों के लिए देखें [Pylance एक्सटेंशन का दस्तावेज़](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) कि इस एक्सटेंशन को VS Code में कैसे इंस्टॉल करें।

### Pi पर कोड लिखने के लिए दूरस्थ पहुँच

Pi पर सीधे कोड लिखने के बजाय, आप इसे 'हेडलेस' चला सकते हैं, यानी यह कीबोर्ड/माउस/और मॉनिटर से जुड़ा नहीं होगा। फिर आप Visual Studio Code का उपयोग करके अपने कंप्यूटर से इसे कॉन्फ़िगर कर सकेंगे और इस पर कोड लिख सकेंगे।

#### Pi OS सेट अप करें

दूरस्थ रूप से कोड लिखने के लिए, Pi OS को SD कार्ड पर इंस्टॉल करना होगा।

##### कार्य - Pi OS सेट अप करें

हेडलेस Pi OS सेट अप करें।

1. डाउनलोड करें **Raspberry Pi Imager** यहाँ से [Raspberry Pi OS सॉफ़्टवेयर पेज](https://www.raspberrypi.org/software/) और इसे इंस्टॉल करें

1. अपने कंप्यूटर में SD कार्ड डालें। ज़रूरत हो तो अडैप्टर का उपयोग करें

1. Raspberry Pi Imager लॉन्च करें

1. Raspberry Pi Imager में, चुनें **CHOOSE OS** बटन, फिर चुनें *Raspberry Pi OS (Other)*, इसके बाद चुनें *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager, जिसमें Raspberry Pi OS Lite चुना गया है](../../../../../translated_images/hi/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite, Raspberry Pi OS का ऐसा संस्करण है जिसमें डेस्कटॉप UI या UI-आधारित टूल नहीं होते। हेडलेस Pi के लिए इनकी ज़रूरत नहीं होती, और इससे इंस्टॉलेशन छोटा तथा बूट होने का समय कम हो जाता है।

1. चुनें **CHOOSE STORAGE** बटन, फिर अपना SD कार्ड चुनें

1. लॉन्च करें **Advanced Options** दबाकर `Ctrl+Shift+X`। इन विकल्पों से SD कार्ड पर इमेज लिखने से पहले Raspberry Pi OS को कुछ हद तक कॉन्फ़िगर किया जा सकता है।

    1. चेक करें **Enable SSH** चेकबॉक्स और इसके लिए पासवर्ड सेट करें `pi` उपयोगकर्ता। यही वह पासवर्ड है जिसका उपयोग आप बाद में Pi में लॉग इन करने के लिए करेंगे।

    1. यदि आप WiFi के माध्यम से Pi से जुड़ने की योजना बना रहे हैं, तो चेक करें **Configure WiFi** चेकबॉक्स, फिर अपना WiFi SSID और पासवर्ड दर्ज करें और अपना WiFi देश चुनें। यदि आप ईथरनेट केबल का उपयोग करेंगे, तो यह करने की ज़रूरत नहीं है। सुनिश्चित करें कि आप जिस नेटवर्क से जुड़ रहे हैं, वही नेटवर्क आपके कंप्यूटर पर भी है।

    1. चेक करें **Set locale settings** चेकबॉक्स और अपना देश तथा समय क्षेत्र सेट करें

    1. चुनें **SAVE** बटन

1. चुनें **WRITE** बटन, ताकि OS SD कार्ड पर लिखा जा सके। यदि आप macOS का उपयोग कर रहे हैं, तो आपसे अपना पासवर्ड दर्ज करने के लिए कहा जाएगा, क्योंकि डिस्क इमेज लिखने वाले अंतर्निहित टूल को विशेष अधिकारों की आवश्यकता होती है।

OS SD कार्ड पर लिखा जाएगा। प्रक्रिया पूरी होने पर OS कार्ड को बाहर निकाल देगा और आपको सूचित करेगा। अपने कंप्यूटर से SD कार्ड निकालें, उसे Pi में डालें, Pi को चालू करें और सही ढंग से बूट होने के लिए लगभग 2 मिनट प्रतीक्षा करें।

#### Pi से कनेक्ट करें

अगला चरण Pi को दूरस्थ रूप से एक्सेस करना है। आप यह कर सकते हैं `ssh`का उपयोग करके, जो macOS, Linux और Windows के नए संस्करणों में उपलब्ध है।

##### कार्य - Pi से कनेक्ट करें

Pi को दूरस्थ रूप से एक्सेस करें।

1. Terminal या Command Prompt खोलें और Pi से कनेक्ट करने के लिए निम्न कमांड दर्ज करें:

    ```sh
    ssh pi@raspberrypi.local
    ```

    यदि आप Windows का पुराना संस्करण उपयोग कर रहे हैं, जिसमें `ssh` इंस्टॉल नहीं है, तो OpenSSH का उपयोग कर सकते हैं। इंस्टॉलेशन के निर्देश यहाँ मिलेंगे [OpenSSH इंस्टॉलेशन दस्तावेज़](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. इससे आपका Pi कनेक्ट हो जाना चाहिए और आपसे पासवर्ड माँगा जाएगा।

    अपने नेटवर्क पर कंप्यूटरों को खोजने के लिए `<hostname>.local` का उपयोग करने की सुविधा Linux और Windows में अपेक्षाकृत हाल ही में जोड़ी गई है। यदि आप Linux या Windows का उपयोग कर रहे हैं और Hostname न मिलने की त्रुटियाँ आती हैं, तो ZeroConf नेटवर्किंग सक्षम करने के लिए आपको अतिरिक्त सॉफ़्टवेयर इंस्टॉल करना होगा (जिसे Apple, Bonjour भी कहता है):

    1. यदि आप Linux का उपयोग कर रहे हैं, तो निम्न कमांड का उपयोग करके Avahi इंस्टॉल करें:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. यदि आप Windows का उपयोग कर रहे हैं, तो ZeroConf सक्षम करने का सबसे आसान तरीका है इंस्टॉल करना [Windows के लिए Bonjour Print Services](http://support.apple.com/kb/DL999)। आप यह भी इंस्टॉल कर सकते हैं [Windows के लिए iTunes](https://www.apple.com/itunes/download/) इस उपयोगिता का नया संस्करण पाने के लिए (जो अलग से उपलब्ध नहीं है).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager के Advanced Options में सेट किया गया पासवर्ड दर्ज करें

#### Pi पर सॉफ़्टवेयर कॉन्फ़िगर करें

Pi से कनेक्ट होने के बाद, आपको यह सुनिश्चित करना होगा कि OS नवीनतम है और Grove हार्डवेयर के साथ काम करने वाली विभिन्न लाइब्रेरी और टूल इंस्टॉल करने होंगे।

##### कार्य - Pi पर सॉफ़्टवेयर कॉन्फ़िगर करें

इंस्टॉल किए गए Pi सॉफ़्टवेयर को कॉन्फ़िगर करें और Grove लाइब्रेरी इंस्टॉल करें।

1. अपने `ssh` सेशन में, Pi को अपडेट करने और फिर रीबूट करने के लिए निम्न कमांड चलाएँ:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi अपडेट होकर रीबूट होगा। `ssh` Pi रीबूट होने पर सेशन समाप्त हो जाएगा, इसलिए लगभग 30 सेकंड प्रतीक्षा करें और फिर से कनेक्ट करें।

1. फिर से कनेक्ट किए गए अपने `ssh` सेशन में, Grove हार्डवेयर के लिए आवश्यक सभी लाइब्रेरी इंस्टॉल करने हेतु निम्न कमांड चलाएँ:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    इससे सबसे पहले Git इंस्टॉल होगा और Python पैकेज इंस्टॉल करने के लिए Pip भी इंस्टॉल होगा।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. निम्न कमांड चलाकर Pi को रीबूट करें:

    ```sh
    sudo reboot
    ```

    यह `ssh` सेशन Pi के रीबूट होने पर समाप्त हो जाएगा। फिर से कनेक्ट करने की ज़रूरत नहीं है।

#### दूरस्थ पहुँच के लिए VS Code कॉन्फ़िगर करें

Pi कॉन्फ़िगर हो जाने के बाद, आप अपने कंप्यूटर से Visual Studio Code (VS Code) का उपयोग करके उससे कनेक्ट कर सकते हैं। यह एक मुफ़्त डेवलपर टेक्स्ट एडिटर है, जिसका उपयोग आप Python में अपने डिवाइस का कोड लिखने के लिए करेंगे।

##### कार्य - दूरस्थ पहुँच के लिए VS Code कॉन्फ़िगर करें

आवश्यक सॉफ़्टवेयर इंस्टॉल करें और अपने Pi से दूरस्थ रूप से कनेक्ट करें।

1. इन निर्देशों का पालन करके अपने कंप्यूटर पर VS Code इंस्टॉल करें [VS Code का दस्तावेज़](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. में दिए निर्देशों का पालन करें [SSH का उपयोग करके VS Code Remote Development का दस्तावेज़](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) आवश्यक घटक इंस्टॉल करने के लिए

1. इन्हीं निर्देशों का पालन करके VS Code को Pi से कनेक्ट करें

1. कनेक्ट होने के बाद, निर्देशों का पालन करें [एक्सटेंशन प्रबंधित करने के](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) निर्देशों में दिए गए अनुसार इंस्टॉल करें [Pylance एक्सटेंशन](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Pi पर दूरस्थ रूप से

## हैलो वर्ल्ड

नई प्रोग्रामिंग भाषा या तकनीक सीखना शुरू करते समय, परंपरागत रूप से 'Hello World' एप्लिकेशन बनाया जाता है—एक छोटा एप्लिकेशन जो इस तरह का पाठ दिखाता है `"Hello World"` यह दिखाने के लिए कि सभी टूल सही ढंग से कॉन्फ़िगर किए गए हैं।

Pi के लिए Hello World ऐप यह सुनिश्चित करेगा कि Python और Visual Studio Code सही ढंग से इंस्टॉल किए गए हैं।

यह ऐप नाम के एक फ़ोल्डर में होगा `nightlight`और इस असाइनमेंट के बाद के हिस्सों में नाइटलाइट ऐप बनाने के लिए अलग-अलग कोड के साथ इसका फिर से उपयोग किया जाएगा।

### कार्य - हैलो वर्ल्ड

Hello World ऐप बनाएँ।

1. VS Code लॉन्च करें—या तो सीधे Pi पर, या अपने कंप्यूटर पर और Remote SSH एक्सटेंशन का उपयोग करके Pi से कनेक्ट होकर

1. VS Code टर्मिनल खोलने के लिए चुनें *टर्मिनल -> नया टर्मिनल, या दबाकर `` CTRL+` ``. यह खुलेगा `pi` उपयोगकर्ता की होम डायरेक्टरी में।

1. अपने कोड के लिए एक डायरेक्टरी बनाने और उसमें `app.py` नाम की Python फ़ाइल बनाने के लिए निम्नलिखित कमांड चलाएँ:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. इस फ़ोल्डर को VS Code में खोलने के लिए चुनें *फ़ाइल -> खोलें...* और *nightlight* फ़ोल्डर चुनें, फिर **ठीक है**

    ![nightlight फ़ोल्डर दिखाता VS Code का खुला संवाद](../../../../../translated_images/hi/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. खोलें `app.py` फ़ाइल को VS Code एक्सप्लोरर से और निम्नलिखित कोड जोड़ें:

    ```python
    print('Hello World!')
    ```

    यह `print` फ़ंक्शन इसमें पास की गई किसी भी चीज़ को कंसोल में प्रिंट करता है।

1. VS Code टर्मिनल से, अपना Python ऐप चलाने के लिए निम्नलिखित चलाएँ:

    ```sh
    python app.py
    ```

    > 💁 आपको स्पष्ट रूप से `python3` इस कोड को चलाने के लिए कॉल करना पड़ सकता है, यदि आपके पास Python 3 के साथ-साथ Python 2 भी इंस्टॉल है (नवीनतम संस्करण). यदि आपके पास Python2 इंस्टॉल है, तो `python` का उपयोग करने पर Python 3 के बजाय Python 2 चलेगा। डिफ़ॉल्ट रूप से, Raspberry Pi OS के नवीनतम संस्करणों में केवल Python 3 इंस्टॉल होता है।

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 आप यह कोड [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) फ़ोल्डर में पा सकते हैं।

😀 आपका 'Hello World' प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->