# स्पीच से टेक्स्ट - Wio Terminal

इस पाठ के इस भाग में, आप स्पीच सेवा का उपयोग करके रिकॉर्ड किए गए ऑडियो में बोली गई आवाज़ को टेक्स्ट में बदलने के लिए कोड लिखेंगे।

## ऑडियो को स्पीच सेवा पर भेजें

ऑडियो को REST API का उपयोग करके स्पीच सेवा पर भेजा जा सकता है। स्पीच सेवा का उपयोग करने के लिए, पहले आपको एक्सेस टोकन का अनुरोध करना होगा, फिर REST API को एक्सेस करने के लिए उस टोकन का उपयोग करना होगा। ये एक्सेस टोकन 10 मिनट बाद समाप्त हो जाते हैं, इसलिए आपका कोड नियमित रूप से इनके लिए अनुरोध करे, ताकि वे हमेशा अद्यतित रहें।

### कार्य - एक्सेस टोकन प्राप्त करें

1. खोलें `smart-timer` प्रोजेक्ट, यदि वह पहले से खुला न हो।

1. निम्नलिखित लाइब्रेरी निर्भरताएँ जोड़ें `platformio.ini` WiFi एक्सेस करने और JSON को संभालने के लिए फ़ाइल में:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. निम्नलिखित कोड जोड़ें `config.h` हेडर फ़ाइल में:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    बदलें `<SSID>` और `<PASSWORD>` को अपने WiFi के लिए प्रासंगिक मानों से बदलें।

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision से कनेक्ट करने की तरह ही, टोकन जारी करने वाली सेवा से कनेक्ट करने के लिए आपको HTTPS कनेक्शन का उपयोग करना होगा। इसके अंत में `config.h`, निम्नलिखित कोड जोड़ें:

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

    यह वही प्रमाणपत्र है जिसका उपयोग आपने Custom Vision से कनेक्ट करते समय किया था।

1. WiFi हेडर फ़ाइल और कॉन्फ़िगरेशन हेडर फ़ाइल के लिए include निर्देश जोड़ें `main.cpp` फ़ाइल के सबसे ऊपर:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFi से कनेक्ट करने के लिए कोड जोड़ें `main.cpp` में `setup` फ़ंक्शन से पहले:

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

1. इस फ़ंक्शन को कॉल करें `setup` सीरियल कनेक्शन स्थापित होने के बाद फ़ंक्शन में:

    ```cpp
    connectWiFi();
    ```

1. एक नई हेडर फ़ाइल बनाएँ `src` फ़ोल्डर में, जिसका नाम हो `speech_to_text.h`। इस हेडर फ़ाइल में, निम्नलिखित कोड जोड़ें:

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

    इसमें HTTP कनेक्शन, कॉन्फ़िगरेशन और `mic.h` हेडर फ़ाइल के लिए कुछ आवश्यक हेडर फ़ाइलें शामिल हैं, और `SpeechToText`नाम का एक क्लास परिभाषित करता है, फिर उस क्लास का एक इंस्टेंस घोषित करता है जिसे बाद में उपयोग किया जा सकता है।

1. निम्नलिखित 2 फ़ील्ड जोड़ें `private` इस क्लास के अनुभाग में:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    यह `_token_client` एक WiFi Client है जो HTTPS का उपयोग करता है और एक्सेस टोकन प्राप्त करने के लिए इस्तेमाल होगा। फिर यह टोकन इसमें संग्रहीत किया जाएगा `_access_token`.

1. निम्नलिखित मेथड जोड़ें `private` अनुभाग में:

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

    यह कोड स्पीच संसाधन के स्थान का उपयोग करके टोकन जारीकर्ता API के लिए URL बनाता है। इसके बाद, यह वेब अनुरोध करने के लिए एक `HTTPClient` बनाता है और इसे टोकन एंडपॉइंट के प्रमाणपत्र के साथ कॉन्फ़िगर किए गए WiFi client का उपयोग करने के लिए सेट करता है। यह कॉल के लिए API key को हेडर के रूप में सेट करता है। फिर प्रमाणपत्र प्राप्त करने के लिए POST अनुरोध करता है और किसी भी त्रुटि पर दोबारा प्रयास करता है। अंत में, एक्सेस टोकन लौटाया जाता है।

1. के `public` अनुभाग में, एक्सेस टोकन प्राप्त करने के लिए एक मेथड जोड़ें। बाद के पाठों में टेक्स्ट को स्पीच में बदलने के लिए इसकी आवश्यकता होगी।

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. के `public` अनुभाग में, एक `init` मेथड जोड़ें, जो टोकन client को सेट अप करता है:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    यह WiFi client पर प्रमाणपत्र सेट करता है, फिर एक्सेस टोकन प्राप्त करता है।

1. में `main.cpp`, include निर्देशों में यह नई हेडर फ़ाइल जोड़ें:

    ```cpp
    #include "speech_to_text.h"
    ```

1. इनिशियलाइज़ करें `SpeechToText` क्लास को, इसके अंत में `setup` फ़ंक्शन में, `mic.init` कॉल के बाद लेकिन उससे पहले `Ready` सीरियल मॉनिटर पर लिखा जाए:

    ```cpp
    speechToText.init();
    ```

### कार्य - फ्लैश मेमोरी से ऑडियो पढ़ें

1. इस पाठ के पिछले भाग में, ऑडियो को फ्लैश मेमोरी में रिकॉर्ड किया गया था। इस ऑडियो को Speech Services REST API पर भेजना होगा, इसलिए इसे फ्लैश मेमोरी से पढ़ना आवश्यक है। इसे मेमोरी के किसी बफ़र में लोड नहीं किया जा सकता, क्योंकि यह बहुत बड़ा होगा। REST कॉल करने वाला `HTTPClient` क्लास Arduino Stream का उपयोग करके डेटा स्ट्रीम कर सकता है - यह एक ऐसा क्लास है जो डेटा को छोटे-छोटे हिस्सों में लोड करके, अनुरोध के भाग के रूप में एक-एक करके भेज सकता है। हर बार जब आप किसी स्ट्रीम पर `read` कॉल करते हैं, तो यह डेटा का अगला ब्लॉक लौटाता है। ऐसा Arduino stream बनाया जा सकता है जो फ्लैश मेमोरी से पढ़े। नाम की एक नई फ़ाइल बनाएँ `flash_stream.h` फ़ोल्डर में `src` और उसमें निम्नलिखित कोड जोड़ें:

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

    यह `FlashStream` क्लास को घोषित करता है, जो Arduino `Stream` क्लास से व्युत्पन्न है। यह एक एब्स्ट्रैक्ट क्लास है - क्लास का इंस्टेंस बनाने से पहले, इससे व्युत्पन्न क्लास को कुछ मेथड लागू करने होते हैं, और ये मेथड इसी क्लास में परिभाषित किए गए हैं।

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. निम्नलिखित फ़ील्ड जोड़ें `private` अनुभाग में:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    यह फ्लैश मेमोरी से पढ़े गए डेटा को रखने के लिए एक अस्थायी बफ़र परिभाषित करता है। साथ ही, बफ़र से पढ़ते समय वर्तमान स्थिति, फ्लैश मेमोरी से पढ़ने के लिए वर्तमान पता और फ्लैश मेमोरी डिवाइस को संग्रहीत करने वाले फ़ील्ड भी परिभाषित करता है।

1. के `private` अनुभाग में, निम्नलिखित मेथड जोड़ें:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    यह कोड वर्तमान पते से फ्लैश मेमोरी पढ़ता है और डेटा को बफ़र में संग्रहीत करता है। फिर यह पते को बढ़ाता है, ताकि अगली कॉल मेमोरी का अगला ब्लॉक पढ़े। बफ़र का आकार सबसे बड़े डेटा-खंड के आधार पर तय किया जाता है, जिसे `HTTPClient` एक बार में REST API पर भेजेगा।

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. इस क्लास के `public` अनुभाग में, एक कंस्ट्रक्टर जोड़ें:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    यह कंस्ट्रक्टर सभी फ़ील्ड को फ्लैश मेमोरी ब्लॉक की शुरुआत से पढ़ना शुरू करने के लिए सेट करता है, और डेटा का पहला हिस्सा बफ़र में लोड करता है।

1. लागू करें `write` मेथड। यह स्ट्रीम केवल डेटा पढ़ेगी, इसलिए यह कुछ नहीं कर सकता और 0 लौटा सकता है:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. लागू करें `peek` मेथड। यह स्ट्रीम को आगे बढ़ाए बिना, वर्तमान स्थिति का डेटा लौटाता है। `peek` को कई बार कॉल करने पर हमेशा वही डेटा लौटेगा, बशर्ते स्ट्रीम से कोई डेटा न पढ़ा गया हो।

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. लागू करें `available` फ़ंक्शन। यह स्ट्रीम से पढ़े जा सकने वाले बाइट की संख्या लौटाता है, या स्ट्रीम पूरी होने पर -1 लौटाता है। इस क्लास के लिए, अधिकतम उपलब्ध डेटा HTTPClient के chunk size से अधिक नहीं होगा। HTTP client में इस स्ट्रीम का उपयोग किए जाने पर, यह उपलब्ध डेटा की मात्रा जानने के लिए इस फ़ंक्शन को कॉल करता है, फिर REST API पर भेजने के लिए उतना ही डेटा माँगता है। हम नहीं चाहते कि कोई chunk HTTP client के chunk size से बड़ा हो, इसलिए यदि उससे अधिक डेटा उपलब्ध है, तो chunk size लौटाया जाता है। यदि कम डेटा उपलब्ध है, तो उपलब्ध डेटा की मात्रा लौटाई जाती है। सारा डेटा स्ट्रीम हो जाने के बाद -1 लौटाया जाता है।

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

1. लागू करें `read` बफ़र से अगला बाइट लौटाने के लिए मेथड, और स्थिति को आगे बढ़ाएँ। यदि स्थिति बफ़र के आकार से आगे निकल जाती है, तो यह फ्लैश मेमोरी के अगले ब्लॉक से बफ़र भरता है और स्थिति को रीसेट करता है।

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

1. में `speech_to_text.h` हेडर फ़ाइल, इस नई हेडर फ़ाइल के लिए include निर्देश जोड़ें:

    ```cpp
    #include "flash_stream.h"
    ```

### कार्य - स्पीच को टेक्स्ट में बदलें

1. REST API के ज़रिए ऑडियो को Speech Service पर भेजकर स्पीच को टेक्स्ट में बदला जा सकता है। इस REST API का प्रमाणपत्र, टोकन जारीकर्ता के प्रमाणपत्र से अलग है, इसलिए यह प्रमाणपत्र परिभाषित करने के लिए निम्नलिखित कोड जोड़ें `config.h` हेडर फ़ाइल में:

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

1. स्थान के बिना स्पीच URL के लिए इस फ़ाइल में एक स्थिरांक जोड़ें। पूरा URL प्राप्त करने के लिए बाद में इसमें स्थान और भाषा जोड़ी जाएगी।

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. में `speech_to_text.h` हेडर फ़ाइल के `private` अनुभाग में `SpeechToText` क्लास, स्पीच प्रमाणपत्र का उपयोग करने वाले WiFi Client के लिए एक फ़ील्ड परिभाषित करें:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. के `init` मेथड में, इस WiFi Client पर प्रमाणपत्र सेट करें:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. निम्नलिखित कोड जोड़ें `public` के `SpeechToText` क्लास के अनुभाग में, स्पीच को टेक्स्ट में बदलने के लिए एक मेथड परिभाषित करें:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. इस मेथड में निम्नलिखित कोड जोड़ें, ताकि स्पीच प्रमाणपत्र के साथ कॉन्फ़िगर किए गए WiFi client का उपयोग करके और स्थान व भाषा के साथ सेट किए गए स्पीच URL का उपयोग करके HTTP client बनाया जा सके:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. कनेक्शन पर कुछ हेडर सेट करने होंगे:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    यह एक्सेस टोकन का उपयोग करके ऑथराइज़ेशन के लिए हेडर सेट करता है, सैंपल रेट का उपयोग करके ऑडियो फ़ॉर्मैट सेट करता है, और यह सेट करता है कि client परिणाम को JSON के रूप में अपेक्षित करता है।

1. इसके बाद, REST API कॉल करने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    यह एक बनाता है `FlashStream` और REST API पर डेटा स्ट्रीम करने के लिए इसका उपयोग करता है।

1. इसके नीचे, निम्नलिखित कोड जोड़ें:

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

    यह कोड रिस्पॉन्स कोड की जाँच करता है।

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP client को बंद करने और टेक्स्ट लौटाने के लिए, इस मेथड के अंत में निम्नलिखित कोड जोड़ें:

    ```cpp
    httpClient.end();

    return text;
    ```

1. में `main.cpp` इस नए `convertSpeechToText` मेथड को `processAudio` फ़ंक्शन में कॉल करें, फिर स्पीच को सीरियल मॉनिटर पर लॉग करें:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. इस कोड को बिल्ड करें, इसे अपने Wio Terminal पर अपलोड करें और सीरियल मॉनिटर के ज़रिए इसका परीक्षण करें। जब आपको सीरियल मॉनिटर में `Ready` दिखाई दे, तो C बटन दबाएँ (यह बाईं ओर वाला है, जो पावर स्विच के सबसे पास है)और बोलें। 4 सेकंड का ऑडियो कैप्चर किया जाएगा, फिर उसे टेक्स्ट में बदला जाएगा।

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

> 💁 आप यह कोड यहाँ पा सकते हैं [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) फ़ोल्डर।

😀 आपका स्पीच-से-टेक्स्ट प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->