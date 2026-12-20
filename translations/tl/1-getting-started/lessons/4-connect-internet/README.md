# Ikonekta ang iyong device sa Internet

![Isang sketchnote na buod ng araling ito](../../../../../translated_images/tl/lesson-4.7344e074ea68fa54.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Itinuro ang araling ito bilang bahagi ng seryeng [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) ng [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Itinuro ang aralin sa 2 video — isang isang-oras na aralin at isang isang-oras na oras ng konsultasyon kung saan tinalakay nang mas malalim ang ilang bahagi ng aralin at sinagot ang mga tanong.

[![Aralin 4: Ikonekta ang Iyong Device sa Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Aralin 4: Ikonekta ang Iyong Device sa Internet - Oras ng konsultasyon](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 I-click ang mga larawan sa itaas para panoorin ang mga video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Panimula

Ang **I** sa IoT ay nangangahulugang **Internet** — ang koneksyon at mga serbisyo sa cloud na nagpapagana sa maraming feature ng mga IoT device, mula sa pangangalap ng mga sukat mula sa mga sensor na nakakonekta sa device hanggang sa pagpapadala ng mga mensaheng kumokontrol sa mga actuator. Karaniwang kumokonekta ang mga IoT device sa iisang serbisyo ng IoT sa cloud gamit ang isang pamantayang protocol ng komunikasyon. Nakakonekta naman ang serbisyong iyon sa iba pang bahagi ng iyong IoT application, mula sa mga serbisyo ng AI na gumagawa ng matatalinong pagpapasya batay sa iyong data hanggang sa mga web app para sa pagkontrol o paggawa ng ulat.

> 🎓 Tinatawag na telemetry ang data na nakalap mula sa mga sensor at ipinadala sa cloud.

Maaaring tumanggap ng mga mensahe mula sa cloud ang mga IoT device. Kadalasan, naglalaman ang mga mensaheng ito ng mga command — mga tagubilin para magsagawa ng isang pagkilos, maaaring sa loob mismo ng device (gaya ng pag-reboot o pag-update ng firmware), o sa pamamagitan ng isang actuator (gaya ng pagbukas ng ilaw).

Ipinapakilala sa araling ito ang ilan sa mga protocol ng komunikasyon na magagamit ng mga IoT device para kumonekta sa cloud, pati na ang mga uri ng data na maaari nilang ipadala o tanggapin. Magagamit mo rin mismo ang mga ito: magdaragdag ka ng kontrol sa pamamagitan ng Internet sa iyong ilaw-panggabi at ililipat ang lohika ng pagkontrol sa LED sa code na “server” na lokal na tumatakbo.

Tatalakayin natin sa araling ito ang:

* [Mga protocol ng komunikasyon](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetry](#telemetry)
* [Mga command](#commands)

## Mga protocol ng komunikasyon

May ilang popular na protocol ng komunikasyon na ginagamit ng mga IoT device para makipag-ugnayan sa Internet. Karamihan sa mga pinakasikat ay nakabatay sa pagmemensahe na/subscribe, sa pamamagitan ng isang uri ng broker. Kumokonekta ang mga IoT device sa broker at nagpa-publish ng telemetry at nagsu-subscribe sa mga command. Kumokonekta rin sa broker ang mga serbisyo sa cloud, nagsu-subscribe sa lahat ng mensahe ng telemetry, at nagpa-publish ng mga command para sa mga partikular na device o grupo ng mga device.

![Kumokonekta ang mga IoT device sa isang broker, nagpa-publish ng telemetry, at nagsu-subscribe sa mga command. Kumokonekta ang mga serbisyo sa cloud sa broker, nagsu-subscribe sa lahat ng telemetry, at nagpapadala ng mga command sa mga partikular na device.](../../../../../translated_images/tl/pub-sub.7c7ed43fe9fd15d4.webp)

Ang MQTT ang pinakasikat na protocol ng komunikasyon para sa mga IoT device at tatalakayin ito sa araling ito. Kabilang sa iba pang protocol ang AMQP at HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[Ang MQTT](http://mqtt.org) ay isang magaan at bukas na pamantayang protocol ng pagmemensahe na makapagpapadala ng mga mensahe sa pagitan ng mga device. Dinisenyo ito noong 1999 para subaybayan ang mga pipeline ng langis, at pagkaraan ng 15 taon ay inilabas ng IBM bilang bukas na pamantayan.

May iisang broker at maraming client ang MQTT. Kumokonekta ang lahat ng client sa broker, at niruruta ng broker ang mga mensahe sa mga nauugnay na client. Niruruta ang mga mensahe gamit ang mga pinangalanang topic sa halip na direktang ipadala sa isang indibidwal na client. Maaaring mag-publish ang isang client sa isang topic, at matatanggap ng lahat ng client na naka-subscribe sa topic na iyon ang mensahe.

![IoT device na nagpa-publish ng telemetry sa /telemetry topic, at serbisyo sa cloud na naka-subscribe sa topic na iyon](../../../../../translated_images/tl/mqtt.cbf7f21d9adc3e17.webp)

✅ Magsaliksik. Kung marami kang IoT device, paano mo matitiyak na kaya ng iyong MQTT broker na pangasiwaan ang lahat ng mensahe?

### Ikonekta ang iyong IoT device sa MQTT

Ang unang hakbang sa pagdaragdag ng kontrol sa pamamagitan ng Internet sa iyong ilaw-panggabi ay ikonekta ito sa isang MQTT broker.

#### Gawain

Ikonekta ang iyong device sa isang MQTT broker.

Sa bahaging ito ng aralin, ikokonekta mo sa Internet ang iyong IoT na ilaw-panggabi para makontrol ito nang malayuan. Sa bandang huli ng araling ito, magpapadala ang iyong IoT device ng mensahe ng telemetry tungkol sa antas ng liwanag sa isang pampublikong MQTT broker. Kukuhanin ito ng server code na isusulat mo. Susuriin ng code na ito ang antas ng liwanag at magpapadala ng mensahe ng command pabalik sa device para utusan itong buksan o patayin ang LED.

Maaaring gamitin sa totoong mundo ang ganitong setup para mangalap ng data mula sa maraming sensor ng liwanag bago magpasya kung bubuksan ang mga ilaw sa isang lugar na maraming ilaw, gaya ng istadyum. Maiiwasan nitong buksan ang mga ilaw kung natakpan lang ng ulap o ibon ang isang sensor, samantalang sapat naman ang liwanag na natukoy ng ibang mga sensor.

✅ Anu-anong iba pang sitwasyon ang mangangailangan ng pagsusuri sa data mula sa maraming sensor bago magpadala ng mga command?

Sa halip na harapin ang mga komplikasyon ng pagse-set up ng MQTT broker bilang bahagi ng gawaing ito, maaari kang gumamit ng pampublikong test server na nagpapatakbo ng [Eclipse Mosquitto](https://www.mosquitto.org), isang open-source na MQTT broker. Makikita sa publiko ang test broker na ito sa [test.mosquitto.org](https://test.mosquitto.org), at hindi kailangang gumawa ng account para magamit ito, kaya mahusay itong kasangkapan para subukan ang mga MQTT client at server.

> 💁 Pampubliko at hindi secure ang test broker na ito. Maaaring makinig ang kahit sino sa mga ipinapadala mo, kaya huwag itong gamitin sa anumang data na kailangang manatiling pribado

![Flow chart ng gawain na nagpapakita ng pagbasa at pagsusuri sa antas ng liwanag, at pagkontrol sa LED](../../../../../translated_images/tl/assignment-1-internet-flow.3256feab5f052fd2.webp)

Sundin ang naaangkop na hakbang sa ibaba para ikonekta ang iyong device sa MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Single-board computer - Raspberry Pi/Virtual na IoT device](single-board-computer-mqtt.md)

### Mas malalim na pagtalakay sa MQTT

Maaaring magkaroon ng hirarkiya ang mga topic, at maaaring mag-subscribe ang mga client sa iba't ibang antas ng hirarkiya gamit ang mga wildcard. Halimbawa, maaari kang magpadala ng mga mensahe ng telemetry ng temperatura sa `/telemetry/temperature` topic at mga mensahe ng halumigmig sa `/telemetry/humidity` topic, at pagkatapos ay mag-subscribe sa `/telemetry/*` topic sa iyong cloud app para matanggap ang mga mensahe ng telemetry ng temperatura at halumigmig.

Maaaring ipadala ang mga mensahe nang may antas ng kalidad ng serbisyo na (QoS), na tumutukoy sa antas ng katiyakang matatanggap ang mensahe.

* Pinakamaraming isang beses — isang beses lang ipinapadala ang mensahe, at wala nang ibang hakbang na ginagawa ang client at broker para kumpirmahing naihatid ito (ipadala at kalimutan).
* Kahit isang beses — paulit-ulit na ipinapadala ng nagpadala ang mensahe hanggang sa makatanggap ito ng kumpirmasyon (kumpirmadong paghahatid).
* Eksaktong isang beses — nagsasagawa ang nagpadala at tagatanggap ng dalawang-yugtong pakikipagkamay para matiyak na iisang kopya lang ng mensahe ang matatanggap (garantisadong paghahatid).

✅ Anong mga sitwasyon ang maaaring mangailangan ng garantisadong paghahatid ng mensahe sa halip na ipadala at kalimutan ito?

Bagama't ang pangalan ay Message Queueing (ang mga inisyal sa MQTT), hindi talaga nito sinusuportahan ang mga pila ng mensahe. Nangangahulugan ito na kapag nadiskonekta ang isang client at muling kumonekta, hindi nito matatanggap ang mga mensaheng ipinadala habang nakadiskonekta ito, maliban sa mga mensaheng sinimulan na nitong iproseso gamit ang prosesong QoS. Maaaring itakda sa mga mensahe ang flag na retained. Kung itatakda ito, itatago ng MQTT broker ang huling mensaheng ipinadala sa isang topic na may ganitong flag at ipapadala ito sa sinumang client na magsu-subscribe sa topic sa hinaharap. Sa ganitong paraan, palaging makukuha ng mga client ang pinakabagong mensahe.

Sinusuportahan din ng MQTT ang keep alive function na sumusuri kung aktibo pa ang koneksyon kapag matagal na walang ipinapadalang mensahe.

> 🦟 [Ang Mosquitto mula sa Eclipse Foundation](https://mosquitto.org) ay may libreng MQTT broker na maaari mong patakbuhin para mag-eksperimento sa MQTT, pati na pampublikong MQTT broker na magagamit mo para subukan ang iyong code, na naka-host sa [test.mosquitto.org](https://test.mosquitto.org).

Maaaring pampubliko at bukas ang mga koneksyon sa MQTT, o kaya'y naka-encrypt at pinoprotektahan gamit ang mga username at password o certificate.

> 💁 Nakikipag-ugnayan ang MQTT sa pamamagitan ng TCP/IP, ang kaparehong pinagbabatayang network protocol na ginagamit ng HTTP, pero sa ibang port. Maaari mo ring gamitin ang MQTT sa pamamagitan ng websockets para makipag-ugnayan sa mga web app na tumatakbo sa browser, o sa mga sitwasyong hinaharangan ng mga firewall o iba pang panuntunan sa network ang mga karaniwang koneksyon sa MQTT.

## Telemetry

Nagmula ang salitang telemetry sa mga salitang-ugat na Griyego na nangangahulugang sukatin mula sa malayo. Ang telemetry ay ang pangangalap ng data mula sa mga sensor at pagpapadala nito sa cloud.

> 💁 Naimbento sa France noong 1874 ang isa sa mga pinakaunang telemetry device. Nagpadala ito ng real-time na impormasyon tungkol sa lagay ng panahon at kapal ng niyebe mula Mont Blanc papuntang Paris. Gumamit ito ng mga pisikal na kawad dahil hindi pa umiiral noon ang mga wireless na teknolohiya.

Balikan natin ang halimbawa ng smart thermostat mula sa Aralin 1.

![Thermostat na nakakonekta sa Internet at gumagamit ng maraming sensor sa mga kuwarto](../../../../../translated_images/tl/telemetry.21e5d8b97649d2eb.webp)

May mga sensor ng temperatura ang thermostat para mangalap ng telemetry. Malamang na mayroon itong isang nakapaloob na sensor ng temperatura, at maaaring kumonekta ito sa maraming panlabas na sensor ng temperatura gamit ang wireless protocol gaya ng [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Narito ang isang halimbawa ng telemetry data na maaari nitong ipadala:

| Pangalan | Halaga | Paglalarawan |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Temperaturang sinukat ng nakapaloob na sensor ng temperatura ng thermostat |
| `livingroom_temperature` | 19°C | Temperaturang sinukat ng isang remote na sensor ng temperatura na pinangalanang `livingroom` para matukoy ang kuwartong kinaroroonan nito |
| `bedroom_temperature` | 21°C | Temperaturang sinukat ng isang remote na sensor ng temperatura na pinangalanang `bedroom` para matukoy ang kuwartong kinaroroonan nito |

Magagamit ng serbisyo sa cloud ang telemetry data na ito para magpasya kung anong mga command ang ipapadala para kontrolin ang pampainit.

### Magpadala ng telemetry mula sa iyong IoT device

Ang susunod na hakbang sa pagdaragdag ng kontrol sa pamamagitan ng Internet sa iyong ilaw-panggabi ay ipadala ang telemetry ng antas ng liwanag sa MQTT broker gamit ang isang telemetry topic.

#### Gawain - magpadala ng telemetry mula sa iyong IoT device

Ipadala ang telemetry ng antas ng liwanag sa MQTT broker.

Ipinapadala ang data na naka-encode bilang JSON — daglat ng JavaScript Object Notation, isang pamantayan sa pag-encode ng data bilang teksto gamit ang mga pares na key/value.

✅ Kung hindi mo pa nakikilala ang JSON, maaari kang matuto pa tungkol dito sa [dokumentasyon ng JSON.org](https://www.json.org/).

Sundin ang naaangkop na hakbang sa ibaba para magpadala ng telemetry mula sa iyong device papunta sa MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Single-board computer - Raspberry Pi/Virtual na IoT device](single-board-computer-telemetry.md)

### Tumanggap ng telemetry mula sa MQTT broker

Walang saysay ang pagpapadala ng telemetry kung walang tatanggap nito sa kabilang panig. Kailangang may nakikinig sa telemetry ng antas ng liwanag para maproseso ang data. Ang ganitong “server” code ang uri ng code na ilalagay mo sa isang serbisyo sa cloud bilang bahagi ng mas malaking IoT application, pero dito ay patatakbuhin mo ito nang lokal sa iyong computer (o sa Pi mo kung doon ka direktang nagko-code). Binubuo ang server code ng isang Python app na nakikinig sa mga mensahe ng telemetry tungkol sa antas ng liwanag sa pamamagitan ng MQTT. Sa bandang huli ng araling ito, gagawin mo itong tumugon gamit ang mensahe ng command na may tagubiling buksan o patayin ang LED.

✅ Magsaliksik: Ano ang nangyayari sa mga mensahe ng MQTT kapag walang nakikinig?

#### I-install ang Python at VS Code

Kung hindi pa naka-install sa iyong computer ang Python at VS Code, kakailanganin mong i-install ang dalawa para maisulat ang server. Kung gumagamit ka ng virtual na IoT device o nagtatrabaho ka sa iyong Raspberry Pi, maaari mong laktawan ang hakbang na ito dahil dapat ay naka-install at naka-configure na ang mga ito.

##### Gawain - i-install ang Python at VS Code

I-install ang Python at VS Code.

1. I-install ang Python. Sumangguni sa [pahina ng pag-download ng Python](https://www.python.org/downloads/) para sa mga tagubilin sa pag-install ng pinakabagong bersyon ng Python.

1. I-install ang Visual Studio Code (VS Code). Ito ang editor na gagamitin mo para magsulat ng code sa Python para sa iyong virtual na device. Sumangguni sa [dokumentasyon ng VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para sa mga tagubilin sa pag-install ng VS Code.

    > 💁 Malaya kang gumamit ng anumang Python IDE o editor para sa mga araling ito kung may gusto kang partikular na tool, pero ang mga tagubilin sa aralin ay ibabatay sa paggamit ng VS Code.

1. I-install ang extension na VS Code Pylance. Isa itong extension para sa VS Code na nagbibigay ng suporta sa wikang Python. Sumangguni sa [dokumentasyon ng extension na Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para sa mga tagubilin sa pag-install ng extension na ito sa VS Code.

#### I-configure ang isang virtual na kapaligiran ng Python

Isa sa mahuhusay na feature ng Python ang kakayahang mag-install ng mga [pip package](https://pypi.org) — mga package na naglalaman ng code na isinulat ng ibang tao at inilathala sa Internet. Maaari kang mag-install ng pip package sa computer mo gamit ang iisang command, at pagkatapos ay gamitin ang package na iyon sa code mo. Gagamit ka ng pip para mag-install ng package na magagamit sa pakikipag-ugnayan sa MQTT.

Bilang default, kapag nag-install ka ng package, magagamit ito saanman sa computer mo. Maaari itong magdulot ng mga problema sa bersyon ng package—halimbawa, maaaring nakadepende ang isang application sa isang bersyon ng package na masira kapag nag-install ka ng bagong bersyon para sa ibang application. Para malutas ang problemang ito, maaari kang gumamit ng [virtual na kapaligiran ng Python](https://docs.python.org/3/library/venv.html), na karaniwang kopya ng Python sa isang nakatalagang folder. Kapag nag-install ka ng mga pip package, sa folder na iyon lamang mai-install ang mga ito.

##### Gawain - mag-configure ng virtual na kapaligiran ng Python

Mag-configure ng virtual na kapaligiran ng Python at mag-install ng mga MQTT pip package.

1. Mula sa terminal o command line, patakbuhin ang sumusunod sa lokasyong gusto mo upang gumawa at pumunta sa isang bagong direktoryo:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Ngayon, patakbuhin ang sumusunod upang gumawa ng virtual na kapaligiran sa `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Kailangan mong tahasang tawagin ang `python3` upang gumawa ng virtual na kapaligiran, sakaling naka-install din ang Python 2 mo bukod sa Python 3 (pinakabagong bersyon). Kung naka-install ang Python2, ang pagtawag sa `python` ay gagamit ng Python 2 sa halip na Python 3

1. I-activate ang virtual na kapaligiran:

    * Sa Windows:
        * Kung gumagamit ka ng Command Prompt, o Command Prompt sa pamamagitan ng Windows Terminal, patakbuhin ang:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Kung gumagamit ka ng PowerShell, patakbuhin ang:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Sa macOS o Linux, patakbuhin ang:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Dapat patakbuhin ang mga command na ito mula sa lokasyong pinatakbuhan mo ng command para gumawa ng virtual na kapaligiran. Hindi mo kailangang pumunta sa `.venv` folder; palaging patakbuhin ang activation command at anumang command para mag-install ng mga package o magpatakbo ng code mula sa folder kung nasaan ka noong ginawa mo ang virtual na kapaligiran.

1. Kapag na-activate na ang virtual na kapaligiran, ang default na `python` command ay magpapatakbo ng bersyon ng Python na ginamit sa paggawa ng virtual na kapaligiran. Patakbuhin ang sumusunod upang makuha ang bersyon:

    ```sh
    python --version
    ```

    Magiging katulad ng sumusunod ang output:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Gumamit ng bersyon ng Python na kasalukuyang sinusuportahan. Nangangailangan ang Paho-MQTT 2 ng Python 3.7 o mas bago. Kung masyadong luma ang Python mo, mag-install ng sinusuportahang bersyon at muling gawin ang virtual na kapaligirang ito.

1. Patakbuhin ang mga sumusunod na command upang i-install ang pip package para sa [Paho-MQTT](https://pypi.org/project/paho-mqtt/), isang sikat na MQTT library.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Sa virtual na kapaligiran lamang mai-install ang pip package na ito; hindi ito magagamit sa labas nito.

#### Isulat ang server code

Maaari nang isulat sa Python ang server code.

##### Gawain - isulat ang server code

Isulat ang server code.

1. Mula sa terminal o command line, patakbuhin ang sumusunod sa loob ng virtual na kapaligiran upang gumawa ng Python file na pinangalanang `app.py`:

    * Sa Windows, patakbuhin ang:

        ```cmd
        type nul > app.py
        ```

    * Sa macOS o Linux, patakbuhin ang:

        ```cmd
        touch app.py
        ```

1. Buksan ang kasalukuyang folder sa VS Code:

    ```sh
    code .
    ```

1. Kapag inilunsad ang VS Code, ia-activate nito ang virtual na kapaligiran ng Python. Makikita ito sa status bar sa ibaba:

    ![Ipinapakita ng VS Code ang napiling virtual na kapaligiran](../../../../../translated_images/tl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Kung tumatakbo na ang VS Code Terminal nang magsimula ang VS Code, hindi maa-activate rito ang virtual na kapaligiran. Pinakamadaling isara ang terminal gamit ang button na **Isara ang aktibong terminal instance** :

    ![Button na Isara ang aktibong terminal instance sa VS Code](../../../../../translated_images/tl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Maglunsad ng bagong VS Code Terminal sa pamamagitan ng pagpili sa *Terminal -> Bagong Terminal, o pagpindot sa `` CTRL+` ``. Ilo-load ng bagong terminal ang virtual na kapaligiran, at lalabas sa terminal ang tawag para i-activate ito. Makikita rin ang pangalan ng virtual na kapaligiran (`.venv`) sa prompt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Buksan ang `app.py` file mula sa VS Code explorer at idagdag ang sumusunod na code:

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

    Palitan ang `<ID>` sa linya 6 ng natatanging ID na ginamit mo noong ginawa mo ang code para sa device mo.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Mula sa VS Code terminal, patakbuhin ang sumusunod upang patakbuhin ang Python app mo:

    ```sh
    python app.py
    ```

    Magsisimulang makinig ang app sa mga mensahe mula sa IoT device.

1. Tiyaking tumatakbo ang device mo at nagpapadala ito ng mga telemetry message. Baguhin ang mga antas ng liwanag na natutukoy ng pisikal o virtual na device mo. Ipi-print sa terminal ang mga natatanggap na mensahe.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Dapat tumatakbo ang app.py file sa nightlight virtual environment upang matanggap ng app.py file sa nightlight-server virtual environment ang mga ipinapadalang mensahe.

> 💁 Makikita mo ang code na ito sa [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) folder.

### Gaano kadalas dapat ipadala ang telemetry?

Mahalagang pag-isipan sa telemetry kung gaano kadalas susukatin at ipapadala ang datos. Ang sagot: depende ito. Kung madalas kang magsukat, mas mabilis kang makakatugon sa mga pagbabago sa mga sukat, pero mas maraming power at bandwidth ang magagamit, mas maraming datos ang malilikha, at mas maraming cloud resource ang kakailanganin para iproseso ang mga ito. Dapat sapat ang dalas ng pagsukat, pero hindi sobra-sobra.

Para sa thermostat, malamang na higit pa sa sapat ang pagsukat kada ilang minuto dahil hindi naman madalas magbago ang temperatura. Kung isang beses ka lang magsukat sa isang araw, maaaring mapagana mo ang pampainit ng bahay dahil sa temperatura sa gabi kahit tirik ang araw. Pero kung bawat segundo ka magsusukat, libo-libong hindi kinakailangang magkakaparehong sukat ng temperatura ang makukuha mo, na uubos sa bilis at bandwidth ng Internet ng mga user (na problema para sa mga taong limitado ang bandwidth plan), gagamit ng mas maraming power na maaaring maging problema para sa mga device na pinapagana ng baterya gaya ng mga remote sensor, at magpapataas sa gastos ng cloud computing resource ng provider para iproseso at iimbak ang datos.

Kung mino-monitor mo ang datos mula sa makinarya sa pabrika na maaaring magdulot ng malaking pinsala at milyun-milyong dolyar na lugi kapag pumalya, maaaring kailanganing magsukat nang ilang beses bawat segundo. Mas mabuting magsayang ng bandwidth kaysa hindi mapansin ang telemetry na nagsasaad na kailangang ihinto at kumpunihin ang makina bago ito masira.

> 💁 Sa ganitong sitwasyon, maaari mong isaalang-alang ang paggamit ng edge device para iproseso muna ang telemetry at mabawasan ang pag-asa sa Internet.

### Pagkawala ng koneksyon

Maaaring hindi maaasahan ang mga koneksyon sa Internet, at karaniwan ang mga pagkawala ng serbisyo. Ano ang dapat gawin ng IoT device sa ganitong sitwasyon—iwaksi ba nito ang datos, o itago ito hanggang maibalik ang koneksyon? Muli, depende ang sagot.

Para sa thermostat, malamang na maaari nang iwaksi ang datos kapag nakakuha na ng bagong sukat ng temperatura. Walang pakialam ang sistema ng pampainit na 20.5°C ang temperatura 20 minuto ang nakaraan kung 19°C na ito ngayon; ang kasalukuyang temperatura ang magpapasya kung dapat bang naka-on o naka-off ang pampainit.

Para sa makinarya, maaaring gusto mong panatilihin ang datos, lalo na kung ginagamit ito sa paghahanap ng mga trend. May mga machine learning model na nakakakita ng mga anomalya sa mga daloy ng datos sa pamamagitan ng pagsusuri sa datos mula sa isang takdang yugto ng panahon (gaya ng nakaraang oras) at pagtukoy sa mga di-pangkaraniwang datos. Madalas itong ginagamit para sa predictive maintenance, upang maghanap ng mga palatandaang maaaring may masira sa lalong madaling panahon para maayos o mapalitan mo ito bago mangyari iyon. Maaaring gusto mong maipadala ang bawat piraso ng telemetry mula sa makina upang maproseso ito para sa pagtukoy ng mga anomalya. Kaya kapag nakakonekta na muli ang IoT device, ipapadala nito ang lahat ng telemetry na nabuo habang walang Internet.

Dapat ding isaalang-alang ng mga taga-disenyo ng IoT device kung magagamit ba ang device kapag walang Internet o nawalan ng signal dahil sa lokasyon. Dapat nakakagawa ang smart thermostat ng ilang limitadong pagpapasya para kontrolin ang pampainit kung hindi ito makapagpadala ng telemetry sa cloud dahil sa pagkawala ng koneksyon.

[![Nasira ang Ferrari na ito dahil may nagtangkang mag-upgrade rito sa ilalim ng lupa, kung saan walang signal ng cellphone](../../../../../translated_images/tl/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Para matugunan ng MQTT ang pagkawala ng koneksyon, kailangang tiyakin ng device at server code ang paghahatid ng mensahe kung kinakailangan. Halimbawa, maaari nilang hilinging tumugon ang bawat ipinadalang mensahe sa pamamagitan ng karagdagang mga mensahe sa reply topic; kung walang tugon, manu-manong ilalagay sa pila ang mga ito para muling ipadala sa ibang pagkakataon.

## Mga command

Mga mensaheng ipinadadala ng cloud sa isang device ang mga command upang utusan itong gumawa ng isang bagay. Kadalasan, nagbibigay ito ng ilang uri ng output sa pamamagitan ng actuator, pero maaari rin itong tagubilin para sa device mismo, gaya ng mag-reboot o mangalap ng dagdag na telemetry at ibalik ito bilang tugon sa command.

![Tumatanggap ng command ang isang thermostat na nakakonekta sa Internet upang buksan ang pampainit](../../../../../translated_images/tl/commands.d6c06bbbb3a02cce.webp)

Maaaring tumanggap ang thermostat ng command mula sa cloud upang buksan ang pampainit. Batay sa telemetry mula sa lahat ng sensor, kung magpasya ang cloud service na dapat naka-on ang pampainit, ipapadala nito ang nauugnay na command.

### Magpadala ng mga command sa MQTT broker

Ang susunod na hakbang para sa Internet-controlled nightlight natin ay ang pagpapadala ng server code ng command pabalik sa IoT device upang kontrolin ang ilaw batay sa mga antas ng liwanag na natutukoy nito.

1. Buksan ang server code sa VS Code

1. Idagdag ang sumusunod na linya pagkatapos ideklara ang `client_telemetry_topic` upang tukuyin kung saang topic magpapadala ng mga command:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Idagdag ang sumusunod na code sa dulo ng `handle_telemetry` function:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Nagpapadala ito ng JSON message sa command topic na may halagang `led_on` nakatakda sa true o false depende kung mas mababa sa 300 ang liwanag o hindi. Kung mas mababa sa 300 ang liwanag, ipapadala ang true upang utusan ang device na buksan ang LED.

1. Patakbuhin ang code gaya ng ginawa mo kanina

1. Baguhin ang mga antas ng liwanag na natutukoy ng pisikal o virtual na device mo. Isusulat sa terminal ang mga natatanggap na mensahe at ipinapadalang command:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Ipinapadala ang telemetry at mga command sa tig-iisang topic. Nangangahulugan ito na lalabas sa iisang telemetry topic ang telemetry mula sa maraming device, at lalabas sa iisang commands topic ang mga command para sa maraming device. Kung gusto mong magpadala ng command sa isang partikular na device, maaari kang gumamit ng maraming topic na pinangalanan gamit ang natatanging device ID, gaya ng `/commands/device1`, `/commands/device2`. Sa ganitong paraan, makikinig ang isang device sa mga mensaheng para lamang dito.

> 💁 Makikita mo ang code na ito sa [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) folder.

### Pangasiwaan ang mga command sa IoT device

Ngayong nagpapadala na ng mga command ang server, maaari kang magdagdag ng code sa IoT device upang pangasiwaan ang mga ito at kontrolin ang LED.

Sundin ang nauugnay na hakbang sa ibaba upang makinig sa mga command mula sa MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Single-board computer - Raspberry Pi/Virtual na IoT device](single-board-computer-commands.md)

Kapag naisulat at tumatakbo na ang code na ito, subukang baguhin ang mga antas ng liwanag. Panoorin ang output mula sa server at device, pati ang LED habang binabago mo ang mga antas ng liwanag.

### Pagkawala ng koneksyon

Ano ang dapat gawin ng cloud service kung kailangan nitong magpadala ng command sa IoT device na offline? Muli, depende ang sagot.

Kung pinapalitan ng pinakabagong command ang nauna, malamang na maaari nang balewalain ang mga nauna. Kung magpadala ang cloud service ng command para buksan ang pampainit, at pagkatapos ay magpadala ng command para patayin ito, maaari nang balewalain at huwag nang ipadala muli ang command para buksan ito.

Kung kailangang iproseso nang sunod-sunod ang mga command, gaya ng pag-angat ng braso ng robot at pagkatapos ay pagsara ng pang-ipit, dapat ipadala ang mga ito ayon sa pagkakasunod-sunod kapag naibalik na ang koneksyon.

✅ Paano matitiyak ng device o server code na laging naipapadala at napangangasiwaan nang sunod-sunod ang mga command sa MQTT kung kinakailangan?

---

## 🚀 Hamon

Sa hamon sa nakaraang tatlong aralin, ilista ang pinakamaraming IoT device na kaya mong makita sa bahay, paaralan, o lugar ng trabaho. Tukuyin kung nakabatay ang mga ito sa microcontroller o single-board computer, o pinaghalong dalawa, at pag-isipan kung anong mga sensor at actuator ang ginagamit ng mga ito.

Para sa mga device na ito, pag-isipan kung anong mga mensahe ang maaaring ipinapadala o natatanggap ng mga ito. Anong telemetry ang ipinapadala ng mga ito? Anong mga mensahe o command ang maaaring matanggap ng mga ito? Sa palagay mo ba ay ligtas ang mga ito?

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Pagbabalik-aral at Sariling Pag-aaral

Magbasa pa tungkol sa MQTT sa [pahina ng MQTT sa Wikipedia](https://wikipedia.org/wiki/MQTT).

Subukang magpatakbo ng MQTT broker nang mag-isa gamit ang [Mosquitto](https://www.mosquitto.org) at kumonekta rito mula sa iyong IoT device at code ng server.

> 💁 Tip - bilang default, hindi pinapayagan ng Mosquitto ang mga anonymous na koneksyon (ibig sabihin, pagkonekta nang walang username at password), at hindi nito pinapayagan ang mga koneksyon mula sa labas ng computer kung saan ito tumatakbo.
> Maaayos mo ito gamit ang isang [`mosquitto.conf` configuration file](https://www.mosquitto.org/man/mosquitto-conf-5.html) na may sumusunod:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Takdang-aralin

[Ihambing ang MQTT sa iba pang mga protocol ng komunikasyon at tukuyin ang mga pagkakaiba ng mga ito](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->