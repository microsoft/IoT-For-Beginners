# Syntezator mowy — Wio Terminal

W tej części lekcji zamienisz tekst na mowę, aby przekazywać informacje głosowo.

## Syntezator mowy

Pakiet SDK usług mowy, którego użyto w poprzedniej lekcji do zamiany mowy na tekst, może również służyć do zamiany tekstu na mowę.

## Pobieranie listy głosów

Podczas żądania syntezy mowy trzeba podać głos, który ma zostać użyty, ponieważ mowę można generować przy użyciu wielu różnych głosów. Każdy język obsługuje różne głosy, a listę głosów obsługiwanych dla danego języka można pobrać z pakietu SDK usług mowy. W tym miejscu pojawiają się ograniczenia mikrokontrolerów — wywołanie pobierające listę głosów obsługiwanych przez usługę syntezy mowy zwraca dokument JSON o rozmiarze ponad 77 KB, który jest zdecydowanie za duży, by można go było przetworzyć na urządzeniu Wio Terminal. W chwili pisania tego tekstu pełna lista zawiera 215 głosów, z których każdy opisano dokumentem JSON podobnym do poniższego:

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

Ten kod JSON opisuje głos **Aria** , który ma kilka stylów. Do zamiany tekstu na mowę potrzebna jest tylko krótka nazwa, `en-US-AriaNeural`.

Zamiast pobierać i dekodować całą tę listę na mikrokontrolerze, napisz dodatkowy kod bezserwerowy, który pobierze listę głosów dla używanego języka, a następnie wywołaj go z urządzenia Wio Terminal. Twój kod może później wybrać odpowiedni głos z listy, na przykład pierwszy znaleziony.

### Zadanie — utworzenie funkcji bezserwerowej pobierającej listę głosów

1. Otwórz projekt `smart-timer-trigger` w VS Code i otwórz terminal, upewniając się, że środowisko wirtualne jest aktywne. Jeśli nie jest, zamknij terminal i otwórz go ponownie.

1. Otwórz plik `local.settings.json` i dodaj ustawienia klucza API oraz lokalizacji usługi mowy:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Zastąp `<key>` kluczem API zasobu usługi mowy. Zastąp `<location>` lokalizacją użytą podczas tworzenia zasobu usługi mowy.

1. Dodaj do tej aplikacji nowy wyzwalacz HTTP o nazwie `get-voices` za pomocą następującego polecenia wpisanego w terminalu VS Code, w folderze głównym projektu aplikacji funkcji:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Spowoduje to utworzenie wyzwalacza HTTP o nazwie `get-voices`.

1. Zastąp zawartość pliku `__init__.py` w folderze `get-voices` następującym kodem:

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

    Ten kod wysyła żądanie HTTP do punktu końcowego, aby pobrać głosy. Lista głosów to duży blok JSON zawierający głosy dla wszystkich języków, dlatego odfiltrowywane są głosy dla języka przekazanego w treści żądania, a następnie wyodrębniana i zwracana jest krótka nazwa. Krótka nazwa jest wartością wymaganą do zamiany tekstu na mowę, więc zwracana jest tylko ona.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Uruchom aplikację funkcji lokalnie. Następnie możesz ją wywołać za pomocą narzędzia takiego jak curl, tak samo jak podczas testowania wyzwalacza HTTP `text-to-timer` . Pamiętaj, aby przekazać język w treści żądania w formacie JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Zastąp `<language>` swoim językiem, na przykład `en-GB`lub `zh-CN`.

> 💁 Ten kod znajdziesz w folderze [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Zadanie — pobranie głosu na urządzeniu Wio Terminal

1. Otwórz projekt `smart-timer` w VS Code, jeśli nie jest już otwarty.

1. Otwórz plik nagłówkowy `config.h` i dodaj adres URL aplikacji funkcji:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Zastąp `<URL>` adresem URL wyzwalacza HTTP `get-voices` w aplikacji funkcji. Będzie on taki sam jak wartość dla `TEXT_TO_TIMER_FUNCTION_URL`, z tą różnicą, że nazwa funkcji będzie brzmiała `get-voices` zamiast `text-to-timer`.

1. Utwórz nowy plik w folderze `src` o nazwie `text_to_speech.h`. Posłuży on do zdefiniowania klasy zamieniającej tekst na mowę.

1. Dodaj na początku nowego pliku `text_to_speech.h` następujące dyrektywy include:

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

1. Dodaj poniższy kod, aby zadeklarować klasę `TextToSpeech` oraz jej instancję, której można używać w pozostałej części aplikacji:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Aby wywołać aplikację funkcji, musisz zadeklarować klienta Wi-Fi. Dodaj poniższy kod do sekcji `private` klasy:

    ```cpp
    WiFiClient _client;
    ```

1. W sekcji `private` dodaj pole przechowujące wybrany głos:

    ```cpp
    String _voice;
    ```

1. W sekcji `public` dodaj funkcję `init` pobierającą pierwszy głos:

    ```cpp
    void init()
    {
    }
    ```

1. Aby pobrać głosy, do aplikacji funkcji trzeba wysłać dokument JSON zawierający język. Dodaj poniższy kod do funkcji `init` , aby utworzyć ten dokument JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Następnie utwórz obiekt `HTTPClient`, a potem użyj go, aby wysłać do aplikacji funkcji dokument JSON i pobrać głosy:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Poniżej dodaj kod sprawdzający kod odpowiedzi; jeśli wynosi 200 ((sukces)), wyodrębnij listę głosów i pobierz z niej pierwszy głos:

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

1. Następnie zamknij połączenie klienta HTTP:

    ```cpp
    httpClient.end();
    ```

1. Otwórz plik `main.cpp` i dodaj na jego początku poniższą dyrektywę include, aby dołączyć nowy plik nagłówkowy:

    ```cpp
    #include "text_to_speech.h"
    ```

1. W funkcji `setup` , poniżej wywołania `speechToText.init();`, dodaj poniższy kod, aby zainicjować klasę `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Skompiluj ten kod, wgraj go na urządzenie Wio Terminal i przetestuj za pomocą monitora portu szeregowego. Upewnij się, że aplikacja funkcji jest uruchomiona.

    Zobaczysz listę głosów zwróconą przez aplikację funkcji wraz z wybranym głosem.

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

## Zamiana tekstu na mowę

Po wybraniu głosu można go użyć do zamiany tekstu na mowę. Przy zamianie tekstu na mowę obowiązują takie same ograniczenia pamięci jak przy zamianie mowy na tekst, dlatego mowę trzeba zapisać na karcie SD, aby można ją było odtworzyć przez ReSpeaker.

> 💁 We wcześniejszych lekcjach tego projektu użyto pamięci flash do przechowywania nagrań mowy z mikrofonu. W tej lekcji używana jest karta SD, ponieważ łatwiej odtwarzać z niej dźwięk za pomocą bibliotek audio Seeed.

Należy uwzględnić także inne ograniczenie: dostępne dane audio z usługi mowy oraz formaty obsługiwane przez Wio Terminal. W przeciwieństwie do pełnowymiarowych komputerów biblioteki audio dla mikrokontrolerów często obsługują bardzo niewiele formatów. Na przykład biblioteka Seeed Arduino Audio, która może odtwarzać dźwięk przez ReSpeaker, obsługuje wyłącznie dźwięk o częstotliwości próbkowania 44,1 kHz. Usługi mowy Azure mogą dostarczać dźwięk w kilku formatach, ale żaden z nich nie korzysta z tej częstotliwości próbkowania — dostępne są tylko 8 kHz, 16 kHz, 24 kHz i 48 kHz. Oznacza to, że dźwięk trzeba ponownie próbkować do 44,1 kHz, a wymaga to więcej zasobów, zwłaszcza pamięci, niż ma do dyspozycji Wio Terminal.

Gdy trzeba przetwarzać dane w taki sposób, często lepiej skorzystać z kodu bezserwerowego, zwłaszcza jeśli dane pochodzą z wywołania internetowego. Wio Terminal może wywołać funkcję bezserwerową i przekazać jej tekst do zamiany, a funkcja ta może zarówno wywołać usługę mowy, aby zamienić tekst na mowę, jak i ponownie próbkować dźwięk do wymaganej częstotliwości. Następnie może zwrócić dźwięk w formacie, którego Wio Terminal potrzebuje, aby zapisać go na karcie SD i odtworzyć przez ReSpeaker.

### Zadanie — utworzenie funkcji bezserwerowej zamieniającej tekst na mowę

1. Otwórz projekt `smart-timer-trigger` w VS Code i otwórz terminal, upewniając się, że środowisko wirtualne jest aktywne. Jeśli nie jest, zamknij terminal i otwórz go ponownie.

1. Dodaj do tej aplikacji nowy wyzwalacz HTTP o nazwie `text-to-speech` za pomocą następującego polecenia wpisanego w terminalu VS Code, w folderze głównym projektu aplikacji funkcji:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Spowoduje to utworzenie wyzwalacza HTTP o nazwie `text-to-speech`.

1. Pakiet [librosa](https://librosa.org) zawiera funkcje do ponownego próbkowania dźwięku, dlatego dodaj go do pliku `requirements.txt` :

    ```sh
    librosa
    ```

    Po dodaniu zainstaluj pakiety Pip za pomocą następującego polecenia w terminalu VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Jeśli używasz systemu Linux, w tym Raspberry Pi OS, może być konieczne zainstalowanie pakietu `libsndfile` za pomocą następującego polecenia:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Aby zamienić tekst na mowę, nie można użyć bezpośrednio klucza API usługi mowy. Zamiast tego trzeba zażądać tokenu dostępu, używając klucza API do uwierzytelnienia żądania tokenu. Otwórz plik `__init__.py` z folderu `text-to-speech` i zastąp cały jego kod poniższym:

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

    Ten kod definiuje stałe określające lokalizację i klucz usługi mowy, które zostaną odczytane z ustawień. Następnie definiuje funkcję `get_access_token` , która pobierze token dostępu do usługi mowy.

1. Poniżej tego kodu dodaj:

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

    Ten kod definiuje wyzwalacz HTTP zamieniający tekst na mowę. Wyodrębnia tekst do zamiany, język i głos z treści JSON żądania, tworzy SSML z żądaniem syntezy mowy, a następnie wywołuje odpowiednie API REST, uwierzytelniając się za pomocą tokenu dostępu. To wywołanie API REST zwraca dźwięk zakodowany jako 16-bitowy, monofoniczny plik WAV o częstotliwości próbkowania 48 kHz, określony przez wartość `playback_format`, która jest przekazywana w wywołaniu API REST.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Uruchom aplikację funkcji lokalnie lub wdróż ją w chmurze. Następnie możesz ją wywołać za pomocą narzędzia takiego jak curl, tak samo jak podczas testowania wyzwalacza HTTP `text-to-timer` . Pamiętaj, aby przekazać język, głos i tekst w treści żądania w formacie JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Zastąp `<language>` swoim językiem, na przykład `en-GB`lub `zh-CN`. Zastąp `<voice>` głosem, którego chcesz użyć. Zastąp `<text>` tekstem, który chcesz zamienić na mowę. Możesz zapisać wynik w pliku i odtworzyć go za pomocą dowolnego odtwarzacza audio obsługującego pliki WAV.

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

    Spowoduje to zapisanie dźwięku w pliku `hello.wav` w bieżącym katalogu.

> 💁 Ten kod znajdziesz w folderze [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Zadanie — pobranie mowy na urządzeniu Wio Terminal

1. Otwórz projekt `smart-timer` w VS Code, jeśli nie jest już otwarty.

1. Otwórz plik nagłówkowy `config.h` i dodaj adres URL aplikacji funkcji:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Zastąp `<URL>` adresem URL wyzwalacza HTTP `text-to-speech` w aplikacji funkcji. Będzie on taki sam jak wartość dla `TEXT_TO_TIMER_FUNCTION_URL`, z tą różnicą, że nazwa funkcji będzie brzmiała `text-to-speech` zamiast `text-to-timer`.

1. Otwórz plik nagłówkowy `text_to_speech.h` i dodaj poniższą metodę do sekcji `public` klasy `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. W metodzie `convertTextToSpeech` dodaj poniższy kod, aby utworzyć kod JSON do wysłania do aplikacji funkcji:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ten kod zapisuje język, głos i tekst w dokumencie JSON, a następnie serializuje go do ciągu znaków.

1. Poniżej dodaj następujący kod, aby wywołać aplikację funkcji:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Ten kod tworzy obiekt HTTPClient, a następnie wysyła żądanie POST z dokumentem JSON do wyzwalacza HTTP zamieniającego tekst na mowę.

1. Jeśli wywołanie się powiedzie, surowe dane binarne zwrócone przez aplikację funkcji można przesłać strumieniowo do pliku na karcie SD. Dodaj poniższy kod, aby to zrobić:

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

    Ten kod sprawdza odpowiedź; jeśli wynosi 200 ((sukces)), dane binarne są przesyłane strumieniowo do pliku o nazwie `SPEECH.WAV`.

1. znajdującego się w katalogu głównym karty SD. Na końcu tej metody zamknij połączenie HTTP:

    ```cpp
    httpClient.end();
    ```

1. Tekst, który ma zostać wypowiedziany, można teraz przekształcić w dźwięk. W `main.cpp` pliku dodaj następujący wiersz na końcu `say` funkcji, aby przekształcić tekst do wypowiedzenia w dźwięk:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Zadanie — odtwarzanie dźwięku z urządzenia Wio Terminal

**Już wkrótce**

## Wdrażanie aplikacji funkcji w chmurze

Powodem uruchamiania aplikacji funkcji lokalnie jest to, że `librosa` pakiet Pip w systemie Linux zależy od biblioteki, która nie jest instalowana domyślnie i którą trzeba zainstalować, zanim aplikacja funkcji będzie mogła działać. Aplikacje funkcji są bezserwerowe — nie ma serwerów, którymi można zarządzać samodzielnie, więc nie ma możliwości wcześniejszego zainstalowania tej biblioteki.

Zamiast tego aplikację funkcji należy wdrożyć za pomocą kontenera Docker. Ten kontener jest wdrażany w chmurze za każdym razem, gdy trzeba uruchomić nową instancję aplikacji funkcji (na przykład gdy zapotrzebowanie przekracza dostępne zasoby lub gdy aplikacja funkcji nie była używana przez jakiś czas i zostaje zamknięta).

Instrukcje dotyczące konfigurowania aplikacji funkcji i wdrażania jej za pomocą platformy Docker znajdziesz w [dokumentacji dotyczącej tworzenia funkcji w systemie Linux przy użyciu kontenera niestandardowego w Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Po wdrożeniu możesz dostosować kod Wio Terminal, aby uzyskiwał dostęp do tej funkcji:

1. Dodaj certyfikat Azure Functions do `config.h`:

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

1. Zmień wszystkie dyrektywy include z `<WiFiClient.h>` na `<WiFiClientSecure.h>`.

1. Zmień wszystkie `WiFiClient` pola na `WiFiClientSecure`.

1. W każdej klasie, która ma `WiFiClientSecure` dodaj konstruktor i ustaw certyfikat w tym konstruktorze:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->