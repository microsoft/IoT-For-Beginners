# Időzítő beállítása – Virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében meghívod a szerver nélküli kódodat, hogy értelmezze a beszédet, majd az eredmény alapján időzítőt állítasz be a virtuális IoT-eszközödön vagy a Raspberry Pi-den.

## Időzítő beállítása

A beszéd szöveggé alakítását végző hívásból visszakapott szöveget el kell küldeni a szerver nélküli kódodnak, hogy a LUIS feldolgozza, és visszaadja az időzítőhöz szükséges másodpercek számát. Ezt a másodpercszámot használhatod az időzítő beállításához.

Az időzítőket a Python `threading.Timer` osztályával állíthatod be. Ez az osztály egy késleltetési időt és egy függvényt kap, majd a késleltetési idő letelte után végrehajtja a függvényt.

### Feladat – a szöveg elküldése a szerver nélküli függvénynek

1. Nyisd meg a `smart-timer` projektet a VS Code-ban, és ha virtuális IoT-eszközt használsz, ellenőrizd, hogy a terminálban be van-e töltve a virtuális környezet.

1. A `process_text` függvény fölött deklarálj egy `get_timer_time` nevű függvényt az általad létrehozott REST-végpont meghívásához:

    ```python
    def get_timer_time(text):
    ```

1. Add hozzá a következő kódot ehhez a függvényhez a meghívandó URL megadásához:

    ```python
    url = '<URL>'
    ```

    Cseréld le a `<URL>` részt az előző leckében létrehozott REST-végpont URL-címére, amely lehet a számítógépeden vagy a felhőben.

1. Add hozzá a következő kódot, hogy a szöveg a hívásnak JSON-ként átadott tulajdonság legyen:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Ezután kérd le a válaszüzenetből a `seconds` értékét; ha a hívás sikertelen, 0-t adjon vissza:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    A sikeres HTTP-hívások 200-as tartományba eső állapotkódot adnak vissza. A szerver nélküli kódod 200-at ad vissza, ha a szöveg feldolgozása sikeres volt, és a rendszer felismerte az időzítő beállítására vonatkozó szándékot.

### Feladat – időzítő beállítása háttérszálon

1. Add hozzá a következő importutasítást a fájl elejéhez a Python threading könyvtárának importálásához:

    ```python
    import threading
    ```

1. A `process_text` függvény fölé adj hozzá egy függvényt, amely kimond egy választ. Egyelőre csak kiírja azt a konzolra, de a lecke későbbi részében már felolvassa a szöveget.

    ```python
    def say(text):
        print(text)
    ```

1. Ezután adj hozzá egy függvényt, amelyet az időzítő hív meg annak bejelentésére, hogy lejárt:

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

    Ez a függvény megkapja az időzítő perceinek és másodperceinek számát, majd mondatot alkot annak bejelentésére, hogy lejárt az időzítő. Ellenőrzi a percek és másodpercek értékét, és csak azt az időegységet foglalja bele, amelyhez tartozik érték. Ha például a percek száma 0, az üzenet csak a másodperceket tartalmazza. A mondatot ezután elküldi a `say` függvénynek.

1. Ezután add hozzá a következő `create_timer` függvényt az időzítő létrehozásához:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Ez a függvény megkapja az utasításban megadott időzítő teljes időtartamát másodpercben, és ezt percekre és másodpercekre váltja át. Ezután létrehoz és elindít egy időzítőobjektumot a másodpercek teljes számával, átadva neki a `announce_timer` függvényt és a perceket, illetve másodperceket tartalmazó listát. Az időzítő lejártakor meghívja a `announce_timer` függvényt, és a lista elemeit paraméterként adja át neki: így a lista első eleme lesz a `minutes` paraméter, a második pedig a `seconds` paraméter.

1. A `create_timer` függvény végéhez adj hozzá néhány utasítást egy, az időzítő indulását bejelentő, a felhasználónak felolvasandó üzenet összeállításához:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Itt is csak az az időegység szerepel, amelynek van értéke. A mondatot ezután elküldi a `say` függvénynek.

1. Add hozzá a következőt a `process_text` függvény végéhez: kérd le a szövegből az időzítő időtartamát, majd hozd létre az időzítőt:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Az időzítő csak akkor jön létre, ha a másodpercek száma nagyobb 0-nál.

1. Futtasd az alkalmazást, és ellenőrizd, hogy a függvényalkalmazás is fut-e. Állíts be néhány időzítőt: a kimenet megjeleníti az időzítő beállítását, majd azt is, amikor lejár:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Ezt a kódot megtalálod a [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) vagy a [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) mappában.

😀 Sikeresen elkészítetted az időzítőprogramot!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->