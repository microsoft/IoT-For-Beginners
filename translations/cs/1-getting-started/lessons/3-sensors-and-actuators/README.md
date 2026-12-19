# Interakce s fyzickým světem pomocí senzorů a akčních členů

![Přehled této lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnot vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte jeho větší verzi.

Tato lekce byla součástí série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) pořádané [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekce byla rozdělena do dvou videí – hodinové lekce a hodinových konzultačních hodin, během nichž jsme se podrobněji věnovali některým částem lekce a odpovídali na otázky.

[![Lekce 3: Interakce s fyzickým světem pomocí senzorů a akčních členů](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lekce 3: Interakce s fyzickým světem pomocí senzorů a akčních členů – konzultační hodiny](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Kliknutím na obrázky výše přehrajete videa

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Úvod

V této lekci se seznámíte se dvěma důležitými součástmi zařízení IoT – senzory a akčními členy. Vyzkoušíte si práci s oběma: do svého projektu IoT přidáte světelný senzor a poté LED diodu ovládanou podle úrovně osvětlení, čímž vytvoříte noční světlo.

V této lekci se budeme věnovat těmto tématům:

* [Co jsou senzory?](#what-are-sensors)
* [Použití senzoru](#use-a-sensor)
* [Typy senzorů](#sensor-types)
* [Co jsou akční členy?](#what-are-actuators)
* [Použití akčního členu](#use-an-actuator)
* [Typy akčních členů](#actuator-types)

## Co jsou senzory?

Senzory jsou hardwarová zařízení, která vnímají fyzický svět – měří jednu nebo více jeho vlastností a předávají informace zařízení IoT. Existuje obrovské množství senzorů, protože lze měřit mnoho různých věcí – od přírodních vlastností, jako je teplota vzduchu, až po fyzické interakce, jako je pohyb.

Mezi běžné senzory patří:

* Teplotní senzory – snímají teplotu vzduchu nebo teplotu prostředí, do kterého jsou ponořené. Pro nadšence a vývojáře bývají často kombinované se senzorem tlaku vzduchu a vlhkosti v jediném zařízení.
* Tlačítka – zaznamenávají, když jsou stisknuta.
* Světelné senzory – detekují úroveň osvětlení a mohou snímat konkrétní barvy, UV záření, IR záření nebo obecně viditelné světlo.
* Kamery – snímají obraz světa tím, že pořizují fotografie nebo streamují video.
* Akcelerometry – snímají pohyb v několika směrech.
* Mikrofony – snímají zvuk, ať už obecnou úroveň hlasitosti, nebo směrový zvuk.

✅ Proveďte průzkum. Jaké senzory má váš telefon?

Všechny senzory mají jedno společné – převádějí to, co snímají, na elektrický signál, který lze interpretovat zařízením IoT. Způsob interpretace tohoto elektrického signálu závisí na senzoru i na komunikačním protokolu používaném pro komunikaci se zařízením IoT.

## Použití senzoru

Podle příslušného návodu níže přidejte do svého zařízení IoT senzor:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Jednodeskový počítač – Raspberry Pi](pi-sensor.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-sensor.md)

## Typy senzorů

Senzory jsou buď analogové, nebo digitální.

### Analogové senzory

Mezi nejjednodušší senzory patří analogové senzory. Zařízení IoT do těchto senzorů přivádí napětí, součástky senzoru toto napětí upraví a napětí vrácené senzorem se změří, aby bylo možné určit hodnotu senzoru.

> 🎓 Napětí vyjadřuje, jak velká síla působí na přesun elektřiny z jednoho místa na druhé, například z kladného pólu baterie na záporný. Například běžná baterie AA má napětí 1,5 V (V je značka pro volty) a dokáže tlačit elektřinu silou 1,5 V od kladného pólu k zápornému. Různá elektrická zařízení vyžadují ke své činnosti různá napětí. Například LED dioda může svítit při napětí 2–3 V, ale žárovka s vláknem o příkonu 100 W potřebuje 240 V. Více informací o napětí najdete na stránce [o napětí na Wikipedii](https://wikipedia.org/wiki/Voltage).

Příkladem je potenciometr. Jde o otočný ovladač, který lze otáčet mezi dvěma polohami; senzor měří jeho natočení.

![Potenciometr nastavený do střední polohy: při vstupním napětí 5 voltů vrací 3,8 voltu](../../../../../translated_images/cs/potentiometer.35a348b9ce22f6ec.webp)

Zařízení IoT vyšle do potenciometru elektrický signál o určitém napětí, například 5 voltů (5 V). Při nastavování potenciometru se mění napětí na jeho výstupu. Představte si potenciometr v podobě ovladače se stupnicí od 0 do [11](https://wikipedia.org/wiki/Up_to_eleven), například knoflík hlasitosti na zesilovači. Když je potenciometr úplně vypnutý, (0) pak bude výstupní napětí 0 V (0 voltů) Když je úplně zapnutý, (11), bude výstupní napětí 5 V (5 voltů) .

> 🎓 Jde o zjednodušené vysvětlení. Více informací o potenciometrech a proměnných rezistorech najdete na [stránce Wikipedie věnované potenciometrům](https://wikipedia.org/wiki/Potentiometer).

Napětí na výstupu senzoru pak přečte zařízení IoT, které na něj může reagovat. Podle senzoru může být toto napětí libovolnou hodnotou nebo může odpovídat standardní jednotce. Například analogový teplotní senzor založený na součástce [termistor](https://wikipedia.org/wiki/Thermistor) mění svůj odpor v závislosti na teplotě. Výstupní napětí pak lze pomocí výpočtů v kódu převést na teplotu v kelvinech, a následně také na °C nebo °F.

✅ Co myslíte, že se stane, pokud senzor vrátí vyšší napětí, než jaké do něj bylo přivedeno (například z externího napájecího zdroje)? ⛔️ NEZKOUŠEJTE to.

#### Převod analogového signálu na digitální

Zařízení IoT jsou digitální – nedokážou pracovat s analogovými hodnotami, pracují pouze s nulami a jedničkami. Hodnoty z analogových senzorů je proto před zpracováním nutné převést na digitální signál. Mnoho zařízení IoT obsahuje analogově-digitální převodníky (ADC) , které převádějí analogové vstupy na digitální reprezentaci jejich hodnot. Senzory mohou s ADC pracovat také prostřednictvím propojovací desky. Například v ekosystému Seeed Grove s Raspberry Pi se analogové senzory připojují ke konkrétním portům na přídavné desce („hat“), která se nasadí na Pi a připojí k jeho pinům GPIO. Tato deska obsahuje ADC, který převede napětí na digitální signál, jenž lze odeslat přes piny GPIO zařízení Pi.

Představte si, že máte k zařízení IoT používajícímu napětí 3,3 V připojený analogový světelný senzor, který vrací hodnotu 1 V. Tato hodnota 1 V nemá v digitálním světě žádný význam, a proto ji musíme převést. Napětí se převede na analogovou hodnotu pomocí stupnice, která závisí na zařízení a senzoru. Příkladem je světelný senzor Seeed Grove, který poskytuje hodnoty od 0 do 1 023. U tohoto senzoru napájeného napětím 3,3 V odpovídá výstup 1 V hodnotě 300. Zařízení IoT nedokáže zpracovat hodnotu 300 jako analogovou hodnotu, takže ji deska Grove převede na `0000000100101100`, binární reprezentaci čísla 300. Zařízení IoT ji pak zpracuje.

✅ Pokud neznáte binární soustavu, trochu si o ní zjistěte a naučte se, jak se čísla zapisují pomocí nul a jedniček. Dobrým začátkem je lekce [BBC Bitesize, která představuje binární soustavu](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Z pohledu programování se o to obvykle starají knihovny dodávané se senzory, takže se tímto převodem nemusíte zabývat. Pro světelný senzor Grove použijete knihovnu Pythonu a zavoláte `light` vlastnost, nebo použijete knihovnu Arduino a zavoláte `analogRead` , abyste získali hodnotu 300.

### Digitální senzory

Digitální senzory podobně jako analogové snímají okolní svět pomocí změn elektrického napětí. Rozdíl je v tom, že vysílají digitální signál – buď měří pouze dva stavy, nebo využívají vestavěný ADC. Digitální senzory jsou stále běžnější, protože odpadá potřeba používat ADC v propojovací desce nebo přímo v zařízení IoT.

Nejjednodušším digitálním senzorem je tlačítko nebo spínač. Jde o senzor se dvěma stavy: zapnuto a vypnuto.

![Do tlačítka se přivádí 5 voltů. Když není stisknuté, vrací 0 voltů; když je stisknuté, vrací 5 voltů](../../../../../translated_images/cs/button.eadb560b77ac45e5.webp)

Piny zařízení IoT, například piny GPIO, mohou tento signál přímo změřit jako 0 nebo 1. Pokud je přivedené napětí stejné jako vrácené napětí, načtená hodnota je 1, jinak je 0. Signál není třeba převádět; může mít pouze hodnotu 1 nebo 0.

> 💁 Napětí nikdy nejsou zcela přesná, zejména proto, že součástky v senzoru mají určitý odpor, takže se obvykle počítá s tolerancí. Například piny GPIO na Raspberry Pi pracují s napětím 3,3 V a vrácený signál nad 1,8 V vyhodnotí jako 1, zatímco signál pod 1,8 V jako 0.

* Do tlačítka vstupuje 3,3 V. Tlačítko je vypnuté, takže na výstupu je 0 V a výsledná hodnota je 0
* Do tlačítka vstupuje 3,3 V. Tlačítko je zapnuté, takže na výstupu jsou 3,3 V a výsledná hodnota je 1

Pokročilejší digitální senzory snímají analogové hodnoty a poté je pomocí integrovaných ADC převádějí na digitální signály. Například digitální teplotní senzor stále používá termočlánek stejně jako analogový senzor a stále měří změnu napětí způsobenou odporem termočlánku při aktuální teplotě. Namísto toho, aby vracel analogovou hodnotu a spoléhal se na převod zařízení nebo propojovací desky na digitální signál, provede převod ADC integrovaný přímo v senzoru a odešle zařízení IoT řadu nul a jedniček. Tyto nuly a jedničky se odesílají stejně jako digitální signál z tlačítka: hodnota 1 odpovídá plnému napětí a hodnota 0 napětí 0 V.

![Digitální teplotní senzor převádí analogové měření na binární data, kde 0 odpovídá 0 voltům a 1 odpovídá 5 voltům, a poté je odesílá do zařízení IoT](../../../../../translated_images/cs/temperature-as-digital.85004491b977bae1.webp)

Odesílání digitálních dat umožňuje vytvářet složitější senzory a posílat podrobnější údaje, včetně šifrovaných dat pro zabezpečené senzory. Příkladem je kamera. Jde o senzor, který zachytí obraz a odešle jej jako digitální data, obvykle v komprimovaném formátu, například JPEG, aby jej zařízení IoT mohlo zpracovat. Kamera může také streamovat video: snímá obrazy a odesílá buď celý obraz po jednotlivých snímcích, nebo komprimovaný videosignál.

## Co jsou akční členy?

Akční členy jsou opakem senzorů – převádějí elektrický signál ze zařízení IoT na interakci s fyzickým světem, například na vyzařování světla či zvuku nebo na pohyb motoru.

Mezi běžné akční členy patří:

* LED diody – po zapnutí vyzařují světlo
* Reproduktor – vydává zvuk podle přijatého signálu, od jednoduchého bzučáku až po reproduktor, který přehrává hudbu
* Krokový motor – převádí signál na přesně určený úhel otočení, například otočení ovladače o 90°
* Relé – spínače, které lze zapnout nebo vypnout elektrickým signálem. Umožňují nízkým napětím ze zařízení IoT zapínat vyšší napětí.
* Obrazovky – složitější akční členy, které zobrazují informace na vícesegmentovém displeji. Mohou to být jednoduché LED displeje i monitory s vysokým rozlišením pro zobrazování videa.

✅ Proveďte průzkum. Jaké akční členy má váš telefon?

## Použití akčního členu

Podle příslušného návodu níže přidejte do svého zařízení IoT akční člen ovládaný senzorem a vytvořte noční světlo IoT. Zařízení bude snímat úroveň osvětlení světelným senzorem a pomocí LED diody bude vyzařovat světlo, když bude zjištěná úroveň osvětlení příliš nízká.

![Vývojový diagram úlohy znázorňující snímání a vyhodnocování úrovně osvětlení a zapínání LED diody](../../../../../translated_images/cs/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Jednodeskový počítač – Raspberry Pi](pi-actuator.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-actuator.md)

## Typy akčních členů

Stejně jako senzory jsou i akční členy analogové nebo digitální.

### Analogové akční členy

Analogové akční členy přijímají analogový signál a převádějí jej na určitý druh interakce, která se mění podle dodávaného napětí.

Příkladem je stmívatelné světlo, jaké můžete mít doma. Jeho jas závisí na velikosti napětí dodávaného do světla.

![Světlo svítící tlumeně při nízkém napětí a jasněji při vyšším napětí](../../../../../translated_images/cs/dimmable-light.9ceffeb195dec1a8.webp)

Stejně jako senzory pracuje i samotné zařízení IoT s digitálními, nikoli analogovými signály. To znamená, že k odeslání analogového signálu potřebuje zařízení IoT digitálně-analogový převodník (DAC), buď přímo v zařízení IoT, nebo na připojovací desce. Ten převede nuly a jedničky ze zařízení IoT na analogové napětí, které může akční člen využít.

✅ Co myslíte, že se stane, když zařízení IoT vyšle vyšší napětí, než akční člen zvládne?
⛔️ NEZKOUŠEJTE to.

#### Pulzně šířková modulace

Další možností, jak převést digitální signály ze zařízení IoT na analogový signál, je pulzně šířková modulace. Spočívá ve vysílání mnoha krátkých digitálních impulzů, které působí jako analogový signál.

Například pomocí PWM můžete řídit rychlost motoru.

Představte si, že řídíte motor napájený napětím 5V. Odešlete motoru krátký impulz a přepnete napětí na vysokou úroveň (5V) na dvě setiny sekundy (0.02s). Za tu dobu se motor může otočit o desetinu otáčky, tedy o 36°. Signál se pak na dvě setiny sekundy pozastaví (0.02s), přičemž se vyšle signál nízké úrovně (0V). Každý cyklus zapnutí a vypnutí trvá 0.04s. Poté se cyklus opakuje.

![Otáčení motoru pomocí pulzně šířkové modulace při 150 ot/min](../../../../../translated_images/cs/pwm-motor-150rpm.83347ac04ca38482.webp)

To znamená, že za jednu sekundu vyšlete 25 impulzů o napětí 5V a délce 0.02s, které otáčejí motorem, přičemž po každém následuje pauza 0.02s s napětím 0V, během níž se motor neotáčí. Každý impulz otočí motor o desetinu otáčky, takže motor vykoná 2.5 otáčky za sekundu, tedy 150 [otáček za minutu](https://wikipedia.org/wiki/Revolutions_per_minute) (nestandardní jednotka rotační rychlosti).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Když je signál PWM polovinu času zapnutý a polovinu času vypnutý, označuje se to jako [střída 50 %](https://wikipedia.org/wiki/Duty_cycle). Střída se udává jako procento času, po které je signál v zapnutém stavu, v rámci celého cyklu.

![Otáčení motoru pomocí pulzně šířkové modulace při 75 ot/min](../../../../../translated_images/cs/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Rychlost motoru můžete změnit úpravou délky impulzů. Například u stejného motoru můžete zachovat dobu cyklu 0.04s, zkrátit zapínací impulz na 0.01s a prodloužit vypínací impulz na 0.03s. Počet impulzů za sekundu zůstane stejný (25), ale každý zapínací impulz bude poloviční délky. Impulz poloviční délky otočí motorem pouze o dvacetinu otáčky a při 25 impulzech za sekundu motor vykoná 1.25 otáčky za sekundu, tedy 75 ot/min. Změnou frekvence impulzů digitálního signálu jste snížili rychlost analogového motoru na polovinu.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Jak byste zajistili plynulé otáčení motoru, zejména při nízkých rychlostech? Použili byste malý počet dlouhých impulzů s dlouhými pauzami, nebo mnoho velmi krátkých impulzů s velmi krátkými pauzami?

> 💁 Některé senzory také používají PWM k převodu analogových signálů na digitální.

> 🎓 Více o pulzně šířkové modulaci si můžete přečíst na [stránce Wikipedie o pulzně šířkové modulaci](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitální akční členy

Digitální akční členy mají podobně jako digitální senzory buď dva stavy, které se řídí vysokým nebo nízkým napětím, nebo vestavěný DAC, který umožňuje převést digitální signál na analogový.

Jednoduchým digitálním akčním členem je LED. Když zařízení vyšle digitální signál 1, přivede se vysoké napětí a LED se rozsvítí. Když vyšle digitální signál 0, napětí klesne na 0V a LED zhasne.

![LED nesvítí při napětí 0 voltů a svítí při 5V](../../../../../translated_images/cs/led.ec6d94f66676a174.webp)

✅ Jaké další jednoduché dvoustavové akční členy vás napadají? Jedním z příkladů je solenoid, tedy elektromagnet, který lze aktivovat například k pohybu dveřní závory při/zamykání nebo odemykání dveří.

Pokročilejší digitální akční členy, například displeje, vyžadují, aby se jim digitální data posílala v určitých formátech. Obvykle se dodávají s knihovnami, které usnadňují odesílání správných dat potřebných k jejich ovládání.

---

## 🚀 Výzva

Úkolem v předchozích dvou lekcích bylo sepsat co nejvíce zařízení IoT, která máte doma, ve škole nebo na pracovišti, a určit, zda jsou založena na mikrokontrolérech, jednodeskových počítačích, nebo na kombinaci obojího.

Ke kterým senzorům a akčním členům je připojeno každé zařízení, které jste uvedli? K čemu slouží jednotlivé senzory a akční členy připojené k těmto zařízením?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Opakování a samostudium

* Přečtěte si o elektřině a elektrických obvodech na webu [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Přečtěte si o různých typech teplotních senzorů v průvodci od [Seeed Studios o teplotních senzorech](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Přečtěte si o LED na stránce [Wikipedie věnované LED](https://wikipedia.org/wiki/Light-emitting_diode)

## Zadání

[Prozkoumejte senzory a akční členy](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->