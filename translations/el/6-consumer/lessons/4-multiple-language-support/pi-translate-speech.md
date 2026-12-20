# Μετάφραση ομιλίας - Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για να μεταφράζετε κείμενο χρησιμοποιώντας την υπηρεσία μετάφρασης.

## Μετατροπή κειμένου σε ομιλία με την υπηρεσία μετάφρασης

Το REST API της υπηρεσίας ομιλίας δεν υποστηρίζει άμεσες μεταφράσεις. Αντί γι’ αυτό, μπορείτε να χρησιμοποιήσετε την υπηρεσία Translator για να μεταφράσετε το κείμενο που δημιουργείται από την υπηρεσία μετατροπής ομιλίας σε κείμενο, καθώς και το κείμενο της εκφωνημένης απάντησης. Αυτή η υπηρεσία διαθέτει REST API που μπορείτε να χρησιμοποιήσετε για να μεταφράσετε το κείμενο.

### Εργασία - χρήση του πόρου Translator για μετάφραση κειμένου

1. Ο έξυπνος χρονοδιακόπτης σας θα έχει ορισμένες 2 γλώσσες - τη γλώσσα του διακομιστή που χρησιμοποιήθηκε για την εκπαίδευση του LUIS (η ίδια γλώσσα χρησιμοποιείται επίσης για τη δημιουργία των μηνυμάτων που θα εκφωνούνται στον χρήστη), και τη γλώσσα που μιλά ο χρήστης. Ενημερώστε τη `language` μεταβλητή ώστε να είναι η γλώσσα που θα μιλά ο χρήστης και προσθέστε μια νέα μεταβλητή με όνομα `server_language` για τη γλώσσα που χρησιμοποιήθηκε για την εκπαίδευση του LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Αντικαταστήστε το `<user language>` με το όνομα τοπικής ρύθμισης για τη γλώσσα στην οποία θα μιλάτε, για παράδειγμα `fr-FR` για τα Γαλλικά ή `zn-HK` για τα Καντονέζικα.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/el/bing-translate.348aa796d6efe2a9.webp)

1. Προσθέστε το κλειδί API του Translator κάτω από το `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Αντικαταστήστε το `<key>` με το κλειδί API του πόρου υπηρεσίας Translator.

1. Πάνω από τη `say` συνάρτηση, ορίστε μια `translate_text` συνάρτηση που θα μεταφράζει κείμενο από τη γλώσσα του διακομιστή στη γλώσσα του χρήστη:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Οι γλώσσες προέλευσης και προορισμού μεταβιβάζονται σε αυτήν τη συνάρτηση - η εφαρμογή σας πρέπει να μετατρέπει από τη γλώσσα του χρήστη στη γλώσσα του διακομιστή κατά την αναγνώριση ομιλίας και από τη γλώσσα του διακομιστή στη γλώσσα του χρήστη κατά την παροχή εκφωνημένης ανατροφοδότησης.

1. Μέσα σε αυτήν τη συνάρτηση, ορίστε τη διεύθυνση URL και τις κεφαλίδες για την κλήση του REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Η διεύθυνση URL αυτού του API δεν εξαρτάται από την τοποθεσία. Αντίθετα, η τοποθεσία μεταβιβάζεται ως κεφαλίδα. Το κλειδί API χρησιμοποιείται απευθείας, οπότε, σε αντίθεση με την υπηρεσία ομιλίας, δεν χρειάζεται να λάβετε διακριτικό πρόσβασης από το API έκδοσης διακριτικών.

1. Κάτω από αυτό, ορίστε τις παραμέτρους και το σώμα της κλήσης:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Το `params` ορίζει τις παραμέτρους που θα μεταβιβαστούν στην κλήση του API, δηλαδή τις γλώσσες προέλευσης και προορισμού. Αυτή η κλήση θα μεταφράσει κείμενο από τη γλώσσα `from` στη γλώσσα `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Πραγματοποιήστε την κλήση στο REST API και λάβετε την απόκριση:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Η απόκριση που επιστρέφεται είναι ένας πίνακας JSON με ένα στοιχείο που περιέχει τις μεταφράσεις. Αυτό το στοιχείο διαθέτει έναν πίνακα με τις μεταφράσεις όλων των στοιχείων που μεταβιβάστηκαν στο σώμα της κλήσης.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Επιστρέψτε την `test` ιδιότητα από την πρώτη μετάφραση του πρώτου στοιχείου του πίνακα:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Ενημερώστε τον `while True` βρόχο ώστε να μεταφράζει το κείμενο από την κλήση σε `convert_speech_to_text` από τη γλώσσα του χρήστη στη γλώσσα του διακομιστή:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Αυτός ο κώδικας εκτυπώνει επίσης στην κονσόλα την αρχική και τη μεταφρασμένη εκδοχή του κειμένου.

1. Ενημερώστε τη `say` συνάρτηση ώστε να μεταφράζει το κείμενο που θα εκφωνηθεί από τη γλώσσα του διακομιστή στη γλώσσα του χρήστη:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Αυτός ο κώδικας εκτυπώνει επίσης στην κονσόλα την αρχική και τη μεταφρασμένη εκδοχή του κειμένου.

1. Εκτελέστε τον κώδικά σας. Βεβαιωθείτε ότι η εφαρμογή λειτουργιών σας εκτελείται και ζητήστε έναν χρονοδιακόπτη στη γλώσσα του χρήστη, είτε μιλώντας εσείς οι ίδιοι αυτήν τη γλώσσα είτε χρησιμοποιώντας μια εφαρμογή μετάφρασης.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Επειδή υπάρχουν διαφορετικοί τρόποι να πούμε κάτι σε διαφορετικές γλώσσες, οι μεταφράσεις ενδέχεται να διαφέρουν ελαφρώς από τα παραδείγματα που δώσατε στο LUIS. Αν συμβαίνει αυτό, προσθέστε περισσότερα παραδείγματα στο LUIS, εκπαιδεύστε ξανά το μοντέλο και, στη συνέχεια, δημοσιεύστε το ξανά.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [κώδικα/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Το πολυγλωσσικό πρόγραμμα χρονοδιακόπτη σας πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->