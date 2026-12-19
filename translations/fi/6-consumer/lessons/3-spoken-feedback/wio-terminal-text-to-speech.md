# Tekstistä puheeksi – Wio Terminal

Tässä oppitunnin osassa muunnetaan teksti puheeksi, jotta laite voi antaa puhepalautetta.

## Tekstistä puheeksi

Puheen muuntamiseen tekstiksi edellisessä oppitunnissa käyttämääsi puhepalveluiden SDK:ta voidaan käyttää myös tekstin muuntamiseen takaisin puheeksi.

## Ääniluettelon hakeminen

Puhetta pyydettäessä on määritettävä käytettävä ääni, sillä puhetta voidaan tuottaa useilla eri äänillä. Kukin kieli tukee useita eri ääniä, ja kunkin kielen tuettujen äänien luettelon voi hakea puhepalveluiden SDK:sta. Tässä tulevat vastaan mikrokontrollerien rajoitukset: tekstistä puheeksi -palveluiden tukemien äänien luettelon hakukutsu palauttaa yli 77 kt:n kokoisen JSON-dokumentin, joka on aivan liian suuri Wio Terminalin käsiteltäväksi. Tätä kirjoitettaessa koko luettelossa on 215 ääntä, joista jokainen on määritelty seuraavan kaltaisessa JSON-dokumentissa:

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

Tämä JSON koskee **Aria** -ääntä, jossa on useita äänityylejä. Tekstin muuntamiseen puheeksi tarvitaan vain lyhyt nimi, `en-US-AriaNeural`.

Sen sijaan, että lataisit ja purkaisit koko luettelon mikrokontrollerissasi, sinun on kirjoitettava lisää palvelimetonta koodia käyttämäsi kielen ääniluettelon hakemiseen ja kutsuttava sitä Wio Terminalista. Koodisi voi sitten valita luettelosta sopivan äänen, esimerkiksi ensimmäisen löytämänsä.

### Tehtävä – luo palvelimeton funktio ääniluettelon hakemiseen

1. Avaa `smart-timer-trigger` projektisi VS Codessa ja avaa pääte varmistaen, että virtuaaliympäristö on aktivoitu. Jos se ei ole, sulje pääte ja luo se uudelleen.

1. Avaa `local.settings.json` tiedosto ja lisää puhe-API-avaimen ja sijainnin asetukset:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Korvaa `<key>` puhepalveluresurssisi API-avaimella. Korvaa `<location>` sijainnilla, jota käytit puhepalveluresurssia luodessasi.

1. Lisää tähän sovellukseen uusi HTTP-käynnistin nimeltä `get-voices` käyttämällä seuraavaa komentoa VS Coden päätteessä funktiosovellusprojektin juurikansiossa:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Tämä luo HTTP-käynnistimen nimeltä `get-voices`.

1. Korvaa tiedoston `__init__.py` sisältö `get-voices` kansiossa seuraavalla:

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

    Tämä koodi lähettää HTTP-pyynnön päätepisteeseen äänien hakemiseksi. Ääniluettelo on suuri JSON-kokonaisuus, joka sisältää kaikkien kielten äänet, joten pyynnön rungossa välitetyn kielen äänet suodatetaan esiin. Sen jälkeen lyhyt nimet poimitaan ja palautetaan JSON-luettelona. Lyhyt nimi on arvo, jota tarvitaan tekstin muuntamiseen puheeksi, joten vain tämä arvo palautetaan.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Suorita funktiosovelluksesi paikallisesti. Voit sitten kutsua sitä curlin kaltaisella työkalulla samalla tavalla kuin testasit `text-to-timer` HTTP-käynnistintä. Varmista, että välität kielen JSON-runkona:

    ```json
    {
        "language":"<language>"
    }
    ```

    Korvaa `<language>` kielelläsi, esimerkiksi `en-GB`, tai `zh-CN`.

> 💁 Löydät tämän koodin kansiosta [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tehtävä – hae ääni Wio Terminalista

1. Avaa `smart-timer` projekti VS Codessa, jos se ei ole jo auki.

1. Avaa `config.h` otsikkotiedosto ja lisää funktiosovelluksesi URL-osoite:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Korvaa `<URL>` osoitteella, joka on funktiosovelluksesi `get-voices` HTTP-käynnistimen URL-osoite. Se on sama kuin arvo kohdassa `TEXT_TO_TIMER_FUNCTION_URL`, mutta funktion nimenä on `get-voices` eikä `text-to-timer`.

1. Luo uusi tiedosto `src` kansioon nimellä `text_to_speech.h`. Tätä käytetään tekstin puheeksi muuntavan luokan määrittämiseen.

1. Lisää seuraavat include-direktiivit uuden `text_to_speech.h` tiedoston alkuun:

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

1. Lisää tämän alle seuraava koodi, jolla määritetään `TextToSpeech` luokka sekä ilmentymä, jota voidaan käyttää sovelluksen muissa osissa:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Funktiosovelluksen kutsumiseen tarvitaan WiFi-asiakas. Lisää seuraava `private` luokan osaan:

    ```cpp
    WiFiClient _client;
    ```

1. Lisää `private` osaan kenttä valittua ääntä varten:

    ```cpp
    String _voice;
    ```

1. Lisää `public` osaan `init` funktio, joka hakee ensimmäisen äänen:

    ```cpp
    void init()
    {
    }
    ```

1. Äänien hakemista varten funktiosovellukselle on lähetettävä JSON-dokumentti, joka sisältää kielen. Lisää seuraava koodi `init` funktioon tämän JSON-dokumentin luomiseksi:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Luo seuraavaksi `HTTPClient`ja käytä sitä funktiosovelluksen kutsumiseen äänien hakemiseksi lähettämällä JSON-dokumentti:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Lisää tämän alle koodi, jolla tarkistetaan vastauskoodi ja jos se on 200 (onnistuminen), poimitaan ääniluettelo ja haetaan siitä ensimmäinen ääni:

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

1. Sulje tämän jälkeen HTTP-asiakasyhteys:

    ```cpp
    httpClient.end();
    ```

1. Avaa `main.cpp` tiedosto ja lisää seuraava include-direktiivi sen alkuun, jotta uusi otsikkotiedosto otetaan mukaan:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Lisää `setup` funktiossa kutsun `speechToText.init();`alle seuraava koodi, jolla alustetaan `TextToSpeech` luokka:

    ```cpp
    textToSpeech.init();
    ```

1. Käännä tämä koodi, lataa se Wio Terminaliin ja testaa sitä sarjamonitorin avulla. Varmista, että funktiosovelluksesi on käynnissä.

    Funktiosovellus palauttaa käytettävissä olevien äänien luettelon sekä valitun äänen.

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

## Tekstin muuntaminen puheeksi

Kun olet valinnut käytettävän äänen, voit muuntaa tekstin puheeksi sen avulla. Äänien kanssa samat muistirajoitukset koskevat myös muunnosta puheesta tekstiksi, joten puhe on kirjoitettava SD-kortille, jolta se voidaan toistaa ReSpeakerin kautta.

> 💁 Tämän projektin aiemmissa oppitunneissa käytit flash-muistia mikrofonilla tallennetun puheen tallentamiseen. Tässä oppitunnissa käytetään SD-korttia, koska ääntä on helpompi toistaa siltä Seeedin äänikirjastojen avulla.

Huomioon on otettava myös toinen rajoitus: puhepalvelun tarjoamat äänidatat ja Wio Terminalin tukemat tiedostomuodot. Toisin kuin täysimittaisissa tietokoneissa, mikrokontrollerien äänikirjastojen tukemat äänimuodot voivat olla hyvin rajallisia. Esimerkiksi Seeedin Arduino Audio -kirjasto, jolla ääntä voidaan toistaa ReSpeakerin kautta, tukee vain 44,1 kHz:n näytteenottotaajuutta. Azure-puhepalvelut voivat tarjota ääntä useissa eri muodoissa, mutta mikään niistä ei käytä tätä näytteenottotaajuutta: tarjolla ovat vain 8, 16, 24 ja 48 kHz. Ääni on siis muunnettava uudelleen 44,1 kHz:n näytteenottotaajuudelle, mikä vaatisi enemmän resursseja kuin Wio Terminalissa on käytettävissä, etenkin muistia.

Kun dataa täytyy käsitellä tällä tavoin, on usein parempi käyttää palvelimetonta koodia, erityisesti jos data haetaan verkkokutsulla. Wio Terminal voi kutsua palvelimetonta funktiota ja välittää sille muunnettavan tekstin. Palvelimeton funktio voi sekä kutsua puhepalvelua tekstin muuntamiseksi puheeksi että muuntaa äänen näytteenottotaajuuden vaatimusten mukaiseksi. Sen jälkeen se voi palauttaa äänen muodossa, jossa Wio Terminal voi tallentaa sen SD-kortille ja toistaa ReSpeakerin kautta.

### Tehtävä – luo palvelimeton funktio tekstin muuntamiseen puheeksi

1. Avaa `smart-timer-trigger` projektisi VS Codessa ja avaa pääte varmistaen, että virtuaaliympäristö on aktivoitu. Jos se ei ole, sulje pääte ja luo se uudelleen.

1. Lisää tähän sovellukseen uusi HTTP-käynnistin nimeltä `text-to-speech` käyttämällä seuraavaa komentoa VS Coden päätteessä funktiosovellusprojektin juurikansiossa:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Tämä luo HTTP-käynnistimen nimeltä `text-to-speech`.

1. Pip-paketissa [librosa](https://librosa.org) on äänen uudelleennäytteistämiseen tarkoitettuja funktioita, joten lisää se `requirements.txt` tiedostoon:

    ```sh
    librosa
    ```

    Kun tämä on lisätty, asenna Pip-paketit seuraavalla komennolla VS Coden päätteessä:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Jos käytät Linuxia, mukaan lukien Raspberry Pi OS:ää, sinun on ehkä asennettava `libsndfile` seuraavalla komennolla:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Tekstin muuntamiseen puheeksi ei voi käyttää suoraan puhe-API-avainta. Sen sijaan on pyydettävä käyttöoikeustunnus, ja API-avainta käytetään tunnuksen pyyntöön tunnistautumiseen. Avaa `__init__.py` tiedosto `text-to-speech` kansiosta ja korvaa sen koko koodi seuraavalla:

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

    Tässä määritetään sijainnin ja puheavaimen vakiot, jotka luetaan asetuksista. Lisäksi määritetään `get_access_token` funktio, joka hakee puhepalvelun käyttöoikeustunnuksen.

1. Lisää tämän koodin alle seuraava:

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

    Tässä määritetään HTTP-käynnistin, joka muuntaa tekstin puheeksi. Se poimii pyynnön JSON-rungosta muunnettavan tekstin, kielen ja äänen, muodostaa puheen pyytävän SSML:n ja kutsuu sitten asianmukaista REST-APIa tunnistautumalla käyttöoikeustunnuksella. REST-API-kutsu palauttaa äänen 16-bittisenä, 48 kHz:n mono-WAV-tiedostona, jonka määrittää arvo `playback_format`, joka välitetään REST-API-kutsulle.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Suorita funktiosovelluksesi paikallisesti tai ota se käyttöön pilvessä. Voit sitten kutsua sitä curlin kaltaisella työkalulla samalla tavalla kuin testasit `text-to-timer` HTTP-käynnistintä. Varmista, että välität kielen, äänen ja tekstin JSON-runtona:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Korvaa `<language>` kielelläsi, esimerkiksi `en-GB`, tai `zh-CN`. Korvaa `<voice>` äänellä, jota haluat käyttää. Korvaa `<text>` tekstillä, jonka haluat muuntaa puheeksi. Voit tallentaa tulosteen tiedostoon ja toistaa sen millä tahansa WAV-tiedostoja toistavalla äänisoittimella.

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

    Tämä tallentaa äänen tiedostoon `hello.wav` nykyisessä kansiossa.

> 💁 Löydät tämän koodin kansiosta [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tehtävä – hae puhe Wio Terminaliin

1. Avaa `smart-timer` projekti VS Codessa, jos se ei ole jo auki.

1. Avaa `config.h` otsikkotiedosto ja lisää funktiosovelluksesi URL-osoite:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Korvaa `<URL>` osoitteella, joka on funktiosovelluksesi `text-to-speech` HTTP-käynnistimen URL-osoite. Se on sama kuin arvo kohdassa `TEXT_TO_TIMER_FUNCTION_URL`, mutta funktion nimenä on `text-to-speech` eikä `text-to-timer`.

1. Avaa `text_to_speech.h` otsikkotiedosto ja lisää seuraava metodi luokan `public` osaan `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Lisää `convertTextToSpeech` metodiin seuraava koodi, jolla luodaan funktiosovellukselle lähetettävä JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Tämä kirjoittaa kieleen, ääneen ja tekstiin liittyvät arvot JSON-dokumenttiin ja sarjallistaa sen sitten merkkijonoksi.

1. Lisää tämän alle seuraava koodi funktiosovelluksen kutsumiseen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Tämä luo HTTPClientin ja lähettää sitten JSON-dokumentin POST-pyynnössä tekstistä puheeksi -HTTP-käynnistimelle.

1. Jos kutsu onnistuu, funktiosovelluksen palauttama raakabinaaridata voidaan suoratoistaa tiedostoon SD-kortilla. Lisää seuraava koodi tätä varten:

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

    Tämä koodi tarkistaa vastauksen ja jos se on 200 (onnistuminen), binääridata suoratoistetaan SD-kortin juureen tiedostoon nimeltä `SPEECH.WAV`.

1. Sulje HTTP-yhteys tämän metodin lopussa:

    ```cpp
    httpClient.end();
    ```

1. Puhuttava teksti voidaan nyt muuntaa ääneksi. Lisää tiedoston `main.cpp` loppuun seuraava rivi `say` funktioon, jotta voit muuntaa sanottavan tekstin ääneksi:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Tehtävä – toista ääntä Wio Terminalilla

**Tulossa pian**

## Funktiosovelluksen käyttöönotto pilvessä

Syy funktiosovelluksen paikalliseen suorittamiseen on se, että `librosa` -paketilla on Linuxissa riippuvuus kirjastosta, jota ei asenneta oletusarvoisesti. Kirjasto on asennettava ennen kuin funktiosovellus voi käynnistyä. Funktiosovellukset ovat palvelimettomia – et voi hallita palvelimia itse, joten kirjastoa ei voi asentaa etukäteen.

Sen sijaan funktiosovellus otetaan käyttöön Docker-säilön avulla. Pilvi ottaa tämän säilön käyttöön aina, kun sen on käynnistettävä uusi funktiosovelluksen ilmentymä ((esimerkiksi kun kysyntä ylittää käytettävissä olevat resurssit tai jos funktiosovellusta ei ole käytetty vähään aikaan ja se suljetaan)).

Ohjeet funktiosovelluksen määrittämiseen ja käyttöönottoon Dockerin avulla löytyvät [Microsoft Docsin ohjeesta ”Luo funktio Linuxissa mukautetun säilön avulla”](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Kun tämä on otettu käyttöön, voit muokata Wio Terminal -koodiasi käyttämään tätä funktiota:

1. Lisää Azure Functions -varmenne kohteeseen `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Muuta kaikki `<WiFiClient.h>` -sisällytykset muotoon `<WiFiClientSecure.h>`.

1. Muuta kaikki `WiFiClient` -kentät muotoon `WiFiClientSecure`.

1. Jokaisessa luokassa, jossa on `WiFiClientSecure` -kenttä, lisää konstruktori ja aseta varmenne kyseisessä konstruktorissa:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->