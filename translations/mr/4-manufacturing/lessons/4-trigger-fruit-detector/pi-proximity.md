# जवळीक शोधा - Raspberry Pi

या धड्याच्या भागात, तुम्ही तुमच्या Raspberry Pi मध्ये जवळीक सेन्सर जोडाल आणि त्यावरून अंतर वाचाल.

## हार्डवेअर

Raspberry Pi ला जवळीक सेन्सरची आवश्यकता आहे.

तुम्ही वापरणार असलेला सेन्सर आहे [Grove Time of Flight अंतर सेन्सर](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). हा सेन्सर अंतर शोधण्यासाठी लेसर रेंजिंग मॉड्यूल वापरतो. या सेन्सरची मर्यादा 10mm ते 2000mm आहे (1cm - 2m), आणि तो या मर्यादेतील मूल्ये बऱ्यापैकी अचूकपणे नोंदवतो. 1000mm पेक्षा जास्त अंतर 8109mm म्हणून नोंदवले जाते.

लेसर रेंजफाइंडर सेन्सरच्या मागील बाजूस, Grove सॉकेटच्या विरुद्ध बाजूला आहे.

हा I<sup>2</sup>C सेन्सर आहे.

### Time of Flight सेन्सर जोडा

Grove time of flight सेन्सर Raspberry Pi ला जोडता येतो.

#### कार्य - Time of Flight सेन्सर जोडा

Time of flight सेन्सर जोडा.

![Grove time of flight सेन्सर](../../../../../translated_images/mr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove केबलचे एक टोक time of flight सेन्सरच्या सॉकेटमध्ये घाला. ती फक्त एका दिशेनेच आत जाईल.

1. Raspberry Pi बंद असताना, Grove केबलचे दुसरे टोक यापैकी एका I<sup>2</sup>C सॉकेटला जोडा, ज्यावर **I<sup>2</sup>C** असे चिन्ह आहे. ही सॉकेट्स Pi ला जोडलेल्या Grove Base hat च्या खालच्या रांगेत, GPI पिनच्या विरुद्ध टोकाला आणि कॅमेरा केबलच्या स्लॉटच्या शेजारी आहेत.

![I²C सॉकेटला जोडलेला Grove time of flight सेन्सर](../../../../../translated_images/mr/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Time of flight सेन्सर प्रोग्राम करा

आता जोडलेल्या time of flight सेन्सरचा वापर करण्यासाठी Raspberry Pi प्रोग्राम करता येईल.

### कार्य - time of flight सेन्सर प्रोग्राम करा

डिव्हाइस प्रोग्राम करा.

1. Pi सुरू करा आणि तो बूट होईपर्यंत थांबा.

1. उघडा `fruit-quality-detector` VS Code मध्ये कोड, थेट Pi वर किंवा Remote SSH extension द्वारे कनेक्ट करून.

1. rpi-vl53l0x Pip पॅकेज स्थापित करा. हे VL53L0X time-of-flight अंतर सेन्सरशी संवाद साधणारे Python पॅकेज आहे. हे pip कमांड वापरून स्थापित करा

    ```sh
    pip install rpi-vl53l0x
    ```

1. या प्रोजेक्टमध्ये नावाची नवीन फाइल तयार करा `distance-sensor.py`.

    > 💁 अनेक IoT उपकरणांचे अनुकरण करण्याचा सोपा मार्ग म्हणजे प्रत्येक उपकरणासाठी वेगळी Python फाइल तयार करणे आणि नंतर ती एकाच वेळी चालवणे.

1. या फाइलमध्ये पुढील कोड जोडा:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    यामुळे Grove I<sup>2</sup>C बस लायब्ररी आणि Grove time of flight सेन्सरमध्ये बसवलेल्या मुख्य सेन्सर हार्डवेअरसाठीची सेन्सर लायब्ररी आयात होते.

1. याखाली, सेन्सर वापरण्यासाठी पुढील कोड जोडा:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    हा कोड Grove I<sup>2</sup>C बस वापरून अंतर सेन्सर घोषित करतो आणि नंतर सेन्सर सुरू करतो.

1. शेवटी, अंतर वाचण्यासाठी अनंत लूप जोडा:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    हा कोड सेन्सरकडून वाचण्यासाठी मूल्य उपलब्ध होईपर्यंत थांबतो आणि नंतर ते कन्सोलवर छापतो.

1. हा कोड चालवा.

    > 💁 ही फाइल या नावाने आहे हे विसरू नका `distance-sensor.py`! हे Python द्वारे चालवा, `app.py`.

1. कन्सोलमध्ये अंतराची मोजमापे दिसू लागतील. वस्तू सेन्सरजवळ ठेवा आणि तुम्हाला अंतराचे मोजमाप दिसेल:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    रेंजफाइंडर सेन्सरच्या मागील बाजूस आहे, त्यामुळे अंतर मोजताना योग्य बाजू वापरत असल्याची खात्री करा.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/mr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 हा कोड तुम्हाला येथे मिळेल [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) फोल्डरमध्ये.

😀 तुमचा जवळीक सेन्सर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->