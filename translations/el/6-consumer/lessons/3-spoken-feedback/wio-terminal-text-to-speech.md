# Κείμενο σε ομιλία - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα μετατρέψετε κείμενο σε ομιλία, ώστε να παρέχετε προφορική ανατροφοδότηση.

## Κείμενο σε ομιλία

Το SDK υπηρεσιών ομιλίας που χρησιμοποιήσατε στο προηγούμενο μάθημα για να μετατρέψετε ομιλία σε κείμενο μπορεί να χρησιμοποιηθεί για να μετατρέψετε ξανά κείμενο σε ομιλία.

## Λήψη λίστας φωνών

Όταν ζητάτε ομιλία, πρέπει να καθορίσετε τη φωνή που θα χρησιμοποιηθεί, καθώς η ομιλία μπορεί να δημιουργηθεί με διάφορες φωνές. Κάθε γλώσσα υποστηρίζει μια σειρά από διαφορετικές φωνές και μπορείτε να λάβετε τη λίστα των υποστηριζόμενων φωνών για κάθε γλώσσα από το SDK υπηρεσιών ομιλίας. Εδώ αρχίζουν να γίνονται αισθητοί οι περιορισμοί των μικροελεγκτών: η κλήση για τη λήψη της λίστας των φωνών που υποστηρίζονται από τις υπηρεσίες μετατροπής κειμένου σε ομιλία επιστρέφει ένα έγγραφο JSON μεγέθους άνω των 77 KB, πολύ μεγάλο για να υποβληθεί σε επεξεργασία από το Wio Terminal. Κατά τη σύνταξη αυτού του κειμένου, η πλήρης λίστα περιλαμβάνει 215 φωνές, καθεμία ορισμένη από ένα έγγραφο JSON όπως το ακόλουθο:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

Αυτό το JSON αφορά τη **Aria** φωνή, η οποία διαθέτει πολλά στυλ φωνής. Κατά τη μετατροπή κειμένου σε ομιλία, χρειάζεται μόνο το shortname, `en-US-AriaNeural`.

Αντί να κατεβάσετε και να αποκωδικοποιήσετε ολόκληρη αυτή τη λίστα στον μικροελεγκτή σας, θα χρειαστεί να γράψετε επιπλέον κώδικα χωρίς διακομιστή για να ανακτήσετε τη λίστα φωνών για τη γλώσσα που χρησιμοποιείτε και να τον καλέσετε από το Wio Terminal. Στη συνέχεια, ο κώδικάς σας μπορεί να επιλέξει μια κατάλληλη φωνή από τη λίστα, όπως την πρώτη που θα βρει.

### Εργασία - δημιουργία συνάρτησης χωρίς διακομιστή για τη λήψη λίστας φωνών

1. Ανοίξτε το `smart-timer-trigger` project στο VS Code και ανοίξτε το τερματικό, διασφαλίζοντας ότι είναι ενεργό το εικονικό περιβάλλον. Αν δεν είναι, τερματίστε το τερματικό και δημιουργήστε το ξανά.

1. Ανοίξτε το `local.settings.json` αρχείο και προσθέστε τις ρυθμίσεις για το κλειδί API ομιλίας και την τοποθεσία:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Αντικαταστήστε το `<key>` με το κλειδί API του πόρου υπηρεσίας ομιλίας σας. Αντικαταστήστε το `<location>` με την τοποθεσία που χρησιμοποιήσατε κατά τη δημιουργία του πόρου υπηρεσίας ομιλίας.

1. Προσθέστε μια νέα σκανδάλη HTTP σε αυτήν την εφαρμογή με όνομα `get-voices` χρησιμοποιώντας την ακόλουθη εντολή από το τερματικό του VS Code, μέσα στον ριζικό φάκελο του project της εφαρμογής functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Με αυτόν τον τρόπο θα δημιουργηθεί μια σκανδάλη HTTP με όνομα `get-voices`.

1. Αντικαταστήστε τα περιεχόμενα του `__init__.py` αρχείου στον `get-voices` φάκελο με τα ακόλουθα:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    Αυτός ο κώδικας υποβάλλει ένα αίτημα HTTP στο τελικό σημείο για να λάβει τις φωνές. Η λίστα φωνών είναι ένα μεγάλο τμήμα JSON με φωνές για όλες τις γλώσσες, επομένως φιλτράρονται οι φωνές για τη γλώσσα που διαβιβάζεται στο σώμα του αιτήματος και, στη συνέχεια, εξάγεται το shortname και επιστρέφεται ως λίστα JSON. Το shortname είναι η τιμή που απαιτείται για τη μετατροπή κειμένου σε ομιλία, επομένως επιστρέφεται μόνο αυτή η τιμή.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Εκτελέστε την εφαρμογή functions τοπικά. Στη συνέχεια, μπορείτε να την καλέσετε με ένα εργαλείο όπως το curl, με τον ίδιο τρόπο που δοκιμάσατε τη `text-to-timer` σκανδάλη HTTP. Φροντίστε να διαβιβάσετε τη γλώσσα ως σώμα JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Αντικαταστήστε το `<language>` με τη γλώσσα σας, όπως `en-GB`, ή `zh-CN`.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Εργασία - ανάκτηση της φωνής από το Wio Terminal

1. Ανοίξτε το `smart-timer` project στο VS Code, αν δεν είναι ήδη ανοιχτό.

1. Ανοίξτε το `config.h` αρχείο κεφαλίδας και προσθέστε τη διεύθυνση URL για την εφαρμογή functions:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Αντικαταστήστε το `<URL>` με τη διεύθυνση URL για τη `get-voices` σκανδάλη HTTP στην εφαρμογή functions. Θα είναι ίδια με την τιμή για `TEXT_TO_TIMER_FUNCTION_URL`, με εξαίρεση ότι το όνομα της συνάρτησης θα είναι `get-voices` αντί για `text-to-timer`.

1. Δημιουργήστε ένα νέο αρχείο στον `src` φάκελο με όνομα `text_to_speech.h`. Αυτό θα χρησιμοποιηθεί για να οριστεί μια κλάση που μετατρέπει κείμενο σε ομιλία.

1. Προσθέστε τις ακόλουθες οδηγίες include στην αρχή του νέου `text_to_speech.h` αρχείου:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. Προσθέστε τον ακόλουθο κώδικα από κάτω, για να δηλώσετε την `TextToSpeech` κλάση, μαζί με ένα στιγμιότυπο που μπορεί να χρησιμοποιηθεί στο υπόλοιπο της εφαρμογής:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Για να καλέσετε την εφαρμογή functions, πρέπει να δηλώσετε έναν πελάτη WiFi. Προσθέστε τα ακόλουθα στην `private` ενότητα της κλάσης:

    ```cpp
    WiFiClient _client;
    ```

1. Στην `private` ενότητα, προσθέστε ένα πεδίο για την επιλεγμένη φωνή:

    ```cpp
    String _voice;
    ```

1. Στην `public` ενότητα, προσθέστε μια `init` συνάρτηση που θα λαμβάνει την πρώτη φωνή:

    ```cpp
    void init()
    {
    }
    ```

1. Για να λάβετε τις φωνές, πρέπει να σταλεί στην εφαρμογή functions ένα έγγραφο JSON με τη γλώσσα. Προσθέστε τον ακόλουθο κώδικα στη `init` συνάρτηση για να δημιουργήσετε αυτό το έγγραφο JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Στη συνέχεια, δημιουργήστε ένα `HTTPClient`, και χρησιμοποιήστε το για να καλέσετε την εφαρμογή functions και να λάβετε τις φωνές, υποβάλλοντας το έγγραφο JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Από κάτω, προσθέστε κώδικα για να ελέγξετε τον κωδικό απόκρισης και, αν είναι 200 (επιτυχία), εξαγάγετε τη λίστα φωνών και ανακτήστε την πρώτη από τη λίστα:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Στη συνέχεια, τερματίστε τη σύνδεση του προγράμματος-πελάτη HTTP:

    ```cpp
    httpClient.end();
    ```

1. Ανοίξτε το `main.cpp` αρχείο και προσθέστε την ακόλουθη οδηγία include στην αρχή, για να συμπεριλάβετε αυτό το νέο αρχείο κεφαλίδας:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Στη `setup` συνάρτηση, κάτω από την κλήση προς `speechToText.init();`, προσθέστε τα ακόλουθα για να αρχικοποιήσετε την `TextToSpeech` κλάση:

    ```cpp
    textToSpeech.init();
    ```

1. Δημιουργήστε αυτόν τον κώδικα, μεταφορτώστε τον στο Wio Terminal και δοκιμάστε τον μέσω της σειριακής οθόνης. Βεβαιωθείτε ότι εκτελείται η εφαρμογή functions.

    Θα δείτε τη λίστα των διαθέσιμων φωνών που επιστρέφεται από την εφαρμογή functions, μαζί με την επιλεγμένη φωνή.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## Μετατροπή κειμένου σε ομιλία

Αφού επιλέξετε μια φωνή, μπορείτε να τη χρησιμοποιήσετε για να μετατρέψετε κείμενο σε ομιλία. Οι ίδιοι περιορισμοί μνήμης που ισχύουν για τις φωνές ισχύουν και κατά τη μετατροπή ομιλίας σε κείμενο, επομένως θα χρειαστεί να γράψετε την ομιλία σε μια κάρτα SD, ώστε να είναι έτοιμη για αναπαραγωγή μέσω του ReSpeaker.

> 💁 Σε προηγούμενα μαθήματα αυτού του project χρησιμοποιήσατε μνήμη flash για να αποθηκεύσετε ομιλία που καταγράφηκε από το μικρόφωνο. Σε αυτό το μάθημα χρησιμοποιείται κάρτα SD, καθώς είναι ευκολότερη η αναπαραγωγή ήχου από αυτήν με τις βιβλιοθήκες ήχου της Seeed.

Υπάρχει επίσης ένας ακόμη περιορισμός που πρέπει να λάβετε υπόψη: τα διαθέσιμα δεδομένα ήχου από την υπηρεσία ομιλίας και οι μορφές που υποστηρίζει το Wio Terminal. Σε αντίθεση με τους πλήρεις υπολογιστές, οι βιβλιοθήκες ήχου για μικροελεγκτές μπορεί να υποστηρίζουν πολύ περιορισμένο αριθμό μορφών ήχου. Για παράδειγμα, η βιβλιοθήκη Seeed Arduino Audio, η οποία μπορεί να αναπαράγει ήχο μέσω του ReSpeaker, υποστηρίζει μόνο ήχο με ρυθμό δειγματοληψίας 44,1 KHz. Οι υπηρεσίες ομιλίας Azure μπορούν να παρέχουν ήχο σε διάφορες μορφές, αλλά καμία τους δεν χρησιμοποιεί αυτόν τον ρυθμό δειγματοληψίας· παρέχουν μόνο 8 KHz, 16 KHz, 24 KHz και 48 KHz. Αυτό σημαίνει ότι ο ήχος πρέπει να υποβληθεί σε επαναδειγματοληψία στα 44,1 KHz, κάτι που απαιτεί περισσότερους πόρους από όσους διαθέτει το Wio Terminal, ιδιαίτερα μνήμη.

Όταν χρειάζεται να τροποποιήσετε δεδομένα με αυτόν τον τρόπο, συχνά είναι προτιμότερο να χρησιμοποιείτε κώδικα χωρίς διακομιστή, ειδικά αν τα δεδομένα λαμβάνονται μέσω μιας κλήσης web. Το Wio Terminal μπορεί να καλέσει μια συνάρτηση χωρίς διακομιστή, διαβιβάζοντας το κείμενο προς μετατροπή. Η συνάρτηση χωρίς διακομιστή μπορεί να καλέσει την υπηρεσία ομιλίας για να μετατρέψει το κείμενο σε ομιλία και, παράλληλα, να υποβάλει τον ήχο σε επαναδειγματοληψία στον απαιτούμενο ρυθμό. Στη συνέχεια, μπορεί να επιστρέψει τον ήχο σε μορφή που το Wio Terminal χρειάζεται για να τον αποθηκεύσει στην κάρτα SD και να τον αναπαράγει μέσω του ReSpeaker.

### Εργασία - δημιουργία συνάρτησης χωρίς διακομιστή για τη μετατροπή κειμένου σε ομιλία

1. Ανοίξτε το `smart-timer-trigger` project στο VS Code και ανοίξτε το τερματικό, διασφαλίζοντας ότι είναι ενεργό το εικονικό περιβάλλον. Αν δεν είναι, τερματίστε το τερματικό και δημιουργήστε το ξανά.

1. Προσθέστε μια νέα σκανδάλη HTTP σε αυτήν την εφαρμογή με όνομα `text-to-speech` χρησιμοποιώντας την ακόλουθη εντολή από το τερματικό του VS Code, μέσα στον ριζικό φάκελο του project της εφαρμογής functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Με αυτόν τον τρόπο θα δημιουργηθεί μια σκανδάλη HTTP με όνομα `text-to-speech`.

1. Το [librosa](https://librosa.org) πακέτο Pip περιλαμβάνει συναρτήσεις για την επαναδειγματοληψία ήχου, επομένως προσθέστε το στο `requirements.txt` αρχείο:

    ```sh
    librosa
    ```

    Αφού το προσθέσετε, εγκαταστήστε τα πακέτα Pip με την ακόλουθη εντολή από το τερματικό του VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Αν χρησιμοποιείτε Linux, συμπεριλαμβανομένου του Raspberry Pi OS, ίσως χρειαστεί να εγκαταστήσετε το `libsndfile` με την ακόλουθη εντολή:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Για να μετατρέψετε κείμενο σε ομιλία, δεν μπορείτε να χρησιμοποιήσετε απευθείας το κλειδί API ομιλίας. Αντί γι' αυτό, πρέπει να ζητήσετε ένα διακριτικό πρόσβασης, χρησιμοποιώντας το κλειδί API για την επαλήθευση ταυτότητας του αιτήματος για το διακριτικό πρόσβασης. Ανοίξτε το `__init__.py` αρχείο από τον `text-to-speech` φάκελο και αντικαταστήστε όλο τον κώδικά του με τον ακόλουθο:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Αυτός ο κώδικας ορίζει σταθερές για την τοποθεσία και το κλειδί ομιλίας, οι οποίες θα διαβαστούν από τις ρυθμίσεις. Στη συνέχεια, ορίζει τη `get_access_token` συνάρτηση που θα ανακτά ένα διακριτικό πρόσβασης για την υπηρεσία ομιλίας.

1. Κάτω από αυτόν τον κώδικα, προσθέστε τα ακόλουθα:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    Αυτός ο κώδικας ορίζει τη σκανδάλη HTTP που μετατρέπει το κείμενο σε ομιλία. Εξάγει το κείμενο προς μετατροπή, τη γλώσσα και τη φωνή από το σώμα JSON που έχει οριστεί στο αίτημα, δημιουργεί SSML για να ζητήσει την ομιλία και, στη συνέχεια, καλεί το σχετικό REST API, πραγματοποιώντας επαλήθευση ταυτότητας με το διακριτικό πρόσβασης. Αυτή η κλήση REST API επιστρέφει τον ήχο κωδικοποιημένο ως αρχείο WAV μονοφωνικού ήχου 16 bit, 48 KHz, όπως ορίζεται από την τιμή `playback_format`, η οποία αποστέλλεται στην κλήση REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Εκτελέστε την εφαρμογή functions τοπικά ή αναπτύξτε την στο cloud. Στη συνέχεια, μπορείτε να την καλέσετε με ένα εργαλείο όπως το curl, με τον ίδιο τρόπο που δοκιμάσατε τη `text-to-timer` σκανδάλη HTTP. Φροντίστε να διαβιβάσετε τη γλώσσα, τη φωνή και το κείμενο ως σώμα JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Αντικαταστήστε το `<language>` με τη γλώσσα σας, όπως `en-GB`, ή `zh-CN`. Αντικαταστήστε το `<voice>` με τη φωνή που θέλετε να χρησιμοποιήσετε. Αντικαταστήστε το `<text>` με το κείμενο που θέλετε να μετατρέψετε σε ομιλία. Μπορείτε να αποθηκεύσετε την έξοδο σε ένα αρχείο και να την αναπαραγάγετε με οποιοδήποτε πρόγραμμα αναπαραγωγής ήχου που μπορεί να αναπαράγει αρχεία WAV.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    Με αυτόν τον τρόπο θα αποθηκευτεί ο ήχος στο `hello.wav` στον τρέχοντα κατάλογο.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Εργασία - ανάκτηση της ομιλίας από το Wio Terminal

1. Ανοίξτε το `smart-timer` project στο VS Code, αν δεν είναι ήδη ανοιχτό.

1. Ανοίξτε το `config.h` αρχείο κεφαλίδας και προσθέστε τη διεύθυνση URL για την εφαρμογή functions:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Αντικαταστήστε το `<URL>` με τη διεύθυνση URL για τη `text-to-speech` σκανδάλη HTTP στην εφαρμογή functions. Θα είναι ίδια με την τιμή για `TEXT_TO_TIMER_FUNCTION_URL`, με εξαίρεση ότι το όνομα της συνάρτησης θα είναι `text-to-speech` αντί για `text-to-timer`.

1. Ανοίξτε το `text_to_speech.h` αρχείο κεφαλίδας και προσθέστε την ακόλουθη μέθοδο στην `public` ενότητα της `TextToSpeech` κλάσης:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Στη `convertTextToSpeech` μέθοδο, προσθέστε τον ακόλουθο κώδικα για να δημιουργήσετε το JSON που θα σταλεί στην εφαρμογή functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Αυτός ο κώδικας γράφει τη γλώσσα, τη φωνή και το κείμενο στο έγγραφο JSON και, στη συνέχεια, το σειριοποιεί σε συμβολοσειρά.

1. Κάτω από αυτό, προσθέστε τον ακόλουθο κώδικα για να καλέσετε την εφαρμογή functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Αυτό δημιουργεί ένα HTTPClient και, στη συνέχεια, υποβάλλει ένα αίτημα POST χρησιμοποιώντας το έγγραφο JSON προς τη σκανδάλη HTTP μετατροπής κειμένου σε ομιλία.

1. Αν η κλήση είναι επιτυχής, τα ακατέργαστα δυαδικά δεδομένα που επιστρέφονται από την κλήση στην εφαρμογή functions μπορούν να μεταδοθούν σε ένα αρχείο στην κάρτα SD. Προσθέστε τον ακόλουθο κώδικα για να το κάνετε:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Αυτός ο κώδικας ελέγχει την απόκριση και, αν είναι 200 (επιτυχία), τα δυαδικά δεδομένα μεταδίδονται σε ένα αρχείο στη ρίζα της κάρτας SD με όνομα `SPEECH.WAV`.

1. Στο τέλος αυτής της μεθόδου, κλείστε τη σύνδεση HTTP:

    ```cpp
    httpClient.end();
    ```

1. Το κείμενο που θα εκφωνηθεί μπορεί πλέον να μετατραπεί σε ήχο. Στο `main.cpp` αρχείο, προσθέστε την ακόλουθη γραμμή στο τέλος της `say` συνάρτησης για να μετατρέψετε το κείμενο που θέλετε να εκφωνηθεί σε ήχο:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Εργασία - αναπαραγωγή ήχου από το Wio Terminal σας

**Σύντομα διαθέσιμο**

## Ανάπτυξη της εφαρμογής Functions στο cloud

Ο λόγος για τον οποίο εκτελούμε τοπικά την εφαρμογή Functions είναι ότι το `librosa` πακέτο Pip στο Linux εξαρτάται από μια βιβλιοθήκη που δεν είναι εγκατεστημένη από προεπιλογή και πρέπει να εγκατασταθεί πριν μπορέσει να εκτελεστεί η εφαρμογή Functions. Οι εφαρμογές Functions είναι χωρίς διακομιστή — δεν υπάρχουν διακομιστές που μπορείτε να διαχειριστείτε οι ίδιοι, επομένως δεν υπάρχει τρόπος να εγκαταστήσετε εκ των προτέρων αυτήν τη βιβλιοθήκη.

Αντί γι’ αυτό, μπορείτε να αναπτύξετε την εφαρμογή Functions χρησιμοποιώντας ένα κοντέινερ Docker. Αυτό το κοντέινερ αναπτύσσεται από το cloud κάθε φορά που χρειάζεται να εκκινήσει ένα νέο στιγμιότυπο της εφαρμογής Functions σας (όπως όταν η ζήτηση υπερβαίνει τους διαθέσιμους πόρους ή όταν η εφαρμογή Functions δεν έχει χρησιμοποιηθεί για κάποιο διάστημα και τερματίζεται).

Μπορείτε να βρείτε τις οδηγίες για τη ρύθμιση μιας εφαρμογής Functions και την ανάπτυξή της μέσω Docker στην [τεκμηρίωση «Δημιουργία συνάρτησης στο Linux με χρήση προσαρμοσμένου κοντέινερ» στο Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Μόλις ολοκληρωθεί η ανάπτυξη, μπορείτε να προσαρμόσετε τον κώδικα του Wio Terminal ώστε να έχει πρόσβαση σε αυτήν τη συνάρτηση:

1. Προσθέστε το πιστοποιητικό Azure Functions στο `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Αλλάξτε όλα τα include του `<WiFiClient.h>` σε `<WiFiClientSecure.h>`.

1. Αλλάξτε όλα τα πεδία `WiFiClient` σε `WiFiClientSecure`.

1. Σε κάθε κλάση που διαθέτει ένα `WiFiClientSecure` πεδίο, προσθέστε έναν κατασκευαστή και ορίστε το πιστοποιητικό σε αυτόν τον κατασκευαστή:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->