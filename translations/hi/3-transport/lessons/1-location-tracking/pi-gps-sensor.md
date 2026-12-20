# GPS डेटा पढ़ें - Raspberry Pi

इस पाठ के इस भाग में, आप अपने Raspberry Pi में GPS सेंसर जोड़ेंगे और उससे मान पढ़ेंगे।

## हार्डवेयर

Raspberry Pi के लिए GPS सेंसर आवश्यक है।

आप जिस सेंसर का उपयोग करेंगे, वह है [Grove GPS Air530 सेंसर](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)। यह सेंसर तेज़ी से और सटीक स्थिति जानने के लिए कई GPS प्रणालियों से जुड़ सकता है। सेंसर 2 भागों से बना है—सेंसर के मुख्य इलेक्ट्रॉनिक्स और एक बाहरी एंटीना, जो उपग्रहों से रेडियो तरंगें पकड़ने के लिए पतले तार से जुड़ा होता है।

यह UART सेंसर है, इसलिए GPS डेटा UART के ज़रिए भेजता है।

## GPS सेंसर कनेक्ट करें

Grove GPS सेंसर को Raspberry Pi से कनेक्ट किया जा सकता है।

### कार्य - GPS सेंसर कनेक्ट करें

GPS सेंसर कनेक्ट करें।

![एक Grove GPS सेंसर](../../../../../translated_images/hi/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove केबल का एक सिरा GPS सेंसर के सॉकेट में लगाएँ। यह केवल एक ही दिशा में लगेगा।

1. Raspberry Pi की बिजली बंद होने पर, Grove केबल के दूसरे सिरे को चिह्नित UART सॉकेट से कनेक्ट करें **UART** जो Pi से जुड़े Grove Base hat पर है। यह सॉकेट बीच की पंक्ति में, SD Card स्लॉट के सबसे पास वाली ओर है—USB पोर्ट और ethernet सॉकेट के विपरीत छोर पर।

    ![UART सॉकेट से जुड़ा Grove GPS सेंसर](../../../../../translated_images/hi/pi-gps-sensor.1f99ee2b2f652891.webp)

1. GPS सेंसर को इस तरह रखें कि उससे जुड़ा एंटीना खुले आकाश की ओर हो—आदर्श रूप से खुली खिड़की के पास या बाहर। एंटीने के रास्ते में कोई रुकावट न हो, तो स्पष्ट सिग्नल पाना आसान होता है।

## GPS सेंसर को प्रोग्राम करें

अब Raspberry Pi को जुड़े हुए GPS सेंसर का उपयोग करने के लिए प्रोग्राम किया जा सकता है।

### कार्य - GPS सेंसर को प्रोग्राम करें

डिवाइस को प्रोग्राम करें।

1. Pi को चालू करें और उसके बूट होने तक प्रतीक्षा करें

1. GPS सेंसर में 2 LED हैं—एक नीली LED, जो डेटा भेजे जाने पर चमकती है, और एक हरी LED, जो उपग्रहों से डेटा प्राप्त करते समय हर सेकंड चमकती है। Pi चालू करते समय सुनिश्चित करें कि नीली LED चमक रही हो। कुछ मिनट बाद हरी LED चमकेगी—अगर ऐसा न हो, तो आपको एंटीने की स्थिति बदलनी पड़ सकती है।

1. VS Code खोलें—या तो सीधे Pi पर, या Remote SSH एक्सटेंशन के ज़रिए कनेक्ट करें।

    > ⚠️ ज़रूरत पड़ने पर आप देख सकते हैं [पाठ 1 में VS Code सेट अप करने और खोलने के निर्देश](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth को सपोर्ट करने वाले Raspberry Pi के नए संस्करणों में, Bluetooth द्वारा उपयोग किए जाने वाले serial port और Grove UART पोर्ट द्वारा उपयोग किए जाने वाले पोर्ट के बीच टकराव होता है। इसे ठीक करने के लिए ये काम करें:

    1. VS Code टर्मिनल से, संपादित करें `/boot/config.txt` फ़ाइल को, इसका उपयोग करके `nano`—यह एक अंतर्निहित टर्मिनल टेक्स्ट एडिटर है—निम्न कमांड से:

        ```sh
        sudo nano /boot/config.txt
        ```

        > इस फ़ाइल को VS Code से संपादित नहीं किया जा सकता, क्योंकि इसे `sudo` अनुमतियों के साथ संपादित करना आवश्यक है, यानी उन्नत अनुमति चाहिए। VS Code इस अनुमति के साथ नहीं चलता।

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        आप अपने डिवाइस के सामान्य कीबोर्ड शॉर्टकट का उपयोग करके पेस्ट कर सकते हैं (`Ctrl+v` Windows, Linux या Raspberry Pi OS पर, `Cmd+v` macOS पर).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. इस फ़ाइल में कई कुंजी/मान युग्म हैं, जो रिक्त स्थानों से अलग किए गए हैं। कुंजी/के लिए किसी भी कुंजी `console`. वे शायद कुछ इस तरह दिखेंगे:

        ```output
        console=serial0,115200 console=tty1 
        ```

        आप कर्सर कुंजियों से इन प्रविष्टियों पर जा सकते हैं, फिर सामान्य `del` या `backspace` कुंजियों का उपयोग करके उन्हें मिटा सकते हैं।

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        नया संस्करण इस तरह होगा:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. इस फ़ाइल को सहेजने और nano से बाहर निकलने के लिए ऊपर दिए गए चरणों का पालन करें

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. टर्मिनल से, एक नया फ़ोल्डर बनाएँ `pi` उपयोगकर्ता की होम डायरेक्टरी में, जिसका नाम हो `gps-sensor`। इस फ़ोल्डर में एक फ़ाइल बनाएँ, जिसका नाम हो `app.py`.

1. इस फ़ोल्डर को VS Code में खोलें

1. GPS मॉड्यूल UART डेटा serial port के ज़रिए भेजता है। अपने Python कोड से serial port के साथ संचार करने के लिए इंस्टॉल करें `pyserial` Pip पैकेज:

    ```sh
    pip3 install pyserial
    ```

1. निम्न कोड अपनी `app.py` फ़ाइल में जोड़ें:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    यह कोड `serial` मॉड्यूल को `pyserial` Pip पैकेज से इम्पोर्ट करता है। फिर यह `/dev/ttyAMA0` serial port से कनेक्ट होता है—यह उस serial port का पता है जिसे Grove Pi Base Hat अपने UART पोर्ट के लिए उपयोग करता है। इसके बाद यह इस serial connection से पहले से मौजूद डेटा साफ़ करता है।

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. यह कोड चलाएँ। आपको GPS सेंसर से कच्चा आउटपुट दिखेगा, जो कुछ इस तरह होगा:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > कोड को रोकने और फिर से शुरू करने पर अगर आपको नीचे दी गई त्रुटियों में से कोई एक मिले, तो अपने while लूप में एक `try - except` ब्लॉक जोड़ें।

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 आप यह कोड यहाँ पा सकते हैं [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) फ़ोल्डर में।

😀 आपका GPS सेंसर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->