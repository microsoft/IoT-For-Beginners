# Nustatykite laikmatį – virtualioji IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje iškviesite savo serverless kodą, kad jis suprastų kalbą, ir pagal gautus rezultatus nustatysite laikmatį virtualiajame IoT įrenginyje arba Raspberry Pi.

## Nustatykite laikmatį

Iškvietus kalbos vertimo į tekstą funkciją gautą tekstą reikia perduoti jūsų serverless kodui, kad jį apdorotų LUIS ir grąžintų laikmačio sekundžių skaičių. Šį sekundžių skaičių galima naudoti laikmačiui nustatyti.

Laikmačius galima nustatyti naudojant Python `threading.Timer` klasę. Šiai klasei perduodamas delsos laikas ir funkcija; praėjus delsos laikui, funkcija įvykdoma.

### Užduotis – nusiųsti tekstą serverless funkcijai

1. Atidarykite `smart-timer` projektą VS Code ir, jei naudojate virtualųjį IoT įrenginį, įsitikinkite, kad terminale įkelta virtualioji aplinka.

1. Virš `process_text` funkcijos deklaruokite funkciją, pavadintą `get_timer_time` REST galiniam taškui, kurį sukūrėte, iškviesti:

    ```python
    def get_timer_time(text):
    ```

1. Į šią funkciją įtraukite toliau pateiktą kodą, kad apibrėžtumėte iškvietimo URL:

    ```python
    url = '<URL>'
    ```

    Pakeiskite `<URL>` savo REST galinio taško, kurį sukūrėte ankstesnėje pamokoje kompiuteryje arba debesyje, URL.

1. Įtraukite toliau pateiktą kodą, kad tekstas būtų nustatytas kaip ypatybė ir perduotas iškvietimui JSON formatu:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Po šiuo kodu gaukite `seconds` iš atsakymo duomenų, o jei iškvietimas nepavyko, grąžinkite 0:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Sėkmingų HTTP iškvietimų būsenos kodas yra 200–299 intervale, o jūsų serverless kodas grąžina 200, jei tekstas buvo apdorotas ir atpažintas kaip laikmačio nustatymo ketinimas.

### Užduotis – nustatyti laikmatį foninėje gijoje

1. Failo viršuje pridėkite šį importavimo sakinį, kad importuotumėte Python gijų biblioteką:

    ```python
    import threading
    ```

1. Virš `process_text` funkcijos pridėkite funkciją, kuri ištartų atsakymą. Kol kas ji tik išves tekstą į konsolę, tačiau vėliau šioje pamokoje tekstas bus ištariamas.

    ```python
    def say(text):
        print(text)
    ```

1. Po šiuo kodu pridėkite funkciją, kurią laikmatis iškvies pranešdamas, kad laikas baigėsi:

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

    Šiai funkcijai perduodamas laikmačio minučių ir sekundžių skaičius, ir ji sukuria sakinį, pranešantį, kad laikas baigėsi. Ji patikrina minučių ir sekundžių skaičių ir į sakinį įtraukia tik tuos laiko vienetus, kurių reikšmė nėra nulis. Pavyzdžiui, jei minučių skaičius yra 0, pranešime nurodomos tik sekundės. Tada šis sakinys perduodamas `say` funkcijai.

1. Po šiuo kodu pridėkite šią `create_timer` funkciją laikmačiui sukurti:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Šiai funkcijai perduodamas bendras laikmačio sekundžių skaičius, nurodytas komandoje, ir jis konvertuojamas į minutes bei sekundes. Tada sukuriamas ir paleidžiamas laikmačio objektas, naudojant bendrą sekundžių skaičių ir perduodant `announce_timer` funkciją bei sąrašą, kuriame yra minutės ir sekundės. Pasibaigus laikmačio laikui, iškviečiama `announce_timer` funkcija, o šio sąrašo reikšmės perduodamos kaip parametrai – pirmasis sąrašo elementas perduodamas kaip `minutes` parametras, o antrasis – kaip `seconds` parametras.

1. Funkcijos `create_timer` pabaigoje pridėkite kodą, kuris sukurtų vartotojui skirtą pranešimą balsu, informuojantį, kad laikmatis paleidžiamas:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Vėlgi, įtraukiamas tik tas laiko vienetas, kurio reikšmė nėra nulis. Tada šis sakinys perduodamas `say` funkcijai.

1. Funkcijos `process_text` pabaigoje pridėkite toliau pateiktą kodą, kad iš teksto gautumėte laikmačio laiką ir jį nustatytumėte:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Laikmatis sukuriamas tik tada, jei sekundžių skaičius yra didesnis už 0.

1. Paleiskite programą ir įsitikinkite, kad veikia ir funkcijų programa. Nustatykite kelis laikmačius: išvestyje bus rodoma, kad laikmatis nustatytas, o jam pasibaigus – tai patvirtinantis pranešimas:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Šį kodą rasite aplanke [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) arba [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Laikmačio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->