# GPS डेटा पढ्नुहोस् - Raspberry Pi

यस पाठको यस भागमा, तपाईं आफ्नो Raspberry Pi मा GPS सेन्सर थप्नुहुनेछ र यसबाट मानहरू पढ्नुहुनेछ।

## हार्डवेयर

Raspberry Pi लाई GPS सेन्सर चाहिन्छ।

तपाईंले प्रयोग गर्ने सेन्सर [Grove GPS Air530 सेन्सर](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)हो। यो सेन्सरले छिटो र सटीक स्थान पत्ता लगाउन धेरै GPS प्रणालीहरूसँग जडान गर्न सक्छ। यस सेन्सरका २ भाग छन्—सेन्सरको मुख्य इलेक्ट्रोनिक्स र उपग्रहहरूबाट आउने रेडियो तरङ्गहरू समात्न पातलो तारद्वारा जोडिएको बाह्य एन्टेना।

यो UART सेन्सर हो, त्यसैले यसले UART मार्फत GPS डेटा पठाउँछ।

## GPS सेन्सर जडान गर्नुहोस्

Grove GPS सेन्सरलाई Raspberry Pi मा जडान गर्न सकिन्छ।

### कार्य — GPS सेन्सर जडान गर्नुहोस्

GPS सेन्सर जडान गर्नुहोस्।

![Grove GPS सेन्सर](../../../../../translated_images/ne/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove केबलको एउटा छेउ GPS सेन्सरको सकेटमा घुसाउनुहोस्। यो एकातिरबाट मात्र घुस्छ।

1. Raspberry Pi बन्द भएको बेला, Grove केबलको अर्को छेउ Pi मा जडान गरिएको Grove Base hat को **UART** लेखिएको सकेटमा जडान गर्नुहोस्। यो सकेट बीचको पङ्क्तिमा, SD Card स्लटतर्फको छेउमा, USB पोर्टहरू र इथरनेट सकेटबाट टाढा रहेको छ।

    ![UART सकेटमा जडान गरिएको Grove GPS सेन्सर](../../../../../translated_images/ne/pi-gps-sensor.1f99ee2b2f652891.webp)

1. GPS सेन्सरलाई यससँग जोडिएको एन्टेनाले आकाश देख्ने गरी राख्नुहोस्—आदर्श रूपमा खुला झ्यालको छेउमा वा बाहिर। एन्टेनाको बाटोमा केही नहुँदा स्पष्ट सङ्केत पाउन सजिलो हुन्छ।

## GPS सेन्सर प्रोग्राम गर्नुहोस्

अब Raspberry Pi लाई जोडिएको GPS सेन्सर प्रयोग गर्न प्रोग्राम गर्न सकिन्छ।

### कार्य — GPS सेन्सर प्रोग्राम गर्नुहोस्

यन्त्र प्रोग्राम गर्नुहोस्।

1. Pi लाई अन गर्नुहोस् र बुट हुन पर्खनुहोस्

1. GPS सेन्सरमा २ वटा LED छन्—डेटा प्रसारण हुँदा झिम्किने नीलो LED र उपग्रहबाट डेटा प्राप्त गर्दा हरेक सेकेन्डमा झिम्किने हरियो LED। Pi अन गर्दा नीलो LED झिम्किरहेको छ भनी सुनिश्चित गर्नुहोस्। केही मिनेटपछि हरियो LED झिम्किनेछ—झिम्किएन भने एन्टेनाको स्थान परिवर्तन गर्नुपर्ने हुन सक्छ।

1. VS Code सीधै Pi मा खोल्नुहोस् वा Remote SSH extension मार्फत जडान गर्नुहोस्।

    > ⚠️ आवश्यक परेमा, [VS Code सेटअप गर्ने र खोल्ने निर्देशनहरूका लागि पाठ १ हेर्न सक्नुहुन्छ](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth समर्थन गर्ने Raspberry Pi का नयाँ संस्करणहरूमा, Bluetooth ले प्रयोग गर्ने सिरियल पोर्ट र Grove UART पोर्टले प्रयोग गर्ने पोर्टबीच द्वन्द्व हुन्छ। यसलाई समाधान गर्न, निम्न कार्य गर्नुहोस्:

    1. VS Code टर्मिनलबाट `/boot/config.txt` फाइललाई `nano`प्रयोग गरेर सम्पादन गर्नुहोस्। यो तलको आदेशले खोलिने अन्तर्निर्मित टर्मिनल पाठ सम्पादक हो:

        ```sh
        sudo nano /boot/config.txt
        ```

        > यो फाइल VS Code बाट सम्पादन गर्न सकिँदैन, किनकि यसलाई `sudo` अनुमतिसहित अर्थात् उच्चस्तरीय अनुमति प्रयोग गरेर सम्पादन गर्नुपर्छ। VS Code उच्चस्तरीय अनुमतिमा चल्दैन।

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        तपाईं आफ्नो यन्त्रका सामान्य किबोर्ड सर्टकटहरू प्रयोग गरेर टाँस्न सक्नुहुन्छ (`Ctrl+v` Windows, Linux वा Raspberry Pi OS मा, `Cmd+v` macOS मा).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. यस फाइलमा धेरैवटा कुञ्जी/मान जोडीहरू छन्, जुन खाली ठाउँद्वारा छुट्याइएका हुन्छन्। कुञ्जी/का कुनै पनि कुञ्जी `console`मान जोडीहरू हटाउनुहोस्। तिनीहरू सम्भवतः यस्ता देखिन्छन्:

        ```output
        console=serial0,115200 console=tty1 
        ```

        तपाईं कर्सर कुञ्जीहरू प्रयोग गरेर यी प्रविष्टिहरूमा जान सक्नुहुन्छ, त्यसपछि सामान्य `del` वा `backspace` कुञ्जीहरू प्रयोग गरेर मेटाउन सक्नुहुन्छ।

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        नयाँ संस्करण यस्तो हुनेछ:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. यो फाइल बचत गर्न र nano बाट बाहिर निस्कन माथिका चरणहरू पालना गर्नुहोस्

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. टर्मिनलबाट `pi` प्रयोगकर्ताको गृह डाइरेक्टरीमा `gps-sensor`नामको नयाँ फोल्डर सिर्जना गर्नुहोस्। यस फोल्डरमा नामको फाइल सिर्जना गर्नुहोस् `app.py`.

1. यो फोल्डर VS Code मा खोल्नुहोस्

1. GPS मोड्युलले सिरियल पोर्टमार्फत UART डेटा पठाउँछ। तपाईंको Python कोडबाट सिरियल पोर्टसँग सञ्चार गर्न `pyserial` Pip प्याकेज स्थापना गर्नुहोस्:

    ```sh
    pip3 install pyserial
    ```

1. निम्न कोड आफ्नो `app.py` फाइलमा थप्नुहोस्:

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

    यो कोडले `serial` मोड्युललाई `pyserial` Pip प्याकेजबाट आयात गर्छ। त्यसपछि यसले `/dev/ttyAMA0` सिरियल पोर्टमा जडान गर्छ—यो Grove Pi Base Hat ले आफ्नो UART पोर्टका लागि प्रयोग गर्ने सिरियल पोर्टको ठेगाना हो। त्यसपछि यसले यो सिरियल जडानमा रहेको कुनै पनि पुरानो डेटा हटाउँछ।

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. यो कोड चलाउनुहोस्। तपाईंले GPS सेन्सरबाट निम्नजस्तै कच्चा आउटपुट देख्नुहुनेछ:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > कोड रोक्दा र फेरि सुरु गर्दा निम्नमध्ये कुनै त्रुटि आएमा, आफ्नो while loop मा `try - except` ब्लक थप्नुहोस्।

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

> 💁 यो कोड [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको GPS सेन्सर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->