# Dhibiti taa yako ya usiku kupitia Intaneti - Wio Terminal

Kifaa cha IoT kinahitaji kupangwa ili kiwasiliane na *test.mosquitto.org* kwa kutumia MQTT kutuma thamani za telemetry zenye usomaji wa kihisi cha mwanga, na kupokea amri za kudhibiti LED.

Katika sehemu hii ya somo, utaunganisha Wio Terminal yako na wakala wa MQTT.

## Sakinisha maktaba za WiFi na MQTT za Arduino

Ili kuwasiliana na wakala wa MQTT, unahitaji kusakinisha baadhi ya maktaba za Arduino ili kutumia chipu ya WiFi katika Wio Terminal na kuwasiliana kupitia MQTT. Unapotengeneza programu za vifaa vya Arduino, unaweza kutumia maktaba mbalimbali zenye msimbo huria na zinazotekeleza uwezo mwingi. Seeed huchapisha maktaba za Wio Terminal zinazoiwezesha kuwasiliana kupitia WiFi. Wasanidi programu wengine wamechapisha maktaba za kuwasiliana na mawakala wa MQTT, na utazitumia pamoja na kifaa chako.

Maktaba hizi hutolewa kama msimbo chanzo unaoweza kuingizwa kiotomatiki katika PlatformIO na kukompailiwa kwa ajili ya kifaa chako. Kwa njia hii, maktaba za Arduino zitafanya kazi kwenye kifaa chochote kinachoauni mfumo wa Arduino, mradi tu kifaa hicho kiwe na maunzi mahususi yanayohitajika na maktaba husika. Baadhi ya maktaba, kama vile maktaba za Seeed WiFi, zimeundwa kwa ajili ya maunzi fulani pekee.

Maktaba zinaweza kusakinishwa kimataifa na kukompailiwa inapohitajika, au kusakinishwa kwenye mradi mahususi. Kwa kazi hii, maktaba zitasakinishwa kwenye mradi.

✅ Unaweza kujifunza zaidi kuhusu usimamizi wa maktaba na jinsi ya kupata na kusakinisha maktaba katika [hati za maktaba za PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Kazi - sakinisha maktaba za WiFi na MQTT za Arduino

Sakinisha maktaba za Arduino.

1. Fungua mradi wa nightlight katika VS Code.

1. Ongeza yafuatayo mwishoni mwa `platformio.ini` faili:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Hii huingiza maktaba za Seeed WiFi. Sintaksia ya `@ <number>` hurejelea nambari mahususi ya toleo la maktaba.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Ongeza yafuatayo kwenye `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Hii huingiza [PubSubClient](https://github.com/knolleary/pubsubclient), mteja wa MQTT wa Arduino

## Unganisha kwenye WiFi

Sasa Wio Terminal inaweza kuunganishwa kwenye WiFi.

### Kazi - unganisha kwenye WiFi

Unganisha Wio Terminal kwenye WiFi.

1. Unda faili jipya katika folda ya `src` linaloitwa `config.h`. Unaweza kufanya hivyo kwa kuchagua folda ya `src` , au `main.cpp` faili iliyo ndani yake, kisha uchague kitufe cha **Faili mpya** kutoka kwenye kichunguzi. Kitufe hiki huonekana tu kishale chako kinapokuwa juu ya kichunguzi.

    ![Kitufe cha faili mpya](../../../../../translated_images/sw/vscode-new-file-button.182702340fe6723c.webp)

1. Ongeza msimbo ufuatao kwenye faili hili ili kufafanua thamani zisizobadilika za vitambulisho vyako vya WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Badilisha `<SSID>` kwa SSID ya WiFi yako. Badilisha `<PASSWORD>` kwa nenosiri lako la WiFi.

1. Fungua faili ya `main.cpp` .

1. Ongeza maagizo yafuatayo `#include` mwanzoni mwa faili:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Hii hujumuisha faili za vichwa vya maktaba ulizoongeza awali, pamoja na faili ya kichwa cha usanidi. Faili hizi za vichwa zinahitajika ili PlatformIO ijue kuleta msimbo kutoka kwenye maktaba. Bila kujumuisha faili hizi za vichwa waziwazi, baadhi ya msimbo hautakompailiwa na utapata hitilafu za kikompaili.

1. Ongeza msimbo ufuatao juu ya `setup` kitendakazi:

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

    Msimbo huu hujirudia mradi kifaa hakijaunganishwa kwenye WiFi, na hujaribu kuunganisha kwa kutumia SSID na nenosiri kutoka kwenye faili ya kichwa cha usanidi.

1. Ongeza mwito wa kitendakazi hiki mwishoni mwa `setup` kitendakazi, baada ya kusanidi pini.

    ```cpp
    connectWiFi();
    ```

1. Pakia msimbo huu kwenye kifaa chako ili kuthibitisha kuwa muunganisho wa WiFi unafanya kazi. Unapaswa kuona haya katika kifuatiliaji cha mfululizo.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Unganisha kwenye MQTT

Baada ya Wio Terminal kuunganishwa kwenye WiFi, inaweza kuunganishwa na wakala wa MQTT.

### Kazi - unganisha kwenye MQTT

Unganisha kwenye wakala wa MQTT.

1. Ongeza msimbo ufuatao mwishoni mwa faili ya `config.h` ili kufafanua maelezo ya muunganisho wa wakala wa MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Badilisha `<ID>` kwa kitambulisho cha kipekee kitakachotumika kama jina la mteja wa kifaa hiki, na baadaye kwa mada ambazo kifaa hiki huchapisha na kujisajili. Wakala wa *test.mosquitto.org* uko wazi kwa umma na hutumiwa na watu wengi, wakiwemo wanafunzi wengine wanaofanya kazi hii. Kutumia jina la kipekee la mteja wa MQTT na majina ya mada ya kipekee huhakikisha kuwa msimbo wako hautakinzana na wa mtu mwingine. Utahitaji pia kitambulisho hiki unapounda msimbo wa seva baadaye katika kazi hii.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Fungua faili ya `main.cpp` , na uongeze msimbo ufuatao chini ya kitendakazi cha `connectWiFi` na juu ya kitendakazi cha `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Msimbo huu huunda mteja wa WiFi kwa kutumia maktaba za Wio Terminal WiFi, kisha huutumia kuunda mteja wa MQTT.

1. Chini ya msimbo huu, ongeza yafuatayo:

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

    Kitendakazi hiki hukagua muunganisho wa wakala wa MQTT na kuunganisha tena ikiwa muunganisho haupo. Huendelea kujirudia muda wote ambapo hakijaunganishwa na hujaribu kuunganisha kwa kutumia jina la kipekee la mteja lililofafanuliwa kwenye faili ya kichwa cha usanidi.

    If the connection fails, it retries after 5 seconds.

1. Ongeza msimbo ufuatao chini ya kitendakazi cha `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Msimbo huu huweka wakala wa MQTT wa mteja na pia kusanidi kitendakazi cha kurudisha mwito kinachotumika ujumbe unapopokewa. Kisha hujaribu kuunganisha kwenye wakala.

1. Ita kitendakazi cha `createMQTTClient` ndani ya kitendakazi cha `setup` baada ya kuunganishwa kwenye WiFi.

1. Badilisha kitendakazi kizima cha `loop` kwa yafuatayo:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Msimbo huu huanza kwa kuunganisha tena kwenye wakala wa MQTT. Miunganisho hii inaweza kukatika kwa urahisi, kwa hivyo ni vizuri kuikagua mara kwa mara na kuunganisha tena inapohitajika. Kisha huita `loop` mbinu kwenye mteja wa MQTT ili kuchakata ujumbe wowote unaoingia kwenye mada aliyojisajili. Programu hii hutumia uzi mmoja, kwa hiyo ujumbe hauwezi kupokewa kwenye uzi wa usuli; hivyo, muda kwenye uzi mkuu unahitaji kutengwa kwa ajili ya kuchakata ujumbe wowote unaosubiri kwenye muunganisho wa mtandao.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Pakia msimbo kwenye Wio Terminal yako, kisha utumie Kifuatiliaji cha Mfululizo kuona kifaa kikijiunganisha kwenye WiFi na MQTT.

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

> 💁 Unaweza kupata msimbo huu katika folda ya [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Umefanikiwa kuunganisha kifaa chako kwenye wakala wa MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->