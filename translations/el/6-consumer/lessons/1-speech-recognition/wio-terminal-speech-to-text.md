# Μετατροπή ομιλίας σε κείμενο - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για να μετατρέψετε σε κείμενο την ομιλία από τον καταγεγραμμένο ήχο, χρησιμοποιώντας την υπηρεσία ομιλίας.

## Αποστολή του ήχου στην υπηρεσία ομιλίας

Ο ήχος μπορεί να αποσταλεί στην υπηρεσία ομιλίας μέσω του REST API. Για να χρησιμοποιήσετε την υπηρεσία ομιλίας, πρέπει πρώτα να ζητήσετε ένα διακριτικό πρόσβασης και, στη συνέχεια, να χρησιμοποιήσετε αυτό το διακριτικό για να αποκτήσετε πρόσβαση στο REST API. Αυτά τα διακριτικά πρόσβασης λήγουν μετά από 10 λεπτά, επομένως ο κώδικάς σας θα πρέπει να τα ζητά τακτικά, ώστε να είναι πάντα ενημερωμένα.

### Εργασία - λήψη διακριτικού πρόσβασης

1. Ανοίξτε το `smart-timer` έργο, αν δεν είναι ήδη ανοιχτό.

1. Προσθέστε τις ακόλουθες εξαρτήσεις βιβλιοθηκών στο `platformio.ini` αρχείο, για πρόσβαση στο WiFi και χειρισμό JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Προσθέστε τον ακόλουθο κώδικα στο `config.h` αρχείο κεφαλίδας:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Αντικαταστήστε το `<SSID>` και το `<PASSWORD>` με τις κατάλληλες τιμές για το WiFi σας.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Όπως και κατά τη σύνδεση στο Custom Vision, θα χρειαστεί να χρησιμοποιήσετε σύνδεση HTTPS για να συνδεθείτε στην υπηρεσία έκδοσης διακριτικών. Στο τέλος του `config.h`, προσθέστε τον ακόλουθο κώδικα:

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

    Αυτό είναι το ίδιο πιστοποιητικό που χρησιμοποιήσατε κατά τη σύνδεση στο Custom Vision.

1. Προσθέστε include για το αρχείο κεφαλίδας WiFi και το αρχείο κεφαλίδας ρυθμίσεων στην αρχή του `main.cpp` αρχείου:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Προσθέστε κώδικα για τη σύνδεση στο WiFi στο `main.cpp` πάνω από τη `setup` συνάρτηση:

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

1. Καλέστε αυτήν τη συνάρτηση από τη `setup` συνάρτηση, αφού αποκατασταθεί η σειριακή σύνδεση:

    ```cpp
    connectWiFi();
    ```

1. Δημιουργήστε ένα νέο αρχείο κεφαλίδας στον `src` φάκελο με όνομα `speech_to_text.h`. Σε αυτό το αρχείο κεφαλίδας, προσθέστε τον ακόλουθο κώδικα:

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

    Περιλαμβάνει ορισμένα απαραίτητα αρχεία κεφαλίδας για σύνδεση HTTP, ρυθμίσεις και το αρχείο κεφαλίδας `mic.h` , και ορίζει μια κλάση με όνομα `SpeechToText`, πριν δηλώσει ένα στιγμιότυπο αυτής της κλάσης που μπορεί να χρησιμοποιηθεί αργότερα.

1. Προσθέστε τα ακόλουθα 2 πεδία στην `private` ενότητα αυτής της κλάσης:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Το `_token_client` είναι ένα WiFi Client που χρησιμοποιεί HTTPS και θα χρησιμοποιηθεί για τη λήψη του διακριτικού πρόσβασης. Στη συνέχεια, αυτό το διακριτικό θα αποθηκευτεί στο `_access_token`.

1. Προσθέστε την ακόλουθη μέθοδο στην `private` ενότητα:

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

    Αυτός ο κώδικας δημιουργεί τη διεύθυνση URL για το API έκδοσης διακριτικών, χρησιμοποιώντας την τοποθεσία του πόρου ομιλίας. Στη συνέχεια, δημιουργεί ένα `HTTPClient` για την υποβολή του αιτήματος στον ιστό, ρυθμίζοντάς το ώστε να χρησιμοποιεί το WiFi client που έχει διαμορφωθεί με το πιστοποιητικό των τελικών σημείων διακριτικών. Ορίζει το κλειδί API ως κεφαλίδα της κλήσης. Στη συνέχεια, υποβάλλει αίτημα POST για να λάβει το πιστοποιητικό, επαναλαμβάνοντας την προσπάθεια αν προκύψουν σφάλματα. Τέλος, επιστρέφεται το διακριτικό πρόσβασης.

1. Στην `public` ενότητα, προσθέστε μια μέθοδο για τη λήψη του διακριτικού πρόσβασης. Θα χρειαστεί σε επόμενα μαθήματα για τη μετατροπή κειμένου σε ομιλία.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Στην `public` ενότητα, προσθέστε μια `init` μέθοδο που ρυθμίζει το πρόγραμμα-πελάτη διακριτικών:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Αυτό ορίζει το πιστοποιητικό στο WiFi client και, στη συνέχεια, λαμβάνει το διακριτικό πρόσβασης.

1. Στο `main.cpp`, προσθέστε αυτό το νέο αρχείο κεφαλίδας στις οδηγίες include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Αρχικοποιήστε την κλάση `SpeechToText` στο τέλος της `setup` συνάρτησης, μετά την κλήση `mic.init` αλλά πριν γραφτεί το `Ready` στη σειριακή οθόνη:

    ```cpp
    speechToText.init();
    ```

### Εργασία - ανάγνωση ήχου από τη μνήμη flash

1. Σε προηγούμενο μέρος αυτού του μαθήματος, ο ήχος καταγράφηκε στη μνήμη flash. Αυτός ο ήχος θα πρέπει να αποσταλεί στο REST API του Speech Services, επομένως πρέπει να διαβαστεί από τη μνήμη flash. Δεν μπορεί να φορτωθεί σε ένα buffer μνήμης, καθώς θα ήταν πολύ μεγάλο. Η κλάση `HTTPClient` που πραγματοποιεί κλήσεις REST μπορεί να μεταδίδει δεδομένα μέσω μιας ροής Arduino Stream — μιας κλάσης που μπορεί να φορτώνει δεδομένα σε μικρά τμήματα και να στέλνει τα τμήματα ένα κάθε φορά ως μέρος του αιτήματος. Κάθε φορά που καλείτε τη `read` σε μια ροή, επιστρέφεται το επόμενο τμήμα δεδομένων. Μπορεί να δημιουργηθεί μια ροή Arduino που να διαβάζει από τη μνήμη flash. Δημιουργήστε ένα νέο αρχείο με όνομα `flash_stream.h` στον `src` φάκελο και προσθέστε τον ακόλουθο κώδικα:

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

    Αυτό δηλώνει την κλάση `FlashStream` , η οποία παράγεται από την κλάση Arduino `Stream` . Πρόκειται για αφηρημένη κλάση — οι παράγωγες κλάσεις πρέπει να υλοποιήσουν ορισμένες μεθόδους προτού μπορέσει να δημιουργηθεί στιγμιότυπο της κλάσης, και αυτές οι μέθοδοι ορίζονται σε αυτήν την κλάση.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Προσθέστε τα ακόλουθα πεδία στην `private` ενότητα:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Αυτό ορίζει ένα προσωρινό buffer για την αποθήκευση δεδομένων που διαβάζονται από τη μνήμη flash, καθώς και πεδία για την αποθήκευση της τρέχουσας θέσης κατά την ανάγνωση από το buffer, της τρέχουσας διεύθυνσης από την οποία θα διαβαστεί η μνήμη flash και της συσκευής μνήμης flash.

1. Στην `private` ενότητα, προσθέστε την ακόλουθη μέθοδο:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Αυτός ο κώδικας διαβάζει από τη μνήμη flash στην τρέχουσα διεύθυνση και αποθηκεύει τα δεδομένα σε ένα buffer. Στη συνέχεια, αυξάνει τη διεύθυνση, ώστε η επόμενη κλήση να διαβάσει το επόμενο τμήμα μνήμης. Το μέγεθος του buffer βασίζεται στο μεγαλύτερο τμήμα που το `HTTPClient` θα στείλει στο REST API κάθε φορά.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Στην `public` ενότητα αυτής της κλάσης, προσθέστε έναν κατασκευαστή:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Αυτός ο κατασκευαστής ρυθμίζει όλα τα πεδία ώστε η ανάγνωση να ξεκινά από την αρχή του μπλοκ μνήμης flash και φορτώνει το πρώτο τμήμα δεδομένων στο buffer.

1. Υλοποιήστε τη μέθοδο `write` . Αυτή η ροή θα διαβάζει μόνο δεδομένα, επομένως η μέθοδος δεν χρειάζεται να κάνει τίποτα και μπορεί να επιστρέφει 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Υλοποιήστε τη μέθοδο `peek` . Αυτή επιστρέφει τα δεδομένα στην τρέχουσα θέση χωρίς να προχωρά στη ροή. Η κλήση της `peek` πολλές φορές θα επιστρέφει πάντα τα ίδια δεδομένα, εφόσον δεν διαβαστούν δεδομένα από τη ροή.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Υλοποιήστε τη συνάρτηση `available` . Αυτή επιστρέφει πόσα byte μπορούν να διαβαστούν από τη ροή ή -1 αν η ροή έχει ολοκληρωθεί. Για αυτήν την κλάση, το μέγιστο διαθέσιμο μέγεθος δεν θα υπερβαίνει ποτέ το μέγεθος τμήματος του HTTPClient. Όταν αυτή η ροή χρησιμοποιείται στο HTTP client, καλείται αυτή η συνάρτηση για να διαπιστωθεί πόσα δεδομένα είναι διαθέσιμα και, στη συνέχεια, ζητούνται τόσα δεδομένα για αποστολή στο REST API. Δεν θέλουμε κάθε τμήμα να υπερβαίνει το μέγεθος τμήματος του HTTP client, επομένως, αν είναι διαθέσιμα περισσότερα δεδομένα από αυτό, επιστρέφεται το μέγεθος του τμήματος. Αν είναι διαθέσιμα λιγότερα, επιστρέφεται το διαθέσιμο μέγεθος. Μόλις μεταδοθούν όλα τα δεδομένα, επιστρέφεται -1.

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

1. Υλοποιήστε τη μέθοδο `read` για να επιστρέφει το επόμενο byte από το buffer, αυξάνοντας τη θέση. Αν η θέση υπερβεί το μέγεθος του buffer, γεμίζει το buffer με το επόμενο τμήμα από τη μνήμη flash και μηδενίζει τη θέση.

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

1. Στο `speech_to_text.h` αρχείο κεφαλίδας, προσθέστε μια οδηγία include για αυτό το νέο αρχείο κεφαλίδας:

    ```cpp
    #include "flash_stream.h"
    ```

### Εργασία - μετατροπή ομιλίας σε κείμενο

1. Η ομιλία μπορεί να μετατραπεί σε κείμενο με αποστολή του ήχου στην υπηρεσία Speech μέσω ενός REST API. Αυτό το REST API έχει διαφορετικό πιστοποιητικό από την υπηρεσία έκδοσης διακριτικών, επομένως προσθέστε τον ακόλουθο κώδικα στο `config.h` αρχείο κεφαλίδας για να ορίσετε αυτό το πιστοποιητικό:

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

1. Προσθέστε σε αυτό το αρχείο μια σταθερά για τη διεύθυνση URL ομιλίας χωρίς την τοποθεσία. Αυτή θα συνδυαστεί αργότερα με την τοποθεσία και τη γλώσσα για να προκύψει η πλήρης διεύθυνση URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Στο `speech_to_text.h` αρχείο κεφαλίδας, στην `private` ενότητα της κλάσης `SpeechToText` , ορίστε ένα πεδίο για ένα WiFi Client που χρησιμοποιεί το πιστοποιητικό ομιλίας:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Στη `init` μέθοδο, ορίστε το πιστοποιητικό σε αυτό το WiFi Client:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Προσθέστε τον ακόλουθο κώδικα στην `public` ενότητα της κλάσης `SpeechToText` για να ορίσετε μια μέθοδο μετατροπής ομιλίας σε κείμενο:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Προσθέστε τον ακόλουθο κώδικα σε αυτήν τη μέθοδο, για να δημιουργήσετε ένα HTTP client χρησιμοποιώντας το WiFi client που έχει διαμορφωθεί με το πιστοποιητικό ομιλίας και τη διεύθυνση URL ομιλίας που έχει οριστεί με την τοποθεσία και τη γλώσσα:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Πρέπει να οριστούν ορισμένες κεφαλίδες στη σύνδεση:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Αυτό ορίζει κεφαλίδες για την εξουσιοδότηση μέσω του διακριτικού πρόσβασης και για τη μορφή ήχου μέσω του ρυθμού δειγματοληψίας, καθώς και ότι ο client αναμένει το αποτέλεσμα σε μορφή JSON.

1. Στη συνέχεια, προσθέστε τον ακόλουθο κώδικα για να πραγματοποιήσετε την κλήση στο REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Αυτό δημιουργεί ένα `FlashStream` και το χρησιμοποιεί για τη μετάδοση δεδομένων στο REST API.

1. Παρακάτω, προσθέστε τον ακόλουθο κώδικα:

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

    Αυτός ο κώδικας ελέγχει τον κωδικό απόκρισης.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Προσθέστε τον ακόλουθο κώδικα στο τέλος αυτής της μεθόδου, για να κλείσετε το HTTP client και να επιστρέψετε το κείμενο:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Στο `main.cpp` καλέστε αυτήν τη νέα `convertSpeechToText` μέθοδο στη `processAudio` συνάρτηση και, στη συνέχεια, εμφανίστε την ομιλία στη σειριακή οθόνη:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Δημιουργήστε αυτόν τον κώδικα, μεταφορτώστε τον στο Wio Terminal και δοκιμάστε τον μέσω της σειριακής οθόνης. Μόλις δείτε `Ready` στη σειριακή οθόνη, πατήστε το κουμπί C (— αυτό που βρίσκεται αριστερά, πιο κοντά στον διακόπτη λειτουργίας)και μιλήστε. Θα καταγραφούν 4 δευτερόλεπτα ήχου και στη συνέχεια θα μετατραπούν σε κείμενο.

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

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Το πρόγραμμά σας για τη μετατροπή ομιλίας σε κείμενο πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->