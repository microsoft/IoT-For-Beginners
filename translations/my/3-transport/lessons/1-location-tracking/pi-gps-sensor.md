# GPS ဒေတာဖတ်ရှုခြင်း - Raspberry Pi

ဤသင်ခန်းစာ၏ အပိုင်းတွင် Raspberry Pi သို့ GPS အာရုံခံကိရိယာတစ်ခု ထည့်သွင်းပြီး ၎င်းထံမှ တန်ဖိုးများကို ဖတ်ရှုမည်ဖြစ်သည်။

## ဟာ့ဒ်ဝဲ

Raspberry Pi အတွက် GPS အာရုံခံကိရိယာတစ်ခု လိုအပ်သည်။

သင်အသုံးပြုမည့် အာရုံခံကိရိယာမှာ [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)ဖြစ်သည်။ ဤအာရုံခံကိရိယာသည် GPS စနစ်အများအပြားနှင့် ချိတ်ဆက်နိုင်သောကြောင့် တည်နေရာကို မြန်ဆန်တိကျစွာ ရယူနိုင်သည်။ အာရုံခံကိရိယာတွင် အပိုင်း ၂ ပိုင်း ပါဝင်သည် - အာရုံခံကိရိယာ၏ အဓိကအီလက်ထရွန်နစ်အစိတ်အပိုင်းနှင့် ဂြိုဟ်တုများမှ ရေဒီယိုလှိုင်းများကို ဖမ်းယူရန် ပါးလွှာသောကြိုးဖြင့် ချိတ်ဆက်ထားသည့် ပြင်ပအင်တင်နာတို့ဖြစ်သည်။

ဤသည် UART အာရုံခံကိရိယာဖြစ်ပြီး GPS ဒေတာကို UART မှတစ်ဆင့် ပေးပို့သည်။

## GPS အာရုံခံကိရိယာကို ချိတ်ဆက်ပါ

Grove GPS အာရုံခံကိရိယာကို Raspberry Pi နှင့် ချိတ်ဆက်နိုင်သည်။

### လုပ်ဆောင်ရန် - GPS အာရုံခံကိရိယာကို ချိတ်ဆက်ပါ

GPS အာရုံခံကိရိယာကို ချိတ်ဆက်ပါ။

![Grove GPS အာရုံခံကိရိယာ](../../../../../translated_images/my/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove ကြိုးတစ်ဖက်ကို GPS အာရုံခံကိရိယာရှိ ပေါက်ထဲသို့ ထည့်ပါ။ ၎င်းသည် တစ်ဖက်တည်းကိုသာ မျက်နှာမူ၍ ထည့်သွင်းနိုင်သည်။

1. Raspberry Pi ၏ ပါဝါပိတ်ထားစဉ် Grove ကြိုး၏ အခြားတစ်ဖက်ကို အမှတ်အသားပြုထားသော UART ပေါက်နှင့် ချိတ်ဆက်ပါ **UART** Pi တွင် တပ်ဆင်ထားသော Grove Base hat ပေါ်ရှိ ပေါက်ဖြစ်သည်။ ဤပေါက်သည် အလယ်တန်းရှိပြီး SD Card ပေါက်နှင့် အနီးဆုံးဘက်တွင် တည်ရှိသည်။ USB ပေါက်များနှင့် ethernet ပေါက်တို့၏ ဆန့်ကျင်ဘက်အဆုံးတွင် ဖြစ်သည်။

    ![UART ပေါက်နှင့် ချိတ်ဆက်ထားသော Grove GPS အာရုံခံကိရိယာ](../../../../../translated_images/my/pi-gps-sensor.1f99ee2b2f652891.webp)

1. တပ်ဆင်ထားသော အင်တင်နာက ကောင်းကင်ကို မြင်နိုင်အောင် GPS အာရုံခံကိရိယာကို နေရာချပါ - ဖြစ်နိုင်လျှင် ဖွင့်ထားသော ပြတင်းပေါက်အနီး သို့မဟုတ် အပြင်ဘက်တွင် ထားပါ။ အင်တင်နာရှေ့တွင် အတားအဆီးမရှိလျှင် ပိုမိုကြည်လင်သော အချက်ပြမှုကို ရရှိရန် လွယ်ကူသည်။

## GPS အာရုံခံကိရိယာကို ပရိုဂရမ်ရေးပါ

ယခု Raspberry Pi ကို ချိတ်ဆက်ထားသော GPS အာရုံခံကိရိယာကို အသုံးပြုရန် ပရိုဂရမ်ရေးနိုင်ပြီဖြစ်သည်။

### လုပ်ဆောင်ရန် - GPS အာရုံခံကိရိယာကို ပရိုဂရမ်ရေးပါ

စက်ကို ပရိုဂရမ်ရေးပါ။

1. Pi ကို ပါဝါဖွင့်ပြီး စတင်တက်လာသည်အထိ စောင့်ပါ

1. GPS အာရုံခံကိရိယာတွင် LED ၂ လုံးရှိသည် - ဒေတာပို့လွှတ်ချိန်တွင် အပြာရောင် LED မှိတ်တုတ်မှိတ်တုတ်လင်းပြီး ဂြိုဟ်တုများထံမှ ဒေတာလက်ခံရရှိသည့်အခါတိုင်း တစ်စက္ကန့်လျှင် အစိမ်းရောင် LED လင်းသည်။ Pi ကို ပါဝါဖွင့်သောအခါ အပြာရောင် LED မှိတ်တုတ်မှိတ်တုတ်လင်းနေကြောင်း စစ်ဆေးပါ။ မိနစ်အနည်းငယ်ကြာပြီးနောက် အစိမ်းရောင် LED လင်းလာမည် - မလင်းပါက အင်တင်နာ၏ နေရာကို ပြောင်းရွှေ့ရန် လိုအပ်နိုင်သည်။

1. Pi ပေါ်တွင် တိုက်ရိုက်ဖြစ်စေ၊ Remote SSH extension မှတစ်ဆင့် ချိတ်ဆက်၍ဖြစ်စေ VS Code ကို ဖွင့်ပါ။

    > ⚠️ လိုအပ်ပါက [သင်ခန်းစာ ၁ တွင် VS Code စတင်ပြင်ဆင်ခြင်းနှင့် ဖွင့်ခြင်းဆိုင်ရာ ညွှန်ကြားချက်များကို ကိုးကားနိုင်သည်](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth ကို ပံ့ပိုးသည့် Raspberry Pi ဗားရှင်းအသစ်များတွင် Bluetooth အသုံးပြုသည့် serial port နှင့် Grove UART ပေါက်က အသုံးပြုသည့် serial port တို့အကြား ပဋိပက္ခရှိသည်။ ၎င်းကို ဖြေရှင်းရန် အောက်ပါအတိုင်း လုပ်ဆောင်ပါ -

    1. VS Code terminal မှ `/boot/config.txt` ဖိုင်ကို `nano`ဖြင့် အောက်ပါ command ကို အသုံးပြု၍ ပြင်ဆင်ပါ။ ၎င်းသည် terminal အတွင်း အသုံးပြုနိုင်သော စာသားတည်းဖြတ်ကိရိယာတစ်ခုဖြစ်သည်။

        ```sh
        sudo nano /boot/config.txt
        ```

        > ဤဖိုင်ကို VS Code ဖြင့် ပြင်ဆင်၍မရပါ၊ အကြောင်းမှာ ၎င်းကို `sudo` ခွင့်ပြုချက်၊ အဆင့်မြှင့်ထားသော ခွင့်ပြုချက်ဖြင့် ပြင်ဆင်ရန် လိုအပ်သောကြောင့်ဖြစ်သည်။ VS Code တွင် ဤခွင့်ပြုချက်ဖြင့် အလုပ်လုပ်နိုင်ခြင်းမရှိပါ။

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        သင့်စက်တွင် ပုံမှန်အသုံးပြုသော ကီးဘုတ်ဖြတ်လမ်းများဖြင့် ကူးထည့်နိုင်သည် (`Ctrl+v` Windows၊ Linux သို့မဟုတ် Raspberry Pi OS တွင် `Cmd+v` macOS တွင်).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. ဤဖိုင်တွင် space များဖြင့် ခွဲထားသော key/value အတွဲများစွာ ပါရှိသည်။ key/အတွက်ရှိသော key `console`value အတွဲအားလုံးကို ဖယ်ရှားပါ။ ၎င်းတို့သည် အောက်ပါပုံစံမျိုး ဖြစ်နိုင်သည် -

        ```output
        console=serial0,115200 console=tty1 
        ```

        cursor keys ဖြင့် ဤစာကြောင်းများသို့ သွားပြီး ပုံမှန် `del` သို့မဟုတ် `backspace` ခလုတ်များဖြင့် ဖျက်နိုင်သည်။

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        ဗားရှင်းအသစ်သည် အောက်ပါအတိုင်း ဖြစ်ပါမည် -

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. ဤဖိုင်ကို သိမ်းဆည်းပြီး nano မှ ထွက်ရန် အထက်ပါအဆင့်များကို လိုက်နာပါ

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. terminal မှ `pi` အသုံးပြုသူ၏ home directory အတွင်း `gps-sensor`ဟုခေါ်သော ဖိုင်တွဲအသစ်တစ်ခု ဖန်တီးပါ။ ဤဖိုင်တွဲအတွင်း ဖိုင်တစ်ခု ဖန်တီးပြီး ၎င်းကို `app.py`.

1. ဤဖိုင်တွဲကို VS Code တွင် ဖွင့်ပါ

1. GPS မော်ဂျူးသည် UART ဒေတာကို serial port မှတစ်ဆင့် ပေးပို့သည်။ သင်၏ Python ကုဒ်မှ serial port နှင့် ဆက်သွယ်ရန် `pyserial` Pip ပက်ကေ့ဂျ်ကို ထည့်သွင်းပါ -

    ```sh
    pip3 install pyserial
    ```

1. အောက်ပါကုဒ်ကို သင်၏ `app.py` ဖိုင်ထဲသို့ ထည့်ပါ -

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

    ဤကုဒ်သည် `serial` မော်ဂျူးကို `pyserial` Pip ပက်ကေ့ဂျ်မှ တင်သွင်းသည်။ ထို့နောက် `/dev/ttyAMA0` serial port နှင့် ချိတ်ဆက်သည် - ၎င်းသည် Grove Pi Base Hat ၏ UART ပေါက်တွင် အသုံးပြုသော serial port ၏ လိပ်စာဖြစ်သည်။ ထို့နောက် ဤ serial ချိတ်ဆက်မှုတွင် ရှိပြီးသားဒေတာအားလုံးကို ရှင်းလင်းပေးသည်။

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. ဤကုဒ်ကို လုပ်ဆောင်ပါ။ GPS အာရုံခံကိရိယာမှ ရရှိသော အကြမ်းဒေတာကို အောက်ပါပုံစံမျိုးဖြင့် မြင်ရပါမည် -

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > ကုဒ်ကို ရပ်ပြီး ပြန်စတင်သည့်အခါ အောက်ပါအမှားများထဲမှ တစ်ခုခုရပါက သင်၏ while loop ထဲသို့ `try - except` ဘလောက်တစ်ခု ထည့်ပါ။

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

> 💁 ဤကုဒ်ကို [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) ဖိုင်တွဲတွင် ရှာတွေ့နိုင်သည်။

😀 သင်၏ GPS အာရုံခံကိရိယာ ပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->