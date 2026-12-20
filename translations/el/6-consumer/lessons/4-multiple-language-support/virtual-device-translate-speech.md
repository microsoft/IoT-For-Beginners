# Μετάφραση ομιλίας - Εικονική συσκευή IoT

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για να μεταφράζετε την ομιλία κατά τη μετατροπή της σε κείμενο μέσω της υπηρεσίας ομιλίας και, στη συνέχεια, να μεταφράζετε κείμενο μέσω της υπηρεσίας Translator πριν δημιουργήσετε μια εκφωνημένη απάντηση.

## Χρήση της υπηρεσίας ομιλίας για μετάφραση ομιλίας

Η υπηρεσία ομιλίας μπορεί να λαμβάνει ομιλία και όχι μόνο να τη μετατρέπει σε κείμενο στην ίδια γλώσσα, αλλά και να μεταφράζει το αποτέλεσμα σε άλλες γλώσσες.

### Εργασία - χρήση της υπηρεσίας ομιλίας για μετάφραση ομιλίας

1. Ανοίξτε το `smart-timer` έργο στο VS Code και βεβαιωθείτε ότι το εικονικό περιβάλλον έχει φορτωθεί στο τερματικό.

1. Προσθέστε τις ακόλουθες δηλώσεις εισαγωγής κάτω από τις υπάρχουσες:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Αυτό εισάγει κλάσεις που χρησιμοποιούνται για τη μετάφραση ομιλίας, καθώς και μια `requests` βιβλιοθήκη που θα χρησιμοποιηθεί αργότερα σε αυτό το μάθημα για την κλήση της υπηρεσίας Translator.

1. Ο έξυπνος χρονοδιακόπτης σας θα έχει ορισμένες 2 γλώσσες - τη γλώσσα του διακομιστή που χρησιμοποιήθηκε για την εκπαίδευση του LUIS (η ίδια γλώσσα χρησιμοποιείται επίσης για τη δημιουργία των μηνυμάτων που εκφωνούνται στον χρήστη), καθώς και τη γλώσσα που μιλά ο χρήστης. Ενημερώστε τη `language` μεταβλητή ώστε να είναι η γλώσσα που θα μιλά ο χρήστης και προσθέστε μια νέα μεταβλητή με το όνομα `server_language` για τη γλώσσα που χρησιμοποιήθηκε για την εκπαίδευση του LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Αντικαταστήστε το `<user language>` με το όνομα τοπικών ρυθμίσεων της γλώσσας στην οποία θα μιλάτε, για παράδειγμα `fr-FR` για τα Γαλλικά ή `zn-HK` για τα Καντονέζικα.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/el/bing-translate.348aa796d6efe2a9.webp)

1. Αντικαταστήστε τις `recognizer_config` και `recognizer` δηλώσεις με τις ακόλουθες:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Αυτό δημιουργεί μια ρύθμιση παραμέτρων μετάφρασης για την αναγνώριση ομιλίας στη γλώσσα του χρήστη και τη δημιουργία μεταφράσεων στη γλώσσα του χρήστη και του διακομιστή. Στη συνέχεια, χρησιμοποιεί αυτήν τη ρύθμιση για να δημιουργήσει έναν μεταφραστή ομιλίας - έναν αναγνωριστή ομιλίας που μπορεί να μεταφράζει το αποτέλεσμα της αναγνώρισης ομιλίας σε πολλές γλώσσες.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Ενημερώστε τη `recognized` συνάρτηση, αντικαθιστώντας ολόκληρο το περιεχόμενό της με το ακόλουθο:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Αυτός ο κώδικας ελέγχει αν το συμβάν αναγνώρισης ενεργοποιήθηκε επειδή μεταφράστηκε ομιλία (αυτό το συμβάν μπορεί να ενεργοποιηθεί και σε άλλες περιπτώσεις, όπως όταν αναγνωρίζεται η ομιλία αλλά δεν μεταφράζεται). Αν η ομιλία μεταφράστηκε, βρίσκει τη μετάφραση στο `args.result.translations` λεξικό που αντιστοιχεί στη γλώσσα του διακομιστή.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Εκτελέστε αυτόν τον κώδικα για να δοκιμάσετε τις μεταφράσεις. Βεβαιωθείτε ότι η εφαρμογή συνάρτησης εκτελείται και ζητήστε έναν χρονοδιακόπτη στη γλώσσα του χρήστη, είτε μιλώντας εσείς οι ίδιοι αυτήν τη γλώσσα είτε χρησιμοποιώντας μια εφαρμογή μετάφρασης.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Μετάφραση κειμένου μέσω της υπηρεσίας Translator

Η υπηρεσία ομιλίας δεν υποστηρίζει τη μετάφραση κειμένου πίσω σε ομιλία. Αντί γι' αυτό, μπορείτε να χρησιμοποιήσετε την υπηρεσία Translator για να μεταφράσετε το κείμενο. Αυτή η υπηρεσία διαθέτει ένα REST API που μπορείτε να χρησιμοποιήσετε για τη μετάφραση του κειμένου.

### Εργασία - χρήση του πόρου Translator για μετάφραση κειμένου

1. Προσθέστε το κλειδί API του Translator κάτω από το `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Αντικαταστήστε το `<key>` με το κλειδί API του πόρου της υπηρεσίας Translator.

1. Πάνω από τη `say` συνάρτηση, ορίστε μια `translate_text` συνάρτηση που θα μεταφράζει κείμενο από τη γλώσσα του διακομιστή στη γλώσσα του χρήστη:

    ```python
    def translate_text(text):
    ```

1. Μέσα σε αυτήν τη συνάρτηση, ορίστε τη διεύθυνση URL και τις κεφαλίδες για την κλήση του REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Η διεύθυνση URL αυτού του API δεν εξαρτάται από την τοποθεσία. Αντί γι' αυτό, η τοποθεσία περνά ως κεφαλίδα. Το κλειδί API χρησιμοποιείται απευθείας, επομένως, σε αντίθεση με την υπηρεσία ομιλίας, δεν χρειάζεται να λάβετε διακριτικό πρόσβασης από το API έκδοσης διακριτικών.

1. Κάτω από αυτό, ορίστε τις παραμέτρους και το σώμα της κλήσης:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Το `params` ορίζει τις παραμέτρους που θα περαστούν στην κλήση API, συμπεριλαμβανομένων των γλωσσών προέλευσης και προορισμού. Αυτή η κλήση μεταφράζει κείμενο από τη γλώσσα `from` στη γλώσσα `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Πραγματοποιήστε την κλήση στο REST API και λάβετε την απόκριση:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Η απόκριση που επιστρέφεται είναι ένας πίνακας JSON με ένα στοιχείο που περιέχει τις μεταφράσεις. Αυτό το στοιχείο έχει έναν πίνακα με τις μεταφράσεις όλων των στοιχείων που περάστηκαν στο σώμα.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Επιστρέψτε την ιδιότητα `test` από την πρώτη μετάφραση του πρώτου στοιχείου του πίνακα:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Ενημερώστε τη `say` συνάρτηση ώστε να μεταφράζει το κείμενο που θα εκφωνηθεί πριν δημιουργηθεί το SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Αυτός ο κώδικας εκτυπώνει επίσης στην κονσόλα την αρχική και τη μεταφρασμένη εκδοχή του κειμένου.

1. Εκτελέστε τον κώδικά σας. Βεβαιωθείτε ότι η εφαρμογή συνάρτησης εκτελείται και ζητήστε έναν χρονοδιακόπτη στη γλώσσα του χρήστη, είτε μιλώντας εσείς οι ίδιοι αυτήν τη γλώσσα είτε χρησιμοποιώντας μια εφαρμογή μετάφρασης.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Επειδή οι τρόποι έκφρασης διαφέρουν μεταξύ των γλωσσών, οι μεταφράσεις που θα λάβετε ενδέχεται να διαφέρουν ελαφρώς από τα παραδείγματα που δώσατε στο LUIS. Αν συμβεί αυτό, προσθέστε περισσότερα παραδείγματα στο LUIS, εκπαιδεύστε ξανά και, στη συνέχεια, δημοσιεύστε ξανά το μοντέλο.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [κώδικα/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Το πρόγραμμα πολύγλωσσου χρονοδιακόπτη σας πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->