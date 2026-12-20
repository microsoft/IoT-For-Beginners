# Interakcija s fizičnim svetom s senzorji in aktuatorji

![Pregled te lekcije v obliki sketchnote](../../../../../translated_images/sl/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote je pripravil [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta lekcija je bila predstavljena v okviru serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) pri [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je bila predstavljena v dveh videoposnetkih – enourni lekciji in enournem terminu za vprašanja, v katerem so podrobneje obravnavani deli lekcije in odgovori na vprašanja.

[![Lekcija 3: Interakcija s fizičnim svetom s senzorji in aktuatorji](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lekcija 3: Interakcija s fizičnim svetom s senzorji in aktuatorji – ure za vprašanja](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Kliknite zgornje slike za ogled videoposnetkov

## Kvizi pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Uvod

V tej lekciji bomo predstavili dva pomembna koncepta za napravo IoT – senzorje in aktuatorje. Preizkusili boste oba: projektu IoT boste dodali svetlobni senzor, nato pa še LED-diodo, ki jo krmili jakost svetlobe, in tako izdelali nočno lučko.

V tej lekciji bomo obravnavali:

* [Kaj so senzorji?](#what-are-sensors)
* [Uporaba senzorja](#use-a-sensor)
* [Vrste senzorjev](#sensor-types)
* [Kaj so aktuatorji?](#what-are-actuators)
* [Uporaba aktuatorja](#use-an-actuator)
* [Vrste aktuatorjev](#actuator-types)

## Kaj so senzorji?

Senzorji so strojne naprave, ki zaznavajo fizični svet – merijo eno ali več lastnosti okolice in pošiljajo podatke napravi IoT. Senzorji zajemajo zelo širok nabor naprav, saj lahko merimo veliko stvari, od naravnih lastnosti, kot je temperatura zraka, do fizičnih interakcij, kot je gibanje.

Nekaj pogostih senzorjev:

* Temperaturni senzorji – zaznavajo temperaturo zraka ali temperaturo snovi, v katero so potopljeni. Pri ljubiteljski uporabi in razvoju so pogosto združeni s senzorji zračnega tlaka in vlage v eni napravi.
* Gumbi – zaznavajo, kdaj jih pritisnemo.
* Svetlobni senzorji – zaznavajo jakost svetlobe, pri čemer so lahko namenjeni zaznavanju določenih barv, UV-svetlobe, IR-svetlobe ali običajne vidne svetlobe.
* Kamere – zaznavajo vizualno podobo sveta tako, da posnamejo fotografijo ali pretakajo videoposnetek.
* Merilniki pospeška – zaznavajo gibanje v več smereh.
* Mikrofoni – zaznavajo zvok, bodisi splošno raven zvoka bodisi zvok iz določene smeri.

✅ Malo raziščite. Katere senzorje ima vaš telefon?

Vsem senzorjem je skupno to, da zaznano pretvorijo v električni signal, ki ga lahko razume naprava IoT. Način razumevanja tega električnega signala je odvisen od senzorja in komunikacijskega protokola, ki se uporablja za komunikacijo z napravo IoT.

## Uporaba senzorja

Upoštevajte ustrezna navodila spodaj, da napravi IoT dodate senzor:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Enoploščni računalnik – Raspberry Pi](pi-sensor.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-sensor.md)

## Vrste senzorjev

Senzorji so analogni ali digitalni.

### Analogni senzorji

Nekateri najosnovnejši senzorji so analogni. Naprava IoT jim dovaja napetost, sestavni deli senzorja to napetost spremenijo, napetost, ki jo senzor vrne, pa se izmeri in poda vrednost senzorja.

> 🎓 Napetost meri, kako močan je električni »potisk« za premikanje elektrike z enega mesta na drugo, na primer od pozitivnega do negativnega pola baterije. Običajna baterija AA ima na primer napetost 1,5 V (V je oznaka za volte) in lahko potiska elektriko z napetostjo 1,5 V od pozitivnega do negativnega pola. Različna električna strojna oprema za delovanje potrebuje različne napetosti. LED-dioda lahko na primer sveti pri napetosti od 2 do 3 V, žarnica z žarilno nitko z močjo 100 W pa potrebuje 240 V. Več o napetosti si lahko preberete na strani [Napetost na Wikipediji](https://wikipedia.org/wiki/Voltage).

Primer tega je potenciometer. To je vrtljiv gumb, ki ga lahko zavrtite med dvema položajema, senzor pa meri zasuk.

![Potenciometer je nastavljen na srednji položaj; vanj se dovaja 5 voltov, iz njega pa izhaja 3,8 volta](../../../../../translated_images/sl/potentiometer.35a348b9ce22f6ec.webp)

Naprava IoT bo v potenciometer dovajala električni signal z določeno napetostjo, na primer 5 voltov (5 V). Ko nastavljamo potenciometer, se spreminja napetost na njegovi drugi strani. Predstavljajte si potenciometer z oznakami na gumbu, ki segajo od 0 do [11](https://wikipedia.org/wiki/Up_to_eleven), kot pri gumbu za glasnost na ojačevalniku. Ko je potenciometer povsem izklopljen (0) bo iz njega izhajalo 0 V (0 voltov) . Ko je povsem vklopljen (11), bo iz njega izhajalo 5 V (5 voltov) .

> 🎓 To je poenostavljena razlaga; več o potenciometrih in spremenljivih uporih si lahko preberete na [strani o potenciometrih na Wikipediji](https://wikipedia.org/wiki/Potentiometer).

Naprava IoT nato prebere napetost, ki izhaja iz senzorja, in se lahko nanjo odzove. Odvisno od senzorja je lahko ta napetost poljubna vrednost ali pa ustreza standardni enoti. Analogni temperaturni senzor, ki temelji na [termistorju](https://wikipedia.org/wiki/Thermistor) na primer spreminja svoj upor glede na temperaturo. Izhodno napetost lahko nato z izračuni v kodi pretvorimo v temperaturo v kelvinih oziroma v °C ali °F.

✅ Kaj mislite, da se zgodi, če senzor vrne višjo napetost, kot jo je prejel (na primer iz zunanjega napajalnika)? ⛔️ Tega NE preizkušajte.

#### Pretvorba analognega v digitalno

Naprave IoT so digitalne – ne morejo delovati z analognimi vrednostmi, temveč uporabljajo samo ničle in enice. To pomeni, da je treba vrednosti analognih senzorjev pred obdelavo pretvoriti v digitalni signal. Številne naprave IoT imajo analogno-digitalne pretvornike (ADC-je) za pretvorbo analognih vhodov v digitalne predstavitve njihovih vrednosti. Senzorji lahko uporabljajo tudi ADC-je prek priključne plošče. V ekosistemu Seeed Grove se na primer analogni senzorji pri uporabi z Raspberry Pi priključijo na posebna vrata na plošči »hat«, nameščeni na Pi in povezani z njegovimi nožicami GPIO. Ta plošča ima ADC, ki napetost pretvori v digitalni signal, ki ga je mogoče poslati prek nožic GPIO naprave Pi.

Predstavljajte si, da je analogni svetlobni senzor povezan z napravo IoT, ki uporablja 3,3 V, senzor pa vrača vrednost 1 V. Ta vrednost 1 V v digitalnem svetu ne pomeni ničesar, zato jo je treba pretvoriti. Napetost se pretvori v analogno vrednost z uporabo lestvice, ki je odvisna od naprave in senzorja. Svetlobni senzor Seeed Grove na primer oddaja vrednosti od 0 do 1.023. Pri tem senzorju, ki deluje pri 3,3 V, bi izhodna napetost 1 V pomenila vrednost 300. Naprava IoT ne more obravnavati vrednosti 300 kot analogne, zato bi jo plošča Grove pretvorila v `0000000100101100`, binarni zapis števila 300. Naprava IoT bi nato ta zapis obdelala.

✅ Če ne poznate binarnega sistema, na kratko raziščite, kako so števila predstavljena z ničlami in enicami. Dober začetek je lekcija [Uvod v binarni sistem na BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Z vidika programiranja za vse to običajno poskrbijo knjižnice, priložene senzorjem, zato vam za pretvorbo ni treba skrbeti. Za svetlobni senzor Grove bi uporabili knjižnico Python in poklicali `light` lastnost ali pa uporabili knjižnico Arduino in poklicali `analogRead` za pridobitev vrednosti 300.

### Digitalni senzorji

Digitalni senzorji tako kot analogni zaznavajo svet okoli sebe s pomočjo sprememb električne napetosti. Razlika je v tem, da oddajajo digitalni signal, bodisi tako, da merijo samo dve stanji, bodisi z uporabo vgrajenega ADC-ja. Digitalni senzorji so vse pogostejši, saj tako ni treba uporabljati ADC-ja na priključni plošči ali v sami napravi IoT.

Najpreprostejši digitalni senzor je gumb ali stikalo. Tak senzor ima dve stanji: vklopljeno in izklopljeno.

![V gumb se dovaja 5 voltov. Ko ni pritisnjen, vrne 0 voltov; ko je pritisnjen, vrne 5 voltov](../../../../../translated_images/sl/button.eadb560b77ac45e5.webp)

Nožice naprav IoT, kot so nožice GPIO, lahko ta signal neposredno izmerijo kot 0 ali 1. Če je dovedena napetost enaka vrnjeni napetosti, je odčitana vrednost 1, sicer je 0. Signala ni treba pretvarjati; njegova vrednost je lahko samo 1 ali 0.

> 💁 Napetosti nikoli niso povsem natančne, zlasti ker imajo sestavni deli senzorja določen upor, zato je običajno prisotno tolerančno območje. Nožice GPIO na napravi Raspberry Pi na primer delujejo pri 3,3 V, povratni signal nad 1,8 V pa zaznajo kot 1, pod 1,8 V pa kot 0.

* V gumb se dovaja 3,3 V. Gumb je izklopljen, zato iz njega izhaja 0 V, kar pomeni vrednost 0
* V gumb se dovaja 3,3 V. Gumb je vklopljen, zato iz njega izhaja 3,3 V, kar pomeni vrednost 1

Naprednejši digitalni senzorji odčitajo analogne vrednosti in jih nato z vgrajenimi ADC-ji pretvorijo v digitalne signale. Digitalni temperaturni senzor na primer še vedno uporablja termoelement enako kot analogni senzor in še vedno meri spremembo napetosti, ki jo povzroči upor termoelementa pri trenutni temperaturi. Namesto da bi vrnil analogno vrednost in se zanašal na napravo ali priključno ploščo za pretvorbo v digitalni signal, senzor z vgrajenim ADC-jem pretvori vrednost in jo pošlje napravi IoT kot zaporedje ničel in enic. Te ničle in enice se pošljejo enako kot digitalni signal gumba: 1 pomeni polno napetost, 0 pa 0 V.

![Digitalni temperaturni senzor pretvori analogno meritev v binarne podatke, pri čemer 0 pomeni 0 voltov in 1 pomeni 5 voltov, nato pa jih pošlje napravi IoT](../../../../../translated_images/sl/temperature-as-digital.85004491b977bae1.webp)

Pošiljanje digitalnih podatkov omogoča, da so senzorji kompleksnejši in pošiljajo podrobnejše podatke, pri varnih senzorjih pa tudi šifrirane podatke. Primer je kamera. Ta senzor zajame sliko in jo pošlje kot digitalne podatke, ki vsebujejo sliko in so običajno v stisnjenem formatu, kot je JPEG, da jih naprava IoT lahko prebere. Kamera lahko pretaka tudi videoposnetke: zajema slike in pošilja bodisi posamezne celotne sličice bodisi stisnjen video tok.

## Kaj so aktuatorji?

Aktuatorji so nasprotje senzorjev – električni signal naprave IoT pretvorijo v interakcijo s fizičnim svetom, na primer v oddajanje svetlobe ali zvoka oziroma v premikanje motorja.

Nekaj pogostih aktuatorjev:

* LED-diode – ob vklopu oddajajo svetlobo
* Zvočniki – oddajajo zvok glede na prejeti signal, od preprostega brenčala do zvočnika za predvajanje glasbe
* Koračni motorji – signal pretvorijo v določeno stopnjo vrtenja, na primer v zasuk gumba za 90°
* Releji – stikala, ki jih je mogoče vklopiti ali izklopiti z električnim signalom. Majhna napetost iz naprave IoT lahko tako vklopi naprave z višjo napetostjo.
* Zasloni – kompleksnejši aktuatorji, ki prikazujejo informacije na večsegmentnem prikazovalniku. Zasloni segajo od preprostih LED-prikazovalnikov do visokoločljivih video monitorjev.

✅ Malo raziščite. Katere aktuatorje ima vaš telefon?

## Uporaba aktuatorja

Upoštevajte ustrezna navodila spodaj, da napravi IoT dodate aktuator, ki ga krmili senzor, in izdelate nočno lučko IoT. Lučka bo zbirala podatke o jakosti svetlobe s svetlobnim senzorjem in z aktuatorjem v obliki LED-diode oddajala svetlobo, ko bo zaznana jakost svetlobe prenizka.

![Diagram poteka naloge prikazuje odčitavanje in preverjanje jakosti svetlobe ter vklop LED-diode](../../../../../translated_images/sl/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Enoploščni računalnik – Raspberry Pi](pi-actuator.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-actuator.md)

## Vrste aktuatorjev

Tako kot senzorji so tudi aktuatorji analogni ali digitalni.

### Analogni aktuatorji

Analogni aktuatorji sprejmejo analogni signal in ga pretvorijo v določeno vrsto interakcije, pri čemer se interakcija spreminja glede na dovedeno napetost.

Primer je zatemnilna svetilka, kakršno morda imate doma. Svetlost svetilke je odvisna od dovedene napetosti.

![Svetilka, zatemnjena pri nizki napetosti, in svetlejša pri višji napetosti](../../../../../translated_images/sl/dimmable-light.9ceffeb195dec1a8.webp)

Tako kot pri senzorjih tudi dejanska naprava IoT deluje z digitalnimi signali, ne z analognimi. To pomeni, da za pošiljanje analognega signala naprava IoT potrebuje digitalno-analogni pretvornik (DAC), bodisi neposredno v napravi IoT bodisi na priključni plošči. Ta pretvori ničle in enice iz naprave IoT v analogno napetost, ki jo lahko uporabi aktuator.

✅ Kaj mislite, da se zgodi, če naprava IoT pošlje višjo napetost, kot jo aktuator lahko prenese?
⛔️ Tega NE preizkušajte.

#### Modulacija širine pulza

Druga možnost za pretvorbo digitalnih signalov iz naprave IoT v analogni signal je modulacija širine pulza. Pri tem pošljemo veliko kratkih digitalnih impulzov, ki delujejo, kot da bi šlo za analogni signal.

PWM lahko na primer uporabite za krmiljenje hitrosti motorja.

Predstavljajte si, da krmilite motor z napajalno napetostjo 5 V. Motorju pošljete kratek impulz in preklopite napetost na visoko (5V) za dve stotinki sekunde (0.02s). V tem času se lahko motor zavrti za desetino obrata oziroma 36°. Nato se signal za dve stotinki sekunde (0.02s), pri čemer pošljete nizek signal (0V). Vsak cikel vklopa in izklopa traja 0,04 s. Cikel se nato ponovi.

![Vrtenje motorja s hitrostjo 150 vrtljajev na minuto pri modulaciji širine pulza](../../../../../translated_images/sl/pwm-motor-150rpm.83347ac04ca38482.webp)

To pomeni, da imate v eni sekundi 25 impulzov 5 V, dolgih 0,02 s, ki zavrtijo motor, vsakemu pa sledi 0,02 s premora z napetostjo 0 V, med katerim se motor ne vrti. Vsak impulz zavrti motor za desetino obrata, kar pomeni, da motor opravi 2,5 obrata na sekundo. Z digitalnim signalom ste motor zavrteli s hitrostjo 2,5 obrata na sekundo oziroma 150 [vrtljajev na minuto](https://wikipedia.org/wiki/Revolutions_per_minute) (nestandardna mera vrtilne hitrosti).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Ko je signal PWM vklopljen polovico časa in izklopljen polovico časa, se to imenuje [50-odstotni delovni cikel](https://wikipedia.org/wiki/Duty_cycle). Delovni cikli se merijo kot odstotek časa, ko je signal v stanju vklopa, v primerjavi s časom v stanju izklopa.

![Vrtenje motorja s hitrostjo 75 vrtljajev na minuto pri modulaciji širine pulza](../../../../../translated_images/sl/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Hitrost motorja lahko spremenite tako, da spremenite dolžino impulzov. Pri istem motorju lahko na primer ohranite enako trajanje cikla, 0,04 s, prepolovite vklopni impulz na 0,01 s, izklopni impulz pa podaljšate na 0,03 s. Število impulzov na sekundo ostane enako (25), vendar je vsak vklopni impulz pol krajši. Impulz, ki je pol krajši, zavrti motor le za dvajsetino obrata; pri 25 impulzih na sekundo motor opravi 1,25 obrata na sekundo oziroma 75 vrtljajev na minuto. S spreminjanjem hitrosti impulzov digitalnega signala ste prepolovili hitrost analognega motorja.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Kako bi zagotovili enakomerno vrtenje motorja, zlasti pri nizkih hitrostih? Bi uporabili majhno število dolgih impulzov z dolgimi premori ali veliko zelo kratkih impulzov z zelo kratkimi premori?

> 💁 Nekateri senzorji uporabljajo tudi PWM za pretvorbo analognih signalov v digitalne.

> 🎓 Več o modulaciji širine pulza lahko preberete na strani [Wikipedijina stran o modulaciji širine pulza](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitalni aktuatorji

Digitalni aktuatorji imajo tako kot digitalni senzorji bodisi dve stanji, ki ju krmili visoka ali nizka napetost, bodisi vgrajen DAC, s katerim lahko digitalni signal pretvorijo v analognega.

Preprost digitalni aktuator je LED-dioda. Ko naprava pošlje digitalni signal 1, se pošlje visoka napetost, ki prižge LED-diodo. Ko je poslan digitalni signal 0, napetost pade na 0 V in LED-dioda ugasne.

![LED-dioda je pri 0 V ugasnjena, pri 5 V pa prižgana](../../../../../translated_images/sl/led.ec6d94f66676a174.webp)

✅ Katere druge preproste dvostanjske aktuatorje si lahko zamislite? Primer je solenoid, elektromagnet, ki ga je mogoče aktivirati za različna opravila, na primer za premikanje zapaha vrat ter njihovo zaklepanje/in odklepanje.

Naprednejši digitalni aktuatorji, kot so zasloni, zahtevajo pošiljanje digitalnih podatkov v določenih oblikah. Običajno imajo priložene knjižnice, ki olajšajo pošiljanje ustreznih podatkov za njihovo krmiljenje.

---

## 🚀 Izziv

Izziv v zadnjih dveh lekcijah je bil našteti čim več naprav IoT, ki jih imate doma, v šoli ali na delovnem mestu, in ugotoviti, ali temeljijo na mikrokrmilnikih, enoploščnih računalnikih ali celo kombinaciji obojega.

Na katere senzorje in aktuatorje je priključena vsaka naprava, ki ste jo našteli? Kakšen je namen vsakega senzorja in aktuatorja, priključenega na te naprave?

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Ponovitev in samostojno učenje

* Preberite več o elektriki in električnih vezjih na strani [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Preberite o različnih vrstah temperaturnih senzorjev v [vodniku Seeed Studios o temperaturnih senzorjih](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Preberite o LED-diodah na [Wikipedijini strani o LED-diodah](https://wikipedia.org/wiki/Light-emitting_diode)

## Naloga

[Raziščite senzorje in aktuatorje](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->