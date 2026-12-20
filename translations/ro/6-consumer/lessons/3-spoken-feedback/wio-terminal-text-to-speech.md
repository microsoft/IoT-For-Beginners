# Text transformat în vorbire - Wio Terminal

În această parte a lecției, veți transforma textul în vorbire pentru a oferi feedback vocal.

## Text transformat în vorbire

SDK-ul pentru servicii de vorbire pe care l-ați folosit în lecția anterioară pentru a transforma vorbirea în text poate fi folosit și pentru a transforma textul în vorbire.

## Obținerea unei liste de voci

Când solicitați generarea vorbirii, trebuie să specificați vocea care va fi folosită, deoarece vorbirea poate fi generată cu o varietate de voci. Fiecare limbă acceptă mai multe voci, iar lista vocilor acceptate pentru fiecare limbă poate fi obținută din SDK-ul pentru servicii de vorbire. Aici intervin limitările microcontrolerelor: apelul pentru obținerea listei de voci acceptate de serviciile de transformare a textului în vorbire returnează un document JSON cu o dimensiune de peste 77 KB, mult prea mare pentru a fi procesat de Wio Terminal. La momentul redactării, lista completă conține 215 voci, fiecare definită printr-un document JSON precum cel de mai jos:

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

Acest JSON este pentru vocea **Aria** , care are mai multe stiluri vocale. La transformarea textului în vorbire, este necesară doar denumirea scurtă, `en-US-AriaNeural`.

În loc să descărcați și să decodați întreaga listă pe microcontroler, va trebui să scrieți mai mult cod fără server pentru a prelua lista de voci pentru limba pe care o folosiți și să apelați acest cod din Wio Terminal. Codul poate apoi să aleagă o voce potrivită din listă, de exemplu prima pe care o găsește.

### Sarcină - creați o funcție fără server pentru a obține o listă de voci

1. Deschideți `smart-timer-trigger` proiectul în VS Code și deschideți terminalul, asigurându-vă că mediul virtual este activat. Dacă nu este, închideți terminalul și creați-l din nou.

1. Deschideți fișierul `local.settings.json` și adăugați setările pentru cheia API și locația serviciului de vorbire:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Înlocuiți `<key>` cu cheia API pentru resursa serviciului de vorbire. Înlocuiți `<location>` cu locația folosită la crearea resursei serviciului de vorbire.

1. Adăugați la această aplicație un declanșator HTTP nou, numit `get-voices` folosind următoarea comandă din terminalul VS Code, în folderul rădăcină al proiectului aplicației de funcții:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Aceasta va crea un declanșator HTTP numit `get-voices`.

1. Înlocuiți conținutul fișierului `__init__.py` din folderul `get-voices` cu următorul conținut:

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

    Acest cod trimite o solicitare HTTP către punctul final pentru a obține vocile. Lista vocilor este un bloc mare de JSON care conține voci pentru toate limbile, așa că sunt filtrate vocile pentru limba transmisă în corpul solicitării, apoi se extrage denumirea scurtă și se returnează ca listă JSON. Denumirea scurtă este valoarea necesară pentru a transforma textul în vorbire, deci se returnează doar această valoare.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Rulați local aplicația de funcții. Apoi o puteți apela cu un instrument precum curl, la fel cum ați testat declanșatorul `text-to-timer` HTTP. Asigurați-vă că transmiteți limba ca corp JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Înlocuiți `<language>` cu limba dorită, de exemplu `en-GB`, sau `zh-CN`.

> 💁 Puteți găsi acest cod în folderul [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Sarcină - preluați vocea de pe Wio Terminal

1. Deschideți proiectul `smart-timer` în VS Code, dacă nu este deja deschis.

1. Deschideți fișierul `config.h` antet și adăugați URL-ul aplicației de funcții:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Înlocuiți `<URL>` cu URL-ul pentru declanșatorul HTTP `get-voices` din aplicația de funcții. Acesta va fi același cu valoarea pentru `TEXT_TO_TIMER_FUNCTION_URL`, însă numele funcției va fi `get-voices` în loc de `text-to-timer`.

1. Creați un fișier nou în folderul `src` numit `text_to_speech.h`. Acesta va fi folosit pentru a defini o clasă care transformă textul în vorbire.

1. Adăugați următoarele directive include la începutul noului fișier `text_to_speech.h` :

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

1. Adăugați codul următor mai jos pentru a declara clasa `TextToSpeech` , împreună cu o instanță care poate fi folosită în restul aplicației:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Pentru a apela aplicația de funcții, trebuie să declarați un client Wi-Fi. Adăugați următoarele în secțiunea `private` a clasei:

    ```cpp
    WiFiClient _client;
    ```

1. În secțiunea `private` , adăugați un câmp pentru vocea selectată:

    ```cpp
    String _voice;
    ```

1. În secțiunea `public` , adăugați o funcție `init` care va obține prima voce:

    ```cpp
    void init()
    {
    }
    ```

1. Pentru a obține vocile, trebuie trimis către aplicația de funcții un document JSON care conține limba. Adăugați următorul cod în funcția `init` pentru a crea acest document JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Apoi creați un `HTTPClient`, apoi folosiți-l pentru a apela aplicația de funcții și a obține vocile, trimițând documentul JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Mai jos, adăugați cod pentru a verifica codul răspunsului și, dacă acesta este 200 (succes), extrageți lista de voci și preluați prima voce din listă:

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

1. După aceasta, încheiați conexiunea clientului HTTP:

    ```cpp
    httpClient.end();
    ```

1. Deschideți fișierul `main.cpp` și adăugați următoarea directivă include la începutul acestuia pentru a include noul fișier antet:

    ```cpp
    #include "text_to_speech.h"
    ```

1. În funcția `setup` , sub apelul către `speechToText.init();`, adăugați următorul cod pentru a inițializa clasa `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Compilați acest cod, încărcați-l pe Wio Terminal și testați-l folosind monitorul serial. Asigurați-vă că aplicația de funcții rulează.

    Veți vedea lista vocilor disponibile returnată de aplicația de funcții, împreună cu vocea selectată.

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

## Transformarea textului în vorbire

După ce aveți o voce pe care să o folosiți, o puteți utiliza pentru a transforma textul în vorbire. Aceleași limitări de memorie care se aplică vocilor se aplică și la transformarea vorbirii în text, așa că va trebui să scrieți vorbirea pe un card SD, pregătită pentru a fi redată prin ReSpeaker.

> 💁 În lecțiile anterioare ale acestui proiect, ați folosit memoria flash pentru a stoca vorbirea captată de microfon. În această lecție se folosește un card SD, deoarece redarea sunetului de pe acesta este mai ușoară cu bibliotecile audio Seeed.

Mai există o limitare de luat în considerare: datele audio disponibile de la serviciul de vorbire și formatele acceptate de Wio Terminal. Spre deosebire de calculatoarele obișnuite, bibliotecile audio pentru microcontrolere pot accepta foarte puține formate audio. De exemplu, biblioteca Seeed Arduino Audio, care poate reda sunet prin ReSpeaker, acceptă doar sunet cu o rată de eșantionare de 44,1 KHz. Serviciile Azure de vorbire pot furniza audio în mai multe formate, dar niciunul nu folosește această rată de eșantionare; sunt disponibile doar 8 KHz, 16 KHz, 24 KHz și 48 KHz. Aceasta înseamnă că sunetul trebuie reeșantionat la 44,1 KHz, operație care ar necesita mai multe resurse decât are Wio Terminal, în special memorie.

Când este necesară manipularea unor date de acest fel, de multe ori este mai bine să folosiți cod fără server, mai ales dacă datele sunt obținute printr-un apel web. Wio Terminal poate apela o funcție fără server și îi poate transmite textul de transformat, iar funcția fără server poate atât să apeleze serviciul de vorbire pentru a transforma textul în vorbire, cât și să reeșantioneze sunetul la rata de eșantionare necesară. Apoi poate returna sunetul în formatul de care are nevoie Wio Terminal, pentru a-l stoca pe cardul SD și a-l reda prin ReSpeaker.

### Sarcină - creați o funcție fără server pentru a transforma textul în vorbire

1. Deschideți `smart-timer-trigger` proiectul în VS Code și deschideți terminalul, asigurându-vă că mediul virtual este activat. Dacă nu este, închideți terminalul și creați-l din nou.

1. Adăugați la această aplicație un declanșator HTTP nou, numit `text-to-speech` folosind următoarea comandă din terminalul VS Code, în folderul rădăcină al proiectului aplicației de funcții:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Aceasta va crea un declanșator HTTP numit `text-to-speech`.

1. Pachetul [librosa](https://librosa.org) Pip conține funcții pentru reeșantionarea sunetului, așa că adăugați-l în fișierul `requirements.txt` :

    ```sh
    librosa
    ```

    După ce ați adăugat acest pachet, instalați pachetele Pip folosind următoarea comandă din terminalul VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Dacă folosiți Linux, inclusiv Raspberry Pi OS, poate fi necesar să instalați `libsndfile` folosind următoarea comandă:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Pentru a transforma textul în vorbire, nu puteți folosi direct cheia API pentru serviciul de vorbire; în schimb, trebuie să solicitați un token de acces, folosind cheia API pentru autentificarea solicitării tokenului de acces. Deschideți fișierul `__init__.py` din folderul `text-to-speech` și înlocuiți tot codul din acesta cu următorul:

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

    Acesta definește constante pentru locație și cheia serviciului de vorbire, care vor fi citite din setări. Apoi definește funcția `get_access_token` care va prelua un token de acces pentru serviciul de vorbire.

1. Mai jos, adăugați următorul cod:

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

    Acesta definește declanșatorul HTTP care transformă textul în vorbire. Extrage textul de transformat, limba și vocea din corpul JSON al solicitării, construiește SSML pentru a solicita generarea vorbirii, apoi apelează API-ul REST relevant, autentificându-se cu tokenul de acces. Acest apel API REST returnează sunetul codificat ca fișier WAV mono pe 16 biți, la 48 KHz, definit de valoarea `playback_format`, care este transmisă apelului API REST.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Rulați local aplicația de funcții sau implementați-o în cloud. Apoi o puteți apela cu un instrument precum curl, la fel cum ați testat declanșatorul `text-to-timer` HTTP. Asigurați-vă că transmiteți limba, vocea și textul în corpul JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Înlocuiți `<language>` cu limba dorită, de exemplu `en-GB`, sau `zh-CN`. Înlocuiți `<voice>` cu vocea pe care doriți să o folosiți. Înlocuiți `<text>` cu textul pe care doriți să-l transformați în vorbire. Puteți salva rezultatul într-un fișier și îl puteți reda cu orice player audio care poate reda fișiere WAV.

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

    Aceasta va salva sunetul în `hello.wav` în directorul curent.

> 💁 Puteți găsi acest cod în folderul [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Sarcină - preluați vorbirea pe Wio Terminal

1. Deschideți proiectul `smart-timer` în VS Code, dacă nu este deja deschis.

1. Deschideți fișierul `config.h` antet și adăugați URL-ul aplicației de funcții:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Înlocuiți `<URL>` cu URL-ul pentru declanșatorul HTTP `text-to-speech` din aplicația de funcții. Acesta va fi același cu valoarea pentru `TEXT_TO_TIMER_FUNCTION_URL`, însă numele funcției va fi `text-to-speech` în loc de `text-to-timer`.

1. Deschideți fișierul `text_to_speech.h` antet și adăugați următoarea metodă în secțiunea `public` a clasei `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. În metoda `convertTextToSpeech` , adăugați următorul cod pentru a crea JSON-ul care va fi trimis aplicației de funcții:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Acesta scrie limba, vocea și textul în documentul JSON, apoi îl serializează într-un șir.

1. Mai jos, adăugați următorul cod pentru a apela aplicația de funcții:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Acesta creează un HTTPClient, apoi trimite o solicitare POST folosind documentul JSON către declanșatorul HTTP pentru transformarea textului în vorbire.

1. Dacă apelul reușește, datele binare brute returnate de apelul către aplicația de funcții pot fi transmise în flux către un fișier de pe cardul SD. Adăugați următorul cod pentru a face acest lucru:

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

    Acest cod verifică răspunsul și, dacă acesta este 200 (succes), datele binare sunt transmise în flux către un fișier din rădăcina cardului SD, numit `SPEECH.WAV`.

1. La sfârșitul acestei metode, închideți conexiunea HTTP:

    ```cpp
    httpClient.end();
    ```

1. Textul care urmează să fie rostit poate fi acum convertit în audio. În `main.cpp` fișier, adăugați următoarea linie la sfârșitul `say` funcției pentru a converti textul de rostit în audio:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Sarcină – redarea audio pe Wio Terminal

**În curând**

## Implementarea aplicației de funcții în cloud

Motivul pentru care rulăm aplicația de funcții local este că pachetul `librosa` pentru Linux depinde de o bibliotecă care nu este instalată implicit și care trebuie instalată înainte ca aplicația de funcții să poată rula. Aplicațiile de funcții sunt fără servere — nu există servere pe care să le puteți gestiona singuri, deci nu există nicio modalitate de a instala această bibliotecă în prealabil.

În schimb, puteți face acest lucru implementând aplicația de funcții folosind un container Docker. Acest container este implementat de cloud ori de câte ori este necesar să pornească o instanță nouă a aplicației de funcții (de exemplu, când cererea depășește resursele disponibile sau dacă aplicația de funcții nu a fost folosită o perioadă și este oprită).

Puteți găsi instrucțiunile pentru configurarea unei aplicații de funcții și implementarea acesteia prin Docker în documentația [Crearea unei funcții pe Linux folosind un container personalizat, din Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

După ce aceasta a fost implementată, puteți modifica codul Wio Terminal pentru a accesa această funcție:

1. Adăugați certificatul Azure Functions la `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Modificați toate includerile din `<WiFiClient.h>` în `<WiFiClientSecure.h>`.

1. Modificați toate câmpurile `WiFiClient` în `WiFiClientSecure`.

1. În fiecare clasă care are un câmp `WiFiClientSecure` adăugați un constructor și setați certificatul în acel constructor:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->