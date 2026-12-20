# టైమర్‌ను సెట్ చేయండి - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, ప్రసంగాన్ని అర్థం చేసుకోవడానికి మీ సర్వర్‌లెస్ కోడ్‌ను పిలుస్తారు. ఫలితాల ఆధారంగా మీ Wio Terminalలో టైమర్‌ను సెట్ చేస్తారు.

## టైమర్‌ను సెట్ చేయండి

ప్రసంగాన్ని వచనంగా మార్చే కాల్ నుంచి తిరిగి వచ్చిన వచనాన్ని, LUIS ద్వారా ప్రాసెస్ చేసి టైమర్‌కు అవసరమైన సెకన్ల సంఖ్యను పొందడానికి మీ సర్వర్‌లెస్ కోడ్‌కు పంపాలి. ఈ సెకన్ల సంఖ్యను టైమర్‌ను సెట్ చేయడానికి ఉపయోగించవచ్చు.

Arduinoలో మైక్రోకంట్రోలర్‌లకు బహుళ థ్రెడ్‌లకు సహజంగానే మద్దతు ఉండదు. కాబట్టి Python లేదా ఇతర ఉన్నత-స్థాయి భాషల్లో కోడ్ రాసేటప్పుడు కనిపించేలా ప్రామాణిక టైమర్ తరగతులు ఉండవు. బదులుగా, గడిచిన సమయాన్ని కొలిచే టైమర్ లైబ్రరీలను ఉపయోగించవచ్చు; అవి `loop` ఫంక్షన్‌లో, సమయం పూర్తయినప్పుడు ఫంక్షన్‌లను పిలుస్తాయి.

### పని - వచనాన్ని సర్వర్‌లెస్ ఫంక్షన్‌కు పంపడం

1. ఇప్పటికే తెరిచి లేకపోతే, VS Codeలో `smart-timer` ప్రాజెక్ట్‌ను తెరవండి.

1. ఫైల్‌ను తెరిచి `config.h` మీ ఫంక్షన్ యాప్ URLను జోడించండి:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    దీన్ని `<URL>` గత పాఠంలోని చివరి దశలో పొందిన మీ ఫంక్షన్ యాప్ URLతో భర్తీ చేయండి. ఫంక్షన్ యాప్ నడుస్తున్న మీ స్థానిక మెషీన్ IP చిరునామాను సూచించేలా URL ఉండాలి.

1. లో కొత్త ఫైల్‌ను సృష్టించి `src` ఫోల్డర్‌లో దానికి `language_understanding.h`అని పేరు పెట్టండి. గుర్తించిన ప్రసంగాన్ని LUIS ఉపయోగించి సెకన్లుగా మార్చేందుకు మీ ఫంక్షన్ యాప్‌కు పంపే తరగతిని నిర్వచించడానికి ఈ ఫైల్‌ను ఉపయోగిస్తారు.

1. ఈ ఫైల్ పైభాగంలో కింది వాటిని జోడించండి:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    ఇది అవసరమైన కొన్ని హెడర్ ఫైల్‌లను చేర్చుతుంది.

1. పేరు గల ఒక తరగతిని నిర్వచించి `LanguageUnderstanding`ఆ తరగతికి చెందిన ఒక ఇన్‌స్టెన్స్‌ను ప్రకటించండి:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. మీ ఫంక్షన్ యాప్‌ను పిలవడానికి, WiFi క్లయింట్‌ను ప్రకటించాలి. తరగతిలోని `private` విభాగానికి కింది వాటిని జోడించండి:

    ```cpp
    WiFiClient _client;
    ```

1. లోని `public` విభాగంలో, ఫంక్షన్ యాప్‌ను పిలిచే `GetTimerDuration` పేరు గల మెథడ్‌ను ప్రకటించండి:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. లోని `GetTimerDuration` మెథడ్‌లో, ఫంక్షన్ యాప్‌కు పంపాల్సిన JSONను రూపొందించడానికి కింది కోడ్‌ను జోడించండి:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ఇది `GetTimerDuration` మెథడ్‌కు పంపిన వచనాన్ని కింది JSONగా మారుస్తుంది:

    ```json
    {
        "text" : "<text>"
    }
    ```

    ఇక్కడ `<text>` అనేది ఫంక్షన్‌కు పంపిన వచనం.

1. దీని కింద, ఫంక్షన్ యాప్ కాల్‌ను చేయడానికి కింది కోడ్‌ను జోడించండి:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ఇది JSON బాడీని పంపుతూ, ప్రతిస్పందన కోడ్‌ను పొందుతూ ఫంక్షన్ యాప్‌కు POST అభ్యర్థన చేస్తుంది.

1. దీని కింద కింది కోడ్‌ను జోడించండి:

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

    ఈ కోడ్ ప్రతిస్పందన కోడ్‌ను తనిఖీ చేస్తుంది. అది 200 అయితే (విజయం)అని అర్థం; అప్పుడు ప్రతిస్పందన బాడీ నుంచి టైమర్‌కు అవసరమైన సెకన్ల సంఖ్యను పొందుతుంది. లేకపోతే, సీరియల్ మానిటర్‌కు లోప సందేశం పంపి, సెకన్ల సంఖ్యను 0గా సెట్ చేస్తుంది.

1. HTTP కనెక్షన్‌ను మూసి, సెకన్ల సంఖ్యను తిరిగి ఇవ్వడానికి ఈ మెథడ్ చివర కింది కోడ్‌ను జోడించండి:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. లోని `main.cpp` ఫైల్‌లో, ఈ కొత్త హెడర్‌ను చేర్చండి:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ఫంక్షన్ చివరలో `processAudio` మెథడ్‌ను పిలిచి `GetTimerDuration` టైమర్ వ్యవధిని పొందండి:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    ఇది కాల్ నుంచి వచ్చిన వచనాన్ని `SpeechToText` తరగతికి పంపి, టైమర్‌కు అవసరమైన సెకన్ల సంఖ్యగా మారుస్తుంది.

### పని - టైమర్‌ను సెట్ చేయడం

టైమర్‌ను సెట్ చేయడానికి సెకన్ల సంఖ్యను ఉపయోగించవచ్చు.

1. టైమర్‌ను సెట్ చేసే లైబ్రరీని జోడించడానికి, కింది లైబ్రరీ డిపెండెన్సీని `platformio.ini` ఫైల్‌కు జోడించండి:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. ఈ లైబ్రరీకి సంబంధించిన include డైరెక్టివ్‌ను `main.cpp` ఫైల్‌లో చేర్చండి:

    ```cpp
    #include <arduino-timer.h>
    ```

1. ఫంక్షన్‌కు పైన `processAudio` కింది కోడ్‌ను జోడించండి:

    ```cpp
    auto timer = timer_create_default();
    ```

    ఈ కోడ్ `timer`.

1. అనే టైమర్‌ను ప్రకటిస్తుంది.

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    దీని కింద, కింది కోడ్‌ను జోడించండి: `say` ఈ

1. ఫంక్షన్ చివరకు వచనాన్ని ప్రసంగంగా మారుస్తుంది. అయితే ప్రస్తుతానికి, పంపిన వచనాన్ని సీరియల్ మానిటర్‌లో రాస్తుంది. `say` ఫంక్షన్‌కు కింద, కింది కోడ్‌ను జోడించండి:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    టైమర్ గడువు ముగిసినప్పుడు పిలిచే callback ఫంక్షన్ ఇది. టైమర్ గడువు ముగిసినప్పుడు చెప్పాల్సిన సందేశం దీనికి పంపబడుతుంది. టైమర్‌లు మళ్లీ మళ్లీ పనిచేయవచ్చు; ఈ callback తిరిగి ఇచ్చే విలువ ద్వారా దాన్ని నియంత్రించవచ్చు. ఇది `false`ను తిరిగి ఇస్తుంది; దాంతో టైమర్ మళ్లీ పనిచేయదని సూచిస్తుంది.

1. ఫంక్షన్ చివరలో `processAudio` కింది కోడ్‌ను జోడించండి:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    ఈ కోడ్ మొత్తం సెకన్ల సంఖ్యను తనిఖీ చేస్తుంది. అది 0 అయితే, ఫంక్షన్ కాల్ నుంచి తిరిగి వస్తుంది కాబట్టి టైమర్‌లు ఏవీ సెట్ కావు. ఆ తర్వాత మొత్తం సెకన్ల సంఖ్యను నిమిషాలు, సెకన్లుగా మారుస్తుంది.

1. ఈ కోడ్ కింద, టైమర్ ప్రారంభమైనప్పుడు చెప్పాల్సిన సందేశాన్ని రూపొందించడానికి కింది వాటిని జోడించండి:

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

1. దీని కింద, టైమర్ గడువు ముగిసినప్పుడు చెప్పాల్సిన సందేశాన్ని రూపొందించడానికి ఇలాంటి కోడ్‌ను జోడించండి:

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

1. దీని తర్వాత, టైమర్ ప్రారంభ సందేశాన్ని చెప్పండి:

    ```cpp
    say(begin_message);
    ```

1. ఈ ఫంక్షన్ చివరలో, టైమర్‌ను ప్రారంభించండి:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    ఇది టైమర్‌ను ప్రారంభిస్తుంది. టైమర్‌ను మిల్లీసెకన్లలో సెట్ చేస్తారు కాబట్టి, మిల్లీసెకన్లుగా మార్చడానికి మొత్తం సెకన్ల సంఖ్యను 1,000తో గుణిస్తారు. `timerExpired` ఫంక్షన్‌ను callbackగా పంపుతారు; `end_message` ను callbackకు పంపాల్సిన ఆర్గ్యుమెంట్‌గా పంపుతారు. ఈ callback కేవలం `void *` ఆర్గ్యుమెంట్‌లనే తీసుకుంటుంది కాబట్టి, స్ట్రింగ్‌ను తగిన విధంగా మారుస్తారు.

1. చివరగా, టైమర్‌ను *టిక్ చేయించాలి*, దీన్ని `loop` ఫంక్షన్‌లో చేస్తారు. ఆ `loop` ఫంక్షన్ చివరలో కింది కోడ్‌ను జోడించండి:

    ```cpp
    timer.tick();
    ```

1. ఈ కోడ్‌ను బిల్డ్ చేసి, మీ Wio Terminalకు అప్‌లోడ్ చేసి, సీరియల్ మానిటర్ ద్వారా పరీక్షించండి. సీరియల్ మానిటర్‌లో `Ready` కనిపించిన తర్వాత, C బటన్‌ను నొక్కండి (అది ఎడమ వైపున, పవర్ స్విచ్‌కు అత్యంత దగ్గరగా ఉంటుంది), ఆపై మాట్లాడండి. 4 సెకన్ల ఆడియోను రికార్డ్ చేసి, వచనంగా మార్చి, మీ ఫంక్షన్ యాప్‌కు పంపుతారు; అప్పుడు టైమర్ సెట్ అవుతుంది. మీ ఫంక్షన్ యాప్ స్థానికంగా నడుస్తోందని నిర్ధారించుకోండి.

    టైమర్ ఎప్పుడు ప్రారంభమైందో, ఎప్పుడు ముగిసిందో మీకు కనిపిస్తుంది.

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

> 💁 ఈ కోడ్‌ను [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ టైమర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->