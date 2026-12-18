# Unganisha kifaa chako kwenye Intaneti

![Muhtasari wa somo hili kwa michoro](../../../../../translated_images/sw/lesson-4.7344e074ea68fa54.webp)

> Mchoro wa somo umetengenezwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Somo hili lilifundishwa kama sehemu ya mfululizo wa [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) kutoka kwa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Somo lilifundishwa katika video 2 — somo la saa 1 na kipindi cha saa 1 cha maswali na majibu kilichochunguza kwa undani zaidi sehemu za somo na kujibu maswali.

[![Somo la 4: Unganisha Kifaa Chako kwenye Intaneti](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Somo la 4: Unganisha Kifaa Chako kwenye Intaneti - Saa za maswali na majibu](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Bofya picha zilizo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Utangulizi

Herufi **I** katika IoT inawakilisha **Internet** — muunganisho wa wingu na huduma zinazowezesha vipengele vingi vya vifaa vya IoT, kuanzia kukusanya vipimo kutoka kwa vitambuzi vilivyounganishwa kwenye kifaa, hadi kutuma ujumbe wa kudhibiti viamilishi. Vifaa vya IoT kwa kawaida huunganishwa na huduma moja ya IoT ya wingu kwa kutumia itifaki ya kawaida ya mawasiliano, na huduma hiyo huunganishwa na sehemu nyingine za programu yako ya IoT, kuanzia huduma za AI za kufanya maamuzi mahiri kuhusu data yako hadi programu za wavuti za udhibiti au kuripoti.

> 🎓 Data inayokusanywa kutoka kwa vitambuzi na kutumwa kwenye wingu huitwa telemetry.

Vifaa vya IoT vinaweza kupokea ujumbe kutoka kwenye wingu. Mara nyingi ujumbe huwa na amri — yaani, maagizo ya kutekeleza kitendo ndani ya kifaa (kama vile kuwasha upya au kusasisha programu dhibiti), au kutumia kiamilishi (kama vile kuwasha taa).

Somo hili linatanguliza baadhi ya itifaki za mawasiliano ambazo vifaa vya IoT vinaweza kutumia kuunganishwa kwenye wingu, pamoja na aina za data ambavyo vinaweza kutuma au kupokea. Pia utajifunza kwa vitendo jinsi ya kutumia vyote viwili, kwa kuongeza udhibiti kupitia Intaneti kwenye taa yako ya usiku na kuhamishia mantiki ya kudhibiti LED kwenye msimbo wa 'seva' unaoendeshwa ndani ya kifaa.

Katika somo hili tutashughulikia:

* [Itifaki za mawasiliano](#communication-protocols)
* [Usafirishaji wa Telemetry kupitia Foleni ya Ujumbe (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetry](#telemetry)
* [Amri](#commands)

## Itifaki za mawasiliano

Kuna itifaki kadhaa maarufu za mawasiliano ambazo vifaa vya IoT hutumia kuwasiliana na Intaneti. Zilizo maarufu zaidi hutegemea uchapishaji/na kujisajili kwa ujumbe kupitia aina fulani ya broker. Vifaa vya IoT huunganishwa kwenye broker, huchapisha telemetry na kujisajili kupokea amri. Huduma za wingu pia huunganishwa kwenye broker na kujisajili kupokea ujumbe wote wa telemetry, na kuchapisha amri kwa vifaa mahususi au makundi ya vifaa.

![Vifaa vya IoT huunganishwa kwenye broker, huchapisha telemetry na kujisajili kupokea amri. Huduma za wingu huunganishwa kwenye broker, hujisajili kupokea telemetry yote na kutuma amri kwa vifaa mahususi.](../../../../../translated_images/sw/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT ndiyo itifaki maarufu zaidi ya mawasiliano kwa vifaa vya IoT, na imefafanuliwa katika somo hili. Itifaki nyingine ni pamoja na AMQP na HTTP/HTTPS.

## Usafirishaji wa Telemetry kupitia Foleni ya Ujumbe (MQTT)

[MQTT](http://mqtt.org) ni itifaki nyepesi ya ujumbe iliyo wazi inayoweza kutuma ujumbe kati ya vifaa. Iliundwa mwaka wa 1999 kwa ajili ya kufuatilia mabomba ya mafuta, kabla ya IBM kuichapisha kama kiwango huria miaka 15 baadaye.

MQTT ina broker mmoja na wateja wengi. Wateja wote huunganishwa kwenye broker, nayo broker huelekeza ujumbe kwa wateja husika. Ujumbe huelekezwa kwa kutumia mada zenye majina, badala ya kutumwa moja kwa moja kwa mteja mmoja mmoja. Mteja anaweza kuchapisha ujumbe kwenye mada, na wateja wowote waliojisajili kwenye mada hiyo watapokea ujumbe huo.

![Kifaa cha IoT kinachochapisha telemetry kwenye mada ya /telemetry, na huduma ya wingu inayojisajili kwenye mada hiyo](../../../../../translated_images/sw/mqtt.cbf7f21d9adc3e17.webp)

✅ Fanya utafiti. Ikiwa una vifaa vingi vya IoT, unawezaje kuhakikisha kwamba broker yako ya MQTT inaweza kushughulikia ujumbe wote?

### Unganisha kifaa chako cha IoT kwenye MQTT

Hatua ya kwanza ya kuongeza udhibiti wa taa yako ya usiku kupitia Intaneti ni kuiunganisha kwenye broker ya MQTT.

#### Kazi

Unganisha kifaa chako kwenye broker ya MQTT.

Katika sehemu hii ya somo, utaunganisha taa yako ya usiku ya IoT kwenye Intaneti ili iweze kudhibitiwa ukiwa mbali. Baadaye katika somo hili, kifaa chako cha IoT kitatuma ujumbe wa telemetry kupitia MQTT kwa broker ya MQTT ya umma ukiwa na kiwango cha mwanga, ambapo utapokelewa na msimbo fulani wa seva utakaoandika. Msimbo huu utakagua kiwango cha mwanga na kutuma ujumbe wa amri kurudi kwenye kifaa, ukikiagiza kuwasha au kuzima LED.

Matumizi halisi ya mfumo kama huu yanaweza kuwa kukusanya data kutoka kwa vitambuzi vingi vya mwanga kabla ya kuamua kuwasha taa, katika eneo lenye taa nyingi kama vile uwanja wa michezo. Hii inaweza kuzuia taa kuwashwa ikiwa kitambuzi kimoja tu kimefunikwa na mawingu au ndege, huku vitambuzi vingine vikigundua mwanga wa kutosha.

✅ Ni hali gani nyingine zinazohitaji data kutoka kwa vitambuzi vingi kutathminiwa kabla ya kutuma amri?

Badala ya kushughulikia ugumu wa kusanidi broker ya MQTT kama sehemu ya kazi hii, unaweza kutumia seva ya majaribio ya umma inayoendesha [Eclipse Mosquitto](https://www.mosquitto.org), broker ya MQTT ya chanzo huria. Broker hii ya majaribio inapatikana hadharani katika [test.mosquitto.org](https://test.mosquitto.org), na haihitaji akaunti kufunguliwa, jambo linaloifanya kuwa zana bora ya kujaribu wateja na seva za MQTT.

> 💁 Broker hii ya majaribio ni ya umma na haina usalama. Mtu yeyote anaweza kusikiliza unachochapisha, kwa hivyo haipaswi kutumiwa na data yoyote inayopaswa kubaki ya faragha

![Chati ya mtiririko wa kazi inayoonyesha viwango vya mwanga vikisomwa na kukaguliwa, na LED ikidhibitiwa](../../../../../translated_images/sw/assignment-1-internet-flow.3256feab5f052fd2.webp)

Fuata hatua husika hapa chini ili kuunganisha kifaa chako kwenye broker ya MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Kompyuta ya bodi moja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-mqtt.md)

### Kuchunguza MQTT kwa undani zaidi

Mada zinaweza kuwa na ngazi, na wateja wanaweza kujisajili kwenye viwango tofauti vya ngazi hiyo kwa kutumia vibambo vya wildcard. Kwa mfano, unaweza kutuma ujumbe wa telemetry ya halijoto kwenye mada ya `/telemetry/temperature` na ujumbe wa unyevu kwenye mada ya `/telemetry/humidity` kisha kwenye programu yako ya wingu ujisajili kwenye mada ya `/telemetry/*` ili kupokea ujumbe wa telemetry ya halijoto na unyevu.

Ujumbe unaweza kutumwa kwa kiwango cha ubora wa huduma (QoS), ambacho huamua kiwango cha uhakika kwamba ujumbe utapokelewa.

* Mara moja tu - ujumbe hutumwa mara moja tu, na mteja pamoja na broker hawachukui hatua za ziada kuthibitisha uwasilishaji (tuma na usijali).
* Angalau mara moja - mtumaji hutuma ujumbe tena mara nyingi hadi apokee uthibitisho (uwasilishaji uliothibitishwa).
* Mara moja tu kabisa - mtumaji na mpokeaji hufanya mawasiliano ya hatua mbili ili kuhakikisha kwamba nakala moja tu ya ujumbe inapokelewa (uwasilishaji wa uhakika).

✅ Ni hali gani zinaweza kuhitaji ujumbe unaowasilishwa kwa uhakika badala ya ujumbe wa kutuma na kutojali?

Ingawa jina lake ni Usafirishaji wa Ujumbe kupitia Foleni (herufi za mwanzo katika MQTT), kwa kweli haiungi mkono foleni za ujumbe. Hii ina maana kwamba mteja akikatika kisha kuunganishwa tena, hatapokea ujumbe uliotumwa wakati wa kukatika, isipokuwa ujumbe ambao tayari alikuwa ameanza kuuchakata kwa kutumia mchakato wa QoS. Ujumbe unaweza kuwekwa alama ya kuhifadhiwa. Ikiwa imewekwa, broker ya MQTT itahifadhi ujumbe wa mwisho uliotumwa kwenye mada yenye alama hiyo na kuutuma kwa wateja wowote watakaojisajili kwenye mada hiyo baadaye. Kwa njia hii, wateja watapata ujumbe wa hivi karibuni kila wakati.

MQTT pia ina kipengele cha kudumisha muunganisho ambacho hukagua kama muunganisho bado upo wakati kuna vipindi virefu kati ya ujumbe.

> 🦟 [Mosquitto kutoka Eclipse Foundation](https://mosquitto.org) ina broker ya MQTT isiyolipishwa unayoweza kuendesha mwenyewe ili kufanya majaribio ya MQTT, pamoja na broker ya MQTT ya umma unayoweza kutumia kujaribu msimbo wako, inayopatikana katika [test.mosquitto.org](https://test.mosquitto.org).

Miunganisho ya MQTT inaweza kuwa ya umma na wazi, au kusimbwa kwa njia fiche na kulindwa kwa majina ya watumiaji na nywila, au vyeti.

> 💁 MQTT huwasiliana kupitia TCP/IP, itifaki ileile ya msingi ya mtandao inayotumiwa na HTTP, lakini kwenye mlango tofauti. Unaweza pia kutumia MQTT kupitia websockets kuwasiliana na programu za wavuti zinazoendeshwa kwenye kivinjari, au katika hali ambapo ngome au sheria nyingine za mtandao huzuia miunganisho ya kawaida ya MQTT.

## Telemetry

Neno telemetry limetokana na mizizi ya Kigiriki yenye maana ya kupima kwa mbali. Telemetry ni tendo la kukusanya data kutoka kwa vitambuzi na kuituma kwenye wingu.

> 💁 Mojawapo ya vifaa vya kwanza vya telemetry vilibuniwa nchini Ufaransa mwaka wa 1874, na vilituma taarifa za hali ya hewa na kina cha theluji kutoka Mont Blanc hadi Paris kwa wakati halisi. Kilitumia nyaya halisi kwa sababu teknolojia zisizotumia waya hazikuwepo wakati huo.

Hebu tuangalie tena mfano wa kidhibiti mahiri cha halijoto kutoka Somo la 1.

![Kidhibiti cha halijoto kilichounganishwa kwenye Intaneti kinachotumia vitambuzi vingi vya vyumba](../../../../../translated_images/sw/telemetry.21e5d8b97649d2eb.webp)

Kidhibiti cha halijoto kina vitambuzi vya halijoto vya kukusanya telemetry. Huenda kikawa na kitambuzi kimoja cha halijoto kilichojengewa ndani, na kinaweza kuunganishwa na vitambuzi vingi vya nje vya halijoto kupitia itifaki isiyotumia waya kama vile [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Mfano wa data ya telemetry ambayo kingetuma unaweza kuwa:

| Jina | Thamani | Maelezo |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Halijoto iliyopimwa na kitambuzi cha halijoto kilichojengewa ndani ya kidhibiti cha halijoto |
| `livingroom_temperature` | 19°C | Halijoto iliyopimwa na kitambuzi cha mbali cha halijoto kilichopewa jina `livingroom` ili kutambua chumba kilipo |
| `bedroom_temperature` | 21°C | Halijoto iliyopimwa na kitambuzi cha mbali cha halijoto kilichopewa jina `bedroom` ili kutambua chumba kilipo |

Kisha huduma ya wingu inaweza kutumia data hii ya telemetry kufanya maamuzi kuhusu amri za kutuma ili kudhibiti mfumo wa kupasha joto.

### Tuma telemetry kutoka kwenye kifaa chako cha IoT

Hatua inayofuata ya kuongeza udhibiti wa taa yako ya usiku kupitia Intaneti ni kutuma telemetry ya kiwango cha mwanga kwa broker ya MQTT kwenye mada ya telemetry.

#### Kazi - tuma telemetry kutoka kwenye kifaa chako cha IoT

Tuma telemetry ya kiwango cha mwanga kwa broker ya MQTT.

Data hutumwa ikiwa imesimbwa kama JSON — kifupi cha JavaScript Object Notation, kiwango cha kusimba data katika maandishi kwa kutumia jozi za ufunguo/na thamani.

✅ Ikiwa hujawahi kutumia JSON, unaweza kujifunza zaidi kuihusu katika [nyaraka za JSON.org](https://www.json.org/).

Fuata hatua husika hapa chini ili kutuma telemetry kutoka kwenye kifaa chako hadi kwa broker ya MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Kompyuta ya bodi moja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-telemetry.md)

### Pokea telemetry kutoka kwa broker ya MQTT

Hakuna maana ya kutuma telemetry ikiwa hakuna kitu upande wa pili kinachosikiliza. Telemetry ya kiwango cha mwanga inahitaji msikilizaji ili kuchakata data. Msimbo huu wa 'seva' ni aina ya msimbo utakaopeleka kwenye huduma ya wingu kama sehemu ya programu kubwa ya IoT, lakini hapa utaendesha msimbo huu ndani ya kompyuta yako (au kwenye Pi yako ikiwa unaandika msimbo moja kwa moja humo). Msimbo wa seva unajumuisha programu ya Python inayosikiliza ujumbe wa telemetry ya viwango vya mwanga kupitia MQTT. Baadaye katika somo hili utaifanya ijibu kwa ujumbe wa amri wenye maagizo ya kuwasha au kuzima LED.

✅ Fanya utafiti: Nini hutokea kwa ujumbe wa MQTT ikiwa hakuna msikilizaji?

#### Sakinisha Python na VS Code

Ikiwa Python na VS Code hazijasakinishwa ndani ya kompyuta yako, utahitaji kusakinisha vyote viwili ili kuandika msimbo wa seva. Ikiwa unatumia kifaa pepe cha IoT, au unafanya kazi kwenye Raspberry Pi yako, unaweza kuruka hatua hii kwa sababu vinapaswa kuwa tayari vimesakinishwa na kusanidiwa.

##### Kazi - sakinisha Python na VS Code

Sakinisha Python na VS Code.

1. Sakinisha Python. Rejelea [ukurasa wa kupakua Python](https://www.python.org/downloads/) kwa maelekezo ya kusakinisha toleo jipya zaidi la Python.

1. Sakinisha Visual Studio Code (VS Code). Hiki ndicho kihariri utakachotumia kuandika msimbo wa kifaa chako pepe kwa Python. Rejelea [nyaraka za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) kwa maelekezo ya kusakinisha VS Code.

    > 💁 Unaweza kutumia IDE au kihariri chochote cha Python kwa masomo haya ikiwa una zana unayoipendelea, lakini maelekezo ya masomo yatatokana na matumizi ya VS Code.

1. Sakinisha kiendelezi cha VS Code cha Pylance. Hiki ni kiendelezi cha VS Code kinachotoa usaidizi wa lugha ya Python. Rejelea [nyaraka za kiendelezi cha Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) kwa maelekezo ya kusakinisha kiendelezi hiki kwenye VS Code.

#### Sanidi mazingira pepe ya Python

Mojawapo ya vipengele muhimu vya Python ni uwezo wa kusakinisha [vifurushi vya pip](https://pypi.org) — hivi ni vifurushi vya msimbo vilivyoandikwa na watu wengine na kuchapishwa kwenye Intaneti. Unaweza kusakinisha kifurushi cha pip kwenye kompyuta yako kwa amri moja, kisha ukitumie kifurushi hicho kwenye msimbo wako. Utatumia pip kusakinisha kifurushi cha kuwasiliana kupitia MQTT.

Kwa chaguomsingi, unapoweka kifurushi, kinapatikana kila mahali kwenye kompyuta yako, na hii inaweza kusababisha matatizo ya matoleo ya vifurushi—kwa mfano, programu moja inaweza kutegemea toleo fulani la kifurushi ambalo linaharibika unapoweka toleo jipya kwa ajili ya programu nyingine. Ili kukabiliana na tatizo hili, unaweza kutumia [mazingira pepe ya Python](https://docs.python.org/3/library/venv.html), ambayo kimsingi ni nakala ya Python katika folda maalum; unapoweka vifurushi vya pip, huwekwa kwenye folda hiyo pekee.

##### Kazi - sanidi mazingira pepe ya Python

Sanidi mazingira pepe ya Python na uweke vifurushi vya MQTT vya pip.

1. Kutoka kwenye terminal au mstari wa amri, endesha yafuatayo katika eneo lolote unalopenda ili kuunda na kuingia kwenye saraka mpya:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Sasa endesha yafuatayo ili kuunda mazingira pepe ndani ya folda ya `.venv` folda

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Unahitaji kuita waziwazi `python3` ili kuunda mazingira pepe, ikiwa tu una Python 2 iliyosakinishwa pamoja na Python 3 (toleo jipya zaidi). Ikiwa umesakinisha Python2, kuita `python` kutatumia Python 2 badala ya Python 3

1. Washa mazingira pepe:

    * Kwenye Windows:
        * Ikiwa unatumia Command Prompt, au Command Prompt kupitia Windows Terminal, endesha:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ikiwa unatumia PowerShell, endesha:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Kwenye macOS au Linux, endesha:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Amri hizi zinapaswa kuendeshwa ukiwa katika eneo lilelile uliloendeshea amri ya kuunda mazingira pepe. Hutahitaji kamwe kuingia kwenye folda ya `.venv` ; unapaswa kuendesha amri ya kuwasha na amri zozote za kusakinisha vifurushi au kuendesha msimbo kutoka kwenye folda uliyokuwa nayo ulipounda mazingira pepe.

1. Mara tu mazingira pepe yanapowashwa, amri ya kawaida ya `python` itaendesha toleo la Python lililotumika kuunda mazingira pepe. Endesha yafuatayo ili kupata toleo:

    ```sh
    python --version
    ```

    Matokeo yatakuwa sawa na yafuatayo:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Tumia toleo la Python ambalo bado linaungwa mkono. Paho-MQTT 2 inahitaji Python 3.7 au toleo jipya zaidi. Ikiwa Python yako ni ya zamani sana, sakinisha toleo linaloungwa mkono na uunde upya mazingira haya pepe.

1. Endesha amri zifuatazo ili kusakinisha kifurushi cha pip cha [Paho-MQTT](https://pypi.org/project/paho-mqtt/), maktaba maarufu ya MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Kifurushi hiki cha pip kitasakinishwa tu katika mazingira pepe, na hakitapatikana nje yake.

#### Andika msimbo wa seva

Sasa msimbo wa seva unaweza kuandikwa kwa Python.

##### Kazi - andika msimbo wa seva

Andika msimbo wa seva.

1. Kutoka kwenye terminal au mstari wa amri, endesha yafuatayo ndani ya mazingira pepe ili kuunda faili ya Python inayoitwa `app.py`:

    * Tumia yafuatayo kwenye Windows:

        ```cmd
        type nul > app.py
        ```

    * Kwenye macOS au Linux, endesha:

        ```cmd
        touch app.py
        ```

1. Fungua folda ya sasa katika VS Code:

    ```sh
    code .
    ```

1. VS Code itakapozinduliwa, itawasha mazingira pepe ya Python. Hili litaonyeshwa kwenye upau wa hali wa chini:

    ![VS Code ikionyesha mazingira pepe yaliyochaguliwa](../../../../../translated_images/sw/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ikiwa Terminal ya VS Code tayari inaendeshwa wakati VS Code inapoanza, haitakuwa imewashwa mazingira pepe. Jambo rahisi zaidi ni kuzima terminal kwa kutumia kitufe cha **Zima mfano wa terminal unaotumika** :

    ![Kitufe cha VS Code cha kuzima mfano wa terminal unaotumika](../../../../../translated_images/sw/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Fungua Terminal mpya ya VS Code kwa kuchagua *Terminal -> Terminal Mpya, au kubonyeza `` CTRL+` ``. Terminal mpya itapakia mazingira pepe, na amri ya kuiwasha itaonekana ndani ya terminal. Jina la mazingira pepe (`.venv`) pia litaonekana kwenye kidokezo cha amri:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Fungua faili ya `app.py` kutoka kwenye kichunguzi cha VS Code na uongeze msimbo ufuatao:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Badilisha `<ID>` kwenye mstari wa 6 kwa kitambulisho cha kipekee ulichotumia ulipounda msimbo wa kifaa chako.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Kutoka kwenye terminal ya VS Code, endesha yafuatayo ili kuendesha programu yako ya Python:

    ```sh
    python app.py
    ```

    Programu itaanza kusikiliza ujumbe kutoka kwenye kifaa cha IoT.

1. Hakikisha kifaa chako kinaendesha na kutuma ujumbe wa telemetry. Rekebisha viwango vya mwanga vinavyotambuliwa na kifaa chako halisi au pepe. Ujumbe unaopokewa utaandikwa kwenye terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Faili ya app.py katika mazingira pepe ya nightlight lazima iwe inaendeshwa ili faili ya app.py katika mazingira pepe ya nightlight-server ipokee ujumbe unaotumwa.

> 💁 Unaweza kupata msimbo huu katika folda ya [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Telemetry inapaswa kutumwa mara ngapi?

Jambo moja muhimu la kuzingatia kuhusu telemetry ni kupima na kutuma data mara ngapi. Jibu ni kwamba inategemea. Ukipima mara nyingi, unaweza kujibu mabadiliko ya vipimo haraka zaidi, lakini utatumia nguvu na kipimo data zaidi, utazalisha data nyingi zaidi na utahitaji rasilimali zaidi za wingu kuichakata. Unahitaji kupima mara nyingi vya kutosha, lakini si kupita kiasi.

Kwa kidhibiti cha halijoto, kupima kila baada ya dakika chache huenda kukatosha kabisa kwa sababu halijoto haibadiliki mara nyingi. Ukipima mara moja tu kwa siku, unaweza kuishia kupasha nyumba yako joto kulingana na halijoto za usiku wakati wa mchana wenye jua kali; ilhali ukipima kila sekunde, utakuwa na maelfu ya vipimo vya halijoto vilivyorudiwa bila sababu, vitakavyotumia kasi ya Intaneti na kipimo data cha watumiaji (jambo linaloweza kuwa tatizo kwa watu wenye vifurushi vya kipimo data chenye kikomo), kutumia nguvu zaidi—jambo linaloweza kuwa tatizo kwa vifaa vinavyotumia betri kama vihisi vya mbali—na kuongeza gharama za rasilimali za kompyuta za wingu za watoa huduma zinazotumika kuchakata na kuhifadhi data hiyo.

Ikiwa unafuatilia data kuhusu mashine katika kiwanda ambayo ikiharibika inaweza kusababisha uharibifu mkubwa na upotevu wa mapato wa mamilioni ya dola, basi huenda ikahitajika kupima mara kadhaa kwa sekunde. Ni bora kupoteza kipimo data kuliko kukosa telemetry inayoonyesha kuwa mashine inahitaji kusimamishwa na kurekebishwa kabla haijaharibika.

> 💁 Katika hali hii, unaweza kufikiria kutumia kifaa cha ukingoni kuchakata telemetry kwanza ili kupunguza utegemezi wa Intaneti.

### Kupotea kwa muunganisho

Miunganisho ya Intaneti inaweza kuwa isiyotegemeka, na kukatika hutokea mara nyingi. Kifaa cha IoT kinapaswa kufanya nini katika hali hizi—kipoteze data, au kihifadhi hadi muunganisho urejeshwe? Tena, jibu linategemea hali.

Kwa kidhibiti cha halijoto, huenda data inaweza kupotezwa mara tu kipimo kipya cha halijoto kinapochukuliwa. Mfumo wa kupasha joto haujali kwamba dakika 20 zilizopita halijoto ilikuwa 20.5°C ikiwa sasa ni 19°C; ni halijoto ya sasa inayoamua kama kipasha joto kiwashwe au kizimwe.

Kwa mashine, huenda ukataka kuhifadhi data, hasa ikiwa inatumika kutafuta mielekeo. Kuna modeli za ujifunzaji wa mashine zinazoweza kutambua hali zisizo za kawaida katika mitiririko ya data kwa kuchunguza data kutoka kipindi maalum cha muda (kama vile saa iliyopita) na kubaini data zisizo za kawaida. Hili hutumika mara nyingi kwa matengenezo ya ubashiri, yaani kutafuta dalili zinazoonyesha kuwa kitu kinaweza kuharibika hivi karibuni ili uweze kukitengeneza au kukibadilisha kabla ya hilo kutokea. Huenda ukataka kila kipande cha telemetry ya mashine kitumwe ili kichakatwe na kutambua hali zisizo za kawaida; kwa hiyo, kifaa cha IoT kinapoweza kuunganishwa tena, kitatuma telemetry yote iliyozalishwa wakati wa kukatika kwa Intaneti.

Wabunifu wa vifaa vya IoT wanapaswa pia kuzingatia kama kifaa cha IoT kinaweza kutumika wakati wa kukatika kwa Intaneti au kupotea kwa mawimbi kunakosababishwa na mahali kilipo. Kidhibiti mahiri cha halijoto kinapaswa kuwa na uwezo wa kufanya maamuzi machache ya kudhibiti upashaji joto ikiwa hakiwezi kutuma telemetry kwenye wingu kwa sababu ya kukatika kwa muunganisho.

[![Ferrari hii ilifanywa isifanye kazi kwa sababu mtu alijaribu kuisasisha chini ya ardhi, mahali pasipo na mawimbi ya simu](../../../../../translated_images/sw/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Ili MQTT ishughulikie kupotea kwa muunganisho, msimbo wa kifaa na wa seva utahitaji kuhakikisha uwasilishaji wa ujumbe ikiwa inahitajika; kwa mfano, kwa kuhitaji ujumbe wote unaotumwa ujibiwe kwa ujumbe wa ziada kwenye mada ya majibu, na usipopata majibu ujumbe huo uwekwe kwenye foleni wewe mwenyewe ili utumwe tena baadaye.

## Amri

Amri ni ujumbe unaotumwa na wingu kwa kifaa, ukikiagiza kifanye jambo fulani. Mara nyingi hili huhusisha kukitoa aina fulani ya matokeo kupitia kitendaji, lakini linaweza kuwa agizo kwa kifaa chenyewe, kama vile kuanzisha upya au kukusanya telemetry ya ziada na kuituma kama jibu la amri.

![Kidhibiti cha halijoto kilichounganishwa kwenye Intaneti kikipokea amri ya kuwasha kipasha joto](../../../../../translated_images/sw/commands.d6c06bbbb3a02cce.webp)

Kidhibiti cha halijoto kinaweza kupokea amri kutoka kwenye wingu ya kuwasha kipasha joto. Huduma ya wingu ikiangalia data ya telemetry kutoka kwa vihisi vyote na kuamua kuwa kipasha joto kinapaswa kuwashwa, hutuma amri husika.

### Tuma amri kwa dalali wa MQTT

Hatua inayofuata kwa taa yetu ya usiku inayodhibitiwa kupitia Intaneti ni kuifanya msimbo wa seva utume amri kwa kifaa cha IoT ili kudhibiti taa kulingana na viwango vya mwanga inavyotambua.

1. Fungua msimbo wa seva katika VS Code

1. Ongeza mstari ufuatao baada ya tamko la `client_telemetry_topic` ili kufafanua mada ambayo amri zitatumwa kwake:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Ongeza msimbo ufuatao mwishoni mwa `handle_telemetry` kitendakazi:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Hii hutuma ujumbe wa JSON kwenye mada ya amri ukiwa na thamani ya `led_on` iliyowekwa kuwa true au false kutegemea kama mwanga uko chini ya 300 au la. Ikiwa mwanga uko chini ya 300, true hutumwa ili kuiagiza kifaa kuwasha LED.

1. Endesha msimbo kama hapo awali

1. Rekebisha viwango vya mwanga vinavyotambuliwa na kifaa chako halisi au pepe. Ujumbe unaopokewa na amri zinazotumwa zitaandikwa kwenye terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetry na amri zinatumwa kwenye mada moja moja. Hii inamaanisha kuwa telemetry kutoka kwa vifaa vingi itaonekana kwenye mada ileile ya telemetry, na amri kwa vifaa vingi zitaonekana kwenye mada ileile ya amri. Ikiwa ungependa kutuma amri kwa kifaa mahususi, unaweza kutumia mada nyingi zenye majina yanayotumia kitambulisho cha kipekee cha kifaa, kama vile `/commands/device1`, `/commands/device2`. Kwa njia hiyo, kifaa kinaweza kusikiliza ujumbe unaolengwa kwa kifaa hicho pekee.

> 💁 Unaweza kupata msimbo huu katika folda ya [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Shughulikia amri kwenye kifaa cha IoT

Sasa kwa kuwa amri zinatumwa kutoka kwenye seva, unaweza kuongeza msimbo kwenye kifaa cha IoT ili kuzishughulikia na kudhibiti LED.

Fuata hatua husika hapa chini ili kusikiliza amri kutoka kwa dalali wa MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Kompyuta yenye ubao mmoja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-commands.md)

Mara msimbo huu unapoandikwa na kuendeshwa, jaribu kubadilisha viwango vya mwanga. Tazama matokeo kutoka kwenye seva na kifaa, na uangalie LED unapobadilisha viwango vya mwanga.

### Kupotea kwa muunganisho

Huduma ya wingu inapaswa kufanya nini ikiwa inahitaji kutuma amri kwa kifaa cha IoT ambacho hakiko mtandaoni? Tena, jibu linategemea hali.

Ikiwa amri ya hivi karibuni inachukua nafasi ya amri ya awali, basi huenda amri za awali zinaweza kupuuzwa. Huduma ya wingu ikituma amri ya kuwasha kipasha joto, kisha ikatuma amri ya kukizima, amri ya kukiwasha inaweza kupuuzwa na isitumwe tena.

Ikiwa amri zinahitaji kuchakatwa kwa mfuatano, kama vile kuinua mkono wa roboti kisha kufunga kishikio, zinahitaji kutumwa kwa mpangilio mara tu muunganisho utakaporejeshwa.

✅ Kifaa au msimbo wa seva unawezaje kuhakikisha kuwa amri zinatumwa na kushughulikiwa kwa mpangilio kupitia MQTT kila mara, inapohitajika?

---

## 🚀 Changamoto

Changamoto katika masomo matatu yaliyopita ilikuwa kuorodhesha vifaa vingi vya IoT uwezavyo vinavyopatikana nyumbani, shuleni au kazini kwako, na kubaini kama vimejengwa kwa kutumia vidhibiti vidogo, kompyuta zenye ubao mmoja, au mchanganyiko wa vyote viwili; kisha ufikirie vihisi na vitendaji vinavyotumia.

Kwa vifaa hivi, fikiria ni ujumbe gani vinaweza kuwa vinatuma au kupokea. Vinatuma telemetry gani? Ni ujumbe au amri gani vinaweza kupokea? Unadhani viko salama?

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Mapitio na kujisomea

Soma zaidi kuhusu MQTT kwenye [ukurasa wa MQTT wa Wikipedia](https://wikipedia.org/wiki/MQTT).

Jaribu kuendesha wakala wa MQTT wewe mwenyewe kwa kutumia [Mosquitto](https://www.mosquitto.org) na uunganishe kifaa chako cha IoT na msimbo wa seva yako kwake.

> 💁 Kidokezo - kwa chaguomsingi, Mosquitto hairuhusu miunganisho isiyojulikana (yaani kuunganisha bila jina la mtumiaji na nenosiri), na hairuhusu miunganisho kutoka nje ya kompyuta inakoendeshwa.
> Unaweza kurekebisha hili kwa kutumia [`mosquitto.conf` faili ya usanidi](https://www.mosquitto.org/man/mosquitto-conf-5.html) yenye yafuatayo:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Kazi ya kufanya

[Linganisha MQTT na itifaki nyingine za mawasiliano, ukibainisha tofauti zake](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->