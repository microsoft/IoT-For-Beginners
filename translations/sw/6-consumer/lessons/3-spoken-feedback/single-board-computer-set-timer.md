# Weka kipima muda - Vifaa vya IoT Pepe na Raspberry Pi

Katika sehemu hii ya somo, utaita msimbo wako usio na seva ili kuchanganua matamshi, na kuweka kipima muda kwenye kifaa chako pepe cha IoT au Raspberry Pi kulingana na matokeo.

## Weka kipima muda

Maandishi yanayorejeshwa na ombi la kubadilisha matamshi kuwa maandishi yanahitaji kutumwa kwa msimbo wako usio na seva ili yashughulikiwe na LUIS, ambayo itarejesha idadi ya sekunde za kipima muda. Idadi hii ya sekunde inaweza kutumiwa kuweka kipima muda.

Vipima muda vinaweza kuwekwa kwa kutumia `threading.Timer` darasa la Python. Darasa hili hupokea muda wa kuchelewa na chaguo za kukokotoa, na muda wa kuchelewa ukiisha, chaguo hilo la kukokotoa hutekelezwa.

### Kazi - tuma maandishi kwa chaguo la kukokotoa lisilo na seva

1. Fungua `smart-timer` mradi katika VS Code, na uhakikishe kuwa mazingira pepe yamewashwa kwenye terminal ikiwa unatumia kifaa pepe cha IoT.

1. Juu ya `process_text` chaguo la kukokotoa, tangaza chaguo la kukokotoa linaloitwa `get_timer_time` ili kuita endpoint ya REST uliyounda:

    ```python
    def get_timer_time(text):
    ```

1. Ongeza msimbo ufuatao kwenye chaguo hili la kukokotoa ili kufafanua URL ya kuita:

    ```python
    url = '<URL>'
    ```

    Badilisha `<URL>` kwa URL ya endpoint yako ya REST uliyojenga katika somo lililopita, iwe kwenye kompyuta yako au kwenye wingu.

1. Ongeza msimbo ufuatao ili kuweka maandishi kama sifa inayopitishwa kama JSON kwenye ombi:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Chini ya hapa, pata `seconds` kutoka kwenye mwili wa jibu, na urejeshe 0 ikiwa ombi halikufaulu:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Maitikio ya HTTP yaliyofaulu hurejesha msimbo wa hali katika masafa ya 200, na msimbo wako usio na seva hurejesha 200 ikiwa maandishi yalishughulikiwa na kutambuliwa kuwa nia ya kuweka kipima muda.

### Kazi - weka kipima muda kwenye thread ya usuli

1. Ongeza kauli ifuatayo ya uingizaji juu ya faili ili kuingiza maktaba ya threading ya Python:

    ```python
    import threading
    ```

1. Juu ya `process_text` chaguo la kukokotoa, ongeza chaguo la kukokotoa la kutamka jibu. Kwa sasa, litaandika tu kwenye dashibodi, lakini baadaye katika somo hili litatamka maandishi.

    ```python
    def say(text):
        print(text)
    ```

1. Chini ya hapa, ongeza chaguo la kukokotoa litakaloitwa na kipima muda kutangaza kuwa muda wa kipima muda umekwisha:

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

    Chaguo hili la kukokotoa hupokea idadi ya dakika na sekunde za kipima muda, na kuunda sentensi ya kusema kuwa muda wa kipima muda umekwisha. Litakagua idadi ya dakika na sekunde, na kujumuisha kila kipimo cha muda ikiwa tu kina nambari. Kwa mfano, ikiwa idadi ya dakika ni 0, sekunde pekee ndizo zitajumuishwa kwenye ujumbe. Kisha sentensi hii hutumwa kwa `say` chaguo la kukokotoa.

1. Chini ya hapa, ongeza chaguo la kukokotoa lifuatalo la `create_timer` kuunda kipima muda:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Chaguo hili la kukokotoa hupokea jumla ya idadi ya sekunde za kipima muda zitakazotumwa kwenye amri, na kuzibadilisha kuwa dakika na sekunde. Kisha huunda na kuanzisha kipengee cha kipima muda kwa kutumia jumla ya idadi ya sekunde, na kupitisha `announce_timer` chaguo la kukokotoa na orodha yenye dakika na sekunde. Muda wa kipima muda ukiisha, kitaita chaguo la kukokotoa la `announce_timer` na kupitisha vipengee vya orodha hii kama vigezo - kwa hivyo kipengee cha kwanza kwenye orodha hupitishwa kama kigezo cha `minutes` na kipengee cha pili kama kigezo cha `seconds` chaguo la kukokotoa.

1. Mwishoni mwa `create_timer` chaguo la kukokotoa, ongeza msimbo wa kuunda ujumbe utakaotamkwa kwa mtumiaji ili kutangaza kuwa kipima muda kinaanza:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Tena, hiki hujumuisha tu kipimo cha muda chenye thamani. Kisha sentensi hii hutumwa kwa `say` chaguo la kukokotoa.

1. Ongeza yafuatayo mwishoni mwa `process_text` chaguo la kukokotoa ili kupata muda wa kipima muda kutoka kwenye maandishi, kisha uunde kipima muda:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Kipima muda huundwa tu ikiwa idadi ya sekunde ni kubwa kuliko 0.

1. Endesha programu, na uhakikishe kuwa programu ya chaguo za kukokotoa pia inaendeshwa. Weka vipima muda kadhaa; matokeo yataonyesha kipima muda kikiwekwa, kisha yataonyesha muda wake ukiisha:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Unaweza kupata msimbo huu kwenye [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) au [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) folda.

😀 Programu yako ya kipima muda imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->