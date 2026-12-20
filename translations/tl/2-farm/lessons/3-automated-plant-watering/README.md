# Awtomatikong pagdidilig ng halaman

![Pangkalahatang sketchnote ng araling ito](../../../../../translated_images/tl/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Itinuro ang araling ito bilang bahagi ng [serye ng Proyekto 2 ng IoT for Beginners — Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) mula sa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Awtomatikong pagdidilig ng halaman gamit ang IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Panimula

Sa nakaraang aralin, natutuhan mo kung paano subaybayan ang halumigmig ng lupa. Sa araling ito, matututuhan mo kung paano buuin ang mga pangunahing bahagi ng isang awtomatikong sistema ng pagdidilig na tumutugon sa halumigmig ng lupa. Matututuhan mo rin ang tungkol sa tiyempo—kung paanong maaaring matagalan bago tumugon ang mga sensor sa mga pagbabago, at kung paanong maaaring matagalan ang mga actuator bago mabago ang mga katangiang sinusukat ng mga sensor.

Tatalakayin sa araling ito ang:

* [Pagkontrol sa mga aparatong nangangailangan ng mataas na power gamit ang IoT device na mababa ang power](#control-high-power-devices-from-a-low-power-iot-device)
* [Pagkontrol sa relay](#control-a-relay)
* [Pagkontrol sa iyong halaman gamit ang MQTT](#control-a-relay)
* [Pagtatantiya sa tiyempo ng sensor at actuator](#sensor-and-actuator-timing)
* [Pagdaragdag ng tiyempo sa server na kumokontrol sa iyong halaman](#add-timing-to-your-plant-control-server)

## Pagkontrol sa mga aparatong nangangailangan ng mataas na power gamit ang IoT device na mababa ang power

Gumagamit ang mga IoT device ng mababang boltahe. Sapat ito para sa mga sensor at actuator na mababa ang power gaya ng mga LED, pero napakababa nito para makontrol ang mas malalaking hardware, gaya ng water pump na ginagamit sa irigasyon. Kahit ang maliliit na pump na maaari mong gamitin sa mga halamang pambahay ay kumokonsumo ng sobrang lakas ng kuryente para sa isang IoT dev kit at masusunog nito ang board.

> 🎓 Ang kuryenteng dumadaloy sa isang circuit, na sinusukat sa amperes (A), ay ang dami ng kuryenteng dumadaloy sa isang circuit. Ang boltahe ang nagbibigay ng tulak, at ang current ang sukat ng itinutulak. Maaari kang magbasa pa tungkol sa current sa [pahina ng electric current sa Wikipedia](https://wikipedia.org/wiki/Electric_current).

Ang solusyon dito ay magkabit ng pump sa hiwalay na power supply at gumamit ng actuator para buksan ang pump, katulad ng pagbukas mo ng ilaw. Napakaliit na lakas lang ang kailangan (sa anyo ng enerhiyang nasa katawan mo) para maigalaw ng daliri mo ang switch, at dahil dito, naikokonekta ang ilaw sa kuryente ng mains na may boltahe na 110v/240v.

![Binubuksan ng switch ng ilaw ang kuryente papunta sa ilaw](../../../../../translated_images/tl/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Kuryente ng mains](https://wikipedia.org/wiki/Mains_electricity) ang tawag sa kuryenteng naihahatid sa mga tahanan at negosyo sa pamamagitan ng pambansang imprastraktura sa maraming panig ng mundo.

✅ Karaniwang nakapagbibigay ang mga IoT device ng 3.3V o 5V, sa kuryenteng mas mababa sa 1 ampere (1A) na current. Ihambing ito sa kuryente ng mains na karaniwang may boltahe na 230V (120V sa Hilagang Amerika at 100V sa Japan), at nakapagbibigay ng power sa mga aparatong kumokonsumo ng 30A.

May ilang uri ng actuator na kayang gawin ito, kabilang ang mga mekanikal na aparatong ikinakabit sa mga dati nang switch at gumagaya sa pag-on ng mga ito gamit ang daliri. Ang pinakakaraniwang ginagamit ay relay.

### Mga relay

Ang relay ay isang elektromechanical switch na nagko-convert ng electrical signal tungo sa mekanikal na galaw na nagpapaandar ng switch. Electromagnet ang pangunahing bahagi ng relay.

> 🎓 [Ang mga electromagnet](https://wikipedia.org/wiki/Electromagnet) ay mga magnet na nalilikha kapag pinadaloy ang kuryente sa isang paikot na kawad. Kapag binuksan ang kuryente, nagiging magnetiko ang paikot na kawad. Kapag pinatay ang kuryente, nawawala ang pagiging magnetiko nito.

![Kapag naka-on, lumilikha ng magnetic field ang electromagnet at binubuksan nito ang switch para sa output circuit](../../../../../translated_images/tl/relay-on.4db16a0fd6b66926.webp)

Sa isang relay, pinapagana ng control circuit ang electromagnet. Kapag naka-on ang electromagnet, hinihila nito ang isang pingga na nagpapagalaw sa switch, na nagdurugtong sa isang pares ng contact at bumubuo sa output circuit.

![Kapag naka-off, hindi lumilikha ng magnetic field ang electromagnet, kaya pinapatay nito ang switch para sa output circuit](../../../../../translated_images/tl/relay-off.c34a178a2960fecd.webp)

Kapag naka-off ang control circuit, namamatay ang electromagnet, bumibitaw ang pingga at bumubukas ang mga contact, kaya napapatay ang output circuit. Mga digital actuator ang mga relay—binubuksan ito ng mataas na signal, at pinapatay ng mababang signal.

Maaaring gamitin ang output circuit para magbigay ng power sa karagdagang hardware, gaya ng sistema ng irigasyon. Maaaring buksan ng IoT device ang relay para makumpleto ang output circuit na nagbibigay ng power sa sistema ng irigasyon at madiligan ang mga halaman. Pagkatapos, maaaring patayin ng IoT device ang relay para putulin ang power sa sistema ng irigasyon at patayin ang agos ng tubig.

![Binubuksan ng relay ang pump na nagpapadala ng tubig sa halaman](../../../../../images/strawberry-pump.gif)

Sa video sa itaas, binubuksan ang isang relay. umiilaw ang LED sa relay para ipakitang naka-on ito (may mga LED ang ilang relay board para ipakita kung naka-on o naka-off ang relay), at ipinadadala ang power sa pump para umandar ito at magbomba ng tubig sa halaman.

> 💁 Magagamit din ang mga relay para magpalipat-lipat sa pagitan ng dalawang output circuit, sa halip na basta buksan at patayin ang isa. Habang gumagalaw ang pingga, inililipat nito ang switch mula sa pagkumpleto sa isang output circuit tungo sa pagkumpleto sa ibang output circuit. Karaniwang iisa ang pinagsasaluhang power connection o ground connection ng mga ito.

✅ Magsaliksik: Maraming uri ng relay, na nagkakaiba-iba, halimbawa, kung binubuksan o pinapatay ng control circuit ang relay kapag may power, o kung marami itong output circuit. Alamin ang tungkol sa iba't ibang uring ito.

Kapag gumagalaw ang pingga, karaniwan mong maririnig ang pagdikit nito sa electromagnet sa pamamagitan ng malinaw na tunog na klik.

> 💁 Maaaring ikabit ang relay sa paraang talagang napuputol ang power sa relay kapag nagkakaroon ng koneksyon, kaya namamatay ito. Pagkatapos, bumabalik ang power sa relay at muli itong bumubukas, at nagpapatuloy ito nang paulit-ulit. Dahil dito, napakabilis ng pagklik ng relay at gumagawa ito ng ugong. Ganito gumagana ang ilan sa mga unang buzzer na ginamit sa mga de-kuryenteng doorbell.

### Power ng relay

Hindi nangangailangan ng malaking power ang electromagnet para umandar at hilahin ang pingga. Makokontrol ito gamit ang 3.3V o 5V na output mula sa IoT dev kit. Mas malaki ang kayang dalhing power ng output circuit, depende sa relay, kabilang ang boltahe ng mains o mas mataas pang power para sa industriyal na paggamit. Sa ganitong paraan, makokontrol ng IoT Dev kit ang isang sistema ng irigasyon, mula sa maliit na pump para sa iisang halaman hanggang sa napakalaking sistemang pang-industriya para sa isang buong komersiyal na sakahan.

![Grove relay na may mga label para sa control circuit, output circuit at relay](../../../../../translated_images/tl/grove-relay-labelled.293e068f5c3c2a19.webp)

Ipinapakita sa larawan sa itaas ang isang Grove relay. Kumokonekta ang control circuit sa isang IoT device at binubuksan o pinapatay nito ang relay gamit ang 3.3V o 5V. May dalawang terminal ang output circuit; maaaring power o ground ang alinman sa mga ito. Kaya ng output circuit ang hanggang 250V sa 10A, na sapat para sa iba't ibang aparatong pinapagana ng mains. Makakakuha ka ng mga relay na kayang humawak ng mas mataas pang power.

![Pump na ikinabit sa pamamagitan ng relay](../../../../../translated_images/tl/pump-wired-to-relay.66c5cfc0d8918990.webp)

Sa larawan sa itaas, dumadaloy ang power papunta sa pump sa pamamagitan ng relay. May pulang kawad na nagdurugtong sa terminal na +5V ng USB power supply at sa isang terminal ng output circuit ng relay, at may isa pang pulang kawad na nagdurugtong sa kabilang terminal ng output circuit at sa pump. Ikinokonekta naman ng itim na kawad ang pump sa ground ng USB power supply. Kapag bumukas ang relay, nakukumpleto nito ang circuit at nagpapadala ng 5V sa pump, kaya umaandar ito.

## Pagkontrol sa relay

Makokontrol mo ang relay mula sa iyong IoT Dev kit.

### Gawain — pagkontrol sa relay

Sundin ang nauugnay na gabay para makontrol ang relay gamit ang iyong IoT device:

* [Arduino — Wio Terminal](wio-terminal-relay.md)
* [Single-board computer — Raspberry Pi](pi-relay.md)
* [Single-board computer — Virtual device](virtual-device-relay.md)

## Pagkontrol sa iyong halaman gamit ang MQTT

Sa ngayon, direktang kinokontrol ng IoT device mo ang relay batay sa iisang pagbasa ng halumigmig ng lupa. Sa isang komersiyal na sistema ng irigasyon, nakasentralisa ang lohika ng pagkontrol. Dahil dito, makapagpapasya ito kung kailan didilig gamit ang datos mula sa maraming sensor, at mababago ang anumang configuration sa iisang lugar lang. Para gayahin ito, makokontrol mo ang relay gamit ang MQTT.

### Gawain — pagkontrol sa relay gamit ang MQTT

1. Idagdag ang mga nauugnay na MQTT library/pip package at code sa iyong `soil-moisture-sensor` proyekto para kumonekta sa MQTT. Pangalanan ang client ID bilang `soilmoisturesensor_client` na sinusundan ng iyong ID.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pagkonekta sa MQTT sa proyekto 1, aralin 4 kung kinakailangan](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Idagdag ang nauugnay na code ng device para magpadala ng telemetry gamit ang mga setting ng halumigmig ng lupa. Para sa telemetry message, pangalanan ang property na `soil_moisture`.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pagpapadala ng telemetry sa MQTT sa proyekto 1, aralin 4 kung kinakailangan](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Gumawa ng lokal na server code na magsu-subscribe sa telemetry at magpapadala ng command para makontrol ang relay, sa isang folder na pinangalanang `soil-moisture-sensor-server`. Pangalanan ang property sa command message na `relay_on`, at itakda ang client ID bilang `soilmoisturesensor_server` na sinusundan ng iyong ID. Panatilihin ang parehong istruktura gaya ng server code na ginawa mo para sa proyekto 1, aralin 4, dahil magdaragdag ka pa sa code na ito mamaya sa araling ito.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pagpapadala ng telemetry sa MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) at [pagpapadala ng mga command gamit ang MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) sa proyekto 1, aralin 4 kung kinakailangan.

1. Idagdag ang nauugnay na code ng device para makontrol ang relay gamit ang mga natanggap na command, at gamitin ang property na `relay_on` mula sa message. Magpadala ng true para sa `relay_on` kung ang `soil_moisture` ay mas mataas sa 450; kung hindi, magpadala ng false, gaya rin ng lohikang idinagdag mo kanina para sa IoT device.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pagtugon sa mga command mula sa MQTT sa proyekto 1, aralin 4 kung kinakailangan](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Makikita mo ang code na ito sa folder na [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Tiyaking tumatakbo ang code sa iyong device at lokal na server, at subukan ito sa pamamagitan ng pagbabago sa antas ng halumigmig ng lupa. Maaari mong baguhin ang mga value na ipinapadala ng virtual sensor, o baguhin ang halumigmig ng lupa sa pamamagitan ng pagdaragdag ng tubig o pag-alis ng sensor sa lupa.

## Pagtatantiya sa tiyempo ng sensor at actuator

Noong aralin 3, gumawa ka ng ilaw-panggabi—isang LED na bumubukas agad kapag may natukoy na mababang antas ng liwanag ang light sensor. Agad na natukoy ng light sensor ang pagbabago sa antas ng liwanag, at mabilis na nakatugon ang device. Ang tanging limitasyon nito ay ang tagal ng pagkaantala sa `loop` function o `while True:` loop. Bilang developer ng IoT, hindi ka laging makaaasa sa ganito kabilis na feedback loop.

### Pagtatantiya sa tiyempo ng halumigmig ng lupa

Kung gumamit ka ng pisikal na sensor ng halumigmig ng lupa sa nakaraang aralin, malamang napansin mong ilang segundo bago bumaba ang reading ng halumigmig ng lupa matapos mong diligan ang halaman. Hindi ito dahil mabagal ang sensor, kundi dahil nangangailangan ng panahon bago tumagos ang tubig sa lupa.

> 💁 Kung nagdilig ka nang napakalapit sa sensor, maaaring mabilis na bumaba ang reading at pagkatapos ay tumaas muli. Nangyayari ito dahil kumakalat ang tubig na malapit sa sensor sa natitirang bahagi ng lupa, kaya bumababa ang halumigmig ng lupang malapit sa sensor.

![Hindi nagbabago habang nagdidilig ang sukat na 658 para sa halumigmig ng lupa; bumababa lamang ito sa 320 matapos tumagos ang tubig sa lupa](../../../../../translated_images/tl/soil-moisture-travel.a0e31af222cf1438.webp)

Sa diagram sa itaas, ipinapakita ng reading ng halumigmig ng lupa ang 658. Dinidiligan ang halaman, pero hindi agad nagbabago ang reading na ito dahil hindi pa naaabot ng tubig ang sensor. Maaari pang matapos ang pagdidilig bago makarating ang tubig sa sensor at bumaba ang value para ipakita ang bagong antas ng halumigmig.

Kung gagawa ka ng code para kontrolin ang sistema ng irigasyon sa pamamagitan ng relay batay sa antas ng halumigmig ng lupa, kailangan mong isaalang-alang ang pagkaantalang ito at isama ang mas matalinong pagtatantiya sa tiyempo sa iyong IoT device.

✅ Mag-isip sandali kung paano mo ito magagawa.

### Pagkontrol sa tiyempo ng sensor at actuator

Isipin mong inatasan kang gumawa ng sistema ng irigasyon para sa isang sakahan. Natukoy na ang pinakamainam na antas ng halumigmig ng lupa para sa mga halamang itinatanim, batay sa uri ng lupa, ay katumbas ng analog voltage reading na 400-450.

Maaari mong i-program ang device gaya ng ilaw-panggabi—habang nagbabasa ang sensor ng halagang lampas sa 450, magbukas ng relay para paandarin ang pump. Ang problema, matagal bago makarating ang tubig mula sa pump, dumaan sa lupa at makarating sa sensor. Ihihinto ng sensor ang pagdaloy ng tubig kapag nakakita ito ng antas na 450, pero patuloy na bababa ang antas ng tubig habang sumisipsip pa ng tubig ang lupa. Ang resulta nito ay pag-aaksaya ng tubig at panganib na mapinsala ang mga ugat.

✅ Tandaan—maaaring makasama sa mga halaman ang sobrang tubig gaya ng kakulangan nito, at nasasayang din ang isang mahalagang likas na yaman.

Mas mabuting solusyon na unawain na may pagkaantala mula sa pag-on ng actuator hanggang sa pagbabago ng property na binabasa ng sensor. Nangangahulugan ito na hindi lang dapat maghintay nang kaunti ang sensor bago muling sukatin ang value, kundi dapat ding patayin muna nang ilang sandali ang actuator bago kunin ang susunod na sukat ng sensor.

Gaano katagal dapat nakabukas ang relay sa bawat pagkakataon? Mas mabuting mag-ingat at saglit lang itong buksan, pagkatapos ay maghintay na tumagos ang tubig, at saka muling suriin ang antas ng kahalumigmigan. Kung tutuusin, maaari mo itong buksan muli para magdagdag ng tubig, pero hindi mo na maaalis ang tubig sa lupa.

> 💁 Nakasalalay sa partikular na IoT device na ginagawa mo, sa property na sinusukat mo, at sa mga sensor at actuator na ginagamit ang ganitong uri ng pagkontrol sa oras.

![Halaman ng strawberry na nakakonekta sa tubig sa pamamagitan ng pump, na nakakonekta naman sa relay. Parehong nakakonekta sa Raspberry Pi ang relay at sensor ng halumigmig ng lupa na nasa halaman](../../../../../translated_images/tl/strawberry-with-pump.b410fc72ac6aabad.webp)

Halimbawa, mayroon akong halamang strawberry na may sensor ng halumigmig ng lupa at pump na kinokontrol ng relay. Napansin ko na kapag nagdagdag ako ng tubig, tumatagal nang humigit-kumulang 20 segundo bago maging matatag ang nababasang halumigmig ng lupa. Nangangahulugan ito na kailangan kong patayin ang relay at maghintay nang 20 segundo bago suriin ang antas ng halumigmig. Mas pipiliin kong kulangin sa tubig kaysa sumobra—maaari ko namang buksan muli ang pump, pero hindi ko na maaalis ang tubig sa halaman.

![Hakbang 1, kumuha ng sukat. Hakbang 2, magdagdag ng tubig. Hakbang 3, maghintay na tumagos ang tubig sa lupa. Hakbang 4, kumuha ulit ng sukat](../../../../../translated_images/tl/soil-moisture-delay.865f3fae206db01d.webp)

Nangangahulugan ito na pinakamainam na magkaroon ng siklo ng pagdidilig na ganito ang proseso:

* Buksan ang pump nang 5 segundo
* Maghintay nang 20 segundo
* Suriin ang halumigmig ng lupa
* Kung lampas pa rin ang antas sa kailangan ko, ulitin ang mga hakbang sa itaas

Maaaring masyadong matagal ang 5 segundo para sa pump, lalo na kung bahagya lang na mas mataas sa kinakailangang antas ang halumigmig. Ang pinakamainam na paraan para malaman kung anong tagal ang gagamitin ay subukan ito, at pagkatapos ay baguhin batay sa datos ng sensor, sa tuloy-tuloy na siklo ng feedback. Maaari pa itong humantong sa mas eksaktong pagtatakda ng oras, gaya ng pagbukas ng pump nang 1 segundo sa bawat 100 na lampas sa kinakailangang halumigmig ng lupa, sa halip na gumamit ng takdang 5 segundo.

✅ Magsaliksik: May iba pa bang dapat isaalang-alang tungkol sa oras? Maaari bang diligan ang halaman anumang oras na kulang ang halumigmig ng lupa, o may mga partikular na oras sa maghapon na mabuti o hindi mabuti para diligan ang mga halaman?

> 💁 Maaari ring isaalang-alang ang mga pagtataya ng lagay ng panahon kapag kinokontrol ang mga awtomatikong sistema ng pagdidilig para sa pagtatanim sa labas. Kung inaasahang uulan, maaaring ipagpaliban ang pagdidilig hanggang matapos ang ulan. Sa oras na iyon, maaaring sapat na ang halumigmig ng lupa kaya hindi na ito kailangang diligan. Mas episyente ito kaysa mag-aksaya ng tubig sa pagdidilig bago umulan.

## Magdagdag ng kontrol sa oras sa server na kumokontrol sa halaman

Maaaring baguhin ang code ng server upang maidagdag ang pagkontrol sa oras ng siklo ng pagdidilig at ang paghihintay na magbago ang antas ng halumigmig ng lupa. Ganito ang lohika ng server para makontrol ang oras ng relay:

1. Natanggap ang mensahe ng telemetry
1. Suriin ang antas ng halumigmig ng lupa
1. Kung ayos ito, huwag gumawa ng anuman. Kung masyadong mataas ang nabasang antas (ibig sabihin, masyadong mababa ang halumigmig ng lupa) gawin ang sumusunod:
    1. Magpadala ng utos para buksan ang relay
    1. Maghintay nang 5 segundo
    1. Magpadala ng utos para patayin ang relay
    1. Maghintay nang 20 segundo para maging matatag ang antas ng halumigmig ng lupa

Tumatagal nang humigit-kumulang 25 segundo ang siklo ng pagdidilig—mula sa pagtanggap ng mensahe ng telemetry hanggang sa pagiging handa nitong muling magproseso ng mga antas ng halumigmig ng lupa. Nagpapadala tayo ng mga antas ng halumigmig ng lupa kada 10 segundo, kaya may pagkakataong makatanggap ng mensahe habang naghihintay ang server na maging matatag ang mga antas ng halumigmig ng lupa. Maaari itong magsimula ng panibagong siklo ng pagdidilig.

May dalawang paraan para maiwasan ito:

* Baguhin ang code ng IoT device para magpadala lamang ito ng telemetry kada minuto. Sa ganitong paraan, matatapos ang siklo ng pagdidilig bago ipadala ang susunod na mensahe
* Mag-unsubscribe sa telemetry habang nagaganap ang siklo ng pagdidilig

Hindi palaging magandang solusyon ang unang paraan para sa malalaking sakahan. Maaaring gusto ng magsasaka na makuha ang mga antas ng halumigmig ng lupa habang dinidiligan ito para masuri sa ibang pagkakataon, halimbawa, para malaman ang daloy ng tubig sa iba't ibang bahagi ng sakahan at magabayan ang mas tiyak na pagdidilig. Mas mabuti ang ikalawang paraan—hindi pinapansin lang ng code ang telemetry kapag hindi ito magagamit, pero nananatili pa rin ito para sa iba pang serbisyong maaaring mag-subscribe rito.

> 💁 Hindi lang iisang device ang nagpapadala ng datos ng IoT sa iisang serbisyo. Sa halip, maraming device ang maaaring magpadala ng datos sa isang broker, at maraming serbisyo ang maaaring makinig sa datos mula sa broker. Halimbawa, maaaring makinig ang isang serbisyo sa datos ng halumigmig ng lupa at mag-imbak nito sa database para masuri sa ibang pagkakataon. Maaari ring makinig ang isa pang serbisyo sa parehong telemetry para kontrolin ang sistema ng irigasyon.

### Gawain - magdagdag ng kontrol sa oras sa server na kumokontrol sa halaman

I-update ang code ng server para patakbuhin ang relay nang 5 segundo, at pagkatapos ay maghintay nang 20 segundo.

1. Buksan ang `soil-moisture-sensor-server` folder sa VS Code kung hindi pa ito nakabukas. Tiyaking naka-activate ang virtual environment.

1. Buksan ang `app.py` file

1. Idagdag ang sumusunod na code sa `app.py` file, pagkatapos ng mga import na naroon na:

    ```python
    import threading
    ```

    Ini-import ng pahayag na ito ang `threading` mula sa mga library ng Python. Nagbibigay-daan ang threading sa Python na magsagawa ng ibang code habang naghihintay.

1. Idagdag ang sumusunod na code bago ang `handle_telemetry` function na humahawak sa mga mensahe ng telemetry na natatanggap ng code ng server:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Itinatakda nito kung gaano katagal patatakbuhin ang relay (`water_time`), at kung gaano katagal maghihintay pagkatapos nito bago suriin ang halumigmig ng lupa (`wait_time`).

1. Idagdag ang sumusunod sa ibaba ng code na ito:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Tinutukoy ng code na ito ang isang function na pinangalanang `send_relay_command` na nagpapadala ng utos sa pamamagitan ng MQTT para kontrolin ang relay. Ginagawa ang telemetry bilang dictionary, at pagkatapos ay kino-convert sa JSON string. Tinutukoy ng value na ipinapasa sa `state` kung dapat bang nakabukas o nakapatay ang relay.

1. Pagkatapos ng function na `send_relay_code` idagdag ang sumusunod na code:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Tinutukoy nito ang isang function para kontrolin ang relay batay sa kinakailangang tagal. Nagsisimula ito sa pag-unsubscribe sa telemetry para hindi maproseso ang mga mensahe tungkol sa halumigmig ng lupa habang nagaganap ang pagdidilig. Pagkatapos, nagpapadala ito ng utos para buksan ang relay. Susunod, naghihintay ito nang `water_time` bago magpadala ng utos para patayin ang relay. Panghuli, naghihintay ito nang `wait_time` segundo para maging matatag ang mga antas ng halumigmig ng lupa. Pagkatapos, nag-subscribe itong muli sa telemetry.

1. Baguhin ang `handle_telemetry` function gaya ng sumusunod:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Sinusuri ng code na ito ang antas ng halumigmig ng lupa. Kung mas mataas ito sa 450, kailangang diligan ang lupa kaya tinatawag nito ang `control_relay` function. Pinapatakbo ang function na ito sa hiwalay na thread, sa background.

1. Tiyaking tumatakbo ang IoT device mo, pagkatapos ay patakbuhin ang code na ito. Baguhin ang mga antas ng halumigmig ng lupa at obserbahan kung ano ang nangyayari sa relay—dapat itong bumukas nang 5 segundo at manatiling nakapatay nang hindi bababa sa 20 segundo, at bubukas lang muli kung hindi sapat ang halumigmig ng lupa.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Mainam na paraan para subukan ito sa isang ginayang sistema ng irigasyon ang paggamit ng tuyong lupa, at pagkatapos ay manu-manong pagbuhos ng tubig habang nakabukas ang relay. Itigil ang pagbuhos kapag namatay ang relay.

> 💁 Makikita mo ang code na ito sa [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) folder.

> 💁 Kung gusto mong gumamit ng pump para gumawa ng totoong sistema ng irigasyon, maaari kang gumamit ng [6V na water pump](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) na may [USB terminal power supply](https://www.adafruit.com/product/3628). Tiyaking sa pamamagitan ng relay nakakonekta ang kuryenteng papunta o nagmumula sa pump.

---

## 🚀 Hamon

May naiisip ka bang iba pang IoT o de-koryenteng device na may katulad na problema, kung saan nagtatagal bago makarating sa sensor ang mga resulta ng paggamit ng actuator? Malamang na may ilan kang makikita sa bahay o paaralan.

* Anong mga property ang sinusukat ng mga ito?
* Gaano katagal bago magbago ang property matapos gamitin ang actuator?
* Ayos lang ba kung lumampas sa kinakailangang value ang pagbabago ng property?
* Paano ito maibabalik sa kinakailangang value kung kailangan?

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Pagrepaso at Sariling Pag-aaral

* Magbasa pa tungkol sa mga relay, kabilang ang makasaysayang paggamit ng mga ito sa mga palitan ng telepono, sa [pahina ng Wikipedia tungkol sa relay](https://wikipedia.org/wiki/Relay).

## Takdang-aralin

[Bumuo ng mas episyenteng siklo ng pagdidilig](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->