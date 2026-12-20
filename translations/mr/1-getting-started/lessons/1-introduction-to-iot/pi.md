# रास्पबेरी पाय

हा [Raspberry Pi](https://raspberrypi.org) एकल-बोर्ड संगणक आहे. विविध उपकरणे आणि परिसंस्था वापरून तुम्ही सेन्सर आणि अॅक्च्युएटर जोडू शकता; या धड्यांसाठी आपण [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)नावाची हार्डवेअर परिसंस्था वापरणार आहोत. तुम्ही तुमच्या Pi साठी कोड लिहाल आणि Python वापरून Grove सेन्सर्सशी संवाद साधाल.

![Raspberry Pi 4](../../../../../translated_images/mr/raspberry-pi-4.fd4590d308c3d456.webp)

## सेटअप

तुम्ही IoT हार्डवेअर म्हणून Raspberry Pi वापरत असल्यास, तुमच्याकडे दोन पर्याय आहेत - तुम्ही हे सर्व धडे पूर्ण करून थेट Pi वर कोड लिहू शकता किंवा 'हेडलेस' Pi शी दूरस्थपणे जोडून तुमच्या संगणकावरून कोड लिहू शकता.

सुरू करण्यापूर्वी, तुम्हाला Grove Base Hat तुमच्या Pi ला जोडणे देखील आवश्यक आहे.

### कार्य - सेटअप

तुमच्या Pi वर Grove base hat बसवा आणि Pi कॉन्फिगर करा

1. Grove base hat तुमच्या Pi ला जोडा. हॅटवरील सॉकेट Pi वरील सर्व GPIO पिन्सवर बसते; पिन्सवरून पूर्णपणे खाली सरकवून ते बेसवर घट्ट बसवा. ते Pi वर बसते आणि त्याला झाकते.

    ![Grove hat बसवणे](../../../../../images/pi-grove-hat-fitting.gif)

1. तुम्हाला तुमचा Pi कसा प्रोग्राम करायचा आहे ते ठरवा आणि खालील संबंधित विभागाकडे जा:

    * [थेट तुमच्या Pi वर काम करा](#work-directly-on-your-pi)
    * [Pi वर कोड लिहिण्यासाठी दूरस्थ प्रवेश](#remote-access-to-code-the-pi)

### थेट तुमच्या Pi वर काम करा

तुम्हाला थेट तुमच्या Pi वर काम करायचे असल्यास, तुम्ही Raspberry Pi OS ची डेस्कटॉप आवृत्ती वापरू शकता आणि आवश्यक असलेली सर्व साधने स्थापित करू शकता.

#### कार्य - थेट तुमच्या Pi वर काम करा

विकासासाठी तुमचा Pi सेट करा.

1. सूचनांचे पालन करा [Raspberry Pi सेटअप मार्गदर्शक](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) तुमचा Pi सेट करण्यासाठी, त्याला कीबोर्डशी जोडा/माऊस/मॉनिटर, त्याला तुमच्या WiFi किंवा इथरनेट नेटवर्कशी जोडा आणि सॉफ्टवेअर अद्ययावत करा.

Grove सेन्सर्स आणि अॅक्च्युएटर्स वापरून Pi प्रोग्राम करण्यासाठी, डिव्हाइसचा कोड लिहिण्यासाठी एडिटर आणि Grove हार्डवेअरशी संवाद साधणाऱ्या विविध लायब्ररी व साधने स्थापित करावी लागतील.

1. तुमचा Pi रीबूट झाल्यावर, वरच्या मेनू बारमधील **Terminal** चिन्हावर क्लिक करून किंवा निवडून Terminal सुरू करा *मेनू -> अॅक्सेसरीज -> Terminal*

1. OS आणि स्थापित सॉफ्टवेअर अद्ययावत असल्याची खात्री करण्यासाठी पुढील कमांड चालवा:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove हार्डवेअरसाठी आवश्यक असलेल्या सर्व लायब्ररी स्थापित करण्यासाठी पुढील कमांड चालवा:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    यातून Python पॅकेजेस स्थापित करण्यासाठी Pip सोबत Git देखील स्थापित केले जाते.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. मेनू वापरून किंवा Terminal मध्ये पुढील कमांड चालवून Pi रीबूट करा:

    ```sh
    sudo reboot
    ```

1. Pi रीबूट झाल्यावर, Terminal पुन्हा सुरू करा आणि स्थापित करण्यासाठी पुढील कमांड चालवा [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - हा तो एडिटर आहे ज्यामध्ये तुम्ही Python मध्ये डिव्हाइसचा कोड लिहाल.

    ```sh
    sudo apt install code
    ```

    हे स्थापित झाल्यावर, VS Code वरच्या मेनूमधून उपलब्ध होईल.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance स्थापित करा. हे VS Code चे एक्स्टेंशन असून Python भाषेसाठी समर्थन देते. या एक्स्टेंशनला VS Code मध्ये स्थापित करण्याच्या सूचनांसाठी पहा [Pylance एक्स्टेंशनचे दस्तऐवज](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Pi वर कोड लिहिण्यासाठी दूरस्थ प्रवेश

थेट Pi वर कोड लिहिण्याऐवजी, तो 'हेडलेस' म्हणजे कीबोर्डला जोडलेला नसलेला असू शकतो/माऊस/मॉनिटर, आणि Visual Studio Code वापरून तुम्ही तुमच्या संगणकावरून त्याला कॉन्फिगर करून त्यावर कोड लिहू शकता.

#### Pi OS सेट करा

दूरस्थपणे कोड लिहिण्यासाठी, Pi OS SD Card वर स्थापित केलेले असणे आवश्यक आहे.

##### कार्य - Pi OS सेट करा

हेडलेस Pi OS सेट करा.

1. डाउनलोड करा **Raspberry Pi Imager** येथून [Raspberry Pi OS सॉफ्टवेअर पृष्ठ](https://www.raspberrypi.org/software/) आणि ते स्थापित करा

1. आवश्यक असल्यास अडॅप्टर वापरून, तुमच्या संगणकात SD कार्ड घाला

1. Raspberry Pi Imager सुरू करा

1. Raspberry Pi Imager मध्ये, निवडा **CHOOSE OS** बटण, त्यानंतर निवडा *Raspberry Pi OS (Other)*, आणि मग *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Lite निवडलेला Raspberry Pi Imager](../../../../../translated_images/mr/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite ही Raspberry Pi OS ची अशी आवृत्ती आहे ज्यात डेस्कटॉप UI किंवा UI-आधारित साधने नसतात. हेडलेस Pi साठी त्यांची गरज नसते; त्यामुळे स्थापना लहान होते आणि बूट होण्यास कमी वेळ लागतो.

1. निवडा **CHOOSE STORAGE** बटण, त्यानंतर तुमचे SD कार्ड निवडा

1. सुरू करा **Advanced Options** दाबून `Ctrl+Shift+X`. SD कार्डवर Raspberry Pi OS इमेज लिहिण्यापूर्वी हे पर्याय काही पूर्व-कॉन्फिगरेशन करण्याची परवानगी देतात.

    1. निवडा **Enable SSH** चेकबॉक्स आणि यासाठी पासवर्ड सेट करा `pi` वापरकर्ता. नंतर Pi मध्ये लॉग इन करण्यासाठी तुम्ही हाच पासवर्ड वापराल.

    1. तुम्ही WiFi द्वारे Pi शी जोडण्याचा विचार करत असल्यास, निवडा **Configure WiFi** चेकबॉक्स, तुमचा WiFi SSID आणि पासवर्ड प्रविष्ट करा आणि तुमचा WiFi देश निवडा. इथरनेट केबल वापरणार असल्यास हे करण्याची गरज नाही. तुम्ही ज्या नेटवर्कशी जोडता तेच नेटवर्क तुमचा संगणक वापरत आहे याची खात्री करा.

    1. निवडा **Set locale settings** चेकबॉक्स आणि तुमचा देश व टाइमझोन सेट करा

    1. निवडा **SAVE** बटण

1. निवडा **WRITE** SD कार्डवर OS लिहिण्यासाठी बटण. तुम्ही macOS वापरत असल्यास, डिस्क इमेज लिहिणाऱ्या अंतर्गत साधनाला विशेषाधिकारांसह प्रवेश आवश्यक असल्याने तुम्हाला पासवर्ड प्रविष्ट करण्यास सांगितले जाईल.

OS SD कार्डवर लिहिले जाईल. पूर्ण झाल्यावर OS कार्ड बाहेर काढेल आणि तुम्हाला सूचित केले जाईल. तुमच्या संगणकातून SD कार्ड काढा, ते Pi मध्ये घाला, Pi ला वीज जोडा आणि व्यवस्थित बूट होण्यासाठी सुमारे 2 मिनिटे थांबा.

#### Pi शी जोडा

पुढची पायरी म्हणजे Pi ला दूरस्थपणे प्रवेश करणे. तुम्ही हे वापरून करू शकता `ssh`, जे macOS, Linux आणि Windows च्या अलीकडील आवृत्त्यांमध्ये उपलब्ध आहे.

##### कार्य - Pi शी जोडा

Pi ला दूरस्थपणे प्रवेश करा.

1. Terminal किंवा Command Prompt सुरू करा आणि Pi शी जोडण्यासाठी पुढील कमांड प्रविष्ट करा:

    ```sh
    ssh pi@raspberrypi.local
    ```

    तुम्ही Windows ची जुनी आवृत्ती वापरत असल्यास, ज्यात `ssh` स्थापित नाही, तर तुम्ही OpenSSH वापरू शकता. स्थापनेच्या सूचना येथे मिळतील [OpenSSH स्थापना दस्तऐवज](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. यामुळे तुमचा Pi शी संपर्क होईल आणि पासवर्ड विचारला जाईल.

    तुमच्या नेटवर्कवरील संगणक शोधण्यासाठी वापरण्याची क्षमता `<hostname>.local` Linux आणि Windows मध्ये तुलनेने अलीकडेच उपलब्ध झाली आहे. तुम्ही Linux किंवा Windows वापरत असाल आणि Hostname सापडत नसल्याबद्दल त्रुटी आल्यास, ZeroConf नेटवर्किंग सक्षम करण्यासाठी तुम्हाला अतिरिक्त सॉफ्टवेअर स्थापित करावे लागेल (Apple याला Bonjour असेही म्हणते):

    1. तुम्ही Linux वापरत असल्यास, पुढील कमांड वापरून Avahi स्थापित करा:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. तुम्ही Windows वापरत असल्यास, ZeroConf सक्षम करण्याचा सर्वात सोपा मार्ग म्हणजे हे स्थापित करणे [Windows साठी Bonjour Print Services](http://support.apple.com/kb/DL999). तुम्ही हे देखील स्थापित करू शकता [Windows साठी iTunes](https://www.apple.com/itunes/download/) युटिलिटीची अधिक नवीन आवृत्ती मिळवण्यासाठी (जी स्वतंत्रपणे उपलब्ध नाही).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager Advanced Options मध्ये तुम्ही सेट केलेला पासवर्ड प्रविष्ट करा

#### Pi वर सॉफ्टवेअर कॉन्फिगर करा

Pi शी जोडल्यावर, OS अद्ययावत असल्याची खात्री करा आणि Grove हार्डवेअरशी संवाद साधणाऱ्या विविध लायब्ररी व साधने स्थापित करा.

##### कार्य - Pi वर सॉफ्टवेअर कॉन्फिगर करा

स्थापित Pi सॉफ्टवेअर कॉन्फिगर करा आणि Grove लायब्ररी स्थापित करा.

1. तुमच्या `ssh` सत्रातून, Pi अद्ययावत करून रीबूट करण्यासाठी पुढील कमांड चालवा:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi अद्ययावत होईल आणि रीबूट होईल. Pi रीबूट झाल्यावर `ssh` सत्र संपेल, त्यामुळे सुमारे 30 सेकंद थांबा आणि नंतर पुन्हा जोडा.

1. पुन्हा जोडलेल्या `ssh` सत्रातून, Grove हार्डवेअरसाठी आवश्यक असलेल्या सर्व लायब्ररी स्थापित करण्यासाठी पुढील कमांड चालवा:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    यातून Python पॅकेजेस स्थापित करण्यासाठी Pip सोबत Git देखील स्थापित केले जाते.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. पुढील कमांड चालवून Pi रीबूट करा:

    ```sh
    sudo reboot
    ```

    हे `ssh` Pi रीबूट झाल्यावर सत्र संपेल. पुन्हा जोडण्याची गरज नाही.

#### दूरस्थ प्रवेशासाठी VS Code कॉन्फिगर करा

Pi कॉन्फिगर झाल्यावर, तुम्ही तुमच्या संगणकावरील Visual Studio Code वापरून त्याला जोडू शकता (VS Code) - हा मोफत विकासकांसाठीचा टेक्स्ट एडिटर आहे, ज्यामध्ये तुम्ही Python मध्ये डिव्हाइसचा कोड लिहाल.

##### कार्य - दूरस्थ प्रवेशासाठी VS Code कॉन्फिगर करा

आवश्यक सॉफ्टवेअर स्थापित करा आणि तुमच्या Pi शी दूरस्थपणे जोडा.

1. येथील सूचनांचे पालन करून तुमच्या संगणकावर VS Code स्थापित करा [VS Code दस्तऐवज](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. येथील सूचनांचे पालन करा [SSH वापरून VS Code Remote Development दस्तऐवज](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) आवश्यक घटक स्थापित करण्यासाठी

1. त्याच सूचनांचे पालन करून VS Code ला Pi शी जोडा

1. जोडल्यानंतर, येथील सूचनांचे पालन करा [एक्स्टेंशन्स व्यवस्थापित करणे](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) सूचनांनुसार स्थापित करा [Pylance एक्स्टेंशन](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Pi वर दूरस्थपणे

## हॅलो वर्ल्ड

नवीन प्रोग्रामिंग भाषा किंवा तंत्रज्ञान शिकायला सुरुवात करताना 'Hello World' अॅप्लिकेशन तयार करणे ही परंपरा आहे - मजकुरासारखे काहीतरी दाखवणारे लहान अॅप्लिकेशन `"Hello World"` सर्व साधने योग्यरीत्या कॉन्फिगर झाली आहेत हे दर्शवण्यासाठी.

Pi वरील Hello World अॅपमुळे Python आणि Visual Studio Code योग्यरीत्या स्थापित झाले आहेत याची खात्री होईल.

हे अॅप नावाच्या फोल्डरमध्ये असेल `nightlight`, आणि रात्रीचा दिवा अॅप्लिकेशन तयार करण्यासाठी या असाइनमेंटच्या पुढील भागांमध्ये वेगवेगळ्या कोडसह त्याचा पुन्हा वापर केला जाईल.

### कार्य - हॅलो वर्ल्ड

Hello World अॅप तयार करा.

1. Pi वर थेट किंवा तुमच्या संगणकावर VS Code सुरू करा आणि Remote SSH एक्स्टेंशन वापरून Pi शी जोडा

1. VS Code टर्मिनल सुरू करण्यासाठी निवडा *Terminal -> New Terminal, किंवा दाबा `` CTRL+` ``. ते उघडेल `pi` वापरकर्त्याच्या होम डिरेक्टरीत.

1. तुमच्या कोडसाठी डिरेक्टरी तयार करण्यासाठी आणि Python फाइल तयार करण्यासाठी पुढील कमांड चालवा. त्या फाइलचे नाव `app.py` ठेवा आणि ती त्या डिरेक्टरीत तयार करा:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. हे फोल्डर VS Code मध्ये उघडण्यासाठी निवडा *File -> Open...* आणि *nightlight* फोल्डर निवडा, त्यानंतर निवडा **OK**

    ![nightlight फोल्डर दाखवणारा VS Code चा उघडण्याचा संवाद](../../../../../translated_images/mr/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. उघडा `app.py` VS Code एक्सप्लोररमधील फाइल आणि पुढील कोड जोडा:

    ```python
    print('Hello World!')
    ```

    हे `print` फंक्शन त्याला दिलेली कोणतीही गोष्ट कन्सोलमध्ये छापते.

1. तुमचे Python अॅप चालवण्यासाठी VS Code टर्मिनलमधून पुढील कमांड चालवा:

    ```sh
    python app.py
    ```

    > 💁 तुमच्या संगणकावर Python 3 व्यतिरिक्त Python 2 इन्स्टॉल असल्यास, हा कोड चालवण्यासाठी तुम्हाला स्पष्टपणे `python3` चालवावे लागू शकते (नवीनतम आवृत्ती). तुमच्याकडे Python2 इन्स्टॉल असल्यास, `python` चालवल्याने Python 3 ऐवजी Python 2 वापरले जाईल. डीफॉल्टनुसार, Raspberry Pi OS च्या नवीनतम आवृत्त्यांमध्ये फक्त Python 3 इन्स्टॉल असते.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 हा कोड तुम्हाला [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) फोल्डरमध्ये मिळेल.

😀 तुमचा 'Hello World' प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->