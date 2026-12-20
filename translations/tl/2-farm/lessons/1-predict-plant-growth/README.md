# Hulaan ang paglaki ng halaman gamit ang IoT

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-5.42b234299279d263.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Panimula

May ilang bagay na kailangan ang mga halaman para lumaki—tubig, carbon dioxide, sustansiya, liwanag, at init. Sa araling ito, matututuhan mo kung paano kalkulahin ang bilis ng paglaki at paghinog ng mga halaman sa pamamagitan ng pagsukat sa temperatura ng hangin.

Tatalakayin natin sa araling ito ang:

* [Digital na agrikultura](#digital-agriculture)
* [Bakit mahalaga ang temperatura sa pagsasaka?](#why-is-temperature-important-when-farming)
* [Sukatin ang temperatura ng paligid](#measure-ambient-temperature)
* [Mga growing degree day (GDD)](#growing-degree-days)
* [Kalkulahin ang GDD gamit ang datos mula sa sensor ng temperatura](#calculate-gdd-using-temperature-sensor-data)

## Digital na agrikultura

Binabago ng Digital na Agrikultura ang paraan ng pagsasaka sa pamamagitan ng paggamit ng mga kasangkapang nangangalap, nag-iimbak at nagsusuri ng datos mula sa pagsasaka. Kasalukuyan tayong nasa panahong inilalarawan ng World Economic Forum bilang “Ikaapat na Rebolusyong Industriyal,” at tinawag namang “Ikaapat na Rebolusyong Pang-agrikultura,” o “Agrikultura 4.0,” ang pagsikat ng digital na agrikultura.

> 🎓 Saklaw din ng terminong Digital na Agrikultura ang buong “value chain ng agrikultura,” o ang kabuuang paglalakbay mula bukid hanggang hapag-kainan. Kabilang dito ang pagsubaybay sa kalidad ng ani habang ipinadadala at pinoproseso ito bilang pagkain, mga sistema ng bodega at e-commerce, at maging mga app para sa pagpaparenta ng traktora!

Dahil sa mga pagbabagong ito, napapataas ng mga magsasaka ang ani, nababawasan ang paggamit ng mga pataba at pestisidyo, at nagagamit nang mas mahusay ang tubig. Bagama't pangunahing ginagamit ito sa mas mayayamang bansa, unti-unting bumababa ang presyo ng mga sensor at iba pang device, kaya nagiging mas abot-kaya ang mga ito sa mga umuunlad na bansa.

Ilan sa mga paraang nagiging posible dahil sa digital na agrikultura ay:

* Pagsukat ng temperatura—natutulungan ng pagsukat ng temperatura ang mga magsasaka na mahulaan ang paglaki at paghinog ng mga halaman.
* Awtomatikong pagdidilig—sukatin ang halumigmig ng lupa at buksan ang mga sistema ng irigasyon kapag masyadong tuyo ang lupa, sa halip na magdilig ayon sa iskedyul. Dahil sa nakaiskedyul na pagdidilig, maaaring kulang sa tubig ang mga pananim kapag mainit at tuyo ang panahon, o sobra naman ang tubig kapag umuulan. Sa pagdidilig lamang kapag kailangan ito ng lupa, mas napapahusay ng mga magsasaka ang paggamit nila ng tubig.
* Pagkontrol sa mga peste—maaaring gumamit ang mga magsasaka ng mga kamera sa mga awtomatikong robot o drone para maghanap ng mga peste, at pagkatapos ay maglagay lamang ng pestisidyo kung saan kailangan. Nababawasan nito ang dami ng nagagamit na pestisidyo at ang pagdaloy nito papunta sa mga lokal na suplay ng tubig.

✅ Magsaliksik. Ano pang mga pamamaraan ang ginagamit para mapataas ang ani?

> 🎓 Ginagamit ang terminong “Precision Agriculture” upang ilarawan ang pagmamasid, pagsukat at pagtugon sa mga pananim batay sa bawat bukid o maging sa mga bahagi nito. Kabilang dito ang pagsukat sa dami ng tubig, sustansiya at peste, at ang tumpak na pagtugon—halimbawa, pagdidilig lamang sa isang maliit na bahagi ng bukid.

## Bakit mahalaga ang temperatura sa pagsasaka?

Kapag pinag-aaralan ang mga halaman, itinuturo sa karamihan ng mga mag-aaral na kailangan ng mga ito ang tubig, liwanag, carbon dioxide (CO<sub>2</sub>) at mga sustansiya. Kailangan din ng mga halaman ang init para lumaki—kaya namumulaklak ang mga ito sa tagsibol habang tumataas ang temperatura, kaya maagang sumisibol ang mga snowdrop o daffodil dahil sa maikling panahong mainit ang panahon, at kaya napakahusay magpalaki ng mga halaman sa mga pinainit na bahay-patubuan at greenhouse.

> 🎓 Magkahawig ang ginagawa ng mga pinainit na bahay-patubuan at greenhouse, ngunit may mahalagang pagkakaiba. Artipisyal na pinaiinit ang mga bahay-patubuan kaya mas tumpak na nakokontrol ng mga magsasaka ang temperatura. Umaasa naman sa init ng araw ang mga greenhouse, at karaniwang mga bintana o iba pang bukasan lamang ang ginagamit para makalabas ang init.

May batayan o pinakamababang temperatura, pinakamainam na temperatura, at pinakamataas na temperatura ang mga halaman, na pawang nakabatay sa pang-araw-araw na karaniwang temperatura.

* Batayang temperatura—ito ang pinakamababang pang-araw-araw na karaniwang temperatura na kailangan para lumaki ang isang halaman.
* Pinakamainam na temperatura—ito ang pinakamainam na pang-araw-araw na karaniwang temperatura para makamit ang pinakamalaking paglaki.
* Pinakamataas na temperatura—ito ang pinakamataas na temperaturang kayang tiisin ng isang halaman. Kapag lumampas dito, hihinto ang paglaki ng halaman para makatipid ito ng tubig at manatiling buhay.

> 💁 Mga karaniwang temperatura ang mga ito, na kinuha mula sa temperatura sa araw at gabi. Kailangan din ng mga halaman ng magkakaibang temperatura sa araw at gabi para mas mahusay silang makapag-photosynthesis at makatipid ng enerhiya sa gabi.

Magkakaiba ang batayan, pinakamainam at pinakamataas na temperatura para sa bawat uri ng halaman. Kaya may mga halamang mahusay tumubo sa maiinit na bansa, samantalang ang iba ay sa mas malalamig na bansa.

✅ Magsaliksik. Para sa mga halamang nasa iyong hardin, paaralan o lokal na parke, alamin kung mahahanap mo ang batayang temperatura ng mga ito.

![Isang grap na nagpapakita ng pagtaas ng bilis ng paglaki kasabay ng pagtaas ng temperatura, at pagkatapos ay pagbaba nito kapag sobrang taas na ng temperatura](../../../../../translated_images/tl/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Ipinapakita ng grap sa itaas ang isang halimbawang grap ng bilis ng paglaki batay sa temperatura. Walang paglaki hanggang sa batayang temperatura. Tumataas ang bilis ng paglaki hanggang sa pinakamainam na temperatura, at pagkatapos ay bumababa ito matapos maabot ang rurok. Humihinto ang paglaki kapag naabot ang pinakamataas na temperatura.

Nagkakaiba-iba ang hugis ng grap na ito depende sa uri ng halaman. Mas matarik ang pagbaba ng ilan kapag lumampas sa pinakamainam na temperatura, samantalang mas mabagal naman ang pagtaas ng iba mula sa batayan hanggang sa pinakamainam na temperatura.

> 💁 Para makamit ng isang magsasaka ang pinakamainam na paglaki, kailangang malaman niya ang tatlong halaga ng temperatura at maunawaan ang hugis ng mga grap para sa mga halamang itinatanim niya.

Kung nakokontrol ng magsasaka ang temperatura, halimbawa sa isang komersiyal na bahay-patubuan, maaari niyang iangkop ito sa mga halaman niya. Halimbawa, itatakda sa humigit-kumulang 25°C sa araw at 20°C sa gabi ang temperatura sa isang komersiyal na bahay-patubuan ng kamatis para makamit ang pinakamabilis na paglaki.

> 🍅 Kapag pinagsama ang mga temperaturang ito sa artipisyal na ilaw, mga pataba at kontroladong antas ng CO<sub>2</sub> , nakapagtatanim at nakapag-aani ang mga komersiyal na magsasaka sa buong taon.

## Sukatin ang temperatura ng paligid

Maaaring gamitin ang mga sensor ng temperatura kasama ng mga IoT device para sukatin ang temperatura ng paligid.

### Gawain—sukatin ang temperatura

Sundin ang angkop na gabay para subaybayan ang temperatura gamit ang iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Single-board computer - Raspberry Pi](pi-temp.md)
* [Single-board computer - Virtual device](virtual-device-temp.md)

## Mga growing degree day

Ang mga growing degree day (na tinatawag ding growing degree unit) ay isang paraan ng pagsukat sa paglaki ng mga halaman batay sa temperatura. Ipagpalagay na may sapat na tubig, sustansiya at CO<sub>2</sub>, temperatura ang nagtatakda ng bilis ng paglaki.

Kinakalkula ang mga growing degree day, o GDD, bawat araw batay sa karaniwang temperatura sa Celsius para sa araw na iyon na mas mataas sa batayang temperatura ng halaman. Nangangailangan ang bawat halaman ng partikular na bilang ng GDD para lumaki, mamulaklak o mamunga at mahinog ang ani. Habang mas mataas ang GDD bawat araw, mas mabilis lumaki ang halaman.

> 🇺🇸 Para sa mga Amerikano, maaari ring kalkulahin ang growing degree day gamit ang Fahrenheit. Katumbas ng 9 GDD<sup>C</sup> (na growing degree day sa Celsius) ang 5 GDD<sup>F</sup> (na growing degree day sa Fahrenheit).

Medyo komplikado ang buong pormula para sa GDD, pero karaniwang ginagamit ang pinasimpleng ekwasyong ito bilang mahusay na pagtatantiya:

![GDD = (T max + T min) hinati sa 2, at ibawas ang T base](../../../../../translated_images/tl/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** —ito ang bilang ng mga growing degree day
* **T<sub>max</sub>** —ito ang pinakamataas na pang-araw-araw na temperatura sa digri Celsius
* **T<sub>min</sub>** —ito ang pinakamababang pang-araw-araw na temperatura sa digri Celsius
* **T<sub>base</sub>** —ito ang batayang temperatura ng halaman sa digri Celsius

> 💁 May mga baryasyon ng pormula na isinasaalang-alang ang T<sub>max</sub> na lampas sa 30°C o ang T<sub>min</sub> na mas mababa sa T<sub>base</sub>, pero hindi muna natin ito isasaalang-alang.

### Halimbawa—mais/Mais 🌽

Depende sa uri, nangangailangan ang mais (o maize) ng 800 hanggang 2,700 GDD bago mahinog, at 10°C ang batayang temperatura nito.

Sa unang araw na lumampas sa batayang temperatura, naitala ang mga sumusunod na temperatura:

| Sukat | Temp °C |
| :---------- | :-----: |
| Pinakamataas     | 16      |
| Pinakamababa     | 12      |

Isaksak ang mga numerong ito sa ating kalkulasyon:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Magbibigay ito ng kalkulasyong:

![GDD = (16 + 12) hinati sa 2, at ibawas ang 10; ang sagot ay 4](../../../../../translated_images/tl/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Nakatanggap ang mais ng 4 GDD sa araw na iyon. Kung ipagpapalagay na 800 GDD ang kailangan ng isang uri ng mais para mahinog, mangangailangan pa ito ng 796 GDD bago mahinog.

✅ Magsaliksik. Para sa mga halamang nasa iyong hardin, paaralan o lokal na parke, alamin kung mahahanap mo ang bilang ng GDD na kailangan ng mga ito para mahinog o mamunga.

## Kalkulahin ang GDD gamit ang datos mula sa sensor ng temperatura

Hindi lumalaki ang mga halaman batay sa takdang petsa—halimbawa, hindi ka makapagtatanim ng binhi at makatitiyak na mamumunga ang halaman pagkalipas mismo ng 100 araw. Sa halip, bilang magsasaka, maaari kang magkaroon ng tinatayang ideya kung gaano katagal lumaki ang isang halaman, at pagkatapos ay suriin araw-araw kung handa na ang mga pananim.

Malaki ang epekto nito sa dami ng trabahong kailangan sa isang malaking bukid, at nanganganib na hindi mapansin ng magsasaka ang mga pananim na maagang nahinog nang hindi inaasahan. Sa pagsukat ng temperatura, makakalkula ng magsasaka ang GDD na natanggap ng halaman, kaya susuriin lamang niya ito kapag malapit na sa inaasahang paghinog.

Sa pangangalap ng datos ng temperatura gamit ang IoT device, maaaring awtomatikong makatanggap ng abiso ang magsasaka kapag malapit nang mahinog ang mga halaman. Karaniwang ganito ang arkitektura nito: sinusukat ng mga IoT device ang temperatura, at pagkatapos ay ipinadadala ang datos ng telemetry sa Internet gamit ang MQTT o katulad nito. Pagkatapos, pinakikinggan ng code sa server ang datos na ito at sine-save ito sa isang lugar, gaya ng database. Dahil dito, maaari nang suriin ang datos sa ibang pagkakataon, halimbawa sa pamamagitan ng isang gabing proseso para kalkulahin ang GDD ng araw na iyon, pagsamahin ang GDD ng bawat pananim hanggang sa kasalukuyan, at magpadala ng babala kung malapit nang mahinog ang isang halaman.

![Ipinadadala ang datos ng telemetry sa server at sine-save sa database](../../../../../translated_images/tl/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Maaari ring dagdagan ng code sa server ang datos sa pamamagitan ng pagdaragdag ng karagdagang impormasyon. Halimbawa, maaaring magpadala ang IoT device ng identifier na nagsasaad kung aling device ito, at magagamit ito ng code sa server para alamin ang lokasyon ng device at kung anong mga pananim ang sinusubaybayan nito. Maaari rin itong magdagdag ng pangunahing datos gaya ng kasalukuyang oras, dahil walang kinakailangang hardware ang ilang IoT device para subaybayan ang tamang oras, o nangangailangan ang mga ito ng karagdagang code para kunin ang kasalukuyang oras mula sa Internet.

✅ Bakit sa palagay mo ay maaaring magkaiba ang temperatura sa magkakaibang bukid?

### Gawain—magpadala ng impormasyon tungkol sa temperatura

Sundin ang angkop na gabay para magpadala ng datos ng temperatura gamit ang MQTT sa pamamagitan ng iyong IoT device, nang sa gayon ay masuri ito sa ibang pagkakataon:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-temp-publish.md)

### Gawain—kunin at iimbak ang impormasyon tungkol sa temperatura

Kapag nagpapadala na ng telemetry ang IoT device, maaaring isulat ang code sa server para mag-subscribe sa datos na ito at iimbak ito. Sa halip na i-save ito sa database, ise-save ito ng code sa server sa isang Comma Separated Values (CSV) file. Iniimbak ng mga CSV file ang datos bilang mga hanay ng tekstong halaga, na pinaghihiwalay ng kuwit ang bawat halaga, at inilalagay sa bagong linya ang bawat tala. Maginhawa at madaling basahin ng tao ang mga ito, at malawak na sinusuportahan bilang paraan ng pag-save ng datos sa isang file.

Magkakaroon ng dalawang kolum ang CSV file— *date* at *temperature*. Itatakda ang kolum na *date* sa kasalukuyang petsa at oras kung kailan natanggap ng server ang mensahe, samantalang manggagaling ang *temperature* sa mensahe ng telemetry.

1. Ulitin ang mga hakbang sa aralin 4 para gumawa ng code sa server na mag-su-subscribe sa telemetry. Hindi mo kailangang magdagdag ng code para magpadala ng mga command.

    Ang mga hakbang para rito ay:

    * I-configure at i-activate ang Python Virtual Environment

    * I-install ang paho-mqtt pip package

    * Isulat ang code para makinig sa mga mensahe ng MQTT na ipinadala sa paksa ng telemetry

      > ⚠️ Kung kailangan, sumangguni sa [mga tagubilin sa aralin 4 para gumawa ng Python app na tumatanggap ng telemetry](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Pangalanan ang folder para sa proyektong ito `temperature-sensor-server`.

1. Tiyaking ipinapakita ng `client_name` na para sa proyektong ito ito:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Idagdag ang mga sumusunod na import sa itaas ng file, sa ilalim ng mga dati nang import:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Nag-i-import ito ng library para magbasa ng mga file, library para makipag-ugnayan sa mga CSV file, at library para tumulong sa mga petsa at oras.

1. Idagdag ang sumusunod na code bago ang `handle_telemetry` function:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Nagdedeklara ang code na ito ng ilang constant para sa pangalan ng file na susulatan at sa mga pangalan ng mga header ng kolum para sa CSV file. Karaniwang naglalaman ang unang hanay ng CSV file ng mga header ng kolum na pinaghihiwalay ng mga kuwit.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Idagdag ang sumusunod na code sa dulo ng `handle_telemetry` function:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Binubuksan ng code na ito ang CSV file, pagkatapos ay nagdaragdag ng bagong row sa dulo. Nasa row ang kasalukuyang petsa at oras na naka-format sa paraang madaling basahin, kasunod ang temperaturang natanggap mula sa IoT device. Iniimbak ang datos sa [ISO 8601 format](https://wikipedia.org/wiki/ISO_8601) kasama ang time zone, ngunit walang microsecond.

1. Patakbuhin ang code na ito gaya ng ginawa kanina, at tiyaking nagpapadala ng datos ang iyong IoT device. May gagawing CSV file na tinatawag na `temperature.csv` sa parehong folder. Kapag tiningnan mo ito, makikita mo ang mga petsa/at oras, pati na ang mga sukat ng temperatura:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Patakbuhin muna nang ilang sandali ang code na ito para makapagtala ng datos. Mainam kung patatakbuhin mo ito sa buong araw para makakuha ng sapat na datos sa pagkalkula ng GDD.

    > 💁 Kung gumagamit ka ng Virtual IoT Device, piliin ang random checkbox at magtakda ng saklaw para hindi pare-pareho ang temperaturang ibinabalik sa bawat pagkakataon.
    ![Piliin ang random checkbox at magtakda ng saklaw](../../../../../translated_images/tl/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Kung gusto mo itong patakbuhin sa buong araw, tiyaking hindi matutulog ang computer na nagpapatakbo ng iyong server code. Magagawa mo ito sa pamamagitan ng pagbabago sa mga setting ng power o pagpapatakbo ng gaya ng [Python script na ito para panatilihing aktibo ang system](https://github.com/jaqsparow/keep-system-active).
    
> Mahahanap mo ang code na ito sa folder na [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Gawain - kalkulahin ang GDD gamit ang nakaimbak na datos

Kapag nakapagtala na ng datos ng temperatura ang server, maaari nang kalkulahin ang GDD para sa isang halaman.

Narito ang mga hakbang para gawin ito nang manu-mano:

1. Alamin ang base temperature ng halaman. Halimbawa, para sa mga strawberry, 10°C ang base temperature.

1. Mula sa `temperature.csv`, hanapin ang pinakamataas at pinakamababang temperatura para sa araw na iyon

1. Gamitin ang naunang ibinigay na pagkalkula ng GDD para kalkulahin ang GDD

Halimbawa, kung 25°C ang pinakamataas na temperatura sa araw na iyon at 12°C naman ang pinakamababa:

![GDD = 25 dagdag ang 12, hinati sa 2, pagkatapos ay ibawas ang 10 sa resulta para makuha ang 8.5](../../../../../translated_images/tl/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Samakatuwid, nakatanggap na ang mga strawberry ng **8.5** GDD. Nangangailangan ang mga strawberry ng humigit-kumulang 250 GDD para mamunga, kaya matatagalan pa ito.

---

## 🚀 Hamon

Higit pa sa init ang kailangan ng mga halaman para lumaki. Ano pa ang mga kailangan nila?

Para sa mga ito, alamin kung may mga sensor na makasusukat sa mga ito. Kumusta naman ang mga actuator na kumokontrol sa mga antas na ito? Paano ka bubuo ng isa o higit pang IoT device para ma-optimize ang paglaki ng mga halaman?

## Pagsusulit pagkatapos ng lektyur

[Pagsusulit pagkatapos ng lektyur](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa pa tungkol sa digital agriculture sa [pahina ng Digital Agriculture sa Wikipedia](https://wikipedia.org/wiki/Digital_agriculture). Magbasa rin pa tungkol sa precision agriculture sa [pahina ng Precision Agriculture sa Wikipedia](https://wikipedia.org/wiki/Precision_agriculture).
* Mas komplikado ang buong pagkalkula ng growing degree days kaysa sa pinasimpleng bersyong ipinakita rito. Magbasa pa tungkol sa mas komplikadong equation at kung paano haharapin ang mga temperaturang mas mababa sa baseline sa [pahina ng Growing Degree Day sa Wikipedia](https://wikipedia.org/wiki/Growing_degree-day).
* Maaaring kapusin ang pagkain sa hinaharap kahit patuloy nating gamitin ang parehong pamamaraan sa pagsasaka. Matuto pa tungkol sa mga high-tech na pamamaraan sa pagsasaka sa [bidyong Hi-Tech Farms of Future sa YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Takdang-aralin

[I-visualize ang datos ng GDD gamit ang Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->