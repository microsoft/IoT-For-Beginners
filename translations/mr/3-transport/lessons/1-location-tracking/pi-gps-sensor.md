# GPS डेटा वाचा - Raspberry Pi

या धड्याच्या या भागात, तुम्ही तुमच्या Raspberry Pi ला GPS सेन्सर जोडाल आणि त्यातून मूल्ये वाचाल.

## हार्डवेअर

Raspberry Pi ला GPS सेन्सरची आवश्यकता आहे.

तुम्ही वापरणार असलेला सेन्सर आहे [Grove GPS Air530 सेन्सर](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). हा सेन्सर जलद आणि अचूक स्थाननिश्चितीसाठी अनेक GPS प्रणालींशी जोडला जाऊ शकतो. या सेन्सरचे दोन भाग आहेत - सेन्सरचे मुख्य इलेक्ट्रॉनिक्स आणि उपग्रहांकडून येणाऱ्या रेडिओ लहरी टिपण्यासाठी बारीक ताराने जोडलेला बाह्य अँटेना.

हा UART सेन्सर असल्यामुळे GPS डेटा UART द्वारे पाठवतो.

## GPS सेन्सर जोडा

Grove GPS सेन्सर Raspberry Pi ला जोडता येतो.

### कृती - GPS सेन्सर जोडा

GPS सेन्सर जोडा.

![Grove GPS सेन्सर](../../../../../translated_images/mr/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove केबलचे एक टोक GPS सेन्सरवरील सॉकेटमध्ये घाला. ते फक्त एकाच दिशेने बसेल.

1. Raspberry Pi बंद असताना, Grove केबलचे दुसरे टोक Pi ला जोडलेल्या Grove Base hat वरील **UART** असे चिन्हांकित केलेल्या सॉकेटला जोडा. हे सॉकेट मधल्या रांगेत, SD Card स्लॉटच्या जवळच्या बाजूला आणि USB पोर्ट्स व इथरनेट सॉकेटच्या विरुद्ध बाजूला आहे.

    ![UART सॉकेटला जोडलेला Grove GPS सेन्सर](../../../../../translated_images/mr/pi-gps-sensor.1f99ee2b2f652891.webp)

1. GPS सेन्सर अशा ठिकाणी ठेवा की त्याला जोडलेल्या अँटेनाला आकाश दिसेल - शक्यतो उघड्या खिडकीजवळ किंवा बाहेर. अँटेनाच्या मध्ये काहीही अडथळा नसल्यास स्पष्ट सिग्नल मिळवणे सोपे जाते.

## GPS सेन्सर प्रोग्राम करा

आता जोडलेल्या GPS सेन्सरचा वापर करण्यासाठी Raspberry Pi प्रोग्राम करता येईल.

### कृती - GPS सेन्सर प्रोग्राम करा

डिव्हाइस प्रोग्राम करा.

1. Pi सुरू करा आणि ते बूट होईपर्यंत थांबा

1. GPS सेन्सरवर 2 LED आहेत - डेटा पाठवताना चमकणारा निळा LED आणि उपग्रहांकडून डेटा मिळताना दर सेकंदाला चमकणारा हिरवा LED. Pi सुरू केल्यावर निळा LED चमकत असल्याची खात्री करा. काही मिनिटांनंतर हिरवा LED चमकेल - तसे न झाल्यास, तुम्हाला अँटेनाची जागा बदलावी लागू शकते.

1. Pi वर थेट किंवा Remote SSH extension द्वारे कनेक्ट करून VS Code सुरू करा.

    > ⚠️ गरज पडल्यास, तुम्ही पाहू शकता [धडा 1 मधील VS Code सेट अप करून सुरू करण्याच्या सूचना](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth ला समर्थन देणाऱ्या Raspberry Pi च्या नवीन आवृत्त्यांमध्ये Bluetooth साठी वापरल्या जाणाऱ्या सिरीयल पोर्टचा आणि Grove UART पोर्टसाठी वापरल्या जाणाऱ्या पोर्टचा परस्पर संघर्ष होतो. हे दुरुस्त करण्यासाठी, पुढील गोष्टी करा:

    1. VS Code टर्मिनलमधून, `/boot/config.txt` फाइल संपादित करण्यासाठी `nano`हा अंतर्भूत टर्मिनल मजकूर संपादक वापरून पुढील कमांड चालवा:

        ```sh
        sudo nano /boot/config.txt
        ```

        > ही फाइल VS Code मध्ये संपादित करता येत नाही, कारण ती संपादित करण्यासाठी तुम्हाला `sudo` परवानग्या, म्हणजेच वाढीव परवानगी, आवश्यक आहे. VS Code कडे ही परवानगी नसते.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        तुमच्या डिव्हाइससाठी नेहमीचे कीबोर्ड शॉर्टकट वापरून तुम्ही पेस्ट करू शकता (`Ctrl+v` Windows, Linux किंवा Raspberry Pi OS वर `Cmd+v` macOS वर).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. या फाइलमध्ये अनेक की/मूल्य जोड्या स्पेसने वेगळ्या केलेल्या आहेत. की साठीच्या कोणत्याही की/मूल्य जोड्या काढून टाका `console`. त्या बहुधा अशा दिसतील:

        ```output
        console=serial0,115200 console=tty1 
        ```

        कर्सर की वापरून या नोंदींपर्यंत जा, नंतर नेहमीच्या `del` किंवा `backspace` की वापरून त्या हटवा.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        नवीन आवृत्ती अशी असेल:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. ही फाइल सेव्ह करून nano मधून बाहेर पडण्यासाठी वरील पायऱ्या वापरा

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. टर्मिनलमधून, `pi` वापरकर्त्याच्या होम डिरेक्टरीमध्ये `gps-sensor`नावाचे नवीन फोल्डर तयार करा. या फोल्डरमध्ये नावाची फाइल तयार करा `app.py`.

1. हे फोल्डर VS Code मध्ये उघडा

1. GPS मॉड्यूल UART डेटा सिरीयल पोर्टद्वारे पाठवते. तुमच्या Python कोडमधून सिरीयल पोर्टशी संवाद साधण्यासाठी `pyserial` Pip पॅकेज स्थापित करा:

    ```sh
    pip3 install pyserial
    ```

1. पुढील कोड तुमच्या `app.py` फाइलमध्ये जोडा:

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

    हा कोड `serial` मॉड्यूल `pyserial` Pip पॅकेजमधून आयात करतो. त्यानंतर तो `/dev/ttyAMA0` सिरीयल पोर्टशी जोडतो - हा त्या सिरीयल पोर्टचा पत्ता आहे जो Grove Pi Base Hat त्याच्या UART पोर्टसाठी वापरतो. त्यानंतर तो या सिरीयल कनेक्शनमधील आधीचा कोणताही डेटा साफ करतो.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. हा कोड चालवा. तुम्हाला GPS सेन्सरकडून पुढीलप्रमाणे कच्चे आउटपुट दिसेल:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > तुमचा कोड थांबवताना आणि पुन्हा सुरू करताना पुढील त्रुटींपैकी एखादी आल्यास, तुमच्या while लूपमध्ये `try - except` ब्लॉक जोडा.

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

> 💁 तुम्हाला हा कोड [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) फोल्डरमध्ये मिळेल.

😀 तुमचा GPS सेन्सर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->