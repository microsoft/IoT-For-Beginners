# Wio Terminal

हा [Seeed Studios चा Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) हा Arduino-सुसंगत मायक्रोकंट्रोलर आहे. यात WiFi आणि काही सेन्सर्स व अॅक्च्युएटर्स अंगभूत आहेत, तसेच [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios चा एक Wio Terminal](../../../../../translated_images/mr/wio-terminal.b8299ee16587db9a.webp)

## सेटअप

तुमचा Wio Terminal वापरण्यासाठी, तुम्हाला तुमच्या संगणकावर काही मोफत सॉफ्टवेअर स्थापित करावे लागेल. WiFi शी कनेक्ट होण्यापूर्वी तुम्हाला Wio Terminal चे फर्मवेअरही अपडेट करावे लागेल.

### कार्य - सेटअप

आवश्यक सॉफ्टवेअर स्थापित करा आणि फर्मवेअर अपडेट करा.

1. Visual Studio Code स्थापित करा (VS Code). हे असे एडिटर आहे ज्यात तुम्ही तुमच्या डिव्हाइससाठी C/C++ मध्ये कोड लिहाल. VS Code स्थापित करण्याच्या सूचनांसाठी [VS Code चे दस्तऐवजीकरण](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) पहा.

    > 💁 Arduino विकासासाठी आणखी एक लोकप्रिय IDE म्हणजे [Arduino IDE](https://www.arduino.cc/en/software). तुम्हाला हे साधन आधीपासून वापरता येत असल्यास, तुम्ही VS Code आणि PlatformIO ऐवजी ते वापरू शकता; मात्र या धड्यांतील सूचना VS Code वापरण्यावर आधारित असतील.

1. VS Code PlatformIO extension स्थापित करा. हे VS Code साठीचे एक extension आहे, जे मायक्रोकंट्रोलर्सना C/C++ मध्ये प्रोग्राम करण्यास मदत करते. VS Code मध्ये हे extension कसे स्थापित करायचे याच्या सूचनांसाठी [PlatformIO extension चे दस्तऐवजीकरण](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) पहा. C आणि C++ कोडसह काम करण्यासाठी या extension ला Microsoft C/C++ extension ची आवश्यकता आहे, आणि C/C++ extension PlatformIO स्थापित करताना आपोआप स्थापित होते.

1. तुमचा Wio Terminal संगणकाशी कनेक्ट करा. Wio Terminal च्या खालच्या बाजूला USB-C पोर्ट आहे; तो तुमच्या संगणकावरील USB पोर्टशी कनेक्ट करावा लागेल. Wio Terminal सोबत USB-C ते USB-A केबल येते; पण तुमच्या संगणकावर फक्त USB-C पोर्ट असल्यास, तुम्हाला USB-C केबल किंवा USB-A ते USB-C अॅडॅप्टर लागेल.

1. यातील सूचनांचे पालन करा [Wio Terminal Wiki WiFi Overview चे दस्तऐवजीकरण](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) तुमचा Wio Terminal सेट अप करण्यासाठी आणि फर्मवेअर अपडेट करण्यासाठी.

## हॅलो वर्ल्ड

नवीन प्रोग्रामिंग भाषा किंवा तंत्रज्ञान वापरायला सुरुवात करताना 'हॅलो वर्ल्ड' अॅप्लिकेशन तयार करणे ही पारंपरिक पद्धत आहे - म्हणजे मजकुरासारखे काहीतरी दाखवणारे छोटे अॅप्लिकेशन `"Hello World"` जे सर्व साधने योग्यरीत्या कॉन्फिगर झाली आहेत हे दाखवते.

Wio Terminal साठीचे Hello World अॅप तुम्हाला Visual Studio Code योग्यरीत्या स्थापित झाले आहे आणि PlatformIO सह मायक्रोकंट्रोलर विकासासाठी सेट अप झाले आहे याची खात्री करून देईल.

### PlatformIO प्रोजेक्ट तयार करा

पहिली पायरी म्हणजे Wio Terminal साठी कॉन्फिगर केलेला नवीन प्रोजेक्ट PlatformIO वापरून तयार करणे.

#### कार्य - PlatformIO प्रोजेक्ट तयार करा

PlatformIO प्रोजेक्ट तयार करा.

1. Wio Terminal संगणकाशी कनेक्ट करा

1. VS Code सुरू करा

1. PlatformIO आयकॉन बाजूच्या मेनूबारमध्ये दिसेल:

    ![Platform IO मेनू पर्याय](../../../../../translated_images/mr/vscode-platformio-menu.297be26b9733e5c4.webp)

    हा मेनू पर्याय निवडा, त्यानंतर निवडा *PIO Home -> उघडा*

    ![Platform IO उघडण्याचा पर्याय](../../../../../translated_images/mr/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. स्वागत स्क्रीनवरून, निवडा **+ नवीन प्रोजेक्ट** बटण

    ![नवीन प्रोजेक्टचे बटण](../../../../../translated_images/mr/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. मध्ये प्रोजेक्ट कॉन्फिगर करा *प्रोजेक्ट विझार्ड*:

    1. तुमच्या प्रोजेक्टला नाव द्या `nightlight`

    1. मधील *बोर्ड* ड्रॉपडाउनमध्ये, बोर्ड शोधण्यासाठी `WIO` टाइप करा आणि निवडा *Seeeduino Wio Terminal*

    1. हे तसेच ठेवा *फ्रेमवर्क* म्हणून *Arduino*

    1. एकतर *डीफॉल्ट स्थान वापरा* हा चेकबॉक्स निवडलेला ठेवा, किंवा तो निवड रद्द करून तुमच्या प्रोजेक्टसाठी एखादे स्थान निवडा

    1. निवडा **समाप्त** बटण

    ![पूर्ण झालेला प्रोजेक्ट विझार्ड](../../../../../translated_images/mr/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    Wio Terminal साठी कोड कंपाइल करण्यासाठी लागणारे घटक PlatformIO डाउनलोड करेल आणि तुमचा प्रोजेक्ट तयार करेल. यासाठी काही मिनिटे लागू शकतात.

### PlatformIO प्रोजेक्टची पाहणी करा

VS Code एक्सप्लोररमध्ये PlatformIO विझार्डने तयार केलेल्या अनेक फाइल्स आणि फोल्डर्स दिसतील.

#### फोल्डर्स

* `.pio` - या फोल्डरमध्ये लायब्ररी किंवा कंपाइल केलेला कोड यांसारखा PlatformIO ला लागणारा तात्पुरता डेटा असतो. तो हटवल्यास आपोआप पुन्हा तयार होतो; GitHub सारख्या साइटवर प्रोजेक्ट शेअर करताना हा फोल्डर सोर्स कोड कंट्रोलमध्ये जोडण्याची गरज नाही.
* `.vscode` - या फोल्डरमध्ये PlatformIO आणि VS Code साठी वापरलेले कॉन्फिगरेशन असते. तो हटवल्यास आपोआप पुन्हा तयार होतो; GitHub सारख्या साइटवर प्रोजेक्ट शेअर करताना हा फोल्डर सोर्स कोड कंट्रोलमध्ये जोडण्याची गरज नाही.
* `include` - तुमच्या कोडमध्ये अतिरिक्त लायब्ररी जोडताना लागणाऱ्या बाह्य header फाइल्ससाठी हा फोल्डर आहे. या धड्यांमध्ये तुम्ही हा फोल्डर वापरणार नाही.
* `lib` - तुमच्या कोडमधून वापरायच्या बाह्य लायब्ररींसाठी हा फोल्डर आहे. या धड्यांमध्ये तुम्ही हा फोल्डर वापरणार नाही.
* `src` - या फोल्डरमध्ये तुमच्या अॅप्लिकेशनचा मुख्य सोर्स कोड असतो. सुरुवातीला, यात एकच फाइल असेल - `main.cpp`.
* `test` - तुमच्या कोडच्या युनिट चाचण्या ठेवण्यासाठी हा फोल्डर वापरला जातो

#### फाइल्स

* `main.cpp` - ही फाइल `src` फोल्डरमध्ये असते आणि त्यात तुमच्या अॅप्लिकेशनचा प्रवेशबिंदू असतो. ही फाइल उघडा; त्यात पुढील कोड असेल:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    डिव्हाइस सुरू झाल्यावर, Arduino फ्रेमवर्क `setup` फंक्शन एकदा चालवेल, आणि त्यानंतर `loop` फंक्शन डिव्हाइस बंद होईपर्यंत पुन्हा पुन्हा चालवेल.

* `.gitignore` - GitHub वरील रिपॉझिटरीमध्ये अपलोड करण्यासारख्या git सोर्स कोड कंट्रोलमध्ये तुमचा कोड जोडताना दुर्लक्षित करायच्या फाइल्स आणि डिरेक्टरी या फाइलमध्ये नमूद असतात.

* `platformio.ini` - या फाइलमध्ये तुमच्या डिव्हाइस आणि अॅपचे कॉन्फिगरेशन असते. ही फाइल उघडा; त्यात पुढील कोड असेल:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    या `[env:seeed_wio_terminal]` विभागात Wio Terminal साठीचे कॉन्फिगरेशन असते. तुम्ही अनेक `env` विभाग तयार करू शकता, ज्यामुळे तुमचा कोड अनेक बोर्डांसाठी कंपाइल करता येईल.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminal वापरत असलेले हार्डवेअर निश्चित करते (ATSAMD51-आधारित मायक्रोकंट्रोलर)
  * `board = seeed_wio_terminal` मायक्रोकंट्रोलर बोर्डचा प्रकार निश्चित करते (Wio Terminal)
  * `framework = arduino` हा प्रोजेक्ट Arduino फ्रेमवर्क वापरत आहे हे निश्चित करते.

### Hello World अॅप तयार करा

आता तुम्ही Hello World अॅप लिहिण्यास तयार आहात.

#### कार्य - Hello World अॅप लिहा

Hello World अॅप लिहा.

1. उघडा `main.cpp` VS Code मधील फाइल

1. खालीलप्रमाणे कोड बदला:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    हे `setup` फंक्शन सिरीयल पोर्टशी कनेक्शन सुरू करते - या प्रकरणात, Wio Terminal संगणकाशी जोडण्यासाठी वापरला जाणारा USB पोर्ट. पॅरामीटर `9600` हा [बॉड रेट](https://wikipedia.org/wiki/Symbol_rate) (ज्याला प्रतीक दर असेही म्हणतात), किंवा सिरीयल पोर्टवरून प्रति सेकंद किती बिट्सच्या वेगाने डेटा पाठवला जाईल ते. या सेटिंगनुसार 9,600 बिट्स (0 आणि 1) प्रति सेकंद पाठवले जातात. त्यानंतर सिरीयल पोर्ट तयार होईपर्यंत ते थांबते.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. तुमचा Wio Terminal अपलोड मोडमध्ये ठेवा. डिव्हाइसवर नवीन कोड अपलोड करताना प्रत्येक वेळी हे करावे लागेल:

    1. पॉवर स्विच पटकन सलग दोनदा खाली ओढा - प्रत्येक वेळी तो परत चालू स्थितीत येईल.

    1. USB पोर्टच्या उजव्या बाजूला असलेला निळा स्टेटस LED तपासा. तो स्पंदित होत असावा.
    
    [![Wio Terminal अपलोड मोडमध्ये कसा ठेवायचा हे दाखवणारा व्हिडिओ](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    हे कसे करायचे याचा व्हिडिओ पाहण्यासाठी वरील प्रतिमेवर क्लिक करा.

1. Wio Terminal वर कोड बिल्ड करून अपलोड करा

    1. VS Code कमांड पॅलेट उघडा

    1. टाइप करा `PlatformIO Upload` अपलोड पर्याय शोधण्यासाठी आणि निवडा *PlatformIO: Upload*

        ![कमांड पॅलेटमधील PlatformIO अपलोड पर्याय](../../../../../translated_images/mr/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        अपलोड करण्यापूर्वी आवश्यक असल्यास PlatformIO आपोआप कोड बिल्ड करेल.

    1. कोड कंपाइल करून Wio Terminal वर अपलोड केला जाईल

        > 💁 तुम्ही macOS वापरत असल्यास, याबद्दलची सूचना *डिस्क योग्यरीत्या बाहेर काढली नाही* दिसेल. फ्लॅशिंग प्रक्रियेचा भाग म्हणून Wio Terminal ड्राइव्ह म्हणून माउंट होतो आणि कंपाइल केलेला कोड डिव्हाइसवर लिहिला जाताना तो डिस्कनेक्ट होतो, म्हणून असे होते. तुम्ही ही सूचना दुर्लक्षित करू शकता.

    ⚠️ अपलोड पोर्ट उपलब्ध नसल्याच्या त्रुटी आल्यास, आधी Wio Terminal संगणकाशी जोडलेला आहे, स्क्रीनच्या डाव्या बाजूच्या स्विचने चालू केला आहे आणि अपलोड मोडमध्ये आहे याची खात्री करा. खालचा हिरवा दिवा चालू असावा आणि निळा दिवा स्पंदित होत असावा. तरीही त्रुटी येत असल्यास, Wio Terminal ला अपलोड मोडमध्ये आणण्यासाठी चालू/बंद स्विच पुन्हा पटकन सलग दोनदा खाली ओढा आणि अपलोड पुन्हा करून पाहा.

PlatformIO मध्ये Serial Monitor आहे, जो Wio Terminal कडून USB केबलद्वारे पाठवला जाणारा डेटा पाहू शकतो. यामुळे तुम्हाला `Serial.println("Hello World");` कमांडने पाठवलेला डेटा पाहता येतो.

1. VS Code कमांड पॅलेट उघडा

1. टाइप करा `PlatformIO Serial` Serial Monitor पर्याय शोधण्यासाठी आणि निवडा *PlatformIO: Serial Monitor*

    ![कमांड पॅलेटमधील PlatformIO Serial Monitor पर्याय](../../../../../translated_images/mr/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    नवीन टर्मिनल उघडेल आणि सिरीयल पोर्टवरून पाठवला जाणारा डेटा या टर्मिनलमध्ये दिसेल:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` दर 5 सेकंदांनी सिरीयल मॉनिटरवर प्रिंट होईल.

> 💁 हा कोड तुम्हाला येथे सापडेल [कोड/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) फोल्डरमध्ये.

😀 तुमचा 'Hello World' प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->