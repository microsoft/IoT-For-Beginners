# Pag&#45;uuri ng larawan &#45; Wio Terminal

Sa bahaging ito ng aralin, ipapadala mo sa serbisyo ng Custom Vision ang larawang nakunan ng camera upang maiuri ito&#46;

## Pag&#45;uuri ng larawan

May REST API ang serbisyo ng Custom Vision na maaari mong tawagin mula sa Wio Terminal upang mag&#45;uri ng mga larawan&#46; Ina&#45;access ang REST API na ito sa pamamagitan ng koneksiyong HTTPS &#45; isang ligtas na koneksiyong HTTP&#46;

Kapag nakikipag&#45;ugnayan sa mga HTTPS endpoint, kailangang hilingin ng client code ang sertipiko ng pampublikong susi mula sa server na ina&#45;access, at gamitin ito upang i&#45;encrypt ang trapikong ipinapadala nito&#46; Awtomatikong ginagawa ito ng web browser mo, pero hindi ito nagagawa ng mga microcontroller&#46; Kakailanganin mong hilingin nang manu&#45;mano ang sertipikong ito at gamitin ito upang gumawa ng ligtas na koneksiyon sa REST API&#46; Hindi nagbabago ang mga sertipikong ito, kaya kapag mayroon ka na nito, maaari mo itong ilagay nang direkta sa application code mo&#46;

Naglalaman ang mga sertipikong ito ng mga pampublikong susi at hindi kailangang panatilihing lihim&#46; Magagamit mo ang mga ito sa source code mo at maibabahagi sa publiko sa mga lugar tulad ng GitHub&#46;

### Gawain &#45; mag&#45;set up ng SSL client

1. Buksan ang `fruit-quality-detector` proyektong app kung hindi pa ito nakabukas&#46;

1. Buksan ang `config.h` header file, at idagdag ang sumusunod&#58;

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

    Ito ang *Microsoft Azure DigiCert Global Root G2 certificate* &#45; isa ito sa mga sertipikong ginagamit ng maraming serbisyo ng Azure sa buong mundo&#46;

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > Ililista sa output ang DigiCert Global Root G2 certificate&#46;

1. Buksan ang `main.cpp` at idagdag ang sumusunod na include directive&#58;

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Sa ibaba ng mga include directive, magdeklara ng instance ng `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    Naglalaman ang klaseng ito ng code para makipag&#45;ugnayan sa mga web endpoint gamit ang HTTPS&#46;

1. Sa pamamaraang `connectWiFi` itakda ang WiFiClientSecure upang gamitin ang DigiCert Global Root G2 certificate&#58;

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Gawain &#45; mag&#45;uri ng larawan

1. Idagdag ang sumusunod bilang karagdagang linya sa `lib_deps` listahan sa `platformio.ini` file:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ini&#45;import nito ang [ArduinoJson](https://arduinojson.org), isang Arduino JSON library, na gagamitin upang i&#45;decode ang tugon na JSON mula sa REST API&#46;

1. Sa `config.h`magdagdag ng mga constant para sa prediction URL at Key mula sa serbisyo ng Custom Vision&#58;

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    Palitan ang `<PREDICTION_URL>` ng prediction URL mula sa Custom Vision&#46; Palitan ang `<PREDICTION_KEY>` ng prediction key&#46;

1. Sa `main.cpp`magdagdag ng include directive para sa ArduinoJson library&#58;

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Idagdag ang sumusunod na function sa `main.cpp`, sa itaas ng `buttonPressed` function.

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

    Nagsisimula ang code na ito sa pagdedeklara ng isang `HTTPClient` &#45; isang klaseng naglalaman ng mga method para makipag&#45;ugnayan sa mga REST API&#46; Pagkatapos, ikinokonekta nito ang client sa prediction URL gamit ang instance ng `WiFiClientSecure` na na&#45;set up gamit ang pampublikong susi ng Azure&#46;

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

    Ang mahalagang bahagi rito ay ang `predictions` array&#46; Naglalaman ito ng mga prediction, na may isang entry para sa bawat tag na naglalaman ng pangalan ng tag at probabilidad&#46; Mga floating&#45;point na numero mula 0 hanggang 1 ang mga ibinabalik na probabilidad; ang 0 ay nangangahulugang 0% ang posibilidad na tumugma sa tag, at ang 1 ay nangangahulugang 100% ang posibilidad&#46;

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. Sa `buttonPressed` function, palitan ang code na nagse&#45;save sa SD card ng pagtawag sa `classifyImage`, o idagdag ito pagkatapos maisulat ang larawan, ngunit **&#42;&#42;bago&#42;&#42;** matanggal ang buffer&#58;

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 Kung papalitan mo ang code na nagse&#45;save sa SD card, maaari mong pasimplehin ang code mo sa pamamagitan ng pag&#45;alis sa mga function na `setupSDCard` at `saveToSDCard` &#46;

1. I&#45;upload at patakbuhin ang code mo&#46; Itutok ang camera sa ilang prutas at pindutin ang C button&#46; Makikita mo ang output sa serial monitor&#58;

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Makikita mo ang nakuhang larawan at ang mga halagang ito sa tab na **&#42;&#42;Predictions&#42;&#42;** sa Custom Vision&#46;

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/tl/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Makikita mo ang code na ito sa folder na [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) &#46;

😀 Tagumpay ang programa mo sa pag&#45;uuri ng kalidad ng prutas!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->