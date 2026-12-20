# ഒരു ടൈമർ സജ്ജമാക്കുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, സംഭാഷണം മനസ്സിലാക്കാൻ നിങ്ങളുടെ സെർവർലെസ് കോഡ് വിളിക്കുകയും ഫലങ്ങളെ അടിസ്ഥാനമാക്കി നിങ്ങളുടെ Wio Terminal-ൽ ഒരു ടൈമർ സജ്ജമാക്കുകയും ചെയ്യും.

## ഒരു ടൈമർ സജ്ജമാക്കുക

സ്പീച്ച്-ടു-ടെക്സ്റ്റ് കോൾ വഴി തിരികെ ലഭിക്കുന്ന ടെക്സ്റ്റ്, LUIS ഉപയോഗിച്ച് പ്രോസസ് ചെയ്ത് ടൈമറിനുള്ള സെക്കൻഡുകളുടെ എണ്ണം തിരികെ ലഭിക്കാൻ നിങ്ങളുടെ സെർവർലെസ് കോഡിലേക്ക് അയയ്ക്കണം. ഈ സെക്കൻഡുകളുടെ എണ്ണം ടൈമർ സജ്ജമാക്കാൻ ഉപയോഗിക്കാം.

Arduino-യിൽ മൈക്രോകൺട്രോളറുകൾക്ക് ഒന്നിലധികം ത്രെഡുകൾക്കുള്ള പിന്തുണ സ്വാഭാവികമായി ഇല്ലാത്തതിനാൽ, Python-ലോ മറ്റ് ഉയർന്നതല ഭാഷകളിലോ കോഡ് ചെയ്യുമ്പോൾ കാണാവുന്നതുപോലുള്ള സാധാരണ ടൈമർ ക്ലാസുകൾ ഇല്ല. പകരം, കഴിഞ്ഞ സമയം അളക്കുകയും `loop` ഫംഗ്ഷനിൽ സമയം കഴിയുമ്പോൾ ഫംഗ്ഷനുകൾ വിളിക്കുകയും ചെയ്യുന്ന ടൈമർ ലൈബ്രറികൾ നിങ്ങൾക്ക് ഉപയോഗിക്കാം.

### ചുമതല - ടെക്സ്റ്റ് സെർവർലെസ് ഫംഗ്ഷനിലേക്ക് അയയ്ക്കുക

1. ഇത് തുറക്കുക `smart-timer` ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ VS Code-ൽ പ്രോജക്റ്റ്.

1. ഇത് തുറക്കുക `config.h` ഹെഡർ ഫയൽ തുറന്ന് നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പിന്റെ URL ചേർക്കുക:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    ഇതിനു പകരം `<URL>` കഴിഞ്ഞ പാഠത്തിലെ അവസാന ഘട്ടത്തിൽ ലഭിച്ച നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പിന്റെ URL നൽകുക. ഫംഗ്ഷൻ ആപ്പ് പ്രവർത്തിക്കുന്ന നിങ്ങളുടെ പ്രാദേശിക മെഷീന്റെ IP വിലാസത്തിലേക്കാണ് ഇത് ചൂണ്ടിക്കാണിക്കേണ്ടത്.

1. ഇതിൽ ഒരു പുതിയ ഫയൽ സൃഷ്ടിക്കുക `src` ഫോൾഡറിന് `language_understanding.h`. LUIS ഉപയോഗിച്ച് തിരിച്ചറിഞ്ഞ സംഭാഷണം സെക്കൻഡുകളാക്കി മാറ്റുന്നതിനായി നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പിലേക്ക് അയയ്ക്കുന്ന ഒരു ക്ലാസ് നിർവചിക്കാൻ ഇത് ഉപയോഗിക്കും.

1. ഈ ഫയലിന്റെ മുകളിൽ താഴെ പറയുന്നവ ചേർക്കുക:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    ഇത് ആവശ്യമായ ചില ഹെഡർ ഫയലുകൾ ഉൾപ്പെടുത്തുന്നു.

1. എന്ന് പേരുള്ള ഒരു ക്ലാസ് നിർവചിച്ച് `LanguageUnderstanding`ഈ ക്ലാസിന്റെ ഒരു ഇൻസ്റ്റൻസ് പ്രഖ്യാപിക്കുക:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പ് വിളിക്കാൻ, ഒരു WiFi ക്ലയന്റ് പ്രഖ്യാപിക്കണം. താഴെ പറയുന്നവ `private` ക്ലാസിന്റെ വിഭാഗത്തിലേക്ക് ചേർക്കുക:

    ```cpp
    WiFiClient _client;
    ```

1. വിഭാഗത്തിൽ `public` എന്ന് പേരുള്ള ഒരു മെത്തഡ് പ്രഖ്യാപിക്കുക `GetTimerDuration` ഫംഗ്ഷൻ ആപ്പ് വിളിക്കാൻ:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. മെത്തഡിൽ `GetTimerDuration` ഫംഗ്ഷൻ ആപ്പിലേക്ക് അയയ്ക്കാനുള്ള JSON നിർമ്മിക്കാൻ താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ഇത് `GetTimerDuration` മെത്തഡിലേക്ക് കൈമാറിയ ടെക്സ്റ്റിനെ താഴെ പറയുന്ന JSON ആയി മാറ്റുന്നു:

    ```json
    {
        "text" : "<text>"
    }
    ```

    ഇവിടെ `<text>` ഫംഗ്ഷനിലേക്ക് കൈമാറിയ ടെക്സ്റ്റാണ്.

1. ഇതിന് താഴെ, ഫംഗ്ഷൻ ആപ്പ് കോൾ ചെയ്യാൻ താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ഇത് ഫംഗ്ഷൻ ആപ്പിലേക്ക് POST അഭ്യർത്ഥന അയയ്ക്കുന്നു; JSON ബോഡി കൈമാറുകയും പ്രതികരണ കോഡ് ലഭിക്കുകയും ചെയ്യുന്നു.

1. ഇതിന് താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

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

    ഈ കോഡ് പ്രതികരണ കോഡ് പരിശോധിക്കുന്നു. അത് 200 ആണെങ്കിൽ (വിജയം), പ്രതികരണ ബോഡിയിൽ നിന്ന് സമയത്തിനുള്ള സെക്കൻഡുകളുടെ എണ്ണം വീണ്ടെടുക്കുന്നു. അല്ലെങ്കിൽ, സീരിയൽ മോണിറ്ററിലേക്ക് പിശക് അയയ്ക്കുകയും സെക്കൻഡുകളുടെ എണ്ണം 0 ആയി സജ്ജമാക്കുകയും ചെയ്യും.

1. HTTP കണക്ഷൻ അടച്ച് സെക്കൻഡുകളുടെ എണ്ണം തിരികെ നൽകാൻ ഈ മെത്തഡിന്റെ അവസാനം താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. ഫയലിൽ `main.cpp` ഈ പുതിയ ഹെഡർ ഉൾപ്പെടുത്തുക:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ഫംഗ്ഷന്റെ അവസാനം `processAudio` ടൈമറിന്റെ ദൈർഘ്യം ലഭിക്കാൻ `GetTimerDuration` മെത്തഡ് വിളിക്കുക:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    ഇത് കോൾ വഴി ലഭിച്ച ടെക്സ്റ്റിനെ `SpeechToText` ക്ലാസ് ഉപയോഗിച്ച് ടൈമറിനുള്ള സെക്കൻഡുകളുടെ എണ്ണമാക്കി മാറ്റുന്നു.

### ചുമതല - ഒരു ടൈമർ സജ്ജമാക്കുക

സെക്കൻഡുകളുടെ എണ്ണം ഒരു ടൈമർ സജ്ജമാക്കാൻ ഉപയോഗിക്കാം.

1. താഴെ പറയുന്ന ലൈബ്രറി ഡിപെൻഡൻസി `platformio.ini` ഫയലിൽ ചേർത്ത് ടൈമർ സജ്ജമാക്കാനുള്ള ഒരു ലൈബ്രറി ചേർക്കുക:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. ഈ ലൈബ്രറിക്കായി ഒരു include നിർദേശം `main.cpp` ഫയലിൽ ചേർക്കുക:

    ```cpp
    #include <arduino-timer.h>
    ```

1. ഫംഗ്ഷന് മുകളിൽ `processAudio` താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    auto timer = timer_create_default();
    ```

    ഈ കോഡ് എന്ന പേരിൽ ഒരു ടൈമർ പ്രഖ്യാപിക്കുന്നു `timer`.

1. ഇതിന് താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    ഈ `say` ഫംഗ്ഷൻ ഒടുവിൽ ടെക്സ്റ്റിനെ സ്പീച്ചാക്കി മാറ്റും, എന്നാൽ ഇപ്പോൾ കൈമാറിയ ടെക്സ്റ്റ് സീരിയൽ മോണിറ്ററിലേക്ക് എഴുതുക മാത്രമേ ചെയ്യൂ.

1. ഫംഗ്ഷന് താഴെ `say` താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    ഒരു ടൈമർ കാലഹരണപ്പെടുമ്പോൾ വിളിക്കപ്പെടുന്ന കോൾബാക്ക് ഫംഗ്ഷനാണിത്. ടൈമർ കാലഹരണപ്പെടുമ്പോൾ പറയാനുള്ള ഒരു സന്ദേശം ഇതിന് കൈമാറുന്നു. ടൈമറുകൾ ആവർത്തിക്കാം; ഈ കോൾബാക്കിന്റെ റിട്ടേൺ മൂല്യം ഉപയോഗിച്ച് ഇത് നിയന്ത്രിക്കാം — ഇത് തിരികെ നൽകുന്നത് `false`, ടൈമർ വീണ്ടും പ്രവർത്തിക്കരുതെന്ന് അറിയിക്കാനാണ്.

1. ഇതിന്റെ അവസാനം താഴെ പറയുന്ന കോഡ് ചേർക്കുക `processAudio` ഫംഗ്ഷൻ:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    ഈ കോഡ് മൊത്തം സെക്കൻഡുകളുടെ എണ്ണം പരിശോധിക്കുന്നു. അത് 0 ആണെങ്കിൽ, ഫംഗ്ഷൻ കോൾ അവസാനിപ്പിച്ച് ടൈമറുകളൊന്നും സജ്ജമാക്കാതിരിക്കാൻ മടങ്ങുന്നു. തുടർന്ന് മൊത്തം സെക്കൻഡുകളുടെ എണ്ണത്തെ മിനിറ്റുകളായും സെക്കൻഡുകളായും മാറ്റുന്നു.

1. ഈ കോഡിന് താഴെ, ടൈമർ ആരംഭിക്കുമ്പോൾ പറയാനുള്ള സന്ദേശം സൃഷ്ടിക്കാൻ താഴെ പറയുന്നവ ചേർക്കുക:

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

1. ഇതിന് താഴെ, ടൈമർ കാലഹരണപ്പെടുമ്പോൾ പറയാനുള്ള സന്ദേശം സൃഷ്ടിക്കാൻ സമാനമായ കോഡ് ചേർക്കുക:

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

1. ഇതിന് ശേഷം, ടൈമർ ആരംഭിച്ചെന്ന സന്ദേശം പറയുക:

    ```cpp
    say(begin_message);
    ```

1. ഈ ഫംഗ്ഷന്റെ അവസാനം ടൈമർ ആരംഭിക്കുക:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    ഇത് ടൈമറിനെ പ്രവർത്തനക്ഷമമാക്കുന്നു. ടൈമർ മില്ലിസെക്കൻഡിലാണ് സജ്ജമാക്കുന്നത്, അതിനാൽ മൊത്തം സെക്കൻഡുകളുടെ എണ്ണത്തെ 1,000 കൊണ്ട് ഗുണിച്ച് മില്ലിസെക്കൻഡുകളാക്കി മാറ്റുന്നു. ഇതിലേക്ക് `timerExpired` ഫംഗ്ഷൻ കോൾബാക്കായി കൈമാറുന്നു; കൂടാതെ `end_message` കോൾബാക്കിലേക്ക് കൈമാറാനുള്ള ആർഗ്യുമെന്റായി നൽകുന്നു. ഈ കോൾബാക്ക് സ്വീകരിക്കുന്നത് `void *` ആർഗ്യുമെന്റുകൾ മാത്രമായതിനാൽ, സ്ട്രിംഗ് അതിനനുസരിച്ച് മാറ്റുന്നു.

1. അവസാനമായി, ടൈമർ *ടിക്ക് ചെയ്യണം*, ഇത് `loop` ഫംഗ്ഷനിലാണ് ചെയ്യുന്നത്. ഇതിന്റെ അവസാനം താഴെ പറയുന്ന കോഡ് ചേർക്കുക `loop` ഫംഗ്ഷൻ:

    ```cpp
    timer.tick();
    ```

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് നിങ്ങളുടെ Wio Terminal-ലേക്ക് അപ്‌ലോഡ് ചെയ്ത് സീരിയൽ മോണിറ്ററിലൂടെ പരീക്ഷിക്കുക. സീരിയൽ മോണിറ്ററിൽ `Ready` എന്ന് കാണുമ്പോൾ, C ബട്ടൺ അമർത്തുക (ഇടതുവശത്തുള്ളതും പവർ സ്വിച്ചിനോട് ഏറ്റവും അടുത്തതുമായ ബട്ടൺ), തുടർന്ന് സംസാരിക്കുക. 4 സെക്കൻഡ് ദൈർഘ്യമുള്ള ഓഡിയോ റെക്കോർഡ് ചെയ്ത് ടെക്സ്റ്റാക്കി മാറ്റി നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പിലേക്ക് അയയ്ക്കും; തുടർന്ന് ഒരു ടൈമർ സജ്ജമാക്കും. നിങ്ങളുടെ ഫംഗ്ഷൻ ആപ്പ് പ്രാദേശികമായി പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.

    ടൈമർ എപ്പോൾ ആരംഭിക്കുന്നുവെന്നും എപ്പോൾ അവസാനിക്കുന്നുവെന്നും നിങ്ങൾക്ക് കാണാം.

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

> 💁 ഈ കോഡ് ഇവിടെ കണ്ടെത്താം [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ ടൈമർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->