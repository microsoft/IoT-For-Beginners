# Puheesta tekstiksi – Raspberry Pi

Tässä oppitunnin osassa kirjoitat koodia, joka muuntaa tallennetun äänen puheen tekstiksi puhepalvelun avulla.

## Lähetä ääni puhepalveluun

Ääni voidaan lähettää puhepalveluun REST API -rajapinnan avulla. Puhepalvelun käyttöä varten sinun on ensin pyydettävä käyttöoikeustunnus ja käytettävä sitten tätä tunnusta REST API -rajapinnan käyttämiseen. Käyttöoikeustunnukset vanhenevat 10 minuutin kuluttua, joten koodisi tulisi pyytää ne säännöllisesti, jotta ne pysyvät aina ajan tasalla.

### Tehtävä – hanki käyttöoikeustunnus

1. Avaa `smart-timer` projekti Pi-laitteessasi.

1. Poista `play_audio` funktio. Sitä ei enää tarvita, sillä et halua älyajastimen toistavan sanomaasi takaisin.

1. Lisää seuraava tuontilauseke tiedoston `app.py` alkuun:

    ```python
    import requests
    ```

1. Lisää seuraava koodi ennen `while True` silmukkaa määrittämään puhepalvelun asetuksia:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Korvaa `<key>` puhepalveluresurssisi API-avaimella. Korvaa `<location>` sijainnilla, jota käytit luodessasi puhepalveluresurssin.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Lisää tämän alle seuraava funktio käyttöoikeustunnuksen hakemista varten:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Tämä kutsuu tunnuksen myöntävää päätepistettä ja välittää API-avaimen otsakkeena. Kutsu palauttaa käyttöoikeustunnuksen, jolla voidaan kutsua puhepalveluja.

1. Määritä tämän alle funktio, joka muuntaa tallennetun äänen puheen tekstiksi REST API -rajapinnan avulla:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Määritä tämän funktion sisällä REST API -URL-osoite ja otsakkeet:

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

    Tässä muodostetaan URL-osoite puhepalveluresurssin sijainnin perusteella. Sen jälkeen otsakkeisiin lisätään käyttöoikeustunnus `get_access_token` -funktiosta sekä äänen tallennuksessa käytetty näytteenottotaajuus. Lopuksi määritetään URL-osoitteen mukana välitettävät parametrit, joihin sisältyy äänen kieli.

1. Lisää tämän alle seuraava koodi REST API -rajapinnan kutsumista ja tekstin hakemista varten:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Tässä URL-osoitetta kutsutaan ja vastauksessa saapuva JSON-arvo puretaan. Vastauksen `RecognitionStatus` arvo ilmaisee, onnistuiko puheen muuntaminen tekstiksi. Jos arvo on `Success` , funktio palauttaa tekstin. Muussa tapauksessa se palauttaa tyhjän merkkijonon.

1. Määritä `while True:` silmukan yläpuolelle funktio, joka käsittelee puheesta tekstiksi -palvelun palauttamaa tekstiä. Toistaiseksi tämä funktio tulostaa tekstin vain konsoliin.

    ```python
    def process_text(text):
        print(text)
    ```

1. Korvaa lopuksi kutsu funktioon `play_audio` silmukassa `while True` kutsulla funktioon `convert_speech_to_text` ja välitä teksti funktiolle `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Suorita koodi. Paina painiketta ja puhu mikrofoniin. Vapauta painike, kun olet valmis, niin ääni muunnetaan tekstiksi ja tulostetaan konsoliin.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Kokeile erilaisia lauseita sekä lauseita, joissa sanat kuulostavat samoilta mutta tarkoittavat eri asioita. Jos esimerkiksi puhut englantia, sano ”I want to buy two bananas and an apple too” ja huomaa, miten järjestelmä valitsee asiayhteyden perusteella oikean kirjoitusasun sanoille to, two ja too pelkän ääntämyksen sijaan.

> 💁 Löydät tämän koodin kansiosta [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Puheen muuntaminen tekstiksi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->