# Nastavení časovače – virtuální hardware IoT a Raspberry Pi

V této části lekce zavoláte svůj bezserverový kód, aby porozuměl řeči, a na základě výsledků nastavíte časovač ve svém virtuálním zařízení IoT nebo na Raspberry Pi.

## Nastavení časovače

Text získaný voláním převodu řeči na text je třeba odeslat do bezserverového kódu ke zpracování pomocí LUIS. Ten vrátí počet sekund pro časovač. Tento počet sekund lze použít k nastavení časovače.

Časovače lze nastavovat pomocí třídy Pythonu `threading.Timer` . Tato třída přijímá dobu prodlevy a funkci. Po uplynutí prodlevy se funkce spustí.

### Úkol – odeslání textu do bezserverové funkce

1. Otevřete `smart-timer` projekt ve VS Code a pokud používáte virtuální zařízení IoT, ověřte, že je v terminálu načtené virtuální prostředí.

1. Nad `process_text` funkcí deklarujte funkci s názvem `get_timer_time` pro volání vytvořeného koncového bodu REST:

    ```python
    def get_timer_time(text):
    ```

1. Do této funkce přidejte následující kód, který určí adresu URL pro volání:

    ```python
    url = '<URL>'
    ```

    Nahraďte `<URL>` adresou URL koncového bodu REST, který jste vytvořili v minulé lekci, ať už na svém počítači, nebo v cloudu.

1. Přidejte následující kód, který nastaví text jako vlastnost předávanou volání ve formátu JSON:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Pod tímto řádkem načtěte `seconds` z dat odpovědi. Pokud volání selže, vraťte hodnotu 0:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Úspěšná volání HTTP vracejí stavový kód v rozsahu 200 a váš bezserverový kód vrátí 200, pokud byl text zpracován a rozpoznán jako záměr nastavit časovač.

### Úkol – nastavení časovače ve vlákně na pozadí

1. Na začátek souboru přidejte následující příkaz importu knihovny Pythonu threading:

    ```python
    import threading
    ```

1. Nad `process_text` funkcí přidejte funkci, která bude mluvit. Zatím bude pouze zapisovat do konzole, ale později v této lekci bude text také předčítat.

    ```python
    def say(text):
        print(text)
    ```

1. Pod ni přidejte funkci, kterou zavolá časovač, aby oznámila, že časovač skončil:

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

    Tato funkce přijímá počet minut a sekund časovače a sestaví větu oznamující, že časovač skončil. Zkontroluje počet minut a sekund a zahrne pouze časové jednotky, které mají nenulovou hodnotu. Pokud je například počet minut 0, zpráva bude obsahovat pouze sekundy. Tato věta se pak předá `say` funkci.

1. Pod ni přidejte následující `create_timer` funkci pro vytvoření časovače:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Tato funkce přijímá celkový počet sekund časovače předaný v příkazu a převádí jej na minuty a sekundy. Poté vytvoří a spustí objekt časovače s celkovým počtem sekund a předá mu `announce_timer` funkci a seznam obsahující minuty a sekundy. Po uplynutí času zavolá funkci `announce_timer` a předá obsah tohoto seznamu jako parametry – první položka seznamu se tedy předá jako `minutes` parametr a druhá položka jako `seconds` parametr.

1. Na konec `create_timer` funkce přidejte kód, který sestaví zprávu pro uživatele oznamující spuštění časovače:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    I zde je zahrnuta pouze časová jednotka s nenulovou hodnotou. Tato věta se pak předá `say` funkci.

1. Na konec `process_text` funkce přidejte následující kód, který získá z textu čas pro časovač a poté časovač vytvoří:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Časovač se vytvoří pouze tehdy, když je počet sekund větší než 0.

1. Spusťte aplikaci a ověřte, že běží také aplikace funkce. Nastavte několik časovačů. Ve výstupu se zobrazí nastavení časovače a poté jeho uplynutí:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Tento kód najdete ve složce [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) nebo [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) složce.

😀 Program časovače funguje správně!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->