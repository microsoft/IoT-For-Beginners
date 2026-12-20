# Wio Terminal

Di [Wio Terminal wey Seeed Studios make](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) na microcontroller wey fit work wit Arduino, get WiFi plus some sensors and actuators inside, and e get ports wey you fit use add more sensors and actuators, through hardware ecosystem wey dem dey call [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal wey Seeed Studios make](../../../../../translated_images/pcm/wio-terminal.b8299ee16587db9a.webp)

## Setup

To use your Wio Terminal, you go need install some free software for your computer. You go still need update the Wio Terminal firmware before you fit connect am to WiFi.

### Task - setup

Install the software wey you need and update the firmware.

1. Install Visual Studio Code (VS Code). Na dis editor you go use write your device code for C/C++. Check the [VS Code documentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) to see how to install VS Code.

    > 💁 Another IDE wey plenty people dey use for Arduino development na the [Arduino IDE](https://www.arduino.cc/en/software). If you don sabi use dis tool already, you fit use am instead of VS Code and PlatformIO, but the lessons go give instructions based on how to use VS Code.

1. Install the VS Code PlatformIO extension. Na extension for VS Code wey dey support programming microcontrollers for C/C++. Check the [PlatformIO extension documentation](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) to see how to install dis extension for VS Code. Dis extension need the Microsoft C/C++ extension to work wit C and C++ code, and dem go install the C/C++ extension automatically when you install PlatformIO.

1. Connect your Wio Terminal to your computer. The Wio Terminal get USB-C port for the bottom, and you need connect am to USB port for your computer. The Wio Terminal come wit USB-C to USB-A cable, but if na only USB-C ports your computer get, you go need USB-C cable or USB-A to USB-C adapter.

1. Follow the instructions for the [Wio Terminal Wiki WiFi Overview documentation](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) to set up your Wio Terminal and update the firmware.

## Hello world

E be normal thing when you just start to learn new programming language or technology to make 'Hello World' application - small application wey go show something like the text `"Hello World"` to show say all the tools don set up well.

The Hello World app for Wio Terminal go make sure say you don install Visual Studio Code well wit PlatformIO, and set am up for microcontroller development.

### Make PlatformIO project

The first step na to use PlatformIO make new project wey dem don set up for Wio Terminal.

#### Task - make PlatformIO project

Make the PlatformIO project.

1. Connect the Wio Terminal to your computer

1. Open VS Code

1. You go see the PlatformIO icon for the side menu bar:

    ![The PlatformIO menu option](../../../../../translated_images/pcm/vscode-platformio-menu.297be26b9733e5c4.webp)

    Select dis menu item, then select *PIO Home -> Open*

    ![The PlatformIO open option](../../../../../translated_images/pcm/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. For the welcome screen, select the **+ New Project** button

    ![The new project button](../../../../../translated_images/pcm/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Set up the project for the *Project Wizard*:

    1. Give your project name `nightlight`

    1. For the *Board* dropdown, type `WIO` to filter the boards, then select *Seeeduino Wio Terminal*

    1. Make the *Framework* remain as *Arduino*

    1. You fit leave the *Use default location* checkbox checked, or remove the check and choose where you want your project to dey

    1. Select the **Finish** button

    ![The project wizard wey don complete](../../../../../translated_images/pcm/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO go download the things wey e need to compile code for Wio Terminal and create your project. E fit take some minutes.

### Check the PlatformIO project

The VS Code explorer go show some files and folders wey the PlatformIO wizard create.

#### Folders

* `.pio` - dis folder get temporary data wey PlatformIO need, like libraries or compiled code. E go create itself again automatically if you delete am, and you no need add am to source code control if you dey share your project for sites like GitHub.
* `.vscode` - dis folder get the configuration wey PlatformIO and VS Code dey use. E go create itself again automatically if you delete am, and you no need add am to source code control if you dey share your project for sites like GitHub.
* `include` - na for external header files wey you need when you add more libraries to your code. You no go use dis folder for any of these lessons.
* `lib` - na for external libraries wey you wan call from your code. You no go use dis folder for any of these lessons.
* `src` - dis folder get the main source code for your application. At first, e go get only one file - `main.cpp`.
* `test` - na for this folder you go put any unit tests for your code

#### Files

* `main.cpp` - dis file for the `src` folder get the entry point for your application. Open am, and e go get the code wey dey below:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    When the device start, the Arduino framework go run the `setup` function one time, then e go run the `loop` function again and again until dem turn off the device.

* `.gitignore` - dis file list the files and directories wey dem no suppose include when you add your code to git source code control, like when you upload am to repository for GitHub.

* `platformio.ini` - dis file get configuration for your device and app. Open am, and e go get the code wey dey below:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    The `[env:seeed_wio_terminal]` section get configuration for Wio Terminal. You fit get plenty `env` sections so your code fit compile for different boards.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` e dey define the hardware wey Wio Terminal dey use (microcontroller wey dem build with ATSAMD51)
  * `board = seeed_wio_terminal` e dey define the kind of microcontroller board (na the Wio Terminal)
  * `framework = arduino` e dey show say dis project dey use Arduino framework.

### Write the Hello World app

Now you don ready to write the Hello World app.

#### Task - write the Hello World app

Write the Hello World app.

1. Open the `main.cpp` file for VS Code

1. Change the code make e match the one wey dey below:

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

    The `setup` function dey start connection to serial port - for this case, na the USB port wey dem dey use connect Wio Terminal to your computer. The parameter `9600` na the [baud rate](https://wikipedia.org/wiki/Symbol_rate) (wey dem dey call Symbol rate too), or the speed wey data go pass through the serial port, measured for bits per second. Dis setting mean say 9,600 bits (0s and 1s) of data go send every second. After dat, e go wait make the serial port ready.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Put your Wio Terminal for upload mode. You go need do dis every time wey you upload new code to the device:

    1. Pull the power switch down two times quickly - e go spring back to the on position each time.

    1. Check the blue status LED for the right side of the USB port. E suppose dey pulse.
    
    [![Video wey show how to put Wio Terminal for upload mode](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Click the image wey dey above to watch video wey show how to do am.

1. Build the code and upload am to Wio Terminal

    1. Open the VS Code command palette

    1. Type `PlatformIO Upload` to search for the upload option, then select *PlatformIO: Upload*

        ![The PlatformIO upload option for the command palette](../../../../../translated_images/pcm/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO go build the code automatically if e need to, before uploading am.

    1. Dem go compile the code and upload am to Wio Terminal

        > 💁 If na macOS you dey use, you go see notification about *DISK NOT EJECTED PROPERLY* . Dis one happen because Wio Terminal go mount as drive during the flashing process, then dem go disconnect am when dem write the compiled code to the device. You fit ignore dis notification.

    ⚠️ If you see errors wey talk say upload port no dey available, first make sure say you connect Wio Terminal to your computer, switch am on wit the switch for the left side of the screen, and put am for upload mode. The green light for the bottom suppose dey on, and the blue light suppose dey pulse. If the error still dey, pull the on/off switch down two times quickly again to force Wio Terminal enter upload mode, then try upload am again.

PlatformIO get Serial Monitor wey fit monitor data wey dey pass through the USB cable from Wio Terminal. Dis one go let you monitor the data wey the `Serial.println("Hello World");` command send.

1. Open the VS Code command palette

1. Type `PlatformIO Serial` to search for the Serial Monitor option, then select *PlatformIO: Serial Monitor*

    ![The PlatformIO Serial Monitor option for the command palette](../../../../../translated_images/pcm/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    New terminal go open, and the data wey dey pass through the serial port go show for this terminal:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` go print for the serial monitor every 5 seconds.

> 💁 You fit find dis code for the [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) folder.

😀 Your 'Hello World' program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->