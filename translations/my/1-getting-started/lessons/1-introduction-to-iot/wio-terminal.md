# Wio Terminal

ဤ [Seeed Studios မှ Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) သည် Arduino နှင့် ကိုက်ညီသော မိုက်ခရိုကွန်ထရိုလာတစ်ခုဖြစ်ပြီး၊ WiFi၊ အာရုံခံကိရိယာများနှင့် လုပ်ဆောင်ကိရိယာအချို့ကို တပ်ဆင်ပြီးသား ပါဝင်သည့်အပြင်၊ [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios ၏ Wio Terminal](../../../../../translated_images/my/wio-terminal.b8299ee16587db9a.webp)

## တပ်ဆင်ပြင်ဆင်ခြင်း

သင်၏ Wio Terminal ကို အသုံးပြုရန် ကွန်ပျူတာတွင် အခမဲ့ဆော့ဖ်ဝဲအချို့ကို ထည့်သွင်းရန် လိုအပ်ပါသည်။ WiFi နှင့် မချိတ်ဆက်မီ Wio Terminal ၏ firmware ကိုလည်း အပ်ဒိတ်လုပ်ရန် လိုအပ်ပါသည်။

### လုပ်ငန်းတာဝန် - တပ်ဆင်ပြင်ဆင်ခြင်း

လိုအပ်သောဆော့ဖ်ဝဲကို ထည့်သွင်းပြီး firmware ကို အပ်ဒိတ်လုပ်ပါ။

1. Visual Studio Code ကို ထည့်သွင်းပါ (VS Code)။ ၎င်းသည် သင့်စက်၏ code ကို/C++ ဖြင့် ရေးသားရန် အသုံးပြုမည့် editor ဖြစ်သည်။ [VS Code စာရွက်စာတမ်းများ](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) တွင် VS Code ထည့်သွင်းနည်း လမ်းညွှန်ချက်များကို ကြည့်ပါ။

    > 💁 Arduino ဖွံ့ဖြိုးတိုးတက်ရေးအတွက် လူသုံးများသော အခြား IDE တစ်ခုမှာ [Arduino IDE](https://www.arduino.cc/en/software)ဖြစ်သည်။ ဤကိရိယာကို သင်နှင့်ရင်းနှီးပြီးသားဖြစ်ပါက VS Code နှင့် PlatformIO အစား ၎င်းကို အသုံးပြုနိုင်သည်။ သို့သော် သင်ခန်းစာများတွင် VS Code အသုံးပြုနည်းအပေါ် အခြေခံ၍ လမ်းညွှန်ချက်များ ပေးထားပါသည်။

1. VS Code PlatformIO extension ကို ထည့်သွင်းပါ။ ၎င်းသည် မိုက်ခရိုကွန်ထရိုလာများကို/C++ ဖြင့် ပရိုဂရမ်ရေးသားနိုင်ရန် ပံ့ပိုးပေးသော VS Code အတွက် extension တစ်ခုဖြစ်သည်။ [PlatformIO extension စာရွက်စာတမ်းများ](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) တွင် ဤ extension ကို VS Code တွင် ထည့်သွင်းနည်း လမ်းညွှန်ချက်များကို ကြည့်ပါ။ ဤ extension သည် C နှင့် C++ code များအတွက် Microsoft C/C++ extension ကို အသုံးပြုရန် လိုအပ်ပြီး၊ C/C++ extension ကို PlatformIO ထည့်သွင်းသည့်အခါ အလိုအလျောက် ထည့်သွင်းပေးပါသည်။

1. သင်၏ Wio Terminal ကို ကွန်ပျူတာနှင့် ချိတ်ဆက်ပါ။ Wio Terminal ၏ အောက်ဘက်တွင် USB-C ပေါက်ပါရှိပြီး ၎င်းကို ကွန်ပျူတာရှိ USB ပေါက်တစ်ခုနှင့် ချိတ်ဆက်ရပါမည်။ Wio Terminal တွင် USB-C မှ USB-A သို့ပြောင်းသည့်ကြိုး ပါဝင်သော်လည်း သင့်ကွန်ပျူတာတွင် USB-C ပေါက်များသာရှိပါက USB-C ကြိုးတစ်ချောင်း သို့မဟုတ် USB-A မှ USB-C သို့ပြောင်းသည့် adapter တစ်ခု လိုအပ်ပါမည်။

1. ပါရှိသော လမ်းညွှန်ချက်များကို လိုက်နာပါ [Wio Terminal Wiki WiFi Overview စာရွက်စာတမ်းများ](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) သင့် Wio Terminal ကို စတင်ပြင်ဆင်ပြီး firmware ကို အပ်ဒိတ်လုပ်ရန်။

## မင်္ဂလာပါ ကမ္ဘာကြီး

ပရိုဂရမ်းမင်းဘာသာစကား သို့မဟုတ် နည်းပညာအသစ်တစ်ခုကို စတင်လေ့လာသည့်အခါ `"Hello World"` ကိရိယာအားလုံးကို မှန်ကန်စွာ စီစဉ်တပ်ဆင်ထားကြောင်း ပြသရန်ဖြစ်သည်။

Wio Terminal အတွက် Hello World အက်ပ်က Visual Studio Code ကို PlatformIO နှင့်အတူ မှန်ကန်စွာ ထည့်သွင်းပြီး မိုက်ခရိုကွန်ထရိုလာဖွံ့ဖြိုးရေးအတွက် ပြင်ဆင်ထားကြောင်း သေချာစေပါမည်။

### PlatformIO ပရောဂျက်တစ်ခု ဖန်တီးပါ

ပထမဆုံးအဆင့်မှာ Wio Terminal အတွက် ပြင်ဆင်သတ်မှတ်ထားသော PlatformIO ကို အသုံးပြုပြီး ပရောဂျက်အသစ်တစ်ခု ဖန်တီးခြင်းဖြစ်သည်။

#### လုပ်ငန်းတာဝန် - PlatformIO ပရောဂျက်တစ်ခု ဖန်တီးခြင်း

PlatformIO ပရောဂျက်ကို ဖန်တီးပါ။

1. Wio Terminal ကို ကွန်ပျူတာနှင့် ချိတ်ဆက်ပါ

1. VS Code ကို ဖွင့်ပါ

1. PlatformIO အိုင်ကွန်ကို ဘေးဘက်မီနူးဘားတွင် တွေ့ရပါမည်-

    ![Platform IO မီနူးရွေးချယ်စရာ](../../../../../translated_images/my/vscode-platformio-menu.297be26b9733e5c4.webp)

    ဤမီနူးကို ရွေးပြီးနောက် *PIO Home -> ဖွင့်ရန်*

    ![Platform IO ဖွင့်ရန် ရွေးချယ်စရာ](../../../../../translated_images/my/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. ကြိုဆိုရေးမျက်နှာပြင်မှ **+ ပရောဂျက်အသစ်** ခလုတ်ကို ရွေးပါ

    ![ပရောဂျက်အသစ်ခလုတ်](../../../../../translated_images/my/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. ပရောဂျက်ကို *Project Wizard*:

    1. တွင် ပြင်ဆင်သတ်မှတ်ပါ- `nightlight`

    1. အမည်ပေးရန် *ဘုတ်* dropdown မှ `WIO` ဘုတ်များကို စစ်ထုတ်ရန် ရိုက်ထည့်ပြီး *Seeeduino Wio Terminal*

    1. ကို ရွေးပါ။ *Framework* ကို *Arduino*

    1. အဖြစ် ထားပါ။ *ပုံမှန်တည်နေရာကို အသုံးပြုရန်* checkbox ကို အမှန်ခြစ်ထားပါ၊ သို့မဟုတ် အမှန်ခြစ်ဖြုတ်ပြီး ပရောဂျက်အတွက် တည်နေရာတစ်ခု ရွေးပါ။

    1. ပြီးဆုံးရန် **Finish** ခလုတ်ကို ရွေးပါ

    ![ပြီးစီးသွားသော Project Wizard](../../../../../translated_images/my/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO သည် Wio Terminal အတွက် code ကို compile လုပ်ရန် လိုအပ်သော အစိတ်အပိုင်းများကို ဒေါင်းလုဒ်လုပ်ပြီး သင့်ပရောဂျက်ကို ဖန်တီးပါမည်။ ၎င်းသည် မိနစ်အနည်းငယ် ကြာနိုင်ပါသည်။

### PlatformIO ပရောဂျက်ကို လေ့လာပါ

VS Code explorer တွင် PlatformIO wizard က ဖန်တီးထားသော ဖိုင်များနှင့် ဖိုင်တွဲများကို တွေ့ရပါမည်။

#### ဖိုင်တွဲများ

* `.pio` - ဤဖိုင်တွဲတွင် PlatformIO အတွက် လိုအပ်သော ယာယီဒေတာများ၊ ဥပမာ libraries သို့မဟုတ် compile လုပ်ထားသော code များ ပါဝင်သည်။ ဖျက်လိုက်ပါက အလိုအလျောက် ပြန်လည်ဖန်တီးပေးမည်ဖြစ်ပြီး၊ GitHub ကဲ့သို့သော ဝဘ်ဆိုက်များတွင် သင့်ပရောဂျက်ကို မျှဝေပါက source code control ထဲသို့ ထည့်ရန် မလိုအပ်ပါ။
* `.vscode` - ဤဖိုင်တွဲတွင် PlatformIO နှင့် VS Code အသုံးပြုသော configuration ပါဝင်သည်။ ဖျက်လိုက်ပါက အလိုအလျောက် ပြန်လည်ဖန်တီးပေးမည်ဖြစ်ပြီး၊ GitHub ကဲ့သို့သော ဝဘ်ဆိုက်များတွင် သင့်ပရောဂျက်ကို မျှဝေပါက source code control ထဲသို့ ထည့်ရန် မလိုအပ်ပါ။
* `include` - ဤဖိုင်တွဲသည် သင့် code ထဲသို့ ထပ်ဆောင်း libraries များ ထည့်သောအခါ လိုအပ်သည့် ပြင်ပ header ဖိုင်များအတွက် ဖြစ်သည်။ ဤသင်ခန်းစာများတွင် ဤဖိုင်တွဲကို အသုံးပြုမည်မဟုတ်ပါ။
* `lib` - ဤဖိုင်တွဲသည် သင့် code မှ ခေါ်ယူအသုံးပြုလိုသော ပြင်ပ libraries များအတွက် ဖြစ်သည်။ ဤသင်ခန်းစာများတွင် ဤဖိုင်တွဲကို အသုံးပြုမည်မဟုတ်ပါ။
* `src` - ဤဖိုင်တွဲတွင် သင့်အက်ပ်၏ အဓိက source code ပါဝင်သည်။ အစပိုင်းတွင် ဖိုင်တစ်ခုသာ ပါဝင်မည် - `main.cpp`.
* `test` - ဤဖိုင်တွဲတွင် သင့် code အတွက် unit test များကို ထည့်ထားနိုင်သည်

#### ဖိုင်များ

* `main.cpp` - ဤဖိုင်တွဲရှိ ဖိုင် `src` တွင် သင့်အက်ပ်၏ entry point ပါဝင်သည်။ ဤဖိုင်ကို ဖွင့်ပါက အောက်ပါ code ကို တွေ့ရပါမည်-

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    စက်ကို စတင်ဖွင့်သည့်အခါ Arduino framework သည် `setup` function ကို တစ်ကြိမ် လုပ်ဆောင်ပြီးနောက် `loop` function ကို စက်ပိတ်သည်အထိ ထပ်ခါတလဲလဲ လုပ်ဆောင်ပါမည်။

* `.gitignore` - ဤဖိုင်တွင် GitHub ရှိ repository တစ်ခုသို့ တင်ခြင်းကဲ့သို့ သင့် code ကို git source code control ထဲသို့ ထည့်သောအခါ လျစ်လျူရှုရမည့် ဖိုင်များနှင့် လမ်းညွှန်များကို စာရင်းပြုစုထားသည်။

* `platformio.ini` - ဤဖိုင်တွင် သင့်စက်နှင့်အက်ပ်အတွက် configuration ပါဝင်သည်။ ဤဖိုင်ကို ဖွင့်ပါက အောက်ပါ code ကို တွေ့ရပါမည်-

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    The `[env:seeed_wio_terminal]` အပိုင်းတွင် Wio Terminal အတွက် configuration ပါဝင်သည်။ သင့် code ကို ဘုတ်အမျိုးအစားများစွာအတွက် compile လုပ်နိုင်ရန် `env` အပိုင်းများစွာ ထည့်သွင်းနိုင်သည်။

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminal အသုံးပြုသည့် hardware ကို သတ်မှတ်ပေးသည် (ATSAMD51 ကို အခြေခံထားသော မိုက်ခရိုကွန်ထရိုလာတစ်ခု)
  * `board = seeed_wio_terminal` မိုက်ခရိုကွန်ထရိုလာဘုတ် အမျိုးအစားကို သတ်မှတ်ပေးသည် (Wio Terminal ဖြစ်သည်)
  * `framework = arduino` ဤပရောဂျက်တွင် Arduino framework ကို အသုံးပြုကြောင်း သတ်မှတ်ပေးသည်။

### Hello World အက်ပ်ကို ရေးသားပါ

ယခုအခါ Hello World အက်ပ်ကို ရေးသားရန် အသင့်ဖြစ်ပါပြီ။

#### လုပ်ငန်းတာဝန် - Hello World အက်ပ်ကို ရေးသားခြင်း

Hello World အက်ပ်ကို ရေးသားပါ။

1. ဖွင့်ပါ `main.cpp` ဖိုင်ကို VS Code တွင် ဖွင့်ပါ

1. code ကို အောက်ပါအတိုင်း ပြင်ဆင်ပါ-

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

    The `setup` function သည် serial port နှင့် ချိတ်ဆက်မှုကို စတင်ပြင်ဆင်ပေးသည်။ ဤနေရာတွင် ၎င်းသည် Wio Terminal ကို ကွန်ပျူတာနှင့် ချိတ်ဆက်ရန် အသုံးပြုသော USB ပေါက်ဖြစ်သည်။ parameter `9600` သည် [baud rate](https://wikipedia.org/wiki/Symbol_rate) (ဟုလည်း ခေါ်ပြီး Symbol rate ဟုလည်း သိကြသည်)ဖြစ်ကာ serial port မှတစ်ဆင့် အချက်အလက်များကို တစ်စက္ကန့်လျှင် ဘစ်မည်မျှဖြင့် ပို့မည်ဆိုသည့် အမြန်နှုန်းကို သတ်မှတ်သည်။ ဤသတ်မှတ်ချက်အရ တစ်စက္ကန့်လျှင် အချက်အလက် ၉,၆၀၀ ဘစ် (0 များနှင့် 1 များ) ကို ပို့မည်ဖြစ်သည်။ ထို့နောက် serial port အသင့်ဖြစ်လာသည်အထိ စောင့်ဆိုင်းသည်။

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. သင်၏ Wio Terminal ကို upload mode သို့ ပြောင်းပါ။ စက်ထဲသို့ code အသစ်တင်တိုင်း ဤအဆင့်ကို လုပ်ဆောင်ရန် လိုအပ်ပါမည်-

    1. ပါဝါခလုတ်ကို အမြန်နှစ်ကြိမ် အောက်သို့ ဆွဲချပါ။ တစ်ကြိမ်စီတွင် ၎င်းသည် ဖွင့်ထားသည့် အနေအထားသို့ ပြန်တက်လာပါမည်။

    1. USB ပေါက်၏ ညာဘက်ရှိ အပြာရောင် status LED ကို စစ်ဆေးပါ။ ၎င်းသည် တဖျပ်ဖျပ်လင်းနေသင့်သည်။
    
    [![Wio Terminal ကို upload mode သို့ ပြောင်းနည်း ပြသထားသော ဗီဒီယို](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    ဤနည်းကို ပြသသည့် ဗီဒီယိုကို ကြည့်ရန် အပေါ်ကပုံကို နှိပ်ပါ။

1. Wio Terminal သို့ code ကို build လုပ်ပြီး upload တင်ပါ

    1. VS Code command palette ကို ဖွင့်ပါ

    1. ရိုက်ထည့်ပါ `PlatformIO Upload` upload ရွေးချယ်စရာကို ရှာဖွေရန်၊ ထို့နောက် ရွေးပါ *PlatformIO: Upload*

        ![command palette ရှိ PlatformIO upload ရွေးချယ်စရာ](../../../../../translated_images/my/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        လိုအပ်ပါက PlatformIO သည် upload မတင်မီ code ကို အလိုအလျောက် build လုပ်ပါမည်။

    1. code ကို compile လုပ်ပြီး Wio Terminal သို့ upload တင်ပါမည်

        > 💁 macOS ကို အသုံးပြုနေပါက *DISK NOT EJECTED PROPERLY* နှင့်ပတ်သက်သော အသိပေးချက်တစ်ခု ပေါ်လာပါမည်။ flashing လုပ်ငန်းစဉ်အတွင်း Wio Terminal ကို drive တစ်ခုအဖြစ် mount လုပ်ထားပြီး compile လုပ်ထားသော code ကို စက်ထဲသို့ ရေးသွင်းသောအခါ ချိတ်ဆက်မှု ဖြုတ်သွားသောကြောင့် ဖြစ်သည်။ ဤအသိပေးချက်ကို လျစ်လျူရှုနိုင်ပါသည်။

    ⚠️ upload port မရနိုင်ကြောင်း အမှားများ ပေါ်လာပါက Wio Terminal ကို ကွန်ပျူတာနှင့် ချိတ်ဆက်ထားကြောင်း၊ မျက်နှာပြင်၏ ဘယ်ဘက်ရှိ ခလုတ်ကို အသုံးပြုပြီး ဖွင့်ထားကြောင်း၊ upload mode သို့ ပြောင်းထားကြောင်း ဦးစွာ သေချာစစ်ဆေးပါ။ အောက်ခြေရှိ အစိမ်းရောင်မီး လင်းနေပြီး အပြာရောင်မီး တဖျပ်ဖျပ်လင်းနေရပါမည်။ အမှား ဆက်လက်ပေါ်နေပါက ဖွင့်//ပိတ်ခလုတ်ကို အမြန်နှစ်ကြိမ် ဆက်တိုက် အောက်သို့ ထပ်ဆွဲချပြီး Wio Terminal ကို upload mode သို့ အတင်းပြောင်းကာ upload ကို ထပ်စမ်းပါ။

PlatformIO တွင် Serial Monitor ပါရှိပြီး Wio Terminal မှ USB ကြိုးမှတစ်ဆင့် ပို့သော ဒေတာများကို စောင့်ကြည့်နိုင်သည်။ ဤနည်းဖြင့် `Serial.println("Hello World");` command က ပို့သော ဒေတာများကို စောင့်ကြည့်နိုင်သည်။

1. VS Code command palette ကို ဖွင့်ပါ

1. ရိုက်ထည့်ပါ `PlatformIO Serial` Serial Monitor ရွေးချယ်စရာကို ရှာဖွေရန်၊ ထို့နောက် ရွေးပါ *PlatformIO: Serial Monitor*

    ![command palette ရှိ PlatformIO Serial Monitor ရွေးချယ်စရာ](../../../../../translated_images/my/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    terminal အသစ်တစ်ခု ပွင့်လာမည်ဖြစ်ပြီး serial port မှ ပို့သော ဒေတာများကို ဤ terminal တွင် ဆက်တိုက် ပြသပါမည်-

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` သည် ၅ စက္ကန့်တိုင်း serial monitor တွင် စာသားထုတ်ပေးပါမည်။

> 💁 ဤ code ကို [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) ဖိုင်တွဲတွင် ရှာတွေ့နိုင်ပါသည်။

😀 သင်၏ 'Hello World' ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->