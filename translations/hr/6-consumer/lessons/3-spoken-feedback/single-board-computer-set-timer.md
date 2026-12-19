# Postavite mjerač vremena – virtualni IoT hardver i Raspberry Pi

U ovom dijelu lekcije pozvat ćete svoj bezposlužiteljski kod kako biste razumjeli govor i postavili mjerač vremena na svom virtualnom IoT uređaju ili Raspberry Pi uređaju na temelju rezultata.

## Postavljanje mjerača vremena

Tekst koji se vraća iz poziva za pretvorbu govora u tekst potrebno je poslati vašem bezposlužiteljskom kodu kako bi ga obradio LUIS i vratio broj sekundi za mjerač vremena. Taj se broj sekundi može upotrijebiti za postavljanje mjerača vremena.

Mjerači vremena mogu se postaviti pomoću Pythonove `threading.Timer` klase. Ta klasa prima vrijeme odgode i funkciju, a nakon isteka vremena odgode funkcija se izvršava.

### Zadatak – slanje teksta bezposlužiteljskoj funkciji

1. Otvorite `smart-timer` projekt u VS Codeu i provjerite je li virtualno okruženje učitano u terminalu ako upotrebljavate virtualni IoT uređaj.

1. Iznad `process_text` funkcije deklarirajte funkciju naziva `get_timer_time` za pozivanje REST krajnje točke koju ste izradili:

    ```python
    def get_timer_time(text):
    ```

1. Dodajte sljedeći kod ovoj funkciji da biste definirali URL koji treba pozvati:

    ```python
    url = '<URL>'
    ```

    Zamijenite `<URL>` URL-om svoje REST krajnje točke koju ste izradili u prethodnoj lekciji, na računalu ili u oblaku.

1. Dodajte sljedeći kod da biste tekst postavili kao svojstvo koje se pozivu prosljeđuje u JSON obliku:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Ispod toga dohvatite `seconds` iz korisnog sadržaja odgovora i vratite 0 ako poziv nije uspio:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Uspješni HTTP pozivi vraćaju statusni kod iz raspona 200, a vaš bezposlužiteljski kod vraća 200 ako je tekst obrađen i prepoznat kao namjera postavljanja mjerača vremena.

### Zadatak – postavljanje mjerača vremena u pozadinskoj niti

1. Dodajte sljedeću naredbu za uvoz na vrh datoteke da biste uvezli Pythonovu biblioteku threading:

    ```python
    import threading
    ```

1. Iznad `process_text` funkcije dodajte funkciju za izgovaranje odgovora. Za sada će ona samo ispisivati u konzolu, ali kasnije u ovoj lekciji izgovarat će tekst.

    ```python
    def say(text):
        print(text)
    ```

1. Ispod toga dodajte funkciju koju će pozvati mjerač vremena kako bi objavila da je mjerač dovršio odbrojavanje:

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

    Ova funkcija prima broj minuta i sekundi za mjerač vremena te sastavlja rečenicu kojom se objavljuje da je mjerač dovršio odbrojavanje. Provjerava broj minuta i sekundi te uključuje samo vremenske jedinice koje imaju vrijednost. Primjerice, ako je broj minuta 0, poruka će sadržavati samo sekunde. Ta se rečenica zatim šalje funkciji `say` funkciji.

1. Ispod toga dodajte sljedeću `create_timer` funkciju za stvaranje mjerača vremena:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Ova funkcija prima ukupan broj sekundi za mjerač vremena koji će biti proslijeđen u naredbi i pretvara ga u minute i sekunde. Zatim stvara i pokreće objekt mjerača vremena na temelju ukupnog broja sekundi te mu prosljeđuje `announce_timer` funkciju i popis s minutama i sekundama. Kad istekne vrijeme mjerača, pozvat će se `announce_timer` funkcija, a sadržaj tog popisa proslijedit će se kao parametri – tako će prva stavka popisa biti proslijeđena kao `minutes` parametar, a druga stavka kao `seconds` parametar.

1. Na kraj `create_timer` funkcije dodajte kod za sastavljanje poruke koju ćete izgovoriti korisniku kako biste ga obavijestili da se mjerač vremena pokreće:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    I ovdje se uključuje samo vremenska jedinica koja ima vrijednost. Ta se rečenica zatim šalje `say` funkciji.

1. Na kraj `process_text` funkcije dodajte sljedeće da biste iz teksta dohvatili vrijeme za mjerač vremena, a zatim ga pokrenuli:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Mjerač vremena stvara se samo ako je broj sekundi veći od 0.

1. Pokrenite aplikaciju i provjerite radi li i aplikacija funkcije. Postavite nekoliko mjerača vremena; izlaz će prikazati njihovo postavljanje, a zatim i trenutak njihova isteka:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) ili u mapi [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) mapi.

😀 Vaš program mjerača vremena uspješno je radio!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->