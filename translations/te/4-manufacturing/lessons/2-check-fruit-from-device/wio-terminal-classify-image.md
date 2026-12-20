# చిత్రాన్ని వర్గీకరించండి - Wio Terminal

ఈ పాఠంలోని భాగంలో, కెమెరాతో తీసిన చిత్రాన్ని వర్గీకరించడానికి Custom Vision సేవకు పంపుతారు.

## చిత్రాన్ని వర్గీకరించండి

Wio Terminal నుండి చిత్రాలను వర్గీకరించడానికి మీరు ఉపయోగించగల REST APIని Custom Vision సేవ అందిస్తుంది. ఈ REST APIని HTTPS కనెక్షన్ ద్వారా యాక్సెస్ చేస్తారు — ఇది సురక్షితమైన HTTP కనెక్షన్.

HTTPS ఎండ్‌పాయింట్‌లతో పరస్పరం పనిచేసేటప్పుడు, క్లయింట్ కోడ్ యాక్సెస్ చేస్తున్న సర్వర్ నుండి పబ్లిక్ కీ సర్టిఫికేట్‌ను అభ్యర్థించి, పంపే ట్రాఫిక్‌ను ఎన్‌క్రిప్ట్ చేయడానికి దాన్ని ఉపయోగించాలి. మీ వెబ్ బ్రౌజర్ ఈ పనిని స్వయంచాలకంగా చేస్తుంది, కానీ మైక్రోకంట్రోలర్‌లు చేయవు. మీరు ఈ సర్టిఫికేట్‌ను మాన్యువల్‌గా అభ్యర్థించి, REST APIకి సురక్షిత కనెక్షన్‌ను సృష్టించడానికి దాన్ని ఉపయోగించాలి. ఈ సర్టిఫికేట్‌లు మారవు కాబట్టి, ఒకసారి సర్టిఫికేట్‌ను పొందిన తర్వాత, దాన్ని మీ అప్లికేషన్‌లో నేరుగా కోడ్‌లో చేర్చవచ్చు.

ఈ సర్టిఫికేట్‌లలో పబ్లిక్ కీలు ఉంటాయి కాబట్టి, వాటిని రహస్యంగా ఉంచాల్సిన అవసరం లేదు. వాటిని మీ సోర్స్ కోడ్‌లో ఉపయోగించవచ్చు, GitHub వంటి ప్రదేశాల్లో బహిరంగంగా పంచుకోవచ్చు.

### పని - SSL క్లయింట్‌ను సెటప్ చేయండి

1. తెరవండి `fruit-quality-detector` app ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే.

1. తెరవండి `config.h` హెడర్ ఫైల్‌ను, అలాగే కింది వాటిని జోడించండి:

    ```cpp
    const char *CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQAueRcfuAIek/4tmDg0xQwDANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwNjCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBALVGARl56bx3KBUSGuPc4H5uoNFkFH4e7pvTCxRi4j/+z+Xb\r\n"
        "wjEz+5CipDOqjx9/jWjskL5dk7PaQkzItidsAAnDCW1leZBOIi68Lff1bjTeZgMY\r\n"
        "iwdRd3Y39b/lcGpiuP2d23W95YHkMMT8IlWosYIX0f4kYb62rphyfnAjYb/4Od99\r\n"
        "ThnhlAxGtfvSbXcBVIKCYfZgqRvV+5lReUnd1aNjRYVzPOoifgSx2fRyy1+pO1Uz\r\n"
        "aMMNnIOE71bVYW0A1hr19w7kOb0KkJXoALTDDj1ukUEDqQuBfBxReL5mXiu1O7WG\r\n"
        "0vltg0VZ/SZzctBsdBlx1BkmWYBW261KZgBivrql5ELTKKd8qgtHcLQA5fl6JB0Q\r\n"
        "gs5XDaWehN86Gps5JW8ArjGtjcWAIP+X8CQaWfaCnuRm6Bk/03PQWhgdi84qwA0s\r\n"
        "sRfFJwHUPTNSnE8EiGVk2frt0u8PG1pwSQsFuNJfcYIHEv1vOzP7uEOuDydsmCjh\r\n"
        "lxuoK2n5/2aVR3BMTu+p4+gl8alXoBycyLmj3J/PUgqD8SL5fTCUegGsdia/Sa60\r\n"
        "N2oV7vQ17wjMN+LXa2rjj/b4ZlZgXVojDmAjDwIRdDUujQu0RVsJqFLMzSIHpp2C\r\n"
        "Zp7mIoLrySay2YYBu7SiNwL95X6He2kS8eefBBHjzwW/9FxGqry57i71c2cDAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQU1cFnOsKjnfR3UltZEjgp5lVou6UwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQB2oWc93fB8esci/8esixj++N22meiGDjgF\r\n"
        "+rA2LUK5IOQOgcUSTGKSqF9lYfAxPjrqPjDCUPHCURv+26ad5P/BYtXtbmtxJWu+\r\n"
        "cS5BhMDPPeG3oPZwXRHBJFAkY4O4AF7RIAAUW6EzDflUoDHKv83zOiPfYGcpHc9s\r\n"
        "kxAInCedk7QSgXvMARjjOqdakor21DTmNIUotxo8kHv5hwRlGhBJwps6fEVi1Bt0\r\n"
        "trpM/3wYxlr473WSPUFZPgP1j519kLpWOJ8z09wxay+Br29irPcBYv0GMXlHqThy\r\n"
        "8y4m/HyTQeI2IMvMrQnwqPpY+rLIXyviI2vLoI+4xKE4Rn38ZZ8m\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

    ఇది *Microsoft Azure DigiCert Global Root G2 certificate* — ప్రపంచవ్యాప్తంగా అనేక Azure సేవలు ఉపయోగించే సర్టిఫికేట్‌లలో ఇది ఒకటి.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > అవుట్‌పుట్‌లో DigiCert Global Root G2 సర్టిఫికేట్ కనిపిస్తుంది.

1. తెరిచి `main.cpp` కింది include డైరెక్టివ్‌ను జోడించండి:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include డైరెక్టివ్‌ల కింద, ఒక `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    ఈ తరగతిలో HTTPS ద్వారా వెబ్ ఎండ్‌పాయింట్‌లతో కమ్యూనికేట్ చేయడానికి అవసరమైన కోడ్ ఉంటుంది.

1. పద్ధతిలో, DigiCert Global Root G2 సర్టిఫికేట్‌ను ఉపయోగించేలా WiFiClientSecureను సెటప్ చేయండి: `connectWiFi` ఫైల్‌లో,

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### పని - చిత్రాన్ని వర్గీకరించండి

1. కింది దాన్ని అదనపు పంక్తిగా `lib_deps` జాబితాలోని `platformio.ini` ఫైల్‌కు జోడించండి:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ఇది దిగుమతి చేస్తుంది [ArduinoJson](https://arduinojson.org), ఇది Arduino JSON లైబ్రరీ. REST API నుండి వచ్చిన JSON ప్రతిస్పందనను డీకోడ్ చేయడానికి దీన్ని ఉపయోగిస్తారు.

1. లో `config.h`, Custom Vision సేవ నుండి అంచనా URL మరియు కీ కోసం స్థిరాంకాలను జోడించండి:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    దీన్ని భర్తీ చేయండి `<PREDICTION_URL>` Custom Vision నుండి పొందిన అంచనా URLతో. దీన్ని భర్తీ చేయండి `<PREDICTION_KEY>` అంచనా కీతో.

1. లో `main.cpp`, ArduinoJson లైబ్రరీ కోసం include డైరెక్టివ్‌ను జోడించండి:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. కింది ఫంక్షన్‌ను `main.cpp`లో, `buttonPressed` ఫంక్షన్‌కు పైన జోడించండి.

    ```cpp
    void classifyImage(byte *buffer, uint32_t length)
    {
        HTTPClient httpClient;
        httpClient.begin(client, PREDICTION_URL);
        httpClient.addHeader("Content-Type", "application/octet-stream");
        httpClient.addHeader("Prediction-Key", PREDICTION_KEY);
    
        int httpResponseCode = httpClient.POST(buffer, length);
    
        if (httpResponseCode == 200)
        {
            String result = httpClient.getString();
    
            DynamicJsonDocument doc(1024);
            deserializeJson(doc, result.c_str());
    
            JsonObject obj = doc.as<JsonObject>();
            JsonArray predictions = obj["predictions"].as<JsonArray>();
    
            for(JsonVariant prediction : predictions) 
            {
                String tag = prediction["tagName"].as<String>();
                float probability = prediction["probability"].as<float>();
    
                char buff[32];
                sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
                Serial.println(buff);
            }
        }
    
        httpClient.end();
    }
    ```

    ఈ కోడ్ మొదట ఒక `HTTPClient` ను ప్రకటిస్తుంది — ఇందులో REST APIలతో పరస్పరం పనిచేయడానికి అవసరమైన పద్ధతులు ఉంటాయి. ఆ తర్వాత, Azure పబ్లిక్ కీతో సెటప్ చేసిన `WiFiClientSecure` ఇన్‌స్టెన్స్‌ను ఉపయోగించి క్లయింట్‌ను అంచనా URLకు కనెక్ట్ చేస్తుంది.

    Once connected, it sends headers - information about the upcoming request that will be made against the REST API. The `Content-Type` header indicates the API call will send raw binary data, the `Prediction-Key` header passes the Custom Vision prediction key.

    Next a POST request is made to the HTTP client, uploading a byte array. This will contain the JPEG image captured from the camera when this function is called.

    > 💁 POST request are meant for sending data, and getting a response. There are other request types such as GET requests that retrieve data. GET requests are used by your web browser to load web pages.

    The POST request returns a response status code. These are well-defined values, with 200 meaning **OK** - the POST request was successful.

    > 💁 You can see all the response status codes in the [List of HTTP status codes page on Wikipedia](https://wikipedia.org/wiki/List_of_HTTP_status_codes)

    If a 200 is returned, the result is read from the HTTP client. This is a text response from the REST API with the results of the prediction as a JSON document. The JSON is in the following format:

    ```jSON
    {
        "id":"45d614d3-7d6f-47e9-8fa2-04f237366a16",
        "project":"135607e5-efac-4855-8afb-c93af3380531",
        "iteration":"04f1c1fa-11ec-4e59-bb23-4c7aca353665",
        "created":"2021-06-10T17:58:58.959Z",
        "predictions":[
            {
                "probability":0.5582016,
                "tagId":"05a432ea-9718-4098-b14f-5f0688149d64",
                "tagName":"ripe"
            },
            {
                "probability":0.44179836,
                "tagId":"bb091037-16e5-418e-a9ea-31c6a2920f17",
                "tagName":"unripe"
            }
        ]
    }
    ```

    ఇక్కడ ముఖ్యమైన భాగం `predictions` అర్రే. ఇందులో అంచనాలు ఉంటాయి; ప్రతి ట్యాగ్‌కు దాని పేరు, సంభావ్యతతో ఒక ఎంట్రీ ఉంటుంది. తిరిగి వచ్చే సంభావ్యతలు 0–1 మధ్య ఫ్లోటింగ్ పాయింట్ సంఖ్యలు. 0 అంటే ఆ ట్యాగ్‌తో సరిపోలే అవకాశం 0%, 1 అంటే 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. ఫంక్షన్‌లో, `buttonPressed` SD కార్డ్‌లో సేవ్ చేసే కోడ్‌ను దీనికి కాల్ చేసేలా మార్చండి `classifyImage`, లేదా చిత్రాన్ని రాసిన తర్వాత దీన్ని జోడించండి, కానీ **తొలగించే ముందు** బఫర్‌ను:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 SD కార్డ్‌లో సేవ్ చేసే కోడ్‌ను భర్తీ చేస్తే, మీ కోడ్‌ను శుభ్రపరచడానికి `setupSDCard` మరియు `saveToSDCard` ఫంక్షన్‌లను తొలగించవచ్చు.

1. మీ కోడ్‌ను అప్‌లోడ్ చేసి అమలు చేయండి. కెమెరాను కొన్ని పండ్ల వైపు చూపించి C బటన్‌ను నొక్కండి. సీరియల్ మానిటర్‌లో అవుట్‌పుట్ కనిపిస్తుంది:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    తీసిన చిత్రాన్ని, అలాగే ఈ విలువలను Custom Visionలోని **Predictions** ట్యాబ్‌లో చూడవచ్చు.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/te/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> ఈ కోడ్‌ను [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ పండ్ల నాణ్యత వర్గీకరణ ప్రోగ్రామ్ విజయవంతంగా పూర్తయింది!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->