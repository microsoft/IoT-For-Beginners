# Pretvaranje teksta u govor – Wio Terminal

U ovom ćete dijelu lekcije pretvoriti tekst u govor kako biste pružili zvučnu povratnu informaciju.

## Pretvaranje teksta u govor

SDK za govorne usluge koji ste u prošloj lekciji koristili za pretvaranje govora u tekst može se upotrijebiti i za pretvaranje teksta natrag u govor.

## Dohvaćanje popisa glasova

Pri zatraživanju govora morate navesti glas koji ćete upotrijebiti jer se govor može generirati različitim glasovima. Svaki jezik podržava niz različitih glasova, a popis podržanih glasova za svaki jezik možete dohvatiti putem SDK-a za govorne usluge. Ovdje dolaze do izražaja ograničenja mikrokontrolera – poziv kojim se dohvaća popis glasova koje podržavaju usluge pretvaranja teksta u govor vraća JSON dokument veći od 77 KB, što je preveliko da bi ga Wio Terminal mogao obraditi. U trenutku pisanja ovog teksta cijeli popis sadrži 215 glasova, od kojih je svaki definiran JSON dokumentom poput sljedećeg:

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

Ovaj JSON odnosi se na glas **Aria** , koji ima više stilova glasa. Pri pretvaranju teksta u govor potreban je samo kratki naziv, `en-US-AriaNeural`.

Umjesto preuzimanja i dekodiranja cijelog tog popisa na mikrokontroleru, morat ćete napisati dodatni kod bez poslužitelja za dohvaćanje popisa glasova za jezik koji upotrebljavate te ga pozvati iz svojeg Wio Terminala. Zatim vaš kod može odabrati odgovarajući glas s popisa, primjerice prvi koji pronađe.

### Zadatak – izrada funkcije bez poslužitelja za dohvaćanje popisa glasova

1. Otvorite svoj `smart-timer-trigger` projekt u VS Codeu i otvorite terminal pazeći da je virtualno okruženje aktivirano. Ako nije, zatvorite terminal i izradite ga ponovno.

1. Otvorite datoteku `local.settings.json` i dodajte postavke za API ključ i lokaciju govornog API-ja:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Zamijenite `<key>` API ključem za resurs govorne usluge. Zamijenite `<location>` lokacijom koju ste upotrijebili pri izradi resursa govorne usluge.

1. Dodajte ovoj aplikaciji novi HTTP okidač pod nazivom `get-voices` pomoću sljedeće naredbe u terminalu VS Codea, iz korijenske mape projekta aplikacije Functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Time ćete izraditi HTTP okidač pod nazivom `get-voices`.

1. Zamijenite sadržaj datoteke `__init__.py` u mapi `get-voices` sljedećim sadržajem:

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

    Ovaj kod šalje HTTP zahtjev krajnjoj točki radi dohvaćanja glasova. Popis glasova velik je blok JSON-a koji sadrži glasove za sve jezike, pa se izdvajaju glasovi za jezik naveden u tijelu zahtjeva, a zatim se izdvaja kratki naziv i vraća kao JSON popis. Kratki naziv vrijednost je potrebna za pretvaranje teksta u govor, pa se vraća samo ta vrijednost.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Pokrenite aplikaciju Functions lokalno. Zatim je možete pozvati alatom kao što je curl, na isti način na koji ste testirali svoj `text-to-timer` HTTP okidač. Obavezno proslijedite jezik kao JSON tijelo:

    ```json
    {
        "language":"<language>"
    }
    ```

    Zamijenite `<language>` svojim jezikom, primjerice `en-GB`, ili `zh-CN`.

> 💁 Ovaj kod možete pronaći u mapi [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Zadatak – dohvaćanje glasa na Wio Terminalu

1. Otvorite projekt `smart-timer` u VS Codeu ako već nije otvoren.

1. Otvorite datoteku `config.h` zaglavlja i dodajte URL aplikacije Functions:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Zamijenite `<URL>` URL-om `get-voices` HTTP okidača u svojoj aplikaciji Functions. Bit će jednak vrijednosti za `TEXT_TO_TIMER_FUNCTION_URL`, samo što će naziv funkcije biti `get-voices` umjesto `text-to-timer`.

1. Izradite novu datoteku u mapi `src` pod nazivom `text_to_speech.h`. Ta će se datoteka upotrijebiti za definiranje klase za pretvaranje teksta u govor.

1. Dodajte sljedeće direktive include na vrh nove datoteke `text_to_speech.h` :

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

1. Ispod toga dodajte sljedeći kod da biste deklarirali klasu `TextToSpeech` i njezinu instancu koju možete upotrijebiti u ostatku aplikacije:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Za pozivanje aplikacije Functions morate deklarirati WiFi klijent. Dodajte sljedeće u odjeljak `private` klase:

    ```cpp
    WiFiClient _client;
    ```

1. U odjeljak `private` dodajte polje za odabrani glas:

    ```cpp
    String _voice;
    ```

1. U odjeljak `public` dodajte funkciju `init` koja će dohvatiti prvi glas:

    ```cpp
    void init()
    {
    }
    ```

1. Da biste dohvatili glasove, aplikaciji Functions potrebno je poslati JSON dokument s jezikom. Dodajte sljedeći kod u funkciju `init` za izradu tog JSON dokumenta:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Zatim izradite instancu `HTTPClient`i upotrijebite je za pozivanje aplikacije Functions radi dohvaćanja glasova, slanjem JSON dokumenta:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Ispod toga dodajte kod za provjeru koda odgovora i, ako je 200 (uspjeh), izdvojite popis glasova i dohvatite prvi s popisa:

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

1. Nakon toga prekinite vezu HTTP klijenta:

    ```cpp
    httpClient.end();
    ```

1. Otvorite datoteku `main.cpp` i lisää seuraava include-direktiivi alkuun, jotta uusi otsikkotiedosto sisällytetään:

    ```cpp
    #include "text_to_speech.h"
    ```

1. U funktioon `setup` , sen kutsun jälkeen `speechToText.init();`, lisää seuraava koodi luodaksesi luokan `TextToSpeech` ilmentymän:

    ```cpp
    textToSpeech.init();
    ```

1. Käännä tämä koodi, lataa se Wio Terminaliin ja testaa se sarjamonitorin avulla. Varmista, että sovelluksesi Functions on käynnissä.

    Näet sovelluksen Functions palauttaman käytettävissä olevien äänten luettelon ja valitun äänen.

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

## Muunna teksti puheeksi

Kun olet valinnut käytettävän äänen, voit muuntaa tekstiä puheeksi sen avulla. Äänten yhteydessä mainitut muistirajoitukset koskevat myös puheen muuntamista tekstiksi, joten sinun on tallennettava puhe SD-kortille, jotta se voidaan toistaa ReSpeakerin kautta.

> 💁 Projektin aiemmissa oppitunneissa käytit flash-muistia mikrofonilla tallennetun puheen tallentamiseen. Tässä oppitunnissa käytetään SD-korttia, koska äänen toistaminen siitä Seeedin äänikirjastojen avulla on helpompaa.

Huomioitavana on myös toinen rajoitus: puhepalvelusta saatavilla oleva äänidata sekä Wio Terminalin tukemat tiedostomuodot. Täysimittaisista tietokoneista poiketen mikrokontrollerien äänikirjastot voivat tukea vain hyvin rajallista määrää äänimuotoja. Esimerkiksi Seeed Arduino Audio -kirjasto, jolla ääntä voidaan toistaa ReSpeakerin kautta, tukee vain 44,1 kHz:n näytteenottotaajuutta. Azure-puhepalvelut voivat tuottaa ääntä useissa eri muodoissa, mutta niiden näytteenottotaajuus ei ole tämä; palvelut tuottavat ääntä vain taajuuksilla 8, 16, 24 ja 48 kHz. Ääni on siis muunnettava uudelleen 44,1 kHz:n näytteenottotaajuudelle, mikä vaatisi enemmän resursseja kuin Wio Terminalissa on käytettävissä, erityisesti muistia.

Kun dataa on käsiteltävä tällä tavoin, on usein parempi käyttää palvelimetonta koodia, etenkin jos data haetaan verkkokutsulla. Wio Terminal voi kutsua palvelimetonta funktiota ja välittää sille muunnettavan tekstin. Palvelimeton funktio voi sekä kutsua puhepalvelua tekstin muuntamiseksi puheeksi että muuntaa äänen uudelleen vaaditulle näytteenottotaajuudelle. Sen jälkeen se voi palauttaa äänen muodossa, jossa Wio Terminal voi tallentaa sen SD-kortille ja toistaa ReSpeakerin kautta.

### Zadatak – izrada funkcije bez poslužitelja za pretvaranje teksta u govor

1. Otvorite svoj `smart-timer-trigger` projekt u VS Codeu i otvorite terminal pazeći da je virtualno okruženje aktivirano. Ako nije, zatvorite terminal i izradite ga ponovno.

1. Dodajte ovoj aplikaciji novi HTTP okidač pod nazivom `text-to-speech` pomoću sljedeće naredbe u terminalu VS Codea, iz korijenske mape projekta aplikacije Functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Time ćete izraditi HTTP okidač pod nazivom `text-to-speech`.

1. Paket [librosa](https://librosa.org) za Pip ima funkcije za ponovnu uzorkovanje zvuka, pa ga dodajte u datoteku `requirements.txt` :

    ```sh
    librosa
    ```

    Nakon toga instalirajte pakete za Pip pomoću sljedeće naredbe u terminalu VS Codea:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Ako upotrebljavate Linux, uključujući Raspberry Pi OS, možda ćete morati instalirati `libsndfile` sljedećom naredbom:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Za pretvaranje teksta u govor ne možete izravno upotrijebiti API ključ govorne usluge. Umjesto toga morate zatražiti pristupni token, pri čemu ćete API ključ upotrijebiti za autentifikaciju zahtjeva za pristupni token. Otvorite datoteku `__init__.py` iz mape `text-to-speech` i zamijenite sav njezin kod sljedećim:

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

    Ovim se definiraju konstante za lokaciju i govorni ključ, koje će se očitati iz postavki. Zatim se definira funkcija `get_access_token` koja dohvaća pristupni token za govornu uslugu.

1. Ispod tog koda dodajte sljedeće:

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

    Ovim se definira HTTP okidač koji pretvara tekst u govor. Iz JSON tijela zahtjeva izdvaja tekst za pretvaranje, jezik i glas, sastavlja SSML za zahtjev za govor, a zatim poziva odgovarajući REST API uz autentifikaciju pristupnim tokenom. Ovaj poziv REST API-ja vraća zvuk kodiran kao 16-bitnu, mono WAV datoteku s frekvencijom uzorkovanja od 48 kHz, što je definirano vrijednošću `playback_format`, koja se šalje u pozivu REST API-ja.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Pokrenite aplikaciju Functions lokalno ili je postavite u oblak. Zatim je možete pozvati alatom kao što je curl, na isti način na koji ste testirali svoj `text-to-timer` HTTP okidač. Obavezno proslijedite jezik, glas i tekst kao JSON tijelo:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Zamijenite `<language>` svojim jezikom, primjerice `en-GB`, ili `zh-CN`. Zamijenite `<voice>` glasom koji želite upotrijebiti. Zamijenite `<text>` tekstom koji želite pretvoriti u govor. Izlaz možete spremiti u datoteku i reproducirati ga bilo kojim audioplayerom koji može reproducirati WAV datoteke.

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

    Time će se zvuk spremiti u `hello.wav` u trenutnoj mapi.

> 💁 Ovaj kod možete pronaći u mapi [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Zadatak – dohvaćanje govora na Wio Terminalu

1. Otvorite projekt `smart-timer` u VS Codeu ako već nije otvoren.

1. Otvorite datoteku `config.h` zaglavlja i dodajte URL aplikacije Functions:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Zamijenite `<URL>` URL-om `text-to-speech` HTTP okidača u svojoj aplikaciji Functions. Bit će jednak vrijednosti za `TEXT_TO_TIMER_FUNCTION_URL`, samo što će naziv funkcije biti `text-to-speech` umjesto `text-to-timer`.

1. Otvorite datoteku `text_to_speech.h` zaglavlja i dodajte sljedeću metodu u odjeljak `public` klase `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. U metodu `convertTextToSpeech` dodajte sljedeći kod za izradu JSON-a koji će se poslati aplikaciji Functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ovim se jezik, glas i tekst upisuju u JSON dokument, a zatim se on serijalizira u niz.

1. Ispod toga dodajte sljedeći kod za pozivanje aplikacije Functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Time se izrađuje HTTPClient, a zatim se pomoću JSON dokumenta šalje POST zahtjev HTTP okidaču za pretvaranje teksta u govor.

1. Ako poziv uspije, neobrađeni binarni podaci vraćeni pozivom aplikacije Functions mogu se zapisati u datoteku na SD kartici. Dodajte sljedeći kod:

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

    Ovaj kod provjerava odgovor, a ako je 200 (uspjeh), binarni se podaci zapisuju u datoteku u korijenskoj mapi SD kartice pod nazivom `SPEECH.WAV`.

1. Na kraju ove metode zatvorite HTTP vezu:

    ```cpp
    httpClient.end();
    ```

1. Tekst koji treba izgovoriti sada se može pretvoriti u zvuk. U `main.cpp` datoteci dodajte sljedeći redak na kraj funkcije `say` za pretvaranje teksta koji treba izgovoriti u zvuk:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Zadatak – reprodukcija zvuka s uređaja Wio Terminal

**Uskoro**

## Implementacija aplikacije funkcija u oblaku

Razlog zbog kojeg se aplikacija funkcija pokreće lokalno jest taj što paket `librosa` Pip za Linux ovisi o biblioteci koja nije instalirana prema zadanim postavkama i koju treba instalirati prije pokretanja aplikacije funkcija. Aplikacije funkcija rade bez poslužitelja – nema poslužitelja kojima možete sami upravljati, pa ne postoji način da unaprijed instalirate ovu biblioteku.

Umjesto toga, aplikaciju funkcija implementirajte pomoću Docker spremnika. Taj spremnik oblak implementira kad god treba pokrenuti novu instancu vaše aplikacije funkcija (primjerice kad potražnja premaši dostupne resurse ili ako se aplikacija funkcija neko vrijeme ne koristi pa se zaustavi).

Upute za postavljanje aplikacije funkcija i implementaciju putem Dockera možete pronaći u dokumentaciji [Create a function on Linux using a custom container na Microsoftovu web-mjestu Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Nakon implementacije možete prilagoditi kod za uređaj Wio Terminal tako da poziva ovu funkciju:

1. Dodajte certifikat za Azure Functions u `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Promijenite sve direktive include koje uključuju `<WiFiClient.h>` u `<WiFiClientSecure.h>`.

1. Promijenite sva polja `WiFiClient` u `WiFiClientSecure`.

1. U svakoj klasi koja ima polje `WiFiClientSecure` dodajte konstruktor i u njemu postavite certifikat:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->