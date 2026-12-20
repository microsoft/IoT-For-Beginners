# Panimula sa IoT

![Isang sketchnote na buod ng araling ito](../../../../../translated_images/tl/lesson-1.2606670fa61ee904.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para sa mas malaking bersyon.

Itinuro ang araling ito bilang bahagi ng [serye ng Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) mula sa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Itinuro ang aralin sa 2 video — isang 1-oras na aralin at isang 1-oras na konsultasyon para talakayin nang mas malalim ang ilang bahagi ng aralin at sagutin ang mga tanong.

[![Aralin 1: Panimula sa IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Aralin 1: Panimula sa IoT - Oras ng konsultasyon](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 I-click ang mga larawan sa itaas para panoorin ang mga video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Panimula

Sinasaklaw ng araling ito ang ilan sa mga panimulang paksa tungkol sa Internet of Things at gagabayan ka nito sa pagse-set up ng hardware mo.

Tatalakayin natin sa araling ito ang:

* [Ano ang 'Internet of Things'?](#what-is-the-internet-of-things)
* [Mga IoT device](#iot-devices)
* [I-set up ang device mo](#set-up-your-device)
* [Mga aplikasyon ng IoT](#applications-of-iot)
* [Mga halimbawa ng IoT device na maaaring nasa paligid mo](#examples-of-iot-devices-you-may-have-around-you)

## Ano ang 'Internet of Things'?

Ang terminong 'Internet of Things' ay nilikha ni [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) noong 1999, para tukuyin ang pagkonekta ng Internet sa pisikal na mundo gamit ang mga sensor. Simula noon, ginamit na ang termino para ilarawan ang anumang device na nakikipag-ugnayan sa pisikal na mundong nakapaligid dito, sa pamamagitan man ng pangangalap ng datos gamit ang mga sensor o pagbibigay ng mga interaksiyon sa totoong mundo gamit ang mga actuator (mga device na gumagawa ng mga bagay gaya ng pag-on ng switch o pagpapailaw ng LED), na karaniwang nakakonekta sa iba pang device o sa Internet.

> **Mga sensor** nangangalap ng impormasyon mula sa mundo, gaya ng pagsukat sa bilis, temperatura o lokasyon.
>
> **Mga actuator** nagko-convert ng mga de-koryenteng signal tungo sa mga interaksiyon sa totoong mundo, gaya ng pag-trigger ng switch, pag-on ng mga ilaw, paggawa ng mga tunog o pagpapadala ng mga control signal sa iba pang hardware, halimbawa, para buksan ang saksakan ng kuryente.

Higit pa sa mga device ang IoT bilang larangan ng teknolohiya — kabilang dito ang mga serbisyong nakabatay sa cloud na maaaring magproseso ng datos ng sensor o magpadala ng mga kahilingan sa mga actuator na nakakonekta sa mga IoT device. Kabilang din dito ang mga device na walang koneksiyon sa Internet o hindi nangangailangan nito, na kadalasang tinatawag na mga edge device. Mga device ang mga ito na kayang magproseso at tumugon sa datos ng sensor nang mag-isa, karaniwan sa pamamagitan ng mga AI model na sinanay sa cloud.

Mabilis lumalago ang larangan ng teknolohiya ng IoT. Tinatayang sa pagtatapos ng 2020, 30 bilyong IoT device ang nailagay at nakakonekta sa Internet. Sa hinaharap, tinatayang pagsapit ng 2025, halos 80 zettabytes ng datos, o 80 trilyong gigabyte, ang makakalap ng mga IoT device. Napakaraming datos niyan!

![Isang grap na nagpapakita ng dami ng aktibong IoT device sa paglipas ng panahon, na tumataas mula sa mas mababa sa 5 bilyon noong 2015 tungo sa mahigit 30 bilyon noong 2025](../../../../../images/connected-iot-devices.svg)

✅ Magsaliksik nang kaunti: Gaano karami sa datos na nalilikha ng mga IoT device ang talagang ginagamit, at gaano karami ang nasasayang? Bakit napakaraming datos ang hindi pinapansin?

Ang datos na ito ang susi sa tagumpay ng IoT. Para maging matagumpay na IoT developer, kailangan mong maunawaan kung anong datos ang kailangan mong tipunin, kung paano ito titipunin, kung paano gagawa ng mga desisyon batay rito, at kung paano gagamitin ang mga desisyong iyon para makipag-ugnayan sa pisikal na mundo kung kinakailangan.

## Mga IoT device

Ang **T** sa IoT ay nangangahulugang **Mga bagay** — mga device na nakikipag-ugnayan sa pisikal na mundong nakapaligid sa mga ito sa pamamagitan man ng pangangalap ng datos gamit ang mga sensor o pagbibigay ng mga interaksiyon sa totoong mundo gamit ang mga actuator.

Karaniwang pasadyang ginagawa ang mga device para sa produksyon o komersiyal na paggamit, gaya ng mga fitness tracker para sa mamimili o mga pang-industriyang controller ng makina. Gumagamit ang mga ito ng mga pasadyang circuit board, at marahil ay mga pasadyang processor pa, na idinisenyo para matugunan ang mga pangangailangan ng isang partikular na gawain, maging iyon man ay kasya sa pulso o matibay para gumana sa pabrikang may mataas na temperatura, matinding stress o malakas na panginginig.

Bilang developer na nag-aaral tungkol sa IoT o gumagawa ng prototype ng device, kakailanganin mong magsimula sa isang developer kit. Mga pangkalahatang gamit na IoT device ang mga ito na idinisenyo para gamitin ng mga developer. Madalas na may mga feature ang mga ito na wala sa panghuling produkto, gaya ng mga panlabas na pin para ikonekta ang mga sensor o actuator, hardware para suportahan ang pag-debug o mga karagdagang resource na magpapataas nang di-kinakailangan sa gastos kapag maramihan ang paggawa.

Karaniwang nabibilang sa dalawang kategorya ang mga developer kit na ito — mga microcontroller at single-board computer. Ipakikilala ang mga ito rito at tatalakayin natin nang mas detalyado sa susunod na aralin.

> 💁 Maituturing ding pangkalahatang gamit na IoT device ang telepono mo, na may mga built-in na sensor at actuator. Iba't ibang app ang gumagamit sa mga sensor at actuator sa sari-saring paraan at kumokonekta sa iba't ibang serbisyo sa cloud. Makakakita ka pa nga ng ilang tutorial sa IoT na gumagamit ng app sa telepono bilang IoT device.

### Mga microcontroller

Ang microcontroller (na tinatawag ding MCU, maikli para sa microcontroller unit) ay isang maliit na computer na binubuo ng:

🧠 Isa o higit pang central processing unit (mga CPU) — ang 'utak' ng microcontroller na nagpapatakbo sa program mo

💾 Memorya (RAM at memorya ng program) — kung saan nakaimbak ang program, datos at mga variable mo

Programmable na input/output (I/O) mga koneksiyon — para makipag-ugnayan sa mga panlabas na peripheral (mga nakakonektang device) gaya ng mga sensor at actuator

Karaniwang murang computing device ang mga microcontroller. Bumaba na sa humigit-kumulang US$0.50 ang karaniwang presyo ng mga ginagamit sa pasadyang hardware, at may ilang device na nagkakahalaga lang ng US$0.03. Nagsisimula sa US$4 ang presyo ng mga developer kit, at tumataas ito kapag nagdagdag ka ng mga feature. Ang [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), isang developer kit ng microcontroller mula sa [Seeed studios](https://www.seeedstudio.com) na may mga sensor, actuator, WiFi at screen ay nagkakahalaga ng humigit-kumulang US$30.

![Isang Wio Terminal](../../../../../translated_images/tl/wio-terminal.b8299ee16587db9a.webp)

> 💁 Kapag naghahanap ka sa Internet ng mga microcontroller, mag-ingat sa paghahanap gamit ang terminong **MCU** dahil maraming resulta ang tungkol sa Marvel Cinematic Universe, hindi sa mga microcontroller.

Dinisenyo ang mga microcontroller para i-program upang magsagawa ng limitadong bilang ng mga partikular na gawain, sa halip na maging mga computer na pangkalahatang gamit gaya ng mga PC o Mac. Maliban sa mga partikular na sitwasyon, hindi ka makakapagkonekta ng monitor, keyboard at mouse at makakagamit ng mga ito para sa mga pangkalahatang gawain.

Karaniwang may kasama nang mga karagdagang sensor at actuator ang mga developer kit ng microcontroller. Karamihan sa mga board ay may isa o higit pang LED na maaari mong i-program, pati na rin ang iba pang device gaya ng mga karaniwang plug para magdagdag ng mga sensor o actuator gamit ang mga ecosystem ng iba't ibang manufacturer o mga built-in na sensor (karaniwang ang mga pinakasikat, gaya ng mga sensor ng temperatura). May built-in na wireless connectivity gaya ng Bluetooth o WiFi ang ilang microcontroller, o may mga karagdagang microcontroller sa board para maidagdag ang ganitong koneksiyon.

> 💁 Karaniwang naka-program ang mga microcontroller sa C/C++.

### Mga single-board computer

Ang single-board computer ay isang maliit na computing device na naglalaman sa iisang maliit na board ng lahat ng bahagi ng isang kumpletong computer. Halos katulad ng mga desktop o laptop PC o Mac ang mga espesipikasyon ng mga device na ito. Nagpapatakbo ang mga ito ng buong operating system, pero maliit ang mga ito, mas kaunti ang ginagamit na kuryente at mas mura nang malaki.

![Isang Raspberry Pi 4](../../../../../translated_images/tl/raspberry-pi-4.fd4590d308c3d456.webp)

Isa ang Raspberry Pi sa mga pinakasikat na single-board computer.

Tulad ng microcontroller, may CPU, memorya at mga pin para sa input/output ang mga single-board computer, pero may mga karagdagang feature din ang mga ito gaya ng graphics chip para makakonekta ka ng mga monitor, audio output at USB port para magkonekta ng mga keyboard, mouse at iba pang karaniwang USB device gaya ng webcam o panlabas na storage. Nakaimbak ang mga program sa mga SD card o hard drive kasama ng operating system, sa halip na nasa memory chip na nakapaloob sa board.

> 🎓 Maituturing mo ang single-board computer bilang mas maliit at mas murang bersyon ng PC o Mac na ginagamit mo para basahin ito, na may dagdag na GPIO (general-purpose input/output) pin para makipag-ugnayan sa mga sensor at actuator.

Mga computer na kumpleto ang mga feature ng single-board computer, kaya maaari silang i-program sa anumang wika. Karaniwang Python ang ginagamit sa pag-program ng mga IoT device.

### Mga pagpipilian sa hardware para sa mga natitirang aralin

May mga takdang-aralin sa lahat ng susunod na aralin na gumagamit ng IoT device para makipag-ugnayan sa pisikal na mundo at sa cloud. Sinusuportahan ng bawat aralin ang 3 pagpipilian ng device — Arduino (gamit ang Seeed Studios Wio Terminal), o isang single-board computer, maaaring pisikal na device (isang Raspberry Pi 4) o isang virtual na single-board computer na tumatakbo sa PC o Mac mo.

Mababasa mo ang tungkol sa hardware na kailangan para makumpleto ang lahat ng takdang-aralin sa [gabay sa hardware](../../../hardware.md).

> 💁 Hindi mo kailangang bumili ng anumang IoT hardware para makumpleto ang mga takdang-aralin; magagawa mo ang lahat gamit ang virtual na single-board computer.

Ikaw ang bahalang pumili kung aling hardware ang gagamitin mo — nakadepende ito sa kung ano ang mayroon ka sa bahay o sa paaralan mo, at sa kung anong programming language ang alam mo o balak mong pag-aralan. Gagamit ng iisang sensor ecosystem ang dalawang uri ng hardware, kaya kung magsisimula ka sa isa, maaari kang lumipat sa isa pa nang hindi kailangang palitan ang karamihan sa kit. Katumbas ng pag-aaral gamit ang Raspberry Pi ang paggamit ng virtual na single-board computer, at maililipat ang karamihan sa code sa Pi kung magkakaroon ka kalaunan ng device at mga sensor.

### Arduino developer kit

Kung interesado kang matuto tungkol sa pagbuo ng mga microcontroller, maaari mong kumpletuhin ang mga takdang-aralin gamit ang Arduino device. Kailangan mo ng batayang kaalaman sa C/C++ programming, dahil code lang na may kaugnayan sa Arduino framework, sa mga sensor at actuator na gagamitin, at sa mga library na nakikipag-ugnayan sa cloud ang ituturo sa mga aralin.

Gagamitin sa mga takdang-aralin ang [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) kasama ang [PlatformIO extension para sa pagbuo ng microcontroller](https://platformio.org). Maaari mo ring gamitin ang Arduino IDE kung sanay ka na sa tool na ito, dahil walang ibibigay na mga tagubilin para rito.

### Developer kit para sa single-board computer

Kung interesado kang matuto tungkol sa pagbuo ng IoT gamit ang mga single-board computer, maaari mong kumpletuhin ang mga takdang-aralin gamit ang Raspberry Pi o virtual na device na tumatakbo sa PC o Mac mo.

Kailangan mo ng batayang kaalaman sa Python programming, dahil code lang na may kaugnayan sa mga sensor at actuator na gagamitin, at sa mga library na nakikipag-ugnayan sa cloud ang ituturo sa mga aralin.

> 💁 Kung gusto mong matutong mag-code sa Python, panoorin ang sumusunod na dalawang serye ng video:
>
> * [Python para sa mga baguhan](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Higit pang Python para sa mga baguhan](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Gagamitin sa mga takdang-aralin ang [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Kung Raspberry Pi ang ginagamit mo, maaari mong patakbuhin ang Pi gamit ang buong desktop na bersyon ng Raspberry Pi OS at gawin ang lahat ng pag-code nang direkta sa Pi gamit ang [bersyon ng VS Code para sa Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), o patakbuhin ang Pi bilang headless device at mag-code mula sa PC o Mac mo gamit ang VS Code at ang [Remote SSH extension](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) na nagbibigay-daan sa iyong kumonekta sa Pi at mag-edit, mag-debug at magpatakbo ng code na para bang direkta kang nagko-code rito.

Kung virtual na device ang pipiliin mo, direkta kang magko-code sa computer mo. Sa halip na gumamit ng mga sensor at actuator, gagamit ka ng tool para gayahin ang hardware na ito, magbigay ng mga value ng sensor na maaari mong tukuyin at ipakita sa screen ang mga resulta ng mga actuator.

## I-set up ang device mo

Bago ka makapagsimulang mag-program ng IoT device mo, kakailanganin mong magsagawa ng kaunting pagse-set up. Sundin ang mga nauugnay na tagubilin sa ibaba depende sa device na gagamitin mo.

> 💁 Kung wala ka pang device, sumangguni sa [gabay sa hardware](../../../hardware.md) para matulungan kang magpasya kung aling device ang gagamitin mo at kung anong karagdagang hardware ang kailangan mong bilhin. Hindi mo kailangang bumili ng hardware, dahil maaaring patakbuhin ang lahat ng proyekto gamit ang virtual na hardware.

May mga link din sa mga third-party na website mula sa mga gumawa ng hardware o tool na gagamitin mo sa mga tagubiling ito. Tinitiyak nito na palagi mong ginagamit ang pinakabagong mga tagubilin para sa iba't ibang tool at hardware.

Sundin ang nauugnay na gabay para i-set up ang device mo at kumpletuhin ang proyektong 'Hello World'. Ito ang magiging unang hakbang sa paggawa ng IoT nightlight sa loob ng 4 na aralin sa bahaging ito para makapagsimula.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Single-board computer - Raspberry Pi](pi.md)
* [Single-board computer - Virtual na device](virtual-device.md)

✅ Gagamit ka ng VS Code para sa Arduino at mga single-board computer. Kung hindi mo pa ito nagagamit, magbasa pa tungkol dito sa [site ng VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Mga aplikasyon ng IoT

Saklaw ng IoT ang napakaraming gamit sa ilang malalawak na pangkat:

* IoT para sa mamimili
* Komersiyal na IoT
* Pang-industriyang IoT
* IoT para sa imprastraktura

✅ Magsaliksik nang kaunti: Para sa bawat larangang inilalarawan sa ibaba, humanap ng isang konkretong halimbawang hindi binanggit sa teksto.

### Consumer IoT

Tumutukoy ang Consumer IoT sa mga IoT device na binibili at ginagamit ng mga mamimili sa bahay. Napakalaking tulong ng ilan sa mga device na ito, gaya ng mga smart speaker, smart heating system at robotic vacuum cleaner. Kaduda-duda naman ang pakinabang ng iba, gaya ng mga gripo na kinokontrol ng boses—dahil hindi mo na maisasara ang mga ito kapag hindi marinig ng voice control ang utos mo dahil sa tunog ng umaagos na tubig.

Binibigyang-kakayahan ng mga Consumer IoT device ang mga tao na higit pang magawa sa kanilang paligid, lalo na ang 1 bilyong taong may kapansanan. Nakapagbibigay ang mga robotic vacuum cleaner ng malilinis na sahig sa mga taong hirap kumilos at hindi kayang mag-vacuum nang mag-isa. Hinahayaan naman ng mga oven na kinokontrol ng boses ang mga taong mahina ang paningin o hirap kumilos na painitin ang oven sa pamamagitan lang ng pagsasalita. Nagbibigay-daan din ang mga health monitor sa mga pasyente na subaybayan mismo ang mga malalang kondisyon nila sa pamamagitan ng mas madalas at mas detalyadong mga update. Laganap na laganap na ang mga device na ito kaya maging ang maliliit na bata ay ginagamit na ang mga ito sa pang-araw-araw nilang buhay. Halimbawa, nagtakda ang mga estudyanteng nag-aaral nang virtual noong pandemya ng COVID ng mga timer sa mga smart home device para subaybayan ang mga gawain nila sa paaralan, o nagtakda ng mga alarm para ipaalala sa kanila ang mga paparating na klase.

✅ Anong mga Consumer IoT device ang dala mo o mayroon sa bahay ninyo?

### Commercial IoT

Saklaw ng Commercial IoT ang paggamit ng IoT sa lugar ng trabaho. Sa isang opisina, maaaring gumamit ng mga occupancy sensor at motion detector para kontrolin ang ilaw at init, nang sa gayon ay patay lamang ang mga ito kapag hindi kailangan—na nagpapababa sa gastos at carbon emissions. Sa isang pabrika, maaaring subaybayan ng mga IoT device ang mga panganib sa kaligtasan, gaya ng mga manggagawang walang suot na hard hat o ingay na umabot na sa mapanganib na antas. Sa retail, maaaring sukatin ng mga IoT device ang temperatura ng cold storage at abisuhan ang may-ari ng tindahan kapag lumampas sa kinakailangang saklaw ng temperatura ang refrigerator o freezer. Maaari rin nilang subaybayan ang mga paninda sa mga estante para malaman ng mga empleyado kung aling mga produktong naubos na ang kailangang lagyan muli. Lalong umaasa ang industriya ng transportasyon sa IoT para subaybayan ang lokasyon ng mga sasakyan, itala ang kilometrong tinakbo sa kalsada para sa singil sa paggamit nito, subaybayan ang oras ng pagmamaneho at pagsunod sa mga pahinga ng drayber, o abisuhan ang mga tauhan kapag papalapit na ang sasakyan sa depot upang makapaghanda sa pagkarga o pagbababa ng kargamento.

✅ Anong mga Commercial IoT device ang mayroon sa paaralan o lugar ng trabaho ninyo?

### Industrial IoT (IIoT)

Ang Industrial IoT, o IIoT, ay ang paggamit ng mga IoT device para kontrolin at pamahalaan ang mga makina sa malawakang saklaw. Maraming iba’t ibang gamit ito, mula sa mga pabrika hanggang sa digital na agrikultura.

Maraming iba’t ibang paraan ng paggamit ng mga IoT device sa mga pabrika. Maaaring subaybayan ang mga makina gamit ang maraming sensor para itala ang mga bagay gaya ng temperatura, pagyanig at bilis ng pag-ikot. Pagkatapos, maaaring subaybayan ang datos na ito upang maihinto ang makina kapag lumampas ito sa itinakdang mga limitasyon—halimbawa, kapag sobrang uminit ito. Maaari ring tipunin at suriin ang datos na ito sa paglipas ng panahon para maisagawa ang predictive maintenance. Dito, sinusuri ng mga AI model ang datos bago magkaroon ng sira at ginagamit ito para mahulaan ang iba pang pagkasira bago pa mangyari ang mga ito.

Mahalaga ang digital na agrikultura para mapakain ng planeta ang lumalaking populasyon, lalo na ang 2 bilyong tao sa 500 milyong sambahayang umaasa sa [pagsasakang pansarili](https://wikipedia.org/wiki/Subsistence_agriculture). Maaaring gumamit ang digital na agrikultura ng iilang sensor na nagkakahalaga ng ilang dolyar lang bawat isa, o ng malalaking komersyal na sistema. Maaaring magsimula ang isang magsasaka sa pagsubaybay sa temperatura at paggamit ng [growing degree days](https://wikipedia.org/wiki/Growing_degree-day) para mahulaan kung kailan handa nang anihin ang pananim. Maaari nilang ikonekta ang pagsubaybay sa kahalumigmigan ng lupa sa mga awtomatikong sistema ng patubig upang mabigyan ng sapat na tubig ang mga halaman, pero hindi sosobra, para hindi matuyo ang mga pananim at hindi rin masayang ang tubig. Mas pinalalawak pa ito ng mga magsasaka sa paggamit ng mga drone, datos ng satellite at AI para subaybayan ang paglaki ng pananim, sakit ng halaman at kalidad ng lupa sa malalawak na sakahan.

✅ Ano pang mga IoT device ang makatutulong sa mga magsasaka?

### Infrastructure IoT

Ang Infrastructure IoT ay ang pagsubaybay at pagkontrol sa lokal at pandaigdigang imprastrakturang ginagamit ng mga tao araw-araw.

[Mga Smart City](https://wikipedia.org/wiki/Smart_city) ang mga urbanong lugar na gumagamit ng mga IoT device para mangalap ng datos tungkol sa lungsod at gamitin ito para mapahusay ang pagpapatakbo rito. Karaniwang pinamamahalaan ang mga lungsod na ito sa pakikipagtulungan ng mga lokal na pamahalaan, akademya at lokal na negosyo. Sinusubaybayan at pinamamahalaan ang iba’t ibang bagay, mula sa transportasyon hanggang sa paradahan at polusyon. Halimbawa, mahalaga sa mga lokal na residente sa Copenhagen, Denmark, ang polusyon sa hangin, kaya sinusukat ito at ginagamit ang datos para tukuyin ang pinakamalinis na mga ruta para sa pagbibisikleta at pagtakbo.

[Mga smart power grid](https://wikipedia.org/wiki/Smart_grid) ay nagbibigay-daan sa mas mahusay na pagsusuri sa pangangailangan sa kuryente sa pamamagitan ng pangangalap ng datos sa paggamit nito sa bawat tahanan. Makagagabay ang datos na ito sa mga pagpapasya sa antas ng bansa, gaya ng kung saan magtatayo ng mga bagong planta ng kuryente. Makapagbibigay rin ito sa mga indibidwal na gumagamit ng impormasyon tungkol sa kung gaano karaming kuryente ang ginagamit nila at kung kailan nila ito ginagamit, pati ng mga mungkahi kung paano makatipid, gaya ng pag-charge ng mga de-kuryenteng sasakyan sa gabi.

✅ Kung maaari kang magdagdag ng mga IoT device para sukatin ang kahit ano sa lugar na tinitirhan mo, ano ang susukatin mo?

## Mga halimbawa ng IoT device na maaaring nasa paligid mo

Magugulat ka kung gaano karaming IoT device ang nasa paligid mo. Isinusulat ko ito mula sa bahay, at mayroon akong mga sumusunod na device na nakakonekta sa Internet at may mga smart feature gaya ng pagkontrol sa pamamagitan ng app o boses, o kakayahang magpadala ng datos sa telepono ko:

* Ilang smart speaker
* Refrigerator, dishwasher, oven at microwave
* Metro ng kuryente para sa mga solar panel
* Mga smart plug
* Video doorbell at mga security camera
* Smart thermostat na may maraming smart room sensor
* Pambukas ng pinto ng garahe
* Mga home entertainment system at TV na kinokontrol ng boses
* Mga ilaw
* Mga tracker ng kalusugan at fitness

May mga sensor ang lahat ng ganitong uri ng device at/o mga actuator, at kumokonekta ang mga ito sa Internet. Malalaman ko sa telepono ko kung bukas ang pinto ng garahe ko, at maaari kong utusan ang smart speaker ko na isara ito. Maaari ko pa itong itakda sa timer para awtomatiko itong magsara kapag bukas pa rin sa gabi. Kapag tumunog ang doorbell ko, makikita ko sa telepono ko kung sino ang naroon saanman ako sa mundo, at makakausap ko sila gamit ang speaker at mikroponong nakakabit sa doorbell. Nasusubaybayan ko ang blood glucose, tibok ng puso at mga pattern ng pagtulog ko, at hinahanap ko ang mga pattern sa datos para mapabuti ang kalusugan ko. Nakokontrol ko ang mga ilaw ko sa cloud, at nauupo ako sa dilim kapag napuputol ang koneksyon ko sa Internet.

---

## 🚀 Hamon

Maglista ng pinakamaraming IoT device na kaya mong makita sa bahay, paaralan o lugar ng trabaho ninyo—maaaring mas marami ang mga ito kaysa sa inaakala mo!!

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Pagbabalik-aral at Sariling Pag-aaral

Magbasa tungkol sa mga pakinabang at pagkabigo ng mga proyekto ng Consumer IoT. Maghanap sa mga site ng balita ng mga artikulo tungkol sa mga pagkakataong pumalpak ito, gaya ng mga isyu sa privacy, problema sa hardware o problemang dulot ng kawalan ng koneksyon.

Ilan sa mga halimbawa:

* Silipin ang Twitter account na **[Internet of Sh*t](https://twitter.com/internetofshit)** *(babala: may pagmumura)* para sa ilang magagandang halimbawa ng mga pumalyang Consumer IoT.
* [c|net - Iniligtas ng Apple Watch ko ang buhay ko: Nagbahagi ng kanilang mga kuwento ang 5 tao](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Inamin ng teknisyan ng ADT ang pag-espiya sa mga feed ng camera ng mga customer sa loob ng maraming taon](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(babala: pamboboso nang walang pahintulot)*

## Takdang-aralin

[Magsiyasat ng isang proyekto ng IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->