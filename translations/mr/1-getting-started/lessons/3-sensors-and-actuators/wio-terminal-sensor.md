# सेन्सर जोडा - Wio Terminal

या धड्याच्या भागात, तुम्ही तुमच्या Wio Terminal वरील प्रकाश सेन्सर वापराल.

## हार्डवेअर

या धड्यासाठीचा सेन्सर हा **प्रकाश सेन्सर** आहे, जो [फोटोडायोड](https://wikipedia.org/wiki/Photodiode) वापरून प्रकाशाचे विद्युत सिग्नलमध्ये रूपांतर करतो. हा एक अॅनालॉग सेन्सर आहे, जो 0 ते 1,023 पर्यंतचे पूर्णांक मूल्य पाठवतो. हे मूल्य प्रकाशाचे सापेक्ष प्रमाण दर्शवते, परंतु ते [लक्स](https://wikipedia.org/wiki/Lux).

यांसारख्या कोणत्याही प्रमाणित मापन एककाशी संबंधित नसते. प्रकाश सेन्सर Wio Terminal मध्येच बसवलेला असून, त्याच्या मागील बाजूच्या पारदर्शक प्लास्टिकच्या खिडकीतून दिसतो.

![Wio Terminal च्या मागील बाजूचा प्रकाश सेन्सर](../../../../../translated_images/mr/wio-light-sensor.b1f529f3c95f5165.webp)

## प्रकाश सेन्सर प्रोग्राम करा

आता अंगभूत प्रकाश सेन्सर वापरण्यासाठी डिव्हाइस प्रोग्राम करता येईल.

### कार्य

डिव्हाइस प्रोग्राम करा.

1. या असाइनमेंटच्या मागील भागात तयार केलेला nightlight प्रकल्प VS Code मध्ये उघडा

1. खालील ओळ `setup` फंक्शनच्या शेवटी जोडा:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    ही ओळ सेन्सर हार्डवेअरशी संवाद साधण्यासाठी वापरले जाणारे पिन कॉन्फिगर करते.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. मधील मजकूर हटवा `loop` फंक्शनमधील मजकूर.

1. आता रिकाम्या असलेल्या `loop` फंक्शनमध्ये खालील कोड जोडा.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    हा कोड `WIO_LIGHT` पिनवरून अॅनालॉग मूल्य वाचतो. यामुळे अंगभूत प्रकाश सेन्सरकडून 0 ते 1,023 पर्यंतचे मूल्य वाचले जाते. हे मूल्य नंतर सिरियल पोर्टवर पाठवले जाते, त्यामुळे हा कोड चालू असताना तुम्ही ते Serial Monitor मध्ये पाहू शकता. `Serial.print` शेवटी नवीन ओळ न जोडता मजकूर लिहिते, त्यामुळे प्रत्येक ओळ सुरू होईल `Light value:` आणि तिचा शेवट प्रत्यक्ष प्रकाश मूल्यासह होईल.

1. एक सेकंदाचा छोटा विलंब जोडा (१,००० ms) च्या शेवटी `loop` कारण प्रकाशाची पातळी सतत तपासण्याची गरज नसते. विलंबामुळे डिव्हाइसचा वीज वापर कमी होतो.

    ```cpp
    delay(1000);
    ```

1. Wio Terminal पुन्हा तुमच्या संगणकाला जोडा आणि आधी केल्याप्रमाणे नवीन कोड अपलोड करा.

1. Serial Monitor कनेक्ट करा. प्रकाशाची मूल्ये टर्मिनलवर दिसतील. Wio Terminal च्या मागील बाजूचा प्रकाश सेन्सर झाका आणि उघडा; मूल्ये बदलतील.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 हा कोड तुम्हाला [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) फोल्डरमध्ये मिळेल.

😀 तुमच्या nightlight प्रोग्राममध्ये सेन्सर जोडणे यशस्वी झाले!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->