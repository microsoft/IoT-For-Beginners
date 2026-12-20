# Ταξινόμηση εικόνας - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα στείλετε την εικόνα που τραβήχτηκε από την κάμερα στην υπηρεσία Custom Vision για να την ταξινομήσετε.

## Ταξινόμηση εικόνας

Η υπηρεσία Custom Vision διαθέτει ένα REST API που μπορείτε να καλέσετε από το Wio Terminal για να ταξινομήσετε εικόνες. Η πρόσβαση σε αυτό το REST API γίνεται μέσω σύνδεσης HTTPS — μιας ασφαλούς σύνδεσης HTTP.

Κατά την επικοινωνία με τελικά σημεία HTTPS, ο κώδικας του πελάτη πρέπει να ζητήσει από τον διακομιστή στον οποίο αποκτά πρόσβαση το πιστοποιητικό δημόσιου κλειδιού και να το χρησιμοποιήσει για την κρυπτογράφηση της κίνησης που στέλνει. Το πρόγραμμα περιήγησής σας το κάνει αυτόματα, αλλά οι μικροελεγκτές όχι. Θα χρειαστεί να ζητήσετε αυτό το πιστοποιητικό χειροκίνητα και να το χρησιμοποιήσετε για να δημιουργήσετε μια ασφαλή σύνδεση με το REST API. Αυτά τα πιστοποιητικά δεν αλλάζουν, επομένως, αφού αποκτήσετε ένα πιστοποιητικό, μπορείτε να το ενσωματώσετε απευθείας στην εφαρμογή σας.

Αυτά τα πιστοποιητικά περιέχουν δημόσια κλειδιά και δεν χρειάζεται να διατηρούνται ασφαλή. Μπορείτε να τα χρησιμοποιήσετε στον πηγαίο κώδικά σας και να τα κοινοποιήσετε δημόσια, σε μέρη όπως το GitHub.

### Εργασία - ρύθμιση ενός προγράμματος-πελάτη SSL

1. Ανοίξτε το `fruit-quality-detector` έργο app, αν δεν είναι ήδη ανοιχτό.

1. Ανοίξτε το `config.h` αρχείο κεφαλίδας και προσθέστε τα εξής:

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

    Αυτό είναι το *πιστοποιητικό Microsoft Azure DigiCert Global Root G2* - είναι ένα από τα πιστοποιητικά που χρησιμοποιούνται από πολλές υπηρεσίες Azure παγκοσμίως.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > Η έξοδος θα εμφανίσει το πιστοποιητικό DigiCert Global Root G2.

1. Ανοίξτε το `main.cpp` και προσθέστε την ακόλουθη οδηγία include:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Κάτω από τις οδηγίες include, δηλώστε ένα στιγμιότυπο της `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    Αυτή η κλάση περιέχει κώδικα για επικοινωνία με τελικά σημεία ιστού μέσω HTTPS.

1. Στη `connectWiFi` μέθοδο, ρυθμίστε το WiFiClientSecure ώστε να χρησιμοποιεί το πιστοποιητικό DigiCert Global Root G2:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Εργασία - ταξινόμηση εικόνας

1. Προσθέστε την ακόλουθη γραμμή ως επιπλέον γραμμή στη `lib_deps` λίστα στο `platformio.ini` αρχείο:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Αυτό εισάγει τη βιβλιοθήκη [ArduinoJson](https://arduinojson.org), μια βιβλιοθήκη JSON για Arduino, η οποία θα χρησιμοποιηθεί για την αποκωδικοποίηση της απόκρισης JSON από το REST API.

1. Στο `config.h`, προσθέστε σταθερές για το URL πρόβλεψης και το κλειδί από την υπηρεσία Custom Vision:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    Αντικαταστήστε το `<PREDICTION_URL>` με το URL πρόβλεψης από το Custom Vision. Αντικαταστήστε το `<PREDICTION_KEY>` με το κλειδί πρόβλεψης.

1. Στο `main.cpp`, προσθέστε μια οδηγία include για τη βιβλιοθήκη ArduinoJson:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Προσθέστε την ακόλουθη συνάρτηση στο `main.cpp`, πάνω από τη `buttonPressed` συνάρτηση.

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

    Αυτός ο κώδικας ξεκινά δηλώνοντας ένα `HTTPClient` — μια κλάση που περιέχει μεθόδους για την αλληλεπίδραση με REST API. Στη συνέχεια, συνδέει το πρόγραμμα-πελάτη με το URL πρόβλεψης, χρησιμοποιώντας το στιγμιότυπο `WiFiClientSecure` που ρυθμίστηκε με το δημόσιο κλειδί Azure.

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

    Το σημαντικό σημείο εδώ είναι ο πίνακας `predictions` . Περιέχει τις προβλέψεις, με μία καταχώριση για κάθε ετικέτα, η οποία περιλαμβάνει το όνομα της ετικέτας και την πιθανότητα. Οι πιθανότητες που επιστρέφονται είναι αριθμοί κινητής υποδιαστολής από 0 έως 1, όπου το 0 αντιστοιχεί σε πιθανότητα 0% αντιστοίχισης με την ετικέτα και το 1 σε πιθανότητα 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. Στη `buttonPressed` συνάρτηση, είτε αντικαταστήστε τον κώδικα που αποθηκεύει στην κάρτα SD με μια κλήση προς τη `classifyImage`, είτε προσθέστε την αφού γραφτεί η εικόνα, αλλά **πριν** διαγραφεί το buffer:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 Αν αντικαταστήσετε τον κώδικα που αποθηκεύει στην κάρτα SD, μπορείτε να απλοποιήσετε τον κώδικά σας αφαιρώντας τις `setupSDCard` και `saveToSDCard` συναρτήσεις.

1. Ανεβάστε και εκτελέστε τον κώδικά σας. Στρέψτε την κάμερα προς φρούτα και πατήστε το κουμπί C. Θα δείτε την έξοδο στη σειριακή οθόνη:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Θα μπορείτε να δείτε την εικόνα που τραβήχτηκε και αυτές τις τιμές στην καρτέλα **Predictions** στο Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/el/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) .

😀 Το πρόγραμμα ταξινόμησης ποιότητας φρούτων σας λειτούργησε με επιτυχία!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->