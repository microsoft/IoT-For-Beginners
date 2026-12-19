# Kuainisha picha - Wio Terminal

Katika sehemu hii ya somo, utatuma picha iliyonaswa na kamera kwenye huduma ya Custom Vision ili kuainisha picha hiyo.

## Kuainisha picha

Huduma ya Custom Vision ina REST API unayoweza kupiga simu kutoka kwa Wio Terminal ili kuainisha picha. REST API hii hufikiwa kupitia muunganisho wa HTTPS - muunganisho salama wa HTTP.

Unapotumia miisho ya HTTPS, msimbo wa mteja unahitaji kuomba cheti cha ufunguo wa umma kutoka kwa seva inayofikiwa, kisha kukitumia kusimba trafiki inayotuma. Kivinjari chako hufanya hivi kiotomatiki, lakini vidhibiti vidogo havifanyi hivyo. Utahitaji kuomba cheti hiki mwenyewe na kukitumia kuunda muunganisho salama wa REST API. Vyeti hivi havibadiliki, kwa hivyo ukishapata cheti, unaweza kukiweka moja kwa moja kwenye programu yako.

Vyeti hivi vina funguo za umma, na havihitaji kuwekwa salama. Unaweza kuvitumia katika msimbo wako wa chanzo na kuvishiriki hadharani katika sehemu kama GitHub.

### Kazi - sanidi mteja wa SSL

1. Fungua `fruit-quality-detector` mradi wa app ikiwa bado haujafunguliwa.

1. Fungua `config.h` faili ya kichwa, na uongeze yafuatayo:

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

    Hiki ni cheti cha *Microsoft Azure DigiCert Global Root G2* - ni mojawapo ya vyeti vinavyotumiwa na huduma nyingi za Azure duniani kote.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > Matokeo yataorodhesha cheti cha DigiCert Global Root G2.

1. Fungua `main.cpp` na uongeze agizo lifuatalo la include:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Chini ya maagizo ya include, tangaza mfano wa `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    Darasa hili lina msimbo wa kuwasiliana na miisho ya wavuti kupitia HTTPS.

1. Katika mbinu ya `connectWiFi` , sanidi WiFiClientSecure itumie cheti cha DigiCert Global Root G2:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Kazi - ainisha picha

1. Ongeza yafuatayo kama mstari wa ziada kwenye orodha ya `lib_deps` katika faili ya `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Hii huingiza [ArduinoJson](https://arduinojson.org), maktaba ya JSON ya Arduino, itakayotumiwa kufasiri jibu la JSON kutoka kwa REST API.

1. Katika `config.h`, ongeza vibadilishi vya kudumu vya URL ya utabiri na Ufunguo kutoka kwa huduma ya Custom Vision:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    Badilisha `<PREDICTION_URL>` kwa URL ya utabiri kutoka Custom Vision. Badilisha `<PREDICTION_KEY>` kwa ufunguo wa utabiri.

1. Katika `main.cpp`, ongeza agizo la include la maktaba ya ArduinoJson:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Ongeza chaguo la kukokotoa lifuatalo kwenye `main.cpp`, juu ya chaguo la kukokotoa la `buttonPressed` .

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

    Msimbo huu huanza kwa kutangaza `HTTPClient` - darasa lenye mbinu za kuingiliana na REST API. Kisha huunganisha mteja kwenye URL ya utabiri kwa kutumia mfano wa `WiFiClientSecure` uliowekwa kwa kutumia ufunguo wa umma wa Azure.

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

    Sehemu muhimu hapa ni safu ya `predictions` . Hii ina utabiri, ikiwa na kipengee kimoja kwa kila lebo chenye jina la lebo na uwezekano. Uwezekano unaorejeshwa ni nambari za desimali kati ya 0-1, ambapo 0 ni uwezekano wa 0% wa kulingana na lebo, na 1 ni uwezekano wa 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. Katika chaguo la kukokotoa la `buttonPressed` , badilisha msimbo unaohifadhi kwenye kadi ya SD kwa mwito wa `classifyImage`, au uiongeze baada ya picha kuandikwa, lakini **kabla ya** kufuta bafa:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 Ukibadilisha msimbo unaohifadhi kwenye kadi ya SD, unaweza kurahisisha msimbo wako kwa kuondoa chaguo za kukokotoa za `setupSDCard` na `saveToSDCard` .

1. Pakia na uendeshe msimbo wako. Elekeza kamera kwenye baadhi ya matunda na ubonyeze kitufe cha C. Utaona matokeo kwenye kifuatiliaji cha mfululizo:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Utaweza kuona picha iliyopigwa na thamani hizi katika kichupo cha **Utabiri** katika Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/sw/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Unaweza kupata msimbo huu katika folda ya [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) .

😀 Programu yako ya kuainisha ubora wa matunda imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->