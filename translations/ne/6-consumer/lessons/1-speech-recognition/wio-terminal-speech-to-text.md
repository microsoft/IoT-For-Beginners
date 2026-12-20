# बोलीलाई पाठमा रूपान्तरण - Wio Terminal

यस पाठको यस भागमा, स्पिच सेवाको प्रयोग गरेर रेकर्ड गरिएको अडियोमा भएको बोलीलाई पाठमा रूपान्तरण गर्ने कोड लेख्नुहुनेछ।

## अडियो स्पिच सेवामा पठाउनुहोस्

REST API प्रयोग गरेर अडियो स्पिच सेवामा पठाउन सकिन्छ। स्पिच सेवा प्रयोग गर्न, पहिले पहुँच टोकन अनुरोध गर्नुपर्छ, त्यसपछि REST API पहुँच गर्न त्यो टोकन प्रयोग गर्नुपर्छ। यी पहुँच टोकनहरू १० मिनेटपछि म्याद सकिन्छन्, त्यसैले तिनलाई सधैँ अद्यावधिक राख्न तपाईंको कोडले नियमित रूपमा टोकन अनुरोध गर्नुपर्छ।

### कार्य - पहुँच टोकन प्राप्त गर्नुहोस्

1. खोल्नुहोस् `smart-timer` यदि परियोजना पहिले नै खुला छैन भने।

1. निम्न लाइब्रेरी निर्भरताहरू थप्नुहोस् `platformio.ini` WiFi पहुँच गर्न र JSON व्यवस्थापन गर्न फाइलमा:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. निम्न कोड थप्नुहोस् `config.h` हेडर फाइलमा:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    प्रतिस्थापन गर्नुहोस् `<SSID>` र `<PASSWORD>` तपाईंको WiFi का सान्दर्भिक मानहरूले।

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision मा जडान गरेजस्तै, टोकन जारी गर्ने सेवामा जडान गर्न HTTPS जडान प्रयोग गर्नुपर्छ। को अन्त्यमा `config.h`, निम्न कोड थप्नुहोस्:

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

    यो Custom Vision मा जडान गर्दा प्रयोग गर्नुभएको उही प्रमाणपत्र हो।

1. को माथि WiFi हेडर फाइल र कन्फिग हेडर फाइलका लागि include थप्नुहोस् `main.cpp` फाइलमा:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. मा WiFi मा जडान हुने कोड थप्नुहोस् `main.cpp` मा, `setup` फङ्सनभन्दा अघि:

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

1. यो फङ्सनबाट कल गर्नुहोस् `setup` सिरियल जडान स्थापित भएपछि फङ्सनमा:

    ```cpp
    connectWiFi();
    ```

1. नयाँ हेडर फाइल सिर्जना गर्नुहोस् `src` फोल्डरमा, जसको नाम `speech_to_text.h`हो। यो हेडर फाइलमा निम्न कोड थप्नुहोस्:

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

    यसमा HTTP जडान, कन्फिगरेसन र `mic.h` हेडर फाइलका लागि आवश्यक केही हेडर फाइलहरू समावेश छन् र नामको क्लास परिभाषित गर्छ `SpeechToText`, त्यसपछि पछि प्रयोग गर्न सकिने उक्त क्लासको एउटा इन्स्ट्यान्स घोषणा गर्छ।

1. निम्न २ वटा फिल्ड थप्नुहोस् `private` यस क्लासको खण्डमा:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    यो `_token_client` HTTPS प्रयोग गर्ने WiFi Client हो र पहुँच टोकन प्राप्त गर्न प्रयोग गरिनेछ। त्यसपछि यो टोकन यहाँ भण्डारण गरिनेछ `_access_token`.

1. निम्न मेथड थप्नुहोस् `private` खण्डमा:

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

    यो कोडले स्पिच स्रोतको स्थान प्रयोग गरेर टोकन जारी गर्ने API को URL बनाउँछ। त्यसपछि यसले वेब अनुरोध गर्न एउटा `HTTPClient` सिर्जना गर्छ र टोकन एन्डपोइन्टको प्रमाणपत्रले कन्फिगर गरिएको WiFi क्लाइन्ट प्रयोग गर्न सेट गर्छ। यसले API कुञ्जीलाई कलको हेडरका रूपमा सेट गर्छ। त्यसपछि प्रमाणपत्र प्राप्त गर्न POST अनुरोध गर्छ र कुनै त्रुटि आएमा पुनः प्रयास गर्छ। अन्त्यमा पहुँच टोकन फर्काउँछ।

1. मा `public` खण्डमा पहुँच टोकन प्राप्त गर्ने मेथड थप्नुहोस्। पछिल्ला पाठहरूमा पाठलाई बोलीमा रूपान्तरण गर्न यो आवश्यक हुनेछ।

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. मा `public` खण्डमा एउटा `init` टोकन क्लाइन्ट सेटअप गर्ने मेथड थप्नुहोस्:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    यसले WiFi क्लाइन्टमा प्रमाणपत्र सेट गर्छ, त्यसपछि पहुँच टोकन प्राप्त गर्छ।

1. मा `main.cpp`यो नयाँ हेडर फाइल include निर्देशनहरूमा थप्नुहोस्:

    ```cpp
    #include "speech_to_text.h"
    ```

1. इनिसियलाइज गर्नुहोस् `SpeechToText` क्लासलाई को अन्त्यमा `setup` फङ्सनमा, `mic.init` कलपछि तर `Ready` सिरियल मोनिटरमा लेखिनुअघि:

    ```cpp
    speechToText.init();
    ```

### कार्य - फ्ल्यास मेमोरीबाट अडियो पढ्नुहोस्

1. यस पाठको अघिल्लो भागमा अडियो फ्ल्यास मेमोरीमा रेकर्ड गरिएको थियो। यो अडियो Speech Services REST API मा पठाउनुपर्ने भएकाले फ्ल्यास मेमोरीबाट पढ्नुपर्छ। यो धेरै ठूलो हुने भएकाले मेमोरीको बफरमा लोड गर्न सकिँदैन। REST कल गर्ने `HTTPClient` क्लासले Arduino Stream प्रयोग गरेर डेटा स्ट्रिम गर्न सक्छ—यो एउटा क्लास हो जसले डेटालाई साना टुक्राहरूमा लोड गर्न र अनुरोधको भागका रूपमा एक पटकमा एउटा टुक्रा पठाउन सक्छ। स्ट्रिममा हरेक पटक `read` कल गर्दा यसले डेटाको अर्को ब्लक फर्काउँछ। फ्ल्यास मेमोरीबाट पढ्न सक्ने Arduino Stream बनाउन सकिन्छ। नामको नयाँ फाइल सिर्जना गर्नुहोस् `flash_stream.h` फोल्डरमा, र `src` त्यसमा निम्न कोड थप्नुहोस्:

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

    यसले `FlashStream` क्लास घोषणा गर्छ, जुन Arduino को `Stream` क्लासबाट व्युत्पन्न गरिएको हो। यो एउटा एब्स्ट्र्याक्ट क्लास हो—क्लासको इन्स्ट्यान्स बनाउनुअघि व्युत्पन्न क्लासहरूले केही मेथडहरू कार्यान्वयन गर्नुपर्छ, र ती मेथडहरू यस क्लासमा परिभाषित छन्।

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. निम्न फिल्डहरू थप्नुहोस् `private` खण्डमा:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    यसले फ्ल्यास मेमोरीबाट पढिएको डेटा राख्न अस्थायी बफर परिभाषित गर्छ। साथै, बफरबाट पढ्दा हालको स्थान, फ्ल्यास मेमोरीबाट पढ्नुपर्ने हालको ठेगाना र फ्ल्यास मेमोरी डिभाइस राख्ने फिल्डहरू पनि परिभाषित गर्छ।

1. को `private` खण्डमा, निम्न मेथड थप्नुहोस्:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    यो कोडले हालको ठेगानामा रहेको फ्ल्यास मेमोरीबाट पढेर डेटा बफरमा राख्छ। त्यसपछि ठेगाना बढाउँछ, जसले गर्दा अर्को कलले मेमोरीको अर्को ब्लक पढ्छ। बफरको आकार सबैभन्दा ठूलो टुक्राका आधारमा तय गरिएको हुन्छ, जुन `HTTPClient` ले एकपटकमा REST API मा पठाउनेछ।

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. को `public` यस क्लासको खण्डमा कन्स्ट्रक्टर थप्नुहोस्:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    यो कन्स्ट्रक्टरले फ्ल्यास मेमोरी ब्लकको सुरुदेखि पढ्न सुरु हुने गरी सबै फिल्ड सेट गर्छ र डेटाको पहिलो टुक्रा बफरमा लोड गर्छ।

1. कार्यान्वयन गर्नुहोस् `write` मेथड। यो स्ट्रिमले डेटा मात्र पढ्ने भएकाले यसले केही नगरी ० फर्काउन सक्छ:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. कार्यान्वयन गर्नुहोस् `peek` मेथड। यसले स्ट्रिमलाई अगाडि नबढाई हालको स्थानको डेटा फर्काउँछ। `peek` लाई धेरै पटक कल गर्दा, स्ट्रिमबाट कुनै डेटा नपढेसम्म हरेक पटक उही डेटा फर्कन्छ।

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. कार्यान्वयन गर्नुहोस् `available` फङ्सन। यसले स्ट्रिमबाट पढ्न सकिने बाइटहरूको सङ्ख्या फर्काउँछ, वा स्ट्रिम पूरा भएमा -1 फर्काउँछ। यो क्लासका लागि उपलब्ध अधिकतम मात्रा HTTPClient को टुक्राको आकारभन्दा बढी हुँदैन। HTTP क्लाइन्टमा यो स्ट्रिम प्रयोग गर्दा, यसले उपलब्ध डेटाको मात्रा थाहा पाउन यो फङ्सन कल गर्छ र त्यसपछि त्यति डेटा REST API मा पठाउन अनुरोध गर्छ। हरेक टुक्रा HTTP क्लाइन्टको टुक्राको आकारभन्दा ठूलो नहोस् भन्ने चाहन्छौँ, त्यसैले त्योभन्दा बढी डेटा उपलब्ध भएमा टुक्राको आकार फर्काइन्छ। कम भएमा उपलब्ध डेटा फर्काइन्छ। सबै डेटा स्ट्रिम गरिसकेपछि -1 फर्काइन्छ।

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

1. कार्यान्वयन गर्नुहोस् `read` बफरबाट अर्को बाइट फर्काउने र स्थान बढाउने मेथड। स्थान बफरको आकारभन्दा बढी भएमा यसले फ्ल्यास मेमोरीबाट अर्को ब्लक बफरमा भर्छ र स्थानलाई फेरि सुरुमा राख्छ।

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

1. को `speech_to_text.h` हेडर फाइलमा, यो नयाँ हेडर फाइलका लागि include निर्देशन थप्नुहोस्:

    ```cpp
    #include "flash_stream.h"
    ```

### कार्य - बोलीलाई पाठमा रूपान्तरण गर्नुहोस्

1. REST API मार्फत स्पिच सेवामा अडियो पठाएर बोलीलाई पाठमा रूपान्तरण गर्न सकिन्छ। यो REST API मा टोकन जारी गर्ने सेवाको भन्दा फरक प्रमाणपत्र हुन्छ, त्यसैले यो प्रमाणपत्र परिभाषित गर्न निम्न कोड थप्नुहोस् `config.h` हेडर फाइलमा:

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

1. स्थानबिनाको स्पिच URL का लागि यस फाइलमा एउटा कन्स्ट्यान्ट थप्नुहोस्। पूरा URL बनाउन पछि यसलाई स्थान र भाषासँग जोडिनेछ।

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. को `speech_to_text.h` हेडर फाइलमा, `private` को खण्डमा `SpeechToText` क्लासमा, स्पिच प्रमाणपत्र प्रयोग गर्ने WiFi Client का लागि एउटा फिल्ड परिभाषित गर्नुहोस्:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. को `init` मेथडमा, यो प्रमाणपत्र WiFi Client मा सेट गर्नुहोस्:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. निम्न कोड थप्नुहोस् `public` को खण्डमा `SpeechToText` क्लासमा बोलीलाई पाठमा रूपान्तरण गर्ने मेथड परिभाषित गर्न:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. स्पिच प्रमाणपत्रले कन्फिगर गरिएको WiFi क्लाइन्ट प्रयोग गरेर HTTP क्लाइन्ट सिर्जना गर्न र स्थान तथा भाषासहित सेट गरिएको स्पिच URL प्रयोग गर्न यो मेथडमा निम्न कोड थप्नुहोस्:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. जडानमा केही हेडरहरू सेट गर्नुपर्छ:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    यसले पहुँच टोकन प्रयोग गरेर प्रमाणीकरणका लागि, नमुना दर प्रयोग गरेर अडियोको ढाँचाका लागि हेडरहरू सेट गर्छ र क्लाइन्टले नतिजा JSON का रूपमा अपेक्षा गर्छ भन्ने सेट गर्छ।

1. यसपछि, REST API कल गर्न निम्न कोड थप्नुहोस्:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    यसले एउटा `FlashStream` सिर्जना गर्छ र REST API मा डेटा स्ट्रिम गर्न त्यसको प्रयोग गर्छ।

1. यसको तल, निम्न कोड थप्नुहोस्:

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

    यो कोडले प्रतिक्रिया कोड जाँच गर्छ।

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP क्लाइन्ट बन्द गर्न र पाठ फर्काउन यो मेथडको अन्त्यमा निम्न कोड थप्नुहोस्:

    ```cpp
    httpClient.end();

    return text;
    ```

1. मा `main.cpp` यो नयाँ `convertSpeechToText` मेथडलाई `processAudio` फङ्सनमा कल गर्नुहोस्, त्यसपछि बोलीलाई सिरियल मोनिटरमा लग गर्नुहोस्:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. यो कोड बिल्ड गर्नुहोस्, आफ्नो Wio Terminal मा अपलोड गर्नुहोस् र सिरियल मोनिटरबाट परीक्षण गर्नुहोस्। सिरियल मोनिटरमा `Ready` देखेपछि, C बटन थिच्नुहोस् (बायाँतर्फको, पावर स्विचको सबैभन्दा नजिकको बटन), अनि बोल्नुहोस्। ४ सेकेन्डको अडियो रेकर्ड हुनेछ र त्यसपछि पाठमा रूपान्तरण हुनेछ।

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

> 💁 तपाईंले यो कोड यहाँ फेला पार्न सक्नुहुन्छ [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) फोल्डरमा।

😀 तपाईंको बोलीलाई पाठमा रूपान्तरण गर्ने कार्यक्रम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->