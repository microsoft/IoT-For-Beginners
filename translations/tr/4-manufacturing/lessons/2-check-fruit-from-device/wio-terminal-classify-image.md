# Görüntüyü sınıflandırma - Wio Terminal

Dersin bu bölümünde, kamerayla çekilen görüntüyü sınıflandırması için Custom Vision hizmetine göndereceksiniz.

## Görüntüyü sınıflandırma

Custom Vision hizmetinde, görüntüleri sınıflandırmak için Wio Terminal'den çağırabileceğiniz bir REST API bulunur. Bu REST API'ye HTTPS bağlantısı, yani güvenli bir HTTP bağlantısı üzerinden erişilir.

HTTPS uç noktalarıyla etkileşim kurarken istemci kodunun, erişilen sunucudan genel anahtar sertifikasını istemesi ve gönderdiği trafiği şifrelemek için bu sertifikayı kullanması gerekir. Web tarayıcınız bunu otomatik olarak yapar, ancak mikrodenetleyiciler yapmaz. Bu sertifikayı elle istemeniz ve REST API'ye güvenli bir bağlantı oluşturmak için kullanmanız gerekir. Bu sertifikalar değişmediğinden, bir sertifikanız olduğunda bunu uygulamanıza sabit kod olarak ekleyebilirsiniz.

Bu sertifikalar genel anahtarlar içerir ve gizli tutulmaları gerekmez. Bunları kaynak kodunuzda kullanabilir ve GitHub gibi yerlerde herkese açık olarak paylaşabilirsiniz.

### Görev - SSL istemcisi kurma

1. Açın `fruit-quality-detector` app projesini henüz açık değilse.

1. Açın `config.h` başlık dosyasını açın ve aşağıdakileri ekleyin:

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

    Bu, *Microsoft Azure DigiCert Global Root G2 sertifikasıdır* - dünya genelinde birçok Azure hizmeti tarafından kullanılan sertifikalardan biridir.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > Çıktıda DigiCert Global Root G2 sertifikası listelenir.

1. Açın `main.cpp` ve aşağıdaki include yönergesini ekleyin:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Include yönergelerinin altına bir `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    örneği tanımlayın. Bu sınıf, HTTPS üzerinden web uç noktalarıyla iletişim kurmak için kod içerir.

1. yönteminde, WiFiClientSecure'ü DigiCert Global Root G2 sertifikasını kullanacak şekilde ayarlayın: `connectWiFi` dosyasında,

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Görev - görüntüyü sınıflandırma

1. Aşağıdakini, `lib_deps` listesine ek bir satır olarak `platformio.ini` dosyasına ekleyin:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Bu, [ArduinoJson](https://arduinojson.org)kitaplığını içe aktarır. Bu bir Arduino JSON kitaplığıdır ve REST API'den gelen JSON yanıtını çözümlemek için kullanılacaktır.

1. içinde, `config.h`Custom Vision hizmetindeki tahmin URL'si ve anahtarı için sabitler ekleyin:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    şunu `<PREDICTION_URL>` Custom Vision'daki tahmin URL'siyle değiştirin. Şunu `<PREDICTION_KEY>` tahmin anahtarıyla değiştirin.

1. içinde, `main.cpp`ArduinoJson kitaplığı için bir include yönergesi ekleyin:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Aşağıdaki işlevi, `main.cpp`içinde, `buttonPressed` işlevinin üzerine ekleyin.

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

    Bu kod, bir `HTTPClient` bildirerek başlar; bu, REST API'leriyle etkileşim kurmaya yönelik yöntemler içeren bir sınıftır. Ardından istemciyi, `WiFiClientSecure` Azure genel anahtarıyla ayarlanmış örneği kullanarak tahmin URL'sine bağlar.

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

    Buradaki önemli bölüm, `predictions` dizisidir. Bu, tahminleri içerir; her etiket için etiket adını ve olasılığı içeren bir öğe bulunur. Döndürülen olasılıklar, 0 ile 1 arasında kayan noktalı sayılardır. 0, etiketle eşleşme olasılığının %0; 1 ise %100 olduğu anlamına gelir.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. işlevinde, `buttonPressed` çağrısıyla SD karta kaydeden kodu değiştirin `classifyImage`ya da görüntü yazıldıktan sonra, ancak **önce** arabelleğin silinmesinden önce ekleyin:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 SD karta kaydeden kodu değiştirirseniz, kodunuzu temizleyip `setupSDCard` ve `saveToSDCard` işlevlerini kaldırabilirsiniz.

1. Kodunuzu yükleyip çalıştırın. Kamerayı bazı meyvelere doğrultun ve C düğmesine basın. Çıktıyı seri monitörde göreceksiniz:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Çekilen görüntüyü ve bu değerleri Custom Vision'daki **Tahminler** sekmesinde görebilirsiniz.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/tr/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Bu kodu [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) klasöründe bulabilirsiniz.

😀 Meyve kalitesi sınıflandırıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->