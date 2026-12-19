# Napravite noćno svetlo — Wio Terminal

U ovom delu lekcije dodaćete LED diodu na svoj Wio Terminal i upotrebiti je za pravljenje noćnog svetla.

## Hardver

Noćnom svetlu je sada potreban aktuator.

Aktuator je **LED dioda**, — [svetleća dioda](https://wikipedia.org/wiki/Light-emitting_diode) koja emituje svetlost kada kroz nju protiče struja. Ovo je digitalni aktuator sa 2 stanja: uključenim i isključenim. Slanjem vrednosti 1 LED dioda se uključuje, a slanjem vrednosti 0 se isključuje. Ovo je spoljašnji Grove aktuator koji treba povezati sa Wio Terminal uređajem.

Logika noćnog svetla zapisana u pseudokodu glasi:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Povežite LED diodu

Grove LED dioda dolazi kao modul sa izborom LED dioda, pa možete da odaberete boju.

#### Zadatak — povezivanje LED diode

Povežite LED diodu.

![Grove LED dioda](../../../../../translated_images/sr/grove-led.6c853be93f473cf2.webp)

1. Izaberite omiljenu LED diodu i umetnite njene nožice u dve rupice na modulu LED diode.

    LED diode su svetleće diode, a diode su elektronski uređaji kroz koje struja može da protiče samo u jednom smeru. To znači da LED dioda mora da se poveže pravilno okrenuta, u suprotnom neće raditi.

    Jedna nožica LED diode je pozitivni pin, a druga je negativni pin. LED dioda nije savršeno okrugla i malo je ravnija s jedne strane. Ta malo ravnija strana je negativni pin. Kada povezujete LED diodu sa modulom, vodite računa da nožica sa zaobljene strane bude povezana sa priključkom označenim **+** na spoljašnjoj strani modula, a ravnija strana sa priključkom bližim sredini modula.

1. Modul LED diode ima dugme za podešavanje osvetljenosti. Za početak ga podesite na maksimum tako što ćete ga malim krstastim odvijačem okretati suprotno od smera kazaljke na satu dokle god može.

1. Umetnite jedan kraj Grove kabla u priključak na modulu LED diode. Može da se umetne samo u jednom smeru.

1. Dok Wio Terminal nije povezan sa računarom ili drugim izvorom napajanja, povežite drugi kraj Grove kabla sa Grove priključkom na desnoj strani Wio Terminal uređaja, gledano prema ekranu. To je priključak koji je najudaljeniji od dugmeta za napajanje.

    > 💁 Desni Grove priključak može da se koristi sa analognim ili digitalnim senzorima i aktuаторима. Levi priključak namenjen je samo za I<sup>2</sup>C i digitalne senzore i aktuatore. I<sup>2</sup>C će biti obrađen u nekoj od narednih lekcija.

![Grove LED dioda povezana sa desnim priključkom](../../../../../translated_images/sr/wio-led.265a1897e72d7f21.webp)

## Програмирајте ноћно светло

Сада можете да програмирате ноћно светло помоћу уграђеног светлосног сензора и Grove LED диоде.

### Задатак — програмирање ноћног светла

Програмирајте ноћно светло.

1. Отворите у VS Code пројекат ноћног светла који сте направили у претходном делу овог задатка

1. Додајте следећи ред на крај `setup` функције:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Овај ред подешава пин који се користи за комуникацију са LED диодом преко Grove порта.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Додајте следећи код непосредно испред `delay` у функцији loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Овај код проверава вредност `light` вредност. Ако је мања од 300, шаље `HIGH` вредност на `D0` дигитални пин. Та `HIGH` је вредност 1, којом се укључује LED диода. Ако је ниво светлости већи или једнак 300, на пин се шаље `LOW` вредност 0 и LED диода се искључује.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Поново повежите Wio Terminal са рачунаром и отпремите нови код као што сте то већ урадили.

1. Повежите серијски монитор. Вредности светлости ће се исписивати у терминалу.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Заклоните и отклоните светлосни сензор. Приметите како ће се LED диода упалити ако је ниво светлости 300 или мањи, а угасити када је ниво светлости већи од 300.

![LED диода повезана са WIO уређајем укључује се и искључује у зависности од промене нивоа светлости](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Овај код можете пронаћи у фасцикли [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Успешно сте направили програм за ноћно светло!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->