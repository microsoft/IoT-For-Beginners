# Tazama data ya GDD ukitumia Jupyter Notebook

## Maelekezo

Katika somo hili ulikusanya data ya GDD kwa kutumia kihisi cha IoT. Ili kupata data nzuri ya GDD, unahitaji kukusanya data kwa siku nyingi. Ili kusaidia kuonyesha data ya halijoto na kukokotoa GDD, unaweza kutumia zana kama [Jupyter Notebooks](https://jupyter.org) kuchanganua data hiyo.

Anza kwa kukusanya data kwa siku chache. Utahitaji kuhakikisha kuwa msimbo wa seva yako unaendelea kufanya kazi muda wote kifaa chako cha IoT kinapofanya kazi, ama kwa kurekebisha mipangilio ya udhibiti wa nishati au kuendesha kitu kama [hati hii ya Python ya kuweka mfumo ukiwa hai](https://github.com/jaqsparow/keep-system-active).

Ukipata data ya halijoto, unaweza kutumia Jupyter Notebook katika repo hii kuionyesha na kukokotoa GDD. Jupyter Notebook huunganisha msimbo na maelekezo katika vizuizi vinavyoitwa *seli*, ambavyo mara nyingi huwa na msimbo wa Python. Unaweza kusoma maelekezo, kisha kuendesha kila kizuizi cha msimbo kimoja baada ya kingine. Unaweza pia kuhariri msimbo. Kwa mfano, katika notebook hii unaweza kuhariri halijoto ya msingi inayotumika kukokotoa GDD ya mmea wako.

1. Unda folda inayoitwa `gdd-calculation`

1. Pakua faili ya [gdd.ipynb](./code-notebook/gdd.ipynb) na uinakili kwenye `gdd-calculation` folda.

1. Nakili faili ya `temperature.csv` iliyoundwa na seva ya MQTT

1. Unda mazingira mapya pepe ya Python katika `gdd-calculation` folda.

1. Sakinisha baadhi ya vifurushi vya pip vya Jupyter Notebook, pamoja na maktaba zinazohitajika kudhibiti na kuchora data:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Endesha notebook katika Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter itaanza na kufungua notebook katika kivinjari chako. Fuata maelekezo katika notebook ili kuonyesha halijoto zilizopimwa na kukokotoa siku za nyuzi-joto za ukuaji.

    ![The jupyter notebook](../../../../../translated_images/sw/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Vigezo vya tathmini

| Kigezo | Bora kabisa | Inatosha | Kinahitaji kuboreshwa |
| -------- | --------- | -------- | ----------------- |
| Kukusanya data | Kukusanya data ya angalau siku 2 kamili | Kukusanya data ya angalau siku 1 kamili | Kukusanya data kiasi |
| Kukokotoa GDD | Kuendesha notebook kwa mafanikio na kukokotoa GDD | Kuendesha notebook kwa mafanikio | Imeshindwa kuendesha notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->