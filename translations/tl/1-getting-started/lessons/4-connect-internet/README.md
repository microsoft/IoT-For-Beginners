# Ikonekta ang iyong device sa Internet

![Isang sketchnote na buod ng araling ito](../../../../../translated_images/tl/lesson-4.7344e074ea68fa54.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Itinuro ang araling ito bilang bahagi ng [serye ng Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) mula sa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Itinuro ang aralin sa 2 video — isang 1-oras na aralin at isang 1-oras na oras para sa mga tanong at sagot, na mas malalim na tumalakay sa mga bahagi ng aralin at sumagot sa mga tanong.

[![Aralin 4: Ikonekta ang Iyong Device sa Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Aralin 4: Ikonekta ang Iyong Device sa Internet — Oras para sa mga tanong at sagot](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 I-click ang mga larawan sa itaas para panoorin ang mga video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Panimula

Ang **I** sa IoT ay nangangahulugang **Internet** — ang konektibidad at mga serbisyo sa cloud na nagbibigay-daan sa maraming feature ng mga IoT device, mula sa pangangalap ng mga sukat mula sa mga sensor na nakakonekta sa device hanggang sa pagpapadala ng mga mensaheng kumokontrol sa mga actuator. Karaniwang kumokonekta ang mga IoT device sa iisang serbisyo ng IoT sa cloud gamit ang karaniwang protocol ng komunikasyon, at nakakonekta naman ang serbisyong iyon sa iba pang bahagi ng iyong IoT application — mula sa mga serbisyo ng AI na tumutulong gumawa ng matatalinong pasya batay sa iyong data hanggang sa mga web app para sa pagkontrol o pag-uulat.

> 🎓 Tinatawag na telemetry ang data na kinakalap mula sa mga sensor at ipinapadala sa cloud.

Maaaring makatanggap ng mga mensahe mula sa cloud ang mga IoT device. Kadalasan, naglalaman ang mga mensahe ng mga command — mga tagubilin para magsagawa ng pagkilos, sa loob man ng device (gaya ng pag-restart o pag-update ng firmware), o gamit ang actuator (gaya ng pagbukas ng ilaw).

Ipinapakilala sa araling ito ang ilan sa mga protocol ng komunikasyon na magagamit ng mga IoT device para kumonekta sa cloud, pati na ang mga uri ng data na maaari nilang ipadala o tanggapin. Magkakaroon ka rin ng praktikal na karanasan sa paggamit ng mga ito: magdaragdag ka ng kontrol sa Internet para sa iyong ilaw-panggabi at ililipat ang lohika ng pagkontrol sa LED sa code na 'server' na lokal na tumatakbo.

Tatalakayin natin sa araling ito ang:

* [Mga protocol ng komunikasyon](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetry](#telemetry)
* [Mga command](#commands)

## Mga protocol ng komunikasyon

May ilang popular na protocol ng komunikasyon na ginagamit ng mga IoT device para makipag-ugnayan sa Internet. Ang mga pinakasikat ay batay sa publish/subscribe na pagmemensahe sa pamamagitan ng isang uri ng broker. Kumokonekta ang mga IoT device sa broker para mag-publish ng telemetry at mag-subscribe sa mga command. Kumokonekta rin sa broker ang mga serbisyo sa cloud para mag-subscribe sa lahat ng mensahe ng telemetry at mag-publish ng mga command para sa mga partikular na device o grupo ng mga device.

![Kumokonekta ang mga IoT device sa isang broker para mag-publish ng telemetry at mag-subscribe sa mga command. Kumokonekta sa broker ang mga serbisyo sa cloud, nag-su-subscribe sa lahat ng telemetry at nagpapadala ng mga command sa mga partikular na device.](../../../../../translated_images/tl/pub-sub.7c7ed43fe9fd15d4.webp)

Ang MQTT ang pinakasikat na protocol ng komunikasyon para sa mga IoT device at tatalakayin ito sa araling ito. Kabilang sa iba pang protocol ang AMQP at HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[Ang MQTT](http://mqtt.org) ay isang magaan at bukas na pamantayang protocol ng pagmemensahe na makapagpapadala ng mga mensahe sa pagitan ng mga device. Dinisenyo ito noong 1999 para subaybayan ang mga pipeline ng langis, at inilabas bilang bukas na pamantayan ng IBM makalipas ang 15 taon.

May iisang broker at maraming client ang MQTT. Kumokonekta ang lahat ng client sa broker, at niruruta ng broker ang mga mensahe sa mga kaugnay na client. Niruruta ang mga mensahe gamit ang mga pinangalanang paksa, sa halip na direktang ipadala sa isang partikular na client. Maaaring mag-publish ang isang client sa isang paksa, at matatanggap ng lahat ng client na naka-subscribe sa paksang iyon ang mensahe.

![IoT device na nagpa-publish ng telemetry sa /paksa ng telemetry, at serbisyo sa cloud na naka-subscribe sa paksang iyon](../../../../../translated_images/tl/mqtt.cbf7f21d9adc3e17.webp)

✅ Magsaliksik. Kung marami kang IoT device, paano mo matitiyak na kayang pangasiwaan ng iyong MQTT broker ang lahat ng mensahe?

### Ikonekta ang iyong IoT device sa MQTT

Ang unang hakbang sa pagdaragdag ng kontrol sa Internet sa iyong ilaw-panggabi ay ikonekta ito sa isang MQTT broker.

#### Gawain

Ikonekta ang iyong device sa isang MQTT broker.

Sa bahaging ito ng aralin, ikokonekta mo sa Internet ang iyong IoT na ilaw-panggabi para makontrol ito nang malayuan. Sa bandang huli ng araling ito, magpapadala ang iyong IoT device ng mensahe ng telemetry sa pamamagitan ng MQTT sa isang pampublikong MQTT broker, na naglalaman ng antas ng liwanag. Makukuha ito ng ilang server code na isusulat mo. Susuriin ng code na ito ang antas ng liwanag at magpapadala ng mensahe ng command pabalik sa device para utusang buksan o patayin ang LED.

Maaaring gamitin sa totoong mundo ang ganitong setup para mangalap ng data mula sa maraming sensor ng liwanag bago magpasya kung bubuksan ang mga ilaw, sa isang lugar na maraming ilaw gaya ng istadyum. Maiiwasan nitong buksan ang mga ilaw kung isang sensor lang ang natakpan ng ulap o ibon, samantalang sapat naman ang liwanag na nakita ng iba pang mga sensor.

✅ Anong iba pang sitwasyon ang mangangailangan ng pagsusuri sa data mula sa maraming sensor bago magpadala ng mga command?

Sa halip na harapin ang mga komplikasyon ng pagse-set up ng MQTT broker bilang bahagi ng gawaing ito, maaari kang gumamit ng pampublikong test server na nagpapatakbo ng [Eclipse Mosquitto](https://www.mosquitto.org), isang open-source na MQTT broker. Pampublikong magagamit ang test broker na ito sa [test.mosquitto.org](https://test.mosquitto.org), at hindi kailangang gumawa ng account para magamit ito kaya mainam itong kasangkapan sa pagsubok ng mga MQTT client at server.

> 💁 Pampubliko at hindi ligtas ang test broker na ito. Maaaring may sinumang nakikinig sa mga ipinapadala mo, kaya hindi ito dapat gamitin sa anumang data na kailangang manatiling pribado

![Flow chart ng gawain na nagpapakita ng pagbasa at pagsusuri sa antas ng liwanag, at pagkontrol sa LED](../../../../../translated_images/tl/assignment-1-internet-flow.3256feab5f052fd2.webp)

Sundin ang naaangkop na hakbang sa ibaba para ikonekta ang iyong device sa MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-mqtt.md)

### Mas malalim na pagtalakay sa MQTT

Maaaring magkaroon ng herarkiya ang mga paksa, at maaaring mag-subscribe ang mga client sa iba't ibang antas ng herarkiya gamit ang mga wildcard. Halimbawa, maaari kang magpadala ng mga mensahe ng telemetry tungkol sa temperatura sa `/telemetry/temperature` paksa at mga mensahe tungkol sa halumigmig sa `/telemetry/humidity` paksa, at pagkatapos ay mag-subscribe sa iyong cloud app sa `/telemetry/*` paksa para matanggap ang mga mensahe ng telemetry tungkol sa temperatura at halumigmig.

Maaaring ipadala ang mga mensahe na may antas ng kalidad ng serbisyo (QoS), na tumutukoy sa katiyakang matatanggap ang mensahe.

* Pinakamaraming isang beses — isang beses lang ipinapadala ang mensahe at wala nang karagdagang hakbang ang client at broker para kumpirmahing naihatid ito (ipadala at kalimutan).
* Kahit isang beses — paulit-ulit na muling ipinapadala ng nagpadala ang mensahe hanggang sa matanggap ang pagkumpirma (kumpirmadong paghahatid).
* Eksaktong isang beses — nagsasagawa ng dalawang yugtong pagkakamayan ang nagpadala at tumanggap para matiyak na iisang kopya lang ng mensahe ang matatanggap (tiyak na paghahatid).

✅ Anong mga sitwasyon ang maaaring mangailangan ng mensaheng may tiyak na paghahatid sa halip na mensaheng ipinapadala at kinakalimutan?

Bagama't Message Queueing ang pangalan nito (na siyang pinagmulan ng mga inisyal na MQTT), hindi talaga nito sinusuportahan ang mga pila ng mensahe. Ibig sabihin, kapag nadiskonekta ang isang client at muling kumonekta, hindi nito matatanggap ang mga mensaheng ipinadala habang hindi ito nakakonekta, maliban sa mga mensaheng sinimulan na nitong iproseso gamit ang proseso ng QoS. Maaaring lagyan ng retained flag ang mga mensahe. Kapag ginawa ito, iimbak ng MQTT broker ang huling mensaheng ipinadala sa isang paksang may ganitong flag at ipapadala ito sa sinumang client na mag-subscribe sa paksa sa hinaharap. Sa ganitong paraan, palaging makukuha ng mga client ang pinakabagong mensahe.

Sinusuportahan din ng MQTT ang function na keep alive na sumusuri kung aktibo pa rin ang koneksyon sa mahahabang pagitan ng mga mensahe.

> 🦟 [May MQTT broker ang Mosquitto mula sa Eclipse Foundation](https://mosquitto.org) na libre at maaari mong patakbuhin mismo para mag-eksperimento sa MQTT. Mayroon din itong pampublikong MQTT broker na magagamit mo para subukan ang iyong code, na naka-host sa [test.mosquitto.org](https://test.mosquitto.org).

Maaaring pampubliko at bukas ang mga koneksyon sa MQTT, o naka-encrypt at ligtas gamit ang mga username at password o certificate.

> 💁 Nakikipag-ugnayan ang MQTT sa pamamagitan ng TCP/IP, ang kaparehong pinagbabatayang network protocol na ginagamit ng HTTP, pero sa ibang port. Maaari mo ring gamitin ang MQTT sa pamamagitan ng websockets para makipag-ugnayan sa mga web app na tumatakbo sa browser, o sa mga sitwasyong hinaharangan ng mga firewall o iba pang panuntunan sa network ang mga karaniwang koneksyon sa MQTT.

## Telemetry

Nagmula ang salitang telemetry sa mga salitang-ugat na Griyego na nangangahulugang sumukat nang malayuan. Ang telemetry ay ang pangangalap ng data mula sa mga sensor at pagpapadala nito sa cloud.

> 💁 Isa sa mga pinakaunang telemetry device ay naimbento sa France noong 1874 at nagpapadala ito ng real-time na impormasyon tungkol sa lagay ng panahon at kapal ng niyebe mula Mont Blanc papuntang Paris. Gumamit ito ng mga pisikal na kawad dahil hindi pa magagamit noon ang mga wireless na teknolohiya.

Balikan natin ang halimbawa ng smart thermostat mula sa Aralin 1.

![Thermostat na nakakonekta sa Internet at gumagamit ng maraming sensor sa mga kuwarto](../../../../../translated_images/tl/telemetry.21e5d8b97649d2eb.webp)

May mga sensor ng temperatura ang thermostat para mangalap ng telemetry. Malamang na may isang sensor ng temperatura itong nakapaloob, at maaari rin itong kumonekta sa maraming panlabas na sensor ng temperatura gamit ang wireless na protocol gaya ng [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Narito ang isang halimbawa ng data ng telemetry na maaari nitong ipadala:

| Pangalan | Halaga | Paglalarawan |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Temperaturang sinukat ng nakapaloob na sensor ng temperatura ng thermostat |
| `livingroom_temperature` | 19°C | Temperaturang sinukat ng remote na sensor ng temperatura na pinangalanang `livingroom` para matukoy kung saang kuwarto ito naroroon |
| `bedroom_temperature` | 21°C | Temperaturang sinukat ng remote na sensor ng temperatura na pinangalanang `bedroom` para matukoy kung saang kuwarto ito naroroon |

Magagamit ng serbisyo sa cloud ang data ng telemetry na ito para magpasya kung anong mga command ang ipapadala upang kontrolin ang pampainit.

### Magpadala ng telemetry mula sa iyong IoT device

Ang susunod na hakbang sa pagdaragdag ng kontrol sa Internet sa iyong ilaw-panggabi ay ipadala ang telemetry ng antas ng liwanag sa MQTT broker gamit ang paksa ng telemetry.

#### Gawain — magpadala ng telemetry mula sa iyong IoT device

Magpadala ng telemetry ng antas ng liwanag sa MQTT broker.

Ipinapadala ang data na naka-encode bilang JSON — daglat ng JavaScript Object Notation, isang pamantayan para mag-encode ng data bilang teksto gamit ang mga pares na key/value.

✅ Kung hindi ka pa nakagamit ng JSON, maaari kang matuto pa tungkol dito sa [dokumentasyon ng JSON.org](https://www.json.org/).

Sundin ang naaangkop na hakbang sa ibaba para magpadala ng telemetry mula sa iyong device papunta sa MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-telemetry.md)

### Tumanggap ng telemetry mula sa MQTT broker

Walang saysay ang pagpapadala ng telemetry kung walang nakikinig dito sa kabilang panig. Kailangang may nakikinig sa telemetry ng antas ng liwanag para maproseso ang data. Ang ganitong 'server' code ang karaniwang ipinapadala mo sa isang serbisyo sa cloud bilang bahagi ng mas malaking IoT application, pero dito ay lokal mong patatakbuhin ang code sa iyong computer (o sa iyong Pi kung doon ka mismo nagko-code). Binubuo ang server code ng Python app na nakikinig sa mga mensahe ng telemetry ng antas ng liwanag gamit ang MQTT. Sa bandang huli ng araling ito, gagawin mo itong tumugon ng mensahe ng command na nagtuturo kung bubuksan o papatayin ang LED.

✅ Magsaliksik: Ano ang nangyayari sa mga mensahe ng MQTT kapag walang nakikinig?

#### I-install ang Python at VS Code

Kung hindi pa naka-install sa iyong computer ang Python at VS Code, kakailanganin mong i-install ang dalawa para maisulat ang server code. Kung gumagamit ka ng virtual na IoT device o nagtatrabaho sa iyong Raspberry Pi, maaari mong laktawan ang hakbang na ito dahil dapat ay naka-install at naka-configure na ang mga ito.

##### Gawain — i-install ang Python at VS Code

I-install ang Python at VS Code.

1. I-install ang Python. Sumangguni sa [pahina ng mga download ng Python](https://www.python.org/downloads/) para sa mga tagubilin kung paano i-install ang pinakabagong bersyon ng Python.

1. I-install ang Visual Studio Code (VS Code). Ito ang editor na gagamitin mo para isulat sa Python ang code para sa iyong virtual na device. Sumangguni sa [dokumentasyon ng VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para sa mga tagubilin kung paano i-install ang VS Code.

    > 💁 Malaya kang gumamit ng anumang Python IDE o editor sa mga araling ito kung may gusto kang gamitin, pero ibabatay sa paggamit ng VS Code ang mga tagubilin sa aralin.

1. I-install ang extension na Pylance para sa VS Code. Isa itong extension para sa VS Code na nagbibigay ng suporta sa wikang Python. Sumangguni sa [dokumentasyon ng extension na Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para sa mga tagubilin kung paano i-install ang extension na ito sa VS Code.

#### I-configure ang virtual na kapaligiran ng Python

Isa sa mga makapangyarihang feature ng Python ang kakayahang mag-install ng [mga package ng pip](https://pypi.org) — mga package na naglalaman ng code na isinulat ng ibang tao at inilathala sa Internet. Maaari kang mag-install ng package ng pip sa iyong computer gamit ang iisang command, at pagkatapos ay gamitin ang package na iyon sa iyong code. Gagamit ka ng pip para mag-install ng package na makikipag-ugnayan sa pamamagitan ng MQTT.

Bilang default, kapag nag-install ka ng package, magagamit ito saanman sa computer mo, at maaari itong magdulot ng mga problema sa mga bersyon ng package—halimbawa, maaaring umasa ang isang application sa isang bersyon ng package na masisira kapag nag-install ka ng bagong bersyon para sa ibang application. Para maiwasan ang problemang ito, maaari kang gumamit ng [virtual na kapaligiran ng Python](https://docs.python.org/3/library/venv.html), na sa diwa nito ay kopya ng Python sa isang nakalaang folder; kapag nag-install ka ng mga pip package, sa folder lang na iyon mai-install ang mga ito.

##### Gawain - mag-configure ng virtual na kapaligiran ng Python

Mag-configure ng virtual na kapaligiran ng Python at mag-install ng mga MQTT pip package.

1. Mula sa iyong terminal o command line, patakbuhin ang sumusunod sa lokasyong gusto mo upang gumawa at pumunta sa isang bagong direktoryo:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Ngayon, patakbuhin ang sumusunod upang gumawa ng virtual na kapaligiran sa `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Kailangan mong tahasang tawagin ang `python3` upang gumawa ng virtual na kapaligiran kung sakaling naka-install din ang Python 2 bukod sa Python 3 (pinakabagong bersyon). Kung naka-install ang Python2, ang pagtawag sa `python` ay gagamit ng Python 2 sa halip na Python 3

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

    > 💁 Patakbuhin ang mga command na ito sa lokasyong pinatakbuhan mo ng command para gumawa ng virtual na kapaligiran. Hindi mo kailanman kailangang pumunta sa `.venv` folder; palaging patakbuhin ang activate command at anumang command para mag-install ng mga package o magpatakbo ng code mula sa folder kung nasaan ka noong ginawa mo ang virtual na kapaligiran.

1. Kapag na-activate na ang virtual na kapaligiran, ang default na `python` command ay magpapatakbo ng bersyon ng Python na ginamit sa paggawa ng virtual na kapaligiran. Patakbuhin ang sumusunod upang malaman ang bersyon:

    ```sh
    python --version
    ```

    Magiging kahalintulad ng sumusunod ang output:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Gumamit ng bersyon ng Python na kasalukuyang sinusuportahan. Nangangailangan ang Paho-MQTT 2 ng Python 3.7 o mas bago. Kung masyadong luma ang Python mo, mag-install ng sinusuportahang bersyon at muling gawin ang virtual na kapaligirang ito.

1. Patakbuhin ang sumusunod na mga command upang i-install ang pip package para sa [Paho-MQTT](https://pypi.org/project/paho-mqtt/), isang sikat na MQTT library.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Sa virtual na kapaligiran lang mai-install ang pip package na ito; hindi ito magagamit sa labas nito.

#### Isulat ang code ng server

Maaari nang isulat sa Python ang code ng server.

##### Gawain - isulat ang code ng server

Isulat ang code ng server.

1. Mula sa iyong terminal o command line, patakbuhin ang sumusunod sa loob ng virtual na kapaligiran upang gumawa ng Python file na pinangalanang `app.py`:

    * Sa Windows, patakbuhin:

        ```cmd
        type nul > app.py
        ```

    * Sa macOS o Linux, patakbuhin:

        ```cmd
        touch app.py
        ```

1. Buksan ang kasalukuyang folder sa VS Code:

    ```sh
    code .
    ```

1. Kapag nagbukas ang VS Code, ia-activate nito ang virtual na kapaligiran ng Python. Ipapakita ito sa status bar sa ibaba:

    ![Ipinapakita ng VS Code ang napiling virtual na kapaligiran](../../../../../translated_images/tl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Kung tumatakbo na ang VS Code Terminal nang magsimula ang VS Code, hindi pa naka-activate rito ang virtual na kapaligiran. Pinakamadaling isara ang terminal gamit ang **Isara ang aktibong instance ng terminal** button:

    ![Button na Isara ang aktibong instance ng terminal sa VS Code](../../../../../translated_images/tl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Magbukas ng bagong VS Code Terminal sa pamamagitan ng pagpili sa *Terminal -> New Terminal, o pagpindot sa `` CTRL+` ``. Ilo-load ng bagong terminal ang virtual na kapaligiran, at makikita sa terminal ang tawag para i-activate ito. Makikita rin sa prompt ang pangalan ng virtual na kapaligiran (`.venv`) :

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

    Palitan ang `<ID>` sa linya 6 ng natatanging ID na ginamit mo noong ginawa mo ang code ng device mo.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Mula sa VS Code terminal, patakbuhin ang sumusunod upang patakbuhin ang Python app mo:

    ```sh
    python app.py
    ```

    Magsisimulang makinig ang app sa mga mensahe mula sa IoT device.

1. Tiyaking tumatakbo at nagpapadala ng mga telemetry message ang device mo. Baguhin ang antas ng liwanag na nadedetek ng pisikal o virtual mong device. Ipi-print sa terminal ang mga natatanggap na mensahe.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Kailangang tumatakbo ang app.py file sa virtual na kapaligirang nightlight upang matanggap ng app.py file sa virtual na kapaligirang nightlight-server ang mga ipinapadalang mensahe.

> 💁 Makikita mo ang code na ito sa [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) folder.

### Gaano kadalas dapat magpadala ng telemetry?

Mahalagang isaalang-alang sa telemetry kung gaano kadalas susukatin at ipapadala ang data. Ang sagot: depende ito. Kung madalas kang magsukat, mas mabilis kang makatutugon sa mga pagbabago sa mga sukat, pero mas malakas kumonsumo ng kuryente, mas malaki ang bandwidth na magagamit at mas maraming data ang mabubuo, kaya mangangailangan ng mas maraming cloud resource para maproseso ito. Dapat sapat ang dalas ng pagsukat, pero hindi sobra-sobra.

Para sa thermostat, malamang na higit pa sa sapat ang pagsukat kada ilang minuto dahil hindi naman ganoon kadalas nagbabago ang temperatura. Kung isang beses lang sa isang araw ka magsusukat, maaaring mapainit mo ang bahay mo para sa temperatura sa gabi kahit katanghaliang-tapat at maaraw. Samantala, kung bawat segundo ka magsusukat, libu-libong di-kailangang dobleng sukat ng temperatura ang makukuha mo na uubos sa bilis at bandwidth ng Internet ng mga user (isang problema para sa mga taong limitado ang bandwidth plan), mas malakas kumonsumo ng kuryente—na maaaring maging problema para sa mga device na pinapagana ng baterya gaya ng mga remote sensor—at tataas ang gastos sa cloud computing resources ng provider para iproseso at iimbak ang mga ito.

Kung minomonitor mo ang data mula sa isang makinarya sa pabrika na maaaring magdulot ng malaking pinsala at milyun-milyong dolyar na lugi kapag pumalya, maaaring kailangang magsukat nang ilang beses bawat segundo. Mas mabuting masayang ang bandwidth kaysa hindi mapansin ang telemetry na nagpapahiwatig na kailangang ihinto at kumpunihin ang makina bago ito masira.

> 💁 Sa ganitong sitwasyon, maaari mong isaalang-alang ang paggamit ng edge device para iproseso muna ang telemetry at mabawasan ang pag-asa sa Internet.

### Pagkawala ng koneksiyon

Maaaring hindi maaasahan ang mga koneksiyon sa Internet at karaniwan ang mga outage. Ano ang dapat gawin ng IoT device sa ganitong mga pagkakataon—iwaksi ba nito ang data, o itago ito hanggang maibalik ang koneksiyon? Muli, depende ito.

Para sa thermostat, malamang na puwedeng iwaksi ang data kapag nakakuha na ng bagong sukat ng temperatura. Walang pakialam ang sistema ng pag-init na 20 minuto ang nakaraan ay 20.5°C kung 19°C na ang temperatura ngayon. Ang temperatura sa kasalukuyan ang magtatakda kung dapat bang bukas o sarado ang pampainit.

Para sa makinarya, maaaring gusto mong panatilihin ang data, lalo na kung ginagamit ito upang maghanap ng mga trend. May mga machine learning model na nakakatukoy ng mga anomalya sa mga stream ng data sa pamamagitan ng pagsusuri sa data mula sa isang takdang yugto ng panahon (gaya ng nakaraang isang oras) at pagtukoy sa hindi pangkaraniwang data. Madalas itong ginagamit para sa predictive maintenance, upang maghanap ng mga palatandaang maaaring may masira sa lalong madaling panahon para maayos o mapalitan ito bago mangyari iyon. Maaaring gusto mong ipadala ang bawat piraso ng telemetry mula sa makina upang masuri ang mga anomalya. Kaya kapag nakakonekta muli ang IoT device, ipapadala nito ang lahat ng telemetry na nabuo habang walang Internet.

Dapat ding isaalang-alang ng mga taga-disenyo ng IoT device kung magagamit ang device kapag walang Internet o nawalan ng signal dahil sa lokasyon nito. Dapat makagawa ng ilang limitadong desisyon ang smart thermostat para kontrolin ang pag-init kahit hindi ito makapagpadala ng telemetry sa cloud dahil sa outage.

[![Nasira ang Ferrari na ito dahil may sumubok mag-upgrade rito sa ilalim ng lupa, kung saan walang signal ng cellphone](../../../../../translated_images/tl/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Upang mahawakan ng MQTT ang pagkawala ng koneksiyon, kailangang tiyakin ng device at ng code ng server na maihahatid ang mga mensahe kung kinakailangan. Halimbawa, maaaring kailanganing tumugon sa lahat ng ipinadalang mensahe gamit ang karagdagang mga mensahe sa isang reply topic; kung walang tugon, manu-manong ilalagay ang mga ito sa pila upang maipadala muli sa ibang pagkakataon.

## Mga command

Mga mensaheng ipinapadala ng cloud sa isang device ang mga command upang utusan itong gumawa ng isang bagay. Kadalasan, may kinalaman ito sa pagbibigay ng ilang uri ng output sa pamamagitan ng actuator, pero maaari rin itong maging tagubilin para sa device mismo, gaya ng mag-reboot o kumuha ng karagdagang telemetry at ibalik ito bilang tugon sa command.

![Isang thermostat na nakakonekta sa Internet at tumatanggap ng command na buksan ang pampainit](../../../../../translated_images/tl/commands.d6c06bbbb3a02cce.webp)

Maaaring makatanggap ang thermostat ng command mula sa cloud upang buksan ang pampainit. Batay sa telemetry data mula sa lahat ng sensor, kapag napagpasiyahan ng cloud service na dapat nakabukas ang pampainit, ipapadala nito ang kaugnay na command.

### Magpadala ng mga command sa MQTT broker

Ang susunod na hakbang para sa nightlight na kontrolado sa Internet ay magpadala ang code ng server ng command pabalik sa IoT device upang kontrolin ang ilaw batay sa mga antas ng liwanag na nadedetek nito.

1. Buksan ang code ng server sa VS Code

1. Idagdag ang sumusunod na linya pagkatapos ideklara ang `client_telemetry_topic` upang tukuyin kung saang topic ipapadala ang mga command:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Idagdag ang sumusunod na code sa dulo ng `handle_telemetry` function:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Nagpapadala ito ng JSON message sa command topic na may halagang `led_on` na itinatakda sa true o false depende kung mas mababa sa 300 ang liwanag o hindi. Kung mas mababa sa 300 ang liwanag, ipapadala ang true upang utusan ang device na buksan ang LED.

1. Patakbuhin ang code gaya ng dati

1. Baguhin ang mga antas ng liwanag na nadedetek ng pisikal o virtual mong device. Isusulat sa terminal ang mga natatanggap na mensahe at ipinapadalang command:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Ipinapadala ang telemetry at mga command sa tig-iisang topic. Nangangahulugan ito na lalabas sa iisang telemetry topic ang telemetry mula sa maraming device, at lalabas sa iisang commands topic ang mga command para sa maraming device. Kung gusto mong magpadala ng command sa isang partikular na device, maaari kang gumamit ng maraming topic na pinangalanan gamit ang natatanging device ID, gaya ng `/commands/device1`, `/commands/device2`. Sa gayon, makikinig ang isang device sa mga mensaheng para lamang dito.

> 💁 Makikita mo ang code na ito sa [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) folder.

### Pangasiwaan ang mga command sa IoT device

Ngayong nagpapadala na ng mga command mula sa server, maaari ka nang magdagdag ng code sa IoT device upang pangasiwaan ang mga ito at kontrolin ang LED.

Sundin ang kaugnay na hakbang sa ibaba upang makinig sa mga command mula sa MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Single-board computer - Raspberry Pi/Virtual na IoT device](single-board-computer-commands.md)

Kapag naisulat at tumatakbo na ang code na ito, subukang baguhin ang mga antas ng liwanag. Panoorin ang output mula sa server at device, at tingnan ang LED habang binabago mo ang mga antas ng liwanag.

### Pagkawala ng koneksiyon

Ano ang dapat gawin ng cloud service kung kailangan nitong magpadala ng command sa isang IoT device na offline? Muli, depende ito.

Kung pinapalitan ng pinakabagong command ang nauna, malamang na puwedeng balewalain ang mga naunang command. Kung magpadala ang cloud service ng command na buksan ang pampainit at pagkatapos ay magpadala ng command na patayin ito, puwedeng balewalain at huwag nang ipadala muli ang command na magbukas.

Kung kailangang iproseso nang sunod-sunod ang mga command—gaya ng iangat ang braso ng robot at pagkatapos ay isara ang pang-ipit—kailangang ipadala ang mga ito ayon sa pagkakasunod-sunod kapag naibalik na ang koneksiyon.

✅ Paano matitiyak ng code ng device o server na palaging maipapadala at mapangangasiwaan nang sunod-sunod ang mga command sa MQTT kung kinakailangan?

---

## 🚀 Hamon

Sa hamon sa nakaraang tatlong aralin, ilista ang pinakamaraming IoT device na makakaya mong makita sa bahay, paaralan o pinagtatrabahuhan mo. Tukuyin kung ginawa ang mga ito gamit ang microcontroller o single-board computer, o kombinasyon ng dalawa, at pag-isipan kung anong mga sensor at actuator ang ginagamit ng mga ito.

Para sa mga device na ito, pag-isipan kung anong mga mensahe ang maaaring ipinapadala o tinatanggap ng mga ito. Anong telemetry ang ipinapadala ng mga ito? Anong mga mensahe o command ang maaaring matanggap ng mga ito? Sa palagay mo ba ay ligtas ang mga ito?

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Pagbabalik-aral at Sariling Pag-aaral

Magbasa pa tungkol sa MQTT sa [pahina ng MQTT sa Wikipedia](https://wikipedia.org/wiki/MQTT).

Subukang magpatakbo ng MQTT broker nang mag-isa gamit ang [Mosquitto](https://www.mosquitto.org) at kumonekta rito mula sa iyong IoT device at code ng server.

> 💁 Tip - bilang default, hindi pinapayagan ng Mosquitto ang mga anonymous na koneksyon (ibig sabihin, pagkonekta nang walang username at password), at hindi nito pinapayagan ang mga koneksyon mula sa labas ng computer kung saan ito tumatakbo.
> Maaari mo itong ayusin gamit ang isang [`mosquitto.conf` file ng configuration](https://www.mosquitto.org/man/mosquitto-conf-5.html) na may sumusunod:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Takdang-aralin

[Ihambing ang MQTT sa iba pang mga protocol ng komunikasyon at ilahad ang mga pagkakatulad at pagkakaiba](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->