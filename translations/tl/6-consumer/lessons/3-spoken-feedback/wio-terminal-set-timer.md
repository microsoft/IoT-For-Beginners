# Magtakda ng timer - Wio Terminal

Sa bahaging ito ng aralin, tatawagin mo ang iyong serverless code para maunawaan ang pananalita at magtakda ng timer sa iyong Wio Terminal batay sa mga resulta.

## Magtakda ng timer

Kailangang ipadala sa iyong serverless code ang tekstong ibinabalik ng speech-to-text call upang maproseso ito ng LUIS at maibalik ang bilang ng mga segundo para sa timer. Magagamit ang bilang ng mga segundong ito upang magtakda ng timer.

Walang likas na suporta ang mga microcontroller para sa maraming thread sa Arduino, kaya walang mga karaniwang klase ng timer gaya ng makikita mo kapag nagko-code sa Python o iba pang mas matataas na antas na wika. Sa halip, maaari kang gumamit ng mga library ng timer na sumusukat sa lumipas na oras sa `loop` function at tumatawag ng mga function kapag tapos na ang oras.

### Gawain - ipadala ang teksto sa serverless function

1. Buksan ang `smart-timer` proyekto sa VS Code kung hindi pa ito nakabukas.

1. Buksan ang `config.h` header file at idagdag ang URL ng iyong function app:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Palitan ang `<URL>` ng URL ng iyong function app na nakuha mo sa huling hakbang ng nakaraang aralin, na nakaturo sa IP address ng iyong lokal na makina kung saan tumatakbo ang function app.

1. Gumawa ng bagong file sa `src` folder na tinatawag na `language_understanding.h`. Gagamitin ito upang tumukoy ng klase na magpapadala ng nakilalang pananalita sa iyong function app para gawing segundo gamit ang LUIS.

1. Idagdag ang sumusunod sa itaas ng file na ito:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Naglalaman ito ng ilang kinakailangang header file.

1. Tumukoy ng klaseng tinatawag na `LanguageUnderstanding`, at magdeklara ng instance ng klaseng ito:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Para matawag ang iyong functions app, kailangan mong magdeklara ng WiFi client. Idagdag ang sumusunod sa `private` seksyon ng klase:

    ```cpp
    WiFiClient _client;
    ```

1. Sa `public` seksyon, magdeklara ng paraang tinatawag na `GetTimerDuration` upang matawag ang functions app:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Sa `GetTimerDuration` paraan, idagdag ang sumusunod na code upang buuin ang JSON na ipapadala sa functions app:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ginagawang JSON ng code na ito ang tekstong ipinasa sa `GetTimerDuration` paraan, gaya ng sumusunod:

    ```json
    {
        "text" : "<text>"
    }
    ```

    kung saan ang `<text>` ang tekstong ipinasa sa function.

1. Sa ibaba nito, idagdag ang sumusunod na code upang matawag ang functions app:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Gumagawa ito ng POST request sa functions app, ipinapasa ang JSON body at kinukuha ang response code.

1. Idagdag ang sumusunod na code sa ibaba nito:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Sinusuri ng code na ito ang response code. Kung 200 ang halaga nito (tagumpay), kukunin ang bilang ng mga segundo para sa timer mula sa response body. Kung hindi, magpapadala ng error sa serial monitor at itatakda sa 0 ang bilang ng mga segundo.

1. Idagdag ang sumusunod na code sa dulo ng paraang ito upang isara ang HTTP connection at ibalik ang bilang ng mga segundo:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Sa `main.cpp` file, isama ang bagong header na ito:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Sa dulo ng `processAudio` function, tawagin ang `GetTimerDuration` paraan upang makuha ang tagal ng timer:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Ginagawa ng code na ito na bilang ng mga segundo para sa timer ang tekstong mula sa pagtawag sa `SpeechToText` klase.

### Gawain - magtakda ng timer

Magagamit ang bilang ng mga segundo upang magtakda ng timer.

1. Idagdag ang sumusunod na dependency ng library sa `platformio.ini` file upang magdagdag ng library na magtatakda ng timer:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Magdagdag ng include directive para sa library na ito sa `main.cpp` file:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Sa itaas ng `processAudio` function, idagdag ang sumusunod na code:

    ```cpp
    auto timer = timer_create_default();
    ```

    Nagdedeklara ang code na ito ng timer na tinatawag na `timer`.

1. Sa ibaba nito, idagdag ang sumusunod na code:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Sa ngayon, ang `say` function na ito ay magsasalin kalaunan ng teksto tungo sa pananalita, pero sa ngayon ay isusulat lamang nito sa serial monitor ang tekstong ipinasa rito.

1. Sa ibaba ng `say` function, idagdag ang sumusunod na code:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Isa itong callback function na tatawagin kapag nag-expire ang timer. Binibigyan ito ng mensaheng sasabihin kapag nag-expire ang timer. Maaaring umulit ang mga timer, at makokontrol ito ng return value ng callback na ito — ibinabalik nito ang `false`, upang sabihin sa timer na huwag nang umulit.

1. Idagdag ang sumusunod na code sa dulo ng `processAudio` function:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Sinusuri ng code na ito ang kabuuang bilang ng mga segundo, at kung 0 ito, lalabas ito sa function call upang walang maitakdang timer. Pagkatapos, ginagawa nitong minuto at segundo ang kabuuang bilang ng mga segundo.

1. Sa ibaba ng code na ito, idagdag ang sumusunod upang gumawa ng mensaheng magsasabi kung kailan nagsimula ang timer:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Sa ibaba nito, magdagdag ng katulad na code upang gumawa ng mensaheng magsasabi kung kailan nag-expire ang timer:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Pagkatapos nito, sabihin ang mensaheng nagsasaad na nagsimula na ang timer:

    ```cpp
    say(begin_message);
    ```

1. Sa dulo ng function na ito, simulan ang timer:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Pinaandar nito ang timer. Millisecond ang yunit ng timer, kaya minumultiply sa 1,000 ang kabuuang bilang ng mga segundo upang gawing millisecond ang mga ito. Ipinapasa ang `timerExpired` function bilang callback, at ipinapasa ang `end_message` bilang argument na ipapasa sa callback. Tumatanggap lamang ng `void *` argument ang callback na ito, kaya kino-convert nang naaangkop ang string.

1. Panghuli, kailangang *mag-tick*, ang timer, at ginagawa ito sa `loop` function. Idagdag ang sumusunod na code sa dulo ng `loop` function:

    ```cpp
    timer.tick();
    ```

1. I-build ang code na ito, i-upload ito sa iyong Wio Terminal at subukan ito gamit ang serial monitor. Kapag nakita mo ang `Ready` sa serial monitor, pindutin ang C button (ang nasa kaliwa, pinakamalapit sa power switch), at magsalita. Kukunan ng 4 na segundong audio, iko-convert ito sa teksto, pagkatapos ay ipapadala sa iyong function app at magtatakda ng timer. Tiyaking lokal na tumatakbo ang iyong functions app.

    Makikita mo kung kailan magsisimula at matatapos ang timer.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Makikita mo ang code na ito sa [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) folder.

😀 Matagumpay ang iyong timer program!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->