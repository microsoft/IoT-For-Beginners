# Μετατροπή κειμένου σε ομιλία - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα μετατρέψετε κείμενο σε ομιλία για να παρέχετε προφορική ανατροφοδότηση.

## Μετατροπή κειμένου σε ομιλία

Το SDK υπηρεσιών ομιλίας που χρησιμοποιήσατε στο προηγούμενο μάθημα για τη μετατροπή ομιλίας σε κείμενο μπορεί να χρησιμοποιηθεί και για τη μετατροπή κειμένου ξανά σε ομιλία.

## Λήψη λίστας φωνών

Όταν ζητάτε ομιλία, πρέπει να καθορίσετε τη φωνή που θα χρησιμοποιηθεί, καθώς η ομιλία μπορεί να δημιουργηθεί με μια ποικιλία διαφορετικών φωνών. Κάθε γλώσσα υποστηρίζει μια σειρά από διαφορετικές φωνές και μπορείτε να λάβετε τη λίστα των υποστηριζόμενων φωνών για κάθε γλώσσα από το SDK υπηρεσιών ομιλίας. Εδώ αρχίζουν να παίζουν ρόλο οι περιορισμοί των μικροελεγκτών — η κλήση για τη λήψη της λίστας φωνών που υποστηρίζονται από τις υπηρεσίες μετατροπής κειμένου σε ομιλία επιστρέφει ένα έγγραφο JSON μεγέθους άνω των 77 KB, πολύ μεγάλο για επεξεργασία από το Wio Terminal. Κατά τη σύνταξη αυτού του κειμένου, η πλήρης λίστα περιλαμβάνει 215 φωνές, καθεμία ορισμένη από ένα έγγραφο JSON όπως το παρακάτω:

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

Αυτό το JSON αφορά τη φωνή **Aria** , η οποία διαθέτει πολλά στυλ φωνής. Κατά τη μετατροπή κειμένου σε ομιλία, χρειάζεται μόνο το σύντομο όνομα, `en-US-AriaNeural`.

Αντί να κατεβάσετε και να αποκωδικοποιήσετε ολόκληρη αυτή τη λίστα στον μικροελεγκτή σας, θα χρειαστεί να γράψετε επιπλέον κώδικα χωρίς διακομιστή για να ανακτήσετε τη λίστα φωνών για τη γλώσσα που χρησιμοποιείτε και να τον καλέσετε από το Wio Terminal. Στη συνέχεια, ο κώδικάς σας μπορεί να επιλέξει μια κατάλληλη φωνή από τη λίστα, όπως την πρώτη που θα εντοπίσει.

### Εργασία - δημιουργία συνάρτησης χωρίς διακομιστή για τη λήψη λίστας φωνών

1. Ανοίξτε το `smart-timer-trigger` έργο σας στο VS Code και ανοίξτε το τερματικό, διασφαλίζοντας ότι είναι ενεργοποιημένο το εικονικό περιβάλλον. Αν δεν είναι, κλείστε το τερματικό και δημιουργήστε το ξανά.

1. Ανοίξτε το αρχείο `local.settings.json` και προσθέστε ρυθμίσεις για το κλειδί API ομιλίας και την τοποθεσία:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Αντικαταστήστε το `<key>` με το κλειδί API για τον πόρο υπηρεσίας ομιλίας σας. Αντικαταστήστε το `<location>` με την τοποθεσία που χρησιμοποιήσατε κατά τη δημιουργία του πόρου υπηρεσίας ομιλίας.

1. Προσθέστε σε αυτήν την εφαρμογή μια νέα σκανδάλη HTTP με όνομα `get-voices` χρησιμοποιώντας την ακόλουθη εντολή από το τερματικό του VS Code, μέσα στον ριζικό φάκελο του έργου της εφαρμογής συναρτήσεων:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Με αυτόν τον τρόπο θα δημιουργηθεί μια σκανδάλη HTTP με όνομα `get-voices`.

1. Αντικαταστήστε τα περιεχόμενα του αρχείου `__init__.py` στον φάκελο `get-voices` με τα ακόλουθα:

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

    Αυτός ο κώδικας υποβάλλει ένα αίτημα HTTP στο τελικό σημείο για να λάβει τις φωνές. Αυτή η λίστα φωνών είναι ένα μεγάλο τμήμα JSON με φωνές για όλες τις γλώσσες, επομένως φιλτράρονται οι φωνές για τη γλώσσα που έχει περαστεί στο σώμα του αιτήματος και, στη συνέχεια, εξάγεται το σύντομο όνομα και επιστρέφεται ως λίστα JSON. Το σύντομο όνομα είναι η τιμή που απαιτείται για τη μετατροπή κειμένου σε ομιλία, επομένως επιστρέφεται μόνο αυτή η τιμή.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Εκτελέστε την εφαρμογή συναρτήσεων τοπικά. Στη συνέχεια, μπορείτε να την καλέσετε με ένα εργαλείο όπως το curl, όπως ακριβώς δοκιμάσατε τη σκανδάλη `text-to-timer` HTTP. Φροντίστε να περάσετε τη γλώσσα ως σώμα JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Αντικαταστήστε το `<language>` με τη γλώσσα σας, όπως `en-GB`, ή `zh-CN`.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Εργασία - ανάκτηση της φωνής από το Wio Terminal

1. Ανοίξτε το `smart-timer` έργο στο VS Code, αν δεν είναι ήδη ανοιχτό.

1. Ανοίξτε το αρχείο `config.h` κεφαλίδας και προσθέστε τη διεύθυνση URL για την εφαρμογή συναρτήσεών σας:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Αντικαταστήστε το `<URL>` με τη διεύθυνση URL της σκανδάλης HTTP `get-voices` στην εφαρμογή συναρτήσεών σας. Θα είναι ίδια με την τιμή για `TEXT_TO_TIMER_FUNCTION_URL`, με τη διαφορά ότι το όνομα της συνάρτησης θα είναι `get-voices` αντί για `text-to-timer`.

1. Δημιουργήστε ένα νέο αρχείο στον φάκελο `src` με όνομα `text_to_speech.h`. Αυτό θα χρησιμοποιηθεί για να οριστεί μια κλάση που μετατρέπει κείμενο σε ομιλία.

1. Προσθέστε τις ακόλουθες οδηγίες include στην αρχή του νέου αρχείου `text_to_speech.h` :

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

1. Προσθέστε τον ακόλουθο κώδικα από κάτω για να δηλώσετε την κλάση `TextToSpeech` , μαζί με ένα στιγμιότυπο που μπορεί να χρησιμοποιηθεί στο υπόλοιπο της εφαρμογής:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Για να καλέσετε την εφαρμογή συναρτήσεών σας, πρέπει να δηλώσετε ένα πρόγραμμα-πελάτη WiFi. Προσθέστε τα ακόλουθα στην ενότητα `private` της κλάσης:

    ```cpp
    WiFiClient _client;
    ```

1. Στην ενότητα `private` , προσθέστε ένα πεδίο για την επιλεγμένη φωνή:

    ```cpp
    String _voice;
    ```

1. Στην ενότητα `public` , προσθέστε μια συνάρτηση `init` που θα λαμβάνει την πρώτη φωνή:

    ```cpp
    void init()
    {
    }
    ```

1. Για να λάβετε τις φωνές, πρέπει να σταλεί στην εφαρμογή συναρτήσεων ένα έγγραφο JSON με τη γλώσσα. Προσθέστε τον ακόλουθο κώδικα στη συνάρτηση `init` για να δημιουργήσετε αυτό το έγγραφο JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Στη συνέχεια, δημιουργήστε ένα `HTTPClient`και χρησιμοποιήστε το για να καλέσετε την εφαρμογή συναρτήσεων και να λάβετε τις φωνές, στέλνοντας το έγγραφο JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Παρακάτω, προσθέστε κώδικα για να ελέγξετε τον κωδικό απόκρισης και, αν είναι 200 (επιτυχία), εξαγάγετε τη λίστα φωνών και ανακτήστε την πρώτη φωνή από τη λίστα:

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

1. Μετά από αυτό, τερματίστε τη σύνδεση του προγράμματος-πελάτη HTTP:

    ```cpp
    httpClient.end();
    ```

1. Ανοίξτε το αρχείο `main.cpp` και προσθέστε την ακόλουθη οδηγία include στην αρχή, για να συμπεριλάβετε αυτό το νέο αρχείο κεφαλίδας:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Στη συνάρτηση `setup` , κάτω από την κλήση προς `speechToText.init();`, προσθέστε τα ακόλουθα για να αρχικοποιήσετε την κλάση `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Δημιουργήστε αυτόν τον κώδικα, μεταφορτώστε τον στο Wio Terminal και δοκιμάστε τον μέσω της σειριακής οθόνης. Βεβαιωθείτε ότι εκτελείται η εφαρμογή συναρτήσεων.

    Θα δείτε τη λίστα των διαθέσιμων φωνών που επιστρέφεται από την εφαρμογή συναρτήσεων, μαζί με την επιλεγμένη φωνή.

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

Αφού επιλέξετε μια φωνή, μπορείτε να τη χρησιμοποιήσετε για να μετατρέψετε κείμενο σε ομιλία. Οι ίδιοι περιορισμοί μνήμης που ισχύουν για τις φωνές ισχύουν και κατά τη μετατροπή ομιλίας σε κείμενο, επομένως θα χρειαστεί να γράψετε την ομιλία σε μια κάρτα SD, έτοιμη για αναπαραγωγή μέσω του ReSpeaker.

> 💁 Σε προηγούμενα μαθήματα αυτού του έργου χρησιμοποιήσατε μνήμη flash για την αποθήκευση ομιλίας που καταγράφηκε από το μικρόφωνο. Σε αυτό το μάθημα χρησιμοποιείται κάρτα SD, καθώς είναι ευκολότερη η αναπαραγωγή ήχου από αυτήν με τις βιβλιοθήκες ήχου της Seeed.

Υπάρχει επίσης ένας ακόμη περιορισμός που πρέπει να λάβετε υπόψη: τα διαθέσιμα δεδομένα ήχου από την υπηρεσία ομιλίας και οι μορφές που υποστηρίζει το Wio Terminal. Σε αντίθεση με τους πλήρεις υπολογιστές, οι βιβλιοθήκες ήχου για μικροελεγκτές μπορεί να υποστηρίζουν πολύ περιορισμένο αριθμό μορφών ήχου. Για παράδειγμα, η βιβλιοθήκη Seeed Arduino Audio, η οποία μπορεί να αναπαράγει ήχο μέσω του ReSpeaker, υποστηρίζει μόνο ήχο με ρυθμό δειγματοληψίας 44,1 KHz. Οι υπηρεσίες ομιλίας Azure μπορούν να παρέχουν ήχο σε διάφορες μορφές, αλλά καμία δεν χρησιμοποιεί αυτόν τον ρυθμό δειγματοληψίας· παρέχουν μόνο 8 KHz, 16 KHz, 24 KHz και 48 KHz. Αυτό σημαίνει ότι ο ήχος πρέπει να υποβληθεί σε επαναδειγματοληψία στα 44,1 KHz, κάτι που απαιτεί περισσότερους πόρους από όσους διαθέτει το Wio Terminal, ειδικά μνήμη.

Όταν χρειάζεται να χειριστείτε δεδομένα με αυτόν τον τρόπο, συχνά είναι προτιμότερο να χρησιμοποιείτε κώδικα χωρίς διακομιστή, ειδικά αν τα δεδομένα προέρχονται από κλήση ιστού. Το Wio Terminal μπορεί να καλέσει μια συνάρτηση χωρίς διακομιστή, περνώντας το κείμενο προς μετατροπή, και η συνάρτηση χωρίς διακομιστή μπορεί τόσο να καλέσει την υπηρεσία ομιλίας για τη μετατροπή κειμένου σε ομιλία όσο και να εκτελέσει επαναδειγματοληψία του ήχου στον απαιτούμενο ρυθμό δειγματοληψίας. Στη συνέχεια, μπορεί να επιστρέψει τον ήχο στη μορφή που χρειάζεται το Wio Terminal, ώστε να αποθηκευτεί στην κάρτα SD και να αναπαραχθεί μέσω του ReSpeaker.

### Εργασία - δημιουργία συνάρτησης χωρίς διακομιστή για τη μετατροπή κειμένου σε ομιλία

1. Ανοίξτε το `smart-timer-trigger` έργο σας στο VS Code και ανοίξτε το τερματικό, διασφαλίζοντας ότι είναι ενεργοποιημένο το εικονικό περιβάλλον. Αν δεν είναι, κλείστε το τερματικό και δημιουργήστε το ξανά.

1. Προσθέστε σε αυτήν την εφαρμογή μια νέα σκανδάλη HTTP με όνομα `text-to-speech` χρησιμοποιώντας την ακόλουθη εντολή από το τερματικό του VS Code, μέσα στον ριζικό φάκελο του έργου της εφαρμογής συναρτήσεων:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Με αυτόν τον τρόπο θα δημιουργηθεί μια σκανδάλη HTTP με όνομα `text-to-speech`.

1. Το πακέτο Pip [librosa](https://librosa.org) περιλαμβάνει συναρτήσεις για επαναδειγματοληψία ήχου, επομένως προσθέστε το στο αρχείο `requirements.txt` :

    ```sh
    librosa
    ```

    Αφού το προσθέσετε, εγκαταστήστε τα πακέτα Pip χρησιμοποιώντας την ακόλουθη εντολή από το τερματικό του VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Αν χρησιμοποιείτε Linux, συμπεριλαμβανομένου του Raspberry Pi OS, ίσως χρειαστεί να εγκαταστήσετε το `libsndfile` με την ακόλουθη εντολή:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Για να μετατρέψετε κείμενο σε ομιλία, δεν μπορείτε να χρησιμοποιήσετε απευθείας το κλειδί API ομιλίας· αντίθετα, πρέπει να ζητήσετε ένα διακριτικό πρόσβασης, χρησιμοποιώντας το κλειδί API για την πιστοποίηση του αιτήματος διακριτικού πρόσβασης. Ανοίξτε το αρχείο `__init__.py` από τον φάκελο `text-to-speech` και αντικαταστήστε όλο τον κώδικα σε αυτό με τα ακόλουθα:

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

    Αυτό ορίζει σταθερές για την τοποθεσία και το κλειδί ομιλίας, οι οποίες θα διαβαστούν από τις ρυθμίσεις. Στη συνέχεια ορίζει τη συνάρτηση `get_access_token` που θα ανακτά ένα διακριτικό πρόσβασης για την υπηρεσία ομιλίας.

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

    Αυτό ορίζει τη σκανδάλη HTTP που μετατρέπει κείμενο σε ομιλία. Εξάγει από το σώμα JSON του αιτήματος το κείμενο προς μετατροπή, τη γλώσσα και τη φωνή, δημιουργεί SSML για να ζητήσει την ομιλία και, στη συνέχεια, καλεί το σχετικό REST API με πιστοποίηση μέσω του διακριτικού πρόσβασης. Αυτή η κλήση REST API επιστρέφει τον ήχο κωδικοποιημένο ως μονοφωνικό αρχείο WAV 16 bit, 48 KHz, όπως ορίζεται από την τιμή του `playback_format`, η οποία αποστέλλεται στην κλήση REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Εκτελέστε την εφαρμογή συναρτήσεων τοπικά ή αναπτύξτε την στο cloud. Στη συνέχεια, μπορείτε να την καλέσετε με ένα εργαλείο όπως το curl, όπως ακριβώς δοκιμάσατε τη σκανδάλη `text-to-timer` HTTP. Φροντίστε να περάσετε τη γλώσσα, τη φωνή και το κείμενο ως σώμα JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Αντικαταστήστε το `<language>` με τη γλώσσα σας, όπως `en-GB`, ή `zh-CN`. Αντικαταστήστε το `<voice>` με τη φωνή που θέλετε να χρησιμοποιήσετε. Αντικαταστήστε το `<text>` με το κείμενο που θέλετε να μετατρέψετε σε ομιλία. Μπορείτε να αποθηκεύσετε την έξοδο σε αρχείο και να την αναπαράγετε με οποιοδήποτε πρόγραμμα αναπαραγωγής ήχου που υποστηρίζει αρχεία WAV.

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

    Με αυτόν τον τρόπο θα αποθηκευτεί ο ήχος στο αρχείο `hello.wav` στον τρέχοντα κατάλογο.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Εργασία - ανάκτηση της ομιλίας από το Wio Terminal

1. Ανοίξτε το `smart-timer` έργο στο VS Code, αν δεν είναι ήδη ανοιχτό.

1. Ανοίξτε το αρχείο `config.h` κεφαλίδας και προσθέστε τη διεύθυνση URL για την εφαρμογή συναρτήσεών σας:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Αντικαταστήστε το `<URL>` με τη διεύθυνση URL της σκανδάλης HTTP `text-to-speech` στην εφαρμογή συναρτήσεών σας. Θα είναι ίδια με την τιμή για `TEXT_TO_TIMER_FUNCTION_URL`, με τη διαφορά ότι το όνομα της συνάρτησης θα είναι `text-to-speech` αντί για `text-to-timer`.

1. Ανοίξτε το αρχείο `text_to_speech.h` κεφαλίδας και προσθέστε την ακόλουθη μέθοδο στην ενότητα `public` της κλάσης `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Στη μέθοδο `convertTextToSpeech` , προσθέστε τον ακόλουθο κώδικα για να δημιουργήσετε το JSON που θα σταλεί στην εφαρμογή συναρτήσεων:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Αυτό γράφει τη γλώσσα, τη φωνή και το κείμενο στο έγγραφο JSON και, στη συνέχεια, το σειριοποιεί σε συμβολοσειρά.

1. Κάτω από αυτό, προσθέστε τον ακόλουθο κώδικα για να καλέσετε την εφαρμογή συναρτήσεων:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Αυτό δημιουργεί ένα HTTPClient και, στη συνέχεια, υποβάλλει ένα αίτημα POST χρησιμοποιώντας το έγγραφο JSON στη σκανδάλη HTTP μετατροπής κειμένου σε ομιλία.

1. Αν η κλήση πετύχει, τα ακατέργαστα δυαδικά δεδομένα που επιστρέφονται από την κλήση στην εφαρμογή συναρτήσεων μπορούν να μεταδοθούν σε ένα αρχείο στην κάρτα SD. Προσθέστε τον ακόλουθο κώδικα για να το κάνετε:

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

1. Το κείμενο που πρόκειται να εκφωνηθεί μπορεί πλέον να μετατραπεί σε ήχο. Στο `main.cpp` αρχείο, προσθέστε την ακόλουθη γραμμή στο τέλος της `say` συνάρτησης για τη μετατροπή του κειμένου που θέλετε να εκφωνηθεί σε ήχο:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Εργασία - αναπαραγωγή ήχου από το Wio Terminal

**Σύντομα διαθέσιμο**

## Ανάπτυξη της εφαρμογής functions στο cloud

Ο λόγος για τον οποίο εκτελούμε τοπικά την εφαρμογή functions είναι ότι το `librosa` πακέτο Pip στο Linux εξαρτάται από μια βιβλιοθήκη που δεν είναι εγκατεστημένη από προεπιλογή και πρέπει να εγκατασταθεί προτού μπορέσει να εκτελεστεί η εφαρμογή functions. Οι εφαρμογές functions είναι χωρίς διακομιστή — δεν υπάρχουν διακομιστές τους οποίους μπορείτε να διαχειριστείτε εσείς, επομένως δεν υπάρχει τρόπος να εγκαταστήσετε εκ των προτέρων αυτήν τη βιβλιοθήκη.

Αντί γι’ αυτό, μπορείτε να αναπτύξετε την εφαρμογή functions χρησιμοποιώντας ένα κοντέινερ Docker. Αυτό το κοντέινερ αναπτύσσεται από το cloud κάθε φορά που χρειάζεται να εκκινήσει μια νέα παρουσία της εφαρμογής functions (όπως όταν η ζήτηση υπερβαίνει τους διαθέσιμους πόρους ή όταν η εφαρμογή functions δεν έχει χρησιμοποιηθεί για κάποιο διάστημα και τερματίζεται).

Μπορείτε να βρείτε τις οδηγίες για τη ρύθμιση μιας εφαρμογής functions και την ανάπτυξή της μέσω Docker στην τεκμηρίωση [Δημιουργία συνάρτησης στο Linux με χρήση προσαρμοσμένου κοντέινερ στο Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Αφού ολοκληρωθεί η ανάπτυξη, μπορείτε να τροποποιήσετε τον κώδικα του Wio Terminal ώστε να αποκτά πρόσβαση σε αυτήν τη συνάρτηση:

1. Προσθέστε το πιστοποιητικό Azure Functions στο `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIFWjCCBEKgAwIBAgIQDxSWXyAgaZlP1ceseIlB4jANBgkqhkiG9w0BAQsFADBa\r\n"
        "MQswCQYDVQQGEwJJRTESMBAGA1UEChMJQmFsdGltb3JlMRMwEQYDVQQLEwpDeWJl\r\n"
        "clRydXN0MSIwIAYDVQQDExlCYWx0aW1vcmUgQ3liZXJUcnVzdCBSb290MB4XDTIw\r\n"
        "MDcyMTIzMDAwMFoXDTI0MTAwODA3MDAwMFowTzELMAkGA1UEBhMCVVMxHjAcBgNV\r\n"
        "BAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjEgMB4GA1UEAxMXTWljcm9zb2Z0IFJT\r\n"
        "QSBUTFMgQ0EgMDEwggIiMA0GCSqGSIb3DQEBAQUAA4ICDwAwggIKAoICAQCqYnfP\r\n"
        "mmOyBoTzkDb0mfMUUavqlQo7Rgb9EUEf/lsGWMk4bgj8T0RIzTqk970eouKVuL5R\r\n"
        "IMW/snBjXXgMQ8ApzWRJCZbar879BV8rKpHoAW4uGJssnNABf2n17j9TiFy6BWy+\r\n"
        "IhVnFILyLNK+W2M3zK9gheiWa2uACKhuvgCca5Vw/OQYErEdG7LBEzFnMzTmJcli\r\n"
        "W1iCdXby/vI/OxbfqkKD4zJtm45DJvC9Dh+hpzqvLMiK5uo/+aXSJY+SqhoIEpz+\r\n"
        "rErHw+uAlKuHFtEjSeeku8eR3+Z5ND9BSqc6JtLqb0bjOHPm5dSRrgt4nnil75bj\r\n"
        "c9j3lWXpBb9PXP9Sp/nPCK+nTQmZwHGjUnqlO9ebAVQD47ZisFonnDAmjrZNVqEX\r\n"
        "F3p7laEHrFMxttYuD81BdOzxAbL9Rb/8MeFGQjE2Qx65qgVfhH+RsYuuD9dUw/3w\r\n"
        "ZAhq05yO6nk07AM9c+AbNtRoEcdZcLCHfMDcbkXKNs5DJncCqXAN6LhXVERCw/us\r\n"
        "G2MmCMLSIx9/kwt8bwhUmitOXc6fpT7SmFvRAtvxg84wUkg4Y/Gx++0j0z6StSeN\r\n"
        "0EJz150jaHG6WV4HUqaWTb98Tm90IgXAU4AW2GBOlzFPiU5IY9jt+eXC2Q6yC/Zp\r\n"
        "TL1LAcnL3Qa/OgLrHN0wiw1KFGD51WRPQ0Sh7QIDAQABo4IBJTCCASEwHQYDVR0O\r\n"
        "BBYEFLV2DDARzseSQk1Mx1wsyKkM6AtkMB8GA1UdIwQYMBaAFOWdWTCCR1jMrPoI\r\n"
        "VDaGezq1BE3wMA4GA1UdDwEB/wQEAwIBhjAdBgNVHSUEFjAUBggrBgEFBQcDAQYI\r\n"
        "KwYBBQUHAwIwEgYDVR0TAQH/BAgwBgEB/wIBADA0BggrBgEFBQcBAQQoMCYwJAYI\r\n"
        "KwYBBQUHMAGGGGh0dHA6Ly9vY3NwLmRpZ2ljZXJ0LmNvbTA6BgNVHR8EMzAxMC+g\r\n"
        "LaArhilodHRwOi8vY3JsMy5kaWdpY2VydC5jb20vT21uaXJvb3QyMDI1LmNybDAq\r\n"
        "BgNVHSAEIzAhMAgGBmeBDAECATAIBgZngQwBAgIwCwYJKwYBBAGCNyoBMA0GCSqG\r\n"
        "SIb3DQEBCwUAA4IBAQCfK76SZ1vae4qt6P+dTQUO7bYNFUHR5hXcA2D59CJWnEj5\r\n"
        "na7aKzyowKvQupW4yMH9fGNxtsh6iJswRqOOfZYC4/giBO/gNsBvwr8uDW7t1nYo\r\n"
        "DYGHPpvnpxCM2mYfQFHq576/TmeYu1RZY29C4w8xYBlkAA8mDJfRhMCmehk7cN5F\r\n"
        "JtyWRj2cZj/hOoI45TYDBChXpOlLZKIYiG1giY16vhCRi6zmPzEwv+tk156N6cGS\r\n"
        "Vm44jTQ/rs1sa0JSYjzUaYngoFdZC4OfxnIkQvUIA4TOFmPzNPEFdjcZsgbeEz4T\r\n"
        "cGHTBPK4R28F44qIMCtHRV55VMX53ev6P3hRddJb\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Αλλάξτε όλα τα include του `<WiFiClient.h>` σε `<WiFiClientSecure.h>`.

1. Αλλάξτε όλα τα πεδία `WiFiClient` σε `WiFiClientSecure`.

1. Σε κάθε κλάση που έχει ένα πεδίο `WiFiClientSecure` προσθέστε έναν κατασκευαστή και ορίστε το πιστοποιητικό σε αυτόν τον κατασκευαστή:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->