# Unganisha kifaa chako kwenye Intaneti

![Muhtasari wa somo hili kwa michoro](../../../../../translated_images/sw/lesson-4.7344e074ea68fa54.webp)

> Michoro ya somo imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Somo hili lilifundishwa kama sehemu ya mfululizo wa [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) wa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Somo lilifundishwa katika video 2 — somo la saa 1 na kipindi cha saa 1 cha maswali na majibu, kilichochunguza kwa undani zaidi sehemu za somo na kujibu maswali.

[![Somo la 4: Unganisha kifaa chako kwenye Intaneti](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Somo la 4: Unganisha kifaa chako kwenye Intaneti - kipindi cha maswali na majibu](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Bofya picha zilizo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Utangulizi

Herufi **I** katika IoT humaanisha **Intaneti** — muunganisho wa wingu na huduma zinazowezesha vipengele vingi vya vifaa vya IoT, kuanzia kukusanya vipimo kutoka kwa vitambuzi vilivyounganishwa kwenye kifaa hadi kutuma ujumbe wa kudhibiti viendeshaji. Vifaa vya IoT kwa kawaida huunganishwa na huduma moja ya wingu ya IoT kwa kutumia itifaki sanifu ya mawasiliano, na huduma hiyo huunganishwa na sehemu nyingine za programu yako ya IoT, kuanzia huduma za AI za kufanya maamuzi bora kuhusu data yako hadi programu za wavuti za kudhibiti au kuripoti.

> 🎓 Data inayokusanywa kutoka kwa vitambuzi na kutumwa kwenye wingu huitwa telemetry.

Vifaa vya IoT vinaweza kupokea ujumbe kutoka kwenye wingu. Mara nyingi ujumbe huwa na amri — yaani, maagizo ya kutekeleza kitendo ndani ya kifaa (kama vile kuwasha upya au kusasisha firmware)au kwa kutumia kiendeshi (kama vile kuwasha taa).

Somo hili linatambulisha baadhi ya itifaki za mawasiliano ambazo vifaa vya IoT vinaweza kutumia kuunganishwa na wingu, pamoja na aina za data vinazoweza kutuma au kupokea. Pia utazifanyia mazoezi, kwa kuongeza udhibiti wa Intaneti kwenye taa yako ya usiku na kuhamishia mantiki ya kudhibiti LED kwenye msimbo wa 'seva' unaoendeshwa ndani ya kifaa.

Katika somo hili tutashughulikia:

* [Itifaki za mawasiliano](#communication-protocols)
* [Usafirishaji wa Ujumbe wa Foleni na Telemetry (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetry](#telemetry)
* [Amri](#commands)

## Itifaki za mawasiliano

Kuna itifaki kadhaa maarufu za mawasiliano zinazotumiwa na vifaa vya IoT kuwasiliana na Intaneti. Maarufu zaidi zinategemea ujumbe wa uchapishaji/na ufuatiliaji kupitia aina fulani ya broker. Vifaa vya IoT huunganishwa na broker, huchapisha telemetry na kujisajili kupokea amri. Huduma za wingu pia huunganishwa na broker, hujisajili kupokea ujumbe wote wa telemetry na kuchapisha amri kwa vifaa mahususi au vikundi vya vifaa.

![Vifaa vya IoT huunganishwa na broker, huchapisha telemetry na kujisajili kupokea amri. Huduma za wingu huunganishwa na broker, hujisajili kupokea telemetry yote na kutuma amri kwa vifaa mahususi.](../../../../../translated_images/sw/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT ndiyo itifaki maarufu zaidi ya mawasiliano kwa vifaa vya IoT na imefafanuliwa katika somo hili. Itifaki nyingine ni pamoja na AMQP na HTTP/HTTPS.

## Usafirishaji wa Ujumbe wa Foleni na Telemetry (MQTT)

[MQTT](http://mqtt.org) ni itifaki ya ujumbe nyepesi na iliyo wazi inayoweza kutuma ujumbe kati ya vifaa. Iliundwa mwaka wa 1999 kwa ajili ya kufuatilia mabomba ya mafuta, kabla ya IBM kuichapisha kama kiwango wazi miaka 15 baadaye.

MQTT ina broker mmoja na wateja wengi. Wateja wote huunganishwa na broker, naye broker huelekeza ujumbe kwa wateja husika. Ujumbe huelekezwa kwa kutumia mada zenye majina, badala ya kutumwa moja kwa moja kwa mteja binafsi. Mteja anaweza kuchapisha ujumbe kwenye mada, na wateja wote waliojisajili kwenye mada hiyo watapokea ujumbe huo.

![Kifaa cha IoT kinachochapisha telemetry kwenye /mada ya telemetry, na huduma ya wingu inayojisajili kwenye mada hiyo](../../../../../translated_images/sw/mqtt.cbf7f21d9adc3e17.webp)

✅ Fanya utafiti. Ikiwa una vifaa vingi vya IoT, unawezaje kuhakikisha kuwa broker yako ya MQTT inaweza kushughulikia ujumbe wote?

### Unganisha kifaa chako cha IoT kwenye MQTT

Hatua ya kwanza ya kuongeza udhibiti wa Intaneti kwenye taa yako ya usiku ni kuiunganisha na broker ya MQTT.

#### Kazi

Unganisha kifaa chako na broker ya MQTT.

Katika sehemu hii ya somo, utaunganisha taa yako ya usiku ya IoT kwenye Intaneti ili iweze kudhibitiwa kwa mbali. Baadaye katika somo hili, kifaa chako cha IoT kitatuma ujumbe wa telemetry kupitia MQTT kwa broker ya umma ya MQTT ukiwa na kiwango cha mwanga. Msimbo fulani wa seva utapokea ujumbe huo, nao utaandika. Msimbo huu utakagua kiwango cha mwanga na kutuma ujumbe wa amri kurudi kwenye kifaa, ukiagiza kuwasha au kuzima LED.

Matumizi ya mpangilio kama huu katika ulimwengu halisi yanaweza kuwa kukusanya data kutoka kwa vitambuzi vingi vya mwanga kabla ya kuamua kuwasha taa, katika eneo lenye taa nyingi kama vile uwanja wa michezo. Hii inaweza kuzuia taa kuwashwa ikiwa kitambuzi kimoja tu kimefunikwa na mawingu au ndege, huku vitambuzi vingine vikigundua mwanga wa kutosha.

✅ Ni hali gani nyingine zinazoweza kuhitaji data kutoka kwa vitambuzi vingi kutathminiwa kabla ya kutuma amri?

Badala ya kushughulikia ugumu wa kusanidi broker ya MQTT kama sehemu ya kazi hii, unaweza kutumia seva ya majaribio ya umma inayoendeshwa na [Eclipse Mosquitto](https://www.mosquitto.org), broker ya MQTT ya chanzo huria. Broker hii ya majaribio inapatikana kwa umma kwenye [test.mosquitto.org](https://test.mosquitto.org), na haihitaji kufungua akaunti, hivyo ni zana nzuri ya kujaribu wateja na seva za MQTT.

> 💁 Broker hii ya majaribio ni ya umma na haina usalama. Mtu yeyote anaweza kusikiliza unachochapisha, kwa hivyo usiitumie kutuma data yoyote inayopaswa kuwa ya faragha

![Chati ya mtiririko wa kazi inayoonyesha viwango vya mwanga vikisomwa na kukaguliwa, na LED ikidhibitiwa](../../../../../translated_images/sw/assignment-1-internet-flow.3256feab5f052fd2.webp)

Fuata hatua husika hapa chini ili kuunganisha kifaa chako na broker ya MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-mqtt.md)

### Kuchunguza MQTT kwa undani zaidi

Mada zinaweza kuwa na ngazi, na wateja wanaweza kujisajili kwenye viwango tofauti vya ngazi hiyo kwa kutumia vibambo vya wildcard. Kwa mfano, unaweza kutuma ujumbe wa telemetry ya halijoto kwenye `/telemetry/temperature` mada na ujumbe wa unyevunyevu kwenye `/telemetry/humidity` mada, kisha katika programu yako ya wingu ujisajili kwenye `/telemetry/*` mada ili kupokea ujumbe wa telemetry ya halijoto na unyevunyevu.

Ujumbe unaweza kutumwa kwa kiwango cha ubora wa huduma (QoS), kinachoamua uhakikisho wa kupokelewa kwa ujumbe.

* Mara moja tu au pungufu — ujumbe hutumwa mara moja tu, na mteja pamoja na broker hawachukui hatua nyingine za kuthibitisha kuwasilishwa kwake (tuma na usijali).
* Angalau mara moja — mtumaji hujaribu kutuma ujumbe tena mara nyingi hadi apokee uthibitisho (uwasilishaji uliothibitishwa).
* Mara moja tu hasa — mtumaji na mpokeaji hushiriki katika mawasiliano ya hatua mbili ili kuhakikisha kuwa nakala moja tu ya ujumbe inapokelewa (uwasilishaji wa uhakika).

✅ Ni hali gani zinazoweza kuhitaji ujumbe wa uwasilishaji wa uhakika badala ya ujumbe wa tuma na usijali?

Ingawa jina lake ni Usafirishaji wa Ujumbe wa Foleni (maneno ya mwanzo katika MQTT), kwa kweli haiungi mkono foleni za ujumbe. Hii inamaanisha kwamba mteja akikatika kisha akaunganisha tena, hatapokea ujumbe uliotumwa wakati wa kukatika, isipokuwa ujumbe ambao tayari alikuwa ameanza kuuchakata kwa kutumia mchakato wa QoS. Ujumbe unaweza kuwekewa bendera ya kuhifadhiwa. Bendera hii ikiwekwa, broker ya MQTT itahifadhi ujumbe wa mwisho uliotumwa kwenye mada hiyo ukiwa na bendera hii, na kuutuma kwa wateja wowote watakaojisajili kwenye mada hiyo baadaye. Kwa njia hii, wateja watapata ujumbe wa hivi karibuni kila wakati.

MQTT pia ina kipengele cha kudumisha muunganisho, kinachokagua ikiwa muunganisho bado upo wakati kuna vipindi virefu kati ya ujumbe.

> 🦟 [Mosquitto kutoka Eclipse Foundation](https://mosquitto.org) ina broker ya MQTT ya bure unayoweza kujiendeshea mwenyewe ili kufanya majaribio ya MQTT, pamoja na broker ya umma ya MQTT unayoweza kutumia kujaribu msimbo wako, inayopatikana kwenye [test.mosquitto.org](https://test.mosquitto.org).

Miunganisho ya MQTT inaweza kuwa ya umma na wazi, au kusimbwa na kulindwa kwa kutumia majina ya watumiaji na nywila, au vyeti.

> 💁 MQTT huwasiliana kupitia TCP/IP, itifaki ileile ya msingi ya mtandao inayotumiwa na HTTP, lakini kwenye mlango tofauti. Unaweza pia kutumia MQTT kupitia websockets kuwasiliana na programu za wavuti zinazoendeshwa kwenye kivinjari, au katika hali ambazo ngome au sheria nyingine za mtandao huzuia miunganisho ya kawaida ya MQTT.

## Telemetry

Neno telemetry limetokana na mizizi ya Kigiriki inayomaanisha kupima kwa mbali. Telemetry ni kitendo cha kukusanya data kutoka kwa vitambuzi na kuituma kwenye wingu.

> 💁 Kifaa kimoja cha kwanza kabisa cha telemetry kilibuniwa nchini Ufaransa mwaka wa 1874 na kutuma taarifa za hali ya hewa na kina cha theluji kwa wakati halisi kutoka Mont Blanc hadi Paris. Kilitumia nyaya halisi kwa kuwa teknolojia za pasiwaya hazikuwepo wakati huo.

Turejee kwenye mfano wa kidhibiti-thermostati mahiri kutoka Somo la 1.

![Kidhibiti-thermostati kilichounganishwa na Intaneti kinachotumia vitambuzi vingi vya vyumba](../../../../../translated_images/sw/telemetry.21e5d8b97649d2eb.webp)

Kidhibiti-thermostati kina vitambuzi vya halijoto vya kukusanya telemetry. Huenda kikawa na kitambuzi kimoja cha halijoto kilichojengewa ndani, na kinaweza kuunganishwa na vitambuzi vingi vya nje vya halijoto kupitia itifaki pasiwaya kama vile [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Mfano wa data ya telemetry ambacho kingetuma unaweza kuwa:

| Jina | Thamani | Maelezo |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Halijoto iliyopimwa na kitambuzi cha halijoto kilichojengewa ndani ya kidhibiti-thermostati |
| `livingroom_temperature` | 19°C | Halijoto iliyopimwa na kitambuzi cha halijoto cha mbali kilichopewa jina `livingroom` ili kutambua chumba kilipo |
| `bedroom_temperature` | 21°C | Halijoto iliyopimwa na kitambuzi cha halijoto cha mbali kilichopewa jina `bedroom` ili kutambua chumba kilipo |

Kisha huduma ya wingu inaweza kutumia data hii ya telemetry kufanya maamuzi kuhusu amri za kutuma ili kudhibiti mfumo wa kupasha joto.

### Tuma telemetry kutoka kwenye kifaa chako cha IoT

Hatua inayofuata ya kuongeza udhibiti wa Intaneti kwenye taa yako ya usiku ni kutuma telemetry ya kiwango cha mwanga kwenye broker ya MQTT kupitia mada ya telemetry.

#### Kazi - tuma telemetry kutoka kwenye kifaa chako cha IoT

Tuma telemetry ya kiwango cha mwanga kwenye broker ya MQTT.

Data hutumwa ikiwa imesimbwa kama JSON — kifupi cha JavaScript Object Notation, kiwango cha kusimba data katika maandishi kwa kutumia jozi za/funguo na thamani.

✅ Ikiwa hujawahi kutumia JSON, unaweza kujifunza zaidi kuihusu kwenye [nyaraka za JSON.org](https://www.json.org/).

Fuata hatua husika hapa chini ili kutuma telemetry kutoka kwenye kifaa chako hadi kwa broker ya MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-telemetry.md)

### Pokea telemetry kutoka kwa broker ya MQTT

Hakuna maana ya kutuma telemetry ikiwa hakuna mtu upande mwingine wa kuisikiliza. Data ya telemetry ya kiwango cha mwanga inahitaji msikilizaji ili kuichakata. Msimbo huu wa 'seva' ni aina ya msimbo utakaopeleka kwenye huduma ya wingu kama sehemu ya programu kubwa ya IoT, lakini hapa utauendesha ndani ya kompyuta yako (au kwenye Pi yako ikiwa unaandika msimbo moja kwa moja humo). Msimbo wa seva ni programu ya Python inayosikiliza ujumbe wa telemetry wenye viwango vya mwanga kupitia MQTT. Baadaye katika somo hili utaifanya ijibu kwa ujumbe wa amri wenye maagizo ya kuwasha au kuzima LED.

✅ Fanya utafiti: Nini hutokea kwa ujumbe wa MQTT ikiwa hakuna msikilizaji?

#### Sakinisha Python na VS Code

Ikiwa Python na VS Code hazijasakinishwa kwenye kompyuta yako, utahitaji kusakinisha vyote ili kuandika msimbo wa seva. Ikiwa unatumia kifaa pepe cha IoT au unafanya kazi kwenye Raspberry Pi yako, unaweza kuruka hatua hii kwa kuwa vinapaswa kuwa tayari vimesakinishwa na kusanidiwa.

##### Kazi - sakinisha Python na VS Code

Sakinisha Python na VS Code.

1. Sakinisha Python. Tazama [ukurasa wa upakuaji wa Python](https://www.python.org/downloads/) kwa maelekezo ya kusakinisha toleo jipya zaidi la Python.

1. Sakinisha Visual Studio Code (VS Code). Hiki ndicho kihariri utakachotumia kuandika msimbo wa kifaa chako pepe kwa Python. Tazama [nyaraka za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) kwa maelekezo ya kusakinisha VS Code.

    > 💁 Unaweza kutumia IDE au kihariri chochote cha Python kwa masomo haya ikiwa una zana unayoipendelea, lakini maelekezo ya masomo haya yanategemea matumizi ya VS Code.

1. Sakinisha kiendelezi cha Pylance cha VS Code. Hiki ni kiendelezi cha VS Code kinachotoa usaidizi wa lugha ya Python. Tazama [nyaraka za kiendelezi cha Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) kwa maelekezo ya kusakinisha kiendelezi hiki katika VS Code.

#### Sanidi mazingira pepe ya Python

Mojawapo ya vipengele vyenye nguvu vya Python ni uwezo wa kusakinisha [vifurushi vya pip](https://pypi.org) — hivi ni vifurushi vya msimbo vilivyoandikwa na watu wengine na kuchapishwa kwenye Intaneti. Unaweza kusakinisha kifurushi cha pip kwenye kompyuta yako kwa amri moja, kisha ukakitumia kwenye msimbo wako. Utatumia pip kusakinisha kifurushi cha kuwasiliana kupitia MQTT.

Kwa chaguomsingi, unaposakinisha kifurushi kinapatikana kila mahali kwenye kompyuta yako, na hali hii inaweza kusababisha matatizo ya matoleo ya vifurushi—kwa mfano, programu moja inaweza kutegemea toleo fulani la kifurushi ambalo halifanyi kazi baada ya kusakinisha toleo jipya kwa ajili ya programu nyingine. Ili kuepuka tatizo hili, unaweza kutumia [mazingira pepe ya Python](https://docs.python.org/3/library/venv.html), yaani nakala ya Python katika folda maalumu, na unaposakinisha vifurushi vya pip, husakinishwa katika folda hiyo pekee.

##### Kazi - sanidi mazingira pepe ya Python

Sanidi mazingira pepe ya Python na usakinishe vifurushi vya MQTT vya pip.

1. Kutoka kwenye terminal au mstari wa amri, endesha amri ifuatayo katika eneo lolote unalopenda ili kuunda na kuingia kwenye saraka mpya:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Sasa endesha amri ifuatayo ili kuunda mazingira pepe katika `.venv` folda

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Unahitaji kuita `python3` waziwazi ili kuunda mazingira pepe, endapo tu una Python 2 iliyosakinishwa pamoja na Python 3 (toleo jipya zaidi). Ikiwa umesakinisha Python2, basi kuita `python` kutatumia Python 2 badala ya Python 3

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

    > 💁 Amri hizi zinapaswa kuendeshwa kutoka eneo lilelile ulilotumia kuunda mazingira pepe. Hutahitaji kamwe kuingia ndani ya `.venv` folda; unapaswa kutekeleza amri ya kuwasha mazingira na amri zozote za kusakinisha vifurushi au kuendesha msimbo kutoka kwenye folda uliyokuwa ndani yake ulipounda mazingira pepe.

1. Mara tu mazingira pepe yatakapowashwa, amri chaguomsingi ya `python` itaendesha toleo la Python lililotumika kuunda mazingira pepe. Endesha amri ifuatayo ili kupata toleo:

    ```sh
    python --version
    ```

    Matokeo yatafanana na yafuatayo:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Tumia toleo la Python ambalo bado linaungwa mkono. Paho-MQTT 2 inahitaji Python 3.7 au mpya zaidi. Ikiwa Python yako ni ya zamani mno, sakinisha toleo linaloungwa mkono na uunde upya mazingira haya pepe.

1. Endesha amri zifuatazo ili kusakinisha kifurushi cha pip cha [Paho-MQTT](https://pypi.org/project/paho-mqtt/), maktaba maarufu ya MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Kifurushi hiki cha pip kitasakinishwa tu katika mazingira pepe, na hakitapatikana nje ya mazingira hayo.

#### Andika msimbo wa seva

Sasa msimbo wa seva unaweza kuandikwa katika Python.

##### Kazi - andika msimbo wa seva

Andika msimbo wa seva.

1. Kutoka kwenye terminal au mstari wa amri, endesha amri ifuatayo ndani ya mazingira pepe ili kuunda faili ya Python inayoitwa `app.py`:

    * Tumia amri hii kwenye Windows:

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

1. VS Code itakapowashwa, itawasha mazingira pepe ya Python. Hili litaonyeshwa kwenye upau wa hali ulio chini:

    ![VS Code ikionyesha mazingira pepe yaliyochaguliwa](../../../../../translated_images/sw/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ikiwa Terminal ya VS Code tayari inaendeshwa wakati VS Code inapoanza, haitakuwa na mazingira pepe yaliyowashwa. Njia rahisi zaidi ni kufunga terminal kwa kutumia kitufe cha **Funga mfano wa terminal unaotumika** :

    ![Kitufe cha Funga mfano wa terminal unaotumika katika VS Code](../../../../../translated_images/sw/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Fungua Terminal mpya ya VS Code kwa kuchagua *Terminal -> New Terminal, au kwa kubonyeza `` CTRL+` ``. Terminal mpya itapakia mazingira pepe, na amri ya kuyawezesha itaonekana kwenye terminal. Jina la mazingira pepe (`.venv`) pia litaonekana kwenye kidokezo cha amri:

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

1. Kutoka kwenye terminal ya VS Code, endesha amri ifuatayo ili kuendesha programu yako ya Python:

    ```sh
    python app.py
    ```

    Programu itaanza kusikiliza ujumbe kutoka kwa kifaa cha IoT.

1. Hakikisha kifaa chako kinafanya kazi na kinatuma ujumbe wa telemetry. Rekebisha viwango vya mwanga vinavyotambuliwa na kifaa chako halisi au pepe. Ujumbe unaopokewa utaonyeshwa kwenye terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Faili ya app.py katika mazingira pepe ya nightlight lazima iwe inaendeshwa ili faili ya app.py katika mazingira pepe ya nightlight-server ipokee ujumbe unaotumwa.

> 💁 Unaweza kupata msimbo huu katika folda ya [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Telemetry inapaswa kutumwa mara ngapi?

Jambo moja muhimu la kuzingatia kuhusu telemetry ni kupima na kutuma data mara ngapi. Jibu ni: inategemea. Ukipima mara nyingi, unaweza kujibu mabadiliko ya vipimo kwa haraka zaidi, lakini utatumia nishati na kipimo data zaidi, utazalisha data zaidi na utahitaji rasilimali zaidi za wingu ili kuichakata. Unahitaji kupima mara kwa mara vya kutosha, lakini si mara nyingi kupita kiasi.

Kwa kidhibiti cha halijoto, kupima kila baada ya dakika chache huenda kukatosha kabisa, kwa kuwa halijoto haibadiliki mara nyingi. Ukipima mara moja tu kwa siku, unaweza kuishia kupasha nyumba yako joto kwa halijoto za usiku katikati ya siku yenye jua. Lakini ukipima kila sekunde, utakuwa na maelfu ya vipimo vya halijoto vinavyojirudia bila sababu, ambavyo vitatumia kasi na kipimo data cha Intaneti cha watumiaji (jambo linaloweza kuwa tatizo kwa watu walio na mipango yenye kipimo data kidogo), vitatumia nishati zaidi, jambo linaloweza kuwa tatizo kwa vifaa vinavyotumia betri kama vile vitambuzi vya mbali, na kuongeza gharama za rasilimali za kompyuta za wingu za mtoa huduma kwa kuchakata na kuhifadhi data hiyo.

Ikiwa unafuatilia data ya mashine kiwandani ambayo ikiharibika inaweza kusababisha uharibifu mkubwa na upotevu wa mapato ya mamilioni ya dola, basi huenda ikahitajika kupima mara kadhaa kwa sekunde. Ni bora kupoteza kipimo data kuliko kukosa telemetry inayoonyesha kuwa mashine inahitaji kusimamishwa na kurekebishwa kabla haijaharibika.

> 💁 Katika hali hii, unaweza kufikiria kutumia kifaa cha ukingoni kuchakata telemetry kwanza ili kupunguza utegemezi wa Intaneti.

### Kupotea kwa muunganisho

Miunganisho ya Intaneti inaweza kukosa kutegemeka, na kukatika hutokea mara nyingi. Kifaa cha IoT kinapaswa kufanya nini katika hali hizi—kipoteze data, au kihifadhi hadi muunganisho urejeshwe? Tena, jibu ni: inategemea.

Kwa kidhibiti cha halijoto, huenda data ikapotea mara tu kipimo kipya cha halijoto kinapochukuliwa. Mfumo wa kupasha joto haujali kwamba dakika 20 zilizopita halijoto ilikuwa 20.5°C ikiwa sasa ni 19°C; ni halijoto ya sasa inayoamua iwapo mfumo wa kupasha joto unapaswa kuwashwa au kuzimwa.

Kwa mashine, huenda ukataka kuhifadhi data, hasa ikiwa inatumika kutafuta mitindo. Kuna modeli za kujifunza kwa mashine zinazoweza kutambua hali zisizo za kawaida katika mikondo ya data kwa kuchunguza data ya kipindi maalumu cha muda (kama vile saa iliyopita) na kubaini data isiyo ya kawaida. Hii hutumiwa mara nyingi kwa matengenezo ya ubashiri, kutafuta dalili zinazoonyesha kuwa huenda kitu kitaharibika hivi karibuni ili uweze kukitengeneza au kukibadilisha kabla hilo halijatokea. Huenda ukataka kila kipande cha telemetry ya mashine kitumwe ili kitumike kutambua hali zisizo za kawaida. Kwa hiyo, kifaa cha IoT kinapoweza kuunganishwa tena, kitatuma telemetry yote iliyozalishwa wakati wa kukatika kwa Intaneti.

Wabunifu wa vifaa vya IoT wanapaswa pia kuzingatia iwapo kifaa cha IoT kinaweza kutumiwa wakati wa kukatika kwa Intaneti au kupotea kwa mawimbi kunakosababishwa na mahali kilipo. Kidhibiti mahiri cha halijoto kinapaswa kuweza kufanya maamuzi machache ya kudhibiti mfumo wa kupasha joto ikiwa hakiwezi kutuma telemetry kwenye wingu kutokana na kukatika kwa muunganisho.

[![Ferrari hii ilizimika kabisa kwa sababu mtu alijaribu kuisasisha chini ya ardhi ambako hakuna mawimbi ya simu](../../../../../translated_images/sw/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Ili MQTT ishughulikie kukatika kwa muunganisho, kifaa na msimbo wa seva vinahitaji kuhakikisha uwasilishaji wa ujumbe ikiwa ni lazima. Kwa mfano, vinaweza kuhitaji kila ujumbe uliotumwa ujibiwe kwa ujumbe mwingine kwenye mada ya majibu. Ikiwa hakuna jibu, ujumbe huwekwa kwenye foleni kwa mikono ili utumwe tena baadaye.

## Amri

Amri ni ujumbe unaotumwa na wingu kwenda kwenye kifaa ili kukielekeza kufanya jambo fulani. Mara nyingi, hili huhusisha kutoa aina fulani ya matokeo kupitia kitendaji, lakini linaweza kuwa agizo kwa kifaa chenyewe, kama vile kuwasha upya au kukusanya telemetry ya ziada na kuirudisha kama jibu la amri.

![Kidhibiti cha halijoto kilichounganishwa kwenye Intaneti kikipokea amri ya kuwasha mfumo wa kupasha joto](../../../../../translated_images/sw/commands.d6c06bbbb3a02cce.webp)

Kidhibiti cha halijoto kinaweza kupokea amri kutoka kwenye wingu ya kuwasha mfumo wa kupasha joto. Ikiwa huduma ya wingu imeamua kuwa mfumo wa kupasha joto unapaswa kuwashwa kulingana na data ya telemetry kutoka kwa vitambuzi vyote, basi hutuma amri husika.

### Tuma amri kwa wakala wa MQTT

Hatua inayofuata ya taa yetu ya usiku inayodhibitiwa kupitia Intaneti ni kuifanya msimbo wa seva utume amri kurudi kwenye kifaa cha IoT ili kudhibiti taa kulingana na viwango vya mwanga inavyotambua.

1. Fungua msimbo wa seva katika VS Code

1. Ongeza mstari ufuatao baada ya tamko la `client_telemetry_topic` ili kufafanua mada ya kutuma amri:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Ongeza msimbo ufuatao mwishoni mwa kitendakazi cha `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Hii hutuma ujumbe wa JSON kwenye mada ya amri ukiwa na thamani ya `led_on` iliyowekwa kuwa true au false kulingana na iwapo mwanga uko chini ya 300. Ikiwa mwanga uko chini ya 300, true hutumwa ili kukielekeza kifaa kuwasha LED.

1. Endesha msimbo kama hapo awali

1. Rekebisha viwango vya mwanga vinavyotambuliwa na kifaa chako halisi au pepe. Ujumbe unaopokewa na amri zinazotumwa zitaandikwa kwenye terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetry na amri zinatumwa kwenye mada moja kila moja. Hii inamaanisha kuwa telemetry kutoka kwa vifaa vingi itaonekana kwenye mada ileile ya telemetry, na amri kwa vifaa vingi zitaonekana kwenye mada ileile ya amri. Ikiwa unataka kutuma amri kwa kifaa mahususi, unaweza kutumia mada nyingi, zenye majina yanayotumia kitambulisho cha kipekee cha kifaa, kama vile `/commands/device1`, `/commands/device2`. Kwa njia hiyo, kifaa kinaweza kusikiliza ujumbe unaolengwa kwake pekee.

> 💁 Unaweza kupata msimbo huu katika folda ya [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Shughulikia amri kwenye kifaa cha IoT

Sasa kwa kuwa amri zinatumwa kutoka kwenye seva, unaweza kuongeza msimbo kwenye kifaa cha IoT ili kuzishughulikia na kudhibiti LED.

Fuata hatua husika hapa chini ili kusikiliza amri kutoka kwa wakala wa MQTT:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Kompyuta yenye ubao mmoja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-commands.md)

Baada ya kuandika na kuendesha msimbo huu, jaribu kubadilisha viwango vya mwanga. Tazama matokeo kutoka kwenye seva na kifaa, na uangalie LED unapobadilisha viwango vya mwanga.

### Kupotea kwa muunganisho

Huduma ya wingu inapaswa kufanya nini ikiwa inahitaji kutuma amri kwa kifaa cha IoT ambacho hakiko mtandaoni? Tena, jibu ni: inategemea.

Ikiwa amri ya hivi karibuni inachukua nafasi ya amri ya awali, huenda amri za awali zikapuuzwa. Ikiwa huduma ya wingu itatuma amri ya kuwasha mfumo wa kupasha joto, kisha itume amri ya kuuzima, basi amri ya kuwasha inaweza kupuuzwa na isitumiwe tena.

Ikiwa amri zinahitaji kushughulikiwa kwa mfuatano, kama vile kuinua mkono wa roboti kisha kufunga kifaa cha kushika vitu, basi zinahitaji kutumwa kwa mpangilio mara tu muunganisho unaporejeshwa.

✅ Kifaa au msimbo wa seva unaweza kuhakikisha vipi kuwa amri zinatumwa na kushughulikiwa kwa mpangilio kupitia MQTT kila wakati, ikiwa hilo linahitajika?

---

## 🚀 Changamoto

Changamoto katika masomo matatu yaliyopita ilikuwa kuorodhesha vifaa vingi vya IoT uwezavyo vilivyo nyumbani kwako, shuleni au kazini, na kubainisha kama vimejengwa kwa kutumia vidhibiti vidogo au kompyuta zenye ubao mmoja, au hata mchanganyiko wa vyote viwili. Pia, fikiria kuhusu vitambuzi na vitendaji vinavyotumia.

Kwa vifaa hivi, fikiria kuhusu ujumbe ambavyo vinaweza kutuma au kupokea. Vinatuma telemetry gani? Ni ujumbe au amri zipi vinaweza kupokea? Unafikiri ni salama?

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Mapitio na kujisomea

Soma zaidi kuhusu MQTT kwenye [ukurasa wa MQTT wa Wikipedia](https://wikipedia.org/wiki/MQTT).

Jaribu kuendesha wakala wa MQTT wewe mwenyewe kwa kutumia [Mosquitto](https://www.mosquitto.org) na uuunganishe nao kifaa chako cha IoT na msimbo wa seva yako.

> 💁 Kidokezo - kwa chaguomsingi, Mosquitto hairuhusu miunganisho isiyojulikana (yaani, kuunganisha bila jina la mtumiaji na nenosiri), na hairuhusu miunganisho kutoka nje ya kompyuta inayoendesha.
> Unaweza kurekebisha hili kwa kutumia [`mosquitto.conf` faili ya usanidi](https://www.mosquitto.org/man/mosquitto-conf-5.html) yafuatayo:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Zoezi

[Linganisha na utofautishe MQTT na itifaki nyingine za mawasiliano](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->