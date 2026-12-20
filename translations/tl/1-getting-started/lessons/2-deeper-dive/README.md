# Mas malalim na pagtalakay sa IoT

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-2.324b0580d620c25e.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Itinuro ang araling ito bilang bahagi ng [serye ng Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) mula sa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Itinuro ang aralin sa pamamagitan ng 2 video—isang 1-oras na aralin at isang 1-oras na oras para sa mga tanong, na mas malalim na tumalakay sa ilang bahagi ng aralin at sumagot sa mga tanong.

[![Aralin 2: Mas malalim na pagtalakay sa IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Aralin 2: Mas malalim na pagtalakay sa IoT - Oras para sa mga tanong](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 I-click ang mga larawan sa itaas para panoorin ang mga video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Panimula

Mas malalim na tatalakayin sa araling ito ang ilan sa mga konseptong tinalakay sa nakaraang aralin.

Tatalakayin natin sa araling ito ang:

* [Mga bahagi ng isang IoT application](#components-of-an-iot-application)
* [Mas malalim na pagtalakay sa mga microcontroller](#deeper-dive-into-microcontrollers)
* [Mas malalim na pagtalakay sa mga single-board computer](#deeper-dive-into-single-board-computers)

## Mga bahagi ng isang IoT application

Ang dalawang bahagi ng isang IoT application ay ang *Internet* at ang *bagay*. Suriin natin nang mas detalyado ang dalawang bahaging ito.

### Ang Bagay

![Isang Raspberry Pi 4](../../../../../translated_images/tl/raspberry-pi-4.fd4590d308c3d456.webp)

Ang **Bagay** na bahagi ng IoT ay tumutukoy sa isang device na nakikipag-ugnayan sa pisikal na mundo. Karaniwang maliliit at murang computer ang mga device na ito, na mababa ang bilis at kaunti ang konsumo ng kuryente—halimbawa, mga simpleng microcontroller na may ilang kilobyte ng RAM (kumpara sa mga gigabyte sa isang PC) na tumatakbo lamang sa ilang daang megahertz (kumpara sa mga gigahertz sa isang PC), ngunit kung minsan ay napakakaunti ng konsumo ng kuryente ng mga ito kaya tumatagal nang ilang linggo, buwan, o kahit taon gamit ang mga baterya.

Nakikipag-ugnayan ang mga device na ito sa pisikal na mundo sa pamamagitan ng paggamit ng mga sensor upang mangalap ng datos mula sa paligid o sa pagkontrol ng mga output o actuator para magsagawa ng mga pisikal na pagbabago. Karaniwang halimbawa nito ang isang smart thermostat—isang device na may sensor ng temperatura, paraan para magtakda ng gustong temperatura gaya ng dial o touchscreen, at koneksyon sa isang sistema ng pagpapainit o pagpapalamig na maaaring buksan kapag wala sa itinakdang saklaw ang temperaturang natukoy. Natutukoy ng sensor ng temperatura na napakalamig ng silid, at binubuksan ng actuator ang pampainit.

![Isang diagram na nagpapakita ng temperatura at dial bilang mga input sa isang IoT device, at ng pagkontrol sa pampainit bilang output](../../../../../translated_images/tl/basic-thermostat.a923217fd1f37e5a.webp)

Napakaraming iba't ibang bagay ang maaaring gumana bilang mga IoT device—mula sa dedikadong hardware na sumusukat ng iisang bagay, hanggang sa mga pangkalahatang device, maging ang smartphone mo! Maaaring gumamit ang isang smartphone ng mga sensor para matukoy ang paligid nito, at ng mga actuator para makipag-ugnayan sa mundo—halimbawa, paggamit ng GPS sensor para matukoy ang kinaroroonan mo at speaker para magbigay ng mga direksyon papunta sa isang destinasyon.

✅ Mag-isip ng iba pang sistemang nasa paligid mo na nagbabasa ng datos mula sa sensor at ginagamit ito sa pagpapasya. Isang halimbawa ang thermostat ng oven. May maiisip ka pa ba?

### Ang Internet

Ang **Internet** na bahagi ng isang IoT application ay binubuo ng mga application na maaaring pagkunan at padalhan ng datos ng IoT device, pati na rin ng iba pang application na makapagpoproseso sa datos mula sa IoT device at makatutulong magpasya kung anong mga utos ang ipapadala sa mga actuator ng IoT device.

Karaniwang setup ang pagkakaroon ng isang uri ng cloud service na kinokonektahan ng IoT device, kung saan pinangangasiwaan ng cloud service ang mga bagay gaya ng seguridad, pagtanggap ng mga mensahe mula sa IoT device, at pagpapadala ng mga mensahe pabalik dito. Pagkatapos, kokonekta ang cloud service na ito sa iba pang application na makapagpoproseso o makapagtatago ng datos mula sa mga sensor, o makagagamit ng datos na iyon kasama ng datos mula sa ibang sistema upang makapagpasya.

Hindi rin palaging direktang kumokonekta sa Internet ang mga device gamit ang WiFi o wired na koneksyon. Gumagamit ang ilang device ng mesh networking para makipag-ugnayan sa isa't isa sa pamamagitan ng mga teknolohiyang gaya ng Bluetooth, at kumokonekta sa Internet sa pamamagitan ng hub device.

Sa halimbawa ng smart thermostat, kokonekta ito sa isang cloud service gamit ang WiFi sa bahay. Ipapadala nito ang datos ng temperatura sa cloud service na ito, at mula roon ay isusulat ang datos sa isang uri ng database upang masuri ng may-ari ng bahay ang kasalukuyan at nakaraang mga temperatura gamit ang isang phone app. Malalaman ng isa pang serbisyo sa cloud kung anong temperatura ang gusto ng may-ari ng bahay, at magpapadala ito ng mga mensahe pabalik sa IoT device sa pamamagitan ng cloud service upang utusang buksan o patayin ang sistema ng pagpapainit.

![Isang diagram na nagpapakita ng temperatura at dial bilang mga input sa isang IoT device, ng IoT device na may dalawang-direksyong komunikasyon sa cloud, ng cloud na may dalawang-direksyong komunikasyon sa telepono, at ng pagkontrol sa pampainit bilang output mula sa IoT device](../../../../../translated_images/tl/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Maaaring gumamit ang mas matalinong bersyon ng AI sa cloud kasama ang datos mula sa iba pang sensor na nakakonekta sa ibang IoT device, gaya ng mga sensor ng presensya na tumutukoy kung aling mga silid ang ginagamit, gayundin ang datos gaya ng lagay ng panahon at maging ng kalendaryo mo, upang mapagpasyahan kung paano itatakda ang temperatura sa mas matalinong paraan. Halimbawa, maaari nitong patayin ang pampainit kung mabasa nito sa kalendaryo mo na nagbabakasyon ka, o patayin ang pampainit sa bawat silid batay sa mga silid na ginagamit mo, at matuto mula sa datos upang maging mas tumpak sa paglipas ng panahon.

![Isang diagram na nagpapakita ng maraming sensor ng temperatura at dial bilang mga input sa isang IoT device, ng IoT device na may dalawang-direksyong komunikasyon sa cloud, ng cloud na may dalawang-direksyong komunikasyon sa telepono, kalendaryo at serbisyo ng lagay ng panahon, at ng pagkontrol sa pampainit bilang output mula sa IoT device](../../../../../translated_images/tl/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Ano pang datos ang makatutulong para maging mas matalino ang isang thermostat na nakakonekta sa Internet?

### IoT sa Edge

Bagama't Internet ang ibig sabihin ng I sa IoT, hindi kailangang kumonekta sa Internet ang mga device na ito. Sa ilang pagkakataon, maaaring kumonekta ang mga device sa mga 'edge' device—mga gateway device na tumatakbo sa lokal mong network, kaya napoproseso mo ang datos nang hindi tumatawag sa Internet. Maaari itong maging mas mabilis kapag marami kang datos o mabagal ang koneksyon sa Internet; nagbibigay-daan ito sa paggamit kahit offline kapag walang koneksyon sa Internet, gaya ng nasa barko o lugar na sinalanta ng sakuna habang tumutugon sa isang krisis na nangangailangan ng tulong pantao; at tumutulong itong panatilihing pribado ang datos. May ilang device na naglalaman ng code sa pagproseso na ginawa gamit ang mga cloud tool at pinapatakbo ito nang lokal upang mangalap at tumugon sa datos nang hindi gumagamit ng koneksyon sa Internet sa pagpapasya.

Isang halimbawa nito ang smart home device gaya ng Apple HomePod, Amazon Alexa o Google Home, na nakikinig sa boses mo gamit ang mga AI model na sinanay sa cloud ngunit pinapatakbo nang lokal sa device. 'Gumigising' ang mga device na ito kapag binigkas ang isang partikular na salita o parirala, at saka lamang ipinapadala ang pananalita mo sa Internet upang iproseso. Ihihinto ng device ang pagpapadala ng pananalita sa angkop na sandali, gaya ng kapag natukoy nitong huminto ka sa pagsasalita. Hindi ipapadala sa Internet ng provider ng device ang anumang sasabihin mo bago ito magising dahil sa wake word, ni ang anumang sasabihin mo matapos itong huminto sa pakikinig; kaya mananatiling pribado ang mga ito.

✅ Mag-isip ng iba pang sitwasyon kung kailan mahalaga ang privacy at mas mainam iproseso ang datos sa edge sa halip na sa cloud. Pahiwatig: isipin ang mga IoT device na may kamera o iba pang device para sa pagkuha ng larawan.

### Seguridad ng IoT

Mahalagang isaalang-alang ang seguridad sa bawat koneksyon sa Internet. May lumang biro na 'Security ang S sa IoT'—wala namang 'S' sa IoT, na nagpapahiwatig na hindi ito ligtas.

Kumokonekta ang mga IoT device sa isang cloud service, kaya kasingligtas lamang ang mga ito ng cloud service na iyon. Kung pinapayagan ng cloud service mong kumonekta ang kahit anong device, maaaring magpadala ng mapaminsalang datos o magsagawa ng mga pag-atake ng virus. Maaari itong magdulot ng tunay na mga epekto sa mundo dahil nakikipag-ugnayan at kumokontrol ang mga IoT device sa iba pang device. Halimbawa, ang [Stuxnet worm](https://wikipedia.org/wiki/Stuxnet) ay nagmanipula ng mga balbula sa mga centrifuge upang sirain ang mga ito. Sinamantala rin ng mga hacker ang [mahinang seguridad upang ma-access ang mga baby monitor](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) at iba pang device para sa pagsubaybay sa bahay.

> 💁 Kung minsan, tumatakbo ang mga IoT device at edge device sa isang network na lubusang hiwalay sa Internet upang mapanatiling pribado at ligtas ang datos. Tinatawag itong [air-gapping](https://wikipedia.org/wiki/Air_gap_(networking)).

## Mas malalim na pagtalakay sa mga microcontroller

Sa nakaraang aralin, ipinakilala natin ang mga microcontroller. Ngayon, talakayin natin ang mga ito nang mas malalim.

### CPU

Ang CPU ang 'utak' ng microcontroller. Ito ang processor na nagpapatakbo ng code mo at maaaring magpadala at tumanggap ng datos mula sa anumang nakakonektang device. Maaaring magkaroon ang mga CPU ng isa o higit pang core—ibig sabihin, isa o higit pang CPU na maaaring magtulungang patakbuhin ang code mo.

Umaasa ang mga CPU sa isang orasan na pumipitik nang milyun-milyon o bilyun-bilyong beses bawat segundo. Sinasabay ng bawat pitik, o cycle, ang mga pagkilos na maaaring gawin ng CPU. Sa bawat pitik, maaaring magsagawa ang CPU ng isang tagubilin mula sa isang programa, gaya ng pagkuha ng datos mula sa panlabas na device o pagsasagawa ng kalkulasyong matematikal. Dahil sa regular na cycle na ito, nakukumpleto ang lahat ng pagkilos bago iproseso ang susunod na tagubilin.

Habang mas mabilis ang cycle ng orasan, mas maraming tagubilin ang napoproseso bawat segundo, kaya mas mabilis ang CPU. Sinusukat ang bilis ng CPU sa [Hertz (Hz)](https://wikipedia.org/wiki/Hertz), isang pamantayang yunit kung saan ang 1 Hz ay nangangahulugang isang cycle o pitik ng orasan bawat segundo.

> 🎓 Madalas ipahayag ang bilis ng CPU sa MHz o GHz. Ang 1MHz ay 1 milyong Hz, at ang 1GHz ay 1 bilyong Hz.

> 💁 Isinasagawa ng mga CPU ang mga programa gamit ang [fetch-decode-execute cycle](https://wikipedia.org/wiki/Instruction_cycle). Sa bawat pitik ng orasan, kinukuha ng CPU ang susunod na tagubilin mula sa memorya, binibigyang-kahulugan ito, at saka isinasagawa—halimbawa, gamit ang arithmetic logic unit (ALU) upang magdagdag ng 2 numero. Maraming pagpapatupad ang nangangailangan ng ilang pitik, kaya tatakbo ang susunod na cycle sa susunod na pitik matapos makumpleto ang tagubilin.

![Ipinapakita ng mga fetch-decode-execute cycle kung paano kumukuha ang fetch ng tagubilin mula sa programang nakaimbak sa RAM, at pagkatapos ay binibigyang-kahulugan at isinasagawa ito sa CPU](../../../../../translated_images/tl/fetch-decode-execute.2fd6f150f6280392.webp)

Mas mababa ang bilis ng orasan ng mga microcontroller kaysa sa mga desktop o laptop computer, o maging sa karamihan ng smartphone. Halimbawa, may CPU ang Wio Terminal na tumatakbo sa 120MHz o 120,000,000 cycle bawat segundo.

✅ Karaniwang may maraming core ang CPU ng isang karaniwang PC o Mac na tumatakbo sa maraming gigahertz, kaya bilyun-bilyong beses pumipitik ang orasan bawat segundo. Magsaliksik tungkol sa bilis ng orasan ng computer mo at ikumpara kung ilang beses itong mas mabilis kaysa sa Wio Terminal.

Kumokonsumo ng kuryente at lumilikha ng init ang bawat cycle ng orasan. Kapag mas mabilis ang mga pitik, mas maraming kuryente ang nakokonsumo at mas maraming init ang nalilikha. May heat sink at bentilador ang mga PC para alisin ang init; kung wala ang mga ito, mag-o-overheat at magsasara ang mga PC sa loob ng ilang segundo. Kadalasang walang ganito ang mga microcontroller dahil mas malamig at samakatuwid ay mas mabagal ang takbo ng mga ito. Tumatakbo ang mga PC gamit ang kuryente mula sa saksakan o malalaking baterya sa loob ng ilang oras, samantalang kayang tumakbo ng mga microcontroller nang ilang araw, buwan, o kahit taon gamit ang maliliit na baterya. Maaari ring magkaroon ang mga microcontroller ng mga core na tumatakbo sa magkakaibang bilis; lilipat ang mga ito sa mas mababagal at matipid sa kuryenteng core kapag mababa ang pangangailangan sa CPU upang mabawasan ang konsumo ng kuryente.

> 💁 Gumagamit na rin ang ilang PC at Mac ng kombinasyon ng mabilis at malakas kumonsumo ng kuryenteng mga core at mas mabagal at matipid na mga core, at nagpapalit-palit ang mga ito upang makatipid sa baterya. Halimbawa, maaaring magpalit-palit ang M1 chip sa pinakabagong mga Apple laptop sa pagitan ng 4 performance core at 4 efficiency core upang i-optimize ang tagal ng baterya o bilis depende sa isinasagawang gawain.

✅ Magsaliksik nang kaunti: Magbasa tungkol sa mga CPU sa [artikulo tungkol sa CPU sa Wikipedia](https://wikipedia.org/wiki/Central_processing_unit)

#### Gawain

Siyasatin ang Wio Terminal.

Kung gumagamit ka ng Wio Terminal para sa mga araling ito, subukang hanapin ang CPU. Hanapin ang seksiyong *Pangkalahatang-ideya ng Hardware* sa [pahina ng produkto ng Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) para sa larawan ng mga panloob na bahagi nito, at subukang hanapin ang CPU sa pamamagitan ng malinaw na plastik na bintana sa likod.

### Memorya

Karaniwang may dalawang uri ng memorya ang mga microcontroller—memorya ng programa at random-access memory (RAM).

Hindi volatile ang memorya ng programa, na nangangahulugang nananatili rito ang anumang nakasulat kahit walang kuryente ang device. Ito ang memoryang nag-iimbak ng code ng programa mo.

Ang RAM ang memoryang ginagamit ng programa habang tumatakbo ito; naglalaman ito ng mga variable na inilaan ng programa mo at datos na nakalap mula sa mga peripheral. Volatile ang RAM; kapag naputol ang kuryente, nawawala ang laman nito at sa gayon ay nire-reset ang programa mo.

> 🎓 Iniimbak ng memorya ng programa ang code mo at nananatili ito kahit walang kuryente.

> 🎓 Ginagamit ang RAM para patakbuhin ang programa mo at nire-reset ito kapag walang kuryente.

Gaya ng CPU, napakaliit ng memory ng microcontroller kumpara sa PC o Mac. Maaaring may 8 Gigabytes ang karaniwang PC (GB) na RAM, o 8,000,000,000 byte, kung saan sapat ang bawat byte para mag-imbak ng isang letra o numerong mula 0–255. Kilobytes lamang ang maaaring mayroon ang microcontroller (KB) na RAM, kung saan 1,000 byte ang isang kilobyte. May 192KB na RAM ang Wio terminal na nabanggit sa itaas, o 192,000 byte—mahigit 40,000 beses na mas kaunti kaysa sa karaniwang PC!

Ipinapakita ng diagram sa ibaba ang relatibong pagkakaiba ng laki ng 192KB at 8GB—ang maliit na tuldok sa gitna ay kumakatawan sa 192KB.

![Paghahambing ng 192KB at 8GB—mahigit 40,000 beses na mas malaki](../../../../../translated_images/tl/ram-comparison.6beb73541b42ac6f.webp)

Mas maliit din ang imbakan ng programa kaysa sa PC. Maaaring may 500GB na hard drive para sa pag-iimbak ng mga programa ang karaniwang PC, samantalang kilobyte lamang o marahil ilang megabyte ang maaaring mayroon ang microcontroller (MB) na imbakan (Ang 1MB ay 1,000KB, o 1,000,000 byte). May 4MB na imbakan ng programa ang Wio terminal.

✅ Magsaliksik nang kaunti: Gaano karaming RAM at imbakan ang mayroon ang computer na ginagamit mo sa pagbabasa nito? Paano ito maihahambing sa isang microcontroller?

### Input/Output

Nangangailangan ang mga microcontroller ng mga koneksiyong input at output (I/O) upang makabasa ng data mula sa mga sensor at makapagpadala ng mga control signal sa mga actuator. Karaniwan, mayroon silang ilang general-purpose na input/output (GPIO) na pin. Maaaring i-configure sa software ang mga pin na ito bilang input (ibig sabihin, tumatanggap ang mga ito ng signal), o output (nagpapadala ang mga ito ng signal).

🧠⬅️ Ginagamit ang mga input pin upang magbasa ng mga halaga mula sa mga sensor

🧠➡️ Nagpapadala ng mga tagubilin ang mga output pin sa mga actuator

✅ Matututuhan mo pa ang tungkol dito sa susunod na aralin.

#### Gawain

Siyasatin ang Wio Terminal.

Kung Wio Terminal ang ginagamit mo para sa mga araling ito, hanapin ang mga GPIO pin. Hanapin ang seksiyong *Diagram ng Pinout* sa [pahina ng produkto ng Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) upang malaman kung alin ang mga pin. May kasamang sticker ang Wio Terminal na maaari mong idikit sa likod nito at nakalagay dito ang mga numero ng pin, kaya idikit na ito ngayon kung hindi mo pa nagagawa.

### Pisikal na laki

Karaniwang maliit ang mga microcontroller; ang pinakamaliit, ang [Freescale Kinetis KL03 MCU ay kasya sa uka ng bola ng golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Maaaring may sukat na 40mm x 40mm ang CPU lamang ng PC, at hindi pa kasama rito ang mga heat sink at fan na kailangan para gumana nang mahigit ilang segundo ang CPU nang hindi umiinit nang sobra. Mas malaki ito nang husto kaysa sa isang buong microcontroller. Hindi gaanong mas malaki ang Wio terminal developer kit—na may microcontroller, kaha, screen, at iba't ibang koneksiyon at piyesa—kaysa sa isang hubad na Intel i9 CPU, at mas maliit ito nang husto kaysa sa CPU na may heat sink at fan!

| Device                          | Laki                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1.6mm x 2mm x 1mm     |
| Wio terminal                    | 72mm x 57mm x 12mm    |
| Intel i9 CPU, heat sink at fan | 136mm x 145mm x 103mm |

### Mga framework at operating system

Dahil mababa ang bilis at laki ng memory ng mga ito, hindi nagpapatakbo ng operating system ang mga microcontroller (OS) sa karaniwang kahulugan nito sa mga desktop computer. Nangangailangan ng maraming memory at lakas sa pagproseso ang operating system na nagpapatakbo sa computer mo (Windows, Linux o macOS) para magpatakbo ng mga gawaing lubos na hindi kailangan ng microcontroller. Tandaan na karaniwang pino-program ang mga microcontroller upang magsagawa ng isa o higit pang partikular na gawain, hindi tulad ng pangkalahatang gamit na computer gaya ng PC o Mac na kailangang sumuporta sa user interface, magpatugtog ng musika o pelikula, magbigay ng mga kasangkapan para magsulat ng mga dokumento o code, magpatakbo ng mga laro, o mag-browse sa Internet.

Para makapagprograma ng microcontroller nang walang OS, kailangan mo ng ilang tool na tutulong sa pagbuo ng code sa paraang kayang patakbuhin ng microcontroller, gamit ang mga API na maaaring makipag-ugnayan sa anumang peripheral. Iba-iba ang bawat microcontroller, kaya karaniwang sumusuporta ang mga manufacturer sa mga standard na framework na nagbibigay-daan sa paggamit ng karaniwang “resipe” para buuin ang code at patakbuhin ito sa anumang microcontroller na sumusuporta sa framework na iyon.

Maaaring magprograma ng mga microcontroller gamit ang OS—na kadalasang tinatawag na real-time operating system (RTOS), dahil idinisenyo ang mga ito upang mamahala sa pagpapadala ng data papunta at mula sa mga peripheral nang real time. Napakagaan ng mga operating system na ito at nagbibigay ang mga ito ng mga feature gaya ng:

* Multi-threading, na nagbibigay-daan sa code mong magpatakbo ng mahigit isang bloke ng code nang sabay-sabay, sa maraming core man o salit-salitang paggamit sa iisang core
* Networking upang makipag-ugnayan nang ligtas sa Internet
* Mga bahagi ng graphical user interface (GUI) para sa pagbuo ng mga user interface (UI) sa mga device na may mga screen.

✅ Magbasa tungkol sa iba't ibang RTOS: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logo ng Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) marahil ang pinakasikat na framework para sa mga microcontroller, lalo na sa mga estudyante, hobbyist, at gumagawa. Isang open-source na plataporma para sa electronics ang Arduino na pinagsasama ang software at hardware. Maaari kang bumili ng mga board na tugma sa Arduino mula mismo sa Arduino o sa ibang manufacturer, at pagkatapos ay magsulat ng code gamit ang Arduino framework.

Isinusulat ang code para sa mga Arduino board gamit ang C o C++. Sa paggamit ng C/C++ ay nagagawa mong gawing napakaliit at mabilis patakbuhin ang code, bagay na kailangan sa mga device na limitado ang kakayahan gaya ng microcontroller. Tinatawag na sketch ang pinakapuso ng isang Arduino application, at isa itong C/C++ code na may 2 function: `setup` at `loop`. Kapag nagsimula ang board, isang beses nitong patatakbuhin ang code ng Arduino framework para sa `setup` function, at pagkatapos ay paulit-ulit nitong patatakbuhin ang `loop` function hanggang sa mawalan ng kuryente.

Isusulat mo ang setup code mo sa `setup` function, gaya ng pagkonekta sa WiFi at mga cloud service o pagsisimula ng mga pin para sa input at output. Maglalaman naman ang loop code mo ng code para sa pagproseso, gaya ng pagbabasa mula sa isang sensor at pagpapadala ng halaga nito sa cloud. Karaniwan kang maglalagay ng delay sa bawat loop. Halimbawa, kung gusto mong ipadala ang data ng sensor kada 10 segundo, magdaragdag ka ng 10 segundong delay sa dulo ng loop upang makatulog ang microcontroller at makatipid ng kuryente, saka muling patakbuhin ang loop pagkalipas ng 10 segundo.

![Isang Arduino sketch na unang nagpapatakbo ng setup, at pagkatapos ay paulit-ulit na nagpapatakbo ng loop](../../../../../translated_images/tl/arduino-sketch.79590cb837ff7a7c.webp)

✅ Kilala ang arkitekturang ito ng programa bilang *event loop* o *message loop*. Maraming application ang gumagamit nito sa likod ng eksena, at karaniwan ito sa karamihan ng desktop application na tumatakbo sa mga OS gaya ng Windows, macOS o Linux. Ang `loop` ay nakikinig sa mga mensahe mula sa mga bahagi ng user interface gaya ng mga button, o mga device gaya ng keyboard, at tumutugon sa mga ito. Mababasa mo pa ang tungkol dito sa [artikulong tungkol sa event loop](https://wikipedia.org/wiki/Event_loop).

Nagbibigay ang Arduino ng mga karaniwang library para makipag-ugnayan sa mga microcontroller at sa mga pin na I/O, na may magkakaibang implementasyon sa likod ng mga ito para gumana sa iba't ibang microcontroller. Halimbawa, ang [`delay` function](https://www.arduino.cc/reference/en/language/functions/time/delay/) ay maghihinto sa programa sa loob ng tinukoy na panahon; ang [`digitalRead` function](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) ay magbabasa ng halagang `HIGH` o `LOW` mula sa ibinigay na pin, anuman ang board na pinapatakbuhan ng code. Dahil sa mga karaniwang library na ito, maaaring i-compile muli para sa ibang Arduino board ang Arduino code na isinulat para sa isang board at gagana ito roon, sa pag-aakalang pareho ang mga pin at sinusuportahan ng mga board ang magkakaparehong feature.

May malaking ecosystem ng mga third-party na Arduino library na nagbibigay-daan sa pagdaragdag ng mga karagdagang feature sa mga Arduino project mo, gaya ng paggamit ng mga sensor at actuator o pagkonekta sa mga cloud IoT service.

##### Gawain

Siyasatin ang Wio Terminal.

Kung Wio Terminal ang ginagamit mo para sa mga araling ito, basahin muli ang code na isinulat mo sa nakaraang aralin. Hanapin ang `setup` at `loop` function. Subaybayan ang serial output at tingnan kung paulit-ulit na tinatawag ang loop function. Subukang magdagdag ng code sa `setup` function upang magsulat sa serial port, at obserbahan na isang beses lamang tinatawag ang code na ito sa tuwing magre-reboot ka. Subukang i-reboot ang device mo gamit ang power switch sa gilid upang makita na tinatawag ito sa tuwing magre-reboot ang device.

## Mas malalim na pagtalakay sa mga single-board computer

Ipinakilala natin ang mga single-board computer sa nakaraang aralin. Talakayin natin ngayon ang mga ito nang mas malalim.

### Raspberry Pi

![Logo ng Raspberry Pi](../../../../../translated_images/tl/raspberry-pi-logo.4efaa16605cee054.webp)

Ang [Raspberry Pi Foundation](https://www.raspberrypi.org) ay isang kawanggawa mula sa UK na itinatag noong 2009 upang itaguyod ang pag-aaral ng computer science, lalo na sa antas ng paaralan. Bilang bahagi ng layuning ito, gumawa sila ng single-board computer na tinatawag na Raspberry Pi. Kasalukuyang may 3 variant ang Raspberry Pi: bersiyong buong laki, mas maliit na Pi Zero, at compute module na maaaring ilagay sa loob ng panghuling IoT device mo.

![Isang Raspberry Pi 4](../../../../../translated_images/tl/raspberry-pi-4.fd4590d308c3d456.webp)

Ang pinakabagong bersiyon ng Raspberry Pi na buong laki ay ang Raspberry Pi 4B. Mayroon itong quad-core na (4-core) CPU na tumatakbo sa 1.5GHz, 2, 4, o 8GB na RAM, gigabit ethernet, WiFi, 2 HDMI port na sumusuporta sa 4k screen, port para sa audio at composite video output, at mga USB port (2 USB 2.0, 2 USB 3.0), 40 GPIO pin, konektor para sa Raspberry Pi camera module, at puwang para sa SD card. Lahat ng ito ay nasa board na may sukat na 88mm x 58mm x 19.5mm at pinapagana ng 3A USB-C power supply. Nagsisimula ang presyo ng mga ito sa US$35, na mas mura kaysa sa PC o Mac.

> 💁 Mayroon ding Pi400, isang all-in-one na computer na may Pi4 na nakapaloob sa keyboard.

![Isang Raspberry Pi Zero](../../../../../translated_images/tl/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Mas maliit at mas matipid sa kuryente ang Pi Zero. Mayroon itong single-core na 1GHz CPU, 512MB na RAM, WiFi (sa modelong Zero W), iisang HDMI port, micro-USB port, 40 GPIO pin, konektor para sa Raspberry Pi camera module, at puwang para sa SD card. May sukat itong 65mm x 30mm x 5mm at napakakaunti ng kinokonsumong kuryente. US$5 ang presyo ng Zero, at US ang presyo ng bersiyong W na may WiFi$10.

> 🎓 Mga ARM processor ang CPU ng dalawang ito, hindi tulad ng mga Intel/o AMD x86 o x64 processor na makikita sa karamihan ng PC at Mac. Kawangis ang mga ito ng CPU na makikita sa ilang microcontroller, gayundin sa halos lahat ng mobile phone, Microsoft Surface X, at mga bagong Apple Mac na gumagamit ng Apple Silicon.

Nagpapatakbo ang lahat ng variant ng Raspberry Pi ng bersiyon ng Debian Linux na tinatawag na Raspberry Pi OS. May lite na bersiyon ito na walang desktop, na mainam para sa mga proyektong “headless” kung saan hindi mo kailangan ng screen, at may buong bersiyon din na may kumpletong desktop environment, web browser, mga office application, coding tool at laro. Dahil bersiyon ito ng Debian Linux, maaari kang mag-install ng anumang application o tool na tumatakbo sa Debian at ginawa para sa ARM processor sa loob ng Pi.

#### Gawain

Siyasatin ang Raspberry Pi.

Kung Raspberry Pi ang ginagamit mo para sa mga araling ito, magbasa tungkol sa iba't ibang hardware component sa board.

* Makakakita ka ng mga detalye tungkol sa mga processor na ginagamit sa [pahina ng dokumentasyon ng hardware ng Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Magbasa tungkol sa processor na ginagamit sa Pi mo.
* Hanapin ang mga GPIO pin. Magbasa pa tungkol sa mga ito sa [dokumentasyon ng Raspberry Pi GPIO](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Gamitin ang [gabay sa paggamit ng GPIO pin](https://www.raspberrypi.org/documentation/usage/gpio/README.md) upang matukoy ang iba't ibang pin sa Pi mo.

### Pagprograma ng mga single-board computer

Mga ganap na computer ang mga single-board computer at nagpapatakbo ang mga ito ng ganap na OS. Dahil dito, napakaraming programming language, framework at tool ang magagamit mo sa pagsusulat ng code para sa mga ito, hindi gaya ng mga microcontroller na umaasa sa suporta para sa board sa mga framework gaya ng Arduino. Karamihan sa mga programming language ay may mga library na nagbibigay-daan sa pag-access sa mga GPIO pin upang magpadala at tumanggap ng data mula sa mga sensor at actuator.

✅ Anong mga programming language ang alam mo? Sinusuportahan ba ang mga ito sa Linux?

Python ang pinakakaraniwang programming language sa paggawa ng mga IoT application sa Raspberry Pi. Napakalawak ng ecosystem ng hardware na ginawa para sa Pi, at halos lahat ng ito ay may kasamang kaugnay na code upang magamit ang mga ito bilang mga Python library. Nakabatay ang ilan sa mga ecosystem na ito sa mga “hat”—tinawag nang gayon dahil nakapatong ang mga ito sa Pi na parang sumbrero at nakakonekta sa malaking socket papunta sa 40 GPIO pin. Nagbibigay ang mga hat na ito ng mga karagdagang kakayahan, gaya ng mga screen, sensor, remote-controlled na kotse, o adapter para makakonekta ng mga sensor gamit ang mga standardized na cable

### Paggamit ng mga single-board computer sa mga propesyonal na IoT deployment

Ginagamit ang mga single-board computer sa mga propesyonal na IoT deployment, hindi lamang bilang mga developer kit. Maaari silang magbigay ng mahusay na paraan para kontrolin ang hardware at magpatakbo ng mga masalimuot na gawain, gaya ng pagpapatakbo ng mga modelo ng machine learning. Halimbawa, mayroong isang [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) na nag-aalok ng lahat ng kakayahan ng Raspberry Pi 4 ngunit nasa mas maliit at mas murang anyo ito, at wala ang karamihan sa mga port nito. Dinisenyo ito para ikabit sa custom na hardware.

---

## 🚀 Hamon

Ang hamon sa nakaraang aralin ay maglista ng pinakamaraming IoT device hangga't kaya mo na nasa bahay, paaralan, o pinagtatrabahuhan mo. Para sa bawat device sa listahang ito, sa palagay mo ba ay nakabatay ang mga ito sa mga microcontroller o single-board computer, o kombinasyon pa nga ng dalawa?

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Pagbabalik-aral at Sariling Pag-aaral

* Basahin ang [gabay sa pagsisimula sa Arduino](https://www.arduino.cc/en/Guide/Introduction) para higit pang maunawaan ang platform ng Arduino.
* Basahin ang [panimula sa Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) para higit pang matuto tungkol sa mga Raspberry Pi.
* Alamin pa ang tungkol sa ilan sa mga konsepto at daglat sa artikulong [Ano ba talaga ang mga CPU, MPU, MCU, at GPU? sa Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

Gamitin ang mga gabay na ito, pati ang mga presyong makikita sa pamamagitan ng pagsunod sa mga link sa [gabay sa hardware](../../../hardware.md) para magpasya kung aling hardware platform ang gusto mong gamitin, o kung mas gugustuhin mong gumamit ng virtual na device.

## Takdang-aralin

[Ihambing at paghambingin ang mga microcontroller at single-board computer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->