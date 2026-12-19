# Pima halijoto - Raspberry Pi

Katika sehemu hii ya somo, utaongeza kihisi cha halijoto kwenye Raspberry Pi yako.

## Vifaa

Kihisi utakachotumia ni [kihisi cha unyevu na halijoto cha DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), kinachounganisha vihisi 2 katika kifurushi kimoja. Hiki ni maarufu sana, na kuna vihisi kadhaa vinavyopatikana kibiashara vinavyochanganya halijoto, unyevu na wakati mwingine shinikizo la angahewa. Kipengele cha kihisi cha halijoto ni kipingamizi cha mgawo hasi wa halijoto (NTC) thermistor, kipingamizi cha aina ya thermistor ambacho upinzani wake hupungua kadiri halijoto inavyoongezeka.

Hiki ni kihisi cha dijitali, kwa hivyo kina ADC iliyojengewa ndani ili kuunda ishara ya dijitali yenye data ya halijoto na unyevu ambayo kidhibiti kidogo kinaweza kusoma.

### Unganisha kihisi cha halijoto

Kihisi cha halijoto cha Grove kinaweza kuunganishwa kwenye Raspberry Pi.

#### Kazi

Unganisha kihisi cha halijoto

![Kihisi cha halijoto cha Grove](../../../../../translated_images/sw/grove-dht11.07f8eafceee17004.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye tundu la kihisi cha unyevu na halijoto. Kebo itaingia kwa mwelekeo mmoja tu.

1. Raspberry Pi ikiwa imezimwa, unganisha ncha nyingine ya kebo ya Grove kwenye tundu la dijitali lililoandikwa **D5** kwenye Grove Base hat iliyounganishwa kwenye Pi. Tundu hili ni la pili kutoka kushoto, kwenye safu ya matundu iliyo karibu na pini za GPIO.

![Kihisi cha halijoto cha Grove kilichounganishwa kwenye tundu A0](../../../../../translated_images/sw/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Panga kihisi cha halijoto

Sasa kifaa kinaweza kupangiwa kutumia kihisi cha halijoto kilichounganishwa.

### Kazi

Panga kifaa.

1. Washa Pi na usubiri iwake

1. Fungua VS Code, moja kwa moja kwenye Pi au kwa kuunganisha kupitia kiendelezi cha Remote SSH.

    > ⚠️ Unaweza kurejelea [maelekezo ya kusanidi na kufungua VS Code katika somo la 1 ikihitajika](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Kutoka kwenye terminal, unda folda mpya katika `pi` saraka ya nyumbani ya mtumiaji iitwayo `temperature-sensor`. Unda faili katika folda hii inayoitwa `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Fungua folda hii katika VS Code

1. Ili kutumia kihisi cha halijoto na unyevu, kifurushi cha ziada cha Pip kinahitaji kusakinishwa. Kutoka kwenye Terminal katika VS Code, endesha amri ifuatayo ili kusakinisha kifurushi hiki cha Pip kwenye Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Ongeza msimbo ufuatao kwenye `app.py` faili ili kuleta maktaba zinazohitajika:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Taarifa ya `from seeed_dht import DHT` inaingiza darasa la kihisi cha `DHT` ili kuwasiliana na kihisi cha halijoto cha Grove kutoka kwenye moduli ya `seeed_dht` .

1. Ongeza msimbo ufuatao baada ya msimbo ulio hapo juu ili kuunda mfano wa darasa linalodhibiti kihisi cha halijoto:

    ```python
    sensor = DHT("11", 5)
    ```

    Hii inatangaza mfano wa darasa la `DHT` linalodhibiti kihisi cha **D**igital **H**umidity and **T**emperature. Kigezo cha kwanza kinaeleza kwenye msimbo kwamba kihisi kinachotumika ni *DHT11* sensor - maktaba unayotumia inasaidia aina nyingine za kihisi hiki. Kigezo cha pili kinaeleza kwenye msimbo kwamba kihisi kimeunganishwa kwenye tundu la dijitali `D5` kwenye Grove base hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Ongeza kitanzi kisicho na mwisho baada ya msimbo ulio hapo juu ili kusoma thamani ya kihisi cha halijoto na kuichapisha kwenye dashibodi:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Wito wa `sensor.read()` hurejesha jozi ya thamani za unyevu na halijoto. Unahitaji tu thamani ya halijoto, kwa hivyo thamani ya unyevu hupuuzwa. Kisha thamani ya halijoto huchapishwa kwenye dashibodi.

1. Ongeza muda mfupi wa kusubiri wa sekunde kumi mwishoni mwa `loop` kwa kuwa viwango vya halijoto havihitaji kukaguliwa kila wakati. Muda wa kusubiri hupunguza matumizi ya nishati ya kifaa.

    ```python
    time.sleep(10)
    ```

1. Kutoka kwenye Terminal ya VS Code, endesha yafuatayo ili kuendesha programu yako ya Python:

    ```sh
    python3 app.py
    ```

    Unapaswa kuona thamani za halijoto zikionyeshwa kwenye dashibodi. Tumia kitu kupasha kihisi joto, kama vile kukibonyeza kwa kidole gumba au kutumia feni, ili kuona thamani zikibadilika:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Programu yako ya kihisi cha halijoto imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->