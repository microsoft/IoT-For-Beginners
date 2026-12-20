# Nastavenie časovača – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie zavoláte svoj bezserverový kód, aby ste porozumeli reči a na základe výsledkov nastavili časovač vo virtuálnom zariadení IoT alebo na Raspberry Pi.

## Nastavenie časovača

Text získaný volaním prevodu reči na text je potrebné odoslať do bezserverového kódu, kde ho spracuje LUIS a vráti počet sekúnd pre časovač. Tento počet sekúnd možno použiť na nastavenie časovača.

Časovače možno nastaviť pomocou triedy Python `threading.Timer` . Táto trieda prijíma čas oneskorenia a funkciu. Po uplynutí času oneskorenia sa funkcia vykoná.

### Úloha – odoslanie textu do bezserverovej funkcie

1. Otvorte `smart-timer` projekt vo VS Code a ak používate virtuálne zariadenie IoT, skontrolujte, či je v termináli načítané virtuálne prostredie.

1. Nad funkciu `process_text` deklarujte funkciu s názvom `get_timer_time` na zavolanie koncového bodu REST, ktorý ste vytvorili:

    ```python
    def get_timer_time(text):
    ```

1. Do tejto funkcie pridajte nasledujúci kód, ktorý určí URL adresu na zavolanie:

    ```python
    url = '<URL>'
    ```

    Nahraďte `<URL>` URL adresou koncového bodu REST, ktorý ste vytvorili v predchádzajúcej lekcii, či už na svojom počítači alebo v cloude.

1. Pridajte nasledujúci kód, ktorý nastaví text ako vlastnosť odovzdanú vo formáte JSON pri volaní:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Nižšie získajte `seconds` z údajov odpovede a v prípade neúspešného volania vráťte hodnotu 0:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Úspešné volania HTTP vracajú stavový kód v rozsahu 200 a váš bezserverový kód vracia hodnotu 200, ak bol text spracovaný a rozpoznaný ako zámer nastavenia časovača.

### Úloha – nastavenie časovača vo vlákne na pozadí

1. Na začiatok súboru pridajte nasledujúci príkaz import, ktorým importujete knižnicu Pythonu threading:

    ```python
    import threading
    ```

1. Nad funkciu `process_text` pridajte funkciu na vyslovenie odpovede. Zatiaľ sa text iba vypíše do konzoly, no neskôr v tejto lekcii sa vysloví.

    ```python
    def say(text):
        print(text)
    ```

1. Nižšie pridajte funkciu, ktorú zavolá časovač na oznámenie, že časovač uplynul:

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

    Táto funkcia prijíma počet minút a sekúnd nastavených na časovači a vytvorí vetu oznamujúcu, že časovač uplynul. Skontroluje počet minút a sekúnd a každú časovú jednotku zahrnie iba vtedy, ak má nenulovú hodnotu. Ak je napríklad počet minút 0, správa bude obsahovať iba sekundy. Táto veta sa potom odošle funkcii `say` .

1. Nižšie pridajte nasledujúcu funkciu `create_timer` na vytvorenie časovača:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Táto funkcia prijíma celkový počet sekúnd časovača, ktorý sa odošle v príkaze, a prevedie ho na minúty a sekundy. Potom vytvorí a spustí objekt časovača s použitím celkového počtu sekúnd a odovzdá mu funkciu `announce_timer` a zoznam obsahujúci minúty a sekundy. Po uplynutí času zavolá funkciu `announce_timer` a obsah tohto zoznamu odovzdá ako parametre – prvá položka zoznamu sa teda odovzdá ako parameter `minutes` a druhá položka ako parameter `seconds` .

1. Na koniec funkcie `create_timer` pridajte kód, ktorý vytvorí správu pre používateľa oznamujúcu spustenie časovača:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Aj v tomto prípade sa zahrnie iba časová jednotka s nenulovou hodnotou. Táto veta sa potom odošle funkcii `say` .

1. Na koniec funkcie `process_text` pridajte nasledujúci kód, ktorý z textu získa čas pre časovač a potom ho vytvorí:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Časovač sa vytvorí iba vtedy, ak je počet sekúnd väčší ako 0.

1. Spustite aplikáciu a skontrolujte, či je spustená aj aplikácia funkcie. Nastavte niekoľko časovačov. Vo výstupe sa zobrazí nastavenie časovača a potom aj jeho uplynutie:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Tento kód nájdete v priečinku [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) alebo v priečinku [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Program časovača funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->