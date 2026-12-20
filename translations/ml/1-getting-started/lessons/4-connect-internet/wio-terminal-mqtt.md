# ഇന്റർനെറ്റിലൂടെ നിങ്ങളുടെ നൈറ്റ്‌ലൈറ്റ് നിയന്ത്രിക്കുക - Wio Terminal

ആശയവിനിമയം നടത്തുന്നതിനായി IoT ഉപകരണത്തിൽ കോഡ് എഴുതണം *test.mosquitto.org* ലൈറ്റ് സെൻസറിന്റെ റീഡിംഗ് ഉൾപ്പെടുന്ന ടെലിമെട്രി മൂല്യങ്ങൾ അയയ്ക്കാനും LED നിയന്ത്രിക്കാനുള്ള കമാൻഡുകൾ സ്വീകരിക്കാനും MQTT ഉപയോഗിച്ച്.

ഈ പാഠഭാഗത്തിൽ, നിങ്ങളുടെ Wio Terminal ഒരു MQTT ബ്രോക്കറുമായി ബന്ധിപ്പിക്കും.

## WiFi, MQTT Arduino ലൈബ്രറികൾ ഇൻസ്റ്റാൾ ചെയ്യുക

MQTT ബ്രോക്കറുമായി ആശയവിനിമയം നടത്താൻ, Wio Terminal-ലെ WiFi ചിപ്പ് ഉപയോഗിക്കാനും MQTT-യുമായി ആശയവിനിമയം നടത്താനും ചില Arduino ലൈബ്രറികൾ ഇൻസ്റ്റാൾ ചെയ്യണം. Arduino ഉപകരണങ്ങൾക്കായി വികസിപ്പിക്കുമ്പോൾ, ഓപ്പൺ സോഴ്‌സ് കോഡ് ഉൾക്കൊള്ളുന്നതും വിപുലമായ കഴിവുകൾ നടപ്പിലാക്കുന്നതുമായ നിരവധി ലൈബ്രറികൾ ഉപയോഗിക്കാം. WiFi വഴി ആശയവിനിമയം നടത്താൻ Wio Terminal-നെ അനുവദിക്കുന്ന ലൈബ്രറികൾ Seeed പ്രസിദ്ധീകരിക്കുന്നു. MQTT ബ്രോക്കറുകളുമായി ആശയവിനിമയം നടത്താനുള്ള ലൈബ്രറികൾ മറ്റ് ഡെവലപ്പർമാരും പ്രസിദ്ധീകരിച്ചിട്ടുണ്ട്; നിങ്ങളുടെ ഉപകരണത്തിൽ ഇവയാണ് ഉപയോഗിക്കുക.

ഈ ലൈബ്രറികൾ PlatformIO-യിലേക്ക് സ്വയമേവ ഇറക്കുമതി ചെയ്ത് നിങ്ങളുടെ ഉപകരണത്തിനായി കംപൈൽ ചെയ്യാവുന്ന സോഴ്‌സ് കോഡായാണ് നൽകുന്നത്. അതിനാൽ, ലൈബ്രറിക്ക് ആവശ്യമായ പ്രത്യേക ഹാർഡ്‌വെയർ ഉപകരണത്തിലുണ്ടെങ്കിൽ, Arduino ഫ്രെയിംവർക്ക് പിന്തുണയ്ക്കുന്ന ഏത് ഉപകരണത്തിലും Arduino ലൈബ്രറികൾ പ്രവർത്തിക്കും. Seeed WiFi ലൈബ്രറികൾ പോലുള്ള ചില ലൈബ്രറികൾ നിർദ്ദിഷ്ട ഹാർഡ്‌വെയറിന് മാത്രമുള്ളതാണ്.

ലൈബ്രറികൾ ആഗോളമായി ഇൻസ്റ്റാൾ ചെയ്ത് ആവശ്യമായപ്പോൾ കംപൈൽ ചെയ്യാം, അല്ലെങ്കിൽ ഒരു നിർദ്ദിഷ്ട പ്രോജക്റ്റിലേക്ക് ഇൻസ്റ്റാൾ ചെയ്യാം. ഈ അസൈൻമെന്റിനായി, ലൈബ്രറികൾ പ്രോജക്റ്റിലേക്ക് ഇൻസ്റ്റാൾ ചെയ്യും.

✅ ലൈബ്രറികൾ കൈകാര്യം ചെയ്യുന്നതിനെക്കുറിച്ചും അവ എങ്ങനെ കണ്ടെത്തി ഇൻസ്റ്റാൾ ചെയ്യാമെന്നതിനെക്കുറിച്ചും കൂടുതൽ അറിയാൻ [PlatformIO ലൈബ്രറി ഡോക്യുമെന്റേഷൻ](https://docs.platformio.org/en/latest/librarymanager/index.html).

### ടാസ്‌ക് - WiFi, MQTT Arduino ലൈബ്രറികൾ ഇൻസ്റ്റാൾ ചെയ്യുക

Arduino ലൈബ്രറികൾ ഇൻസ്റ്റാൾ ചെയ്യുക.

1. VS Code-ൽ നൈറ്റ്‌ലൈറ്റ് പ്രോജക്റ്റ് തുറക്കുക.

1. ഇതിന്റെ അവസാനത്തിൽ താഴെ കൊടുത്തിരിക്കുന്നത് ചേർക്കുക `platformio.ini` ഫയൽ:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    ഇത് Seeed WiFi ലൈബ്രറികൾ ഇറക്കുമതി ചെയ്യുന്നു. ഇവിടെ കാണുന്ന `@ <number>` സിന്റാക്സ് ലൈബ്രറിയുടെ ഒരു നിർദ്ദിഷ്ട പതിപ്പ് നമ്പറിനെ സൂചിപ്പിക്കുന്നു.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. താഴെ കൊടുത്തിരിക്കുന്നത് ചേർക്കുക `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    ഇത് ഇറക്കുമതി ചെയ്യുന്നത് [PubSubClient](https://github.com/knolleary/pubsubclient), Arduino MQTT ക്ലയന്റാണ്

## WiFi-യിലേക്ക് കണക്റ്റുചെയ്യുക

ഇപ്പോൾ Wio Terminal WiFi-യിലേക്ക് കണക്റ്റുചെയ്യാം.

### ടാസ്‌ക് - WiFi-യിലേക്ക് കണക്റ്റുചെയ്യുക

Wio Terminal WiFi-യിലേക്ക് കണക്റ്റുചെയ്യുക.

1. ഇതിൽ ഒരു പുതിയ ഫയൽ സൃഷ്ടിക്കുക `src` ഫോൾഡറിന് പേരിടുക `config.h`. തിരഞ്ഞെടുക്കുന്നതിലൂടെ ഇത് ചെയ്യാം `src` ഫോൾഡർ, അല്ലെങ്കിൽ അതിനുള്ളിലെ `main.cpp` ഫയൽ, തുടർന്ന് എക്സ്പ്ലോററിൽ നിന്ന് **പുതിയ ഫയൽ** ബട്ടൺ തിരഞ്ഞെടുക്കുക. എക്സ്പ്ലോററിന് മുകളിലൂടെ കഴ്സർ നീക്കുമ്പോൾ മാത്രമേ ഈ ബട്ടൺ കാണൂ.

    ![പുതിയ ഫയൽ ബട്ടൺ](../../../../../translated_images/ml/vscode-new-file-button.182702340fe6723c.webp)

1. നിങ്ങളുടെ WiFi ക്രെഡൻഷ്യലുകൾക്കായുള്ള സ്ഥിരാങ്കങ്ങൾ നിർവചിക്കാൻ ഈ ഫയലിൽ താഴെ കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    ഇത് മാറ്റി `<SSID>` നിങ്ങളുടെ WiFi-യുടെ SSID നൽകുക. ഇത് മാറ്റി `<PASSWORD>` നിങ്ങളുടെ WiFi പാസ്‌വേഡ് നൽകുക.

1. തുറക്കുക `main.cpp` ഫയൽ

1. താഴെ കൊടുത്തിരിക്കുന്ന `#include` ഡയറക്റ്റീവുകൾ ഫയലിന്റെ മുകളിൽ ചേർക്കുക:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    നിങ്ങൾ മുമ്പ് ചേർത്ത ലൈബ്രറികൾക്കായുള്ള ഹെഡർ ഫയലുകളും കോൺഫിഗറേഷൻ ഹെഡർ ഫയലും ഇതിൽ ഉൾപ്പെടുന്നു. ലൈബ്രറികളിലെ കോഡ് ഉൾപ്പെടുത്താൻ PlatformIO-യോട് പറയുന്നതിന് ഈ ഹെഡർ ഫയലുകൾ ആവശ്യമാണ്. ഈ ഹെഡർ ഫയലുകൾ വ്യക്തമായി ഉൾപ്പെടുത്തിയില്ലെങ്കിൽ, ചില കോഡ് കംപൈൽ ചെയ്യപ്പെടാതെ കംപൈലർ പിശകുകൾ ഉണ്ടാകും.

1. താഴെ കൊടുത്തിരിക്കുന്ന കോഡ് ഇതിന് മുകളിൽ ചേർക്കുക `setup` ഫംഗ്ഷൻ:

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

    ഉപകരണം WiFi-യിലേക്ക് കണക്റ്റുചെയ്യാത്തിടത്തോളം ഈ കോഡ് ലൂപ്പ് ചെയ്യുകയും കോൺഫിഗറേഷൻ ഹെഡർ ഫയലിലെ SSID-യും പാസ്‌വേഡും ഉപയോഗിച്ച് കണക്റ്റുചെയ്യാൻ ശ്രമിക്കുകയും ചെയ്യുന്നു.

1. ഈ ഫംഗ്ഷനിലേക്കുള്ള ഒരു കോൾ ഇതിന്റെ ഏറ്റവും താഴെ ചേർക്കുക `setup` ഫംഗ്ഷൻ, പിന്നുകൾ കോൺഫിഗർ ചെയ്തതിനുശേഷം.

    ```cpp
    connectWiFi();
    ```

1. WiFi കണക്ഷൻ പ്രവർത്തിക്കുന്നുണ്ടോയെന്ന് പരിശോധിക്കാൻ ഈ കോഡ് നിങ്ങളുടെ ഉപകരണത്തിലേക്ക് അപ്‌ലോഡ് ചെയ്യുക. സീരിയൽ മോണിറ്ററിൽ ഇത് കാണാം.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT-യിലേക്ക് കണക്റ്റുചെയ്യുക

Wio Terminal WiFi-യിലേക്ക് കണക്റ്റുചെയ്തുകഴിഞ്ഞാൽ, അതിന് MQTT ബ്രോക്കറിലേക്ക് കണക്റ്റുചെയ്യാം.

### ടാസ്‌ക് - MQTT-യിലേക്ക് കണക്റ്റുചെയ്യുക

MQTT ബ്രോക്കറിലേക്ക് കണക്റ്റുചെയ്യുക.

1. താഴെ കൊടുത്തിരിക്കുന്ന കോഡ് ഇതിന്റെ ഏറ്റവും താഴെ ചേർക്കുക `config.h` MQTT ബ്രോക്കറിനായുള്ള കണക്ഷൻ വിശദാംശങ്ങൾ നിർവചിക്കാൻ ഫയൽ:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    ഇത് മാറ്റി `<ID>` ഈ ഉപകരണ ക്ലയന്റിന്റെ പേരായും പിന്നീട് ഈ ഉപകരണം പ്രസിദ്ധീകരിക്കുകയും സബ്‌സ്‌ക്രൈബ് ചെയ്യുകയും ചെയ്യുന്ന ടോപ്പിക്കുകൾക്കായും ഉപയോഗിക്കുന്ന ഒരു സവിശേഷ ID നൽകുക. ഇതിനുള്ള *test.mosquitto.org* ബ്രോക്കർ പൊതുവായി ലഭ്യമാണ്; ഈ അസൈൻമെന്റിൽ പ്രവർത്തിക്കുന്ന മറ്റ് വിദ്യാർത്ഥികൾ ഉൾപ്പെടെ നിരവധി പേർ ഇത് ഉപയോഗിക്കുന്നു. സവിശേഷമായ MQTT ക്ലയന്റ് പേരും ടോപ്പിക്ക് പേരുകളും ഉപയോഗിക്കുന്നത് നിങ്ങളുടെ കോഡ് മറ്റുള്ളവരുടെ കോഡുമായി ഏറ്റുമുട്ടുന്നത് തടയും. ഈ അസൈൻമെന്റിന്റെ പിന്നീടുള്ള ഭാഗത്ത് സെർവർ കോഡ് സൃഷ്ടിക്കുമ്പോഴും ഈ ID ആവശ്യമായി വരും.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. തുറക്കുക `main.cpp` ഫയൽ, താഴെ കൊടുത്തിരിക്കുന്ന കോഡ് ഇതിന് താഴെയും `connectWiFi` ഫംഗ്ഷനും ഇതിന് മുകളിലും ചേർക്കുക `setup` ഫംഗ്ഷൻ:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    ഈ കോഡ് Wio Terminal WiFi ലൈബ്രറികൾ ഉപയോഗിച്ച് ഒരു WiFi ക്ലയന്റ് സൃഷ്ടിക്കുകയും അതുപയോഗിച്ച് ഒരു MQTT ക്ലയന്റ് സൃഷ്ടിക്കുകയും ചെയ്യുന്നു.

1. ഈ കോഡിന് താഴെ, താഴെ കൊടുത്തിരിക്കുന്നത് ചേർക്കുക:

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

    ഈ ഫംഗ്ഷൻ MQTT ബ്രോക്കറുമായുള്ള കണക്ഷൻ പരിശോധിക്കുകയും കണക്റ്റുചെയ്തിട്ടില്ലെങ്കിൽ വീണ്ടും ബന്ധിപ്പിക്കുകയും ചെയ്യുന്നു. കണക്റ്റുചെയ്യാത്തിടത്തോളം ഇത് നിരന്തരം ലൂപ്പ് ചെയ്ത് കോൺഫിഗറേഷൻ ഹെഡർ ഫയലിൽ നിർവചിച്ചിരിക്കുന്ന സവിശേഷ ക്ലയന്റ് പേര് ഉപയോഗിച്ച് കണക്റ്റുചെയ്യാൻ ശ്രമിക്കുന്നു.

    If the connection fails, it retries after 5 seconds.

1. താഴെ കൊടുത്തിരിക്കുന്ന കോഡ് ഇതിന് താഴെ ചേർക്കുക `reconnectMQTTClient` ഫംഗ്ഷൻ:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    ഈ കോഡ് ക്ലയന്റിനായി MQTT ബ്രോക്കർ സജ്ജീകരിക്കുകയും സന്ദേശം ലഭിക്കുമ്പോൾ പ്രവർത്തിക്കുന്ന callback ക്രമീകരിക്കുകയും ചെയ്യുന്നു. തുടർന്ന് ഇത് ബ്രോക്കറിലേക്ക് കണക്റ്റുചെയ്യാൻ ശ്രമിക്കുന്നു.

1. വിളിക്കുക `createMQTTClient` ഫംഗ്ഷനിലെ `setup` WiFi കണക്റ്റുചെയ്തതിനുശേഷമുള്ള ഫംഗ്ഷൻ.

1. മുഴുവൻ മാറ്റിസ്ഥാപിക്കുക `loop` ഫംഗ്ഷനുപകരം താഴെ കൊടുത്തിരിക്കുന്നത് ഉപയോഗിക്കുക:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    ഈ കോഡ് ആദ്യം MQTT ബ്രോക്കറിലേക്ക് വീണ്ടും കണക്റ്റുചെയ്യുന്നു. ഈ കണക്ഷനുകൾ എളുപ്പത്തിൽ വിച്ഛേദിക്കപ്പെടാം, അതിനാൽ പതിവായി പരിശോധിച്ച് ആവശ്യമെങ്കിൽ വീണ്ടും കണക്റ്റുചെയ്യുന്നത് നല്ലതാണ്. തുടർന്ന്, സബ്‌സ്‌ക്രൈബ് ചെയ്ത ടോപ്പിക്കിൽ വരുന്ന സന്ദേശങ്ങൾ കൈകാര്യം ചെയ്യാൻ MQTT ക്ലയന്റിലെ `loop` മെതഡ് വിളിക്കുന്നു. ഈ ആപ്പ് ഒറ്റ ത്രെഡിലാണ് പ്രവർത്തിക്കുന്നത്; അതിനാൽ പശ്ചാത്തല ത്രെഡിൽ സന്ദേശങ്ങൾ സ്വീകരിക്കാനാവില്ല. അതുകൊണ്ട്, നെറ്റ്‌വർക്ക് കണക്ഷനിൽ കാത്തിരിക്കുന്ന സന്ദേശങ്ങൾ കൈകാര്യം ചെയ്യുന്നതിനായി പ്രധാന ത്രെഡിൽ സമയം നീക്കിവെക്കണം.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. കോഡ് നിങ്ങളുടെ Wio Terminal-ലേക്ക് അപ്‌ലോഡ് ചെയ്ത്, ഉപകരണം WiFi-യിലേക്കും MQTT-യിലേക്കും കണക്റ്റുചെയ്യുന്നത് കാണാൻ Serial Monitor ഉപയോഗിക്കുക.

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

> 💁 ഈ കോഡ് കണ്ടെത്താൻ [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) ഫോൾഡർ കാണുക.

😀 നിങ്ങളുടെ ഉപകരണം ഒരു MQTT ബ്രോക്കറുമായി വിജയകരമായി കണക്റ്റുചെയ്തു.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->