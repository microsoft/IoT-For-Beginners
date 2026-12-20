# Wio Terminal

ਇਹ [Seeed Studios ਦਾ Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ਇੱਕ Arduino-ਅਨੁਕੂਲ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਹੈ, ਜਿਸ ਵਿੱਚ WiFi ਅਤੇ ਕੁਝ ਸੈਂਸਰ ਤੇ ਐਕਚੁਏਟਰ ਬਿਲਟ-ਇਨ ਹਨ, ਨਾਲ ਹੀ ਸੈਂਸਰ ਅਤੇ ਐਕਚੁਏਟਰ ਜੋੜਨ ਲਈ ਪੋਰਟ ਵੀ ਹਨ। ਇਸ ਵਿੱਚ ਇੱਕ ਹਾਰਡਵੇਅਰ ਇਕੋਸਿਸਟਮ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ ਜਿਸਨੂੰ ਕਿਹਾ ਜਾਂਦਾ ਹੈ [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed studios ਦਾ ਇੱਕ Wio Terminal](../../../../../translated_images/pa/wio-terminal.b8299ee16587db9a.webp)

## ਸੈੱਟਅੱਪ

ਆਪਣਾ Wio Terminal ਵਰਤਣ ਲਈ, ਤੁਹਾਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਕੁਝ ਮੁਫ਼ਤ ਸੌਫਟਵੇਅਰ ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਲੋੜ ਹੋਵੇਗੀ। WiFi ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ Wio Terminal ਦੇ ਫਰਮਵੇਅਰ ਨੂੰ ਵੀ ਅੱਪਡੇਟ ਕਰਨਾ ਪਵੇਗਾ।

### ਕੰਮ - ਸੈੱਟਅੱਪ

ਲੋੜੀਂਦਾ ਸੌਫਟਵੇਅਰ ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ ਫਰਮਵੇਅਰ ਅੱਪਡੇਟ ਕਰੋ।

1. Visual Studio Code ਇੰਸਟਾਲ ਕਰੋ (VS Code). ਇਹ ਉਹ ਐਡੀਟਰ ਹੈ ਜਿਸਦੀ ਵਰਤੋਂ ਤੁਸੀਂ ਆਪਣੇ ਡਿਵਾਈਸ ਦਾ ਕੋਡ C/C++ ਵਿੱਚ ਲਿਖਣ ਲਈ ਕਰੋਗੇ। VS Code ਇੰਸਟਾਲ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਲਈ [VS Code ਦਸਤਾਵੇਜ਼](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ਵੇਖੋ।

    > 💁 Arduino ਵਿਕਾਸ ਲਈ ਇੱਕ ਹੋਰ ਪ੍ਰਸਿੱਧ IDE ਹੈ [Arduino IDE](https://www.arduino.cc/en/software). ਜੇ ਤੁਸੀਂ ਇਸ ਟੂਲ ਨਾਲ ਪਹਿਲਾਂ ਹੀ ਜਾਣੂ ਹੋ, ਤਾਂ ਤੁਸੀਂ VS Code ਅਤੇ PlatformIO ਦੀ ਥਾਂ ਇਸਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹੋ, ਪਰ ਪਾਠਾਂ ਵਿੱਚ VS Code ਦੀ ਵਰਤੋਂ ਬਾਰੇ ਹਦਾਇਤਾਂ ਦਿੱਤੀਆਂ ਜਾਣਗੀਆਂ।

1. VS Code PlatformIO ਐਕਸਟੈਂਸ਼ਨ ਇੰਸਟਾਲ ਕਰੋ। ਇਹ VS Code ਲਈ ਇੱਕ ਐਕਸਟੈਂਸ਼ਨ ਹੈ ਜੋ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰਾਂ ਨੂੰ C/C++ ਵਿੱਚ ਪ੍ਰੋਗਰਾਮ ਕਰਨ ਦੀ ਸਹੂਲਤ ਦਿੰਦੀ ਹੈ। VS Code ਵਿੱਚ ਇਹ ਐਕਸਟੈਂਸ਼ਨ ਇੰਸਟਾਲ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਲਈ [PlatformIO ਐਕਸਟੈਂਸ਼ਨ ਦਸਤਾਵੇਜ਼](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) ਵੇਖੋ। ਇਸ ਐਕਸਟੈਂਸ਼ਨ ਨੂੰ C ਅਤੇ C++ ਕੋਡ ਨਾਲ ਕੰਮ ਕਰਨ ਲਈ Microsoft C/C++ ਐਕਸਟੈਂਸ਼ਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ, ਅਤੇ C/C++ ਐਕਸਟੈਂਸ਼ਨ PlatformIO ਇੰਸਟਾਲ ਕਰਨ ਵੇਲੇ ਆਪਣੇ ਆਪ ਇੰਸਟਾਲ ਹੋ ਜਾਂਦੀ ਹੈ।

1. ਆਪਣੇ Wio Terminal ਨੂੰ ਕੰਪਿਊਟਰ ਨਾਲ ਕਨੈਕਟ ਕਰੋ। Wio Terminal ਦੇ ਹੇਠਾਂ USB-C ਪੋਰਟ ਹੈ, ਜਿਸਨੂੰ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦੇ USB ਪੋਰਟ ਨਾਲ ਕਨੈਕਟ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ। Wio Terminal ਨਾਲ USB-C ਤੋਂ USB-A ਕੇਬਲ ਆਉਂਦੀ ਹੈ, ਪਰ ਜੇ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਵਿੱਚ ਸਿਰਫ਼ USB-C ਪੋਰਟ ਹਨ, ਤਾਂ ਤੁਹਾਨੂੰ USB-C ਕੇਬਲ ਜਾਂ USB-A ਤੋਂ USB-C ਅਡੈਪਟਰ ਦੀ ਲੋੜ ਪਵੇਗੀ।

1. ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [Wio Terminal Wiki ਦੇ WiFi Overview ਦਸਤਾਵੇਜ਼](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) ਅਨੁਸਾਰ ਆਪਣਾ Wio Terminal ਸੈੱਟ ਅੱਪ ਕਰੋ ਅਤੇ ਫਰਮਵੇਅਰ ਅੱਪਡੇਟ ਕਰੋ।

## ਹੈਲੋ ਵਰਲਡ

ਨਵੀਂ ਪ੍ਰੋਗਰਾਮਿੰਗ ਭਾਸ਼ਾ ਜਾਂ ਤਕਨਾਲੋਜੀ ਨਾਲ ਸ਼ੁਰੂਆਤ ਕਰਦੇ ਸਮੇਂ 'Hello World' ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਉਣਾ ਰਿਵਾਜ ਹੈ - ਇੱਕ ਛੋਟੀ ਐਪਲੀਕੇਸ਼ਨ ਜੋ ਇਸ ਤਰ੍ਹਾਂ ਦਾ ਟੈਕਸਟ ਦਿਖਾਉਂਦੀ ਹੈ `"Hello World"` ਤਾਂ ਜੋ ਪਤਾ ਲੱਗੇ ਕਿ ਸਾਰੇ ਟੂਲ ਸਹੀ ਤਰ੍ਹਾਂ ਕੌਂਫਿਗਰ ਕੀਤੇ ਗਏ ਹਨ।

Wio Terminal ਲਈ Hello World ਐਪ ਇਹ ਯਕੀਨੀ ਬਣਾਏਗੀ ਕਿ Visual Studio Code PlatformIO ਨਾਲ ਸਹੀ ਤਰ੍ਹਾਂ ਇੰਸਟਾਲ ਹੈ ਅਤੇ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਵਿਕਾਸ ਲਈ ਸੈੱਟ ਅੱਪ ਹੈ।

### PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ

ਪਹਿਲਾ ਕਦਮ Wio Terminal ਲਈ ਕੌਂਫਿਗਰ ਕੀਤੇ PlatformIO ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣਾ ਹੈ।

#### ਕੰਮ - PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ

PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ।

1. Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਨਾਲ ਕਨੈਕਟ ਕਰੋ

1. VS Code ਚਲਾਓ

1. PlatformIO ਆਈਕਨ ਸਾਈਡ ਮੀਨੂ ਬਾਰ ਵਿੱਚ ਹੋਵੇਗਾ:

    ![Platform IO ਮੀਨੂ ਵਿਕਲਪ](../../../../../translated_images/pa/vscode-platformio-menu.297be26b9733e5c4.webp)

    ਇਹ ਮੀਨੂ ਆਈਟਮ ਚੁਣੋ, ਫਿਰ ਚੁਣੋ *PIO Home -> Open*

    ![Platform IO ਖੋਲ੍ਹਣ ਦਾ ਵਿਕਲਪ](../../../../../translated_images/pa/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. ਸਵਾਗਤ ਸਕ੍ਰੀਨ ਤੋਂ ਚੁਣੋ **+ New Project** ਬਟਨ

    ![ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ ਬਟਨ](../../../../../translated_images/pa/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. ਵਿੱਚ ਪ੍ਰੋਜੈਕਟ ਕੌਂਫਿਗਰ ਕਰੋ *Project Wizard*:

    1. ਆਪਣੇ ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਮ ਦਿਓ `nightlight`

    1. ਦੇ *Board* ਡ੍ਰੌਪਡਾਊਨ ਵਿੱਚ ਬੋਰਡਾਂ ਨੂੰ ਫਿਲਟਰ ਕਰਨ ਲਈ `WIO` ਟਾਈਪ ਕਰੋ, ਅਤੇ ਚੁਣੋ *Seeeduino Wio Terminal*

    1. ਨੂੰ *Framework* ਵਜੋਂ *Arduino*

    1. ਜਾਂ ਤਾਂ *Use default location* ਚੈੱਕਬਾਕਸ ਨੂੰ ਚੁਣਿਆ ਰਹਿਣ ਦਿਓ, ਜਾਂ ਇਸਨੂੰ ਅਣਚੁਣਿਆ ਕਰਕੇ ਆਪਣੇ ਪ੍ਰੋਜੈਕਟ ਲਈ ਕੋਈ ਥਾਂ ਚੁਣੋ

    1. ਚੁਣੋ **Finish** ਬਟਨ

    ![ਪੂਰਾ ਹੋਇਆ ਪ੍ਰੋਜੈਕਟ ਵਿਜ਼ਾਰਡ](../../../../../translated_images/pa/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO Wio Terminal ਲਈ ਕੋਡ ਕੰਪਾਈਲ ਕਰਨ ਵਾਸਤੇ ਲੋੜੀਂਦੇ ਹਿੱਸੇ ਡਾਊਨਲੋਡ ਕਰੇਗਾ ਅਤੇ ਤੁਹਾਡਾ ਪ੍ਰੋਜੈਕਟ ਬਣਾਏਗਾ। ਇਸ ਵਿੱਚ ਕੁਝ ਮਿੰਟ ਲੱਗ ਸਕਦੇ ਹਨ।

### PlatformIO ਪ੍ਰੋਜੈਕਟ ਦੀ ਜਾਂਚ ਕਰੋ

VS Code ਐਕਸਪਲੋਰਰ PlatformIO ਵਿਜ਼ਾਰਡ ਵੱਲੋਂ ਬਣਾਈਆਂ ਕਈ ਫ਼ਾਈਲਾਂ ਅਤੇ ਫੋਲਡਰ ਦਿਖਾਏਗਾ।

#### ਫੋਲਡਰ

* `.pio` - ਇਸ ਫੋਲਡਰ ਵਿੱਚ PlatformIO ਲਈ ਲੋੜੀਂਦਾ ਅਸਥਾਈ ਡਾਟਾ ਹੁੰਦਾ ਹੈ, ਜਿਵੇਂ ਕਿ ਲਾਇਬ੍ਰੇਰੀਆਂ ਜਾਂ ਕੰਪਾਈਲ ਕੀਤਾ ਕੋਡ। ਮਿਟਾਏ ਜਾਣ 'ਤੇ ਇਹ ਆਪਣੇ ਆਪ ਮੁੜ ਬਣ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਜੇ ਤੁਸੀਂ GitHub ਵਰਗੀਆਂ ਸਾਈਟਾਂ ਉੱਤੇ ਆਪਣਾ ਪ੍ਰੋਜੈਕਟ ਸਾਂਝਾ ਕਰ ਰਹੇ ਹੋ, ਤਾਂ ਇਸਨੂੰ ਸਰੋਤ ਕੋਡ ਕੰਟਰੋਲ ਵਿੱਚ ਜੋੜਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।
* `.vscode` - ਇਸ ਫੋਲਡਰ ਵਿੱਚ PlatformIO ਅਤੇ VS Code ਵੱਲੋਂ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਕੌਂਫਿਗਰੇਸ਼ਨ ਹੁੰਦੀ ਹੈ। ਮਿਟਾਏ ਜਾਣ 'ਤੇ ਇਹ ਆਪਣੇ ਆਪ ਮੁੜ ਬਣ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਜੇ ਤੁਸੀਂ GitHub ਵਰਗੀਆਂ ਸਾਈਟਾਂ ਉੱਤੇ ਆਪਣਾ ਪ੍ਰੋਜੈਕਟ ਸਾਂਝਾ ਕਰ ਰਹੇ ਹੋ, ਤਾਂ ਇਸਨੂੰ ਸਰੋਤ ਕੋਡ ਕੰਟਰੋਲ ਵਿੱਚ ਜੋੜਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।
* `include` - ਇਹ ਫੋਲਡਰ ਤੁਹਾਡੇ ਕੋਡ ਵਿੱਚ ਵਾਧੂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਜੋੜਨ ਵੇਲੇ ਲੋੜੀਂਦੀਆਂ ਬਾਹਰੀ ਹੈਡਰ ਫ਼ਾਈਲਾਂ ਲਈ ਹੈ। ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਪਾਠਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵਿੱਚ ਵੀ ਇਹ ਫੋਲਡਰ ਨਹੀਂ ਵਰਤੋਗੇ।
* `lib` - ਇਹ ਫੋਲਡਰ ਉਨ੍ਹਾਂ ਬਾਹਰੀ ਲਾਇਬ੍ਰੇਰੀਆਂ ਲਈ ਹੈ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਆਪਣੇ ਕੋਡ ਵਿੱਚੋਂ ਕਾਲ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ। ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਪਾਠਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਵਿੱਚ ਵੀ ਇਹ ਫੋਲਡਰ ਨਹੀਂ ਵਰਤੋਗੇ।
* `src` - ਇਸ ਫੋਲਡਰ ਵਿੱਚ ਤੁਹਾਡੀ ਐਪਲੀਕੇਸ਼ਨ ਦਾ ਮੁੱਖ ਸਰੋਤ ਕੋਡ ਹੁੰਦਾ ਹੈ। ਸ਼ੁਰੂ ਵਿੱਚ, ਇਸ ਵਿੱਚ ਇੱਕੋ ਫ਼ਾਈਲ ਹੋਵੇਗੀ - `main.cpp`.
* `test` - ਇਸ ਫੋਲਡਰ ਵਿੱਚ ਤੁਸੀਂ ਆਪਣੇ ਕੋਡ ਲਈ ਕੋਈ ਵੀ ਯੂਨਿਟ ਟੈਸਟ ਰੱਖੋਗੇ

#### ਫ਼ਾਈਲਾਂ

* `main.cpp` - ਇਹ ਫ਼ਾਈਲ `src` ਫੋਲਡਰ ਵਿੱਚ ਤੁਹਾਡੀ ਐਪਲੀਕੇਸ਼ਨ ਦਾ ਐਂਟਰੀ ਪੁਆਇੰਟ ਹੁੰਦੀ ਹੈ। ਇਹ ਫ਼ਾਈਲ ਖੋਲ੍ਹੋ; ਇਸ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਹੋਵੇਗਾ:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    ਡਿਵਾਈਸ ਚਾਲੂ ਹੋਣ 'ਤੇ Arduino ਫਰੇਮਵਰਕ `setup` ਫੰਕਸ਼ਨ ਨੂੰ ਇੱਕ ਵਾਰ ਚਲਾਏਗਾ, ਫਿਰ `loop` ਫੰਕਸ਼ਨ ਨੂੰ ਡਿਵਾਈਸ ਬੰਦ ਹੋਣ ਤੱਕ ਵਾਰ-ਵਾਰ ਚਲਾਏਗਾ।

* `.gitignore` - ਇਹ ਫ਼ਾਈਲ ਉਨ੍ਹਾਂ ਫ਼ਾਈਲਾਂ ਅਤੇ ਡਾਇਰੈਕਟਰੀਆਂ ਦੀ ਸੂਚੀ ਦਿੰਦੀ ਹੈ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ git ਸਰੋਤ ਕੋਡ ਕੰਟਰੋਲ ਵਿੱਚ ਜੋੜਦੇ ਸਮੇਂ ਅਣਡਿੱਠਾ ਕੀਤਾ ਜਾਣਾ ਹੈ, ਜਿਵੇਂ ਕਿ GitHub ਰਿਪੋਜ਼ਟਰੀ ਉੱਤੇ ਅੱਪਲੋਡ ਕਰਦੇ ਸਮੇਂ।

* `platformio.ini` - ਇਸ ਫ਼ਾਈਲ ਵਿੱਚ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਅਤੇ ਐਪ ਦੀ ਕੌਂਫਿਗਰੇਸ਼ਨ ਹੁੰਦੀ ਹੈ। ਇਹ ਫ਼ਾਈਲ ਖੋਲ੍ਹੋ; ਇਸ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਹੋਵੇਗਾ:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    ਇਸ `[env:seeed_wio_terminal]` ਸੈਕਸ਼ਨ ਵਿੱਚ Wio Terminal ਲਈ ਕੌਂਫਿਗਰੇਸ਼ਨ ਹੈ। ਤੁਸੀਂ ਕਈ `env` ਸੈਕਸ਼ਨ ਰੱਖ ਸਕਦੇ ਹੋ, ਤਾਂ ਜੋ ਤੁਹਾਡਾ ਕੋਡ ਕਈ ਬੋਰਡਾਂ ਲਈ ਕੰਪਾਈਲ ਕੀਤਾ ਜਾ ਸਕੇ।

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` ਇਹ Wio Terminal ਵੱਲੋਂ ਵਰਤੇ ਜਾਂਦੇ ਹਾਰਡਵੇਅਰ ਨੂੰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ (ATSAMD51-ਅਧਾਰਿਤ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ)
  * `board = seeed_wio_terminal` ਇਹ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਬੋਰਡ ਦੀ ਕਿਸਮ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ (Wio Terminal)
  * `framework = arduino` ਇਹ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ ਕਿ ਇਹ ਪ੍ਰੋਜੈਕਟ Arduino ਫਰੇਮਵਰਕ ਵਰਤ ਰਿਹਾ ਹੈ।

### Hello World ਐਪ ਲਿਖੋ

ਹੁਣ ਤੁਸੀਂ Hello World ਐਪ ਲਿਖਣ ਲਈ ਤਿਆਰ ਹੋ।

#### ਕੰਮ - Hello World ਐਪ ਲਿਖੋ

Hello World ਐਪ ਲਿਖੋ।

1. ਖੋਲ੍ਹੋ `main.cpp` ਫ਼ਾਈਲ ਨੂੰ VS Code ਵਿੱਚ

1. ਕੋਡ ਨੂੰ ਬਦਲ ਕੇ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਵਰਗਾ ਬਣਾਓ:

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

    ਇਹ `setup` ਫੰਕਸ਼ਨ ਸੀਰੀਅਲ ਪੋਰਟ ਨਾਲ ਕਨੈਕਸ਼ਨ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ - ਇਸ ਮਾਮਲੇ ਵਿੱਚ, ਉਹ USB ਪੋਰਟ ਜੋ Wio Terminal ਨੂੰ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਪੈਰਾਮੀਟਰ `9600` ਹੈ [ਬੌਡ ਦਰ](https://wikipedia.org/wiki/Symbol_rate) (ਜਿਸਨੂੰ Symbol rate ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ), ਜਾਂ ਉਹ ਗਤੀ ਜਿਸ ਨਾਲ ਸੀਰੀਅਲ ਪੋਰਟ ਰਾਹੀਂ ਡਾਟਾ ਬਿੱਟ ਪ੍ਰਤੀ ਸਕਿੰਟ ਭੇਜਿਆ ਜਾਵੇਗਾ। ਇਸ ਸੈਟਿੰਗ ਦਾ ਮਤਲਬ ਹੈ 9,600 ਬਿੱਟ (0 ਅਤੇ 1) ਡਾਟਾ ਹਰ ਸਕਿੰਟ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਤੋਂ ਬਾਅਦ ਇਹ ਸੀਰੀਅਲ ਪੋਰਟ ਦੇ ਤਿਆਰ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰਦਾ ਹੈ।

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. ਆਪਣੇ Wio Terminal ਨੂੰ ਅੱਪਲੋਡ ਮੋਡ ਵਿੱਚ ਰੱਖੋ। ਹਰ ਵਾਰ ਜਦੋਂ ਤੁਸੀਂ ਡਿਵਾਈਸ ਉੱਤੇ ਨਵਾਂ ਕੋਡ ਅੱਪਲੋਡ ਕਰੋਗੇ, ਤੁਹਾਨੂੰ ਇਹ ਕਰਨਾ ਪਵੇਗਾ:

    1. ਪਾਵਰ ਸਵਿੱਚ ਨੂੰ ਤੇਜ਼ੀ ਨਾਲ ਦੋ ਵਾਰ ਹੇਠਾਂ ਕਰੋ - ਹਰ ਵਾਰ ਇਹ ਵਾਪਸ ਚਾਲੂ ਵਾਲੀ ਸਥਿਤੀ ਵਿੱਚ ਆ ਜਾਵੇਗਾ।

    1. USB ਪੋਰਟ ਦੇ ਸੱਜੇ ਪਾਸੇ ਨੀਲੀ ਸਥਿਤੀ LED ਵੇਖੋ। ਇਹ ਧੜਕਦੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।
    
    [![ਇੱਕ ਵੀਡੀਓ ਜਿਸ ਵਿੱਚ ਦਿਖਾਇਆ ਗਿਆ ਹੈ ਕਿ Wio Terminal ਨੂੰ ਅੱਪਲੋਡ ਮੋਡ ਵਿੱਚ ਕਿਵੇਂ ਰੱਖਣਾ ਹੈ](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    ਇਹ ਕਿਵੇਂ ਕਰਨਾ ਹੈ, ਇਸ ਬਾਰੇ ਵੀਡੀਓ ਦੇਖਣ ਲਈ ਉੱਪਰ ਦਿੱਤੀ ਤਸਵੀਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।

1. ਕੋਡ ਨੂੰ Wio Terminal ਉੱਤੇ ਬਣਾਓ ਅਤੇ ਅੱਪਲੋਡ ਕਰੋ

    1. VS Code ਕਮਾਂਡ ਪੈਲੇਟ ਖੋਲ੍ਹੋ

    1. ਟਾਈਪ ਕਰੋ `PlatformIO Upload` ਅੱਪਲੋਡ ਵਿਕਲਪ ਖੋਜਣ ਲਈ, ਅਤੇ ਚੁਣੋ *PlatformIO: Upload*

        ![ਕਮਾਂਡ ਪੈਲੇਟ ਵਿੱਚ PlatformIO ਅੱਪਲੋਡ ਵਿਕਲਪ](../../../../../translated_images/pa/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        ਅੱਪਲੋਡ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ PlatformIO ਲੋੜ ਪੈਣ 'ਤੇ ਕੋਡ ਆਪਣੇ ਆਪ ਬਣਾਏਗਾ।

    1. ਕੋਡ ਕੰਪਾਈਲ ਕਰਕੇ Wio Terminal ਉੱਤੇ ਅੱਪਲੋਡ ਕੀਤਾ ਜਾਵੇਗਾ

        > 💁 ਜੇ ਤੁਸੀਂ macOS ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਇਸ ਬਾਰੇ ਇੱਕ ਸੂਚਨਾ *DISK NOT EJECTED PROPERLY* ਦਿਖਾਈ ਦੇਵੇਗੀ। ਇਹ ਇਸ ਲਈ ਹੈ ਕਿਉਂਕਿ ਫ਼ਲੈਸ਼ ਕਰਨ ਦੀ ਪ੍ਰਕਿਰਿਆ ਦੇ ਹਿੱਸੇ ਵਜੋਂ Wio Terminal ਇੱਕ ਡਰਾਈਵ ਵਾਂਗ ਮਾਊਂਟ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਜਦੋਂ ਕੰਪਾਈਲ ਕੀਤਾ ਕੋਡ ਡਿਵਾਈਸ ਉੱਤੇ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ ਤਾਂ ਇਹ ਡਿਸਕਨੈਕਟ ਹੋ ਜਾਂਦਾ ਹੈ। ਤੁਸੀਂ ਇਸ ਸੂਚਨਾ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰ ਸਕਦੇ ਹੋ।

    ⚠️ ਜੇ ਤੁਹਾਨੂੰ ਅੱਪਲੋਡ ਪੋਰਟ ਉਪਲਬਧ ਨਾ ਹੋਣ ਬਾਰੇ ਗਲਤੀਆਂ ਮਿਲਦੀਆਂ ਹਨ, ਤਾਂ ਪਹਿਲਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ Wio Terminal ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਨਾਲ ਕਨੈਕਟ ਹੈ, ਸਕ੍ਰੀਨ ਦੇ ਖੱਬੇ ਪਾਸੇ ਵਾਲੇ ਸਵਿੱਚ ਨਾਲ ਚਾਲੂ ਹੈ ਅਤੇ ਅੱਪਲੋਡ ਮੋਡ ਵਿੱਚ ਹੈ। ਹੇਠਾਂ ਹਰੀ ਬੱਤੀ ਜਗਦੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ ਅਤੇ ਨੀਲੀ ਬੱਤੀ ਧੜਕਦੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। ਜੇ ਫਿਰ ਵੀ ਗਲਤੀ ਆਉਂਦੀ ਹੈ, ਤਾਂ ਚਾਲੂ/ਬੰਦ ਸਵਿੱਚ ਨੂੰ ਤੇਜ਼ੀ ਨਾਲ ਲਗਾਤਾਰ ਦੋ ਵਾਰ ਫਿਰ ਹੇਠਾਂ ਕਰੋ, ਤਾਂ ਜੋ Wio Terminal ਨੂੰ ਅੱਪਲੋਡ ਮੋਡ ਵਿੱਚ ਲਿਆਂਦਾ ਜਾ ਸਕੇ, ਅਤੇ ਅੱਪਲੋਡ ਮੁੜ ਅਜ਼ਮਾਓ।

PlatformIO ਵਿੱਚ ਇੱਕ Serial Monitor ਹੈ ਜੋ Wio Terminal ਤੋਂ USB ਕੇਬਲ ਰਾਹੀਂ ਭੇਜੇ ਗਏ ਡਾਟੇ ਦੀ ਨਿਗਰਾਨੀ ਕਰ ਸਕਦਾ ਹੈ। ਇਸ ਨਾਲ ਤੁਸੀਂ `Serial.println("Hello World");` ਕਮਾਂਡ ਵੱਲੋਂ ਭੇਜੇ ਗਏ ਡਾਟੇ ਦੀ ਨਿਗਰਾਨੀ ਕਰ ਸਕਦੇ ਹੋ।

1. VS Code ਕਮਾਂਡ ਪੈਲੇਟ ਖੋਲ੍ਹੋ

1. ਟਾਈਪ ਕਰੋ `PlatformIO Serial` Serial Monitor ਵਿਕਲਪ ਖੋਜਣ ਲਈ, ਅਤੇ ਚੁਣੋ *PlatformIO: Serial Monitor*

    ![ਕਮਾਂਡ ਪੈਲੇਟ ਵਿੱਚ PlatformIO Serial Monitor ਵਿਕਲਪ](../../../../../translated_images/pa/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    ਇੱਕ ਨਵਾਂ ਟਰਮੀਨਲ ਖੁੱਲ੍ਹੇਗਾ, ਅਤੇ ਸੀਰੀਅਲ ਪੋਰਟ ਰਾਹੀਂ ਭੇਜਿਆ ਗਿਆ ਡਾਟਾ ਇਸ ਟਰਮੀਨਲ ਵਿੱਚ ਲਗਾਤਾਰ ਦਿਖਾਇਆ ਜਾਵੇਗਾ:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` ਹਰ 5 ਸਕਿੰਟਾਂ ਬਾਅਦ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਉੱਤੇ ਪ੍ਰਿੰਟ ਹੋਵੇਗਾ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡਾ 'Hello World' ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->