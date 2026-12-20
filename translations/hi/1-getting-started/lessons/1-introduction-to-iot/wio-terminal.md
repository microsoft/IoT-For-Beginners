# Wio Terminal

यह [Seeed Studios का Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) एक Arduino-संगत माइक्रोकंट्रोलर है, जिसमें WiFi और कुछ सेंसर तथा एक्चुएटर अंतर्निहित हैं, साथ ही Grove नामक हार्डवेयर इकोसिस्टम का उपयोग करके अधिक सेंसर और एक्चुएटर जोड़ने के लिए पोर्ट भी हैं [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios का एक Wio Terminal](../../../../../translated_images/hi/wio-terminal.b8299ee16587db9a.webp)

## सेटअप

अपने Wio Terminal का उपयोग करने के लिए, आपको अपने कंप्यूटर पर कुछ निःशुल्क सॉफ़्टवेयर इंस्टॉल करना होगा। WiFi से कनेक्ट करने से पहले आपको Wio Terminal के फ़र्मवेयर को भी अपडेट करना होगा।

### कार्य - सेटअप

आवश्यक सॉफ़्टवेयर इंस्टॉल करें और फ़र्मवेयर अपडेट करें।

1. Visual Studio Code इंस्टॉल करें (VS Code)। यह वह संपादक है जिसका उपयोग आप अपने डिवाइस का कोड C/C++ में लिखने के लिए करेंगे। VS Code इंस्टॉल करने के निर्देशों के लिए [VS Code दस्तावेज़](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) देखें।

    > 💁 Arduino डेवलपमेंट के लिए एक अन्य लोकप्रिय IDE है [Arduino IDE](https://www.arduino.cc/en/software)। यदि आप पहले से ही इस टूल से परिचित हैं, तो आप इसे VS Code और PlatformIO के बजाय उपयोग कर सकते हैं, लेकिन पाठों में VS Code का उपयोग करने के आधार पर निर्देश दिए जाएंगे।

1. VS Code PlatformIO एक्सटेंशन इंस्टॉल करें। यह VS Code का एक एक्सटेंशन है, जो माइक्रोकंट्रोलर को C/C++ में प्रोग्राम करने की सुविधा देता है। VS Code में यह एक्सटेंशन इंस्टॉल करने के निर्देशों के लिए [PlatformIO एक्सटेंशन दस्तावेज़](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) देखें। इस एक्सटेंशन को C और C++ कोड के साथ काम करने के लिए Microsoft C/C++ एक्सटेंशन की आवश्यकता होती है, और PlatformIO इंस्टॉल करते समय C/C++ एक्सटेंशन अपने आप इंस्टॉल हो जाता है।

1. अपने Wio Terminal को कंप्यूटर से कनेक्ट करें। Wio Terminal के नीचे USB-C पोर्ट है, जिसे आपके कंप्यूटर के USB पोर्ट से कनेक्ट करना होगा। Wio Terminal के साथ USB-C से USB-A केबल आती है, लेकिन यदि आपके कंप्यूटर में केवल USB-C पोर्ट हैं, तो आपको USB-C केबल या USB-A से USB-C अडैप्टर की आवश्यकता होगी।

1. इन निर्देशों का पालन करें [Wio Terminal Wiki WiFi Overview दस्तावेज़](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) ताकि आप अपना Wio Terminal सेट अप कर सकें और फ़र्मवेयर अपडेट कर सकें।

## हैलो वर्ल्ड

जब आप किसी नई प्रोग्रामिंग भाषा या तकनीक के साथ शुरुआत करते हैं, तो पारंपरिक रूप से एक 'Hello World' एप्लिकेशन बनाया जाता है — एक छोटा एप्लिकेशन जो ऐसा कुछ आउटपुट करता है, जैसे पाठ `"Hello World"` ताकि यह दिखाया जा सके कि सभी टूल सही ढंग से कॉन्फ़िगर किए गए हैं।

Wio Terminal के लिए Hello World ऐप यह सुनिश्चित करेगा कि Visual Studio Code, PlatformIO के साथ सही ढंग से इंस्टॉल है और माइक्रोकंट्रोलर डेवलपमेंट के लिए सेट अप है।

### PlatformIO प्रोजेक्ट बनाएँ

पहला चरण, Wio Terminal के लिए कॉन्फ़िगर किए गए PlatformIO का उपयोग करके एक नया प्रोजेक्ट बनाना है।

#### कार्य - PlatformIO प्रोजेक्ट बनाएँ

PlatformIO प्रोजेक्ट बनाएँ।

1. Wio Terminal को अपने कंप्यूटर से कनेक्ट करें

1. VS Code लॉन्च करें

1. PlatformIO आइकन साइड मेन्यू बार में होगा:

    ![PlatformIO मेन्यू विकल्प](../../../../../translated_images/hi/vscode-platformio-menu.297be26b9733e5c4.webp)

    इस मेन्यू आइटम को चुनें, फिर चुनें *PIO Home -> खोलें*

    ![PlatformIO खोलने का विकल्प](../../../../../translated_images/hi/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. स्वागत स्क्रीन पर, चुनें **+ नया प्रोजेक्ट** बटन

    ![नया प्रोजेक्ट बटन](../../../../../translated_images/hi/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. प्रोजेक्ट को इसमें कॉन्फ़िगर करें *प्रोजेक्ट विज़ार्ड*:

    1. अपने प्रोजेक्ट का नाम दें `nightlight`

    1. इससे *बोर्ड* ड्रॉपडाउन में, बोर्डों को फ़िल्टर करने के लिए टाइप करें `WIO` और चुनें *Seeeduino Wio Terminal*

    1. इसे वैसे ही रहने दें *फ़्रेमवर्क* जैसा कि *Arduino*

    1. या तो इसे चयनित रहने दें *डिफ़ॉल्ट स्थान का उपयोग करें* चेकबॉक्स, या इसे अनचेक करें और अपने प्रोजेक्ट के लिए कोई स्थान चुनें

    1. चुनें **समाप्त करें** बटन

    ![पूरा हुआ प्रोजेक्ट विज़ार्ड](../../../../../translated_images/hi/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO, Wio Terminal के लिए कोड कम्पाइल करने हेतु आवश्यक घटक डाउनलोड करेगा और आपका प्रोजेक्ट बनाएगा। इसमें कुछ मिनट लग सकते हैं।

### PlatformIO प्रोजेक्ट की जाँच करें

VS Code एक्सप्लोरर में PlatformIO विज़ार्ड द्वारा बनाई गई कई फ़ाइलें और फ़ोल्डर दिखाई देंगे।

#### फ़ोल्डर

* `.pio` - इस फ़ोल्डर में PlatformIO के लिए आवश्यक अस्थायी डेटा होता है, जैसे लाइब्रेरी या कम्पाइल किया गया कोड। इसे हटाने पर यह अपने आप फिर से बन जाता है, और यदि आप GitHub जैसी साइटों पर अपना प्रोजेक्ट साझा कर रहे हैं, तो इसे स्रोत कोड नियंत्रण में जोड़ने की आवश्यकता नहीं है।
* `.vscode` - इस फ़ोल्डर में PlatformIO और VS Code द्वारा उपयोग किया जाने वाला कॉन्फ़िगरेशन होता है। इसे हटाने पर यह अपने आप फिर से बन जाता है, और यदि आप GitHub जैसी साइटों पर अपना प्रोजेक्ट साझा कर रहे हैं, तो इसे स्रोत कोड नियंत्रण में जोड़ने की आवश्यकता नहीं है।
* `include` - यह फ़ोल्डर आपके कोड में अतिरिक्त लाइब्रेरी जोड़ने के लिए आवश्यक बाहरी हेडर फ़ाइलों हेतु है। इन पाठों में आप इस फ़ोल्डर का उपयोग नहीं करेंगे।
* `lib` - यह फ़ोल्डर उन बाहरी लाइब्रेरी के लिए है जिन्हें आप अपने कोड से कॉल करना चाहते हैं। इन पाठों में आप इस फ़ोल्डर का उपयोग नहीं करेंगे।
* `src` - इस फ़ोल्डर में आपके एप्लिकेशन का मुख्य स्रोत कोड होता है। शुरुआत में, इसमें एक ही फ़ाइल होगी - `main.cpp`.
* `test` - इस फ़ोल्डर में आप अपने कोड के लिए यूनिट टेस्ट रख सकते हैं

#### फ़ाइलें

* `main.cpp` - यह फ़ाइल `src` फ़ोल्डर में आपके एप्लिकेशन का एंट्री पॉइंट है। इस फ़ाइल को खोलें; इसमें निम्नलिखित कोड होगा:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    डिवाइस शुरू होने पर, Arduino फ़्रेमवर्क `setup` फ़ंक्शन को एक बार चलाएगा, फिर `loop` फ़ंक्शन को बार-बार चलाएगा, जब तक कि डिवाइस बंद न हो जाए।

* `.gitignore` - इस फ़ाइल में उन फ़ाइलों और डायरेक्टरी की सूची होती है जिन्हें आपके कोड को Git स्रोत कोड नियंत्रण में जोड़ते समय अनदेखा किया जाना चाहिए, जैसे GitHub पर किसी रिपॉज़िटरी में अपलोड करते समय।

* `platformio.ini` - इस फ़ाइल में आपके डिवाइस और ऐप का कॉन्फ़िगरेशन होता है। इस फ़ाइल को खोलें; इसमें निम्नलिखित कोड होगा:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    यह `[env:seeed_wio_terminal]` सेक्शन Wio Terminal के लिए कॉन्फ़िगरेशन रखता है। आप कई `env` सेक्शन रख सकते हैं, ताकि आपका कोड कई बोर्डों के लिए कम्पाइल किया जा सके।

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminal द्वारा उपयोग किए जाने वाले हार्डवेयर को परिभाषित करता है (ATSAMD51-आधारित माइक्रोकंट्रोलर)
  * `board = seeed_wio_terminal` माइक्रोकंट्रोलर बोर्ड का प्रकार परिभाषित करता है (Wio Terminal)
  * `framework = arduino` यह परिभाषित करता है कि यह प्रोजेक्ट Arduino फ़्रेमवर्क का उपयोग कर रहा है।

### Hello World ऐप लिखें

अब आप Hello World ऐप लिखने के लिए तैयार हैं।

#### कार्य - Hello World ऐप लिखें

Hello World ऐप लिखें।

1. खोलें `main.cpp` VS Code में फ़ाइल

1. कोड को निम्नलिखित के अनुसार बदलें:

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

    यह `setup` फ़ंक्शन सीरियल पोर्ट से कनेक्शन शुरू करता है — इस मामले में, USB पोर्ट से, जिसका उपयोग Wio Terminal को आपके कंप्यूटर से कनेक्ट करने के लिए किया जाता है। पैरामीटर `9600` है [बॉड दर](https://wikipedia.org/wiki/Symbol_rate) (जिसे प्रतीक दर भी कहा जाता है), यानी वह गति जिस पर सीरियल पोर्ट से डेटा बिट प्रति सेकंड में भेजा जाएगा। इस सेटिंग का अर्थ है कि हर सेकंड 9,600 बिट (0 और 1) डेटा भेजे जाते हैं। इसके बाद यह सीरियल पोर्ट के तैयार होने की प्रतीक्षा करता है।

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. अपने Wio Terminal को अपलोड मोड में रखें। हर बार डिवाइस पर नया कोड अपलोड करते समय आपको यह करना होगा:

    1. पावर स्विच को तेज़ी से दो बार नीचे खींचें — हर बार वह वापस चालू स्थिति में आ जाएगा।

    1. USB पोर्ट के दाईं ओर नीली स्थिति LED देखें। यह धड़कती हुई जलनी चाहिए।
    
    [![Wio Terminal को अपलोड मोड में रखने का तरीका दिखाने वाला वीडियो](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    इसे करने का तरीका दिखाने वाला वीडियो देखने के लिए ऊपर दी गई छवि पर क्लिक करें।

1. Wio Terminal पर कोड बिल्ड और अपलोड करें

    1. VS Code कमांड पैलेट खोलें

    1. अपलोड विकल्प खोजने के लिए टाइप करें `PlatformIO Upload` और चुनें *PlatformIO: Upload*

        ![कमांड पैलेट में PlatformIO अपलोड विकल्प](../../../../../translated_images/hi/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        अपलोड करने से पहले, यदि आवश्यक हुआ तो PlatformIO अपने आप कोड बिल्ड करेगा।

    1. कोड कम्पाइल करके Wio Terminal पर अपलोड किया जाएगा

        > 💁 यदि आप macOS का उपयोग कर रहे हैं, तो इसके बारे में एक सूचना *DISK NOT EJECTED PROPERLY* दिखाई देगी। ऐसा इसलिए है क्योंकि फ़्लैशिंग प्रक्रिया के दौरान Wio Terminal एक ड्राइव के रूप में माउंट होता है, और कम्पाइल किया गया कोड डिवाइस पर लिखे जाने पर यह डिस्कनेक्ट हो जाता है। आप इस सूचना को अनदेखा कर सकते हैं।

    ⚠️ यदि आपको अपलोड पोर्ट उपलब्ध न होने से जुड़ी त्रुटियाँ मिलती हैं, तो पहले सुनिश्चित करें कि Wio Terminal आपके कंप्यूटर से कनेक्ट है, स्क्रीन के बाईं ओर स्थित स्विच से चालू है और अपलोड मोड में है। नीचे की हरी बत्ती जलनी चाहिए और नीली बत्ती धड़कती हुई जलनी चाहिए। यदि फिर भी त्रुटि आती है, तो चालू/बंद स्विच को तेज़ी से लगातार दो बार फिर से नीचे खींचें, ताकि Wio Terminal को अपलोड मोड में लाया जा सके, फिर दोबारा अपलोड करें।

PlatformIO में Serial Monitor होता है, जो Wio Terminal से USB केबल के ज़रिए भेजे गए डेटा की निगरानी कर सकता है। इससे आप `Serial.println("Hello World");` कमांड द्वारा भेजे गए डेटा की निगरानी कर सकते हैं।

1. VS Code कमांड पैलेट खोलें

1. टाइप करें `PlatformIO Serial` Serial Monitor विकल्प खोजने के लिए, और चुनें *PlatformIO: Serial Monitor*

    ![कमांड पैलेट में PlatformIO Serial Monitor विकल्प](../../../../../translated_images/hi/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    एक नया टर्मिनल खुलेगा, और सीरियल पोर्ट से भेजा गया डेटा इस टर्मिनल में लगातार दिखाई देगा:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` हर 5 सेकंड में सीरियल मॉनिटर पर प्रिंट करेगा।

> 💁 आप यह कोड यहाँ पा सकते हैं [कोड/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) फ़ोल्डर।

😀 आपका 'Hello World' प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->