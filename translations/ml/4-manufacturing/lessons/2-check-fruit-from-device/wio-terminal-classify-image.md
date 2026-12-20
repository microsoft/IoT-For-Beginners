# ഒരു ചിത്രം വർഗ്ഗീകരിക്കുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, ക്യാമറ പകർത്തിയ ചിത്രം വർഗ്ഗീകരിക്കുന്നതിനായി Custom Vision സേവനത്തിലേക്ക് അയയ്ക്കും.

## ഒരു ചിത്രം വർഗ്ഗീകരിക്കുക

ചിത്രങ്ങൾ വർഗ്ഗീകരിക്കാൻ Wio Terminal-ൽ നിന്ന് വിളിക്കാവുന്ന ഒരു REST API Custom Vision സേവനത്തിലുണ്ട്. ഈ REST API HTTPS കണക്ഷൻ വഴിയാണ് ആക്സസ് ചെയ്യുന്നത് - സുരക്ഷിതമായ HTTP കണക്ഷൻ.

HTTPS എൻഡ്‌പോയിന്റുകളുമായി ഇടപഴകുമ്പോൾ, ആക്സസ് ചെയ്യുന്ന സെർവറിൽ നിന്ന് പബ്ലിക് കീ സർട്ടിഫിക്കറ്റ് ക്ലയന്റ് കോഡ് അഭ്യർത്ഥിക്കുകയും അയയ്ക്കുന്ന ട്രാഫിക് എൻക്രിപ്റ്റ് ചെയ്യാൻ അത് ഉപയോഗിക്കുകയും വേണം. നിങ്ങളുടെ വെബ് ബ്രൗസർ ഇത് സ്വയമേവ ചെയ്യുന്നു, എന്നാൽ മൈക്രോകൺട്രോളറുകൾ അങ്ങനെ ചെയ്യുന്നില്ല. ഈ സർട്ടിഫിക്കറ്റ് നിങ്ങൾ സ്വയം അഭ്യർത്ഥിച്ച് REST API-യിലേക്ക് സുരക്ഷിതമായ കണക്ഷൻ സൃഷ്ടിക്കാൻ അത് ഉപയോഗിക്കണം. ഈ സർട്ടിഫിക്കറ്റുകൾ മാറില്ല, അതിനാൽ ഒരിക്കൽ സർട്ടിഫിക്കറ്റ് ലഭിച്ചാൽ അത് നിങ്ങളുടെ ആപ്ലിക്കേഷനിൽ ഹാർഡ്-കോഡ് ചെയ്യാം.

ഈ സർട്ടിഫിക്കറ്റുകളിൽ പബ്ലിക് കീകൾ അടങ്ങിയിരിക്കുന്നു, അവ രഹസ്യമായി സൂക്ഷിക്കേണ്ടതില്ല. അവ നിങ്ങളുടെ സോഴ്‌സ് കോഡിൽ ഉപയോഗിക്കുകയും GitHub പോലുള്ള ഇടങ്ങളിൽ പരസ്യമായി പങ്കിടുകയും ചെയ്യാം.

### ചുമതല - ഒരു SSL ക്ലയന്റ് സജ്ജീകരിക്കുക

1. തുറക്കുക `fruit-quality-detector` ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ app പ്രോജക്റ്റ്.

1. തുറക്കുക `config.h` ഹെഡർ ഫയൽ, തുടർന്ന് താഴെപ്പറയുന്നവ ചേർക്കുക:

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

    ഇതാ *Microsoft Azure DigiCert Global Root G2 സർട്ടിഫിക്കറ്റ്* - ആഗോളതലത്തിൽ നിരവധി Azure സേവനങ്ങൾ ഉപയോഗിക്കുന്ന സർട്ടിഫിക്കറ്റുകളിൽ ഒന്നാണിത്.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > ഔട്ട്പുട്ടിൽ DigiCert Global Root G2 സർട്ടിഫിക്കറ്റ് കാണിക്കും.

1. തുറക്കുക `main.cpp` താഴെപ്പറയുന്ന include നിർദ്ദേശം ചേർക്കുക:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include നിർദ്ദേശങ്ങൾക്ക് താഴെ, ഇതിന്റെ ഒരു instance പ്രഖ്യാപിക്കുക `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    HTTPS വഴി വെബ് എൻഡ്‌പോയിന്റുകളുമായി ആശയവിനിമയം നടത്താനുള്ള കോഡ് ഈ ക്ലാസിലുണ്ട്.

1. ലെ `connectWiFi` രീതിയിൽ, DigiCert Global Root G2 സർട്ടിഫിക്കറ്റ് ഉപയോഗിക്കുന്നതിന് WiFiClientSecure സജ്ജമാക്കുക:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### ചുമതല - ഒരു ചിത്രം വർഗ്ഗീകരിക്കുക

1. താഴെപ്പറയുന്നവ ഒരു അധിക വരിയായി ചേർക്കുക `lib_deps` ലെ ലിസ്റ്റിലേക്ക് `platformio.ini` ഫയൽ:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ഇത് ഇറക്കുമതി ചെയ്യുന്നു [ArduinoJson](https://arduinojson.org), ഒരു Arduino JSON ലൈബ്രറി; REST API-യിൽ നിന്നുള്ള JSON പ്രതികരണം ഡീകോഡ് ചെയ്യാൻ ഇത് ഉപയോഗിക്കും.

1. ൽ `config.h`, Custom Vision സേവനത്തിൽ നിന്നുള്ള പ്രവചന URL-നും കീയ്ക്കുമായി സ്ഥിരാങ്കങ്ങൾ ചേർക്കുക:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    മാറ്റിസ്ഥാപിക്കുക `<PREDICTION_URL>` Custom Vision-ൽ നിന്നുള്ള പ്രവചന URL ഉപയോഗിച്ച്. മാറ്റിസ്ഥാപിക്കുക `<PREDICTION_KEY>` പ്രവചന കീ ഉപയോഗിച്ച്.

1. ൽ `main.cpp`, ArduinoJson ലൈബ്രറിയ്ക്കുള്ള include നിർദ്ദേശം ചേർക്കുക:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. താഴെപ്പറയുന്ന ഫംഗ്ഷൻ ചേർക്കുക `main.cpp`, ഇതിന് മുകളിൽ `buttonPressed` ഫംഗ്ഷൻ.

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

    ഈ കോഡ് ആദ്യം ഒരു പ്രഖ്യാപിച്ചുകൊണ്ട് തുടങ്ങുന്നു `HTTPClient` - REST API-കളുമായി ഇടപഴകാനുള്ള മെത്തഡുകൾ ഉൾക്കൊള്ളുന്ന ഒരു ക്ലാസ്. തുടർന്ന്, ഉപയോഗിച്ച് ക്ലയന്റിനെ പ്രവചന URL-ലേക്ക് ബന്ധിപ്പിക്കുന്നു `WiFiClientSecure` Azure പബ്ലിക് കീ ഉപയോഗിച്ച് സജ്ജീകരിച്ച instance.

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

    ഇവിടെയുള്ള പ്രധാന ഭാഗം `predictions` അറേയാണ്. ഇതിൽ പ്രവചനങ്ങൾ അടങ്ങിയിരിക്കുന്നു; ഓരോ ടാഗിനും ടാഗിന്റെ പേരും സാധ്യതയും ഉൾക്കൊള്ളുന്ന ഒരു എൻട്രിയുണ്ടാകും. ലഭിക്കുന്ന സാധ്യതകൾ 0-1 വരെയുള്ള ഫ്ലോട്ടിങ്-പോയിന്റ് സംഖ്യകളാണ്. 0 എന്നാൽ ടാഗുമായി പൊരുത്തപ്പെടാനുള്ള സാധ്യത 0%, 1 എന്നാൽ 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. ലെ `buttonPressed` ഫംഗ്ഷനിൽ, SD കാർഡിലേക്ക് സംരക്ഷിക്കുന്ന കോഡിനു പകരം ഇതിലേക്കുള്ള ഒരു കോൾ ചേർക്കുക `classifyImage`, അല്ലെങ്കിൽ ചിത്രം എഴുതിയതിന് ശേഷം ചേർക്കുക, പക്ഷേ **മുമ്പ്** ബഫർ ഇല്ലാതാക്കുന്നതിനുമുമ്പ്:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 SD കാർഡിലേക്ക് സംരക്ഷിക്കുന്ന കോഡിനു പകരം മറ്റൊരു കോഡ് ചേർത്താൽ, നിങ്ങളുടെ കോഡ് വൃത്തിയാക്കാൻ ഇവ നീക്കം ചെയ്യാം: `setupSDCard` കൂടാതെ `saveToSDCard` ഫംഗ്ഷനുകൾ.

1. നിങ്ങളുടെ കോഡ് അപ്‌ലോഡ് ചെയ്ത് പ്രവർത്തിപ്പിക്കുക. ക്യാമറ കുറച്ച് പഴങ്ങൾക്കു നേരെ ചൂണ്ടി C ബട്ടൺ അമർത്തുക. സീരിയൽ മോണിറ്ററിൽ ഔട്ട്പുട്ട് കാണാം:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    എടുത്ത ചിത്രവും ഈ മൂല്യങ്ങളും **പ്രവചനങ്ങൾ** Custom Vision-ലെ ടാബിൽ കാണാം.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ml/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> ഈ കോഡ് ഇവിടെ കണ്ടെത്താം: [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) ഫോൾഡർ.

😀 നിങ്ങളുടെ പഴങ്ങളുടെ ഗുണനിലവാരം വർഗ്ഗീകരിക്കുന്ന പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->