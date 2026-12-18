# Wio Terminal

ਇਹ [Seeed Studios ਦਾ Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ਇੱਕ Arduino-ਅਨੁਕੂਲ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਹੈ, ਜਿਸ ਵਿੱਚ WiFi ਅਤੇ ਕੁਝ ਸੈਂਸਰ ਤੇ ਐਕਚੂਏਟਰ ਪਹਿਲਾਂ ਤੋਂ ਲੱਗੇ ਹੋਏ ਹਨ, ਨਾਲ ਹੀ ਹੋਰ ਸੈਂਸਰ ਅਤੇ ਐਕਚੂਏਟਰ ਜੋੜਨ ਲਈ ਪੋਰਟ ਵੀ ਹਨ। ਇਹ ਹਾਰਡਵੇਅਰ ਇਕੋਸਿਸਟਮ [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios ਦਾ ਇੱਕ Wio Terminal](../../../../../translated_images/pa/wio-terminal.b8299ee16587db9a.webp)

## ਸੈੱਟਅੱਪ

ਆਪਣਾ Wio Terminal ਵਰਤਣ ਲਈ, ਤੁਹਾਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਕੁਝ ਮੁਫ਼ਤ ਸੌਫਟਵੇਅਰ ਇੰਸਟਾਲ ਕਰਨੇ ਪੈਣਗੇ। WiFi ਨਾਲ ਜੁੜਨ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ Wio Terminal ਦੇ ਫਰਮਵੇਅਰ ਨੂੰ ਵੀ ਅੱਪਡੇਟ ਕਰਨਾ ਪਵੇਗਾ।

### ਕੰਮ - ਸੈੱਟਅੱਪ

ਲੋੜੀਂਦਾ ਸੌਫਟਵੇਅਰ ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ ਫਰਮਵੇਅਰ ਅੱਪਡੇਟ ਕਰੋ।

1. Visual Studio Code ਇੰਸਟਾਲ ਕਰੋ (VS Code)। ਇਹ ਉਹ ਐਡੀਟਰ ਹੈ ਜਿਸਦੀ ਵਰਤੋਂ ਤੁਸੀਂ ਆਪਣੇ ਡਿਵਾਈਸ ਦਾ ਕੋਡ C/C++ ਵਿੱਚ ਲਿਖਣ ਲਈ ਕਰੋਗੇ। [VS Code ਦੇ ਦਸਤਾਵੇਜ਼](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ਵਿੱਚ VS Code ਇੰਸਟਾਲ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖੋ।

    > 💁 Arduino ਵਿਕਾਸ ਲਈ ਇੱਕ ਹੋਰ ਪ੍ਰਸਿੱਧ IDE ਹੈ [Arduino IDE](https://www.arduino.cc/en/software)। ਜੇ ਤੁਸੀਂ ਇਸ ਟੂਲ ਨਾਲ ਪਹਿਲਾਂ ਤੋਂ ਜਾਣੂ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਇਸਨੂੰ VS Code ਅਤੇ PlatformIO ਦੀ ਥਾਂ ਵਰਤ ਸਕਦੇ ਹੋ, ਪਰ ਪਾਠਾਂ ਵਿੱਚ VS Code ਵਰਤਣ ਦੇ ਆਧਾਰ 'ਤੇ ਹਦਾਇਤਾਂ ਦਿੱਤੀਆਂ ਜਾਣਗੀਆਂ।

1. VS Code PlatformIO ਐਕਸਟੈਂਸ਼ਨ ਇੰਸਟਾਲ ਕਰੋ। ਇਹ VS Code ਲਈ ਇੱਕ ਐਕਸਟੈਂਸ਼ਨ ਹੈ ਜੋ C/C++ ਵਿੱਚ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਪ੍ਰੋਗਰਾਮ ਕਰਨ ਦੀ ਸਹੂਲਤ ਦਿੰਦੀ ਹੈ। [PlatformIO ਐਕਸਟੈਂਸ਼ਨ ਦੇ ਦਸਤਾਵੇਜ਼](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) ਵਿੱਚ VS Code 'ਤੇ ਇਹ ਐਕਸਟੈਂਸ਼ਨ ਇੰਸਟਾਲ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖੋ। ਇਸ ਐਕਸਟੈਂਸ਼ਨ ਨੂੰ C ਅਤੇ C++ ਕੋਡ ਨਾਲ ਕੰਮ ਕਰਨ ਲਈ Microsoft C/C++ ਐਕਸਟੈਂਸ਼ਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ, ਅਤੇ C/C++ ਐਕਸਟੈਂਸ਼ਨ PlatformIO ਇੰਸਟਾਲ ਕਰਨ ਵੇਲੇ ਆਪਣੇ ਆਪ ਇੰਸਟਾਲ ਹੋ ਜਾਂਦੀ ਹੈ।

1. ਆਪਣੇ Wio Terminal ਨੂੰ ਕੰਪਿਊਟਰ ਨਾਲ ਜੋੜੋ। Wio Terminal ਦੇ ਹੇਠਾਂ USB-C ਪੋਰਟ ਹੈ, ਜਿਸਨੂੰ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦੇ USB ਪੋਰਟ ਨਾਲ ਜੋੜਨਾ ਲਾਜ਼ਮੀ ਹੈ। Wio Terminal ਨਾਲ USB-C ਤੋਂ USB-A ਕੇਬਲ ਮਿਲਦੀ ਹੈ, ਪਰ ਜੇ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਵਿੱਚ ਸਿਰਫ਼ USB-C ਪੋਰਟ ਹਨ, ਤਾਂ ਤੁਹਾਨੂੰ USB-C ਕੇਬਲ ਜਾਂ USB-A ਤੋਂ USB-C ਅਡੈਪਟਰ ਦੀ ਲੋੜ ਪਵੇਗੀ।

1. ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [Wio Terminal Wiki WiFi Overview ਦਸਤਾਵੇਜ਼](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) ਵਿੱਚ, ਤਾਂ ਜੋ ਆਪਣਾ Wio Terminal ਸੈੱਟ ਅੱਪ ਕਰ ਸਕੋ ਅਤੇ ਫਰਮਵੇਅਰ ਅੱਪਡੇਟ ਕਰ ਸਕੋ।

## ਹੈਲੋ ਵਰਲਡ

ਨਵੀਂ ਪ੍ਰੋਗਰਾਮਿੰਗ ਭਾਸ਼ਾ ਜਾਂ ਤਕਨਾਲੋਜੀ ਨਾਲ ਸ਼ੁਰੂਆਤ ਕਰਦੇ ਸਮੇਂ 'Hello World' ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਉਣਾ ਰਿਵਾਇਤੀ ਹੈ - ਇੱਕ ਛੋਟੀ ਐਪਲੀਕੇਸ਼ਨ ਜੋ ਇਸ ਤਰ੍ਹਾਂ ਦਾ ਟੈਕਸਟ ਦਿਖਾਉਂਦੀ ਹੈ `"Hello World"` ਇਹ ਦਰਸਾਉਣ ਲਈ ਕਿ ਸਾਰੇ ਟੂਲ ਠੀਕ ਤਰ੍ਹਾਂ ਸੰਰਚਿਤ ਹਨ।

Wio Terminal ਲਈ Hello World ਐਪ ਇਹ ਯਕੀਨੀ ਬਣਾਏਗੀ ਕਿ Visual Studio Code, PlatformIO ਨਾਲ ਠੀਕ ਤਰ੍ਹਾਂ ਇੰਸਟਾਲ ਹੈ ਅਤੇ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਵਿਕਾਸ ਲਈ ਸੈੱਟ ਅੱਪ ਹੈ।

### PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ

ਪਹਿਲਾ ਕਦਮ Wio Terminal ਲਈ ਸੰਰਚਿਤ PlatformIO ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣਾ ਹੈ।

#### ਕੰਮ - PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ

PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ।

1. Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਨਾਲ ਜੋੜੋ

1. VS Code ਚਲਾਓ

1. PlatformIO ਆਈਕਨ ਪਾਸੇ ਵਾਲੀ ਮੀਨੂ ਬਾਰ ਵਿੱਚ ਹੋਵੇਗਾ:

    ![Platform IO ਮੀਨੂ ਵਿਕਲਪ](../../../../../translated_images/pa/vscode-platformio-menu.297be26b9733e5c4.webp)

    ਇਸ ਮੀਨੂ ਆਈਟਮ ਨੂੰ ਚੁਣੋ, ਫਿਰ ਚੁਣੋ *PIO Home -> ਖੋਲ੍ਹੋ*

    ![Platform IO ਖੋਲ੍ਹਣ ਦਾ ਵਿਕਲਪ](../../../../../translated_images/pa/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. ਸਵਾਗਤ ਸਕ੍ਰੀਨ ਤੋਂ, ਚੁਣੋ **+ ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ** ਬਟਨ

    ![ਨਵਾਂ ਪ੍ਰੋਜੈਕਟ ਬਟਨ](../../../../../translated_images/pa/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. ਵਿੱਚ ਪ੍ਰੋਜੈਕਟ ਦੀ ਸੰਰਚਨਾ ਕਰੋ *ਪ੍ਰੋਜੈਕਟ ਵਿਜ਼ਾਰਡ*:

    1. ਆਪਣੇ ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਮ ਰੱਖੋ `nightlight`

    1. ਵਿੱਚੋਂ *ਬੋਰਡ* ਡ੍ਰੌਪਡਾਊਨ ਵਿੱਚ, ਬੋਰਡਾਂ ਨੂੰ ਫਿਲਟਰ ਕਰਨ ਲਈ ਲਿਖੋ `WIO` ਅਤੇ ਚੁਣੋ *Seeeduino Wio Terminal*

    1. ਇਸਨੂੰ ਜਿਵੇਂ ਦਾ ਤਿਵੇਂ ਰਹਿਣ ਦਿਓ *ਫਰੇਮਵਰਕ* ਵਜੋਂ *Arduino*

    1. ਜਾਂ ਤਾਂ ਇਸਨੂੰ ਚੁਣਿਆ ਰਹਿਣ ਦਿਓ *ਡਿਫਾਲਟ ਟਿਕਾਣਾ ਵਰਤੋ* ਚੈੱਕਬਾਕਸ, ਜਾਂ ਇਸਦਾ ਨਿਸ਼ਾਨ ਹਟਾ ਕੇ ਆਪਣੇ ਪ੍ਰੋਜੈਕਟ ਲਈ ਕੋਈ ਟਿਕਾਣਾ ਚੁਣੋ

    1. ਚੁਣੋ **ਮੁਕੰਮਲ** ਬਟਨ

    ![ਮੁਕੰਮਲ ਹੋਇਆ ਪ੍ਰੋਜੈਕਟ ਵਿਜ਼ਾਰਡ](../../../../../translated_images/pa/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO Wio Terminal ਲਈ ਕੋਡ ਕੰਪਾਇਲ ਕਰਨ ਵਾਸਤੇ ਲੋੜੀਂਦੇ ਹਿੱਸੇ ਡਾਊਨਲੋਡ ਕਰੇਗਾ ਅਤੇ ਤੁਹਾਡਾ ਪ੍ਰੋਜੈਕਟ ਬਣਾਏਗਾ। ਇਸ ਵਿੱਚ ਕੁਝ ਮਿੰਟ ਲੱਗ ਸਕਦੇ ਹਨ।

### PlatformIO ਪ੍ਰੋਜੈਕਟ ਦੀ ਜਾਂਚ ਕਰੋ

VS Code ਐਕਸਪਲੋਰਰ ਵਿੱਚ PlatformIO ਵਿਜ਼ਾਰਡ ਵੱਲੋਂ ਬਣਾਈਆਂ ਕਈ ਫਾਈਲਾਂ ਅਤੇ ਫੋਲਡਰ ਦਿਖਾਈ ਦੇਣਗੇ।

#### ਫੋਲਡਰ

* `.pio` - ਇਸ ਫੋਲਡਰ ਵਿੱਚ PlatformIO ਲਈ ਲੋੜੀਂਦਾ ਅਸਥਾਈ ਡਾਟਾ ਹੁੰਦਾ ਹੈ, ਜਿਵੇਂ ਕਿ ਲਾਇਬ੍ਰੇਰੀਆਂ ਜਾਂ ਕੰਪਾਇਲ ਕੀਤਾ ਕੋਡ। ਮਿਟਾਏ ਜਾਣ 'ਤੇ ਇਹ ਆਪਣੇ ਆਪ ਮੁੜ ਬਣ ਜਾਂਦਾ ਹੈ, ਅਤੇ GitHub ਵਰਗੀਆਂ ਸਾਈਟਾਂ ਉੱਤੇ ਆਪਣਾ ਪ੍ਰੋਜੈਕਟ ਸਾਂਝਾ ਕਰਦੇ ਸਮੇਂ ਤੁਹਾਨੂੰ ਇਸਨੂੰ ਸਰੋਤ ਕੋਡ ਕੰਟਰੋਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।
* `.vscode` - ਇਸ ਫੋਲਡਰ ਵਿੱਚ PlatformIO ਅਤੇ VS Code ਵੱਲੋਂ ਵਰਤੀ ਜਾਂਦੀ ਸੰਰਚਨਾ ਹੁੰਦੀ ਹੈ। ਮਿਟਾਏ ਜਾਣ 'ਤੇ ਇਹ ਆਪਣੇ ਆਪ ਮੁੜ ਬਣ ਜਾਂਦਾ ਹੈ, ਅਤੇ GitHub ਵਰਗੀਆਂ ਸਾਈਟਾਂ ਉੱਤੇ ਆਪਣਾ ਪ੍ਰੋਜੈਕਟ ਸਾਂਝਾ ਕਰਦੇ ਸਮੇਂ ਤੁਹਾਨੂੰ ਇਸਨੂੰ ਸਰੋਤ ਕੋਡ ਕੰਟਰੋਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।
* `include` - ਇਹ ਫੋਲਡਰ ਤੁਹਾਡੇ ਕੋਡ ਵਿੱਚ ਵਾਧੂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਸ਼ਾਮਲ ਕਰਨ ਵੇਲੇ ਲੋੜੀਂਦੀਆਂ ਬਾਹਰੀ ਹੈਡਰ ਫਾਈਲਾਂ ਲਈ ਹੈ। ਇਨ੍ਹਾਂ ਪਾਠਾਂ ਵਿੱਚ ਤੁਸੀਂ ਇਹ ਫੋਲਡਰ ਨਹੀਂ ਵਰਤੋਗੇ।
* `lib` - ਇਹ ਫੋਲਡਰ ਉਹਨਾਂ ਬਾਹਰੀ ਲਾਇਬ੍ਰੇਰੀਆਂ ਲਈ ਹੈ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਆਪਣੇ ਕੋਡ ਵਿੱਚੋਂ ਕਾਲ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ। ਇਨ੍ਹਾਂ ਪਾਠਾਂ ਵਿੱਚ ਤੁਸੀਂ ਇਹ ਫੋਲਡਰ ਨਹੀਂ ਵਰਤੋਗੇ।
* `src` - ਇਸ ਫੋਲਡਰ ਵਿੱਚ ਤੁਹਾਡੀ ਐਪਲੀਕੇਸ਼ਨ ਦਾ ਮੁੱਖ ਸਰੋਤ ਕੋਡ ਹੁੰਦਾ ਹੈ। ਸ਼ੁਰੂ ਵਿੱਚ ਇਸ ਵਿੱਚ ਇੱਕ ਫਾਈਲ ਹੋਵੇਗੀ - `main.cpp`.
* `test` - ਇਹ ਫੋਲਡਰ ਤੁਹਾਡੇ ਕੋਡ ਦੇ ਯੂਨਿਟ ਟੈਸਟ ਰੱਖਣ ਲਈ ਹੈ

#### ਫਾਈਲਾਂ

* `main.cpp` - ਇਹ ਫਾਈਲ `src` ਫੋਲਡਰ ਵਿੱਚ ਤੁਹਾਡੀ ਐਪਲੀਕੇਸ਼ਨ ਦਾ ਐਂਟਰੀ ਪੁਆਇੰਟ ਹੁੰਦੀ ਹੈ। ਇਹ ਫਾਈਲ ਖੋਲ੍ਹੋ, ਇਸ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਹੋਵੇਗਾ:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    ਡਿਵਾਈਸ ਚਾਲੂ ਹੋਣ 'ਤੇ, Arduino ਫਰੇਮਵਰਕ `setup` ਫੰਕਸ਼ਨ ਨੂੰ ਇੱਕ ਵਾਰ ਚਲਾਏਗਾ, ਫਿਰ `loop` ਫੰਕਸ਼ਨ ਨੂੰ ਵਾਰ-ਵਾਰ ਚਲਾਏਗਾ, ਜਦੋਂ ਤੱਕ ਡਿਵਾਈਸ ਬੰਦ ਨਹੀਂ ਹੋ ਜਾਂਦਾ।

* `.gitignore` - ਇਹ ਫਾਈਲ ਉਹਨਾਂ ਫਾਈਲਾਂ ਅਤੇ ਡਾਇਰੈਕਟਰੀਆਂ ਦੀ ਸੂਚੀ ਦਿੰਦੀ ਹੈ ਜਿਨ੍ਹਾਂ ਨੂੰ Git ਸਰੋਤ ਕੋਡ ਕੰਟਰੋਲ ਵਿੱਚ ਤੁਹਾਡਾ ਕੋਡ ਜੋੜਦੇ ਸਮੇਂ ਅਣਡਿੱਠਾ ਕਰਨਾ ਹੁੰਦਾ ਹੈ, ਜਿਵੇਂ ਕਿ GitHub ਰਿਪੋਜ਼ਟਰੀ ਉੱਤੇ ਅੱਪਲੋਡ ਕਰਦੇ ਸਮੇਂ।

* `platformio.ini` - ਇਸ ਫਾਈਲ ਵਿੱਚ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਅਤੇ ਐਪ ਦੀ ਸੰਰਚਨਾ ਹੁੰਦੀ ਹੈ। ਇਹ ਫਾਈਲ ਖੋਲ੍ਹੋ, ਇਸ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਹੋਵੇਗਾ:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    ਇਹ `[env:seeed_wio_terminal]` ਸੈਕਸ਼ਨ ਵਿੱਚ Wio Terminal ਦੀ ਸੰਰਚਨਾ ਹੈ। ਤੁਸੀਂ ਕਈ `env` ਸੈਕਸ਼ਨ ਰੱਖ ਸਕਦੇ ਹੋ, ਤਾਂ ਜੋ ਤੁਹਾਡਾ ਕੋਡ ਕਈ ਬੋਰਡਾਂ ਲਈ ਕੰਪਾਇਲ ਕੀਤਾ ਜਾ ਸਕੇ।

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminal ਵੱਲੋਂ ਵਰਤੇ ਜਾਂਦੇ ਹਾਰਡਵੇਅਰ ਦੀ ਪਰਿਭਾਸ਼ਾ ਕਰਦਾ ਹੈ (ATSAMD51-ਆਧਾਰਿਤ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ)
  * `board = seeed_wio_terminal` ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਬੋਰਡ ਦੀ ਕਿਸਮ ਦੀ ਪਰਿਭਾਸ਼ਾ ਕਰਦਾ ਹੈ (Wio Terminal)
  * `framework = arduino` ਇਹ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ ਕਿ ਇਹ ਪ੍ਰੋਜੈਕਟ Arduino ਫਰੇਮਵਰਕ ਵਰਤ ਰਿਹਾ ਹੈ।

### Hello World ਐਪ ਲਿਖੋ

ਹੁਣ ਤੁਸੀਂ Hello World ਐਪ ਲਿਖਣ ਲਈ ਤਿਆਰ ਹੋ।

#### ਕੰਮ - Hello World ਐਪ ਲਿਖੋ

Hello World ਐਪ ਲਿਖੋ।

1. ਖੋਲ੍ਹੋ `main.cpp` VS Code ਵਿੱਚ ਫਾਈਲ

1. ਕੋਡ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਅਨੁਸਾਰ ਬਦਲੋ:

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

    ਇਹ `setup` ਫੰਕਸ਼ਨ ਸੀਰੀਅਲ ਪੋਰਟ ਨਾਲ ਕਨੈਕਸ਼ਨ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ - ਇਸ ਮਾਮਲੇ ਵਿੱਚ, ਇਹ USB ਪੋਰਟ ਹੈ ਜਿਸਦੀ ਵਰਤੋਂ Wio Terminal ਨੂੰ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਨਾਲ ਜੋੜਨ ਲਈ ਹੁੰਦੀ ਹੈ। ਪੈਰਾਮੀਟਰ `9600` ਹੈ [ਬੌਡ ਦਰ](https://wikipedia.org/wiki/Symbol_rate) (ਜਿਸਨੂੰ ਸਿੰਬਲ ਦਰ ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ), ਜਾਂ ਉਹ ਗਤੀ ਜਿਸ ਨਾਲ ਸੀਰੀਅਲ ਪੋਰਟ ਰਾਹੀਂ ਡਾਟਾ ਬਿੱਟ ਪ੍ਰਤੀ ਸਕਿੰਟ ਵਿੱਚ ਭੇਜਿਆ ਜਾਵੇਗਾ। ਇਸ ਸੈਟਿੰਗ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਹਰ ਸਕਿੰਟ 9,600 ਬਿੱਟ (0 ਅਤੇ 1) ਡਾਟਾ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਤੋਂ ਬਾਅਦ ਇਹ ਸੀਰੀਅਲ ਪੋਰਟ ਦੇ ਤਿਆਰ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰਦਾ ਹੈ।

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. ਆਪਣੇ Wio Terminal ਨੂੰ ਅੱਪਲੋਡ ਮੋਡ ਵਿੱਚ ਰੱਖੋ। ਹਰ ਵਾਰ ਡਿਵਾਈਸ ਉੱਤੇ ਨਵਾਂ ਕੋਡ ਅੱਪਲੋਡ ਕਰਦੇ ਸਮੇਂ ਤੁਹਾਨੂੰ ਇਹ ਕਰਨਾ ਪਵੇਗਾ:

    1. ਪਾਵਰ ਸਵਿੱਚ ਨੂੰ ਤੇਜ਼ੀ ਨਾਲ ਦੋ ਵਾਰ ਹੇਠਾਂ ਖਿੱਚੋ - ਹਰ ਵਾਰ ਇਹ ਮੁੜ ਚਾਲੂ ਵਾਲੀ ਸਥਿਤੀ ਵਿੱਚ ਵਾਪਸ ਆ ਜਾਵੇਗਾ।

    1. USB ਪੋਰਟ ਦੇ ਸੱਜੇ ਪਾਸੇ ਨੀਲੀ ਸਥਿਤੀ LED ਵੇਖੋ। ਇਹ ਧੜਕਦੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।
    
    [![Wio Terminal ਨੂੰ ਅੱਪਲੋਡ ਮੋਡ ਵਿੱਚ ਰੱਖਣ ਦਾ ਤਰੀਕਾ ਦਿਖਾਉਂਦੀ ਵੀਡੀਓ](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    ਇਹ ਕਿਵੇਂ ਕਰਨਾ ਹੈ, ਇਸਦੀ ਵੀਡੀਓ ਵੇਖਣ ਲਈ ਉੱਪਰ ਦਿੱਤੀ ਤਸਵੀਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।

1. Wio Terminal ਉੱਤੇ ਕੋਡ ਬਣਾਓ ਅਤੇ ਅੱਪਲੋਡ ਕਰੋ

    1. VS Code ਦੀ ਕਮਾਂਡ ਪੈਲੇਟ ਖੋਲ੍ਹੋ

    1. ਲਿਖੋ `PlatformIO Upload` ਅੱਪਲੋਡ ਵਿਕਲਪ ਖੋਜਣ ਲਈ, ਅਤੇ ਚੁਣੋ *PlatformIO: Upload*

        ![ਕਮਾਂਡ ਪੈਲੇਟ ਵਿੱਚ PlatformIO ਅੱਪਲੋਡ ਵਿਕਲਪ](../../../../../translated_images/pa/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        ਅੱਪਲੋਡ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ, ਲੋੜ ਪੈਣ 'ਤੇ PlatformIO ਆਪਣੇ ਆਪ ਕੋਡ ਬਣਾ ਲਵੇਗਾ।

    1. ਕੋਡ ਕੰਪਾਇਲ ਕਰਕੇ Wio Terminal ਉੱਤੇ ਅੱਪਲੋਡ ਕੀਤਾ ਜਾਵੇਗਾ

        > 💁 ਜੇ ਤੁਸੀਂ macOS ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ *DISK NOT EJECTED PROPERLY* ਬਾਰੇ ਇੱਕ ਨੋਟੀਫਿਕੇਸ਼ਨ ਦਿਖਾਈ ਦੇਵੇਗੀ। ਇਹ ਇਸ ਲਈ ਹੁੰਦਾ ਹੈ ਕਿਉਂਕਿ ਫਲੈਸ਼ਿੰਗ ਪ੍ਰਕਿਰਿਆ ਦੇ ਹਿੱਸੇ ਵਜੋਂ Wio Terminal ਇੱਕ ਡਰਾਈਵ ਵਜੋਂ ਮਾਊਂਟ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਕੰਪਾਇਲ ਕੀਤਾ ਕੋਡ ਡਿਵਾਈਸ ਉੱਤੇ ਲਿਖੇ ਜਾਣ ਵੇਲੇ ਇਹ ਡਿਸਕਨੈਕਟ ਹੋ ਜਾਂਦਾ ਹੈ। ਤੁਸੀਂ ਇਸ ਨੋਟੀਫਿਕੇਸ਼ਨ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰ ਸਕਦੇ ਹੋ।

    ⚠️ ਜੇ ਤੁਹਾਨੂੰ ਅੱਪਲੋਡ ਪੋਰਟ ਉਪਲਬਧ ਨਾ ਹੋਣ ਬਾਰੇ ਗਲਤੀਆਂ ਮਿਲਦੀਆਂ ਹਨ, ਤਾਂ ਪਹਿਲਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ Wio Terminal ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ ਹੈ, ਸਕ੍ਰੀਨ ਦੇ ਖੱਬੇ ਪਾਸੇ ਵਾਲੇ ਸਵਿੱਚ ਨਾਲ ਚਾਲੂ ਹੈ ਅਤੇ ਅੱਪਲੋਡ ਮੋਡ ਵਿੱਚ ਹੈ। ਹੇਠਾਂ ਹਰੀ ਬੱਤੀ ਜਗਦੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ ਅਤੇ ਨੀਲੀ ਬੱਤੀ ਧੜਕਦੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। ਜੇ ਫਿਰ ਵੀ ਗਲਤੀ ਆਉਂਦੀ ਹੈ, ਤਾਂ ਚਾਲੂ/ਬੰਦ ਸਵਿੱਚ ਨੂੰ ਤੇਜ਼ੀ ਨਾਲ ਲਗਾਤਾਰ ਦੋ ਵਾਰ ਹੇਠਾਂ ਖਿੱਚੋ, ਤਾਂ ਜੋ Wio Terminal ਨੂੰ ਜ਼ਬਰਦਸਤੀ ਅੱਪਲੋਡ ਮੋਡ ਵਿੱਚ ਲਿਆਂਦਾ ਜਾ ਸਕੇ, ਫਿਰ ਮੁੜ ਅੱਪਲੋਡ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।

PlatformIO ਵਿੱਚ ਇੱਕ Serial Monitor ਹੈ ਜੋ Wio Terminal ਤੋਂ USB ਕੇਬਲ ਰਾਹੀਂ ਭੇਜੇ ਡਾਟੇ ਦੀ ਨਿਗਰਾਨੀ ਕਰ ਸਕਦਾ ਹੈ। ਇਸ ਨਾਲ ਤੁਸੀਂ `Serial.println("Hello World");` ਕਮਾਂਡ ਵੱਲੋਂ ਭੇਜੇ ਡਾਟੇ ਦੀ ਨਿਗਰਾਨੀ ਕਰ ਸਕਦੇ ਹੋ।

1. VS Code ਦੀ ਕਮਾਂਡ ਪੈਲੇਟ ਖੋਲ੍ਹੋ

1. ਲਿਖੋ `PlatformIO Serial` Serial Monitor ਵਿਕਲਪ ਖੋਜਣ ਲਈ, ਅਤੇ ਚੁਣੋ *PlatformIO: Serial Monitor*

    ![ਕਮਾਂਡ ਪੈਲੇਟ ਵਿੱਚ PlatformIO Serial Monitor ਵਿਕਲਪ](../../../../../translated_images/pa/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    ਇੱਕ ਨਵਾਂ ਟਰਮੀਨਲ ਖੁੱਲ੍ਹੇਗਾ ਅਤੇ ਸੀਰੀਅਲ ਪੋਰਟ ਰਾਹੀਂ ਭੇਜਿਆ ਡਾਟਾ ਇਸ ਟਰਮੀਨਲ ਵਿੱਚ ਲਗਾਤਾਰ ਦਿਖਾਇਆ ਜਾਵੇਗਾ:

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

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇਸ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) ਫੋਲਡਰ।

😀 ਤੁਹਾਡਾ 'Hello World' ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->