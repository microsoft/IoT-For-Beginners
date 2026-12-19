# உங்கள் இரவு விளக்கை இணையம் வழியாகக் கட்டுப்படுத்துங்கள் - Wio Terminal

IoT சாதனத்தைத் தொடர்புகொள்வதற்காக நிரலாக்க வேண்டும்: *test.mosquitto.org* ஒளி உணரியின் அளவீடுகளைக் கொண்ட தொலைமதிப்பு மதிப்புகளை MQTT மூலம் அனுப்பவும், LED-ஐக் கட்டுப்படுத்துவதற்கான கட்டளைகளைப் பெறவும்.

இந்தப் பாடத்தின் இந்தப் பகுதியில், உங்கள் Wio Terminal-ஐ MQTT தரகருடன் இணைப்பீர்கள்.

## WiFi மற்றும் MQTT Arduino நூலகங்களை நிறுவுதல்

MQTT தரகருடன் தொடர்புகொள்ள, Wio Terminal-இல் உள்ள WiFi சிப்பைப் பயன்படுத்தவும் MQTT-உடன் தொடர்புகொள்ளவும் சில Arduino நூலகங்களை நிறுவ வேண்டும். Arduino சாதனங்களுக்காக உருவாக்கும்போது, திறந்த மூலக் குறியீட்டைக் கொண்டும் பல்வேறு திறன்களைச் செயல்படுத்தியும் இருக்கும் பலவகையான நூலகங்களைப் பயன்படுத்தலாம். Wio Terminal-ஐ WiFi வழியாகத் தொடர்புகொள்ளச் செய்யும் நூலகங்களை Seeed வெளியிடுகிறது. பிற உருவாக்குநர்கள் MQTT தரகுகளுடன் தொடர்புகொள்வதற்கான நூலகங்களை வெளியிட்டுள்ளனர்; அவற்றை உங்கள் சாதனத்துடன் பயன்படுத்துவீர்கள்.

இந்த நூலகங்கள் மூலக் குறியீடாக வழங்கப்படுகின்றன. அவற்றை PlatformIO-வில் தானாக இறக்குமதி செய்து உங்கள் சாதனத்திற்காகத் தொகுக்கலாம். இவ்வாறு, அந்த நூலகத்திற்குத் தேவையான குறிப்பிட்ட வன்பொருள் சாதனத்தில் இருந்தால், Arduino கட்டமைப்பை ஆதரிக்கும் எந்தச் சாதனத்திலும் Arduino நூலகங்கள் செயல்படும். Seeed WiFi நூலகங்கள் போன்ற சில நூலகங்கள் குறிப்பிட்ட வன்பொருளுக்கு மட்டுமே உரியவை.

நூலகங்களைப் பொதுவாக நிறுவி, தேவைப்படும்போது தொகுக்கலாம் அல்லது குறிப்பிட்ட திட்டத்தில் நிறுவலாம். இந்தப் பணிக்காக, நூலகங்கள் திட்டத்திலேயே நிறுவப்படும்.

✅ நூலக நிர்வாகம், நூலகங்களைக் கண்டறிந்து நிறுவுவது ஆகியவற்றைப் பற்றி மேலும் அறிய, [PlatformIO நூலக ஆவணங்களைப் பார்க்கலாம்](https://docs.platformio.org/en/latest/librarymanager/index.html).

### பணி - WiFi மற்றும் MQTT Arduino நூலகங்களை நிறுவுதல்

Arduino நூலகங்களை நிறுவவும்.

1. VS Code-இல் nightlight திட்டத்தைத் திறக்கவும்.

1. பின்வருவதை `platformio.ini` கோப்பின் இறுதியில் சேர்க்கவும்:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    இது Seeed WiFi நூலகங்களை இறக்குமதி செய்கிறது. இங்குள்ள `@ <number>` தொடரமைப்பு, நூலகத்தின் குறிப்பிட்ட பதிப்பு எண்ணைக் குறிக்கிறது.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. பின்வருவதைச் சேர்க்கவும்: `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    இது இறக்குமதி செய்வது [PubSubClient](https://github.com/knolleary/pubsubclient), Arduino MQTT கிளையன்ட்

## WiFi-உடன் இணைத்தல்

இப்போது Wio Terminal-ஐ WiFi-உடன் இணைக்கலாம்.

### பணி - WiFi-உடன் இணைத்தல்

Wio Terminal-ஐ WiFi-உடன் இணைக்கவும்.

1. புதிய கோப்பை உருவாக்கவும்: `src` கோப்புறையில் அதற்கு `config.h`என்று பெயரிடவும். இதைச் செய்ய, `src` கோப்புறையை அல்லது அதற்குள் உள்ள `main.cpp` கோப்பைத் தேர்ந்தெடுத்து, எக்ஸ்ப்ளோரரில் உள்ள **புதிய கோப்பு** பொத்தானைத் தேர்ந்தெடுக்கலாம். உங்கள் சுட்டி எக்ஸ்ப்ளோரரின் மீது இருக்கும்போது மட்டுமே இந்தப் பொத்தான் தோன்றும்.

    ![புதிய கோப்பு பொத்தான்](../../../../../translated_images/ta/vscode-new-file-button.182702340fe6723c.webp)

1. உங்கள் WiFi சான்றுகளுக்கான மாறிலிகளை வரையறுக்க, இந்தக் கோப்பில் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    இதற்குப் பதிலாக `<SSID>` உங்கள் WiFi-இன் SSID-ஐ இடவும். இதற்குப் பதிலாக `<PASSWORD>` உங்கள் WiFi கடவுச்சொல்லை இடவும்.

1. கோப்பைத் திறக்கவும்: `main.cpp` கோப்பு

1. பின்வரும் `#include` வழிமுறைகளை கோப்பின் தொடக்கத்தில் சேர்க்கவும்:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    இது, முன்பு நீங்கள் சேர்த்த நூலகங்களுக்கான தலைப்புக் கோப்புகளையும் config தலைப்புக் கோப்பையும் சேர்க்கிறது. நூலகங்களிலிருந்து குறியீட்டைக் கொண்டுவருமாறு PlatformIO-வுக்குத் தெரிவிக்க இந்தத் தலைப்புக் கோப்புகள் தேவை. இந்தத் தலைப்புக் கோப்புகளை வெளிப்படையாகச் சேர்க்காவிட்டால், சில குறியீடுகள் தொகுக்கப்படாமல் போகும்; தொகுப்பி பிழைகளும் ஏற்படும்.

1. பின்வரும் குறியீட்டை இதற்கு மேலே சேர்க்கவும்: `setup` செயல்பாடு:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    சாதனம் WiFi-உடன் இணைக்கப்படாத வரை இந்தக் குறியீடு சுழன்று, config தலைப்புக் கோப்பிலுள்ள SSID மற்றும் கடவுச்சொல்லைப் பயன்படுத்தி இணைக்க முயற்சிக்கிறது.

1. இந்தச் செயல்பாட்டிற்கான அழைப்பை இதன் கீழ்ப்பகுதியில் சேர்க்கவும்: `setup` செயல்பாடு, பின்கள் உள்ளமைக்கப்பட்ட பிறகு.

    ```cpp
    connectWiFi();
    ```

1. WiFi இணைப்பு சரியாகச் செயல்படுகிறதா என்பதைச் சரிபார்க்க, இந்தக் குறியீட்டை உங்கள் சாதனத்தில் பதிவேற்றவும். சீரியல் மானிட்டரில் இதைப் பார்க்க வேண்டும்.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT-உடன் இணைத்தல்

Wio Terminal WiFi-உடன் இணைக்கப்பட்டதும், MQTT தரகருடன் இணைக்கலாம்.

### பணி - MQTT-உடன் இணைத்தல்

MQTT தரகருடன் இணைக்கவும்.

1. MQTT தரகருக்கான இணைப்பு விவரங்களை வரையறுக்க, பின்வரும் குறியீட்டை `config.h` கோப்பின் இறுதியில் சேர்க்கவும்:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    இதற்குப் பதிலாக `<ID>` இந்தச் சாதனக் கிளையன்ட்டின் பெயராகவும், பின்னர் இந்தச் சாதனம் வெளியிடும் மற்றும் சந்தா செய்யும் தலைப்புகளுக்காகவும் பயன்படுத்தப்படும் தனித்துவமான ID-ஐ இடவும். இந்த *test.mosquitto.org* தரகர் பொதுப் பயன்பாட்டில் உள்ளது; இந்தப் பணியைச் செய்யும் பிற மாணவர்கள் உட்பட பலரும் இதைப் பயன்படுத்துகின்றனர். தனித்துவமான MQTT கிளையன்ட் பெயரையும் தலைப்புப் பெயர்களையும் பயன்படுத்தினால், உங்கள் குறியீடு வேறு யாருடைய குறியீட்டுடனும் முரண்படாது. இந்தப் பணியின் பிற்பகுதியில் சேவையகக் குறியீட்டை உருவாக்கும்போதும் இந்த ID தேவைப்படும்.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. கோப்பைத் திறந்து, `main.cpp` செயல்பாட்டிற்குக் கீழேயும் `connectWiFi` செயல்பாட்டிற்கு மேலேயும் பின்வரும் குறியீட்டைச் சேர்க்கவும்: `setup` செயல்பாடு:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    இந்தக் குறியீடு Wio Terminal WiFi நூலகங்களைப் பயன்படுத்தி WiFi கிளையன்ட்டை உருவாக்கி, அதைப் பயன்படுத்தி MQTT கிளையன்ட்டை உருவாக்குகிறது.

1. இந்தக் குறியீட்டிற்குக் கீழே பின்வருவதைச் சேர்க்கவும்:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    இந்தச் செயல்பாடு MQTT தரகருடனான இணைப்பைச் சோதித்து, இணைக்கப்படாதிருந்தால் மீண்டும் இணைக்கிறது. இணைப்பு ஏற்படும் வரை இது தொடர்ந்து சுழன்று, config தலைப்புக் கோப்பில் வரையறுக்கப்பட்ட தனித்துவமான கிளையன்ட் பெயரைப் பயன்படுத்தி இணைக்க முயற்சிக்கிறது.

    If the connection fails, it retries after 5 seconds.

1. பின்வரும் குறியீட்டை இதற்குக் கீழே சேர்க்கவும்: `reconnectMQTTClient` செயல்பாடு:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    இந்தக் குறியீடு கிளையன்ட்டுக்கான MQTT தரகரை அமைப்பதுடன், செய்தி வந்ததும் செயல்படும் callback-ஐயும் அமைக்கிறது. பின்னர் தரகருடன் இணைக்க முயற்சிக்கிறது.

1. அழைக்கவும்: `createMQTTClient` செயல்பாட்டில் உள்ள `setup` செயல்பாட்டை, WiFi இணைக்கப்பட்ட பிறகு.

1. முழுவதையும் மாற்றவும்: `loop` செயல்பாட்டை பின்வரும் குறியீட்டால்:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    இந்தக் குறியீடு முதலில் MQTT தரகருடன் மீண்டும் இணைக்கிறது. இணைப்புகள் எளிதில் துண்டிக்கப்படலாம் என்பதால், அவற்றைத் தொடர்ந்து சரிபார்த்து, தேவைப்பட்டால் மீண்டும் இணைப்பது நல்லது. பின்னர், சந்தா செய்த தலைப்பில் வரும் செய்திகளைச் செயலாக்க MQTT கிளையன்ட்டின் `loop` முறையை அழைக்கிறது. இந்தப் பயன்பாடு ஒற்றைத் தொடரிழையில் இயங்குவதால், பின்னணித் தொடரிழையில் செய்திகளைப் பெற முடியாது. எனவே, பிணைய இணைப்பில் காத்திருக்கும் செய்திகளைச் செயலாக்க முதன்மைத் தொடரிழையில் நேரம் ஒதுக்க வேண்டும்.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. குறியீட்டை உங்கள் Wio Terminal-இல் பதிவேற்றி, சாதனம் WiFi மற்றும் MQTT-உடன் இணைவதைப் பார்க்க Serial Monitor-ஐப் பயன்படுத்தவும்.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 இந்தக் குறியீட்டை இங்கே காணலாம்: [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) கோப்புறை.

😀 உங்கள் சாதனத்தை MQTT தரகருடன் வெற்றிகரமாக இணைத்துவிட்டீர்கள்.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->