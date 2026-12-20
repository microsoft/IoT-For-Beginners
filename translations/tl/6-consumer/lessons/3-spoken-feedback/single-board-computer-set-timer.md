# Magtakda ng timer - Virtual IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, tatawagin mo ang iyong serverless code upang maunawaan ang pagsasalita, at magtakda ng timer sa iyong virtual IoT device o Raspberry Pi batay sa mga resulta.

## Magtakda ng timer

Kailangang ipadala sa iyong serverless code ang tekstong ibinabalik ng speech-to-text na tawag upang maproseso ito ng LUIS at makuha ang bilang ng segundong itatakda sa timer. Maaaring gamitin ang bilang ng segundong ito upang magtakda ng timer.

Maaaring magtakda ng mga timer gamit ang Python `threading.Timer` class. Tumatanggap ang class na ito ng tagal ng pagkaantala at isang function. Pagkalipas ng itinakdang tagal, isinasagawa ang function.

### Gawain - ipadala ang teksto sa serverless function

1. Buksan ang `smart-timer` project sa VS Code, at tiyaking naka-load ang virtual environment sa terminal kung virtual IoT device ang ginagamit mo.

1. Sa itaas ng `process_text` function, magdeklara ng function na tinatawag na `get_timer_time` upang tawagin ang REST endpoint na ginawa mo:

    ```python
    def get_timer_time(text):
    ```

1. Idagdag ang sumusunod na code sa function na ito upang tukuyin ang URL na tatawagin:

    ```python
    url = '<URL>'
    ```

    Palitan ang `<URL>` ng URL ng REST endpoint na ginawa mo sa nakaraang aralin, sa computer mo man o sa cloud.

1. Idagdag ang sumusunod na code upang itakda ang teksto bilang property na ipinapasa bilang JSON sa tawag:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Sa ibaba nito, kunin ang `seconds` mula sa response payload, at magbalik ng 0 kung nabigo ang tawag:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Nagbabalik ng status code na nasa saklaw ng 200 ang mga matagumpay na HTTP call. Nagbabalik naman ng 200 ang iyong serverless code kung naproseso at nakilala ang teksto bilang intensyong magtakda ng timer.

### Gawain - magtakda ng timer sa background thread

1. Idagdag ang sumusunod na pahayag sa pag-import sa itaas ng file upang mai-import ang Python library na threading:

    ```python
    import threading
    ```

1. Sa itaas ng `process_text` function, magdagdag ng function na magsasabi ng tugon. Sa ngayon, sa console lang ito magsusulat, pero sa bandang huli ng araling ito ay bibigkasin nito ang teksto.

    ```python
    def say(text):
        print(text)
    ```

1. Sa ibaba nito, magdagdag ng function na tatawagin ng timer upang ipaalam na tapos na ang timer:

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

    Tumatanggap ang function na ito ng bilang ng minuto at segundo para sa timer, at bumubuo ng pangungusap na nagsasabing tapos na ang timer. Susuriin nito ang bilang ng minuto at segundo, at isasama lamang ang bawat yunit ng oras kung may katumbas itong halaga. Halimbawa, kung 0 ang bilang ng minuto, segundo lamang ang isasama sa mensahe. Pagkatapos, ipapadala ang pangungusap na ito sa `say` function.

1. Sa ibaba nito, idagdag ang sumusunod na `create_timer` function upang gumawa ng timer:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Tumatanggap ang function na ito ng kabuuang bilang ng segundong ipapadala sa command para sa timer, at kino-convert ito sa minuto at segundo. Pagkatapos, gumagawa at nagsisimula ito ng timer object gamit ang kabuuang bilang ng segundo, at ipinapasa rito ang `announce_timer` function at isang listahang naglalaman ng minuto at segundo. Kapag natapos ang oras ng timer, tatawagin nito ang `announce_timer` function at ipapasa ang mga laman ng listahang ito bilang mga parameter — kaya ang unang item sa listahan ay ipapasa bilang `minutes` parameter, at ang pangalawang item naman bilang `seconds` parameter.

1. Sa dulo ng `create_timer` function, magdagdag ng code upang bumuo ng mensaheng sasabihin sa user para ipaalam na nagsisimula na ang timer:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Muli, isasama lamang dito ang yunit ng oras na may halaga. Pagkatapos, ipapadala ang pangungusap na ito sa `say` function.

1. Idagdag ang sumusunod sa dulo ng `process_text` function upang kunin sa teksto ang tagal ng timer, at pagkatapos ay likhain ang timer:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Gagawin lamang ang timer kung higit sa 0 ang bilang ng segundo.

1. Patakbuhin ang app, at tiyaking tumatakbo rin ang function app. Magtakda ng ilang timer. Ipapakita sa output ang pagtatakda ng timer, at pagkatapos ay kung kailan ito natapos:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Mahahanap mo ang code na ito sa [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) o [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) folder.

😀 Matagumpay ang iyong timer program!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->