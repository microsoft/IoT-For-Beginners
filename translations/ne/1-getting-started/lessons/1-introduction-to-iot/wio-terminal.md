# Wio Terminal

यो [Seeed Studios को Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) WiFi र केही सेन्सर तथा एक्टुएटरहरू भित्रै जडान भएको, साथै [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios को एउटा Wio Terminal](../../../../../translated_images/ne/wio-terminal.b8299ee16587db9a.webp)

## सेटअप

आफ्नो Wio Terminal प्रयोग गर्न, तपाईंले आफ्नो कम्प्युटरमा केही निःशुल्क सफ्टवेयर स्थापना गर्नुपर्नेछ। WiFi मा जडान गर्नुअघि Wio Terminal को फर्मवेयर पनि अद्यावधिक गर्नुपर्नेछ।

### कार्य - सेटअप

आवश्यक सफ्टवेयर स्थापना गर्नुहोस् र फर्मवेयर अद्यावधिक गर्नुहोस्।

1. Visual Studio Code स्थापना गर्नुहोस् (VS Code)। यो तपाईंले आफ्नो उपकरणको कोड C/C++ मा लेख्न प्रयोग गर्ने सम्पादक हो। VS Code स्थापना गर्ने निर्देशनका लागि [VS Code को दस्तावेज](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) हेर्नुहोस्।

    > 💁 Arduino विकासका लागि अर्को लोकप्रिय IDE हो [Arduino IDE](https://www.arduino.cc/en/software)। यदि तपाईंलाई यो उपकरण पहिले नै चलाउन आउँछ भने, VS Code र PlatformIO को सट्टा यसलाई प्रयोग गर्न सक्नुहुन्छ, तर पाठहरूमा VS Code प्रयोग गर्ने निर्देशन दिइनेछ।

1. VS Code को PlatformIO एक्सटेन्सन स्थापना गर्नुहोस्। यो VS Code का लागि माइक्रोकन्ट्रोलरहरूलाई C/C++ मा प्रोग्राम गर्न सहयोग गर्ने एक्सटेन्सन हो। VS Code मा यो एक्सटेन्सन स्थापना गर्ने निर्देशनका लागि [PlatformIO एक्सटेन्सनको दस्तावेज](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) हेर्नुहोस्। यो एक्सटेन्सनलाई C र C++ कोडसँग काम गर्न Microsoft C/C++ एक्सटेन्सन चाहिन्छ, र C/PlatformIO स्थापना गर्दा C++ एक्सटेन्सन स्वतः स्थापना हुन्छ।

1. आफ्नो Wio Terminal कम्प्युटरमा जडान गर्नुहोस्। Wio Terminal को तलपट्टि USB-C पोर्ट छ, जसलाई तपाईंको कम्प्युटरको USB पोर्टमा जडान गर्नुपर्छ। Wio Terminal सँग USB-C देखि USB-A सम्मको केबल आउँछ, तर तपाईंको कम्प्युटरमा USB-C पोर्टहरू मात्र छन् भने USB-C केबल वा USB-A देखि USB-C सम्मको एडाप्टर चाहिन्छ।

1. मा दिइएका निर्देशनहरू पालना गर्नुहोस् [Wio Terminal Wiki को WiFi Overview दस्तावेज](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) आफ्नो Wio Terminal सेटअप गर्न र फर्मवेयर अद्यावधिक गर्न।

## Hello world

नयाँ प्रोग्रामिङ भाषा वा प्रविधि सुरु गर्दा, 'Hello World' एप्लिकेसन बनाउने चलन छ—पाठजस्तो केही देखाउने सानो एप्लिकेसन `"Hello World"` सबै उपकरणहरू सही रूपमा कन्फिगर भएका छन् भनेर देखाउन।

Wio Terminal का लागि Hello World एपले Visual Studio Code लाई PlatformIO सहित सही रूपमा स्थापना गरिएको र माइक्रोकन्ट्रोलर विकासका लागि सेटअप गरिएको छ भनी सुनिश्चित गर्नेछ।

### PlatformIO परियोजना बनाउनुहोस्

पहिलो चरण Wio Terminal का लागि कन्फिगर गरिएको PlatformIO प्रयोग गरी नयाँ परियोजना बनाउनु हो।

#### कार्य - PlatformIO परियोजना बनाउनुहोस्

PlatformIO परियोजना बनाउनुहोस्।

1. Wio Terminal लाई आफ्नो कम्प्युटरमा जडान गर्नुहोस्

1. VS Code खोल्नुहोस्

1. PlatformIO आइकन छेउको मेनु पट्टीमा हुनेछ:

    ![PlatformIO मेनु विकल्प](../../../../../translated_images/ne/vscode-platformio-menu.297be26b9733e5c4.webp)

    यो मेनु वस्तु चयन गर्नुहोस्, त्यसपछि चयन गर्नुहोस् *PIO Home -> Open*

    ![PlatformIO खोल्ने विकल्प](../../../../../translated_images/ne/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. स्वागत स्क्रिनबाट चयन गर्नुहोस् **+ New Project** बटन

    ![नयाँ परियोजना बटन](../../../../../translated_images/ne/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. यसमा परियोजना कन्फिगर गर्नुहोस् *Project Wizard*:

    1. आफ्नो परियोजनाको नाम राख्नुहोस् `nightlight`

    1. को *Board* ड्रपडाउनमा टाइप गर्नुहोस् `WIO` बोर्डहरू फिल्टर गर्न, अनि चयन गर्नुहोस् *Seeeduino Wio Terminal*

    1. लाई यथावत् राख्नुहोस् *Framework* को रूपमा *Arduino*

    1. को विकल्प यथावत् छोड्नुहोस् *Use default location* चेकबक्स चयन गरिएको अवस्थामा, वा त्यसको चयन हटाएर आफ्नो परियोजनाका लागि स्थान छान्नुहोस्

    1. चयन गर्नुहोस् **Finish** बटन

    ![पूरा गरिएको परियोजना विजार्ड](../../../../../translated_images/ne/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO ले Wio Terminal का लागि कोड कम्पाइल गर्न आवश्यक कम्पोनेन्टहरू डाउनलोड गरेर तपाईंको परियोजना बनाउनेछ। यसमा केही मिनेट लाग्न सक्छ।

### PlatformIO परियोजनाको अन्वेषण गर्नुहोस्

VS Code एक्सप्लोररले PlatformIO विजार्डले बनाएका केही फाइल र फोल्डरहरू देखाउनेछ।

#### फोल्डरहरू

* `.pio` - यस फोल्डरमा PlatformIO लाई चाहिने अस्थायी डेटा, जस्तै लाइब्रेरी वा कम्पाइल गरिएको कोड हुन्छ। मेटाइएमा यो स्वतः फेरि बनाइन्छ, र GitHub जस्ता साइटमा परियोजना साझा गर्दा तपाईंले यसलाई स्रोत कोड नियन्त्रणमा थप्नु पर्दैन।
* `.vscode` - यस फोल्डरमा PlatformIO र VS Code ले प्रयोग गर्ने कन्फिगरेसन हुन्छ। मेटाइएमा यो स्वतः फेरि बनाइन्छ, र GitHub जस्ता साइटमा परियोजना साझा गर्दा तपाईंले यसलाई स्रोत कोड नियन्त्रणमा थप्नु पर्दैन।
* `include` - यो फोल्डर तपाईंको कोडमा थप लाइब्रेरीहरू समावेश गर्दा आवश्यक पर्ने बाह्य हेडर फाइलहरूका लागि हो। यी पाठहरूमा तपाईंले यो फोल्डर प्रयोग गर्नुहुने छैन।
* `lib` - यो फोल्डर तपाईंले आफ्नो कोडबाट प्रयोग गर्न चाहने बाह्य लाइब्रेरीहरूका लागि हो। यी पाठहरूमा तपाईंले यो फोल्डर प्रयोग गर्नुहुने छैन।
* `src` - यस फोल्डरमा तपाईंको एप्लिकेसनको मुख्य स्रोत कोड हुन्छ। सुरुमा यसमा एउटा मात्र फाइल हुनेछ - `main.cpp`.
* `test` - यो फोल्डरमा तपाईंले आफ्नो कोडका कुनै पनि एकाइ परीक्षणहरू राख्नुहुन्छ

#### फाइलहरू

* `main.cpp` - यो फाइल `src` फोल्डरमा रहेको तपाईंको एप्लिकेसनको प्रवेश बिन्दु हो। यो फाइल खोल्नुहोस्; यसमा निम्न कोड हुनेछ:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    उपकरण सुरु हुँदा, Arduino फ्रेमवर्कले `setup` प्रकार्य एकपटक चलाउनेछ, त्यसपछि `loop` उपकरण बन्द नगरिएसम्म बारम्बार चलाउनेछ।

* `.gitignore` - यो फाइलले Git स्रोत कोड नियन्त्रणमा तपाईंको कोड थप्दा बेवास्ता गर्नुपर्ने फाइल र डाइरेक्टरीहरू सूचीबद्ध गर्छ, जस्तै GitHub मा रिपोजिटरी अपलोड गर्दा।

* `platformio.ini` - यो फाइलमा तपाईंको उपकरण र एपका कन्फिगरेसन हुन्छन्। यो फाइल खोल्नुहोस्; यसमा निम्न कोड हुनेछ:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    यो `[env:seeed_wio_terminal]` खण्डमा Wio Terminal का लागि कन्फिगरेसन हुन्छ। तपाईंले धेरै `env` खण्डहरू राख्न सक्नुहुन्छ, ताकि तपाईंको कोड धेरै बोर्डहरूका लागि कम्पाइल गर्न सकियोस्।

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` ले Wio Terminal ले प्रयोग गर्ने हार्डवेयर परिभाषित गर्छ (ATSAMD51 मा आधारित माइक्रोकन्ट्रोलर)
  * `board = seeed_wio_terminal` ले माइक्रोकन्ट्रोलर बोर्डको प्रकार परिभाषित गर्छ (Wio Terminal)
  * `framework = arduino` ले यो परियोजनाले Arduino फ्रेमवर्क प्रयोग गरिरहेको छ भनेर परिभाषित गर्छ।

### Hello World एप लेख्नुहोस्

अब तपाईं Hello World एप लेख्न तयार हुनुहुन्छ।

#### कार्य - Hello World एप लेख्नुहोस्

Hello World एप लेख्नुहोस्।

1. खोल्नुहोस् `main.cpp` VS Code मा फाइल

1. कोडलाई निम्नानुसार परिवर्तन गर्नुहोस्:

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

    यो `setup` प्रकार्यले सिरियल पोर्टसँग जडान सुरु गर्छ—यस अवस्थामा, Wio Terminal लाई तपाईंको कम्प्युटरमा जडान गर्न प्रयोग गरिने USB पोर्ट। प्यारामिटर `9600` हो [बाउड दर](https://wikipedia.org/wiki/Symbol_rate) (जसलाई सिम्बल दर पनि भनिन्छ), वा सिरियल पोर्टबाट प्रति सेकेन्ड बिटमा डेटा पठाइने गति। यो सेटिङले ९,६०० बिट (० र १) को डेटा प्रत्येक सेकेन्डमा पठाइन्छ भन्ने जनाउँछ। त्यसपछि यसले सिरियल पोर्ट तयार हुन पर्खन्छ।

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. आफ्नो Wio Terminal लाई अपलोड मोडमा राख्नुहोस्। उपकरणमा नयाँ कोड अपलोड गर्दा हरेक पटक यो गर्नुपर्नेछ:

    1. पावर स्विचलाई छिटो दुई पटक तल तान्नुहोस्—हरेक पटक यो आफैँ अन स्थितिमा फर्किनेछ।

    1. USB पोर्टको दायाँपट्टि रहेको नीलो स्थिति LED जाँच गर्नुहोस्। यो धड्किरहेको हुनुपर्छ।
    
    [![Wio Terminal लाई अपलोड मोडमा राख्ने तरिका देखाउने भिडियो](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    यो कसरी गर्ने भन्ने भिडियो हेर्न माथिको छविमा क्लिक गर्नुहोस्।

1. Wio Terminal मा कोड बनाउनुहोस् र अपलोड गर्नुहोस्

    1. VS Code कमाण्ड प्यालेट खोल्नुहोस्

    1. टाइप गर्नुहोस् `PlatformIO Upload` अपलोड विकल्प खोज्न, अनि चयन गर्नुहोस् *PlatformIO: Upload*

        ![कमाण्ड प्यालेटमा PlatformIO अपलोड विकल्प](../../../../../translated_images/ne/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        अपलोड गर्नुअघि आवश्यक भए PlatformIO ले कोड स्वतः बनाउनेछ।

    1. कोड कम्पाइल गरेर Wio Terminal मा अपलोड गरिनेछ

        > 💁 यदि तपाईं macOS प्रयोग गर्दै हुनुहुन्छ भने, *DISK NOT EJECTED PROPERLY* सम्बन्धी सूचना देखिनेछ। फ्ल्यास गर्ने प्रक्रियामा Wio Terminal ड्राइभका रूपमा माउन्ट हुने र कम्पाइल गरिएको कोड उपकरणमा लेखिएपछि विच्छेद हुने भएकाले यस्तो हुन्छ। तपाईं यो सूचना बेवास्ता गर्न सक्नुहुन्छ।

    ⚠️ अपलोड पोर्ट उपलब्ध नभएको त्रुटि आएमा, पहिले Wio Terminal कम्प्युटरमा जडान भएको, स्क्रिनको बायाँपट्टिको स्विचबाट अन गरिएको र अपलोड मोडमा राखिएको छ भनी सुनिश्चित गर्नुहोस्। तलको हरियो बत्ती बलिरहेको र नीलो बत्ती धड्किरहेको हुनुपर्छ। अझै त्रुटि आएमा, Wio Terminal लाई अपलोड मोडमा जबर्जस्ती राख्न अन/अफ स्विचलाई फेरि छिटो-छिटो दुई पटक तल तान्नुहोस् र पुनः अपलोड गर्ने प्रयास गर्नुहोस्।

PlatformIO मा Serial Monitor हुन्छ, जसले Wio Terminal बाट USB केबल हुँदै पठाइएको डेटा अनुगमन गर्न सक्छ। यसले तपाईंलाई `Serial.println("Hello World");` कमाण्डले पठाएको डेटा अनुगमन गर्न दिन्छ।

1. VS Code कमाण्ड प्यालेट खोल्नुहोस्

1. टाइप गर्नुहोस् `PlatformIO Serial` Serial Monitor विकल्प खोज्न, अनि चयन गर्नुहोस् *PlatformIO: Serial Monitor*

    ![कमाण्ड प्यालेटमा PlatformIO Serial Monitor विकल्प](../../../../../translated_images/ne/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    नयाँ टर्मिनल खुल्नेछ, र सिरियल पोर्टबाट पठाइएको डेटा यस टर्मिनलमा निरन्तर देखाइनेछ:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` हरेक ५ सेकेन्डमा सिरियल मनिटरमा प्रिन्ट हुनेछ।

> 💁 तपाईंले यो कोड [कोड/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको 'Hello World' कार्यक्रम सफल भयो!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->