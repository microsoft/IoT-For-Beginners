# स्पीचचे मजकुरात रूपांतर - Wio Terminal

या धड्याच्या भागात, कॅप्चर केलेल्या ऑडिओमधील स्पीचचे मजकुरात रूपांतर करण्यासाठी तुम्ही स्पीच सर्व्हिसचा वापर करून कोड लिहाल.

## ऑडिओ स्पीच सर्व्हिसला पाठवा

REST API वापरून ऑडिओ स्पीच सर्व्हिसला पाठवता येतो. स्पीच सर्व्हिस वापरण्यासाठी, आधी तुम्हाला अॅक्सेस टोकनची विनंती करावी लागेल आणि नंतर REST API मध्ये प्रवेश करण्यासाठी ते टोकन वापरावे लागेल. ही अॅक्सेस टोकन्स 10 मिनिटांनंतर कालबाह्य होतात, त्यामुळे ती नेहमी अद्ययावत राहतील याची खात्री करण्यासाठी तुमच्या कोडने त्यांची नियमितपणे विनंती केली पाहिजे.

### कार्य - अॅक्सेस टोकन मिळवा

1. उघडा `smart-timer` प्रोजेक्ट, तो आधीच उघडलेला नसेल तर.

1. खालील लायब्ररी अवलंबित्वे जोडा `platformio.ini` WiFi वापरण्यासाठी आणि JSON हाताळण्यासाठी फाइल:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. खालील कोड जोडा `config.h` हेडर फाइलमध्ये:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    बदला `<SSID>` आणि `<PASSWORD>` तुमच्या WiFi साठी योग्य मूल्यांनी.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision शी कनेक्ट होण्याप्रमाणेच, टोकन जारी करणाऱ्या सेवेशी कनेक्ट होण्यासाठी तुम्हाला HTTPS कनेक्शन वापरावे लागेल. च्या शेवटी `config.h`, खालील कोड जोडा:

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

    Custom Vision शी कनेक्ट होताना वापरलेले हेच प्रमाणपत्र आहे.

1. च्या सुरुवातीला WiFi हेडर फाइल आणि कॉन्फिग हेडर फाइलसाठी include जोडा `main.cpp` फाइल:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. मध्ये WiFi शी कनेक्ट होण्यासाठी कोड जोडा `main.cpp` च्या वर `setup` फंक्शन:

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

1. या फंक्शनमधून कॉल करा `setup` सिरियल कनेक्शन स्थापित झाल्यानंतर फंक्शन:

    ```cpp
    connectWiFi();
    ```

1. मध्ये एक नवीन हेडर फाइल तयार करा `src` फोल्डरचे नाव `speech_to_text.h`. या हेडर फाइलमध्ये, खालील कोड जोडा:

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

    यामध्ये HTTP कनेक्शन, कॉन्फिगरेशन आणि आवश्यक असलेल्या काही हेडर फाइल्स समाविष्ट आहेत `mic.h` हेडर फाइल, आणि नावाचा क्लास परिभाषित करते `SpeechToText`, तसेच त्या क्लासचा एक इन्स्टन्स घोषित करते, जो नंतर वापरता येईल.

1. खालील 2 फील्ड जोडा `private` या क्लासचा विभाग:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    हे `_token_client` हे HTTPS वापरणारे WiFi Client आहे आणि अॅक्सेस टोकन मिळवण्यासाठी वापरले जाईल. हे टोकन नंतर येथे साठवले जाईल `_access_token`.

1. खालील मेथड जोडा `private` विभाग:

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

    हा कोड स्पीच रिसोर्सचे लोकेशन वापरून टोकन जारी करणाऱ्या API साठी URL तयार करतो. त्यानंतर तो एक तयार करतो `HTTPClient` वेब विनंती करण्यासाठी, आणि टोकन एंडपॉइंट्सच्या प्रमाणपत्रासह कॉन्फिगर केलेला WiFi क्लायंट वापरण्यासाठी त्याची मांडणी करतो. तो कॉलसाठी API की हेडर म्हणून सेट करतो. त्यानंतर प्रमाणपत्र मिळवण्यासाठी POST विनंती करतो आणि काही त्रुटी आल्यास पुन्हा प्रयत्न करतो. शेवटी अॅक्सेस टोकन परत केले जाते.

1. मध्ये `public` विभागात अॅक्सेस टोकन मिळवण्यासाठी एक मेथड जोडा. पुढील धड्यांमध्ये मजकुराचे स्पीचमध्ये रूपांतर करण्यासाठी याची आवश्यकता असेल.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. मध्ये `public` विभागात, एक `init` टोकन क्लायंट सेट करणारी मेथड जोडा:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    यामुळे WiFi क्लायंटवर प्रमाणपत्र सेट होते आणि त्यानंतर अॅक्सेस टोकन मिळते.

1. मध्ये `main.cpp`, include निर्देशांमध्ये ही नवीन हेडर फाइल जोडा:

    ```cpp
    #include "speech_to_text.h"
    ```

1. इनिशियलाइझ करा `SpeechToText` क्लासच्या शेवटी `setup` फंक्शन, नंतर `mic.init` कॉल, पण त्याआधी `Ready` सिरियल मॉनिटरवर लिहिले जाते:

    ```cpp
    speechToText.init();
    ```

### कार्य - फ्लॅश मेमरीमधून ऑडिओ वाचा

1. या धड्याच्या आधीच्या भागात ऑडिओ फ्लॅश मेमरीमध्ये रेकॉर्ड केला होता. हा ऑडिओ Speech Services REST API ला पाठवावा लागेल, त्यामुळे तो फ्लॅश मेमरीमधून वाचावा लागेल. तो मेमरीमधील बफरमध्ये लोड करता येणार नाही, कारण तो खूप मोठा असेल. REST कॉल करणारा `HTTPClient` क्लास Arduino Stream वापरून डेटा स्ट्रीम करू शकतो - हा एक असा क्लास आहे जो डेटाचे छोटे तुकडे लोड करून विनंतीचा भाग म्हणून ते एकावेळी एक पाठवू शकतो. प्रत्येक वेळी तुम्ही स्ट्रीमवर कॉल करता `read` तेव्हा ते डेटाचा पुढचा ब्लॉक परत करते. फ्लॅश मेमरीमधून वाचू शकणारा Arduino stream तयार करता येतो. नावाची नवीन फाइल तयार करा `flash_stream.h` मध्ये `src` फोल्डर, आणि त्यात खालील कोड जोडा:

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

    हे घोषित करते `FlashStream` क्लास, जो Arduino `Stream` क्लासपासून व्युत्पन्न केला आहे. हा एक abstract क्लास आहे - क्लासचा इन्स्टन्स तयार करण्यापूर्वी त्यापासून व्युत्पन्न केलेल्या क्लासेसना काही मेथड्स लागू कराव्या लागतात, आणि या क्लासमध्ये त्या मेथड्स परिभाषित केल्या आहेत.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. खालील फील्ड जोडा `private` विभाग:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    यामुळे फ्लॅश मेमरीमधून वाचलेला डेटा साठवण्यासाठी तात्पुरता बफर परिभाषित होतो. तसेच बफरमधून वाचताना सध्याचे स्थान, फ्लॅश मेमरीमधून वाचायचा सध्याचा पत्ता आणि फ्लॅश मेमरी डिव्हाइस साठवण्यासाठी फील्ड्स परिभाषित होतात.

1. मध्ये `private` विभागात, खालील मेथड जोडा:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    हा कोड फ्लॅश मेमरीमधील सध्याच्या पत्त्यावरून वाचतो आणि डेटा बफरमध्ये साठवतो. त्यानंतर तो पत्ता वाढवतो, त्यामुळे पुढील कॉल मेमरीचा पुढचा ब्लॉक वाचतो. बफरचा आकार, REST API ला एका वेळी पाठवला जाणारा सर्वात मोठा डेटा तुकडा लक्षात घेऊन ठरवला जातो `HTTPClient` पाठवेल.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. मध्ये `public` या क्लासच्या विभागात, कन्स्ट्रक्टर जोडा:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    हा कन्स्ट्रक्टर फ्लॅश मेमरी ब्लॉकच्या सुरुवातीपासून वाचन सुरू करण्यासाठी सर्व फील्ड्स सेट करतो आणि डेटाचा पहिला तुकडा बफरमध्ये लोड करतो.

1. लागू करा `write` मेथड. हा स्ट्रीम फक्त डेटा वाचेल, त्यामुळे ही मेथड काहीही न करता 0 परत करू शकते:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. लागू करा `peek` मेथड. ही स्ट्रीम पुढे न सरकवता सध्याच्या स्थानावरील डेटा परत करते. कॉल केल्यावर `peek` स्ट्रीममधून डेटा वाचला जात नसल्यास, प्रत्येक वेळी तोच डेटा परत मिळेल.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. लागू करा `available` फंक्शन. हे स्ट्रीममधून किती बाइट्स वाचता येतील ते परत करते, किंवा स्ट्रीम पूर्ण झाल्यास -1 परत करते. या क्लाससाठी, कमाल उपलब्ध डेटा HTTPClient च्या तुकड्याच्या आकारापेक्षा जास्त नसेल. HTTP क्लायंटमध्ये हा स्ट्रीम वापरल्यावर, किती डेटा उपलब्ध आहे हे पाहण्यासाठी तो या फंक्शनला कॉल करतो आणि मग REST API ला पाठवण्यासाठी तेवढाच डेटा मागतो. प्रत्येक तुकडा HTTP क्लायंटच्या तुकड्याच्या आकारापेक्षा मोठा नको आहे, त्यामुळे त्यापेक्षा जास्त डेटा उपलब्ध असल्यास तुकड्याचा आकार परत केला जातो. कमी डेटा असल्यास, उपलब्ध डेटा परत केला जातो. सर्व डेटा स्ट्रीम झाल्यावर -1 परत केला जातो.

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

1. लागू करा `read` बफरमधील पुढचा बाइट परत करण्यासाठीची मेथड, आणि स्थान वाढवण्यासाठी. स्थान बफरच्या आकारापेक्षा जास्त झाल्यास, ती फ्लॅश मेमरीमधील पुढील ब्लॉकने बफर भरते आणि स्थान रीसेट करते.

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

1. मध्ये `speech_to_text.h` हेडर फाइलमध्ये, या नवीन हेडर फाइलसाठी include निर्देश जोडा:

    ```cpp
    #include "flash_stream.h"
    ```

### कार्य - स्पीचचे मजकुरात रूपांतर करा

1. REST API द्वारे स्पीच सर्व्हिसला ऑडिओ पाठवून स्पीचचे मजकुरात रूपांतर करता येते. या REST API चे प्रमाणपत्र टोकन जारी करणाऱ्या सेवेसाठीच्या प्रमाणपत्रापेक्षा वेगळे आहे, त्यामुळे हे प्रमाणपत्र परिभाषित करण्यासाठी खालील कोड जोडा `config.h` हेडर फाइलमध्ये:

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

1. लोकेशन नसलेल्या स्पीच URL साठी या फाइलमध्ये एक कॉन्स्टंट जोडा. पूर्ण URL मिळवण्यासाठी नंतर त्यात लोकेशन आणि भाषा जोडली जाईल.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. मध्ये `speech_to_text.h` हेडर फाइलमधील `private` विभागात `SpeechToText` क्लास, स्पीच प्रमाणपत्र वापरणाऱ्या WiFi Client साठी एक फील्ड परिभाषित करा:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. मध्ये `init` मेथडमध्ये, या WiFi Client वर प्रमाणपत्र सेट करा:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. खालील कोड जोडा `public` विभागात `SpeechToText` स्पीचचे मजकुरात रूपांतर करणारी मेथड परिभाषित करण्यासाठीचा क्लास:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. स्पीच प्रमाणपत्रासह कॉन्फिगर केलेला WiFi क्लायंट वापरून आणि लोकेशन व भाषा जोडून सेट केलेला स्पीच URL वापरून HTTP क्लायंट तयार करण्यासाठी या मेथडमध्ये खालील कोड जोडा:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. कनेक्शनवर काही हेडर्स सेट करणे आवश्यक आहे:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    यामुळे अॅक्सेस टोकन वापरून प्रमाणीकरणासाठी हेडर्स सेट होतात, नमुना दर वापरून ऑडिओ फॉरमॅट सेट होतो आणि क्लायंटला निकाल JSON स्वरूपात अपेक्षित असल्याचे सेट होते.

1. यानंतर, REST API कॉल करण्यासाठी खालील कोड जोडा:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    यामुळे एक तयार होते `FlashStream` आणि REST API ला डेटा स्ट्रीम करण्यासाठी त्याचा वापर होतो.

1. याखाली, खालील कोड जोडा:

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

    हा कोड प्रतिसाद कोड तपासतो.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP क्लायंट बंद करण्यासाठी आणि मजकूर परत करण्यासाठी या मेथडच्या शेवटी खालील कोड जोडा:

    ```cpp
    httpClient.end();

    return text;
    ```

1. मध्ये `main.cpp` या नवीनला कॉल करा `convertSpeechToText` मेथडमध्ये `processAudio` फंक्शन, आणि नंतर स्पीचची नोंद सिरियल मॉनिटरवर करा:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. हा कोड बिल्ड करा, तो तुमच्या Wio Terminal वर अपलोड करा आणि सिरियल मॉनिटरद्वारे तपासून पाहा. सिरियल मॉनिटरमध्ये तुम्हाला दिसल्यावर `Ready` C बटण दाबा (डाव्या बाजूचे बटण, पॉवर स्विचच्या सर्वात जवळचे), आणि बोला. 4 सेकंदांचा ऑडिओ कॅप्चर केला जाईल आणि त्यानंतर त्याचे मजकुरात रूपांतर होईल.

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

> 💁 हा कोड येथे मिळेल [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) फोल्डरमध्ये.

😀 तुमचा स्पीचचे मजकुरात रूपांतर करणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->