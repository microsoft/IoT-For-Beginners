# GPS தரவைப் படித்தல் - Raspberry Pi

இந்தப் பாடத்தின் இந்தப் பகுதியில், உங்கள் Raspberry Pi-யில் GPS சென்சாரைச் சேர்த்து, அதிலிருந்து மதிப்புகளைப் படிப்பீர்கள்.

## வன்பொருள்

Raspberry Pi-க்கு GPS சென்சார் தேவை.

நீங்கள் பயன்படுத்தும் சென்சார் [Grove GPS Air530 சென்சார்](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). இந்தச் சென்சார் வேகமாகவும் துல்லியமாகவும் இருப்பிடத்தைப் பெறப் பல GPS அமைப்புகளுடன் இணைக்க முடியும். சென்சார் இரண்டு பகுதிகளைக் கொண்டது — அதன் மைய மின்னணுப் பகுதி, மேலும் செயற்கைக்கோள்களிலிருந்து வரும் ரேடியோ அலைகளைப் பெற மெல்லிய கம்பியால் இணைக்கப்பட்ட வெளிப்புற ஆண்டெனா.

இது UART சென்சார்; எனவே GPS தரவை UART வழியாக அனுப்புகிறது.

## GPS சென்சாரை இணைத்தல்

Grove GPS சென்சாரை Raspberry Pi-யுடன் இணைக்கலாம்.

### பணி - GPS சென்சாரை இணைத்தல்

GPS சென்சாரை இணைக்கவும்.

![ஒரு Grove GPS சென்சார்](../../../../../translated_images/ta/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove கேபிளின் ஒரு முனையை GPS சென்சாரில் உள்ள சாக்கெட்டில் செருகவும். அது ஒரே திசையில் மட்டுமே பொருந்தும்.

1. Raspberry Pi-யின் மின்சாரம் அணைக்கப்பட்டிருக்கும்போது, Grove கேபிளின் மறுமுனையைக் குறியிடப்பட்ட UART சாக்கெட்டில் இணைக்கவும் **UART** Pi-யுடன் இணைக்கப்பட்டுள்ள Grove Base hat-இல். இந்தச் சாக்கெட் நடுவரிசையில், SD Card ஸ்லாட்டுக்கு அருகிலுள்ள பக்கத்தில், USB போர்ட்களுக்கும் ஈதர்நெட் சாக்கெட்டுக்கும் எதிர் முனையில் உள்ளது.

    ![UART சாக்கெட்டுடன் இணைக்கப்பட்ட Grove GPS சென்சார்](../../../../../translated_images/ta/pi-gps-sensor.1f99ee2b2f652891.webp)

1. இணைக்கப்பட்ட ஆண்டெனாவுக்கு வானம் தெளிவாகத் தெரியும்படி GPS சென்சாரை வைக்கவும் — திறந்த ஜன்னலுக்கு அருகில் அல்லது வெளியில் வைப்பது சிறந்தது. ஆண்டெனாவுக்கு இடையூறாக எதுவும் இல்லாவிட்டால் தெளிவான சிக்னலைப் பெறுவது எளிது.

## GPS சென்சாருக்கான நிரலை எழுதுதல்

இப்போது இணைக்கப்பட்ட GPS சென்சாரைப் பயன்படுத்துமாறு Raspberry Pi-க்கு நிரல் எழுதலாம்.

### பணி - GPS சென்சாருக்கான நிரலை எழுதுதல்

சாதனத்துக்கான நிரலை எழுதவும்.

1. Pi-யை இயக்கி, அது துவங்கும் வரை காத்திருக்கவும்

1. GPS சென்சாரில் 2 LED-கள் உள்ளன — தரவு அனுப்பப்படும்போது ஒளிரும் நீல LED, செயற்கைக்கோள்களிலிருந்து தரவு பெறப்படும்போது ஒவ்வொரு நொடியும் ஒளிரும் பச்சை LED. Pi-யை இயக்கும்போது நீல LED ஒளிர்வதை உறுதிசெய்யவும். சில நிமிடங்களுக்குப் பிறகு பச்சை LED ஒளிரும் — அவ்வாறு இல்லையெனில், ஆண்டெனாவின் இடத்தை மாற்ற வேண்டியிருக்கலாம்.

1. Pi-யிலேயே நேரடியாகவோ அல்லது Remote SSH நீட்டிப்பைப் பயன்படுத்தி இணைந்தோ VS Code-ஐத் தொடங்கவும்.

    > ⚠️ தேவைப்பட்டால், [VS Code-ஐ அமைத்து தொடங்குவதற்கான பாடம் 1-இன் வழிமுறைகளைப் பார்க்கலாம்](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth-ஐ ஆதரிக்கும் புதிய Raspberry Pi பதிப்புகளில், Bluetooth பயன்படுத்தும் தொடர் போர்ட்டுக்கும் Grove UART போர்ட் பயன்படுத்தும் தொடர் போர்ட்டுக்கும் இடையே முரண்பாடு உள்ளது. இதைச் சரிசெய்ய, பின்வருவனவற்றைச் செய்யவும்:

    1. VS Code முனையத்தில், `/boot/config.txt` கோப்பைத் திருத்தவும்; இதற்குப் பயன்படுத்தவும் `nano`, உள்ளமைக்கப்பட்ட முனைய உரைத் திருத்தியானது. பின்வரும் கட்டளையைப் பயன்படுத்தவும்:

        ```sh
        sudo nano /boot/config.txt
        ```

        > இந்தக் கோப்பை VS Code-இல் திருத்த முடியாது; இதை `sudo` அனுமதிகளுடன், அதாவது உயர்ந்த அனுமதியுடன் திருத்த வேண்டும். VS Code இந்த அனுமதியுடன் இயங்காது.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        உங்கள் சாதனத்திற்கான வழக்கமான விசைப்பலகை குறுக்குவழிகளைப் பயன்படுத்தி ஒட்டலாம் (`Ctrl+v` Windows, Linux அல்லது Raspberry Pi OS-இல், `Cmd+v` macOS-இல்).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. இந்தக் கோப்பில் பல விசை/மதிப்பு ஜோடிகள் இடைவெளிகளால் பிரிக்கப்பட்டிருக்கும். விசைக்கான எந்த விசை/மதிப்பு ஜோடிகளையும் நீக்கவும் `console`. அவை கீழே உள்ளதைப் போலத் தோன்றலாம்:

        ```output
        console=serial0,115200 console=tty1 
        ```

        கர்சர் விசைகளைப் பயன்படுத்தி இந்தப் பதிவுகளுக்குச் சென்று, வழக்கமான `del` அல்லது `backspace` விசைகளைப் பயன்படுத்தி நீக்கலாம்.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        புதிய பதிப்பு இவ்வாறு இருக்கும்:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. இந்தக் கோப்பைச் சேமித்து nano-விலிருந்து வெளியேற மேலே உள்ள படிகளைப் பின்பற்றவும்

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. முனையத்தில், `pi` பயனரின் home கோப்பகத்தில் `gps-sensor`என்ற பெயரில் புதிய கோப்புறையை உருவாக்கவும். இந்தக் கோப்புறையில் `app.py`.

1. என்ற பெயரில் ஒரு கோப்பை உருவாக்கவும்

1. GPS தொகுதி UART தரவைத் தொடர் போர்ட் வழியாக அனுப்புகிறது. உங்கள் Python குறியீட்டிலிருந்து தொடர் போர்ட்டுடன் தொடர்புகொள்ள `pyserial` Pip தொகுப்பை நிறுவவும்:

    ```sh
    pip3 install pyserial
    ```

1. பின்வரும் குறியீட்டை உங்கள் `app.py` கோப்பில் சேர்க்கவும்:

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

    இந்தக் குறியீடு `serial` தொகுப்பிலிருந்து உள்ள `pyserial` தொகுதியை இறக்குமதி செய்கிறது. பின்னர் அது `/dev/ttyAMA0` தொடர் போர்ட்டுடன் இணைகிறது — இது Grove Pi Base Hat அதன் UART போர்ட்டுக்குப் பயன்படுத்தும் தொடர் போர்ட்டின் முகவரி. அதன் பிறகு, இந்தத் தொடர் இணைப்பில் ஏற்கெனவே உள்ள தரவை அழிக்கிறது.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. இந்தக் குறியீட்டை இயக்கவும். GPS சென்சாரிலிருந்து பின்வருவதைப் போன்ற மூல வெளியீட்டைக் காண்பீர்கள்:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > உங்கள் குறியீட்டை நிறுத்தி மீண்டும் தொடங்கும்போது பின்வரும் பிழைகளில் ஏதேனும் ஏற்பட்டால், உங்கள் while loop-இல் ஒரு `try - except` பகுதியைச் சேர்க்கவும்.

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

> 💁 இந்தக் குறியீட்டை [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) கோப்புறையில் காணலாம்.

😀 உங்கள் GPS சென்சார் நிரல் வெற்றிகரமாக இயங்கியது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->