# ပုံတစ်ပုံကို အမျိုးအစားခွဲခြားခြင်း - Wio Terminal

ဤသင်ခန်းစာအပိုင်းတွင် ကင်မရာဖြင့် ရိုက်ကူးထားသောပုံကို Custom Vision ဝန်ဆောင်မှုထံ ပို့ပြီး အမျိုးအစားခွဲခြားမည်ဖြစ်သည်။

## ပုံတစ်ပုံကို အမျိုးအစားခွဲခြားခြင်း

Custom Vision ဝန်ဆောင်မှုတွင် Wio Terminal မှ ပုံများကို အမျိုးအစားခွဲခြားရန် ခေါ်ဆိုနိုင်သော REST API တစ်ခုရှိသည်။ ဤ REST API ကို HTTPS ချိတ်ဆက်မှုဖြင့် အသုံးပြုသည်။ HTTPS သည် လုံခြုံသော HTTP ချိတ်ဆက်မှုဖြစ်သည်။

HTTPS endpoint များနှင့် အပြန်အလှန်လုပ်ဆောင်ရာတွင် client က ဝင်ရောက်အသုံးပြုမည့် server ထံမှ အများသုံးသော့လက်မှတ်ကို တောင်းခံပြီး ၎င်းကို အသုံးပြု၍ ပေးပို့မည့်အသွားအလာကို စာဝှက်ရန် လိုအပ်သည်။ သင့်ဝဘ်ဘရောက်ဇာက ဤအလုပ်ကို အလိုအလျောက်လုပ်ဆောင်ပေးသော်လည်း microcontroller များက မလုပ်ဆောင်ပေးပါ။ ဤလက်မှတ်ကို ကိုယ်တိုင်တောင်းခံပြီး REST API သို့ လုံခြုံသောချိတ်ဆက်မှုတစ်ခု ဖန်တီးရန် အသုံးပြုရမည်။ ဤလက်မှတ်များသည် မပြောင်းလဲသောကြောင့် လက်မှတ်တစ်ခုရရှိပြီးသည်နှင့် ၎င်းကို သင့်အက်ပ်လီကေးရှင်းတွင် တိုက်ရိုက်ထည့်သွင်းထားနိုင်သည်။

ဤလက်မှတ်များတွင် အများသုံးသော့များပါဝင်ပြီး လုံခြုံစွာထိန်းသိမ်းထားရန် မလိုအပ်ပါ။ ၎င်းတို့ကို သင့် source code တွင် အသုံးပြုနိုင်သည့်အပြင် GitHub ကဲ့သို့သော နေရာများတွင် အများမြင်နိုင်အောင် မျှဝေနိုင်သည်။

### လုပ်ဆောင်ရန် - SSL client ကို စနစ်ထည့်သွင်းပါ

1. ဖွင့်ပါ `fruit-quality-detector` app ပရောဂျက်ကို မဖွင့်ရသေးပါက။

1. ဖွင့်ပါ `config.h` header ဖိုင်ကိုဖွင့်ပြီး အောက်ပါတို့ကို ထည့်ပါ။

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

    ဤသည်မှာ *Microsoft Azure DigiCert Global Root G2 လက်မှတ်* ဖြစ်သည်။ ၎င်းသည် ကမ္ဘာတစ်ဝန်းရှိ Azure ဝန်ဆောင်မှုများစွာ အသုံးပြုသော လက်မှတ်များအနက် တစ်ခုဖြစ်သည်။

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > ထွက်လာသောရလဒ်တွင် DigiCert Global Root G2 လက်မှတ်ကို ဖော်ပြမည်ဖြစ်သည်။

1. ဖွင့်ပြီး `main.cpp` အောက်ပါ include directive ကို ထည့်ပါ။

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include directive များအောက်တွင် အောက်ပါတစ်ခုကို ကြေညာပါ `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    ဤ class တွင် HTTPS မှတစ်ဆင့် ဝဘ် endpoint များနှင့် ဆက်သွယ်ရန် ကုဒ်ပါဝင်သည်။

1. method တွင် WiFiClientSecure ကို DigiCert Global Root G2 လက်မှတ် အသုံးပြုရန် သတ်မှတ်ပါ။ `connectWiFi` နည်းလမ်းတွင်

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### လုပ်ဆောင်ရန် - ပုံတစ်ပုံကို အမျိုးအစားခွဲခြားပါ

1. အောက်ပါတို့ကို နောက်ထပ်တစ်ကြောင်းအဖြစ် ထည့်ပါ `lib_deps` စာရင်းထဲသို့ `platformio.ini` ဖိုင်တွင်။

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ဤအရာက [ArduinoJson](https://arduinojson.org)ကို ထည့်သွင်းပေးသည်။ ၎င်းသည် Arduino JSON library ဖြစ်ပြီး REST API မှ JSON တုံ့ပြန်ချက်ကို ဖတ်ရှုရန် အသုံးပြုမည်ဖြစ်သည်။

1. တွင် `config.h`Custom Vision ဝန်ဆောင်မှုမှ prediction URL နှင့် Key အတွက် constants များကို ထည့်ပါ။

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    ကို အစားထိုးပါ `<PREDICTION_URL>` Custom Vision မှ prediction URL ဖြင့် အစားထိုးပါ။ အစားထိုးပါ `<PREDICTION_KEY>` prediction key ဖြင့်။

1. တွင် `main.cpp`ArduinoJson library အတွက် include directive ကို ထည့်ပါ။

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. အောက်ပါ function ကို ထည့်ပါ `main.cpp`အထက်တွင် `buttonPressed` function ကို။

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

    ဤကုဒ်သည် အောက်ပါတစ်ခုကို ကြေညာခြင်းဖြင့် စတင်သည် `HTTPClient` - ၎င်းသည် REST API များနှင့် အပြန်အလှန်လုပ်ဆောင်ရန် method များပါဝင်သော class ဖြစ်သည်။ ထို့နောက် Azure အများသုံးသော့ဖြင့် စနစ်ထည့်သွင်းထားသော `WiFiClientSecure` instance ကို အသုံးပြုပြီး client ကို prediction URL နှင့် ချိတ်ဆက်ပေးသည်။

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

    ဤနေရာတွင် အရေးကြီးသည့်အပိုင်းမှာ `predictions` array ဖြစ်သည်။ ၎င်းတွင် ခန့်မှန်းရလဒ်များပါဝင်ပြီး tag တစ်ခုစီအတွက် tag အမည်နှင့် ဖြစ်နိုင်ခြေတန်ဖိုး ပါဝင်သော entry တစ်ခုစီ ရှိသည်။ ပြန်ပေးသော ဖြစ်နိုင်ခြေတန်ဖိုးများသည် 0 မှ 1 အထိရှိသော floating point ကိန်းဂဏန်းများဖြစ်သည်။ 0 သည် ထို tag နှင့် ကိုက်ညီနိုင်ခြေ 0% ရှိခြင်းဖြစ်ပြီး 1 သည် 100% ရှိခြင်းဖြစ်သည်။

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. ရှိ `buttonPressed` function တွင် SD card သို့ သိမ်းဆည်းသည့်ကုဒ်ကို အောက်ပါခေါ်ဆိုမှုဖြင့် အစားထိုးပါ `classifyImage`သို့မဟုတ် ပုံကို ရေးသားပြီးနောက် ထည့်ပါ၊ သို့သော် **မတိုင်မီ** buffer ကို ဖျက်ပစ်ပါ။

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 SD card သို့ သိမ်းဆည်းသည့်ကုဒ်ကို အစားထိုးပါက အောက်ပါတို့ကို ဖယ်ရှားပြီး ကုဒ်ကို ရှင်းလင်းနိုင်သည် `setupSDCard` နှင့် `saveToSDCard` function များ။

1. သင့်ကုဒ်ကို အပ်လုဒ်လုပ်ပြီး အလုပ်လုပ်စေပါ။ ကင်မရာကို သစ်သီးအချို့ဘက်သို့ ဦးတည်ပြီး C ခလုတ်ကို နှိပ်ပါ။ serial monitor တွင် ရလဒ်ကို မြင်ရမည်ဖြစ်သည်။

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    ရိုက်ကူးထားသောပုံနှင့် ဤတန်ဖိုးများကို Custom Vision ရှိ **Predictions** တဘ်တွင် မြင်နိုင်မည်ဖြစ်သည်။

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/my/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> ဤကုဒ်ကို အောက်ပါဖိုင်တွဲတွင် ရှာတွေ့နိုင်သည် [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) ဖိုင်တွဲ။

😀 သင့်သစ်သီးအရည်အသွေး အမျိုးအစားခွဲခြားသည့် ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->