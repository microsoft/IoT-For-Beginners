# ចាត់ថ្នាក់រូបភាព - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងផ្ញើរូបភាពដែលថតដោយកាមេរ៉ាទៅសេវា Custom Vision ដើម្បីចាត់ថ្នាក់វា។

## ចាត់ថ្នាក់រូបភាព

សេវា Custom Vision មាន REST API ដែលអ្នកអាចហៅពី Wio Terminal ដើម្បីចាត់ថ្នាក់រូបភាព។ REST API នេះប្រើការតភ្ជាប់ HTTPS ដែលជាការតភ្ជាប់ HTTP មានសុវត្ថិភាព។

នៅពេលធ្វើអន្តរកម្មជាមួយចំណុចបញ្ចប់ HTTPS កូដរបស់ម៉ាស៊ីនភ្ញៀវត្រូវស្នើសុំវិញ្ញាបនបត្រសោសាធារណៈពីម៉ាស៊ីនមេដែលកំពុងចូលប្រើ ហើយប្រើវិញ្ញាបនបត្រនោះដើម្បីអ៊ិនគ្រីបចរាចរណ៍ដែលវាផ្ញើ។ កម្មវិធីរុករកតាមអ៊ីនធឺណិតរបស់អ្នកធ្វើបែបនេះដោយស្វ័យប្រវត្តិ ប៉ុន្តែមីក្រូកុងត្រូល័រមិនធ្វើដូច្នោះទេ។ អ្នកត្រូវស្នើសុំវិញ្ញាបនបត្រនេះដោយដៃ ហើយប្រើវាដើម្បីបង្កើតការតភ្ជាប់សុវត្ថិភាពទៅ REST API។ វិញ្ញាបនបត្រទាំងនេះមិនផ្លាស់ប្តូរទេ ដូច្នេះនៅពេលដែលអ្នកមានវិញ្ញាបនបត្រហើយ អ្នកអាចសរសេរកូដវាដាក់ក្នុងកម្មវិធីរបស់អ្នកដោយផ្ទាល់។

វិញ្ញាបនបត្រទាំងនេះមានសោសាធារណៈ ហើយមិនចាំបាច់រក្សាជាសម្ងាត់ទេ។ អ្នកអាចប្រើវានៅក្នុងកូដប្រភពរបស់អ្នក ហើយចែករំលែកវាជាសាធារណៈនៅកន្លែងដូចជា GitHub។

### កិច្ចការ - រៀបចំម៉ាស៊ីនភ្ញៀវ SSL

1. បើក `fruit-quality-detector` គម្រោង app ប្រសិនបើវាមិនទាន់បើក។

1. បើក `config.h` ឯកសារ header ហើយបន្ថែមកូដខាងក្រោម៖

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

    នេះគឺជា *វិញ្ញាបនបត្រ Microsoft Azure DigiCert Global Root G2* - វាជាវិញ្ញាបនបត្រមួយក្នុងចំណោមវិញ្ញាបនបត្រដែលសេវា Azure ជាច្រើនប្រើទូទាំងពិភពលោក។

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > លទ្ធផលនឹងរាយបញ្ជីវិញ្ញាបនបត្រ DigiCert Global Root G2។

1. បើក `main.cpp` ហើយបន្ថែមសេចក្តីណែនាំ include ខាងក្រោម៖

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. នៅខាងក្រោមសេចក្តីណែនាំ include សូមប្រកាស instance នៃ `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    ថ្នាក់នេះមានកូដសម្រាប់ទាក់ទងជាមួយចំណុចបញ្ចប់គេហទំព័រតាមរយៈ HTTPS។

1. នៅក្នុង `connectWiFi` method សូមកំណត់ WiFiClientSecure ឱ្យប្រើវិញ្ញាបនបត្រ DigiCert Global Root G2៖

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### កិច្ចការ - ចាត់ថ្នាក់រូបភាព

1. បន្ថែមកូដខាងក្រោមជាបន្ទាត់បន្ថែមទៅក្នុង `lib_deps` បញ្ជីនៅក្នុងឯកសារ `platformio.ini` ៖

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    វានាំចូល [ArduinoJson](https://arduinojson.org)ដែលជាបណ្ណាល័យ JSON សម្រាប់ Arduino ហើយនឹងត្រូវប្រើដើម្បីឌិកូដការឆ្លើយតប JSON ពី REST API។

1. នៅក្នុង `config.h`បន្ថែមថេរសម្រាប់ URL ព្យាករណ៍ និង Key ពីសេវា Custom Vision៖

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    ជំនួស `<PREDICTION_URL>` ដោយ URL ព្យាករណ៍ពី Custom Vision។ ជំនួស `<PREDICTION_KEY>` ដោយ prediction key។

1. នៅក្នុង `main.cpp`បន្ថែមសេចក្តីណែនាំ include សម្រាប់បណ្ណាល័យ ArduinoJson៖

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. បន្ថែមមុខងារខាងក្រោមទៅក្នុង `main.cpp`នៅពីលើមុខងារ `buttonPressed` ។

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

    កូដនេះចាប់ផ្តើមដោយប្រកាស `HTTPClient` - ថ្នាក់មួយដែលមាន method សម្រាប់ធ្វើអន្តរកម្មជាមួយ REST API។ បន្ទាប់មក វាភ្ជាប់ម៉ាស៊ីនភ្ញៀវទៅ URL ព្យាករណ៍ ដោយប្រើ instance `WiFiClientSecure` ដែលបានរៀបចំដោយប្រើសោសាធារណៈ Azure។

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

    ចំណុចសំខាន់នៅទីនេះគឺ `predictions` អារេ។ វាមានលទ្ធផលព្យាករណ៍ ដោយមានធាតុមួយសម្រាប់ស្លាកនីមួយៗ ដែលរួមមានឈ្មោះស្លាក និងប្រូបាប៊ីលីតេ។ ប្រូបាប៊ីលីតេដែលបានត្រឡប់មកវិញគឺជាលេខចំនួនទសភាគពី 0-1 ដែល 0 មានន័យថាមានឱកាស 0% ដែលត្រូវនឹងស្លាក ហើយ 1 មានន័យថាមានឱកាស 100%។

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. នៅក្នុងមុខងារ `buttonPressed` សូមជំនួសកូដដែលរក្សាទុកទៅ SD card ដោយការហៅទៅកាន់ `classifyImage`ឬបន្ថែមវាបន្ទាប់ពីសរសេររូបភាពរួច ប៉ុន្តែ **មុន** ពេលលុប buffer៖

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 ប្រសិនបើអ្នកជំនួសកូដដែលរក្សាទុកទៅ SD card អ្នកអាចសម្អាតកូដរបស់អ្នកដោយលុបមុខងារ `setupSDCard` និង `saveToSDCard` ចេញ។

1. បង្ហោះ ហើយដំណើរការកូដរបស់អ្នក។ តម្រង់កាមេរ៉ាទៅផ្លែឈើខ្លះ រួចចុចប៊ូតុង C។ អ្នកនឹងឃើញលទ្ធផលនៅក្នុង serial monitor៖

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    អ្នកនឹងអាចមើលឃើញរូបភាពដែលបានថត និងតម្លៃទាំងនេះនៅក្នុងផ្ទាំង **ការព្យាករណ៍** នៅក្នុង Custom Vision។

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/km/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) ។

😀 កម្មវិធីចាត់ថ្នាក់គុណភាពផ្លែឈើរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->