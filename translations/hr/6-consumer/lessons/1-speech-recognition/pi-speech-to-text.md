# Pretvaranje govora u tekst – Raspberry Pi

U ovom ćete dijelu lekcije napisati kod za pretvaranje govora u snimljenom zvuku u tekst pomoću usluge govora.

## Slanje zvuka usluzi govora

Zvuk se može poslati usluzi govora pomoću REST API-ja. Da biste koristili uslugu govora, najprije morate zatražiti pristupni token, a zatim ga upotrijebiti za pristup REST API-ju. Ti pristupni tokeni istječu nakon 10 minuta, stoga bi ih vaš kod trebao redovito zatraživati kako bi uvijek bili ažurirani.

### Zadatak – dohvaćanje pristupnog tokena

1. Otvorite `smart-timer` projekt na svojem Pi-ju.

1. Uklonite `play_audio` funkciju. Više vam nije potrebna jer ne želite da pametni mjerač vremena ponavlja ono što ste rekli.

1. Dodajte sljedeći import na vrh `app.py` datoteke:

    ```python
    import requests
    ```

1. Dodajte sljedeći kod iznad `while True` petlje da biste deklarirali neke postavke za uslugu govora:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Zamijenite `<key>` API ključem za resurs usluge govora. Zamijenite `<location>` lokacijom koju ste upotrijebili prilikom stvaranja resursa usluge govora.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Ispod toga dodajte sljedeću funkciju za dohvaćanje pristupnog tokena:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Ovim se poziva krajnja točka za izdavanje tokena, uz prosljeđivanje API ključa kao zaglavlja. Tim se pozivom vraća pristupni token koji se može upotrijebiti za pozivanje usluga govora.

1. Ispod toga deklarirajte funkciju za pretvaranje govora u snimljenom zvuku u tekst pomoću REST API-ja:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Unutar ove funkcije postavite URL i zaglavlja REST API-ja:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Time se sastavlja URL pomoću lokacije resursa usluga govora. Zatim se u zaglavlja umeće pristupni token iz `get_access_token` funkcije, kao i frekvencija uzorkovanja kojom je zvuk snimljen. Na kraju se definiraju neki parametri koji će se proslijediti uz URL, a koji sadrže jezik govora u zvuku.

1. Ispod toga dodajte sljedeći kod za pozivanje REST API-ja i dohvaćanje teksta:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Ovim se poziva URL i dekodira vrijednost JSON koja dolazi u odgovoru. Vrijednost `RecognitionStatus` u odgovoru pokazuje je li poziv uspio izdvojiti govor u tekst, a ako je to `Success` slučaj, tekst se vraća iz funkcije; u suprotnom se vraća prazan niz.

1. Iznad `while True:` petlje definirajte funkciju za obradu teksta koji vraća usluga za pretvaranje govora u tekst. Ta će funkcija zasad samo ispisivati tekst na konzolu.

    ```python
    def process_text(text):
        print(text)
    ```

1. Naposljetku zamijenite poziv funkcije `play_audio` u `while True` petlji pozivom `convert_speech_to_text` funkcije, prosljeđujući tekst funkciji `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Pokrenite kod. Pritisnite gumb i govorite u mikrofon. Otpustite gumb kad završite, a zvuk će se pretvoriti u tekst i ispisati na konzolu.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Isprobajte različite vrste rečenica, uključujući one u kojima riječi zvuče isto, ali imaju različita značenja. Na primjer, ako govorite engleski, izgovorite „I want to buy two bananas and an apple too” i primijetite kako će, ovisno o kontekstu riječi, odabrati ispravne oblike to, two i too, a ne samo prema njihovu zvuku.

> 💁 Ovaj kod možete pronaći u mapi [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Vaš program za pretvaranje govora u tekst uspješno je dovršen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->