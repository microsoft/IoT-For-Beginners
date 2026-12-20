# Hotuba kuwa maandishi - kifaa pepe cha IoT

Katika sehemu hii ya somo, utaandika msimbo wa kubadilisha hotuba iliyonaswa kwa kutumia maikrofoni yako kuwa maandishi kwa kutumia huduma ya hotuba.

## Badilisha hotuba kuwa maandishi

Kwenye Windows, Linux na macOS, SDK ya Python ya huduma za hotuba inaweza kutumiwa kusikiliza maikrofoni yako na kubadilisha hotuba yoyote itakayogunduliwa kuwa maandishi. Itasikiliza mfululizo, itagundua viwango vya sauti na kutuma hotuba ili ibadilishwe kuwa maandishi kiwango cha sauti kinapopungua, kama vile mwishoni mwa kipande cha hotuba.

### Kazi - badilisha hotuba kuwa maandishi

1. Unda programu mpya ya Python kwenye kompyuta yako, ndani ya folda inayoitwa `smart-timer` iliyo na faili moja inayoitwa `app.py` na mazingira pepe ya Python.

1. Sakinisha kifurushi cha Pip cha huduma za hotuba. Hakikisha unakisakinisha kutoka kwenye terminal ambayo mazingira pepe yamewashwa.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Ukipata hitilafu ifuatayo:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Utahitaji kusasisha Pip. Fanya hivi kwa kutumia amri ifuatayo, kisha ujaribu kusakinisha kifurushi tena
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Ongeza maagizo yafuatayo ya import kwenye faili ya `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Hii huingiza baadhi ya madarasa yanayotumiwa kutambua hotuba.

1. Ongeza msimbo ufuatao ili kutangaza usanidi fulani:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Badilisha `<key>` kwa kutumia ufunguo wa API wa huduma yako ya hotuba. Badilisha `<location>` kwa kutumia eneo ulilotumia ulipounda rasilimali ya huduma ya hotuba.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Ongeza msimbo ufuatao ili kuunda kitambua hotuba:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Kitambua hotuba hufanya kazi kwenye uzi wa usuli, kikisikiliza sauti na kubadilisha hotuba yoyote iliyomo kuwa maandishi. Unaweza kupata maandishi kwa kutumia kitendaji cha mrejesho (callback) — kitendaji unachokifafanua na kukipitisha kwa kitambua hotuba. Kila hotuba inapogunduliwa, kitendaji cha mrejesho huitwa. Ongeza msimbo ufuatao ili kufafanua kitendaji cha mrejesho na kukipitisha kwa kitambua hotuba, na pia kufafanua kitendaji cha kuchakata maandishi na kuyaandika kwenye koni:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Kitambua hotuba huanza kusikiliza tu unapokianzisha waziwazi. Ongeza msimbo ufuatao ili kuanza utambuzi. Huu hufanya kazi chinichini, kwa hivyo programu yako pia itahitaji kitanzi kisicho na mwisho kinacholala ili kuifanya programu iendelee kufanya kazi.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Endesha programu hii. Ongea kwenye maikrofoni yako na sauti itakayobadilishwa kuwa maandishi itaonyeshwa kwenye koni.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Jaribu aina tofauti za sentensi, pamoja na sentensi zenye maneno yanayosikika sawa lakini yenye maana tofauti. Kwa mfano, ikiwa unaongea kwa Kiingereza, sema 'I want to buy two bananas and an apple too', kisha uone jinsi itakavyotumia kwa usahihi maneno to, two na too kulingana na muktadha wa neno, si sauti yake tu.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Programu yako ya kubadilisha hotuba kuwa maandishi imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->