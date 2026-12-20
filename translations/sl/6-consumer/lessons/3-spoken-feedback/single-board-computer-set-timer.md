# Nastavitev časovnika – navidezna strojna oprema IoT in Raspberry Pi

V tem delu lekcije boste poklicali svojo brezstrežniško kodo, da bo prepoznala govor, in na podlagi rezultatov nastavili časovnik v navidezni napravi IoT ali na Raspberry Pi.

## Nastavitev časovnika

Besedilo, ki ga vrne pretvorba govora v besedilo, je treba poslati vaši brezstrežniški kodi, da ga obdela LUIS in vrne število sekund za časovnik. To število sekund lahko uporabite za nastavitev časovnika.

Časovnike lahko nastavite z uporabo Pythonovega `threading.Timer` razreda. Ta razred sprejme časovni zamik in funkcijo, ki se izvede po preteku tega časa.

### Naloga – pošiljanje besedila brezstrežniški funkciji

1. Odprite `smart-timer` projekt v VS Code in se prepričajte, da je v terminalu naloženo navidezno okolje, če uporabljate navidezno napravo IoT.

1. Nad `process_text` funkcijo deklarirajte funkcijo z imenom `get_timer_time` za klic končne točke REST, ki ste jo ustvarili:

    ```python
    def get_timer_time(text):
    ```

1. Tej funkciji dodajte naslednjo kodo, da določite URL, ki ga želite poklicati:

    ```python
    url = '<URL>'
    ```

    Zamenjajte `<URL>` z URL-jem končne točke REST, ki ste jo ustvarili v prejšnji lekciji, bodisi v računalniku bodisi v oblaku.

1. Dodajte naslednjo kodo, da nastavite besedilo kot lastnost, posredovano klicu v obliki JSON:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Pod tem pridobite `seconds` iz koristnega tovora odgovora in vrnite 0, če klic ni uspel:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Uspešni klici HTTP vrnejo statusno kodo iz območja 200, vaša brezstrežniška koda pa vrne 200, če je bilo besedilo obdelano in prepoznano kot namen nastavitve časovnika.

### Naloga – nastavitev časovnika v niti v ozadju

1. Na vrh datoteke dodajte naslednji stavek za uvoz knjižnice Python threading:

    ```python
    import threading
    ```

1. Nad `process_text` funkcijo dodajte funkcijo, ki izgovori odgovor. Za zdaj bo ta samo zapisala besedilo v konzolo, pozneje v tej lekciji pa ga bo izgovorila.

    ```python
    def say(text):
        print(text)
    ```

1. Pod tem dodajte funkcijo, ki jo bo časovnik poklical, da sporoči, da se je čas iztekel:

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

    Ta funkcija sprejme število minut in sekund za časovnik ter sestavi stavek, ki sporoča, da se je čas iztekel. Preveri število minut in sekund ter vključi samo časovne enote, ki imajo vrednost. Če je na primer število minut 0, sporočilo vsebuje samo sekunde. Ta stavek se nato pošlje funkciji `say` .

1. Pod tem dodajte naslednjo `create_timer` funkcijo za ustvarjanje časovnika:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Ta funkcija sprejme skupno število sekund za časovnik, ki bo poslano v ukazu, in ga pretvori v minute in sekunde. Nato ustvari in zažene objekt časovnika, pri čemer uporabi skupno število sekund in posreduje `announce_timer` funkcijo ter seznam z minutami in sekundami. Ko se čas izteče, pokliče funkcijo `announce_timer` in vsebino tega seznama posreduje kot parametre – tako se prvi element seznama posreduje kot parameter `minutes` , drugi element pa kot parameter `seconds` .

1. Na konec funkcije `create_timer` dodajte kodo za sestavljanje sporočila, ki ga boste izgovorili uporabniku in ga obvestili, da se časovnik začenja:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Tudi tukaj je vključena samo časovna enota, ki ima vrednost. Ta stavek se nato pošlje funkciji `say` .

1. Na konec funkcije `process_text` dodajte naslednjo kodo, da iz besedila pridobite čas za časovnik in ga nato ustvarite:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Časovnik se ustvari samo, če je število sekund večje od 0.

1. Zaženite aplikacijo in se prepričajte, da deluje tudi aplikacija funkcije. Nastavite nekaj časovnikov; izpis bo prikazal, da so nastavljeni, nato pa še, kdaj se njihov čas izteče:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 To kodo najdete v mapi [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) ali [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Vaš program za časovnik je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->