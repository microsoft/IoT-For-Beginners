# Μετάφραση ομιλίας - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για να μεταφράζετε κείμενο χρησιμοποιώντας την υπηρεσία μετάφρασης.

## Μετατροπή κειμένου σε ομιλία με την υπηρεσία μετάφρασης

Το REST API της υπηρεσίας ομιλίας δεν υποστηρίζει άμεσες μεταφράσεις. Αντί γι’ αυτό, μπορείτε να χρησιμοποιήσετε την υπηρεσία Translator για να μεταφράσετε το κείμενο που δημιουργείται από την υπηρεσία μετατροπής ομιλίας σε κείμενο, καθώς και το κείμενο της εκφωνούμενης απάντησης. Αυτή η υπηρεσία διαθέτει ένα REST API που μπορείτε να χρησιμοποιήσετε για τη μετάφραση κειμένου, αλλά για να είναι ευκολότερη η χρήση του, θα ενσωματωθεί σε έναν ακόμη HTTP trigger στην εφαρμογή functions σας.

### Εργασία - δημιουργία μιας serverless συνάρτησης για τη μετάφραση κειμένου

1. Ανοίξτε το `smart-timer-trigger` έργο σας στο VS Code και ανοίξτε το τερματικό, διασφαλίζοντας ότι είναι ενεργοποιημένο το εικονικό περιβάλλον. Αν δεν είναι, τερματίστε το τερματικό και δημιουργήστε το ξανά.

1. Ανοίξτε το αρχείο `local.settings.json` και προσθέστε ρυθμίσεις για το κλειδί API και την τοποθεσία του Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Αντικαταστήστε το `<key>` με το κλειδί API του πόρου της υπηρεσίας Translator. Αντικαταστήστε το `<location>` με την τοποθεσία που χρησιμοποιήσατε κατά τη δημιουργία του πόρου της υπηρεσίας Translator.

1. Προσθέστε σε αυτή την εφαρμογή ένα νέο HTTP trigger με όνομα `translate-text` χρησιμοποιώντας την ακόλουθη εντολή μέσα από το τερματικό του VS Code, στον ριζικό φάκελο του έργου της εφαρμογής functions:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Με αυτόν τον τρόπο θα δημιουργηθεί ένα HTTP trigger με όνομα `translate-text`.

1. Αντικαταστήστε τα περιεχόμενα του αρχείου `__init__.py` στον φάκελο `translate-text` με τα εξής:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Αυτός ο κώδικας εξάγει το κείμενο και τις γλώσσες από το αίτημα HTTP. Στη συνέχεια, στέλνει ένα αίτημα στο REST API του Translator, περνώντας τις γλώσσες ως παραμέτρους στη διεύθυνση URL και το κείμενο προς μετάφραση στο σώμα του αιτήματος. Τέλος, επιστρέφεται η μετάφραση.

1. Εκτελέστε την εφαρμογή functions τοπικά. Έπειτα, μπορείτε να την καλέσετε με ένα εργαλείο όπως το curl, με τον ίδιο τρόπο που δοκιμάσατε το HTTP trigger `text-to-timer` . Φροντίστε να συμπεριλάβετε στο σώμα JSON το κείμενο προς μετάφραση και τις γλώσσες:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Αυτό το παράδειγμα μεταφράζει το *Ρύθμιση χρονοδιακόπτη 30 δευτερολέπτων* από τα γαλλικά στα αγγλικά ΗΠΑ. Θα επιστρέψει το *Ρύθμιση χρονοδιακόπτη 30 δευτερολέπτων*.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Εργασία - χρήση της συνάρτησης Translator για τη μετάφραση κειμένου

1. Ανοίξτε το έργο `smart-timer` στο VS Code, αν δεν είναι ήδη ανοιχτό.

1. Ο έξυπνος χρονοδιακόπτης σας θα έχει ορισμένες 2 γλώσσες - τη γλώσσα του διακομιστή που χρησιμοποιήθηκε για την εκπαίδευση του LUIS ((η ίδια γλώσσα χρησιμοποιείται επίσης για τη δημιουργία των μηνυμάτων που εκφωνούνται στον χρήστη)), και τη γλώσσα που μιλά ο χρήστης. Ενημερώστε τη σταθερά `LANGUAGE` στο αρχείο κεφαλίδας `config.h` ώστε να είναι η γλώσσα που θα μιλά ο χρήστης, και προσθέστε μια νέα σταθερά με όνομα `SERVER_LANGUAGE` για τη γλώσσα που χρησιμοποιήθηκε για την εκπαίδευση του LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Αντικαταστήστε το `<user language>` με την τοπική ρύθμιση της γλώσσας στην οποία θα μιλάτε, για παράδειγμα `fr-FR` για τα γαλλικά ή `zn-HK` για τα καντονέζικα.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/el/bing-translate.348aa796d6efe2a9.webp)

1. Προσθέστε το κλειδί API και την τοποθεσία του Translator κάτω από το `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Αντικαταστήστε το `<KEY>` με το κλειδί API του πόρου της υπηρεσίας Translator. Αντικαταστήστε το `<LOCATION>` με την τοποθεσία που χρησιμοποιήσατε κατά τη δημιουργία του πόρου της υπηρεσίας Translator.

1. Προσθέστε τη διεύθυνση URL του trigger Translator κάτω από το `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Αντικαταστήστε το `<URL>` με τη διεύθυνση URL του `translate-text` HTTP trigger στην εφαρμογή functions σας. Θα είναι ίδια με την τιμή του `TEXT_TO_TIMER_FUNCTION_URL`, με μόνη διαφορά το όνομα της συνάρτησης, που θα είναι `translate-text` αντί για `text-to-timer`.

1. Προσθέστε ένα νέο αρχείο στον φάκελο `src` με όνομα `text_translator.h`.

1. Αυτό το νέο `text_translator.h` αρχείο κεφαλίδας θα περιέχει μια κλάση για τη μετάφραση κειμένου. Προσθέστε τα ακόλουθα σε αυτό το αρχείο για να δηλώσετε την κλάση:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Αυτό δηλώνει την κλάση `TextTranslator` , μαζί με ένα αντικείμενο αυτής της κλάσης. Η κλάση έχει ένα μόνο πεδίο για τον πελάτη WiFi.

1. Στην ενότητα `public` αυτής της κλάσης, προσθέστε μια μέθοδο για τη μετάφραση κειμένου:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Αυτή η μέθοδος δέχεται τη γλώσσα από την οποία θα γίνει η μετάφραση και τη γλώσσα προς την οποία θα γίνει. Κατά την επεξεργασία ομιλίας, η ομιλία θα μεταφράζεται από τη γλώσσα του χρήστη στη γλώσσα του διακομιστή LUIS, ενώ κατά την παροχή απαντήσεων θα μεταφράζει από τη γλώσσα του διακομιστή LUIS στη γλώσσα των χρηστών.

1. Σε αυτή τη μέθοδο, προσθέστε κώδικα για τη δημιουργία ενός σώματος JSON που περιέχει το κείμενο προς μετάφραση και τις γλώσσες:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Από κάτω, προσθέστε τον ακόλουθο κώδικα για να στείλετε το σώμα στην εφαρμογή serverless function:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Στη συνέχεια, προσθέστε κώδικα για τη λήψη της απάντησης:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Τέλος, προσθέστε κώδικα για να κλείσετε τη σύνδεση και να επιστρέψετε το μεταφρασμένο κείμενο:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Εργασία - μετάφραση της αναγνωρισμένης ομιλίας και των απαντήσεων

1. Ανοίξτε το αρχείο `main.cpp` .

1. Προσθέστε στην αρχή του αρχείου μια οδηγία include για το `TextTranslator` αρχείο κεφαλίδας της κλάσης:

    ```cpp
    #include "text_translator.h"
    ```

1. Το κείμενο που εκφωνείται όταν ρυθμίζεται ή λήγει ένας χρονοδιακόπτης πρέπει να μεταφράζεται. Για να το κάνετε αυτό, προσθέστε το ακόλουθο ως πρώτη γραμμή της συνάρτησης `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Με αυτόν τον τρόπο, το κείμενο θα μεταφράζεται στη γλώσσα των χρηστών.

1. Στη συνάρτηση `processAudio` , το κείμενο ανακτάται από τον καταγεγραμμένο ήχο με την κλήση `String text = speechToText.convertSpeechToText();` . Μετά από αυτή την κλήση, μεταφράστε το κείμενο:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Με αυτόν τον τρόπο, το κείμενο θα μεταφράζεται από τη γλώσσα των χρηστών στη γλώσσα που χρησιμοποιείται στον διακομιστή.

1. Μεταγλωττίστε αυτόν τον κώδικα, ανεβάστε τον στο Wio Terminal και δοκιμάστε τον μέσω της σειριακής οθόνης. Μόλις δείτε το `Ready` στη σειριακή οθόνη, πατήστε το κουμπί C ((αυτό που βρίσκεται στην αριστερή πλευρά, πιο κοντά στον διακόπτη λειτουργίας)), και μιλήστε. Βεβαιωθείτε ότι εκτελείται η εφαρμογή functions και ζητήστε έναν χρονοδιακόπτη στη γλώσσα του χρήστη, είτε μιλώντας εσείς οι ίδιοι αυτή τη γλώσσα είτε χρησιμοποιώντας μια εφαρμογή μετάφρασης.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Το πρόγραμμα πολύγλωσσου χρονοδιακόπτη σας πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->