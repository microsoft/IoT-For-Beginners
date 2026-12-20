# ప్రసంగాన్ని వచనంగా మార్చడం - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, క్యాప్చర్ చేసిన ఆడియోలోని ప్రసంగాన్ని స్పీచ్ సేవను ఉపయోగించి వచనంగా మార్చే కోడ్‌ను వ్రాస్తారు.

## ఆడియోను స్పీచ్ సేవకు పంపండి

REST APIని ఉపయోగించి ఆడియోను స్పీచ్ సేవకు పంపవచ్చు. స్పీచ్ సేవను ఉపయోగించడానికి, ముందుగా యాక్సెస్ టోకెన్‌ను అభ్యర్థించాలి, ఆ తర్వాత REST APIని యాక్సెస్ చేయడానికి ఆ టోకెన్‌ను ఉపయోగించాలి. ఈ యాక్సెస్ టోకెన్ల గడువు 10 నిమిషాల తర్వాత ముగుస్తుంది. కాబట్టి అవి ఎల్లప్పుడూ తాజాగా ఉండేలా మీ కోడ్ వాటిని క్రమం తప్పకుండా అభ్యర్థించాలి.

### పని - యాక్సెస్ టోకెన్ పొందండి

1. తెరవండి `smart-timer` ప్రాజెక్ట్ ఇప్పటికే తెరిచి లేకపోతే.

1. WiFiని యాక్సెస్ చేయడానికి, JSONను నిర్వహించడానికి కింది లైబ్రరీ డిపెండెన్సీలను జోడించండి `platformio.ini` ఫైల్‌కు:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. కింది కోడ్‌ను జోడించండి `config.h` హెడర్ ఫైల్‌కు:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    మీ WiFiకి సంబంధించిన విలువలతో `<SSID>` మరియు `<PASSWORD>` లను భర్తీ చేయండి.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Visionకు కనెక్ట్ చేసినట్లే, టోకెన్ జారీ చేసే సేవకు కనెక్ట్ అవ్వడానికి HTTPS కనెక్షన్‌ను ఉపయోగించాలి. చివరికి `config.h`కింది కోడ్‌ను జోడించండి:

    ```cpp
    const char *TOKEN_CERTIFICATE =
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

    Custom Visionకు కనెక్ట్ అవుతున్నప్పుడు మీరు ఉపయోగించిన అదే సర్టిఫికెట్ ఇది.

1. ఫైల్ పైభాగంలో WiFi హెడర్ ఫైల్, కాన్ఫిగరేషన్ హెడర్ ఫైల్‌లకు includeలను జోడించండి `main.cpp` ఫైల్‌కు:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFiకి కనెక్ట్ అయ్యే కోడ్‌ను జోడించండి `main.cpp` లో, `setup` ఫంక్షన్‌కు ముందు:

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

1. ఈ ఫంక్షన్‌ను `setup` ఫంక్షన్‌లో సీరియల్ కనెక్షన్ ఏర్పడిన తర్వాత పిలవండి:

    ```cpp
    connectWiFi();
    ```

1. లో కొత్త హెడర్ ఫైల్‌ను సృష్టించండి `src` ఫోల్డర్‌లో `speech_to_text.h`అని పేరు పెట్టండి. ఈ హెడర్ ఫైల్‌లో, కింది కోడ్‌ను జోడించండి:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "mic.h"
    
    class SpeechToText
    {
    public:

    private:

    };

    SpeechToText speechToText;
    ```

    ఇది HTTP కనెక్షన్, కాన్ఫిగరేషన్, అలాగే `mic.h` హెడర్ ఫైల్‌కు అవసరమైన కొన్ని హెడర్ ఫైళ్లను చేర్చి, `SpeechToText`అనే క్లాస్‌ను నిర్వచించి, తర్వాత ఉపయోగించగల ఆ క్లాస్‌కు చెందిన ఒక ఇన్‌స్టెన్స్‌ను డిక్లేర్ చేస్తుంది.

1. ఈ రెండు ఫీల్డ్‌లను `private` విభాగానికి జోడించండి:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    అనేది `_token_client` టోకెన్ ఎండ్‌పాయింట్ల సర్టిఫికెట్‌తో కాన్ఫిగర్ చేసిన WiFi Client. ఇది యాక్సెస్ టోకెన్‌ను పొందడానికి ఉపయోగించబడుతుంది. ఆ టోకెన్ తర్వాత ఇందులో నిల్వ చేయబడుతుంది `_access_token`.

1. కింది మెథడ్‌ను `private` విభాగానికి జోడించండి:

    ```cpp
    String getAccessToken()
    {
        char url[128];
        sprintf(url, TOKEN_URL, SPEECH_LOCATION);
    
        HTTPClient httpClient;
        httpClient.begin(_token_client, url);
    
        httpClient.addHeader("Ocp-Apim-Subscription-Key", SPEECH_API_KEY);
        int httpResultCode = httpClient.POST("{}");
    
        if (httpResultCode != 200)
        {
            Serial.println("Error getting access token, trying again...");
            delay(10000);
            return getAccessToken();
        }
    
        Serial.println("Got access token.");
        String result = httpClient.getString();
    
        httpClient.end();
    
        return result;
    }
    ```

    ఈ కోడ్ స్పీచ్ రిసోర్స్ లొకేషన్‌ను ఉపయోగించి టోకెన్ జారీ చేసే API కోసం URLను రూపొందిస్తుంది. తర్వాత వెబ్ అభ్యర్థన చేయడానికి ఒక `HTTPClient` ను సృష్టించి, టోకెన్ ఎండ్‌పాయింట్ల సర్టిఫికెట్‌తో కాన్ఫిగర్ చేసిన WiFi clientను ఉపయోగించేలా దాన్ని సెటప్ చేస్తుంది. అభ్యర్థనకు API కీని హెడర్‌గా అమర్చుతుంది. ఆపై సర్టిఫికెట్ పొందడానికి POST అభ్యర్థన చేసి, ఏవైనా లోపాలు వస్తే మళ్లీ ప్రయత్నిస్తుంది. చివరగా యాక్సెస్ టోకెన్‌ను తిరిగి ఇస్తుంది.

1. కు `public` విభాగంలో, యాక్సెస్ టోకెన్ పొందడానికి ఒక మెథడ్‌ను జోడించండి. తర్వాతి పాఠాల్లో వచనాన్ని ప్రసంగంగా మార్చడానికి ఇది అవసరమవుతుంది.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. కు `public` విభాగంలో, టోకెన్ క్లయింట్‌ను సెటప్ చేసే ఒక `init` మెథడ్‌ను జోడించండి:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    ఇది WiFi clientలో సర్టిఫికెట్‌ను సెట్ చేసి, తర్వాత యాక్సెస్ టోకెన్‌ను పొందుతుంది.

1. లో `main.cpp`ఈ కొత్త హెడర్ ఫైల్‌ను include డైరెక్టివ్‌లకు జోడించండి:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ను ప్రారంభించండి `SpeechToText` ఫంక్షన్ చివరలో, `setup` పిలుపు తర్వాత, కానీ `mic.init` ను సీరియల్ మానిటర్‌లో `Ready` వ్రాయడానికి ముందు:

    ```cpp
    speechToText.init();
    ```

### పని - ఫ్లాష్ మెమరీ నుంచి ఆడియోను చదవండి

1. ఈ పాఠంలోని ముందు భాగంలో, ఆడియోను ఫ్లాష్ మెమరీలో రికార్డ్ చేశారు. ఈ ఆడియోను Speech Services REST APIకి పంపాలి కాబట్టి, ఫ్లాష్ మెమరీ నుంచి చదవాలి. ఇది చాలా పెద్దదిగా ఉంటుంది కాబట్టి, ఇన్-మెమరీ బఫర్‌లోకి లోడ్ చేయలేము. REST కాల్స్ చేసే `HTTPClient` క్లాస్ Arduino Streamను ఉపయోగించి డేటాను స్ట్రీమ్ చేయగలదు. ఇది డేటాను చిన్న భాగాలుగా లోడ్ చేసి, అభ్యర్థనలో భాగంగా ఒక్కో భాగాన్ని ఒకేసారి పంపగల క్లాస్. స్ట్రీమ్‌పై మీరు `read` ను పిలిచిన ప్రతిసారీ, అది తదుపరి డేటా బ్లాక్‌ను ఇస్తుంది. ఫ్లాష్ మెమరీ నుంచి చదవగల Arduino streamను సృష్టించవచ్చు. కొత్త ఫైల్‌ను సృష్టించి, దానికి `flash_stream.h` అని పేరు పెట్టి `src` ఫోల్డర్‌లో ఉంచండి. అందులో కింది కోడ్‌ను జోడించండి:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <HTTPClient.h>
    #include <sfud.h>

    #include "config.h"
    
    class FlashStream : public Stream
    {
    public:
        virtual size_t write(uint8_t val)
        {    
        }
    
        virtual int available()
        {
        }
    
        virtual int read()
        {
        }
    
        virtual int peek()
        {
        }
    private:
    
    };
    ```

    ఇది `FlashStream` క్లాస్‌ను డిక్లేర్ చేస్తుంది. ఇది Arduino `Stream` క్లాస్ నుంచి ఉద్భవించింది. ఇది ఒక abstract క్లాస్. క్లాస్‌ను ఇన్‌స్టాన్షియేట్ చేయడానికి ముందు, దాని నుంచి ఉద్భవించిన క్లాస్‌లు కొన్ని మెథడ్‌లను అమలు చేయాలి. ఆ మెథడ్‌లు ఈ క్లాస్‌లో నిర్వచించబడ్డాయి.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. కింది ఫీల్డ్‌లను `private` విభాగానికి జోడించండి:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    ఇది ఫ్లాష్ మెమరీ నుంచి చదివిన డేటాను నిల్వ చేయడానికి తాత్కాలిక బఫర్‌ను నిర్వచిస్తుంది. అలాగే బఫర్ నుంచి చదివేటప్పుడు ప్రస్తుత స్థానాన్ని, ఫ్లాష్ మెమరీ నుంచి చదవాల్సిన ప్రస్తుత చిరునామాను, ఫ్లాష్ మెమరీ పరికరాన్ని నిల్వ చేసే ఫీల్డ్‌లను నిర్వచిస్తుంది.

1. లోని `private` విభాగంలో, కింది మెథడ్‌ను జోడించండి:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    ఈ కోడ్ ప్రస్తుత చిరునామా వద్ద ఫ్లాష్ మెమరీ నుంచి చదివి, డేటాను బఫర్‌లో నిల్వ చేస్తుంది. తర్వాత చిరునామాను పెంచుతుంది కాబట్టి, తదుపరి పిలుపు మెమరీలోని తదుపరి బ్లాక్‌ను చదువుతుంది. బఫర్ పరిమాణం, `HTTPClient` ఒకేసారి REST APIకి పంపే అతిపెద్ద డేటా భాగం ఆధారంగా నిర్ణయించబడుతుంది.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. ఈ క్లాస్‌లోని `public` విభాగానికి, ఒక కన్స్ట్రక్టర్‌ను జోడించండి:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    ఈ కన్స్ట్రక్టర్ ఫ్లాష్ మెమరీ బ్లాక్ ప్రారంభం నుంచి చదవడం ప్రారంభించేలా అన్ని ఫీల్డ్‌లను సెటప్ చేసి, మొదటి డేటా భాగాన్ని బఫర్‌లోకి లోడ్ చేస్తుంది.

1. మెథడ్‌ను అమలు చేయండి. ఈ stream కేవలం డేటాను చదువుతుంది కాబట్టి, ఇది ఏమీ చేయకుండా 0ని తిరిగి ఇవ్వవచ్చు: `write` మెథడ్‌ను అమలు చేయండి. ఈ stream కేవలం డేటాను చదువుతుంది కాబట్టి, ఇది ఏమీ చేయకుండా 0ని తిరిగి ఇవ్వవచ్చు:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. మెథడ్‌ను అమలు చేయండి. ఇది streamను ముందుకు జరపకుండా, ప్రస్తుత స్థానంలోని డేటాను తిరిగి ఇస్తుంది. `peek` ను పలుమార్లు పిలిచినా, stream నుంచి డేటాను చదవనంతవరకు ఎల్లప్పుడూ అదే డేటా తిరిగి వస్తుంది. `peek` ను పలుమార్లు పిలిచినా, stream నుంచి డేటాను చదవనంతవరకు ఎల్లప్పుడూ అదే డేటా తిరిగి వస్తుంది.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. ఫంక్షన్‌ను అమలు చేయండి. ఇది stream నుంచి ఎన్ని బైట్‌లు చదవవచ్చో తిరిగి ఇస్తుంది; stream పూర్తయితే -1ని ఇస్తుంది. ఈ క్లాస్‌కు, అందుబాటులో ఉండే గరిష్ఠ డేటా HTTPClient chunk పరిమాణానికి మించదు. ఈ streamను HTTP clientలో ఉపయోగించినప్పుడు, ఎంత డేటా అందుబాటులో ఉందో తెలుసుకోవడానికి అది ఈ ఫంక్షన్‌ను పిలుస్తుంది. తర్వాత REST APIకి పంపడానికి అంత డేటాను అభ్యర్థిస్తుంది. ప్రతి chunk HTTP client chunk పరిమాణాన్ని మించకూడదు. అంతకంటే ఎక్కువ డేటా అందుబాటులో ఉంటే, chunk పరిమాణమే తిరిగి ఇవ్వబడుతుంది. తక్కువ ఉంటే, అందుబాటులో ఉన్న పరిమాణం తిరిగి ఇవ్వబడుతుంది. మొత్తం డేటా stream చేయబడిన తర్వాత, -1 తిరిగి ఇవ్వబడుతుంది. `available` ఫంక్షన్‌ను అమలు చేయండి. ఇది stream నుంచి ఎన్ని బైట్‌లు చదవవచ్చో తిరిగి ఇస్తుంది; stream పూర్తయితే -1ని ఇస్తుంది. ఈ క్లాస్‌కు, అందుబాటులో ఉండే గరిష్ఠ డేటా HTTPClient chunk పరిమాణానికి మించదు. ఈ streamను HTTP clientలో ఉపయోగించినప్పుడు, ఎంత డేటా అందుబాటులో ఉందో తెలుసుకోవడానికి అది ఈ ఫంక్షన్‌ను పిలుస్తుంది. తర్వాత REST APIకి పంపడానికి అంత డేటాను అభ్యర్థిస్తుంది. ప్రతి chunk HTTP client chunk పరిమాణాన్ని మించకూడదు. అంతకంటే ఎక్కువ డేటా అందుబాటులో ఉంటే, chunk పరిమాణమే తిరిగి ఇవ్వబడుతుంది. తక్కువ ఉంటే, అందుబాటులో ఉన్న పరిమాణం తిరిగి ఇవ్వబడుతుంది. మొత్తం డేటా stream చేయబడిన తర్వాత, -1 తిరిగి ఇవ్వబడుతుంది.

    ```cpp
    virtual int available()
    {
        int remaining = BUFFER_SIZE - ((_flash_address - HTTP_TCP_BUFFER_SIZE) + _pos);
        int bytes_available = min(HTTP_TCP_BUFFER_SIZE, remaining);

        if (bytes_available == 0)
        {
            bytes_available = -1;
        }

        return bytes_available;
    }
    ```

1. మెథడ్‌ను అమలు చేయండి `read` బఫర్ నుంచి తదుపరి బైట్‌ను తిరిగి ఇచ్చి, స్థానాన్ని పెంచే మెథడ్‌ను అమలు చేయండి. స్థానం బఫర్ పరిమాణాన్ని మించితే, అది ఫ్లాష్ మెమరీ నుంచి తదుపరి బ్లాక్‌ను బఫర్‌లో నింపి, స్థానాన్ని మళ్లీ సెట్ చేస్తుంది.

    ```cpp
    virtual int read()
    {
        int retVal = _buffer[_pos++];

        if (_pos == HTTP_TCP_BUFFER_SIZE)
        {
            populateBuffer();
        }

        return retVal;
    }
    ```

1. లోని `speech_to_text.h` హెడర్ ఫైల్‌కు, ఈ కొత్త హెడర్ ఫైల్ కోసం ఒక include డైరెక్టివ్‌ను జోడించండి:

    ```cpp
    #include "flash_stream.h"
    ```

### పని - ప్రసంగాన్ని వచనంగా మార్చండి

1. REST API ద్వారా స్పీచ్ సర్వీస్‌కు ఆడియోను పంపి, ప్రసంగాన్ని వచనంగా మార్చవచ్చు. ఈ REST APIకి టోకెన్ జారీ చేసే సేవకు ఉన్నదానికంటే వేరే సర్టిఫికెట్ ఉంది. కాబట్టి ఈ సర్టిఫికెట్‌ను నిర్వచించడానికి కింది కోడ్‌ను `config.h` హెడర్ ఫైల్‌కు జోడించండి:

    ```cpp
    const char *SPEECH_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQCq+mxcpjxFFB6jvh98dTFzANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwMTCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBAMedcDrkXufP7pxVm1FHLDNA9IjwHaMoaY8arqqZ4Gff4xyr\r\n"
        "RygnavXL7g12MPAx8Q6Dd9hfBzrfWxkF0Br2wIvlvkzW01naNVSkHp+OS3hL3W6n\r\n"
        "l/jYvZnVeJXjtsKYcXIf/6WtspcF5awlQ9LZJcjwaH7KoZuK+THpXCMtzD8XNVdm\r\n"
        "GW/JI0C/7U/E7evXn9XDio8SYkGSM63aLO5BtLCv092+1d4GGBSQYolRq+7Pd1kR\r\n"
        "EkWBPm0ywZ2Vb8GIS5DLrjelEkBnKCyy3B0yQud9dpVsiUeE7F5sY8Me96WVxQcb\r\n"
        "OyYdEY/j/9UpDlOG+vA+YgOvBhkKEjiqygVpP8EZoMMijephzg43b5Qi9r5UrvYo\r\n"
        "o19oR/8pf4HJNDPF0/FJwFVMW8PmCBLGstin3NE1+NeWTkGt0TzpHjgKyfaDP2tO\r\n"
        "4bCk1G7pP2kDFT7SYfc8xbgCkFQ2UCEXsaH/f5YmpLn4YPiNFCeeIida7xnfTvc4\r\n"
        "7IxyVccHHq1FzGygOqemrxEETKh8hvDR6eBdrBwmCHVgZrnAqnn93JtGyPLi6+cj\r\n"
        "WGVGtMZHwzVvX1HvSFG771sskcEjJxiQNQDQRWHEh3NxvNb7kFlAXnVdRkkvhjpR\r\n"
        "GchFhTAzqmwltdWhWDEyCMKC2x/mSZvZtlZGY+g37Y72qHzidwtyW7rBetZJAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQUDyBd16FXlduSzyvQx8J3BM5ygHYwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQAlFvNh7QgXVLAZSsNR2XRmIn9iS8OHFCBA\r\n"
        "WxKJoi8YYQafpMTkMqeuzoL3HWb1pYEipsDkhiMnrpfeYZEA7Lz7yqEEtfgHcEBs\r\n"
        "K9KcStQGGZRfmWU07hPXHnFz+5gTXqzCE2PBMlRgVUYJiA25mJPXfB00gDvGhtYa\r\n"
        "+mENwM9Bq1B9YYLyLjRtUz8cyGsdyTIG/bBM/Q9jcV8JGqMU/UjAdh1pFyTnnHEl\r\n"
        "Y59Npi7F87ZqYYJEHJM2LGD+le8VsHjgeWX2CJQko7klXvcizuZvUEDTjHaQcs2J\r\n"
        "+kPgfyMIOY1DMJ21NxOJ2xPRC/wAh/hzSBRVtoAnyuxtkZ4VjIOh\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. లొకేషన్ లేని స్పీచ్ URL కోసం ఈ ఫైల్‌లో ఒక స్థిరాంకాన్ని జోడించండి. పూర్తి URLను పొందడానికి, తర్వాత దీన్ని లొకేషన్ మరియు భాషతో కలుపుతారు.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. లోని `speech_to_text.h` హెడర్ ఫైల్‌లో, `private` విభాగంలో, `SpeechToText` క్లాస్‌కు స్పీచ్ సర్టిఫికెట్‌ను ఉపయోగించే WiFi Client కోసం ఒక ఫీల్డ్‌ను నిర్వచించండి:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. లోని `init` మెథడ్‌లో, ఈ WiFi Clientలో సర్టిఫికెట్‌ను సెట్ చేయండి:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. కింది కోడ్‌ను జోడించండి `public` విభాగానికి `SpeechToText` క్లాస్‌లో ప్రసంగాన్ని వచనంగా మార్చే మెథడ్‌ను నిర్వచించడానికి:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. స్పీచ్ సర్టిఫికెట్‌తో కాన్ఫిగర్ చేసిన WiFi clientను ఉపయోగించి, లొకేషన్ మరియు భాషతో సెట్ చేసిన స్పీచ్ URLను ఉపయోగించే HTTP clientను సృష్టించడానికి ఈ మెథడ్‌కు కింది కోడ్‌ను జోడించండి:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. కనెక్షన్‌లో కొన్ని హెడర్‌లను సెట్ చేయాలి:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    ఇది యాక్సెస్ టోకెన్‌తో ఆథరైజేషన్ కోసం హెడర్‌లను సెట్ చేస్తుంది, sample rateను ఉపయోగించి ఆడియో ఫార్మాట్‌ను సెట్ చేస్తుంది, అలాగే క్లయింట్ ఫలితాన్ని JSONగా ఆశించేలా సెట్ చేస్తుంది.

1. దీని తర్వాత, REST API కాల్ చేయడానికి కింది కోడ్‌ను జోడించండి:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    ఇది ఒక `FlashStream` ను సృష్టించి, REST APIకి డేటాను stream చేయడానికి దాన్ని ఉపయోగిస్తుంది.

1. దీని కింద, కింది కోడ్‌ను జోడించండి:

    ```cpp
    String text = "";

    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        text = obj["DisplayText"].as<String>();
    }
    else if (httpResponseCode == 401)
    {
        Serial.println("Access token expired, trying again with a new token");
        _access_token = getAccessToken();
        return convertSpeechToText();
    }
    else
    {
        Serial.print("Failed to convert text to speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    ఈ కోడ్ ప్రతిస్పందన కోడ్‌ను తనిఖీ చేస్తుంది.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP clientను మూసివేసి, వచనాన్ని తిరిగి ఇవ్వడానికి ఈ మెథడ్ చివరలో కింది కోడ్‌ను జోడించండి:

    ```cpp
    httpClient.end();

    return text;
    ```

1. లో `main.cpp` ఈ కొత్త `convertSpeechToText` మెథడ్‌ను `processAudio` ఫంక్షన్‌లో పిలిచి, ఆపై ప్రసంగాన్ని సీరియల్ మానిటర్‌లో చూపించండి:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. ఈ కోడ్‌ను బిల్డ్ చేసి, మీ Wio Terminalకు అప్‌లోడ్ చేసి, సీరియల్ మానిటర్ ద్వారా పరీక్షించండి. సీరియల్ మానిటర్‌లో `Ready` కనిపించిన తర్వాత, C బటన్‌ను నొక్కండి (అంటే ఎడమవైపు, పవర్ స్విచ్‌కు దగ్గరగా ఉన్న బటన్)మరియు మాట్లాడండి. 4 సెకన్ల ఆడియో క్యాప్చర్ చేయబడి, ఆ తర్వాత వచనంగా మార్చబడుతుంది.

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
    ```

> 💁 ఈ కోడ్‌ను ఇక్కడ కనుగొనవచ్చు [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) ఫోల్డర్‌లో.

😀 మీ ప్రసంగాన్ని వచనంగా మార్చే ప్రోగ్రామ్ విజయవంతంగా పూర్తయింది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->