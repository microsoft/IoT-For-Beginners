# Wio Terminal

Kifaa cha [Wio Terminal kutoka Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ni kidhibiti-micro kinachooana na Arduino, chenye WiFi na baadhi ya vitambuzi na viamilishi vilivyojengewa ndani, pamoja na milango ya kuongeza vitambuzi na viamilishi zaidi, kwa kutumia mfumo ikolojia wa maunzi unaoitwa [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal ya Seeed Studios](../../../../../translated_images/sw/wio-terminal.b8299ee16587db9a.webp)

## Usanidi

Ili kutumia Wio Terminal yako, utahitaji kusakinisha programu fulani za bure kwenye kompyuta yako. Pia utahitaji kusasisha programu dhibiti ya Wio Terminal kabla ya kuiunganisha kwenye WiFi.

### Jukumu - usanidi

Sakinisha programu zinazohitajika na usasishe programu dhibiti.

1. Sakinisha Visual Studio Code (VS Code)Hiki ndicho kihariri utakachotumia kuandika msimbo wa kifaa chako kwa C/C++. Rejelea [nyaraka za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) kwa maelekezo ya kusakinisha VS Code.

    > 💁 IDE nyingine maarufu kwa ajili ya uendelezaji wa Arduino ni [Arduino IDE](https://www.arduino.cc/en/software). Ikiwa tayari unaifahamu zana hii, unaweza kuitumia badala ya VS Code na PlatformIO, lakini mafunzo yatatoa maelekezo yanayotegemea matumizi ya VS Code.

1. Sakinisha kiendelezi cha PlatformIO cha VS Code. Hiki ni kiendelezi cha VS Code kinachoauni upangaji programu wa vidhibiti-micro kwa C/C++. Rejelea [nyaraka za kiendelezi cha PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) kwa maelekezo ya kusakinisha kiendelezi hiki katika VS Code. Kiendelezi hiki kinategemea kiendelezi cha Microsoft C/C++ ili kufanya kazi na msimbo wa C na C++, na kiendelezi cha C/C++ husakinishwa kiotomatiki unaposakinisha PlatformIO.

1. Unganisha Wio Terminal yako kwenye kompyuta yako. Wio Terminal ina mlango wa USB-C chini, na huu unapaswa kuunganishwa kwenye mlango wa USB kwenye kompyuta yako. Wio Terminal huja na kebo ya USB-C hadi USB-A, lakini ikiwa kompyuta yako ina milango ya USB-C pekee, utahitaji kebo ya USB-C au adapta ya USB-A hadi USB-C.

1. Fuata maelekezo katika [nyaraka za Muhtasari wa WiFi wa Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) ili kusanidi Wio Terminal yako na kusasisha programu dhibiti.

## Hujambo ulimwengu

Ni desturi unapoanza kutumia lugha au teknolojia mpya ya upangaji programu kuunda programu ya 'Hello World' - programu ndogo inayotoa kitu kama maandishi `"Hello World"` ili kuonyesha kwamba zana zote zimesanidiwa ipasavyo.

Programu ya Hello World ya Wio Terminal itahakikisha kwamba umesakinisha Visual Studio Code ipasavyo pamoja na PlatformIO na umeisanidi kwa ajili ya uendelezaji wa vidhibiti-micro.

### Unda mradi wa PlatformIO

Hatua ya kwanza ni kuunda mradi mpya kwa kutumia PlatformIO iliyosanidiwa kwa ajili ya Wio Terminal.

#### Jukumu - unda mradi wa PlatformIO

Unda mradi wa PlatformIO.

1. Unganisha Wio Terminal kwenye kompyuta yako

1. Fungua VS Code

1. Ikoni ya PlatformIO itakuwa kwenye upau wa menyu ya pembeni:

    ![Chaguo la menyu ya PlatformIO](../../../../../translated_images/sw/vscode-platformio-menu.297be26b9733e5c4.webp)

    Chagua kipengee hiki cha menyu, kisha chagua *PIO Home -> Fungua*

    ![Chaguo la kufungua PlatformIO](../../../../../translated_images/sw/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Kutoka kwenye skrini ya kukaribisha, chagua kitufe cha **+ Mradi Mpya** kitufe

    ![Kitufe cha mradi mpya](../../../../../translated_images/sw/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Sanidi mradi katika *Mchawi wa Mradi*:

    1. Ipe mradi wako jina `nightlight`

    1. Kutoka kwenye menyu kunjuzi ya *Bodi* , andika `WIO` ili kuchuja bodi, kisha uchague *Seeeduino Wio Terminal*

    1. Acha *Mfumo wa kazi* ukiwa *Arduino*

    1. Acha kisanduku cha kuteua cha *Tumia eneo chaguomsingi* kikiwa kimeteuliwa, au kiondoe uteuzi kisha uchague eneo la mradi wako

    1. Chagua kitufe cha **Maliza** kitufe

    ![Mchawi wa mradi uliokamilika](../../../../../translated_images/sw/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO itapakua vipengele vinavyohitajika ili kukompile msimbo wa Wio Terminal na kuunda mradi wako. Hili linaweza kuchukua dakika chache.

### Chunguza mradi wa PlatformIO

Kichunguzi cha VS Code kitaonyesha idadi ya faili na folda zilizoundwa na mchawi wa PlatformIO.

#### Folda

* `.pio` - folda hii ina data ya muda inayohitajika na PlatformIO, kama vile maktaba au msimbo uliokompilewa. Huundwa upya kiotomatiki ikifutwa, na huhitaji kuiongeza kwenye udhibiti wa msimbo chanzo ikiwa unashiriki mradi wako kwenye tovuti kama GitHub.
* `.vscode` - folda hii ina usanidi unaotumiwa na PlatformIO na VS Code. Huundwa upya kiotomatiki ikifutwa, na huhitaji kuiongeza kwenye udhibiti wa msimbo chanzo ikiwa unashiriki mradi wako kwenye tovuti kama GitHub.
* `include` - folda hii ni ya faili za kichwa za nje zinazohitajika unapoongeza maktaba za ziada kwenye msimbo wako. Hutatumia folda hii katika mafunzo haya.
* `lib` - folda hii ni ya maktaba za nje unazotaka kuita kutoka kwenye msimbo wako. Hutatumia folda hii katika mafunzo haya.
* `src` - folda hii ina msimbo chanzo mkuu wa programu yako. Mwanzoni, itakuwa na faili moja - `main.cpp`.
* `test` - folda hii ndipo unapoweka majaribio ya vipande vya msimbo wako

#### Faili

* `main.cpp` - faili hii katika folda ya `src` ina sehemu ya kuanzia ya programu yako. Fungua faili hii, nayo itakuwa na msimbo ufuatao:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Kifaa kinapowashwa, mfumo wa Arduino utaendesha kazi ya `setup` mara moja, kisha utaendesha kazi ya `loop` mara kwa mara hadi kifaa kitakapozimwa.

* `.gitignore` - faili hii huorodhesha faili na saraka zinazopaswa kupuuzwa unapoongeza msimbo wako kwenye udhibiti wa msimbo chanzo wa git, kama vile unapopakia kwenye hazina ya GitHub.

* `platformio.ini` - faili hii ina usanidi wa kifaa na programu yako. Fungua faili hii, nayo itakuwa na msimbo ufuatao:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Sehemu ya `[env:seeed_wio_terminal]` ina usanidi wa Wio Terminal. Unaweza kuwa na sehemu nyingi za `env` ili msimbo wako uweze kukompilewa kwa ajili ya bodi nyingi.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` hufafanua maunzi yanayotumiwa na Wio Terminal (kidhibiti-micro kinachotegemea ATSAMD51)
  * `board = seeed_wio_terminal` hufafanua aina ya bodi ya kidhibiti-micro (Wio Terminal)
  * `framework = arduino` hufafanua kwamba mradi huu unatumia mfumo wa Arduino.

### Andika programu ya Hello World

Sasa uko tayari kuandika programu ya Hello World.

#### Jukumu - andika programu ya Hello World

Andika programu ya Hello World.

1. Fungua faili ya `main.cpp` katika VS Code

1. Badilisha msimbo ulingane na ufuatao:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    Kazi ya `setup` huanzisha muunganisho kwenye mlango wa seriali - katika hali hii, mlango wa USB unaotumiwa kuunganisha Wio Terminal kwenye kompyuta yako. Kigezo `9600` ni [kiwango cha baud](https://wikipedia.org/wiki/Symbol_rate) (kinachojulikana pia kama kiwango cha alama), au kasi ambayo data itatumwa kupitia mlango wa seriali kwa biti kwa sekunde. Mpangilio huu unamaanisha biti 9,600 (za 0 na 1) za data hutumwa kila sekunde. Kisha husubiri mlango wa seriali uwe tayari.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Weka Wio Terminal yako katika hali ya kupakia. Utahitaji kufanya hivi kila mara unapopakia msimbo mpya kwenye kifaa:

    1. Vuta chini swichi ya kuwasha mara mbili haraka - itarudi kwenye nafasi ya kuwashwa kila mara.

    1. Angalia LED ya hali ya bluu iliyo upande wa kulia wa mlango wa USB. Inapaswa kuwaka na kuzima kwa mipigo.
    
    [![Video inayoonyesha jinsi ya kuweka Wio Terminal katika hali ya kupakia](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Bofya picha iliyo hapo juu ili kutazama video inayoonyesha jinsi ya kufanya hivi.

1. Jenga na upakie msimbo kwenye Wio Terminal

    1. Fungua ubao wa amri wa VS Code

    1. Andika `PlatformIO Upload` ili kutafuta chaguo la kupakia, kisha uchague *PlatformIO: Upload*

        ![Chaguo la kupakia la PlatformIO kwenye ubao wa amri](../../../../../translated_images/sw/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO itajenga msimbo kiotomatiki ikiwa inahitajika kabla ya kuupakia.

    1. Msimbo utakompilewa na kupakiwa kwenye Wio Terminal

        > 💁 Ikiwa unatumia macOS, utaona arifa kuhusu *DISK NOT EJECTED PROPERLY* . Hii ni kwa sababu Wio Terminal huunganishwa kama hifadhi wakati wa mchakato wa kuandika programu dhibiti, na hukatishwa muunganisho msimbo uliokompilewa unapoandikwa kwenye kifaa. Unaweza kupuuza arifa hii.

    ⚠️ Ukipata hitilafu zinazosema mlango wa kupakia haupatikani, kwanza hakikisha kwamba Wio Terminal imeunganishwa kwenye kompyuta yako na imewashwa kwa kutumia swichi iliyo upande wa kushoto wa skrini, na kwamba iko katika hali ya kupakia. Taa ya kijani iliyo chini inapaswa kuwaka, na taa ya bluu inapaswa kuwaka na kuzima kwa mipigo. Ikiwa bado unapata hitilafu hiyo, vuta swichi ya kuwasha/na kuzima chini mara mbili mfululizo kwa haraka tena ili kulazimisha Wio Terminal iingie katika hali ya kupakia, kisha ujaribu kupakia tena.

PlatformIO ina Kifuatiliaji cha Seriali kinachoweza kufuatilia data inayotumwa kupitia kebo ya USB kutoka kwa Wio Terminal. Hii hukuwezesha kufuatilia data inayotumwa na amri ya `Serial.println("Hello World");` .

1. Fungua ubao wa amri wa VS Code

1. Andika `PlatformIO Serial` ili kutafuta chaguo la Kifuatiliaji cha Seriali, kisha uchague *PlatformIO: Serial Monitor*

    ![Chaguo la Kifuatiliaji cha Seriali cha PlatformIO kwenye ubao wa amri](../../../../../translated_images/sw/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Kituo kipya kitafunguka, na data inayotumwa kupitia mlango wa seriali itatiririshwa kwenye kituo hiki:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` itachapisha kwenye kifuatiliaji cha seriali kila baada ya sekunde 5.

> 💁 Unaweza kupata msimbo huu katika folda ya [msimbo/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Programu yako ya 'Hello World' ilifaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->