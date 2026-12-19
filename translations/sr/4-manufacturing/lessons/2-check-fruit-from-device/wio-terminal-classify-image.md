# Класификовање слике — Wio Terminal

У овом делу лекције послаћете слику снимљену камером услузи Custom Vision да би је класификовала.

## Класификовање слике

Услуга Custom Vision има REST API који можете да позовете са уређаја Wio Terminal ради класификовања слика. Овом REST API-ју се приступа преко HTTPS везе — безбедне HTTP везе.

При комуникацији са HTTPS крајњим тачкама, код клијента мора да затражи сертификат јавног кључа од сервера коме се приступа и да га употреби за шифровање саобраћаја који шаље. Ваш веб-прегледач то ради аутоматски, али микроконтролери то не раде. Мораћете ручно да затражите овај сертификат и да га употребите за успостављање безбедне везе са REST API-јем. Ови сертификати се не мењају, па када прибавите сертификат, можете га директно уписати у своју апликацију.

Ови сертификати садрже јавне кључеве и не морају да се чувају у тајности. Можете да их користите у изворном коду и јавно делите, на пример на GitHub-у.

### Задатак — подесите SSL клијент

1. Отворите `fruit-quality-detector` пројекат app, ако већ није отворен.

1. Отворите `config.h` датотеку заглавља и додајте следеће:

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

    Ово је *сертификат Microsoft Azure DigiCert Global Root G2* — то је један од сертификата које користе многе Azure услуге широм света.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > Излаз ће приказати сертификат DigiCert Global Root G2.

1. Отворите `main.cpp` и додајте следећу директиву include:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Испод директива include декларишите инстанцу класе `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    Ова класа садржи код за комуникацију са веб крајњим тачкама преко HTTPS-а.

1. У методи `connectWiFi` подесите WiFiClientSecure да користи сертификат DigiCert Global Root G2:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Задатак — класификујте слику

1. Додајте следећи ред као додатни ред у `lib_deps` листу у датотеци `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ово увози библиотеку [ArduinoJson](https://arduinojson.org), Arduino библиотеку за JSON, која ће се користити за декодирање JSON одговора REST API-ја.

1. У `config.h`додајте константе за URL предвиђања и кључ из услуге Custom Vision:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    Замените `<PREDICTION_URL>` URL-ом предвиђања из услуге Custom Vision. Замените `<PREDICTION_KEY>` кључем за предвиђање.

1. У `main.cpp`додајте директиву include за библиотеку ArduinoJson:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Додајте следећу функцију у `main.cpp`, изнад функције `buttonPressed` .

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

    Овај код почиње декларисањем инстанце класе `HTTPClient` — класе која садржи методе за интеракцију са REST API-јима. Затим повезује клијента са URL-ом за предвиђање, користећи инстанцу `WiFiClientSecure` која је подешена са јавним кључем Azure-а.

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

    Најважнији део овде је низ `predictions` . Он садржи предвиђања, са једним уносом за сваку ознаку, који садржи назив ознаке и вероватноћу. Враћене вероватноће су децимални бројеви од 0 до 1, где 0 значи 0% шансе да се ознака подудара, а 1 значи 100% шансе.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. У функцији `buttonPressed` или замените код који чува слику на SD картици позивом функције `classifyImage`, или је додајте након што се слика упише, али **пре** него што се бафер избрише:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 Ако замените код који чува слику на SD картици, можете да поједноставите код уклањањем функција `setupSDCard` и `saveToSDCard` .

1. Отпремите и покрените код. Усмерите камеру ка воћу и притисните дугме C. Излаз ћете видети у серијском монитору:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Моћи ћете да видите снимљену слику и ове вредности на картици **Предвиђања** у услузи Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/sr/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Овај код можете да пронађете у фасцикли [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) .

😀 Ваш програм за класификовање квалитета воћа успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->