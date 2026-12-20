# GPS ഡാറ്റ വായിക്കുക - Raspberry Pi

ഈ പാഠഭാഗത്തിൽ, നിങ്ങളുടെ Raspberry Pi-യിലേക്ക് ഒരു GPS സെൻസർ ചേർത്ത് അതിൽനിന്നുള്ള മൂല്യങ്ങൾ വായിക്കും.

## ഹാർഡ്‌വെയർ

Raspberry Pi-യ്ക്ക് ഒരു GPS സെൻസർ ആവശ്യമാണ്.

നിങ്ങൾ ഉപയോഗിക്കുന്ന സെൻസർ [Grove GPS Air530 സെൻസർ](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)ആണ്. വേഗത്തിലും കൃത്യതയോടെയും സ്ഥാനം കണ്ടെത്താൻ ഈ സെൻസറിന് ഒന്നിലധികം GPS സംവിധാനങ്ങളുമായി ബന്ധിപ്പിക്കാനാകും. സെൻസറിന് രണ്ട് ഭാഗങ്ങളുണ്ട് - സെൻസറിന്റെ പ്രധാന ഇലക്ട്രോണിക് ഘടകങ്ങളും, ഉപഗ്രഹങ്ങളിൽ നിന്നുള്ള റേഡിയോ തരംഗങ്ങൾ സ്വീകരിക്കാൻ നേർത്ത വയർ ഉപയോഗിച്ച് ബന്ധിപ്പിച്ചിരിക്കുന്ന ഒരു ബാഹ്യ ആന്റിനയും.

ഇതൊരു UART സെൻസറാണ്, അതിനാൽ GPS ഡാറ്റ UART വഴി അയയ്ക്കുന്നു.

## GPS സെൻസർ ബന്ധിപ്പിക്കുക

Grove GPS സെൻസർ Raspberry Pi-യുമായി ബന്ധിപ്പിക്കാം.

### പ്രവർത്തനം - GPS സെൻസർ ബന്ധിപ്പിക്കുക

GPS സെൻസർ ബന്ധിപ്പിക്കുക.

![ഒരു Grove GPS സെൻസർ](../../../../../translated_images/ml/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove കേബിളിന്റെ ഒരറ്റം GPS സെൻസറിലെ സോക്കറ്റിൽ ഘടിപ്പിക്കുക. ഒരു ദിശയിൽ മാത്രമേ അത് ഘടിപ്പിക്കാനാകൂ.

1. Raspberry Pi ഓഫ് ചെയ്തിരിക്കുമ്പോൾ, Grove കേബിളിന്റെ മറ്റേയറ്റം അടയാളപ്പെടുത്തിയിരിക്കുന്ന UART സോക്കറ്റിൽ ബന്ധിപ്പിക്കുക **UART** Pi-യിൽ ഘടിപ്പിച്ചിരിക്കുന്ന Grove Base hat-ൽ. ഈ സോക്കറ്റ് മധ്യനിരയിലാണ്; SD Card സ്ലോട്ടിനോട് അടുത്ത വശത്ത്, USB പോർട്ടുകളുടെയും ഇഥർനെറ്റ് സോക്കറ്റിന്റെയും എതിർവശത്താണ്.

    ![UART സോക്കറ്റുമായി ബന്ധിപ്പിച്ച Grove GPS സെൻസർ](../../../../../translated_images/ml/pi-gps-sensor.1f99ee2b2f652891.webp)

1. ഘടിപ്പിച്ചിരിക്കുന്ന ആന്റിനയ്ക്ക് ആകാശം കാണാനാകുന്ന വിധത്തിൽ GPS സെൻസർ വെക്കുക - കഴിയുമെങ്കിൽ തുറന്ന ജനലിനരികിലോ പുറത്തോ. ആന്റിനയുടെ വഴിയിൽ തടസ്സങ്ങളൊന്നുമില്ലെങ്കിൽ വ്യക്തമായ സിഗ്നൽ ലഭിക്കുന്നത് എളുപ്പമാണ്.

## GPS സെൻസർ പ്രോഗ്രാം ചെയ്യുക

ഘടിപ്പിച്ച GPS സെൻസർ ഉപയോഗിക്കാൻ ഇനി Raspberry Pi പ്രോഗ്രാം ചെയ്യാം.

### പ്രവർത്തനം - GPS സെൻസർ പ്രോഗ്രാം ചെയ്യുക

ഉപകരണം പ്രോഗ്രാം ചെയ്യുക.

1. Pi ഓണാക്കി ബൂട്ട് ആകുന്നതുവരെ കാത്തിരിക്കുക

1. GPS സെൻസറിന് 2 LED-കളുണ്ട് - ഡാറ്റ അയയ്ക്കുമ്പോൾ മിന്നുന്ന നീല LED-യും ഉപഗ്രഹങ്ങളിൽ നിന്ന് ഡാറ്റ സ്വീകരിക്കുമ്പോൾ ഓരോ സെക്കൻഡിലും മിന്നുന്ന പച്ച LED-യും. Pi ഓൺ ചെയ്യുമ്പോൾ നീല LED മിന്നുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. കുറച്ച് മിനിറ്റുകൾക്കുശേഷം പച്ച LED മിന്നും - അങ്ങനെ സംഭവിച്ചില്ലെങ്കിൽ, ആന്റിനയുടെ സ്ഥാനം മാറ്റേണ്ടിവന്നേക്കാം.

1. Pi-യിൽ നേരിട്ട് VS Code തുറക്കുക, അല്ലെങ്കിൽ Remote SSH എക്സ്റ്റൻഷൻ വഴി ബന്ധിപ്പിക്കുക.

    > ⚠️ ആവശ്യമെങ്കിൽ, [VS Code സജ്ജീകരിച്ച് തുറക്കുന്നതിനുള്ള പാഠം 1-ലെ നിർദ്ദേശങ്ങൾ കാണുക](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth-നെ പിന്തുണയ്ക്കുന്ന പുതിയ Raspberry Pi പതിപ്പുകളിൽ, Bluetooth ഉപയോഗിക്കുന്ന സീരിയൽ പോർട്ടും Grove UART പോർട്ടുപയോഗിക്കുന്ന പോർട്ടും തമ്മിൽ ഒരു സംഘർഷമുണ്ട്. ഇത് പരിഹരിക്കാൻ, താഴെപ്പറയുന്നവ ചെയ്യുക:

    1. VS Code ടെർമിനലിൽ നിന്ന്, `/boot/config.txt` ഫയൽ `nano`ഉൾനിർമ്മിത ടെർമിനൽ ടെക്സ്റ്റ് എഡിറ്ററായ nano ഉപയോഗിച്ച്, താഴെപ്പറയുന്ന കമാൻഡ് നൽകി തിരുത്തുക:

        ```sh
        sudo nano /boot/config.txt
        ```

        > ഈ ഫയൽ VS Code-ൽ തിരുത്താനാകില്ല, കാരണം ഇതിന് `sudo` അനുമതികൾ, അതായത് ഉയർന്ന അനുമതി വേണം. VS Code-ന് ഈ അനുമതിയോടെ പ്രവർത്തിക്കാനാകില്ല.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        നിങ്ങളുടെ ഉപകരണത്തിനായുള്ള സാധാരണ കീബോർഡ് കുറുക്കുവഴികൾ ഉപയോഗിച്ച് ഒട്ടിക്കാം (`Ctrl+v` Windows, Linux അല്ലെങ്കിൽ Raspberry Pi OS-ൽ, `Cmd+v` macOS-ൽ).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. ഈ ഫയലിൽ നിരവധി കീ/മൂല്യ ജോഡികളുണ്ട്; അവ ഇടങ്ങൾ ഉപയോഗിച്ച് വേർതിരിച്ചിരിക്കുന്നു. കീയുടെ/മൂല്യ ജോഡികൾ നീക്കം ചെയ്യുക `console`. അവ ഇങ്ങനെ കാണപ്പെടാനാണ് സാധ്യത:

        ```output
        console=serial0,115200 console=tty1 
        ```

        കർസർ കീകൾ ഉപയോഗിച്ച് ഈ വരികളിലേക്ക് നീങ്ങാം; തുടർന്ന് സാധാരണ `del` അല്ലെങ്കിൽ `backspace` കീകൾ ഉപയോഗിച്ച് നീക്കം ചെയ്യാം.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        പുതിയ പതിപ്പ് ഇങ്ങനെയായിരിക്കും:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. ഈ ഫയൽ സംരക്ഷിച്ച് nano-യിൽ നിന്ന് പുറത്തുകടക്കാൻ മുകളിലെ ഘട്ടങ്ങൾ പാലിക്കുക

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. ടെർമിനലിൽ നിന്ന്, `pi` എന്ന പേരിൽ `gps-sensor`എന്ന ഫയൽ സൃഷ്ടിക്കുക `app.py`.

1. ഈ ഫോൾഡർ VS Code-ൽ തുറക്കുക

1. GPS മൊഡ്യൂൾ സീരിയൽ പോർട്ട് വഴി UART ഡാറ്റ അയയ്ക്കുന്നു. നിങ്ങളുടെ Python കോഡിൽ നിന്ന് സീരിയൽ പോർട്ടുമായി ആശയവിനിമയം നടത്താൻ `pyserial` Pip പാക്കേജ് ഇൻസ്റ്റാൾ ചെയ്യുക:

    ```sh
    pip3 install pyserial
    ```

1. താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് നിങ്ങളുടെ `app.py` ഫയലിലേക്ക് ചേർക്കുക:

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

    ഈ കോഡ് `serial` മൊഡ്യൂളിനെ `pyserial` Pip പാക്കേജിൽ നിന്ന് ഇറക്കുമതി ചെയ്യുന്നു. തുടർന്ന് അത് `/dev/ttyAMA0` സീരിയൽ പോർട്ടുമായി ബന്ധിപ്പിക്കുന്നു - Grove Pi Base Hat-ന്റെ UART പോർട്ടിനായി ഉപയോഗിക്കുന്ന സീരിയൽ പോർട്ടിന്റെ വിലാസമാണിത്. തുടർന്ന് ഈ സീരിയൽ കണക്ഷനിൽ നിലവിലുള്ള ഡാറ്റ മായ്ക്കുന്നു.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. ഈ കോഡ് പ്രവർത്തിപ്പിക്കുക. GPS സെൻസറിൽ നിന്നുള്ള റോ ഡാറ്റ താഴെക്കൊടുത്തിരിക്കുന്നതുപോലെ കാണാം:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > നിങ്ങളുടെ കോഡ് നിർത്തുകയും വീണ്ടും ആരംഭിക്കുകയും ചെയ്യുമ്പോൾ താഴെപ്പറയുന്ന പിശകുകളിൽ ഒന്ന് ലഭിച്ചാൽ, while ലൂപ്പിലേക്ക് ഒരു `try - except` ബ്ലോക്ക് ചേർക്കുക.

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

> 💁 ഈ കോഡ് [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) ഫോൾഡറിൽ കണ്ടെത്താം.

😀 നിങ്ങളുടെ GPS സെൻസർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->