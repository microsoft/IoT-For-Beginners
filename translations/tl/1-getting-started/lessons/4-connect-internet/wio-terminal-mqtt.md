# Kontrolin ang iyong ilaw-panggabi sa Internet - Wio Terminal

Kailangang i-code ang IoT device upang makipag-ugnayan sa *test.mosquitto.org* gamit ang MQTT upang magpadala ng mga halaga ng telemetry na may reading ng light sensor, at tumanggap ng mga utos para kontrolin ang LED.

Sa bahaging ito ng aralin, ikokonekta mo ang iyong Wio Terminal sa isang MQTT broker.

## I-install ang mga WiFi at MQTT Arduino library

Upang makipag-ugnayan sa MQTT broker, kailangan mong mag-install ng ilang Arduino library para magamit ang WiFi chip sa Wio Terminal at makipag-ugnayan sa MQTT. Kapag gumagawa para sa mga Arduino device, maaari kang gumamit ng maraming library na naglalaman ng open-source na code at nagbibigay ng iba’t ibang kakayahan. Naglalathala ang Seeed ng mga library para sa Wio Terminal na nagbibigay-daan dito na makipag-ugnayan sa pamamagitan ng WiFi. Naglathala naman ang ibang developer ng mga library para makipag-ugnayan sa mga MQTT broker, at gagamitin mo ang mga ito sa iyong device.

Ibinibigay ang mga library na ito bilang source code na maaaring awtomatikong i-import sa PlatformIO at i-compile para sa iyong device. Sa ganitong paraan, gagana ang mga Arduino library sa anumang device na sumusuporta sa Arduino framework, basta mayroon ang device ng partikular na hardware na kailangan ng library. May ilang library, gaya ng mga Seeed WiFi library, na partikular sa ilang hardware.

Maaaring i-install ang mga library sa buong system at i-compile kung kinakailangan, o i-install sa isang partikular na proyekto. Para sa gawaing ito, ii-install ang mga library sa proyekto.

✅ Maaari kang matuto pa tungkol sa pamamahala ng mga library at kung paano maghanap at mag-install ng mga library sa [dokumentasyon ng library ng PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Gawain - i-install ang mga WiFi at MQTT Arduino library

I-install ang mga Arduino library.

1. Buksan ang proyekto ng nightlight sa VS Code.

1. Idagdag ang sumusunod sa dulo ng `platformio.ini` file:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Ini-import nito ang mga Seeed WiFi library. Ang `@ <number>` syntax ay tumutukoy sa partikular na numero ng bersyon ng library.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Idagdag ang sumusunod sa `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Ini-import nito ang [PubSubClient](https://github.com/knolleary/pubsubclient), isang MQTT client para sa Arduino

## Kumonekta sa WiFi

Maaari nang ikonekta sa WiFi ang Wio Terminal.

### Gawain - kumonekta sa WiFi

Ikonekta ang Wio Terminal sa WiFi.

1. Gumawa ng bagong file sa `src` folder na pinangalanang `config.h`. Magagawa mo ito sa pamamagitan ng pagpili sa `src` folder, o sa `main.cpp` file sa loob nito, at pagpili sa button na **Bagong file** sa explorer. Lumilitaw lang ang button na ito kapag nakatapat ang cursor mo sa explorer.

    ![Ang button na bagong file](../../../../../translated_images/tl/vscode-new-file-button.182702340fe6723c.webp)

1. Idagdag ang sumusunod na code sa file na ito para tukuyin ang mga constant para sa iyong mga kredensyal sa WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Palitan ang `<SSID>` ng SSID ng iyong WiFi. Palitan ang `<PASSWORD>` ng password ng iyong WiFi.

1. Buksan ang `main.cpp` file

1. Idagdag ang sumusunod na `#include` directive sa itaas ng file:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Isinasama nito ang mga header file para sa mga library na idinagdag mo kanina, gayundin ang config header file. Kailangan ang mga header file na ito para malaman ng PlatformIO na isama ang code mula sa mga library. Kung hindi tahasang isasama ang mga header file na ito, maaaring hindi ma-compile ang ilang code at magkakaroon ka ng mga error sa compiler.

1. Idagdag ang sumusunod na code sa itaas ng `setup` function:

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

    Paulit-ulit na umiikot ang code na ito habang hindi nakakonekta sa WiFi ang device, at sinusubukang kumonekta gamit ang SSID at password mula sa config header file.

1. Tumawag sa function na ito sa ibaba ng `setup` function, pagkatapos ma-configure ang mga pin.

    ```cpp
    connectWiFi();
    ```

1. I-upload ang code na ito sa iyong device para tingnan kung gumagana ang koneksyon sa WiFi. Dapat mong makita ito sa serial monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Kumonekta sa MQTT

Kapag nakakonekta na sa WiFi ang Wio Terminal, maaari na itong kumonekta sa MQTT broker.

### Gawain - kumonekta sa MQTT

Kumonekta sa MQTT broker.

1. Idagdag ang sumusunod na code sa ibaba ng `config.h` file para tukuyin ang mga detalye ng koneksyon sa MQTT broker:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Palitan ang `<ID>` ng natatanging ID na gagamiting pangalan ng client ng device na ito, at sa susunod ay para sa mga topic na ipa-publish at susubaybayan ng device na ito. Ang *test.mosquitto.org* broker ay pampubliko at ginagamit ng maraming tao, kabilang ang ibang mag-aaral na gumagawa ng gawaing ito. Tinitiyak ng paggamit ng natatanging pangalan para sa MQTT client at mga topic na hindi magkakabanggaan ang code mo at code ng iba. Kakailanganin mo rin ang ID na ito kapag ginagawa mo na ang server code sa bandang huli ng gawaing ito.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Buksan ang `main.cpp` file, at idagdag ang sumusunod na code sa ibaba ng `connectWiFi` function at sa itaas ng `setup` function:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Lumilikha ang code na ito ng WiFi client gamit ang mga WiFI library ng Wio Terminal, at ginagamit ito upang gumawa ng MQTT client.

1. Sa ibaba ng code na ito, idagdag ang sumusunod:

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

    Sinusuri ng function na ito ang koneksyon sa MQTT broker at muling kumokonekta kung hindi ito nakakonekta. Patuloy itong umiikot habang hindi nakakonekta at sinusubukang kumonekta gamit ang natatanging pangalan ng client na tinukoy sa config header file.

    If the connection fails, it retries after 5 seconds.

1. Idagdag ang sumusunod na code sa ibaba ng `reconnectMQTTClient` function:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Itinatakda ng code na ito ang MQTT broker para sa client, at inihahanda rin ang callback na gagamitin kapag may natanggap na mensahe. Pagkatapos, sinusubukan nitong kumonekta sa broker.

1. Tawagin ang `createMQTTClient` function sa `setup` function pagkatapos makakonekta sa WiFi.

1. Palitan ang buong `loop` function ng sumusunod:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Nagsisimula ang code na ito sa muling pagkonekta sa MQTT broker. Madaling maputol ang mga koneksyong ito, kaya mainam na regular na tingnan kung nakakonekta pa at muling kumonekta kung kinakailangan. Pagkatapos, tinatawag nito ang `loop` method sa MQTT client upang iproseso ang anumang mensaheng dumarating sa sinusubaybayang topic. Iisa lang ang thread ng app na ito, kaya hindi makatatanggap ng mga mensahe sa background thread. Samakatuwid, kailangang maglaan ng oras sa pangunahing thread para iproseso ang anumang mensaheng naghihintay sa koneksyon sa network.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. I-upload ang code sa iyong Wio Terminal, at gamitin ang Serial Monitor para makita ang pagkonekta ng device sa WiFi at MQTT.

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

> 💁 Makikita mo ang code na ito sa [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) folder.

😀 Matagumpay mong naikonekta ang iyong device sa isang MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->