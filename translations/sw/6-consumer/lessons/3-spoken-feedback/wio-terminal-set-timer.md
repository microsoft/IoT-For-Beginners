# Weka kipima muda - Wio Terminal

Katika sehemu hii ya somo, utaita msimbo wako usio na seva ili kuelewa matamshi, kisha utaweka kipima muda kwenye Wio Terminal yako kulingana na matokeo.

## Weka kipima muda

Maandishi yanayorejeshwa na ombi la kubadilisha matamshi kuwa maandishi yanahitaji kutumwa kwa msimbo wako usio na seva ili yashughulikiwe na LUIS, ambayo itarejesha idadi ya sekunde za kipima muda. Idadi hii ya sekunde inaweza kutumiwa kuweka kipima muda.

Vidhibiti vidogo havina usaidizi wa ndani wa nyuzi nyingi katika Arduino, kwa hiyo hakuna madarasa ya kawaida ya vipima muda kama yale unayoweza kupata unapopanga kwa kutumia Python au lugha nyingine za kiwango cha juu. Badala yake, unaweza kutumia maktaba za vipima muda zinazofanya kazi kwa kupima muda uliopita katika `loop` kazi, na kuita kazi muda unapoisha.

### Kazi - tuma maandishi kwenye kazi isiyo na seva

1. Fungua `smart-timer` mradi katika VS Code ikiwa bado haujaufungua.

1. Fungua `config.h` faili ya kichwa na uongeze URL ya programu yako ya Function:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Badilisha `<URL>` kwa URL ya programu yako ya Function uliyopata katika hatua ya mwisho ya somo lililopita, ukielekeza kwenye anwani ya IP ya mashine yako ya ndani inayoendesha programu ya Function.

1. Unda faili mpya katika folda ya `src` inayoitwa `language_understanding.h`. Faili hii itatumika kufafanua darasa la kutuma matamshi yaliyotambuliwa kwenye programu yako ya Function ili yabadilishwe kuwa sekunde kwa kutumia LUIS.

1. Ongeza yafuatayo juu ya faili hii:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Hii inajumuisha baadhi ya faili za kichwa zinazohitajika.

1. Fafanua darasa linaloitwa `LanguageUnderstanding`, na utangaze mfano wa darasa hili:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Ili kuita programu yako ya Function, unahitaji kutangaza kiteja cha WiFi. Ongeza yafuatayo kwenye sehemu ya `private` ya darasa:

    ```cpp
    WiFiClient _client;
    ```

1. Katika sehemu ya `public` , tangaza mbinu inayoitwa `GetTimerDuration` ya kuita programu ya Function:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Katika mbinu ya `GetTimerDuration` , ongeza msimbo ufuatao ili kuunda JSON itakayotumwa kwenye programu ya Function:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Hii inabadilisha maandishi yaliyopitishwa kwenye mbinu ya `GetTimerDuration` kuwa JSON ifuatayo:

    ```json
    {
        "text" : "<text>"
    }
    ```

    ambapo `<text>` ni maandishi yaliyopitishwa kwenye kazi.

1. Chini ya haya, ongeza msimbo ufuatao ili kuita programu ya Function:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Hii hutuma ombi la POST kwenye programu ya Function, ikipitisha mwili wa JSON na kupata msimbo wa jibu.

1. Ongeza msimbo ufuatao chini ya haya:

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

    Msimbo huu hukagua msimbo wa jibu. Ikiwa ni 200 (mafanikio), basi idadi ya sekunde za kipima muda hupatikana kutoka kwenye mwili wa jibu. Vinginevyo, hitilafu hutumwa kwenye kifuatiliaji cha mfululizo na idadi ya sekunde huwekwa kuwa 0.

1. Ongeza msimbo ufuatao mwishoni mwa mbinu hii ili kufunga muunganisho wa HTTP na kurejesha idadi ya sekunde:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Katika faili ya `main.cpp` , jumuisha kichwa hiki kipya:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Mwishoni mwa kazi ya `processAudio` , ita mbinu ya `GetTimerDuration` kupata muda wa kipima muda:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Hii hubadilisha maandishi kutoka kwenye ombi la `SpeechToText` kuwa idadi ya sekunde za kipima muda.

### Kazi - weka kipima muda

Idadi ya sekunde inaweza kutumiwa kuweka kipima muda.

1. Ongeza tegemezi lifuatalo la maktaba kwenye faili ya `platformio.ini` ili kuongeza maktaba ya kuweka kipima muda:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Ongeza agizo la include la maktaba hii kwenye faili ya `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Juu ya kazi ya `processAudio` , ongeza msimbo ufuatao:

    ```cpp
    auto timer = timer_create_default();
    ```

    Msimbo huu hutangaza kipima muda kinachoitwa `timer`.

1. Chini ya haya, ongeza msimbo ufuatao:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Kazi hii ya `say` hatimaye itabadilisha maandishi kuwa matamshi, lakini kwa sasa itaandika tu maandishi yaliyopitishwa kwenye kifuatiliaji cha mfululizo.

1. Chini ya kazi ya `say` , ongeza msimbo ufuatao:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Hii ni kazi ya kurudisha wito ambayo itaitwa kipima muda kinapoisha. Inapitishwa ujumbe wa kusema kipima muda kinapoisha. Vipima muda vinaweza kurudiwa, na hili linaweza kudhibitiwa kwa thamani ya kurudisha ya kazi hii ya kurudisha wito - inarejesha `false`, ili kukiarifu kipima muda kisifanye kazi tena.

1. Ongeza msimbo ufuatao mwishoni mwa kazi ya `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Msimbo huu hukagua jumla ya sekunde, na ikiwa ni 0, hurudi kutoka kwenye mwito wa kazi ili vipima muda visiwekwe. Kisha hubadilisha jumla ya sekunde kuwa dakika na sekunde.

1. Chini ya msimbo huu, ongeza yafuatayo ili kuunda ujumbe wa kusema kipima muda kimeanzishwa:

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

1. Chini ya haya, ongeza msimbo unaofanana ili kuunda ujumbe wa kusema kipima muda kimeisha:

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

1. Baada ya haya, sema ujumbe wa kipima muda kuanza:

    ```cpp
    say(begin_message);
    ```

1. Mwishoni mwa kazi hii, anzisha kipima muda:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Hii huwasha kipima muda. Kipima muda huwekwa kwa kutumia milisekunde, kwa hiyo jumla ya sekunde huzidishwa kwa 1,000 ili zibadilishwe kuwa milisekunde. Kazi ya `timerExpired` hupitishwa kama kazi ya kurudisha wito, na `end_message` hupitishwa kama hoja ya kupitisha kwenye kazi ya kurudisha wito. Kazi hii ya kurudisha wito huchukua hoja `void *` pekee, kwa hiyo mfuatano wa herufi hubadilishwa ipasavyo.

1. Hatimaye, kipima muda kinahitaji *kupiga tiki*, na hili hufanywa katika kazi ya `loop` . Ongeza msimbo ufuatao mwishoni mwa kazi ya `loop` :

    ```cpp
    timer.tick();
    ```

1. Jenga msimbo huu, pakia kwenye Wio Terminal yako na ujaribu kupitia kifuatiliaji cha mfululizo. Ukiona `Ready` kwenye kifuatiliaji cha mfululizo, bonyeza kitufe cha C (kile kilicho upande wa kushoto, karibu zaidi na swichi ya kuwasha/kuzima), kisha zungumza. Sauti ya sekunde 4 itanasa, itabadilishwa kuwa maandishi, kisha itatumwa kwenye programu yako ya Function, na kipima muda kitawekwa. Hakikisha programu yako ya Function inaendeshwa ndani ya mashine yako.

    Utaona kipima muda kinapoanza na kinapoisha.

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

> 💁 Unaweza kupata msimbo huu katika folda ya [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Programu yako ya kipima muda imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->