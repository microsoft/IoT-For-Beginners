# Sea taimer – virtuaalne IoT-riistvara ja Raspberry Pi

Selles õppetunni osas kutsud serverita koodi, et tuvastada kõne sisu ja seada tulemuse põhjal taimer oma virtuaalses IoT-seadmes või Raspberry Pi-s.

## Taimeri seadistamine

Kõne tekstiks teisendamise päringu vastus tuleb saata sinu serverita koodile, et LUIS saaks seda töödelda ja tagastada taimeri kestuse sekundites. Seda sekundite arvu saab kasutada taimeri seadistamiseks.

Taimereid saab seadistada Pythoni `threading.Timer` klassiga. See klass võtab viiteaja ja funktsiooni ning käivitab funktsiooni pärast viiteaja möödumist.

### Ülesanne – saada tekst serverita funktsioonile

1. Ava `smart-timer` projekt VS Code'is ja veendu, et kui kasutad virtuaalset IoT-seadet, oleks terminalis virtuaalne keskkond aktiveeritud.

1. Deklareeri enne `process_text` funktsiooni funktsioon nimega `get_timer_time` loodud REST-lõpp-punkti väljakutsumiseks:

    ```python
    def get_timer_time(text):
    ```

1. Lisa sellesse funktsiooni järgmine kood, et määrata väljakutsutava URL-i väärtus:

    ```python
    url = '<URL>'
    ```

    Asenda `<URL>` eelmises õppetunnis loodud REST-lõpp-punkti URL-iga, mis asub kas sinu arvutis või pilves.

1. Lisa järgmine kood, et määrata tekst päringule JSON-ina edastatavaks atribuudiks:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Selle alla loe vastuse andmetest `seconds` ja tagasta 0, kui päring ebaõnnestus:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Edukate HTTP-päringute olekukood jääb vahemikku 200 ning sinu serverita kood tagastab koodi 200, kui tekst on töödeldud ja tuvastatud taimeri seadistamise kavatsusena.

### Ülesanne – seadista taimer taustlõimes

1. Lisa faili algusesse järgmine import-lause, et importida Pythoni threading-teek:

    ```python
    import threading
    ```

1. Lisa enne `process_text` funktsiooni vastuse ettelugemiseks funktsioon. Esialgu kirjutab see lihtsalt konsooli, kuid hiljem selles õppetunnis loeb see teksti ette.

    ```python
    def say(text):
        print(text)
    ```

1. Lisa selle alla funktsioon, mille taimer käivitab, et teatada taimeri lõppemisest:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    See funktsioon saab taimeri minutite ja sekundite arvu ning koostab lause, mis teatab taimeri lõppemisest. See kontrollib minutite ja sekundite arvu ning lisab iga ajaühiku ainult siis, kui sellel on väärtus. Näiteks kui minutite arv on 0, lisatakse sõnumisse ainult sekundid. See lause saadetakse seejärel `say` funktsioonile.

1. Lisa selle alla järgmine `create_timer` funktsioon taimeri loomiseks:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    See funktsioon saab käsus edastatava taimeri kogukestuse sekundites ning teisendab selle minutiteks ja sekunditeks. Seejärel loob ja käivitab taimeriobjekti, kasutades sekundite koguarvu ning edastades `announce_timer` funktsiooni ja minuteid ning sekundeid sisaldava loendi. Kui taimer aegub, kutsub see välja `announce_timer` funktsiooni ning edastab loendi sisu parameetritena – loendi esimene element edastatakse `minutes` parameetrina ja teine element `seconds` parameetrina.

1. Lisa `create_timer` funktsiooni lõppu kood, mis koostab kasutajale etteloetava sõnumi, et teatada taimeri käivitumisest:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Ka siin lisatakse ainult väärtusega ajaühik. See lause saadetakse seejärel `say` funktsioonile.

1. Lisa `process_text` funktsiooni lõppu järgmine kood, et saada tekstist taimeri kestus ja seejärel taimer luua:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Taimer luuakse ainult siis, kui sekundite arv on suurem kui 0.

1. Käivita rakendus ja veendu, et ka funktsioonirakendus töötab. Seadista mõned taimerid; väljund näitab taimeri seadistamist ja seejärel selle aegumist:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Selle koodi leiad kaustast [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) või [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) folder.

😀 Sinu taimerirakendus töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->