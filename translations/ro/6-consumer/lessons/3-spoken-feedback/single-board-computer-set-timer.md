# Setează un cronometru - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, vei apela codul fără server pentru a interpreta vorbirea și a seta un cronometru pe dispozitivul IoT virtual sau pe Raspberry Pi, pe baza rezultatelor.

## Setează un cronometru

Textul returnat de apelul de conversie a vorbirii în text trebuie trimis codului fără server pentru a fi procesat de LUIS, care va returna numărul de secunde pentru cronometru. Acest număr de secunde poate fi folosit pentru a seta un cronometru.

Cronometrele pot fi setate folosind clasa `threading.Timer` din Python. Această clasă primește un timp de întârziere și o funcție, iar după expirarea timpului de întârziere, funcția este executată.

### Sarcină - trimite textul către funcția fără server

1. Deschide proiectul `smart-timer` în VS Code și asigură-te că mediul virtual este încărcat în terminal dacă folosești un dispozitiv IoT virtual.

1. Deasupra funcției `process_text` , declară o funcție numită `get_timer_time` pentru a apela endpointul REST creat de tine:

    ```python
    def get_timer_time(text):
    ```

1. Adaugă următorul cod acestei funcții pentru a defini adresa URL care trebuie apelată:

    ```python
    url = '<URL>'
    ```

    Înlocuiește `<URL>` cu adresa URL a endpointului REST pe care l-ai creat în lecția anterioară, fie pe computerul tău, fie în cloud.

1. Adaugă următorul cod pentru a seta textul ca proprietate transmisă apelului în format JSON:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Sub acest cod, preia `seconds` din corpul răspunsului, returnând 0 dacă apelul a eșuat:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Apelurile HTTP reușite returnează un cod de stare din intervalul 200, iar codul fără server returnează 200 dacă textul a fost procesat și recunoscut ca intenția de setare a cronometrului.

### Sarcină - setează un cronometru pe un fir de execuție în fundal

1. Adaugă următoarea instrucțiune de import la începutul fișierului pentru a importa biblioteca Python threading:

    ```python
    import threading
    ```

1. Deasupra funcției `process_text` , adaugă o funcție care să rostească un răspuns. Deocamdată, aceasta va scrie doar în consolă, dar mai târziu în această lecție va rosti textul.

    ```python
    def say(text):
        print(text)
    ```

1. Sub aceasta, adaugă o funcție care va fi apelată de un cronometru pentru a anunța că timpul s-a scurs:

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

    Această funcție primește numărul de minute și secunde al cronometrului și construiește o propoziție care anunță că timpul s-a scurs. Va verifica numărul de minute și secunde și va include fiecare unitate de timp doar dacă are o valoare. De exemplu, dacă numărul de minute este 0, mesajul va include doar secundele. Această propoziție este apoi trimisă funcției `say` .

1. Sub aceasta, adaugă următoarea `create_timer` funcție pentru a crea un cronometru:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Această funcție primește numărul total de secunde pentru cronometrul care va fi trimis în comandă și îl convertește în minute și secunde. Apoi creează și pornește un obiect cronometru folosind numărul total de secunde și transmițând funcția `announce_timer` și o listă care conține minutele și secundele. Când cronometrul expiră, va apela funcția `announce_timer` și va transmite conținutul acestei liste ca parametri - astfel, primul element din listă va fi transmis ca `minutes` parametru, iar al doilea ca `seconds` parametru.

1. La sfârșitul funcției `create_timer` , adaugă cod pentru a construi un mesaj care va fi rostit utilizatorului pentru a anunța că a pornit cronometrul:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Din nou, este inclusă doar unitatea de timp care are o valoare. Această propoziție este apoi trimisă funcției `say` .

1. Adaugă următoarele la sfârșitul funcției `process_text` pentru a obține din text timpul cronometrului, apoi pentru a crea cronometrul:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Cronometrul este creat doar dacă numărul de secunde este mai mare decât 0.

1. Rulează aplicația și asigură-te că aplicația funcției rulează și ea. Setează câteva cronometre, iar rezultatul va arăta setarea cronometrului și apoi momentul în care timpul s-a scurs:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Poți găsi acest cod în [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) sau [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) folderul.

😀 Programul cronometrului a fost un succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->