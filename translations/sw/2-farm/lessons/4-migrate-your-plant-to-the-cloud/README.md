# Hamishia mmea wako kwenye wingu

![Muhtasari wa somo huu kwa michoro ya sketchnote](../../../../../translated_images/sw/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Somo hili lilifundishwa kama sehemu ya mfululizo wa [IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) wa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Unganisha kifaa chako kwenye wingu ukitumia Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Utangulizi

Katika somo lililopita, ulijifunza jinsi ya kuunganisha mmea wako kwenye kifaa cha kati cha MQTT na kudhibiti relay kutoka kwa msimbo wa seva ulioendeshwa kwenye kompyuta ya karibu. Hii ndiyo msingi wa aina ya mfumo wa umwagiliaji otomatiki uliounganishwa kwenye intaneti, unaotumiwa kuanzia kwa mimea ya mtu binafsi nyumbani hadi kwenye mashamba ya kibiashara.

Kifaa cha IoT kiliwasiliana na kifaa cha kati cha MQTT cha umma ili kuonyesha kanuni hizo, lakini hii si njia ya kuaminika wala salama zaidi. Katika somo hili utajifunza kuhusu wingu na uwezo wa IoT unaotolewa na huduma za wingu za umma. Pia utajifunza jinsi ya kuhamishia mmea wako kwenye mojawapo ya huduma hizi za wingu kutoka kwenye kifaa cha kati cha MQTT cha umma.

Katika somo hili tutashughulikia:

* [Wingu ni nini?](#what-is-the-cloud)
* [Fungua usajili wa wingu](#create-a-cloud-subscription)
* [Huduma za IoT za wingu](#cloud-iot-services)
* [Unda huduma ya IoT katika wingu](#create-an-iot-service-in-the-cloud)
* [Wasiliana na IoT Hub](#communicate-with-iot-hub)
* [Unganisha kifaa chako kwenye huduma ya IoT](#connect-your-device-to-the-iot-service)

## Wingu ni nini?

Kabla ya kuwepo kwa wingu, kampuni ilipotaka kutoa huduma kwa wafanyakazi wake (kama vile hifadhidata au hifadhi ya faili), au kwa umma (kama vile tovuti), kampuni hizo zingejenga na kuendesha kituo cha data. Hii ingeweza kuwa chumba chenye kompyuta chache au jengo lenye kompyuta nyingi. Kampuni ingesimamia kila kitu, ikiwa ni pamoja na:

* Kununua kompyuta
* Matengenezo ya maunzi
* Umeme na kupooza
* Mitandao
* Usalama, ikiwa ni pamoja na kulinda jengo na programu zilizo kwenye kompyuta
* Usakinishaji na masasisho ya programu

Hili lingeweza kuwa ghali sana, kuhitaji wafanyakazi wenye ujuzi mbalimbali, na kufanya mabadiliko yanapohitajika kuwa ya polepole sana. Kwa mfano, ikiwa duka la mtandaoni lilihitaji kujiandaa kwa msimu wenye shughuli nyingi wa sikukuu, lingehitaji kupanga miezi kadhaa mapema ili kununua maunzi zaidi, kuyasanidi, kuyasakinisha na kusakinisha programu ya kuendesha mchakato wake wa mauzo. Baada ya msimu wa sikukuu kumalizika na mauzo kupungua tena, lingebaki na kompyuta lilizolipia ambazo hazitumiki hadi msimu mwingine wenye shughuli nyingi.

✅ Je, unafikiri hili lingeziwezesha kampuni kuchukua hatua haraka? Ikiwa muuzaji wa nguo mtandaoni angepata umaarufu ghafla kwa sababu mtu mashuhuri alionekana akiwa amevaa nguo zake, je, angeweza kuongeza uwezo wake wa kompyuta haraka vya kutosha ili kushughulikia ongezeko hilo la ghafla la maagizo?

### Kompyuta ya mtu mwingine

Mara nyingi wingu huitwa kwa mzaha “kompyuta ya mtu mwingine”. Wazo la awali lilikuwa rahisi - badala ya kununua kompyuta, unakodisha kompyuta ya mtu mwingine. Mtu mwingine, yaani mtoa huduma wa kompyuta za wingu, angesimamia vituo vikubwa vya data. Angewajibika kwa kununua na kusakinisha maunzi, kusimamia umeme na kupooza, mitandao, usalama wa majengo, masasisho ya maunzi na programu, na kila kitu kingine. Ukiwa mteja, ungekodisha kompyuta unazohitaji, ukikodisha zaidi mahitaji yanapoongezeka na kupunguza idadi ya kompyuta unazokodisha mahitaji yanapopungua. Vituo hivi vya data vya wingu viko kote ulimwenguni.

![Kituo cha data cha wingu cha Microsoft](../../../../../translated_images/sw/azure-region-existing.73f704604f2aa6cb.webp)
![Upanuzi uliopangwa wa kituo cha data cha wingu cha Microsoft](../../../../../translated_images/sw/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Vituo hivi vya data vinaweza kuwa na ukubwa wa kilomita za mraba kadhaa. Picha zilizo hapo juu zilipigwa miaka michache iliyopita katika kituo cha data cha wingu cha Microsoft, na zinaonyesha ukubwa wa awali pamoja na upanuzi uliopangwa. Eneo lililosafishwa kwa ajili ya upanuzi huo lina zaidi ya kilomita za mraba 5.

> 💁 Vituo hivi vya data vinahitaji kiasi kikubwa sana cha umeme hivi kwamba vingine vina vituo vyake vya kuzalisha umeme. Kwa sababu ya ukubwa wake na uwekezaji mkubwa wa watoa huduma za wingu, kwa kawaida huwa rafiki sana kwa mazingira. Vinatumia rasilimali kwa ufanisi zaidi kuliko idadi kubwa ya vituo vidogo vya data, hutumia nishati mbadala kwa sehemu kubwa, na watoa huduma za wingu hujitahidi kupunguza taka, kupunguza matumizi ya maji na kupanda upya misitu ili kufidia ile iliyokatwa kwa ajili ya nafasi ya kujenga vituo vya data. Unaweza kusoma zaidi kuhusu juhudi za mtoa huduma mmoja wa wingu za kukuza uendelevu kwenye [tovuti ya uendelevu ya Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Fanya utafiti: Soma kuhusu huduma kuu za wingu kama vile [Azure ya Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) au [GCP ya Google](https://cloud.google.com). Zina vituo vingapi vya data, na viko wapi ulimwenguni?

Kutumia wingu hupunguza gharama za kampuni na kuziwezesha kuzingatia kile wanachofanya vizuri zaidi, huku utaalamu wa kompyuta za wingu ukiwa mikononi mwa mtoa huduma. Kampuni hazihitaji tena kukodisha au kununua nafasi ya kituo cha data, kulipa watoa huduma mbalimbali kwa muunganisho na umeme, au kuajiri wataalamu. Badala yake, zinaweza kumlipa mtoa huduma wa wingu bili moja ya kila mwezi ili asimamie kila kitu.

Mtoa huduma wa wingu anaweza kutumia faida za uzalishaji kwa kiwango kikubwa kupunguza gharama, kwa kununua kompyuta nyingi kwa bei ya chini, kuwekeza katika zana zinazopunguza kazi ya matengenezo, na hata kubuni na kutengeneza maunzi yake mwenyewe ili kuboresha huduma zake za wingu.

### Microsoft Azure

Azure ni wingu la wasanidi programu kutoka Microsoft, na hili ndilo wingu utakalotumia katika masomo haya. Video iliyo hapa chini inatoa muhtasari mfupi wa Azure:

[![Video ya muhtasari wa Azure](../../../../../translated_images/sw/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Fungua usajili wa wingu

Ili kutumia huduma za wingu, utahitaji kujisajili kwa mtoa huduma wa wingu. Kwa somo hili, utajisajili kwa usajili wa Microsoft Azure. Ikiwa tayari una usajili wa Azure, unaweza kuruka jukumu hili. Maelezo ya usajili yaliyoelezwa hapa yalikuwa sahihi wakati wa kuandika, lakini yanaweza kubadilika.

> 💁 Ikiwa unapata masomo haya kupitia shule yako, huenda tayari una usajili wa Azure unaopatikana. Wasiliana na mwalimu wako.

Kuna aina mbili tofauti za usajili wa Azure bila malipo unaoweza kujisajili:

* **Azure kwa Wanafunzi** - Huu ni usajili ulioundwa kwa wanafunzi wenye umri wa miaka 18 au zaidi. Huhitaji kadi ya mkopo ili kujisajili, na unatumia anwani ya barua pepe ya shule yako kuthibitisha kuwa wewe ni mwanafunzi. Unapojisajili unapokea US$100 za kutumia kwa rasilimali za wingu, pamoja na huduma zisizolipishwa ikiwemo toleo lisilolipishwa la huduma ya IoT. Usajili huu hudumu kwa miezi 12, na unaweza kuufanya upya kila mwaka unapoendelea kuwa mwanafunzi.

* **Usajili wa Azure bila malipo** - Huu ni usajili kwa mtu yeyote ambaye si mwanafunzi. Utahitaji kadi ya mkopo ili kujisajili, lakini kadi yako haitatozwa; inatumika tu kuthibitisha kuwa wewe ni binadamu halisi, si roboti. Unapata $200 za salio za kutumia kwenye huduma yoyote katika siku 30 za kwanza, pamoja na viwango vya bure vya huduma za Azure. Salio lako likiisha, kadi yako haitatozwa isipokuwa ubadilishe usajili kuwa wa kulipa kadri unavyotumia.

> 💁 Microsoft inatoa pia usajili wa Azure kwa Wanafunzi wa Mwanzo kwa wanafunzi walio chini ya umri wa miaka 18, lakini wakati wa kuandika, haukuwa na huduma zozote za IoT.

### Jukumu - jisajili kwa usajili wa wingu bila malipo

Ikiwa wewe ni mwanafunzi mwenye umri wa miaka 18 au zaidi, unaweza kujisajili kwa usajili wa Azure kwa Wanafunzi. Utahitaji kuthibitisha kwa kutumia anwani ya barua pepe ya shule. Unaweza kufanya hivi kwa mojawapo ya njia mbili:

* Jisajili kwa kifurushi cha GitHub cha wanafunzi wasanidi programu kwenye [education.github.com/pack](https://education.github.com/pack). Hii hukupa ufikiaji wa zana na ofa mbalimbali, zikiwemo GitHub na Microsoft Azure. Baada ya kujisajili kwa kifurushi cha wasanidi programu, unaweza kuamilisha ofa ya Azure kwa Wanafunzi.

* Jisajili moja kwa moja kwa akaunti ya Azure kwa Wanafunzi kwenye [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Ikiwa anwani yako ya barua pepe ya shule haitambuliwi, fungua [tatizo kwenye repo hii](https://github.com/Microsoft/IoT-For-Beginners/issues) na tutaangalia kama tunaweza kuiongeza kwenye orodha ya anwani zinazoruhusiwa ya Azure kwa Wanafunzi.

Ikiwa wewe si mwanafunzi, au huna anwani halali ya barua pepe ya shule, unaweza kujisajili kwa usajili wa Azure bila malipo.

* Jisajili kwa Usajili wa Azure bila Malipo kwenye [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Huduma za IoT za wingu

Kifaa cha kati cha MQTT cha majaribio ya umma ambacho umekuwa ukitumia ni zana nzuri ya kujifunzia, lakini kina changamoto kadhaa kinapotumiwa katika mazingira ya kibiashara:

* Uaminifu - ni huduma ya bure isiyo na dhamana, na inaweza kuzimwa wakati wowote
* Usalama - ni ya umma, kwa hiyo mtu yeyote anaweza kusikiliza data zako za telemetry au kutuma amri za kudhibiti maunzi yako
* Utendaji - imeundwa kwa ajili ya ujumbe machache tu wa majaribio, kwa hiyo haiwezi kushughulikia ujumbe mwingi unaotumwa
* Ugunduzi - hakuna njia ya kujua ni vifaa gani vimeunganishwa

Huduma za IoT za wingu hutatua matatizo haya. Zinasimamiwa na watoa huduma wakubwa wa wingu ambao huwekeza sana katika uaminifu na wako tayari kurekebisha matatizo yoyote yanayoweza kutokea. Usalama umejengewa ndani ili kuwazuia wadukuzi kusoma data zako au kutuma amri zisizoidhinishwa. Pia zina utendaji wa juu, zikiweza kushughulikia mamilioni mengi ya ujumbe kila siku na kutumia wingu kuongeza uwezo kadiri inavyohitajika.

> 💁 Ingawa unalipia faida hizi kwa ada ya kila mwezi, watoa huduma wengi wa wingu hutoa toleo lisilolipishwa la huduma yao ya IoT lenye kikomo cha idadi ya ujumbe kwa siku au vifaa vinavyoweza kuunganishwa. Toleo hili lisilolipishwa kwa kawaida linatosha zaidi kwa msanidi programu kujifunza kuhusu huduma hiyo. Katika somo hili utatumia toleo lisilolipishwa.

Vifaa vya IoT huunganishwa kwenye huduma ya wingu kwa kutumia SDK ya kifaa (maktaba inayotoa msimbo wa kutumia vipengele vya huduma hiyo), au moja kwa moja kupitia itifaki ya mawasiliano kama vile MQTT au HTTP. SDK ya kifaa kwa kawaida ndiyo njia rahisi zaidi kwa kuwa hushughulikia kila kitu kwa niaba yako, kama vile kujua mada za kuchapisha au kujisajili na jinsi ya kushughulikia usalama.

![Vifaa huunganishwa kwenye huduma kwa kutumia SDK ya kifaa. Msimbo wa seva pia huunganishwa kwenye huduma kupitia SDK](../../../../../translated_images/sw/iot-service-connectivity.7e873847921a5d6f.webp)

Kisha kifaa chako huwasiliana na sehemu nyingine za programu yako kupitia huduma hii - sawa na jinsi ulivyotuma data za telemetry na kupokea amri kupitia MQTT. Kwa kawaida hili hufanywa kwa kutumia SDK ya huduma au maktaba inayofanana. Ujumbe kutoka kwenye kifaa chako huenda kwenye huduma ambako vipengele vingine vya programu yako vinaweza kuusoma, na kisha ujumbe unaweza kutumwa kurudi kwenye kifaa chako.

![Vifaa visivyo na ufunguo wa siri halali haviwezi kuunganishwa kwenye huduma ya IoT](../../../../../translated_images/sw/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Huduma hizi hutekeleza usalama kwa kutambua vifaa vyote vinavyoweza kuunganishwa na kutuma data, ama kwa kusajili vifaa mapema kwenye huduma, au kwa kuvipa vifaa funguo za siri au vyeti vinavyoweza kutumia kujisajili kwenye huduma vinapounganishwa kwa mara ya kwanza. Vifaa visivyojulikana haviwezi kuunganishwa; vikijaribu, huduma hukataa muunganisho na kupuuza ujumbe vilivyotuma.

✅ Fanya utafiti: Kuna hasara gani ya kuwa na huduma ya IoT iliyo wazi ambayo kifaa au msimbo wowote unaweza kuunganishwa nayo? Je, unaweza kupata mifano mahususi ya wadukuzi waliotumia fursa hii?

Vipengele vingine vya programu yako vinaweza kuunganishwa kwenye huduma ya IoT, kupata maelezo kuhusu vifaa vyote vilivyounganishwa au vilivyosajiliwa, na kuwasiliana navyo moja kwa moja kwa pamoja au kimoja kimoja.

> 💁 Huduma za IoT hutekeleza pia uwezo wa ziada, na watoa huduma za wingu wana huduma na programu za ziada zinazoweza kuunganishwa kwenye huduma hiyo. Kwa mfano, ikiwa unataka kuhifadhi kwenye hifadhidata ujumbe wote wa telemetry unaotumwa na vifaa vyote, kwa kawaida unahitaji mibofyo michache tu katika zana ya usanidi ya mtoa huduma wa wingu ili kuunganisha huduma na hifadhidata na kutiririsha data humo.

## Unda huduma ya IoT katika wingu

Kwa kuwa sasa una usajili wa Azure, unaweza kujisajili kwa huduma ya IoT. Huduma ya IoT ya Microsoft inaitwa Azure IoT Hub.

![Nembo ya Azure IoT Hub](../../../../../translated_images/sw/azure-iot-hub-logo.28a19de76d0a1932.webp)

Video iliyo hapa chini inatoa muhtasari mfupi wa Azure IoT Hub:

[![Video ya muhtasari wa Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Bofya picha iliyo hapo juu ili kutazama video

✅ Tenga muda kufanya utafiti na kusoma muhtasari wa IoT Hub katika [nyaraka za Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Huduma za wingu zinazopatikana katika Azure zinaweza kusanidiwa kupitia tovuti inayotegemea wavuti, au kupitia kiolesura cha mstari wa amri (CLI). Kwa jukumu hili, utatumia CLI.

### Jukumu - sakinisha Azure CLI

Ili kutumia Azure CLI, lazima kwanza uisakinishe kwenye PC au Mac yako.

1. Fuata maagizo katika [nyaraka za Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) ili kusakinisha CLI.

1. Azure CLI inasaidia viendelezi kadhaa vinavyoongeza uwezo wa kusimamia huduma mbalimbali za Azure. Sakinisha kiendelezi cha IoT kwa kutekeleza amri ifuatayo kutoka kwenye mstari wako wa amri au terminal:

    ```sh
    az extension add --name azure-iot
    ```

1. Kutoka kwenye mstari wako wa amri au terminal, tekeleza amri ifuatayo ili kuingia kwenye usajili wako wa Azure kupitia Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Ikiwa una usajili mwingi wa Azure, kama vile uliotolewa na shule, pamoja na usajili wako binafsi wa Azure for Students, utahitaji kuchagua unaotaka kutumia. Tekeleza amri ifuatayo ili kuorodhesha usajili wote unaoweza kufikia:

    ```sh
    az account list --output table
    ```

    Katika matokeo, utaona jina la kila usajili pamoja na `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Ili kuchagua usajili unaotaka kutumia, tumia amri ifuatayo:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Badilisha `<SubscriptionId>` kwa Kitambulisho cha usajili unaotaka kutumia. Baada ya kutekeleza amri hii, tekeleza tena amri ya kuorodhesha akaunti zako. Utaona kwamba safu wima ya `IsDefault` itawekewa alama ya `True` kwa usajili ambao umeuchagua hivi punde.

### Kazi - unda kikundi cha rasilimali

Huduma za Azure, kama vile matukio ya IoT Hub, mashine pepe, hifadhidata au huduma za AI, huitwa **rasilimali**. Kila rasilimali lazima iwe ndani ya **Kikundi cha Rasilimali**, ambacho ni mkusanyiko wa kimantiki wa rasilimali moja au zaidi.

> 💁 Kutumia vikundi vya rasilimali kunamaanisha kwamba unaweza kudhibiti huduma nyingi kwa wakati mmoja. Kwa mfano, ukimaliza masomo yote ya mradi huu, unaweza kufuta kikundi cha rasilimali, na rasilimali zote zilizomo zitafutwa kiotomatiki.

1. Kuna vituo vingi vya data vya Azure duniani kote, vilivyogawanywa katika maeneo. Unapounda rasilimali au kikundi cha rasilimali cha Azure, lazima ubainishe mahali unapotaka kiundwe. Tekeleza amri ifuatayo ili kupata orodha ya maeneo:

    ```sh
    az account list-locations --output table
    ```

    Utaona orodha ya maeneo. Orodha hii itakuwa ndefu.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Andika thamani iliyo katika safu wima ya `Name` ya eneo lililo karibu nawe. Unaweza kuona maeneo kwenye ramani katika [ukurasa wa maeneo ya kijiografia ya Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Tekeleza amri ifuatayo ili kuunda kikundi cha rasilimali kinachoitwa `soil-moisture-sensor`. Majina ya vikundi vya rasilimali lazima yawe ya kipekee katika usajili wako.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Badilisha `<location>` kwa eneo ulilochagua katika hatua iliyotangulia.

### Kazi - unda IoT Hub

Sasa unaweza kuunda rasilimali ya IoT Hub katika kikundi chako cha rasilimali.

1. Tumia amri ifuatayo ili kuunda rasilimali yako ya IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina la kitovu chako. Jina hili lazima liwe la kipekee duniani kote—yaani, hakuna IoT Hub nyingine iliyoundwa na mtu yeyote inayoweza kuwa na jina sawa. Jina hili hutumika katika URL inayoelekeza kwenye kitovu, kwa hiyo lazima liwe la kipekee. Tumia jina kama `soil-moisture-sensor-` kisha uongeze kitambulisho cha kipekee mwishoni, kama vile maneno yoyote ya kubahatisha au jina lako.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub itaundwa. Huenda ikachukua takribani dakika moja kukamilika.

## Wasiliana na IoT Hub

Katika somo lililotangulia, ulitumia MQTT na kutuma ujumbe huku na huko kwenye mada tofauti, kila mada ikiwa na madhumuni tofauti. Badala ya kutuma ujumbe kupitia mada tofauti, IoT Hub ina njia kadhaa zilizobainishwa za kifaa kuwasiliana na Hub, au Hub kuwasiliana na kifaa.

> 💁 Kwa ndani, mawasiliano haya kati ya IoT Hub na kifaa chako yanaweza kutumia MQTT, HTTPS au AMQP.

* Kutoka kifaa hadi wingu (D2C) ujumbe - huu ni ujumbe unaotumwa kutoka kwa kifaa kwenda kwa IoT Hub, kama vile data ya telemetry. Kisha programu yako inaweza kuusoma kutoka kwenye IoT Hub.

    > 🎓 Kwa ndani, IoT Hub hutumia huduma ya Azure inayoitwa [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Unapoandika msimbo wa kusoma ujumbe uliotumwa kwenye hub, mara nyingi ujumbe huu huitwa matukio.

* Kutoka wingu hadi kifaa (C2D) ujumbe - huu ni ujumbe unaotumwa kutoka kwenye msimbo wa programu, kupitia IoT Hub, kwenda kwenye kifaa cha IoT

* Maombi ya mbinu za moja kwa moja - huu ni ujumbe unaotumwa kutoka kwenye msimbo wa programu kupitia IoT Hub kwenda kwenye kifaa cha IoT, ili kuomba kifaa kifanye jambo fulani, kama vile kudhibiti kiwezeshaji. Ujumbe huu huhitaji jibu ili msimbo wa programu yako uweze kujua kama ulitekelezwa kwa mafanikio.

* Nakala pacha za vifaa - hizi ni hati za JSON zinazowekwa katika hali inayolingana kati ya kifaa na IoT Hub, na hutumika kuhifadhi mipangilio au sifa nyingine, ambazo aidha zimeripotiwa na kifaa au zinapaswa kuwekwa kwenye kifaa (zinazojulikana kama zinazotarajiwa) na IoT Hub.

IoT Hub inaweza kuhifadhi ujumbe na maombi ya mbinu za moja kwa moja kwa kipindi kinachoweza kusanidiwa (ambacho kwa chaguomsingi ni siku moja), kwa hiyo kifaa au msimbo wa programu ukipoteza muunganisho, bado unaweza kupokea ujumbe uliotumwa wakati haukuwa mtandaoni baada ya kuunganishwa tena. Nakala pacha za vifaa huhifadhiwa kabisa katika IoT Hub, kwa hiyo kifaa kinaweza kuunganishwa tena wakati wowote na kupata nakala pacha ya kifaa iliyo ya hivi punde.

✅ Fanya utafiti: Soma zaidi kuhusu aina hizi za ujumbe katika [mwongozo wa mawasiliano kutoka kifaa hadi wingu](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), na [mwongozo wa mawasiliano kutoka wingu hadi kifaa](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) katika nyaraka za IoT Hub.

## Unganisha kifaa chako kwenye huduma ya IoT

Baada ya kitovu kuundwa, kifaa chako cha IoT kinaweza kuunganishwa nacho. Vifaa vilivyosajiliwa pekee ndivyo vinavyoweza kuunganishwa kwenye huduma, kwa hiyo utahitaji kusajili kifaa chako kwanza. Unapokisajili, unaweza kupata mfuatano wa muunganisho ambao kifaa kinaweza kutumia kuunganishwa. Mfuatano huu wa muunganisho ni mahususi kwa kifaa, na una taarifa kuhusu IoT Hub, kifaa na ufunguo wa siri utakaoruhusu kifaa hiki kuunganishwa.

> 🎓 Mfuatano wa muunganisho ni neno la jumla linalomaanisha maandishi yenye maelezo ya muunganisho. Hutumika wakati wa kuunganisha kwenye IoT Hub, hifadhidata na huduma nyingine nyingi. Kwa kawaida huwa na kitambulisho cha huduma, kama vile URL, na taarifa za usalama, kama vile ufunguo wa siri. Taarifa hizi hupitishwa kwa SDK ili kuunganisha kwenye huduma.

> ⚠️ Mifuatano ya muunganisho inapaswa kulindwa! Usalama utaelezwa kwa undani zaidi katika somo lijalo.

### Kazi - sajili kifaa chako cha IoT

Kifaa cha IoT kinaweza kusajiliwa kwenye IoT Hub yako kwa kutumia Azure CLI.

1. Tekeleza amri ifuatayo ili kusajili kifaa:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Kifaa chako cha IoT kinapounganishwa kwenye IoT Hub yako kwa kutumia SDK, kinahitaji kutumia mfuatano wa muunganisho wenye URL ya kitovu pamoja na ufunguo wa siri. Tekeleza amri ifuatayo ili kupata mfuatano wa muunganisho:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

1. Hifadhi mfuatano wa muunganisho unaoonyeshwa kwenye matokeo, kwa kuwa utauhitaji baadaye.

### Kazi - unganisha kifaa chako cha IoT kwenye wingu

Fuata mwongozo unaofaa ili kuunganisha kifaa chako cha IoT kwenye wingu:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Kompyuta ya bodi moja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-connect-hub.md)

### Kazi - fuatilia matukio

Kwa sasa, hutakuwa ukisasisha msimbo wa seva yako. Badala yake unaweza kutumia Azure CLI kufuatilia matukio kutoka kwenye kifaa chako cha IoT.

1. Hakikisha kifaa chako cha IoT kinafanya kazi na kinatuma thamani za telemetry ya unyevunyevu wa udongo

1. Tekeleza amri ifuatayo katika kidokezo cha amri au terminal yako ili kufuatilia ujumbe unaotumwa kwenye IoT Hub yako:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Yaliyomo kwenye `payload` yatafanana na ujumbe uliotumwa na kifaa chako cha IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Ujumbe huu huongezewa kiotomatiki sifa kadhaa, kama vile muhuri wa muda wa kutumwa kwake. Hizi hujulikana kama *maelezo ya ziada*. Ili kuona maelezo yote ya ziada ya ujumbe, tumia amri ifuatayo:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Thamani za muda katika maelezo ya ziada ni katika mfumo wa [muda wa UNIX](https://wikipedia.org/wiki/Unix_time), unaowakilisha idadi ya sekunde tangu usiku wa manane tarehe 1<sup>ya</sup> Januari 1970.

    Exit the event monitor when you are done.

### Kazi - dhibiti kifaa chako cha IoT

Unaweza pia kutumia Azure CLI kuita mbinu za moja kwa moja kwenye kifaa chako cha IoT.

1. Tekeleza amri ifuatayo katika kidokezo cha amri au terminal yako ili kuita mbinu ya `relay_on` kwenye kifaa cha IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Rudia hatua iliyo hapo juu, lakini weka `--method-name` kuwa `relay_off`. Utaona relay ikizimika na matokeo yanayolingana yakionyeshwa na kifaa cha IoT.

---

## 🚀 Changamoto

Toleo lisilolipishwa la IoT Hub huruhusu ujumbe 8,000 kwa siku. Msimbo ulioandika hutuma ujumbe wa telemetry kila baada ya sekunde 10. Ujumbe mmoja kila baada ya sekunde 10 ni jumbe ngapi kwa siku?

Fikiria ni mara ngapi vipimo vya unyevunyevu wa udongo vinapaswa kutumwa. Unawezaje kubadilisha msimbo wako ili usizidi kiwango cha toleo lisilolipishwa na ukague mara nyingi inavyohitajika, lakini si mara nyingi kupita kiasi? Vipi ikiwa ungetaka kuongeza kifaa cha pili?

## Jaribio baada ya somo

[Jaribio baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Mapitio na kujisomea

SDK ya IoT Hub ni programu huria kwa Arduino na Python. Katika hazina za msimbo kwenye GitHub, kuna mifano kadhaa inayoonyesha jinsi ya kutumia vipengele mbalimbali vya IoT Hub.

* Ikiwa unatumia Wio Terminal, angalia [mifano ya Arduino kwenye GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Ikiwa unatumia Raspberry Pi au kifaa pepe, angalia [mifano ya Python kwenye GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Kazi ya nyumbani

[Jifunze kuhusu huduma za wingu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->