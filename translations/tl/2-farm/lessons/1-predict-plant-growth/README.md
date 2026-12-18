# Hulaan ang paglaki ng halaman gamit ang IoT

![Pangkalahatang sketchnote ng araling ito](../../../../../translated_images/tl/lesson-5.42b234299279d263.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Panimula

Kailangan ng mga halaman ng ilang bagay para lumaki—tubig, carbon dioxide, sustansya, liwanag, at init. Sa araling ito, matututuhan mong kalkulahin ang mga antas ng paglaki at paghinog ng mga halaman sa pamamagitan ng pagsukat sa temperatura ng hangin.

Tatalakayin sa araling ito ang:

* [Digital na agrikultura](#digital-agriculture)
* [Bakit mahalaga ang temperatura sa pagsasaka?](#why-is-temperature-important-when-farming)
* [Sukatin ang temperatura ng paligid](#measure-ambient-temperature)
* [Mga growing degree day (GDD)](#growing-degree-days)
* [Kalkulahin ang GDD gamit ang datos mula sa sensor ng temperatura](#calculate-gdd-using-temperature-sensor-data)

## Digital na agrikultura

Binabago ng Digital Agriculture ang paraan ng pagsasaka sa pamamagitan ng paggamit ng mga kasangkapang nangongolekta, nag-iimbak, at nagsusuri ng datos mula sa pagsasaka. Kasalukuyan tayong nasa panahong tinatawag ng World Economic Forum na “Ikaapat na Rebolusyong Industriyal,” at tinawag naman ang pag-usbong ng digital agriculture na “Ikaapat na Rebolusyong Pang-agrikultura,” o “Agriculture 4.0.”

> 🎓 Saklaw din ng Digital Agriculture ang buong “value chain ng agrikultura,” o ang buong paglalakbay mula sa bukid hanggang sa hapag-kainan. Kabilang dito ang pagsubaybay sa kalidad ng mga ani habang ipinadadala at pinoproseso ang mga ito bilang pagkain, mga sistema ng bodega at e-commerce, at maging mga app para sa pagrenta ng traktora.!

Dahil sa mga pagbabagong ito, napapataas ng mga magsasaka ang ani, nababawasan ang paggamit ng mga pataba at pestisidyo, at nagagamit nang mas episyente ang tubig. Bagama’t pangunahing ginagamit ito sa mas mayayamang bansa, unti-unting bumababa ang presyo ng mga sensor at iba pang device, kaya mas nagiging abot-kaya ang mga ito sa mga umuunlad na bansa.

Ilan sa mga paraang napapakinabangan dahil sa digital agriculture ay:

* Pagsukat ng temperatura—sa pagsukat ng temperatura, nahuhulaan ng mga magsasaka ang paglaki at paghinog ng mga halaman.
* Awtomatikong pagdidilig—pagsukat sa halumigmig ng lupa at pagpapagana ng mga sistema ng irigasyon kapag masyadong tuyo ang lupa, sa halip na magdilig ayon sa takdang oras. Dahil sa nakatakdang oras ng pagdidilig, maaaring kulangin sa tubig ang mga pananim sa mainit at tuyong panahon, o masobrahan naman sa tubig kapag umuulan. Sa pagdidilig lamang kapag kailangan ito ng lupa, mas napapahusay ng mga magsasaka ang paggamit nila ng tubig.
* Pagkontrol sa mga peste—maaaring gumamit ang mga magsasaka ng mga kamerang nakakabit sa mga awtomatikong robot o drone para maghanap ng mga peste, at saka lamang maglagay ng pestisidyo kung saan kailangan. Sa gayon, nababawasan ang dami ng pestisidyong ginagamit at ang pag-agos nito papunta sa mga lokal na pinagkukunan ng tubig.

✅ Magsaliksik. Ano pang mga pamamaraan ang ginagamit para mapataas ang ani?

> 🎓 Ginagamit ang terminong “Precision Agriculture” para tukuyin ang pagmamasid, pagsukat, at pagtugon sa mga pananim batay sa bawat bukid o maging sa mga bahagi lamang nito. Kabilang dito ang pagsukat sa antas ng tubig, sustansya, at mga peste, at ang tumpak na pagtugon sa mga ito, gaya ng pagdidilig sa maliit na bahagi lamang ng bukid.

## Bakit mahalaga ang temperatura sa pagsasaka?

Kapag pinag-aaralan ang mga halaman, itinuturo sa karamihan ng mga mag-aaral ang kahalagahan ng tubig, liwanag, carbon dioxide (CO<sub>2</sub>) at mga sustansya. Kailangan din ng init ang mga halaman para lumaki—kaya namumulaklak ang mga ito sa tagsibol habang umiinit ang panahon, kaya maagang sumisibol ang mga snowdrop o daffodil matapos ang maikling panahon ng pag-init, at kaya napakahusay ng mga hot house at greenhouse sa pagpapalago ng mga halaman.

> 🎓 Magkahawig ang ginagawa ng mga hot house at greenhouse, ngunit may mahalagang pagkakaiba. Artipisyal na pinaiinit ang mga hot house para mas tumpak na makontrol ng mga magsasaka ang temperatura. Umaasa naman sa init ng araw ang mga greenhouse, at karaniwang mga bintana o iba pang bukasan lamang ang ginagamit para makalabas ang init.

May batayan o pinakamababang temperatura, pinakamainam na temperatura, at pinakamataas na temperatura ang mga halaman, na pawang batay sa pang-araw-araw na karaniwang temperatura.

* Batayang temperatura—ito ang pinakamababang pang-araw-araw na karaniwang temperaturang kailangan para lumaki ang halaman.
* Pinakamainam na temperatura—ito ang pinakamainam na pang-araw-araw na karaniwang temperatura para makamit ang pinakamalaking paglaki.
* Pinakamataas na temperatura—ito ang pinakamataas na temperaturang kayang tiisin ng halaman. Kapag mas mataas dito, hihinto ang halaman sa paglaki para makatipid ng tubig at manatiling buhay.

> 💁 Mga karaniwang temperatura ang mga ito, na kinuwenta mula sa temperatura sa araw at gabi. Kailangan din ng mga halaman ng magkakaibang temperatura sa araw at gabi para mas mahusay silang makapag-photosynthesize at makatipid ng enerhiya sa gabi.

Magkakaiba ang batayan, pinakamainam, at pinakamataas na temperatura ng bawat uri ng halaman. Kaya may mga halamang mahusay lumago sa maiinit na bansa at may iba namang sa malalamig na bansa.

✅ Magsaliksik. Para sa mga halaman sa inyong hardin, paaralan, o lokal na parke, alamin kung mahahanap mo ang batayang temperatura ng mga ito.

![Isang grap na nagpapakita ng pagtaas ng antas ng paglaki habang tumataas ang temperatura, at pagbaba nito kapag sobrang taas na ng temperatura](../../../../../translated_images/tl/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Ipinapakita ng grap sa itaas ang halimbawa ng ugnayan ng antas ng paglaki at temperatura. Walang paglaki hanggang sa maabot ang batayang temperatura. Tumataas ang antas ng paglaki hanggang sa pinakamainam na temperatura, at pagkatapos ay bumababa mula sa pinakamataas na antas nito. Kapag naabot na ang pinakamataas na temperatura, hihinto ang paglaki.

Nagkakaiba-iba ang hugis ng grap na ito sa bawat uri ng halaman. Mas matarik ang pagbaba ng ilan kapag lumampas na sa pinakamainam na temperatura, samantalang mas mabagal namang tumataas ang iba mula sa batayan hanggang sa pinakamainam na temperatura.

> 💁 Para makamit ng isang magsasaka ang pinakamahusay na paglaki, kailangan niyang malaman ang tatlong halaga ng temperatura at maunawaan ang hugis ng mga grap para sa mga halamang itinatanim niya.

Kung makokontrol ng magsasaka ang temperatura, halimbawa sa isang komersiyal na hot house, maaayos niya ang mga kondisyon para sa mga halaman. Halimbawa, itatakda sa humigit-kumulang 25°C sa araw at 20°C sa gabi ang temperatura ng komersiyal na hot house na nagtatanim ng kamatis para pinakamabilis ang paglaki.

> 🍅 Kapag pinagsama ang mga temperaturang ito sa artipisyal na ilaw, mga pataba, at kontroladong antas ng CO<sub>2</sub> 2, makapagtatanim at makapag-aani ang mga komersiyal na nagtatanim sa buong taon.

## Sukatin ang temperatura ng paligid

Maaaring gamitin ang mga sensor ng temperatura kasama ng mga IoT device para sukatin ang temperatura ng paligid.

### Gawain—sukatin ang temperatura

Sundin ang naaangkop na gabay para subaybayan ang temperatura gamit ang iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Single-board computer - Raspberry Pi](pi-temp.md)
* [Single-board computer - Virtual device](virtual-device-temp.md)

## Mga growing degree day

Ang mga growing degree day (na kilala rin bilang growing degree unit) ay paraan ng pagsukat sa paglaki ng mga halaman batay sa temperatura. Ipagpalagay na may sapat na tubig, sustansya, at CO<sub>2</sub>2 ang halaman; temperatura ang nagtatakda ng bilis ng paglaki.

Kinakalkula ang mga growing degree day, o GDD, bawat araw bilang karaniwang temperatura sa Celsius sa isang araw na mas mataas sa batayang temperatura ng halaman. Kailangan ng bawat halaman ng tiyak na bilang ng GDD para lumaki, mamulaklak, mamunga, at mahinog ang ani. Habang mas maraming GDD bawat araw, mas mabilis lumaki ang halaman.

> 🇺🇸 Para sa mga Amerikano, maaari ring kalkulahin ang mga growing degree day gamit ang Fahrenheit. Ang 5 GDD<sup>C</sup> (na growing degree day sa Celsius) ay katumbas ng 9 GDD<sup>F</sup> (na growing degree day sa Fahrenheit).

Medyo masalimuot ang buong pormula para sa GDD, pero may pinasimpleng ekwasyon na madalas gamitin bilang mahusay na pagtataya:

![GDD = T max + T min na hinati sa 2, at ibawas ang T base](../../../../../translated_images/tl/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** —ito ang bilang ng mga growing degree day
* **T<sub>max</sub>** —ito ang pinakamataas na temperatura bawat araw, sa digri Celsius
* **T<sub>min</sub>** —ito ang pinakamababang temperatura bawat araw, sa digri Celsius
* **T<sub>base</sub>** —ito ang batayang temperatura ng halaman, sa digri Celsius

> 💁 May mga baryasyon na isinasaalang-alang ang T<sub>max</sub> na lampas sa 30°C o T<sub>min</sub> na mas mababa sa T<sub>base</sub>, pero hindi muna natin isasaalang-alang ang mga ito.

### Halimbawa—Mais/Mais 🌽

Depende sa barayti, kailangan ng mais (o maize) ng 800 hanggang 2,700 GDD para mahinog, at 10°C ang batayang temperatura nito.

Sa unang araw na lumampas sa batayang temperatura, nasukat ang mga sumusunod na temperatura:

| Sukat | Temp °C |
| :---------- | :-----: |
| Pinakamataas     | 16      |
| Pinakamababa     | 12      |

Kapag ipinasok ang mga bilang na ito sa ating kalkulasyon:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Magbibigay ito ng kalkulasyong:

![GDD = 16 + 12 na hinati sa 2, at ibawas ang 10, kaya ang sagot ay 4](../../../../../translated_images/tl/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Nakatanggap ang mais ng 4 GDD sa araw na iyon. Ipagpalagay na kailangan ng isang barayti ng mais ng 800 GDD para mahinog; mangangailangan pa ito ng 796 GDD para mahinog.

✅ Magsaliksik. Para sa mga halaman sa inyong hardin, paaralan, o lokal na parke, alamin kung mahahanap mo ang bilang ng GDD na kailangan ng mga ito para mahinog o mamunga.

## Kalkulahin ang GDD gamit ang datos mula sa sensor ng temperatura

Hindi tumutubo ang mga halaman ayon sa takdang petsa—halimbawa, hindi ka makapagtatanim ng binhi at makaaasang mamumunga ang halaman pagkalipas mismo ng 100 araw. Sa halip, bilang magsasaka, maaari mong tantiyahin kung gaano katagal lumaki ang isang halaman, at pagkatapos ay araw-araw na tingnan kung handa nang anihin ang mga pananim.

Malaki ang epekto nito sa dami ng kailangang paggawa sa isang malaking bukid, at nanganganib na hindi mapansin ng magsasaka ang mga pananim na hindi inaasahang nahinog nang maaga. Sa pagsukat ng temperatura, makakalkula ng magsasaka ang GDD na natanggap ng isang halaman, kaya kailangan na lamang niyang magsuri kapag malapit na ito sa inaasahang paghinog.

Sa pangangalap ng datos ng temperatura gamit ang IoT device, maaaring awtomatikong makatanggap ng abiso ang magsasaka kapag malapit nang mahinog ang mga halaman. Karaniwang ganito ang arkitektura: sinusukat ng mga IoT device ang temperatura, at ipinapadala sa Internet ang datos ng telemetry gamit ang gaya ng MQTT. Pagkatapos, tumatanggap ang server code ng datos na ito at iniimbak ito sa kung saan, gaya ng database. Dahil dito, masusuri ang datos sa ibang pagkakataon—halimbawa, maaaring magpatakbo ng gabi-gabing trabaho para kalkulahin ang GDD sa araw na iyon, pagsamahin ang GDD ng bawat pananim hanggang sa kasalukuyan, at magbigay ng abiso kung malapit nang mahinog ang isang halaman.

![Ipinapadala ang datos ng telemetry sa isang server at pagkatapos ay iniimbak sa isang database](../../../../../translated_images/tl/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Maaari ring dagdagan ng server code ang datos sa pamamagitan ng pagdaragdag ng karagdagang impormasyon. Halimbawa, maaaring magpadala ang IoT device ng identifier para tukuyin kung aling device ito, at magamit ito ng server code para hanapin ang lokasyon ng device at malaman kung anong mga pananim ang sinusubaybayan nito. Maaari rin itong magdagdag ng pangunahing datos gaya ng kasalukuyang oras, dahil walang kinakailangang hardware ang ilang IoT device para masubaybayan ang eksaktong oras, o nangangailangan ang mga ito ng karagdagang code para kunin ang kasalukuyang oras mula sa Internet.

✅ Bakit kaya magkakaiba ang temperatura sa iba’t ibang bukid?

### Gawain—magpadala ng impormasyon tungkol sa temperatura

Sundin ang naaangkop na gabay para magpadala ng datos ng temperatura gamit ang MQTT sa pamamagitan ng iyong IoT device, upang masuri ito sa ibang pagkakataon:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-temp-publish.md)

### Gawain—kunin at iimbak ang impormasyon tungkol sa temperatura

Kapag nagpapadala na ng telemetry ang IoT device, maaaring isulat ang server code para mag-subscribe sa datos na ito at mag-imbak nito. Sa halip na i-save ito sa database, ise-save ito ng server code sa isang Comma Separated Values (CSV) file. Iniimbak ng mga CSV file ang datos bilang mga hanay ng text, na pinaghihiwalay ng kuwit ang bawat halaga at inilalagay sa bagong linya ang bawat tala. Maginhawa, madaling basahin ng tao, at malawak na sinusuportahang paraan ang mga ito ng pag-iimbak ng datos bilang file.

Magkakaroon ng dalawang column ang CSV file— *petsa* at *temperatura*. Itatakda ang column na *petsa* sa kasalukuyang petsa at oras kung kailan natanggap ng server ang mensahe, samantalang ang *temperatura* ay manggagaling sa mensahe ng telemetry.

1. Ulitin ang mga hakbang sa aralin 4 para gumawa ng server code na mag-subscribe sa telemetry. Hindi mo kailangang magdagdag ng code para magpadala ng mga command.

    Narito ang mga hakbang:

    * I-configure at i-activate ang Python Virtual Environment

    * I-install ang paho-mqtt pip package

    * Isulat ang code para makinig sa mga MQTT message na ipinadala sa telemetry topic

      > ⚠️ Maaari mong tingnan ang [mga tagubilin sa aralin 4 para gumawa ng Python app na tumatanggap ng telemetry kung kailangan](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Pangalanan ang folder para sa proyektong ito `temperature-sensor-server`.

1. Tiyaking `client_name` nakasaad dito ang proyektong ito:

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

    Nagdedeklara ang code na ito ng ilang constant para sa pangalan ng file na susulatan at sa mga pangalan ng header ng column para sa CSV file. Karaniwang nasa unang row ng CSV file ang mga header ng column na pinaghihiwalay ng kuwit.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Idagdag ang sumusunod na code sa dulo ng `handle_telemetry` function:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Binubuksan ng code na ito ang CSV file, pagkatapos ay nagdaragdag ng bagong row sa dulo. Nasa row ang kasalukuyang petsa at oras na naka-format sa paraang madaling basahin, na sinusundan ng temperaturang natanggap mula sa IoT device. Nakaimbak ang data sa [format na ISO 8601](https://wikipedia.org/wiki/ISO_8601) kasama ang time zone, ngunit walang microsecond.

1. Patakbuhin ang code na ito gaya ng ginawa kanina, at tiyaking nagpapadala ng data ang iyong IoT device. Gagawa ng CSV file na tinatawag na `temperature.csv` sa parehong folder. Kung titingnan mo ito, makikita mo ang petsa/at mga sukat ng temperatura:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Patakbuhin nang ilang sandali ang code na ito upang makakuha ng data. Mainam na patakbuhin ito sa loob ng isang buong araw upang makakuha ng sapat na data para sa mga kalkulasyon ng GDD.

    > 💁 Kung gumagamit ka ng Virtual IoT Device, piliin ang checkbox na random at magtakda ng saklaw upang maiwasang magkapareho ang temperatura sa bawat pagbabalik ng halaga ng temperatura.
    ![Piliin ang checkbox na random at magtakda ng saklaw](../../../../../translated_images/tl/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Kung gusto mo itong patakbuhin sa loob ng isang buong araw, kailangan mong tiyaking hindi matutulog ang computer na nagpapatakbo ng iyong server code. Magagawa mo ito sa pamamagitan ng pagbabago sa mga setting ng power o pagpapatakbo ng gaya ng [Python script na ito na nagpapanatiling aktibo ng system](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Makikita mo ang code na ito sa folder na [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Gawain - kalkulahin ang GDD gamit ang nakaimbak na data

Kapag nakakuha na ng data ng temperatura ang server, maaaring kalkulahin ang GDD para sa isang halaman.

Ang mga hakbang para gawin ito nang mano-mano ay:

1. Hanapin ang batayang temperatura ng halaman. Halimbawa, para sa mga strawberry, 10°C ang batayang temperatura.

1. Mula sa `temperature.csv`, hanapin ang pinakamataas at pinakamababang temperatura sa araw na iyon

1. Gamitin ang naunang ibinigay na kalkulasyon ng GDD upang kalkulahin ang GDD

Halimbawa, kung 25°C ang pinakamataas na temperatura sa araw na iyon at 12°C naman ang pinakamababa:

![GDD = 25 + 12 na hinati sa 2, pagkatapos ay ibawas ang 10 sa resulta upang makuha ang 8.5](../../../../../translated_images/tl/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Samakatuwid, nakatanggap na ang mga strawberry ng **8.5** GDD. Nangangailangan ang mga strawberry ng humigit-kumulang 250 GDD upang mamunga, kaya matatagalan pa ito.

---

## 🚀 Hamon

Higit pa sa init ang kailangan ng mga halaman upang lumaki. Ano pa ang mga kailangan nila?

Para sa mga ito, alamin kung may mga sensor na makakasukat sa mga ito. Kumusta naman ang mga actuator na kumokontrol sa mga antas na ito? Paano ka bubuo ng isa o higit pang IoT device upang mapahusay ang paglaki ng halaman?

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Pagrepaso at Sariling Pag-aaral

* Magbasa pa tungkol sa digital agriculture sa [pahina ng Digital Agriculture sa Wikipedia](https://wikipedia.org/wiki/Digital_agriculture). Magbasa rin pa tungkol sa precision agriculture sa [pahina ng Precision Agriculture sa Wikipedia](https://wikipedia.org/wiki/Precision_agriculture).
* Mas masalimuot ang buong kalkulasyon ng growing degree days kaysa sa pinasimpleng kalkulasyong ibinigay dito. Magbasa pa tungkol sa mas masalimuot na equation at kung paano haharapin ang mga temperaturang mas mababa sa batayan sa [pahina ng Growing Degree Day sa Wikipedia](https://wikipedia.org/wiki/Growing_degree-day).
* Maaaring kapusin sa pagkain sa hinaharap kahit patuloy pa rin nating gamitin ang mga kasalukuyang pamamaraan sa pagsasaka. Matuto pa tungkol sa mga high-tech na pamamaraan sa pagsasaka sa video na ito [Hi-Tech Farms of Future sa YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Takdang-aralin

[Ilarawan sa grap ang data ng GDD gamit ang Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->