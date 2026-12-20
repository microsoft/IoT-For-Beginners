# Κείμενο σε ομιλία - Εικονική συσκευή IoT

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για να μετατρέπετε κείμενο σε ομιλία χρησιμοποιώντας την υπηρεσία ομιλίας.

## Μετατροπή κειμένου σε ομιλία

Το SDK των υπηρεσιών ομιλίας που χρησιμοποιήσατε στο προηγούμενο μάθημα για τη μετατροπή ομιλίας σε κείμενο μπορεί να χρησιμοποιηθεί για τη μετατροπή κειμένου ξανά σε ομιλία. Όταν ζητάτε ομιλία, πρέπει να καθορίσετε τη φωνή που θα χρησιμοποιηθεί, καθώς η ομιλία μπορεί να δημιουργηθεί με διάφορες φωνές.

Κάθε γλώσσα υποστηρίζει μια σειρά από διαφορετικές φωνές, και μπορείτε να βρείτε τη λίστα με τις υποστηριζόμενες φωνές για κάθε γλώσσα στο SDK των υπηρεσιών ομιλίας.

### Εργασία - μετατροπή κειμένου σε ομιλία

1. Ανοίξτε το `smart-timer` έργο στο VS Code και βεβαιωθείτε ότι το εικονικό περιβάλλον έχει φορτωθεί στο τερματικό.

1. Εισαγάγετε το `SpeechSynthesizer` από το πακέτο `azure.cognitiveservices.speech` προσθέτοντάς το στις υπάρχουσες εισαγωγές:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Πάνω από τη `say` συνάρτηση, δημιουργήστε μια διαμόρφωση ομιλίας για χρήση με τον συνθέτη ομιλίας:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Αυτό χρησιμοποιεί το ίδιο κλειδί API, την ίδια τοποθεσία και την ίδια γλώσσα που χρησιμοποιήθηκαν από τον αναγνωριστή.

1. Κάτω από αυτό, προσθέστε τον ακόλουθο κώδικα για να λάβετε μια φωνή και να την ορίσετε στη διαμόρφωση ομιλίας:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Αυτό ανακτά μια λίστα με όλες τις διαθέσιμες φωνές και, στη συνέχεια, βρίσκει την πρώτη φωνή που αντιστοιχεί στη γλώσσα που χρησιμοποιείται.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Ενημερώστε τα περιεχόμενα της `say` συνάρτησης ώστε να δημιουργεί SSML για την απάντηση:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Κάτω από αυτό, διακόψτε την αναγνώριση ομιλίας, εκφωνήστε το SSML και, στη συνέχεια, ξεκινήστε ξανά την αναγνώριση:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Η αναγνώριση διακόπτεται όσο εκφωνείται το κείμενο, ώστε να αποφευχθεί η ανίχνευση της ανακοίνωσης έναρξης του χρονοδιακόπτη, η αποστολή της στο LUIS και η πιθανή ερμηνεία της ως αίτημα για ορισμό νέου χρονοδιακόπτη.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Εκτελέστε την εφαρμογή και βεβαιωθείτε ότι εκτελείται επίσης η εφαρμογή λειτουργιών. Ρυθμίστε μερικούς χρονοδιακόπτες και θα ακούσετε μια εκφωνημένη απάντηση ότι ο χρονοδιακόπτης σας ρυθμίστηκε και, στη συνέχεια, μια άλλη εκφωνημένη απάντηση όταν ολοκληρωθεί ο χρονοδιακόπτης.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Το πρόγραμμά σας για τον χρονοδιακόπτη πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->