# Interakcia s fyzickým svetom pomocou senzorov a akčných členov

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

Táto lekcia bola súčasťou série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) z [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcia bola rozdelená do 2 videí – hodinovej lekcie a hodinových konzultačných hodín, ktoré sa podrobnejšie venovali niektorým častiam lekcie a odpovedali na otázky.

[![Lekcia 3: Interakcia s fyzickým svetom pomocou senzorov a akčných členov](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lekcia 3: Interakcia s fyzickým svetom pomocou senzorov a akčných členov – konzultačné hodiny](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Kliknutím na obrázky vyššie si pozriete videá

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Úvod

V tejto lekcii sa oboznámite s dvoma dôležitými konceptmi pre vaše zariadenie IoT – senzormi a akčnými členmi. Vyskúšate si prácu s oboma: do projektu IoT pridáte svetelný senzor a potom LED diódu ovládanú intenzitou svetla, čím vytvoríte nočné svetlo.

V tejto lekcii sa budeme venovať týmto témam:

* [Čo sú senzory?](#what-are-sensors)
* [Použitie senzora](#use-a-sensor)
* [Typy senzorov](#sensor-types)
* [Čo sú akčné členy?](#what-are-actuators)
* [Použitie akčného člena](#use-an-actuator)
* [Typy akčných členov](#actuator-types)

## Čo sú senzory?

Senzory sú hardvérové zariadenia, ktoré snímajú fyzický svet – merajú jednu alebo viac jeho vlastností a odosielajú tieto informácie do zariadenia IoT. Existuje veľké množstvo senzorov, pretože možno merať mnoho vecí, od prírodných vlastností, ako je teplota vzduchu, až po fyzické interakcie, ako je pohyb.

Medzi bežné senzory patria:

* Teplotné senzory – snímajú teplotu vzduchu alebo teplotu prostredia, v ktorom sú ponorené. Pre nadšencov a vývojárov sa často kombinujú so senzormi tlaku vzduchu a vlhkosti do jedného senzora.
* Tlačidlá – zisťujú, kedy boli stlačené.
* Svetelné senzory – zisťujú intenzitu svetla, pričom môžu snímať konkrétne farby, UV svetlo, IR svetlo alebo všeobecne viditeľné svetlo.
* Kamery – snímajú vizuálnu podobu sveta tak, že vytvárajú fotografie alebo streamujú video.
* Akcelerometre – snímajú pohyb vo viacerých smeroch.
* Mikrofóny – snímajú zvuk, či už všeobecnú úroveň zvuku, alebo zvuk z určitého smeru.

✅ Urobte si prieskum. Aké senzory má váš telefón?

Všetky senzory majú jednu spoločnú vlastnosť – čokoľvek snímajú, premieňajú na elektrický signál, ktorý dokáže zariadenie IoT interpretovať. Spôsob interpretácie tohto elektrického signálu závisí od senzora aj od komunikačného protokolu používaného na komunikáciu so zariadením IoT.

## Použitie senzora

Podľa príslušného návodu nižšie pridajte senzor do svojho zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Jednodoskový počítač – Raspberry Pi](pi-sensor.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-sensor.md)

## Typy senzorov

Senzory sú buď analógové, alebo digitálne.

### Analógové senzory

Medzi najzákladnejšie senzory patria analógové senzory. Tieto senzory prijímajú napätie zo zariadenia IoT, ich súčiastky toto napätie upravujú a následne sa zmeria napätie vracajúce sa zo senzora, aby sa získala hodnota senzora.

> 🎓 Napätie vyjadruje, akou silou sa elektrina presúva z jedného miesta na druhé, napríklad z kladného pólu batérie na záporný. Štandardná batéria AA má napríklad napätie 1,5 V (V je značka pre volty) a dokáže tlačiť elektrinu silou 1,5 V z kladného pólu na záporný. Rôzne elektrické zariadenia potrebujú na fungovanie rôzne napätia. Napríklad LED dióda môže svietiť pri napätí 2 – 3 V, ale 100 W žiarovka s vláknom potrebuje 240 V. Viac o napätí sa dočítate na stránke [Napätie na Wikipédii](https://wikipedia.org/wiki/Voltage).

Jedným z príkladov je potenciometer. Ide o ovládač, ktorý možno otáčať medzi dvoma polohami a senzor meria jeho pootočenie.

![Potenciometer nastavený do strednej polohy: privádza sa doň 5 voltov a vracia napätie 3,8 voltu](../../../../../translated_images/sk/potentiometer.35a348b9ce22f6ec.webp)

Zariadenie IoT vyšle do potenciometra elektrický signál s určitým napätím, napríklad (5 V). Pri nastavovaní potenciometra sa mení napätie, ktoré vychádza z jeho druhej strany. Predstavte si potenciometer označený číslami od 0 do [11](https://wikipedia.org/wiki/Up_to_eleven), napríklad ovládač hlasitosti na zosilňovači. Keď je potenciometer úplne vypnutý (0) bude výstupné napätie 0 V (0 voltov) . Keď je úplne zapnutý (11), 5 V (5 voltov) bude výstupné napätie.

> 🎓 Toto je zjednodušené vysvetlenie. Viac o potenciometroch a premenlivých rezistoroch sa dočítate na stránke Wikipédie o [potenciometroch](https://wikipedia.org/wiki/Potentiometer).

Zariadenie IoT potom odčíta napätie vychádzajúce zo senzora a môže naň reagovať. V závislosti od senzora môže ísť o ľubovoľnú hodnotu alebo o hodnotu zodpovedajúcu štandardnej jednotke. Napríklad analógový teplotný senzor založený na súčiastke nazývanej [termistor](https://wikipedia.org/wiki/Thermistor) mení svoj odpor v závislosti od teploty. Výstupné napätie možno výpočtom v kóde previesť na teplotu v kelvinoch a následne na °C alebo °F.

✅ Čo si myslíte, že sa stane, ak senzor vráti vyššie napätie, než aké prijal (napríklad ak pochádza z externého napájacieho zdroja)? ⛔️ NESKÚŠAJTE to.

#### Prevod analógového signálu na digitálny

Zariadenia IoT sú digitálne – nedokážu pracovať s analógovými hodnotami, pracujú iba s 0 a 1. To znamená, že hodnoty z analógových senzorov sa pred spracovaním musia previesť na digitálny signál. Mnohé zariadenia IoT majú analógovo-digitálne prevodníky (ADC) na prevod analógových vstupov na digitálne vyjadrenie ich hodnôt. Senzory môžu využívať ADC aj prostredníctvom dosky s konektormi. Napríklad v ekosystéme Seeed Grove s Raspberry Pi sa analógové senzory pripájajú do vyhradených portov na doske „hat“, ktorá je pripojená ku GPIO pinom Pi. Táto doska obsahuje ADC na prevod napätia na digitálny signál, ktorý možno odoslať z GPIO pinov Pi.

Predstavte si, že máte k zariadeniu IoT pracujúcemu s napätím 3,3 V pripojený analógový svetelný senzor, ktorý vracia hodnotu 1 V. Táto hodnota 1 V v digitálnom svete nič neznamená, preto ju treba previesť. Napätie sa prevedie na analógovú hodnotu pomocou stupnice, ktorá závisí od zariadenia a senzora. Napríklad svetelný senzor Seeed Grove poskytuje hodnoty od 0 do 1 023. Pri tomto senzore napájanom napätím 3,3 V zodpovedá výstup 1 V hodnote 300. Zariadenie IoT nedokáže pracovať s hodnotou 300 ako s analógovou hodnotou, preto ju doska Grove prevedie na `0000000100101100`, teda binárny zápis čísla 300. Zariadenie IoT potom túto hodnotu spracuje.

✅ Ak nepoznáte binárnu sústavu, urobte si krátky prieskum a zistite, ako sa čísla zapisujú pomocou núl a jednotiek. Dobrým začiatkom je lekcia [BBC Bitesize o úvode do binárnej sústavy](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Z pohľadu programovania sa o toto všetko zvyčajne starajú knižnice dodávané so senzormi, takže sa o prevod nemusíte starať. Pri svetelnom senzore Grove by ste použili knižnicu Python a zavolali `light` vlastnosť alebo použili knižnicu Arduino a zavolali `analogRead` na získanie hodnoty 300.

### Digitálne senzory

Digitálne senzory podobne ako analógové snímajú okolitý svet pomocou zmien elektrického napätia. Rozdiel je v tom, že vysielajú digitálny signál: buď merajú iba dva stavy, alebo používajú vstavaný ADC. Digitálne senzory sú čoraz bežnejšie, pretože odpadá potreba používať ADC na doske s konektormi alebo priamo v zariadení IoT.

Najjednoduchším digitálnym senzorom je tlačidlo alebo vypínač. Ide o senzor s dvoma stavmi – zapnutý a vypnutý.

![Do tlačidla sa privádza 5 voltov. Keď nie je stlačené, vracia 0 voltov; po stlačení vracia 5 voltov](../../../../../translated_images/sk/button.eadb560b77ac45e5.webp)

Piny zariadení IoT, napríklad GPIO piny, dokážu tento signál priamo odčítať ako 0 alebo 1. Ak je privádzané napätie rovnaké ako vrátené napätie, odčítaná hodnota je 1, inak je 0. Signál netreba prevádzať, pretože môže mať iba hodnotu 1 alebo 0.

> 💁 Napätia nikdy nie sú úplne presné, najmä preto, že súčiastky v senzore majú určitý odpor, takže sa zvyčajne počíta s toleranciou. Napríklad GPIO piny Raspberry Pi pracujú s napätím 3,3 V a návratový signál vyšší ako 1,8 V vyhodnotia ako 1 a signál nižší ako 1,8 V ako 0.

* Do tlačidla vstupuje 3,3 V. Tlačidlo je vypnuté, takže na výstupe je 0 V a výsledná hodnota je 0
* Do tlačidla vstupuje 3,3 V. Tlačidlo je zapnuté, takže na výstupe je 3,3 V a výsledná hodnota je 1

Pokročilejšie digitálne senzory odčítavajú analógové hodnoty a potom ich pomocou vstavaných ADC prevádzajú na digitálne signály. Digitálny teplotný senzor napríklad stále používa termočlánok rovnako ako analógový senzor a meria zmenu napätia spôsobenú odporom termočlánku pri aktuálnej teplote. Namiesto odoslania analógovej hodnoty a spoliehania sa na zariadenie alebo dosku s konektormi, ktorá ju prevedie na digitálny signál, hodnotu prevedie ADC zabudovaný v senzore a odošle ju zariadeniu IoT ako rad núl a jednotiek. Tieto nuly a jednotky sa odosielajú rovnako ako digitálny signál tlačidla: 1 znamená plné napätie a 0 znamená 0 V.

![Digitálny teplotný senzor prevádza analógové meranie na binárne údaje, kde 0 znamená 0 voltov a 1 znamená 5 voltov, a potom ich odosiela zariadeniu IoT](../../../../../translated_images/sk/temperature-as-digital.85004491b977bae1.webp)

Prenos digitálnych údajov umožňuje vytvárať zložitejšie senzory, ktoré odosielajú podrobnejšie údaje, pri zabezpečených senzoroch dokonca aj šifrované údaje. Príkladom je kamera. Tento senzor zachytí obraz a odošle ho zariadeniu IoT ako digitálne údaje obsahujúce daný obraz, zvyčajne v komprimovanom formáte, napríklad JPEG. Kamera môže dokonca streamovať video tak, že zachytáva snímky a odosiela buď každú kompletnú snímku, alebo komprimovaný videosignál.

## Čo sú akčné členy?

Akčné členy sú opakom senzorov – premieňajú elektrický signál zo zariadenia IoT na interakciu s fyzickým svetom, napríklad na vyžarovanie svetla či zvuku alebo na pohyb motora.

Medzi bežné akčné členy patria:

* LED dióda – po zapnutí vyžaruje svetlo
* Reproduktor – vydáva zvuk podľa prijatého signálu, od jednoduchého bzučiaka až po reproduktor, ktorý prehráva hudbu
* Krokový motor – premieňa signál na presne určený uhol otočenia, napríklad otočenie ovládača o 90°
* Relé – spínač, ktorý možno zapnúť alebo vypnúť elektrickým signálom. Umožňuje, aby malé napätie zo zariadenia IoT zaplo zariadenie s vyšším napätím.
* Obrazovky – zložitejšie akčné členy, ktoré zobrazujú informácie na viacsegmentovom displeji. Môžu to byť jednoduché LED displeje aj obrazovky s vysokým rozlíšením na prehrávanie videa.

✅ Urobte si prieskum. Aké akčné členy má váš telefón?

## Použitie akčného člena

Podľa príslušného návodu nižšie pridajte do zariadenia IoT akčný člen ovládaný senzorom a vytvorte tak nočné svetlo IoT. Zariadenie bude pomocou svetelného senzora zisťovať intenzitu svetla a pomocou LED diódy ako akčného člena vydávať svetlo, keď bude zistená úroveň osvetlenia príliš nízka.

![Vývojový diagram zadania znázorňujúci meranie a kontrolu intenzity svetla a zapnutie LED diódy](../../../../../translated_images/sk/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Jednodoskový počítač – Raspberry Pi](pi-actuator.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-actuator.md)

## Typy akčných členov

Podobne ako senzory, aj akčné členy sú buď analógové, alebo digitálne.

### Analógové akčné členy

Analógové akčné členy prijímajú analógový signál a premieňajú ho na určitý druh interakcie, ktorá sa mení v závislosti od dodávaného napätia.

Príkladom je stmievateľné svetlo, aké môžete mať doma. Množstvo napätia dodávaného do svetla určuje jeho jas.

![Svetlo stlmené pri nízkom napätí a jasnejšie pri vyššom napätí](../../../../../translated_images/sk/dimmable-light.9ceffeb195dec1a8.webp)

Rovnako ako snímače, aj samotné zariadenie IoT pracuje s digitálnymi, nie analógovými signálmi. To znamená, že na odoslanie analógového signálu potrebuje zariadenie IoT digitálno-analógový prevodník (DAC), a to buď priamo v zariadení IoT, alebo na konektorovej doske. Ten prevedie jednotky a nuly zo zariadenia IoT na analógové napätie, ktoré môže použiť akčný člen.

✅ Čo si myslíte, že sa stane, ak zariadenie IoT odošle vyššie napätie, než aké akčný člen zvládne?
⛔️ TOTO NESKÚŠAJTE.

#### Pulzná šírková modulácia

Ďalšou možnosťou, ako previesť digitálne signály zo zariadenia IoT na analógový signál, je pulzná šírková modulácia. Ide o vysielanie množstva krátkych digitálnych impulzov, ktoré pôsobia, akoby išlo o analógový signál.

PWM môžete napríklad použiť na riadenie rýchlosti motora.

Predstavte si, že riadite motor napájaný napätím 5 V. Do motora vyšlete krátky impulz, ktorým prepnete napätie na vysokú úroveň (5V) na dve stotiny sekundy (0.02s). Za ten čas sa motor môže otočiť o desatinu otáčky, teda o 36°. Signál sa potom na dve stotiny sekundy pozastaví (0.02s), pričom sa vyšle nízka úroveň signálu (0V). Každý cyklus zapnutia a následného vypnutia trvá 0,04 s. Potom sa cyklus opakuje.

![Otáčanie motora pomocou pulznej šírkovej modulácie pri 150 ot./min.](../../../../../translated_images/sk/pwm-motor-150rpm.83347ac04ca38482.webp)

To znamená, že za jednu sekundu vyšlete 25 impulzov s napätím 5 V, každý s trvaním 0,02 s, ktoré otáčajú motorom, pričom po každom nasleduje 0,02-sekundová prestávka s napätím 0 V, počas ktorej sa motor neotáča. Každý impulz otočí motor o desatinu otáčky, takže motor vykoná 2,5 otáčky za sekundu. Digitálnym signálom ste roztočili motor rýchlosťou 2,5 otáčky za sekundu, čiže 150 [otáčok za minútu](https://wikipedia.org/wiki/Revolutions_per_minute) (neštandardná merná jednotka uhlovej rýchlosti).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Keď je signál PWM polovicu času zapnutý a polovicu času vypnutý, hovoríme o [striede 50 %](https://wikipedia.org/wiki/Duty_cycle). Strieda sa udáva ako percentuálny podiel času, počas ktorého je signál zapnutý, v porovnaní s časom, počas ktorého je vypnutý.

![Otáčanie motora pomocou pulznej šírkovej modulácie pri 75 ot./min.](../../../../../translated_images/sk/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Rýchlosť motora môžete zmeniť úpravou dĺžky impulzov. Napríklad pri tom istom motore môžete zachovať čas cyklu 0,04 s, skrátiť zapnutý impulz na 0,01 s a predĺžiť vypnutý impulz na 0,03 s. Počet impulzov za sekundu zostane rovnaký (25), ale každý zapnutý impulz bude polovične dlhý. Impulz s polovičnou dĺžkou otočí motor iba o dvadsatinu otáčky a pri 25 impulzoch za sekundu motor vykoná 1,25 otáčky za sekundu, čiže 75 ot./min. Zmenou rýchlosti impulzov digitálneho signálu ste znížili rýchlosť analógového motora na polovicu.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Ako by ste zabezpečili plynulé otáčanie motora, najmä pri nízkych rýchlostiach? Použili by ste malý počet dlhých impulzov s dlhými prestávkami alebo veľa veľmi krátkych impulzov s veľmi krátkymi prestávkami?

> 💁 Niektoré snímače používajú PWM aj na prevod analógových signálov na digitálne.

> 🎓 Viac o pulznej šírkovej modulácii sa dočítate na stránke [Pulzná šírková modulácia na Wikipédii](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitálne akčné členy

Digitálne akčné členy, podobne ako digitálne snímače, majú buď dva stavy riadené vysokým alebo nízkym napätím, alebo majú zabudovaný prevodník DAC, ktorý dokáže previesť digitálny signál na analógový.

Jednoduchým digitálnym akčným členom je LED dióda. Keď zariadenie odošle digitálny signál 1, vyšle sa vysoké napätie, ktoré LED diódu rozsvieti. Keď sa odošle digitálny signál 0, napätie klesne na 0 V a LED dióda zhasne.

![LED dióda pri 0 voltoch nesvieti a pri 5 V svieti](../../../../../translated_images/sk/led.ec6d94f66676a174.webp)

✅ Aké ďalšie jednoduché dvojstavové akčné členy vám napadajú? Jedným príkladom je solenoid, teda elektromagnet, ktorý možno aktivovať na vykonávanie úloh, ako je posúvanie západky dverí na ich zamknutie/alebo odomknutie dverí.

Pokročilejšie digitálne akčné členy, napríklad obrazovky, vyžadujú, aby sa im digitálne údaje odosielali v určitých formátoch. Zvyčajne sa dodávajú s knižnicami, ktoré uľahčujú odosielanie správnych údajov na ich ovládanie.

---

## 🚀 Výzva

Výzvou v predchádzajúcich dvoch lekciách bolo spísať čo najviac zariadení IoT, ktoré máte doma, v škole alebo na pracovisku, a určiť, či sú založené na mikrokontroléroch, jednodoskových počítačoch alebo dokonca na kombinácii oboch.

Aké snímače a akčné členy sú pripojené ku každému zariadeniu, ktoré ste uviedli? Aký je účel každého snímača a akčného člena pripojeného k týmto zariadeniam?

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Opakovanie a samostatné štúdium

* Prečítajte si o elektrine a obvodoch na stránke [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Prečítajte si o rôznych typoch teplotných snímačov v príručke [Seeed Studios o teplotných snímačoch](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Prečítajte si o LED diódach na stránke [LED diódy na Wikipédii](https://wikipedia.org/wiki/Light-emitting_diode)

## Zadanie

[Preskúmajte snímače a akčné členy](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->