# Kompyuta pepe ya bodi moja

Badala ya kununua kifaa cha IoT pamoja na vihisi na viamilishi, unaweza kutumia kompyuta yako kuiga maunzi ya IoT. Mradi wa [CounterFit](https://github.com/CounterFit-IoT/CounterFit) hukuwezesha kuendesha programu ndani ya kompyuta yako inayoiga maunzi ya IoT kama vile vihisi na viamilishi, na kufikia vihisi na viamilishi hivyo kupitia msimbo wa Python wa ndani ulioandikwa kwa namna ileile ambayo ungetumia kuandika msimbo kwa Raspberry Pi inayotumia maunzi halisi.

## Usanidi

Ili kutumia CounterFit, utahitaji kusakinisha programu zisizolipishwa kwenye kompyuta yako.

### Jukumu

Sakinisha programu inayohitajika.

1. Sakinisha Python. Rejelea [ukurasa wa upakuaji wa Python](https://www.python.org/downloads/) kwa maagizo ya kusakinisha toleo jipya zaidi la Python.

1. Sakinisha Visual Studio Code (VS Code). Hiki ndicho kihariri utakachotumia kuandika msimbo wa kifaa chako pepe katika Python. Rejelea [nyaraka za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) kwa maagizo ya kusakinisha VS Code.

    > 💁 Unaweza kutumia IDE au kihariri chochote cha Python kwa masomo haya ikiwa una zana unayoipendelea, lakini maagizo ya masomo haya yatatokana na matumizi ya VS Code.

1. Sakinisha kiendelezi cha VS Code cha Pylance. Hiki ni kiendelezi cha VS Code kinachotoa usaidizi wa lugha ya Python. Rejelea [nyaraka za kiendelezi cha Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) kwa maagizo ya kusakinisha kiendelezi hiki katika VS Code.

Maagizo ya kusakinisha na kusanidi programu ya CounterFit yatatolewa wakati husika katika maagizo ya kazi, kwa kuwa husakinishwa kwa kila mradi tofauti.

## Hujambo ulimwengu

Ni desturi unapoanza kutumia lugha mpya ya programu au teknolojia mpya kuunda programu ya 'Hello World'—programu ndogo inayotoa kitu kama maandishi `"Hello World"` ili kuonyesha kwamba zana zote zimesanidiwa ipasavyo.

Programu ya Hello World ya maunzi pepe ya IoT itahakikisha kwamba Python na Visual Studio Code zimesakinishwa ipasavyo. Pia itaunganishwa na CounterFit kwa ajili ya vihisi na viamilishi pepe vya IoT. Haitatumia maunzi yoyote; itaunganishwa tu ili kuthibitisha kwamba kila kitu kinafanya kazi.

Programu hii itakuwa kwenye folda inayoitwa `nightlight`, na itatumika tena pamoja na msimbo tofauti katika sehemu zijazo za kazi hii ili kuunda programu ya taa ya usiku.

### Sanidi mazingira pepe ya Python

Mojawapo ya vipengele muhimu vya Python ni uwezo wa kusakinisha [vifurushi vya Pip](https://pypi.org) —hivi ni vifurushi vya msimbo vilivyoandikwa na watu wengine na kuchapishwa kwenye Intaneti. Unaweza kusakinisha kifurushi cha Pip kwenye kompyuta yako kwa amri moja, kisha ukakitumia katika msimbo wako. Utatumia Pip kusakinisha kifurushi cha kuwasiliana na CounterFit.

Kwa chaguomsingi, unaposakinisha kifurushi kinapatikana kila mahali kwenye kompyuta yako, na hili linaweza kusababisha matatizo ya matoleo ya vifurushi—kwa mfano, programu moja kutegemea toleo fulani la kifurushi ambalo huharibika unaposakinisha toleo jipya kwa ajili ya programu tofauti. Ili kuepuka tatizo hili, unaweza kutumia [mazingira pepe ya Python](https://docs.python.org/3/library/venv.html), ambayo kimsingi ni nakala ya Python katika folda maalumu. Unaposakinisha vifurushi vya Pip, husakinishwa kwenye folda hiyo pekee.

> 💁 Ikiwa unatumia Raspberry Pi, hukukusanidi mazingira pepe kwenye kifaa hicho ili kudhibiti vifurushi vya Pip; badala yake, unatumia vifurushi vya kimataifa kwa kuwa vifurushi vya Grove husakinishwa kimataifa na hati ya usakinishaji.

#### Jukumu - sanidi mazingira pepe ya Python

Sanidi mazingira pepe ya Python na usakinishe vifurushi vya Pip vya CounterFit.

1. Kutoka kwenye terminal au mstari wa amri, endesha yafuatayo katika eneo lolote unalopenda ili kuunda na kuingia kwenye saraka mpya:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Sasa endesha yafuatayo ili kuunda mazingira pepe kwenye folda ya `.venv` folda

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Unahitaji kuita waziwazi `python3` ili kuunda mazingira pepe, iwapo tu una Python 2 iliyosakinishwa pamoja na Python 3 (toleo jipya zaidi). Ikiwa umesakinisha Python2, kuita `python` kutatumia Python 2 badala ya Python 3

1. Washa mazingira pepe:

    * Kwenye Windows:
        * Ikiwa unatumia Command Prompt, au Command Prompt kupitia Windows Terminal, endesha:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ikiwa unatumia PowerShell, endesha:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Ukipata hitilafu inayosema kuwa uendeshaji wa hati umezimwa kwenye mfumo huu, utahitaji kuwezesha uendeshaji wa hati kwa kuweka sera inayofaa ya utekelezaji. Unaweza kufanya hivi kwa kuzindua PowerShell kama msimamizi, kisha kuendesha amri ifuatayo:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Ingiza `Y` unapoombwa kuthibitisha. Kisha uzindue tena PowerShell na ujaribu tena.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Amri hizi zinapaswa kuendeshwa kutoka eneo lilelile uliloendeshea amri ya kuunda mazingira pepe. Huhitaji kamwe kuingia kwenye folda ya `.venv` ; unapaswa kuendesha amri ya kuwasha mazingira na amri zozote za kusakinisha vifurushi au kuendesha msimbo ukiwa kwenye folda uliyokuwa humo ulipounda mazingira pepe.

1. Baada ya mazingira pepe kuwashwa, amri ya `python` chaguomsingi itaendesha toleo la Python lililotumika kuunda mazingira pepe. Endesha yafuatayo ili kupata toleo:

    ```sh
    python --version
    ```

    Matokeo yanapaswa kuwa na yafuatayo:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Toleo lako la Python linaweza kuwa tofauti—mradi tu ni toleo la 3.6 au la juu zaidi, uko sawa. Ikiwa sivyo, futa folda hii, sakinisha toleo jipya zaidi la Python na ujaribu tena.

1. Endesha amri zifuatazo ili kusakinisha vifurushi vya Pip vya CounterFit. Vifurushi hivi vinajumuisha programu kuu ya CounterFit pamoja na viunganishi vya maunzi ya Grove. Viunganishi hivi vinakuwezesha kuandika msimbo kana kwamba unapanga programu kwa kutumia vihisi na viamilishi halisi vya mfumo wa Grove, lakini vikiwa vimeunganishwa na vifaa pepe vya IoT.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Vifurushi hivi vya pip vitasakinishwa katika mazingira pepe pekee, na havitapatikana nje ya mazingira hayo.

### Andika msimbo

Mazingira pepe ya Python yakishakuwa tayari, unaweza kuandika msimbo wa programu ya 'Hello World'

#### Jukumu - andika msimbo

Unda programu ya Python itakayochapisha `"Hello World"` kwenye dashibodi.

1. Kutoka kwenye terminal au mstari wa amri, endesha yafuatayo ndani ya mazingira pepe ili kuunda faili ya Python inayoitwa `app.py`:

    * Kwenye Windows, endesha:

        ```cmd
        type nul > app.py
        ```

    * Kwenye macOS au Linux, endesha:

        ```cmd
        touch app.py
        ```

1. Fungua folda ya sasa katika VS Code:

    ```sh
    code .
    ```

    > 💁 Ikiwa terminal yako itarudisha `command not found` kwenye macOS, inamaanisha kuwa VS Code haijaongezwa kwenye PATH yako. Unaweza kuongeza VS Code kwenye PATH yako kwa kufuata maagizo yaliyo katika sehemu ya [Kuzindua kutoka kwenye mstari wa amri ya nyaraka za VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) na kuendesha amri hiyo baadaye. Kwa chaguomsingi, VS Code huongezwa kwenye PATH yako kwenye Windows na Linux.

1. VS Code inapozinduliwa, itawasha mazingira pepe ya Python. Mazingira pepe yaliyochaguliwa yataonekana kwenye upau wa hali ulio chini:

    ![VS Code ikionyesha mazingira pepe yaliyochaguliwa](../../../../../translated_images/sw/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ikiwa Terminal ya VS Code ilikuwa tayari inaendeshwa VS Code ilipoanza, mazingira pepe hayatakuwa yamewashwa ndani yake. Njia rahisi zaidi ni kufunga terminal kwa kutumia kitufe cha **Kufunga tukio la terminal linalotumika** :

    ![Kitufe cha VS Code cha kufunga tukio la terminal linalotumika](../../../../../translated_images/sw/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Unaweza kujua ikiwa mazingira pepe yamewashwa kwenye terminal kwa kuona jina la mazingira pepe likiwa kiambishi awali kwenye kidokezo cha terminal. Kwa mfano, kinaweza kuwa:

    ```sh
    (.venv) ➜  nightlight
    ```

    Ikiwa huna `.venv` kama kiambishi awali kwenye kidokezo, mazingira pepe hayajawashwa kwenye terminal.

1. Fungua Terminal mpya ya VS Code kwa kuchagua *Terminal -> New Terminal, au kubonyeza `` CTRL+` ``. Terminal mpya itapakia mazingira pepe, na amri ya kuyawezesha itaonekana kwenye terminal. Jina la mazingira pepe pia litaonekana kwenye kidokezo (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Fungua faili ya `app.py` kutoka kwenye kichunguzi cha VS Code na uongeze msimbo ufuatao:

    ```python
    print('Hello World!')
    ```

    Kitendakazi cha `print` huchapisha kwenye dashibodi chochote kinachopitishwa kwake.

1. Kutoka kwenye terminal ya VS Code, endesha yafuatayo ili kuendesha programu yako ya Python:

    ```sh
    python app.py
    ```

    Yafuatayo yataonekana kwenye matokeo:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Programu yako ya 'Hello World' imefaulu!

### Unganisha 'maunzi'

Kama hatua ya pili ya 'Hello World', utaendesha programu ya CounterFit na kuunganisha msimbo wako nayo. Hii ni sawa na kuunganisha maunzi ya IoT kwenye kifaa cha kutengenezea programu.

#### Jukumu - unganisha 'maunzi'

1. Kutoka kwenye terminal ya VS Code, anzisha programu ya CounterFit kwa amri ifuatayo:

    ```sh
    counterfit
    ```

    Programu itaanza kufanya kazi na kufunguka kwenye kivinjari chako cha wavuti:

    ![The Counter Fit app running in a browser](../../../../../translated_images/sw/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Ongeza msimbo ufuatao juu kabisa ya `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Msimbo huu huleta `CounterFitConnection` darasa kutoka kwenye moduli ya `counterfit_connection` , inayotoka kwenye kifurushi cha `counterfit-connection` pip ulichosakinisha awali. Kisha huanzisha muunganisho na programu ya CounterFit inayoendeshwa kwenye `127.0.0.1`, ambayo ni anwani ya IP unayoweza kutumia kila wakati kufikia kompyuta yako ya ndani (ambayo mara nyingi huitwa *localhost*), kwenye lango la 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Utahitaji kufungua terminal mpya ya VS Code kwa kuchagua kitufe cha **Unda terminal mpya iliyounganishwa** . Hii ni kwa sababu programu ya CounterFit inaendeshwa kwenye terminal ya sasa.

    ![Kitufe cha VS Code cha kuunda terminal mpya iliyounganishwa](../../../../../translated_images/sw/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Katika terminal hii mpya, endesha faili ya `app.py` kama hapo awali. Hali ya CounterFit itabadilika na kuwa **Imeunganishwa** na LED itawaka.

    ![Counter Fit ikionyesha kuwa imeunganishwa](../../../../../translated_images/sw/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Muunganisho wako kwenye maunzi umefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->