# మాటను అనువదించండి - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, Translator సేవను ఉపయోగించి వచనాన్ని అనువదించడానికి మీరు కోడ్ రాస్తారు.

## Translator సేవను ఉపయోగించి వచనాన్ని మాటగా మార్చండి

Speech సేవ యొక్క REST API నేరుగా అనువాదాలకు మద్దతు ఇవ్వదు. దానికి బదులుగా, Speech to Text సేవ రూపొందించిన వచనాన్ని, అలాగే మాట్లాడిన ప్రతిస్పందన వచనాన్ని అనువదించడానికి Translator సేవను ఉపయోగించవచ్చు. ఈ సేవలో వచనాన్ని అనువదించడానికి ఉపయోగించగల REST API ఉంది. అయితే దీన్ని సులభంగా ఉపయోగించేందుకు, మీ functions యాప్‌లోని మరో HTTP trigger‌లో దీన్ని చేర్చుతాం.

### పని - వచనాన్ని అనువదించడానికి సర్వర్‌లెస్ ఫంక్షన్‌ను సృష్టించండి

1. మీ `smart-timer-trigger` ప్రాజెక్ట్‌ను VS Codeలో తెరిచి, వర్చువల్ ఎన్విరాన్‌మెంట్ సక్రియంగా ఉందని నిర్ధారించుకుంటూ టెర్మినల్‌ను తెరవండి. అది సక్రియంగా లేకపోతే, టెర్మినల్‌ను మూసివేసి మళ్లీ సృష్టించండి.

1. మీ `local.settings.json` ఫైల్‌ను తెరిచి, Translator API కీ మరియు స్థానానికి సెట్టింగ్‌లను జోడించండి:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    దీన్ని భర్తీ చేయండి `<key>` మీ Translator సేవ వనరుకు సంబంధించిన API కీతో. దీన్ని భర్తీ చేయండి `<location>` మీరు Translator సేవ వనరును సృష్టించినప్పుడు ఉపయోగించిన స్థానంతో.

1. ఈ యాప్‌కు `translate-text` అనే కొత్త HTTP trigger‌ను, functions యాప్ ప్రాజెక్ట్ మూల ఫోల్డర్‌లోని VS Code టెర్మినల్‌లో కింది ఆదేశాన్ని ఉపయోగించి జోడించండి:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    ఇది `translate-text`.

1. లోని విషయాలను భర్తీ చేయండి `__init__.py` ఫోల్డర్‌లోని `translate-text` ఫైల్‌ను కింది దానితో భర్తీ చేయండి:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    ఈ కోడ్ HTTP అభ్యర్థన నుంచి వచనాన్ని, భాషలను సంగ్రహిస్తుంది. ఆ తర్వాత భాషలను URL పారామీటర్‌లుగా, అనువదించాల్సిన వచనాన్ని బాడీగా పంపుతూ Translator REST APIకి అభ్యర్థన చేస్తుంది. చివరగా, అనువాదాన్ని తిరిగి పంపుతుంది.

1. మీ ఫంక్షన్ యాప్‌ను స్థానికంగా అమలు చేయండి. ఆ తర్వాత మీ `text-to-timer` HTTP trigger‌ను పరీక్షించిన విధంగానే, curl వంటి సాధనంతో దీన్ని పిలవవచ్చు. అనువదించాల్సిన వచనాన్ని, భాషలను JSON బాడీగా పంపేలా చూసుకోండి:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    ఈ ఉదాహరణలో అనువదించేది *30 సెకన్ల టైమర్‌ను సెట్ చేయండి* ఫ్రెంచ్ నుంచి US ఇంగ్లీష్‌కు. ఇది తిరిగి ఇచ్చేది *30 సెకన్ల టైమర్‌ను సెట్ చేయండి*.

> 💁 ఈ కోడ్‌ను మీరు [కోడ్/ఫంక్షన్‌ల](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) ఫోల్డర్‌లో కనుగొనవచ్చు.

### పని - వచనాన్ని అనువదించడానికి Translator ఫంక్షన్‌ను ఉపయోగించండి

1. మీ `smart-timer` ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే, VS Codeలో తెరవండి.

1. మీ స్మార్ట్ టైమర్‌లో 2 భాషలు సెట్ చేయబడి ఉంటాయి - LUISకు శిక్షణ ఇవ్వడానికి ఉపయోగించిన సర్వర్ భాష (వినియోగదారుతో మాట్లాడే సందేశాలను రూపొందించడానికీ ఇదే భాష ఉపయోగించబడుతుంది), అలాగే వినియోగదారు మాట్లాడే భాష. లోని `LANGUAGE` స్థిరాంకాన్ని `config.h` హెడర్ ఫైల్‌లో వినియోగదారు మాట్లాడే భాషకు మార్చండి. LUISకు శిక్షణ ఇవ్వడానికి ఉపయోగించిన భాష కోసం `SERVER_LANGUAGE` అనే కొత్త స్థిరాంకాన్ని జోడించండి:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    దీన్ని భర్తీ చేయండి `<user language>` మీరు మాట్లాడే భాషకు సంబంధించిన లోకేల్ పేరుతో. ఉదాహరణకు, `fr-FR` ఫ్రెంచ్ కోసం, లేదా `zn-HK` కాంటనీస్ కోసం.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/te/bing-translate.348aa796d6efe2a9.webp)

1. కింది భాగంలో Translator API కీ మరియు స్థానాన్ని జోడించండి `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    దీన్ని భర్తీ చేయండి `<KEY>` మీ Translator సేవ వనరుకు సంబంధించిన API కీతో. దీన్ని భర్తీ చేయండి `<LOCATION>` మీరు Translator సేవ వనరును సృష్టించినప్పుడు ఉపయోగించిన స్థానంతో.

1. కింది భాగంలో Translator trigger URLను జోడించండి `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    దీన్ని భర్తీ చేయండి `<URL>` మీ `translate-text` ఫంక్షన్ యాప్‌లోని HTTP trigger కోసం ఉన్న URLతో. ఇది `TEXT_TO_TIMER_FUNCTION_URL`విలువతో సమానంగా ఉంటుంది, అయితే ఫంక్షన్ పేరు `translate-text` కు బదులుగా `text-to-timer`.

1. ఫోల్డర్‌లో కొత్త ఫైల్‌ను జోడించండి. దానికి `src` అని పేరు పెట్టండి `text_translator.h`.

1. ఈ కొత్త `text_translator.h` హెడర్ ఫైల్‌లో వచనాన్ని అనువదించే తరగతి ఉంటుంది. ఈ తరగతిని ప్రకటించడానికి ఈ ఫైల్‌లో కింది వాటిని జోడించండి:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    ఇది `TextTranslator` తరగతిని, అలాగే ఈ తరగతికి చెందిన ఒక ఉదాహరణను ప్రకటిస్తుంది. ఈ తరగతిలో WiFi క్లయింట్ కోసం ఒకే ఫీల్డ్ ఉంటుంది.

1. ఈ తరగతిలోని `public` విభాగానికి, వచనాన్ని అనువదించే ఒక మెథడ్‌ను జోడించండి:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    ఈ మెథడ్ అనువదించాల్సిన మూల భాషను, అనువదించాల్సిన లక్ష్య భాషను తీసుకుంటుంది. మాటను నిర్వహించేటప్పుడు, వచనం వినియోగదారు భాష నుంచి LUIS సర్వర్ భాషలోకి అనువదించబడుతుంది. ప్రతిస్పందనలను ఇచ్చేటప్పుడు, LUIS సర్వర్ భాష నుంచి వినియోగదారుల భాషలోకి అనువదించబడుతుంది.

1. ఈ మెథడ్‌లో, అనువదించాల్సిన వచనం మరియు భాషలను కలిగి ఉండే JSON బాడీని రూపొందించే కోడ్‌ను జోడించండి:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. దీని కింద, సర్వర్‌లెస్ ఫంక్షన్ యాప్‌కు బాడీని పంపడానికి కింది కోడ్‌ను జోడించండి:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. తర్వాత, ప్రతిస్పందనను పొందడానికి కోడ్‌ను జోడించండి:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. చివరగా, కనెక్షన్‌ను మూసివేసి, అనువదించిన వచనాన్ని తిరిగి ఇచ్చే కోడ్‌ను జోడించండి:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### పని - గుర్తించిన మాటను, ప్రతిస్పందనలను అనువదించండి

1. మీ `main.cpp` ఫైల్‌ను తెరవండి.

1. ఫైల్ ఎగువన `TextTranslator` తరగతి హెడర్ ఫైల్ కోసం include directive‌ను జోడించండి:

    ```cpp
    #include "text_translator.h"
    ```

1. టైమర్ సెట్ చేసినప్పుడు లేదా ముగిసినప్పుడు చెప్పే వచనాన్ని అనువదించాలి. దీన్ని చేయడానికి, `say` ఫంక్షన్‌లో మొదటి పంక్తిగా కింది దాన్ని జోడించండి:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ఇది వచనాన్ని వినియోగదారుల భాషలోకి అనువదిస్తుంది.

1. లోని `processAudio` ఫంక్షన్‌లో, సంగ్రహించిన ఆడియో నుంచి వచనాన్ని `String text = speechToText.convertSpeechToText();` కాల్‌తో పొందుతారు. ఈ కాల్ తర్వాత, వచనాన్ని అనువదించండి:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ఇది వచనాన్ని వినియోగదారుల భాష నుంచి సర్వర్‌లో ఉపయోగించిన భాషలోకి అనువదిస్తుంది.

1. ఈ కోడ్‌ను బిల్డ్ చేసి, మీ Wio Terminalకు అప్‌లోడ్ చేసి, సీరియల్ మానిటర్ ద్వారా పరీక్షించండి. సీరియల్ మానిటర్‌లో `Ready` కనిపించిన తర్వాత, C బటన్‌ను నొక్కండి (అంటే, ఎడమ వైపున పవర్ స్విచ్‌కు అత్యంత దగ్గరగా ఉన్న బటన్‌ను), ఆపై మాట్లాడండి. మీ ఫంక్షన్ యాప్ నడుస్తోందని నిర్ధారించుకుని, వినియోగదారు భాషలో టైమర్‌ను కోరండి. ఆ భాషను మీరే మాట్లాడవచ్చు లేదా అనువాద యాప్‌ను ఉపయోగించవచ్చు.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 ఈ కోడ్‌ను మీరు [కోడ్/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ బహుభాషా టైమర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->