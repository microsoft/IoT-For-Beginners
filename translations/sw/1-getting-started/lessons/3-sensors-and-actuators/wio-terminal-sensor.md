# Ongeza kitambuzi - Wio Terminal

Katika sehemu hii ya somo, utatumia kitambuzi cha mwanga kwenye Wio Terminal yako.

## Vifaa

Kitambuzi cha somo hili ni **kitambuzi cha mwanga** kinachotumia [fotodiodi](https://wikipedia.org/wiki/Photodiode) kubadilisha mwanga kuwa ishara ya umeme. Hiki ni kitambuzi cha analogi kinachotuma thamani kamili kutoka 0 hadi 1,023 inayoonyesha kiwango cha mwanga kwa ulinganishi, ambacho hakilingani na kipimo sanifu kama vile [lux](https://wikipedia.org/wiki/Lux).

Kitambuzi cha mwanga kimejengewa ndani ya Wio Terminal na kinaonekana kupitia dirisha la plastiki angavu lililo upande wa nyuma.

![Kitambuzi cha mwanga kilicho nyuma ya Wio Terminal](../../../../../translated_images/sw/wio-light-sensor.b1f529f3c95f5165.webp)

## Panga kitambuzi cha mwanga

Sasa kifaa kinaweza kupangwa kutumia kitambuzi cha mwanga kilichojengewa ndani.

### Jukumu

Panga kifaa.

1. Fungua mradi wa nightlight katika VS Code uliouunda katika sehemu iliyotangulia ya kazi hii

1. Ongeza mstari ufuatao chini kabisa mwa `setup` kitendaji:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Mstari huu husanidi pini zinazotumika kuwasiliana na maunzi ya kitambuzi.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Futa yaliyomo kwenye `loop` kitendaji.

1. Ongeza msimbo ufuatao kwenye `loop` kitendaji kilicho tupu sasa.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Msimbo huu husoma thamani ya analogi kutoka kwenye `WIO_LIGHT` pini. Hii husoma thamani kutoka 0 hadi 1,023 kutoka kwenye kitambuzi cha mwanga kilichojengewa ndani. Kisha thamani hii hutumwa kwenye mlango wa mfululizo ili uweze kuisoma katika Serial Monitor msimbo huu unapotekelezwa. `Serial.print` huandika maandishi bila kuweka mstari mpya mwishoni, kwa hivyo kila mstari utaanza na `Light value:` na kuishia na thamani halisi ya mwanga.

1. Ongeza ucheleweshaji mfupi wa sekunde moja (1,000ms) mwishoni mwa `loop` kwa kuwa viwango vya mwanga havihitaji kukaguliwa mfululizo. Ucheleweshaji hupunguza matumizi ya nishati ya kifaa.

    ```cpp
    delay(1000);
    ```

1. Unganisha tena Wio Terminal kwenye kompyuta yako, kisha pakia msimbo mpya kama ulivyofanya awali.

1. Unganisha Serial Monitor. Thamani za mwanga zitaonyeshwa kwenye kituo. Funika na ufunue kitambuzi cha mwanga kilicho nyuma ya Wio Terminal, na thamani zitabadilika.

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

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Umefanikiwa kuongeza kitambuzi kwenye programu yako ya nightlight!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->