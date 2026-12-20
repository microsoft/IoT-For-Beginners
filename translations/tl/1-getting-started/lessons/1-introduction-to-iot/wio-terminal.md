# Wio Terminal

Ang [Wio Terminal mula sa Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ay isang microcontroller na tugma sa Arduino, na may built-in na WiFi at ilang sensor at actuator, pati na rin mga port para magdagdag ng iba pang sensor at actuator, gamit ang isang hardware ecosystem na tinatawag na [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Isang Wio Terminal ng Seeed Studios](../../../../../translated_images/tl/wio-terminal.b8299ee16587db9a.webp)

## Pagse-set up

Para magamit ang iyong Wio Terminal, kakailanganin mong mag-install ng ilang libreng software sa iyong computer. Kakailanganin mo ring i-update ang firmware ng Wio Terminal bago mo ito maikonekta sa WiFi.

### Gawain - pagse-set up

I-install ang kinakailangang software at i-update ang firmware.

1. I-install ang Visual Studio Code (VS Code). Ito ang editor na gagamitin mo para isulat ang code ng iyong device sa C/C++. Sumangguni sa dokumentasyon ng [VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para sa mga tagubilin sa pag-install ng VS Code.

    > 💁 Isa pang sikat na IDE para sa pagbuo ng Arduino ay ang [Arduino IDE](https://www.arduino.cc/en/software). Kung pamilyar ka na sa tool na ito, maaari mo itong gamitin sa halip na VS Code at PlatformIO, pero magbibigay ng mga tagubilin ang mga aralin gamit ang VS Code.

1. I-install ang extension ng VS Code na PlatformIO. Isa itong extension para sa VS Code na sumusuporta sa pagprograma ng mga microcontroller sa C/C++. Sumangguni sa dokumentasyon ng extension na [PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) para sa mga tagubilin sa pag-install ng extension na ito sa VS Code. Nakadepende ang extension na ito sa extension ng Microsoft na C/C++ para gumana sa code na C at C++, at awtomatikong nai-install ang extension na C/C++ kapag ini-install mo ang PlatformIO.

1. Ikonekta ang iyong Wio Terminal sa iyong computer. May USB-C port sa ilalim ng Wio Terminal, at dapat itong ikonekta sa USB port ng iyong computer. May kasamang USB-C hanggang USB-A na kable ang Wio Terminal, pero kung USB-C lang ang mga port ng iyong computer, kakailanganin mo ng USB-C na kable o USB-A hanggang USB-C na adapter.

1. Sundin ang mga tagubilin sa [dokumentasyon ng Wio Terminal Wiki WiFi Overview](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) para i-set up ang iyong Wio Terminal at i-update ang firmware.

## Hello world

Nakaugalian na kapag nagsisimula sa isang bagong programming language o teknolohiya ang gumawa ng application na 'Hello World'—isang maliit na application na naglalabas ng isang bagay gaya ng tekstong `"Hello World"` upang ipakitang tama ang pagkaka-configure ng lahat ng tool.

Titiyakin ng Hello World app para sa Wio Terminal na na-install mo nang tama ang Visual Studio Code kasama ang PlatformIO at na-set up ito para sa pagbuo ng mga program para sa microcontroller.

### Gumawa ng proyekto sa PlatformIO

Ang unang hakbang ay gumawa ng bagong proyekto gamit ang PlatformIO na naka-configure para sa Wio Terminal.

#### Gawain - gumawa ng proyekto sa PlatformIO

Gumawa ng proyekto sa PlatformIO.

1. Ikonekta ang Wio Terminal sa iyong computer

1. Buksan ang VS Code

1. Makikita ang icon ng PlatformIO sa side menu bar:

    ![Ang opsyon ng PlatformIO sa menu](../../../../../translated_images/tl/vscode-platformio-menu.297be26b9733e5c4.webp)

    Piliin ang item na ito sa menu, pagkatapos ay piliin ang *PIO Home -> Buksan*

    ![Ang opsyong buksan ang PlatformIO](../../../../../translated_images/tl/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Mula sa welcome screen, piliin ang button na **+ Bagong Proyekto** button

    ![Ang button para sa bagong proyekto](../../../../../translated_images/tl/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. I-configure ang proyekto sa *Project Wizard*:

    1. Pangalanan ang iyong proyekto `nightlight`

    1. Mula sa dropdown na *Board* mag-type ng `WIO` para salain ang mga board, at piliin ang *Seeeduino Wio Terminal*

    1. Iwanang nakatakda ang *Framework* sa *Arduino*

    1. Iwanang may tsek ang checkbox na *Gamitin ang default na lokasyon* o alisin ang tsek at pumili ng lokasyon para sa iyong proyekto

    1. Piliin ang button na **Tapusin** button

    ![Ang nakumpletong project wizard](../../../../../translated_images/tl/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    Ida-download ng PlatformIO ang mga bahaging kailangan nito para i-compile ang code para sa Wio Terminal at gagawa ito ng iyong proyekto. Maaaring tumagal ito nang ilang minuto.

### Suriin ang proyekto sa PlatformIO

Makikita sa explorer ng VS Code ang ilang file at folder na ginawa ng PlatformIO wizard.

#### Mga Folder

* `.pio` - naglalaman ang folder na ito ng pansamantalang data na kailangan ng PlatformIO, gaya ng mga library o na-compile na code. Awtomatiko itong muling ginagawa kapag tinanggal, at hindi mo kailangang idagdag ito sa source code control kung ibinabahagi mo ang proyekto mo sa mga site gaya ng GitHub.
* `.vscode` - naglalaman ang folder na ito ng configuration na ginagamit ng PlatformIO at VS Code. Awtomatiko itong muling ginagawa kapag tinanggal, at hindi mo kailangang idagdag ito sa source code control kung ibinabahagi mo ang proyekto mo sa mga site gaya ng GitHub.
* `include` - para ito sa mga panlabas na header file na kailangan kapag nagdaragdag ng iba pang library sa iyong code. Hindi mo gagamitin ang folder na ito sa mga araling ito.
* `lib` - para ito sa mga panlabas na library na gusto mong tawagin mula sa iyong code. Hindi mo gagamitin ang folder na ito sa mga araling ito.
* `src` - naglalaman ang folder na ito ng pangunahing source code para sa iyong application. Sa simula, maglalaman ito ng iisang file - `main.cpp`.
* `test` - dito mo ilalagay ang anumang unit test para sa iyong code

#### Mga File

* `main.cpp` - naglalaman ang file na ito sa folder na `src` ng entry point para sa iyong application. Buksan ang file na ito at makikita rito ang sumusunod na code:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Kapag nagsimula ang device, isang beses na patatakbuhin ng Arduino framework ang function na `setup` , pagkatapos ay paulit-ulit na patatakbuhin ang function na `loop` hanggang sa i-off ang device.

* `.gitignore` - nakalista sa file na ito ang mga file at direktoryong hindi isasama kapag idinaragdag ang iyong code sa source code control ng git, gaya ng pag-a-upload sa repository sa GitHub.

* `platformio.ini` - naglalaman ang file na ito ng configuration para sa iyong device at app. Buksan ang file na ito at makikita rito ang sumusunod na code:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Ang `[env:seeed_wio_terminal]` section ay naglalaman ng configuration para sa Wio Terminal. Maaari kang magkaroon ng maraming `env` section para ma-compile ang iyong code para sa maraming board.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` tumutukoy sa hardware na ginagamit ng Wio Terminal (isang microcontroller na batay sa ATSAMD51)
  * `board = seeed_wio_terminal` tumutukoy sa uri ng microcontroller board (ang Wio Terminal)
  * `framework = arduino` tumutukoy na ginagamit ng proyektong ito ang Arduino framework.

### Isulat ang Hello World app

Handa ka na ngayong isulat ang Hello World app.

#### Gawain - isulat ang Hello World app

Isulat ang Hello World app.

1. Buksan ang file na `main.cpp` sa VS Code

1. Baguhin ang code para tumugma sa sumusunod:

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

    Ang `setup` function ay nagpapasimula ng koneksyon sa serial port—sa kasong ito, ang USB port na ginagamit para ikonekta ang Wio Terminal sa iyong computer. Ang parameter na `9600` ay ang [baud rate](https://wikipedia.org/wiki/Symbol_rate) (na tinatawag ding Symbol rate), o ang bilis ng pagpapadala ng data sa serial port, na sinusukat sa mga bit bawat segundo. Nangangahulugan ang setting na ito na 9,600 bit (na 0 at 1) ng data ang ipinapadala bawat segundo. Pagkatapos ay naghihintay ito hanggang maging handa ang serial port.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Ilagay ang iyong Wio Terminal sa upload mode. Kailangan mo itong gawin sa tuwing mag-a-upload ka ng bagong code sa device:

    1. Mabilis na hilahin pababa nang dalawang beses ang switch ng power—babalik ito sa posisyong naka-on sa bawat paghila.

    1. Tingnan ang asul na status LED sa kanan ng USB port. Dapat itong kumurap.
    
    [![Isang video na nagpapakita kung paano ilagay ang Wio Terminal sa upload mode](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    I-click ang larawan sa itaas para manood ng video na nagpapakita kung paano ito gawin.

1. I-build at i-upload ang code sa Wio Terminal

    1. Buksan ang command palette ng VS Code

    1. I-type ang `PlatformIO Upload` para hanapin ang opsyon sa pag-upload, at piliin ang *PlatformIO: Upload*

        ![Ang opsyon sa pag-upload ng PlatformIO sa command palette](../../../../../translated_images/tl/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        Awtomatikong ibi-build ng PlatformIO ang code kung kinakailangan bago ito i-upload.

    1. Iko-compile at ia-upload ang code sa Wio Terminal

        > 💁 Kung gumagamit ka ng macOS, may lalabas na notification tungkol sa *HINDI NAI-EJECT NANG MAAYOS ANG DISK* . Nangyayari ito dahil naka-mount bilang drive ang Wio Terminal habang isinasagawa ang flashing, at nadidiskonekta ito kapag naisulat na sa device ang na-compile na code. Maaari mong balewalain ang notification na ito.

    ⚠️ Kung magkaroon ka ng mga error na nagsasabing hindi available ang upload port, tiyaking nakakonekta ang Wio Terminal sa iyong computer, naka-on ito gamit ang switch sa kaliwang bahagi ng screen, at nasa upload mode ito. Dapat nakasindi ang berdeng ilaw sa ibaba at kumukurap ang asul na ilaw. Kung lumalabas pa rin ang error, hilahin pababa muli nang mabilis nang dalawang beses ang switch na on/off para piliting ilagay ang Wio Terminal sa upload mode, pagkatapos ay subukang mag-upload muli.

May Serial Monitor ang PlatformIO na sumusubaybay sa data na ipinapadala mula sa Wio Terminal sa pamamagitan ng USB cable. Nagbibigay-daan ito sa iyong subaybayan ang data na ipinapadala ng command na `Serial.println("Hello World");` .

1. Buksan ang command palette ng VS Code

1. I-type ang `PlatformIO Serial` para hanapin ang opsyong Serial Monitor, at piliin ang *PlatformIO: Serial Monitor*

    ![Ang opsyong Serial Monitor ng PlatformIO sa command palette](../../../../../translated_images/tl/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Magbubukas ang isang bagong terminal, at ipapakita rito ang data na ipinapadala sa serial port:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` ay magpi-print sa serial monitor kada 5 segundo.

> 💁 Makikita mo ang code na ito sa folder na [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Matagumpay ang iyong programang 'Hello World'!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->