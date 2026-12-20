# Raspberry Pi

यो [Raspberry Pi](https://raspberrypi.org) एकल-बोर्ड कम्प्युटर हो। विभिन्न उपकरण र इकोसिस्टम प्रयोग गरेर तपाईंले सेन्सर र एक्ट्युएटरहरू थप्न सक्नुहुन्छ। यी पाठहरूका लागि हामी [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)भनिने हार्डवेयर इकोसिस्टम प्रयोग गर्नेछौँ। तपाईंले आफ्नो Pi मा कोड लेख्नुहुनेछ र Python प्रयोग गरेर Grove सेन्सरहरू चलाउनुहुनेछ।

![Raspberry Pi 4](../../../../../translated_images/ne/raspberry-pi-4.fd4590d308c3d456.webp)

## सेटअप

यदि तपाईं IoT हार्डवेयरका रूपमा Raspberry Pi प्रयोग गर्दै हुनुहुन्छ भने, तपाईंसँग दुई विकल्प छन्—यी सबै पाठहरू पूरा गर्दै Pi मै कोड लेख्ने, वा Pi लाई 'हेडलेस' बनाएर आफ्नो कम्प्युटरबाट टाढैबाट जडान गरी कोड लेख्ने।

सुरु गर्नुअघि, तपाईंले Grove Base Hat पनि आफ्नो Pi मा जडान गर्नुपर्छ।

### कार्य — सेटअप

आफ्नो Pi मा Grove base hat जडान गर्नुहोस् र Pi कन्फिगर गर्नुहोस्

1. आफ्नो Pi मा Grove base hat जडान गर्नुहोस्। Hat को सकेट Pi का सबै GPIO पिनमाथि अट्छ। यसलाई पिनहरूमा पूरै तलसम्म सारेर आधारमा बलियोसँग बसाल्नुहोस्। यो Pi माथि बस्छ र त्यसलाई ढाक्छ।

    ![Grove hat जडान गर्दै](../../../../../images/pi-grove-hat-fitting.gif)

1. तपाईं आफ्नो Pi कसरी प्रोग्राम गर्न चाहनुहुन्छ भन्ने निर्णय गर्नुहोस् र तलको सम्बन्धित खण्डमा जानुहोस्:

    * [आफ्नो Pi मै काम गर्नुहोस्](#work-directly-on-your-pi)
    * [Pi मा कोड लेख्न टाढैबाट जडान गर्नुहोस्](#remote-access-to-code-the-pi)

### आफ्नो Pi मै काम गर्नुहोस्

यदि तपाईं आफ्नो Pi मै काम गर्न चाहनुहुन्छ भने, Raspberry Pi OS को डेस्कटप संस्करण प्रयोग गर्न सक्नुहुन्छ र आवश्यक सबै उपकरणहरू स्थापना गर्न सक्नुहुन्छ।

#### कार्य — आफ्नो Pi मै काम गर्नुहोस्

विकासका लागि आफ्नो Pi सेटअप गर्नुहोस्।

1. निर्देशनहरू पालना गर्नुहोस्: [Raspberry Pi सेटअप मार्गदर्शिका](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) आफ्नो Pi सेटअप गर्न, त्यसमा किबोर्ड/माउस/र मोनिटर जडान गर्नुहोस्, WiFi वा इथरनेट नेटवर्कमा जोड्नुहोस् र सफ्टवेयर अद्यावधिक गर्नुहोस्।

Grove सेन्सर र एक्ट्युएटर प्रयोग गरेर Pi प्रोग्राम गर्न, उपकरणका लागि कोड लेख्न सकिने सम्पादक र Grove हार्डवेयरसँग काम गर्ने विभिन्न लाइब्रेरी तथा उपकरणहरू स्थापना गर्नुपर्नेछ।

1. Pi पुनः सुरु भएपछि, माथिल्लो मेनुबारमा रहेको **Terminal** आइकनमा क्लिक गरेर वा *Menu -> Accessories -> Terminal*

1. OS र स्थापित सफ्टवेयर अद्यावधिक छन् भनी सुनिश्चित गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove हार्डवेयरका लागि आवश्यक सबै लाइब्रेरीहरू स्थापना गर्न निम्न आदेशहरू चलाउनुहोस्:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    यसले Python प्याकेजहरू स्थापना गर्न Git र Pip स्थापना गरेर सुरु गर्छ।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. मेनु प्रयोग गरेर वा Terminal मा निम्न आदेश चलाएर Pi पुनः सुरु गर्नुहोस्:

    ```sh
    sudo reboot
    ```

1. Pi पुनः सुरु भएपछि, Terminal फेरि खोल्नुहोस् र स्थापना गर्न निम्न आदेश चलाउनुहोस्: [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) यो Python मा उपकरणका लागि कोड लेख्न तपाईंले प्रयोग गर्ने सम्पादक हो।

    ```sh
    sudo apt install code
    ```

    यो स्थापना भएपछि, VS Code माथिल्लो मेनुमा उपलब्ध हुनेछ।

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance स्थापना गर्नुहोस्। यो VS Code को एक्स्टेन्सन हो, जसले Python भाषाको समर्थन उपलब्ध गराउँछ। यस एक्स्टेन्सनलाई VS Code मा स्थापना गर्ने निर्देशनका लागि [Pylance एक्स्टेन्सनको दस्तावेज](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) हेर्नुहोस्।

### Pi मा कोड लेख्न टाढैबाट जडान गर्नुहोस्

Pi मै कोड लेख्नुको सट्टा, यसलाई किबोर्ड/माउस/र मोनिटरमा नजोडी 'हेडलेस' रूपमा चलाउन सक्नुहुन्छ, अनि आफ्नो कम्प्युटरबाट Visual Studio Code प्रयोग गरी यसलाई कन्फिगर र प्रोग्राम गर्न सक्नुहुन्छ।

#### Pi OS सेटअप गर्नुहोस्

टाढैबाट कोड लेख्न, SD Card मा Pi OS स्थापना गर्नुपर्छ।

##### कार्य — Pi OS सेटअप गर्नुहोस्

हेडलेस Pi OS सेटअप गर्नुहोस्।

1. डाउनलोड गर्नुहोस्: **Raspberry Pi Imager** यहाँबाट: [Raspberry Pi OS सफ्टवेयर पृष्ठ](https://www.raspberrypi.org/software/) र यसलाई स्थापना गर्नुहोस्

1. आवश्यक परे एडाप्टर प्रयोग गरेर आफ्नो कम्प्युटरमा SD card घुसाउनुहोस्

1. Raspberry Pi Imager खोल्नुहोस्

1. Raspberry Pi Imager मा **CHOOSE OS** बटन छान्नुहोस्, त्यसपछि छान्नुहोस्: *Raspberry Pi OS (Other)*, पछि *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Lite चयन गरिएको Raspberry Pi Imager](../../../../../translated_images/ne/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite भनेको डेस्कटप UI वा UI-आधारित उपकरण नभएको Raspberry Pi OS को संस्करण हो। हेडलेस Pi का लागि यी आवश्यक हुँदैनन्, र यसले स्थापना आकार घटाउनुका साथै बुट हुने समय पनि कम गर्छ।

1. छान्नुहोस्: **CHOOSE STORAGE** बटन, त्यसपछि आफ्नो SD card छान्नुहोस्

1. खोल्नुहोस्: **Advanced Options** थिचेर `Ctrl+Shift+X`. यी विकल्पहरूले Raspberry Pi OS लाई SD card मा लेख्नुअघि केही सेटिङहरू पहिल्यै कन्फिगर गर्न दिन्छन्।

    1. छान्नुहोस्: **Enable SSH** चेक बाकस, अनि `pi` प्रयोगकर्ताका लागि पासवर्ड सेट गर्नुहोस्। पछि Pi मा लग इन गर्न यही पासवर्ड प्रयोग गर्नुहुनेछ।

    1. यदि तपाईं Pi मा WiFi मार्फत जडान गर्ने योजना बनाउँदै हुनुहुन्छ भने **Configure WiFi** चेक बाकस छान्नुहोस्, आफ्नो WiFi SSID र पासवर्ड प्रविष्ट गर्नुहोस्, अनि आफ्नो WiFi देश छान्नुहोस्। इथरनेट केबल प्रयोग गर्ने भए यो गर्नुपर्दैन। तपाईंले जडान गर्ने नेटवर्क तपाईंको कम्प्युटर जोडिएको नेटवर्क नै हो भनी सुनिश्चित गर्नुहोस्।

    1. छान्नुहोस्: **Set locale settings** चेक बाकस, अनि आफ्नो देश र समय क्षेत्र सेट गर्नुहोस्

    1. छान्नुहोस्: **SAVE** बटन

1. छान्नुहोस्: **WRITE** SD card मा OS लेख्न बटन थिच्नुहोस्। यदि तपाईं macOS प्रयोग गर्दै हुनुहुन्छ भने, डिस्क इमेज लेख्ने आधारभूत उपकरणलाई विशेषाधिकारयुक्त पहुँच चाहिने भएकाले तपाईंलाई आफ्नो पासवर्ड प्रविष्ट गर्न भनिनेछ।

OS SD card मा लेखिनेछ। पूरा भएपछि OS ले card निकाल्नेछ र तपाईंलाई सूचना दिनेछ। आफ्नो कम्प्युटरबाट SD card निकालेर Pi मा घुसाउनुहोस्, Pi लाई पावर दिनुहोस् र राम्ररी बुट हुन लगभग २ मिनेट पर्खनुहोस्।

#### Pi मा जडान गर्नुहोस्

अर्को चरण Pi मा टाढैबाट पहुँच गर्नु हो। यो काम तपाईं `ssh`प्रयोग गरेर गर्न सक्नुहुन्छ, जुन macOS, Linux र Windows का नयाँ संस्करणहरूमा उपलब्ध छ।

##### कार्य — Pi मा जडान गर्नुहोस्

Pi मा टाढैबाट पहुँच गर्नुहोस्।

1. Terminal वा Command Prompt खोल्नुहोस् र Pi मा जडान गर्न निम्न आदेश प्रविष्ट गर्नुहोस्:

    ```sh
    ssh pi@raspberrypi.local
    ```

    यदि तपाईं Windows को पुरानो संस्करण प्रयोग गर्दै हुनुहुन्छ र त्यसमा `ssh` स्थापित छैन भने OpenSSH प्रयोग गर्न सक्नुहुन्छ। स्थापना गर्ने निर्देशनहरू यहाँ छन्: [OpenSSH स्थापना दस्तावेज](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. यसले तपाईंलाई Pi मा जडान गरी पासवर्ड माग्नुपर्छ।

    आफ्नो नेटवर्कमा रहेका कम्प्युटरहरू फेला पार्न `<hostname>.local` प्रयोग गर्ने सुविधा Linux र Windows मा तुलनात्मक रूपमा हालै थपिएको हो। यदि तपाईं Linux वा Windows प्रयोग गर्दै हुनुहुन्छ र Hostname फेला नपरेकोसम्बन्धी त्रुटि देखिन्छ भने, ZeroConf नेटवर्किङ सक्षम गर्न थप सफ्टवेयर स्थापना गर्नुपर्नेछ (जसलाई Apple ले Bonjour पनि भन्छ):

    1. यदि तपाईं Linux प्रयोग गर्दै हुनुहुन्छ भने, निम्न आदेश प्रयोग गरेर Avahi स्थापना गर्नुहोस्:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. यदि तपाईं Windows प्रयोग गर्दै हुनुहुन्छ भने, ZeroConf सक्षम गर्ने सबैभन्दा सजिलो उपाय स्थापना गर्नु हो: [Windows का लागि Bonjour Print Services](http://support.apple.com/kb/DL999). तपाईं स्थापना गर्न पनि सक्नुहुन्छ: [Windows का लागि iTunes](https://www.apple.com/itunes/download/) उपयोगिताको नयाँ संस्करण प्राप्त गर्न (जुन छुट्टै उपलब्ध छैन).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager को Advanced Options मा तपाईंले सेट गरेको पासवर्ड प्रविष्ट गर्नुहोस्

#### Pi मा सफ्टवेयर कन्फिगर गर्नुहोस्

Pi मा जडान भएपछि, OS अद्यावधिक छ भनी सुनिश्चित गर्नुपर्छ र Grove हार्डवेयरसँग काम गर्ने विभिन्न लाइब्रेरी तथा उपकरणहरू स्थापना गर्नुपर्छ।

##### कार्य — Pi मा सफ्टवेयर कन्फिगर गर्नुहोस्

स्थापित Pi सफ्टवेयर कन्फिगर गर्नुहोस् र Grove लाइब्रेरीहरू स्थापना गर्नुहोस्।

1. आफ्नो `ssh` सत्रबाट, Pi अद्यावधिक गरी पुनः सुरु गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi अद्यावधिक भएर पुनः सुरु हुनेछ। Pi पुनः सुरु हुँदा `ssh` सत्र समाप्त हुनेछ, त्यसैले लगभग ३० सेकेन्ड पर्खेर फेरि जडान गर्नुहोस्।

1. फेरि जडान भएको `ssh` सत्रबाट, Grove हार्डवेयरका लागि आवश्यक सबै लाइब्रेरीहरू स्थापना गर्न निम्न आदेशहरू चलाउनुहोस्:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    यसले Python प्याकेजहरू स्थापना गर्न Git र Pip स्थापना गरेर सुरु गर्छ।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. निम्न आदेश चलाएर Pi पुनः सुरु गर्नुहोस्:

    ```sh
    sudo reboot
    ```

    यो `ssh` सत्र Pi पुनः सुरु हुँदा समाप्त हुनेछ। फेरि जडान गर्नु आवश्यक छैन।

#### टाढैबाट पहुँचका लागि VS Code कन्फिगर गर्नुहोस्

Pi कन्फिगर भएपछि, तपाईं आफ्नो कम्प्युटरबाट Visual Studio Code प्रयोग गरेर यसमा जडान गर्न सक्नुहुन्छ (VS Code) — यो निःशुल्क विकासकर्ता टेक्स्ट सम्पादक हो, जसलाई तपाईं Python मा उपकरणका लागि कोड लेख्न प्रयोग गर्नुहुनेछ।

##### कार्य — टाढैबाट पहुँचका लागि VS Code कन्फिगर गर्नुहोस्

आवश्यक सफ्टवेयर स्थापना गर्नुहोस् र आफ्नो Pi मा टाढैबाट जडान गर्नुहोस्।

1. निर्देशनहरू पालना गरेर आफ्नो कम्प्युटरमा VS Code स्थापना गर्नुहोस्: [VS Code दस्तावेज](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. निर्देशनहरू पालना गर्नुहोस्: [SSH प्रयोग गरी VS Code Remote Development दस्तावेज](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) आवश्यक कम्पोनेन्टहरू स्थापना गर्न

1. उही निर्देशनहरू पालना गरेर VS Code लाई Pi मा जडान गर्नुहोस्

1. जडान भएपछि, निर्देशनहरू पालना गर्नुहोस्: [एक्स्टेन्सनहरू व्यवस्थापन गर्ने](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) एक्स्टेन्सन स्थापना गर्न: [Pylance एक्स्टेन्सन](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Pi मा टाढैबाट

## हेलो वर्ल्ड

नयाँ प्रोग्रामिङ भाषा वा प्रविधि सुरु गर्दा 'Hello World' एप्लिकेसन बनाउनु परम्परागत चलन हो—एउटा सानो एप्लिकेसन जसले उदाहरणका लागि यस्तो पाठ देखाउँछ: `"Hello World"` सबै उपकरणहरू सही रूपमा कन्फिगर भएका छन् भनी देखाउन।

Pi को Hello World एपले Python र Visual Studio Code सही रूपमा स्थापना भएका छन् भनी सुनिश्चित गर्नेछ।

यो एप `nightlight`भनिने फोल्डरमा हुनेछ, र यस कार्यका पछिल्ला भागहरूमा नाइटलाइट एप्लिकेसन बनाउन फरक-फरक कोडसहित फेरि प्रयोग गरिनेछ।

### कार्य — हेलो वर्ल्ड

Hello World एप बनाउनुहोस्।

1. Pi मै वा आफ्नो कम्प्युटरमा VS Code खोल्नुहोस् र Remote SSH एक्स्टेन्सन प्रयोग गरेर Pi मा जडान गर्नुहोस्

1. VS Code Terminal खोल्नका लागि चयन गर्नुहोस् *टर्मिनल -> नयाँ टर्मिनल, वा थिच्नुहोस् `` CTRL+` ``। यो खुल्नेछ `pi` प्रयोगकर्ताको home डाइरेक्टरीमा।

1. आफ्नो कोडका लागि डाइरेक्टरी बनाउन र त्यस डाइरेक्टरीभित्र `app.py` नामको Python फाइल बनाउन निम्न आदेशहरू चलाउनुहोस्:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. यो फोल्डर VS Code मा खोल्नका लागि चयन गर्नुहोस् *फाइल -> खोल्नुहोस्...* र *nightlight* फोल्डर चयन गर्नुहोस्, त्यसपछि **ठीक छ**

    ![nightlight फोल्डर देखाइएको VS Code को खोल्ने संवाद](../../../../../translated_images/ne/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. VS Code एक्सप्लोररबाट `app.py` फाइल खोल्नुहोस् र निम्न कोड थप्नुहोस्:

    ```python
    print('Hello World!')
    ```

    यो `print` फङ्सनले यसलाई पास गरिएको जे पनि कन्सोलमा प्रिन्ट गर्छ।

1. VS Code Terminal बाट आफ्नो Python एप चलाउन निम्न आदेश चलाउनुहोस्:

    ```sh
    python app.py
    ```

    > 💁 यदि Python 3 का अतिरिक्त Python 2 पनि इन्स्टल छ भने, यो कोड चलाउन तपाईंले स्पष्ट रूपमा `python3` कल गर्नुपर्ने हुन सक्छ (नयाँ संस्करण)। यदि Python 2 इन्स्टल छ भने `python` कल गर्दा Python 3 को सट्टा Python 2 प्रयोग हुनेछ। पूर्वनिर्धारित रूपमा, Raspberry Pi OS का नयाँ संस्करणहरूमा Python 3 मात्र इन्स्टल हुन्छ।

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> यो कोड तपाईंले [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको 'Hello World' प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->