# Ilipat ang iyong halaman sa cloud

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para sa mas malaking bersyon.

Itinuro ang araling ito bilang bahagi ng [serye ng IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) mula sa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Ikonekta ang iyong device sa cloud gamit ang Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Panimula

Sa nakaraang aralin, natutuhan mo kung paano ikonekta ang iyong halaman sa isang MQTT broker at kontrolin ang isang relay mula sa code ng server na lokal na tumatakbo. Ito ang pangunahing bahagi ng uri ng awtomatikong sistema ng pagdidilig na nakakonekta sa internet na ginagamit para sa mga indibidwal na halaman sa bahay hanggang sa mga komersyal na sakahan.

Nakipag-ugnayan ang IoT device sa isang pampublikong MQTT broker upang maipakita ang mga prinsipyo, pero hindi ito ang pinakamaaasahan o pinakaligtas na paraan. Sa araling ito, matututuhan mo ang tungkol sa cloud at sa mga kakayahan ng IoT na iniaalok ng mga pampublikong serbisyo ng cloud. Matututuhan mo rin kung paano ilipat ang iyong halaman mula sa pampublikong MQTT broker papunta sa isa sa mga serbisyong ito ng cloud.

Tatalakayin natin sa araling ito ang:

* [Ano ang cloud?](#what-is-the-cloud)
* [Gumawa ng subscription sa cloud](#create-a-cloud-subscription)
* [Mga serbisyo ng IoT sa cloud](#cloud-iot-services)
* [Gumawa ng serbisyo ng IoT sa cloud](#create-an-iot-service-in-the-cloud)
* [Makipag-ugnayan sa IoT Hub](#communicate-with-iot-hub)
* [Ikonekta ang iyong device sa serbisyo ng IoT](#connect-your-device-to-the-iot-service)

## Ano ang cloud?

Bago pa nagkaroon ng cloud, kapag nais ng isang kompanya na magbigay ng mga serbisyo sa mga empleyado nito (gaya ng mga database o imbakan ng file), o sa publiko (gaya ng mga website), magtatayo at magpapatakbo ito ng data center. Maaari itong mula sa isang silid na may iilang computer hanggang sa isang gusaling maraming computer. Pangangasiwaan ng kompanya ang lahat ng bagay, kabilang ang:

* Pagbili ng mga computer
* Pagpapanatili ng hardware
* Kuryente at pagpapalamig
* Networking
* Seguridad, kabilang ang pag-secure sa gusali at sa software sa mga computer
* Pag-install at pag-update ng software

Maaaring napakamahal nito, mangailangan ng mga empleyadong may sari-saring kasanayan, at napakabagal baguhin kapag kinakailangan. Halimbawa, kung kailangang maghanda ng isang online na tindahan para sa mataong panahon ng kapaskuhan, kailangan nitong magplano nang ilang buwan bago bumili ng karagdagang hardware, mag-configure nito, mag-install nito at mag-install ng software para patakbuhin ang proseso ng pagbebenta. Pagkatapos ng kapaskuhan, kapag bumaba na muli ang benta, maiiwan dito ang mga computer na binayaran na nito ngunit hindi ginagamit hanggang sa susunod na mataong panahon.

✅ Sa palagay mo, makakatulong ba ito sa mga kompanya na kumilos nang mabilis? Kung biglang sumikat ang isang online na tindahan ng damit dahil nakita ang isang kilalang tao na suot ang mga damit nito, madaragdagan kaya nila nang sapat na mabilis ang kanilang kapasidad sa pag-compute para mapangasiwaan ang biglaang pagdami ng mga order?

### Computer ng iba

Madalas birong tawagin ang cloud na “computer ng iba.” Simple lang ang paunang ideya—sa halip na bumili ng mga computer, umupa ka ng computer ng iba. Malalaking data center ang pangangasiwaan ng ibang tao, isang provider ng cloud computing. Sila ang mananagot sa pagbili at pag-install ng hardware, pangangasiwa ng kuryente at pagpapalamig, networking, seguridad ng gusali, mga update sa hardware at software—lahat ng bagay. Bilang customer, uupahan mo ang mga computer na kailangan mo, uupa ng mas marami kapag tumaas ang pangangailangan, at babawasan naman ang bilang ng uupahan mo kapag bumaba ito. Matatagpuan sa buong mundo ang mga data center na ito ng cloud.

![Isang data center ng Microsoft cloud](../../../../../translated_images/tl/azure-region-existing.73f704604f2aa6cb.webp)
![Planong pagpapalawak ng isang data center ng Microsoft cloud](../../../../../translated_images/tl/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Maaaring umabot sa ilang kilometro kuwadrado ang laki ng mga data center na ito. Kinunan ang mga larawan sa itaas ilang taon na ang nakalipas sa isang data center ng Microsoft cloud, at ipinapakita ng mga ito ang paunang laki nito pati ang planong pagpapalawak. Mahigit 5 kilometro kuwadrado ang lawak ng lugar na inihanda para sa pagpapalawak.

> 💁 Nangangailangan ng napakalaking dami ng kuryente ang mga data center na ito kaya may ilan sa mga ito na may sarili nang planta ng kuryente. Dahil sa laki ng mga ito at sa antas ng pamumuhunan ng mga provider ng cloud, karaniwang napakabuti ng mga ito sa kapaligiran. Mas episyente ang mga ito kaysa sa napakaraming maliliit na data center, pangunahing gumagamit ng nababagong enerhiya, at nagsisikap ang mga provider ng cloud na bawasan ang basura at paggamit ng tubig, at magtanim muli ng mga kagubatan kapalit ng mga pinutol upang magkaroon ng lugar para sa pagtatayo ng mga data center. Mababasa mo ang higit pa tungkol sa mga hakbang ng isang provider ng cloud para sa pagpapanatili ng kalikasan sa [site ng pagpapanatili ng kalikasan ng Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Magsaliksik: Magbasa tungkol sa mga pangunahing cloud gaya ng [Azure mula sa Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) o [GCP mula sa Google](https://cloud.google.com). Ilang data center ang mayroon sila, at saan-saan sa mundo matatagpuan ang mga ito?

Nakakatulong ang paggamit ng cloud na mapababa ang mga gastos ng mga kompanya at bigyang-daan silang magtuon sa mga bagay na pinakamagaling nilang gawin, habang ipinauubaya sa provider ang kadalubhasaan sa cloud computing. Hindi na kailangang umupa o bumili ng lugar para sa data center ang mga kompanya, magbayad sa iba't ibang provider para sa koneksyon at kuryente, o kumuha ng mga eksperto. Sa halip, isang buwanang bayarin na lang ang babayaran nila sa provider ng cloud para mapangasiwaan ang lahat ng ito.

Nagagamit naman ng provider ng cloud ang mga benepisyo ng maramihang produksyon para mapababa ang mga gastos—bumibili ito ng mga computer nang maramihan sa mas mababang halaga, namumuhunan sa mga tool para mabawasan ang trabahong kailangan sa pagpapanatili, at nagdidisenyo at gumagawa pa nga ng sarili nitong hardware upang mapahusay ang mga iniaalok nito sa cloud.

### Microsoft Azure

Ang Azure ang cloud para sa mga developer mula sa Microsoft, at ito ang cloud na gagamitin mo sa mga araling ito. Nagbibigay ang video sa ibaba ng maikling pangkalahatang-ideya ng Azure:

[![Video na pangkalahatang-ideya ng Azure](../../../../../translated_images/tl/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Gumawa ng subscription sa cloud

Para magamit ang mga serbisyo sa cloud, kailangan mong mag-sign up para sa isang subscription sa provider ng cloud. Para sa araling ito, mag-sign up ka para sa isang subscription sa Microsoft Azure. Kung mayroon ka nang Azure subscription, maaari mong laktawan ang gawaing ito. Tama ang mga detalye ng subscription na inilalarawan dito sa panahong isinulat ito, pero maaaring magbago ang mga ito.

> 💁 Kung ginagamit mo ang mga araling ito sa pamamagitan ng iyong paaralan, maaaring mayroon ka nang Azure subscription na magagamit. Magtanong sa iyong guro.

May dalawang magkaibang uri ng libreng Azure subscription na maaari mong i-sign up:

* **Azure for Students** - Subscription ito para sa mga estudyanteng 18 taong gulang pataas. Hindi mo kailangan ng credit card para mag-sign up, at gagamitin mo ang email address ng paaralan mo para patunayan na estudyante ka. Kapag nag-sign up ka, makakakuha ka ng US$100 na magagamit sa mga resource ng cloud, pati ng mga libreng serbisyo, kabilang ang libreng bersyon ng isang serbisyo ng IoT. May bisa ito nang 12 buwan, at maaari mo itong i-renew taun-taon habang estudyante ka pa.

* **Libreng Azure subscription** - Subscription ito para sa sinumang hindi estudyante. Kakailanganin mo ng credit card para mag-sign up sa subscription, pero hindi ka sisingilin sa card mo; gagamitin lamang ito para matiyak na totoong tao ka at hindi bot. Makakakuha ka ng $200 na kredito na magagamit sa anumang serbisyo sa unang 30 araw, pati ng mga libreng antas ng mga serbisyo ng Azure. Kapag naubos na ang kredito mo, hindi sisingilin ang card mo maliban kung lilipat ka sa subscription na pay as you go.

> 💁 Nag-aalok din ang Microsoft ng Azure for Students Starter subscription para sa mga estudyanteng wala pang 18 taong gulang, pero sa panahong isinusulat ito, hindi nito sinusuportahan ang anumang serbisyo ng IoT.

### Gawain - mag-sign up para sa libreng subscription sa cloud

Kung estudyante ka at 18 taong gulang pataas, maaari kang mag-sign up para sa Azure for Students subscription. Kakailanganin mong magpatunay gamit ang email address ng paaralan mo. Magagawa mo ito sa isa sa dalawang paraan:

* Mag-sign up para sa GitHub student developer pack sa [education.github.com/pack](https://education.github.com/pack). Nagbibigay ito sa iyo ng access sa sari-saring tool at alok, kabilang ang GitHub at Microsoft Azure. Pagkatapos mong mag-sign up para sa developer pack, maaari mo nang i-activate ang alok na Azure for Students.

* Direktang mag-sign up para sa Azure for Students account sa [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Kung hindi kinikilala ang email address ng paaralan mo, magsumite ng [isyu sa repo na ito](https://github.com/Microsoft/IoT-For-Beginners/issues) at susubukan naming idagdag ito sa listahan ng mga pinapahintulutang address para sa Azure for Students.

Kung hindi ka estudyante, o wala kang wastong email address ng paaralan, maaari kang mag-sign up para sa Azure Free subscription.

* Mag-sign up para sa Azure Free Subscription sa [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Mga serbisyo ng IoT sa cloud

Napakahusay na tool ang pampublikong pansubok na MQTT broker na ginagamit mo sa pag-aaral, pero may ilang kakulangan ito bilang tool para sa komersyal na paggamit:

* Pagiging maaasahan - libreng serbisyo ito na walang garantiya, at maaari itong ihinto anumang oras
* Seguridad - pampubliko ito, kaya maaaring makinig ang kahit sino sa telemetry mo o magpadala ng mga command para kontrolin ang hardware mo
* Pagganap - ilang pansubok na mensahe lang ang idinisenyo nitong pangasiwaan, kaya hindi nito kakayanin ang pagpapadala ng napakaraming mensahe
* Pagtukoy - walang paraan para malaman kung aling mga device ang nakakonekta

Nilulutas ng mga serbisyo ng IoT sa cloud ang mga problemang ito. Pinananatili ang mga ito ng malalaking provider ng cloud na malaki ang pamumuhunan sa pagiging maaasahan at handang umayos ng anumang problemang maaaring lumitaw. Nakapaloob na sa mga ito ang seguridad para pigilan ang mga hacker na basahin ang data mo o magpadala ng mga mapanlinlang na command. Mataas din ang pagganap ng mga ito at kaya nilang pangasiwaan ang maraming milyong mensahe araw-araw, habang ginagamit ang mga kakayahan ng cloud na palakihin ang kapasidad kung kinakailangan.

> 💁 Bagama't may buwanang bayad ang mga benepisyong ito, nag-aalok ang karamihan sa mga provider ng cloud ng libreng bersyon ng kanilang serbisyo ng IoT na may takdang bilang ng mga mensaheng maipapadala bawat araw o ng mga device na maaaring kumonekta. Karaniwang sapat na ang libreng bersyong ito para matutuhan ng isang developer ang tungkol sa serbisyo. Gagamit ka ng libreng bersyon sa araling ito.

Kumokonekta ang mga IoT device sa isang serbisyo ng cloud gamit ang SDK ng device (isang library na nagbibigay ng code para magamit ang mga feature ng serbisyo), o direkta sa pamamagitan ng protocol ng komunikasyon gaya ng MQTT o HTTP. Karaniwang pinakamadaling gamitin ang SDK ng device dahil pinangangasiwaan nito ang lahat para sa iyo, gaya ng pagtukoy kung aling mga paksa ang ipo-post o susubaybayan, at kung paano pangangasiwaan ang seguridad.

![Kumokonekta ang mga device sa isang serbisyo gamit ang SDK ng device. Kumokonekta rin sa serbisyo ang code ng server sa pamamagitan ng SDK](../../../../../translated_images/tl/iot-service-connectivity.7e873847921a5d6f.webp)

Pagkatapos, nakikipag-ugnayan ang iyong device sa iba pang bahagi ng application mo sa pamamagitan ng serbisyong ito—katulad ng pagpapadala mo ng telemetry at pagtanggap ng mga command sa pamamagitan ng MQTT. Karaniwang gumagamit ito ng SDK ng serbisyo o katulad na library. Nagmumula sa iyong device ang mga mensahe papunta sa serbisyo, kung saan mababasa ng iba pang bahagi ng application mo ang mga ito; maaari ring magpadala ng mga mensahe pabalik sa iyong device.

![Hindi makakakonekta sa serbisyo ng IoT ang mga device na walang wastong sikretong key](../../../../../translated_images/tl/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Nagpapatupad ng seguridad ang mga serbisyong ito sa pamamagitan ng pagtukoy sa lahat ng device na maaaring kumonekta at magpadala ng data. Ginagawa ito sa pamamagitan ng paunang pagpaparehistro ng mga device sa serbisyo, o pagbibigay sa mga ito ng mga sikretong key o certificate na magagamit nila para magparehistro sa serbisyo sa unang pagkonekta nila. Hindi makakakonekta ang mga hindi kilalang device; kung susubukan nila, tatanggihan ng serbisyo ang koneksyon at babalewalain ang mga mensaheng ipinadala ng mga ito.

✅ Magsaliksik: Ano ang panganib ng pagkakaroon ng bukas na serbisyo ng IoT kung saan maaaring kumonekta ang anumang device o code? Makakahanap ka ba ng mga partikular na halimbawa ng mga hacker na nagsamantala rito?

Maaaring kumonekta sa serbisyo ng IoT ang iba pang bahagi ng application mo, alamin ang lahat ng nakakonekta o nakarehistrong device, at direktang makipag-ugnayan sa mga ito nang maramihan o paisa-isa.

> 💁 Nagpapatupad din ang mga serbisyo ng IoT ng iba pang kakayahan, at may mga karagdagang serbisyo at application ang mga provider ng cloud na maaaring ikonekta sa serbisyo. Halimbawa, kung gusto mong mag-imbak sa isang database ng lahat ng mensahe ng telemetry na ipinadala ng lahat ng device, ilang pag-click lang sa tool ng configuration ng provider ng cloud ang karaniwang kailangan para ikonekta ang serbisyo sa database at ipadala rito ang data.

## Gumawa ng serbisyo ng IoT sa cloud

Ngayong mayroon ka nang Azure subscription, maaari ka nang mag-sign up para sa isang serbisyo ng IoT. Azure IoT Hub ang tawag sa serbisyo ng IoT ng Microsoft.

![Logo ng Azure IoT Hub](../../../../../translated_images/tl/azure-iot-hub-logo.28a19de76d0a1932.webp)

Nagbibigay ang video sa ibaba ng maikling pangkalahatang-ideya ng Azure IoT Hub:

[![Video na pangkalahatang-ideya ng Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 I-click ang larawan sa itaas para manood ng video

✅ Maglaan ng sandali para magsaliksik at basahin ang pangkalahatang-ideya ng IoT Hub sa [dokumentasyon ng Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Maaaring i-configure ang mga serbisyo ng cloud na makukuha sa Azure sa pamamagitan ng web-based na portal o command-line interface (CLI). Gagamitin mo ang CLI para sa gawaing ito.

### Gawain - i-install ang Azure CLI

Para magamit ang Azure CLI, kailangan muna itong i-install sa PC o Mac mo.

1. Sundin ang mga tagubilin sa [dokumentasyon ng Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) para i-install ang CLI.

1. Sinusuportahan ng Azure CLI ang ilang extension na nagdaragdag ng mga kakayahan para mapangasiwaan ang sari-saring serbisyo ng Azure. I-install ang IoT extension sa pamamagitan ng pagpapatakbo ng sumusunod na command mula sa command line o terminal mo:

    ```sh
    az extension add --name azure-iot
    ```

1. Mula sa command line o terminal mo, patakbuhin ang sumusunod na command para mag-log in sa Azure subscription mo gamit ang Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Kung marami kang Azure subscription, gaya ng ibinigay ng paaralan at sarili mong Azure for Students subscription, kakailanganin mong piliin kung alin ang gusto mong gamitin. Patakbuhin ang sumusunod na command para ilista ang lahat ng subscription na may access ka:

    ```sh
    az account list --output table
    ```

    Sa output, makikita mo ang pangalan ng bawat subscription kasama ang `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Para piliin ang subscription na gusto mong gamitin, gamitin ang sumusunod na command:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Palitan ang `<SubscriptionId>` ng Id ng subscription na gusto mong gamitin. Pagkatapos patakbuhin ang command na ito, patakbuhin ulit ang command para ilista ang iyong mga account. Makikita mong ang `IsDefault` column ay mamarkahan bilang `True` para sa subscription na itinakda mo.

### Gawain - gumawa ng resource group

Ang mga serbisyo ng Azure, gaya ng mga IoT Hub instance, virtual machine, database, o AI service, ay tinatawag na **resource**. Dapat nasa loob ng isang **Resource Group**, ang bawat resource; isa itong lohikal na pagpapangkat ng isa o higit pang resource.

> 💁 Kapag gumagamit ka ng mga resource group, maaari mong pamahalaan ang maraming serbisyo nang sabay-sabay. Halimbawa, kapag natapos mo na ang lahat ng aralin para sa proyektong ito, maaari mong tanggalin ang resource group at awtomatikong matatanggal ang lahat ng resource sa loob nito.

1. Maraming Azure data center sa buong mundo na hinati-hati sa mga rehiyon. Kapag gumawa ka ng Azure resource o resource group, kailangan mong tukuyin kung saan mo ito gustong gawin. Patakbuhin ang sumusunod na command para kunin ang listahan ng mga lokasyon:

    ```sh
    az account list-locations --output table
    ```

    Makakakita ka ng listahan ng mga lokasyon. Mahaba ang listahang ito.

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

    Itala ang value mula sa `Name` column ng rehiyong pinakamalapit sa iyo. Makikita mo ang mga rehiyon sa isang mapa sa [pahina ng mga heograpiya ng Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Patakbuhin ang sumusunod na command para gumawa ng resource group na pinangalanang `soil-moisture-sensor`. Dapat natatangi sa loob ng iyong subscription ang mga pangalan ng resource group.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Palitan ang `<location>` ng lokasyong pinili mo sa naunang hakbang.

### Gawain - gumawa ng IoT Hub

Maaari ka na ngayong gumawa ng IoT Hub resource sa iyong resource group.

1. Gamitin ang sumusunod na command para gawin ang iyong IoT Hub resource:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalan para sa iyong hub. Dapat natatangi sa buong mundo ang pangalang ito—ibig sabihin, walang ibang IoT Hub na ginawa ng sinuman ang maaaring magkaroon ng kaparehong pangalan. Ginagamit ang pangalang ito sa isang URL na tumuturo sa hub, kaya dapat itong natatangi. Gumamit ng gaya ng `soil-moisture-sensor-` at magdagdag ng natatanging identifier sa dulo, gaya ng ilang random na salita o pangalan mo.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Gagawin ang IoT Hub. Maaaring umabot nang isang minuto o higit pa bago ito matapos.

## Makipag-ugnayan sa IoT Hub

Sa naunang aralin, gumamit ka ng MQTT at nagpadala ng mga mensahe pabalik-balik sa magkakaibang topic, na may kanya-kanyang layunin. Sa halip na magpadala ng mga mensahe sa magkakaibang topic, may ilang itinakdang paraan ang IoT Hub para makipag-ugnayan ang device sa Hub, o ang Hub sa device.

> 💁 Sa likod ng mga eksena, maaaring gumamit ng MQTT, HTTPS o AMQP ang komunikasyong ito sa pagitan ng IoT Hub at ng iyong device.

* Mula device papunta sa cloud (D2C) mga mensahe - mga mensaheng ipinapadala mula sa device papunta sa IoT Hub, gaya ng telemetry. Maaari itong basahin mula sa IoT Hub ng code ng iyong application.

    > 🎓 Sa likod ng mga eksena, gumagamit ang IoT Hub ng serbisyo ng Azure na tinatawag na [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Kapag nagsusulat ka ng code para magbasa ng mga mensaheng ipinadala sa hub, madalas na tinatawag na mga event ang mga ito.

* Mula cloud papunta sa device (C2D) mga mensahe - mga mensaheng ipinapadala mula sa code ng application, sa pamamagitan ng IoT Hub, papunta sa IoT device

* Mga kahilingan sa direct method - mga mensaheng ipinapadala mula sa code ng application, sa pamamagitan ng IoT Hub, papunta sa IoT device para hilinging gumawa ng isang bagay ang device, gaya ng pagkontrol sa actuator. Nangangailangan ng tugon ang mga mensaheng ito para malaman ng code ng iyong application kung matagumpay na naproseso ang mga ito.

* Mga device twin - mga JSON na dokumentong pinananatiling naka-synchronize sa pagitan ng device at IoT Hub, at ginagamit para mag-imbak ng mga setting o iba pang property na iniulat ng device o dapat itakda sa device (na tinatawag na desired) ng IoT Hub.

Maaaring mag-imbak ang IoT Hub ng mga mensahe at kahilingan sa direct method sa loob ng panahong maaaring i-configure (na isang araw bilang default), kaya kung mawalan ng koneksyon ang device o code ng application, makukuha pa rin nito ang mga mensaheng ipinadala habang offline ito pagkakakonekta nitong muli. Permanenteng iniingatan ang mga device twin sa IoT Hub, kaya anumang oras ay maaari muling kumonekta ang device at kunin ang pinakabagong device twin.

✅ Magsaliksik: Magbasa pa tungkol sa mga uri ng mensaheng ito sa [gabay sa mga komunikasyong mula device papunta sa cloud](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), at sa [gabay sa mga komunikasyong mula cloud papunta sa device](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) sa dokumentasyon ng IoT Hub.

## Ikonekta ang iyong device sa serbisyo ng IoT

Kapag nagawa na ang hub, makakakonekta rito ang iyong IoT device. Mga nakarehistrong device lang ang maaaring kumonekta sa isang serbisyo, kaya kailangan mo munang irehistro ang iyong device. Kapag nagparehistro ka, makakakuha ka ng connection string na magagamit ng device para kumonekta. Para lang sa partikular na device ang connection string na ito, at naglalaman ito ng impormasyon tungkol sa IoT Hub, sa device, at ng lihim na key na magbibigay-daan sa device na ito na kumonekta.

> 🎓 Pangkalahatang tawag ang connection string sa isang piraso ng text na naglalaman ng mga detalye ng koneksyon. Ginagamit ito kapag kumokonekta sa mga IoT Hub, database at marami pang ibang serbisyo. Karaniwang naglalaman ang mga ito ng identifier ng serbisyo, gaya ng URL, at impormasyon sa seguridad, gaya ng lihim na key. Ipinapasa ang mga ito sa mga SDK para kumonekta sa serbisyo.

> ⚠️ Dapat panatilihing ligtas ang mga connection string! Tatalakayin nang mas detalyado ang seguridad sa susunod na aralin.

### Gawain - irehistro ang iyong IoT device

Maaaring irehistro ang IoT device sa iyong IoT Hub gamit ang Azure CLI.

1. Patakbuhin ang sumusunod na command para magrehistro ng device:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Kapag kumonekta ang iyong IoT device sa IoT Hub gamit ang SDK, kailangan nitong gumamit ng connection string na naglalaman ng URL ng hub at isang lihim na key. Patakbuhin ang sumusunod na command para kunin ang connection string:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

1. Itago ang connection string na ipinapakita sa output dahil kakailanganin mo ito mamaya.

### Gawain - ikonekta ang iyong IoT device sa cloud

Sundin ang naaangkop na gabay para ikonekta ang iyong IoT device sa cloud:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Single-board computer - Raspberry Pi/Virtual na IoT device](single-board-computer-connect-hub.md)

### Gawain - subaybayan ang mga event

Sa ngayon, hindi mo ia-update ang code ng iyong server. Sa halip, maaari mong gamitin ang Azure CLI para subaybayan ang mga event mula sa iyong IoT device.

1. Tiyaking tumatakbo ang iyong IoT device at nagpapadala ito ng mga value ng telemetry ng kahalumigmigan ng lupa

1. Patakbuhin ang sumusunod na command sa command prompt o terminal mo para subaybayan ang mga mensaheng ipinadala sa iyong IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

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

    Tutugma ang nilalaman ng `payload` sa mensaheng ipinadala ng iyong IoT device.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Awtomatikong ikinakabit sa mga mensaheng ito ang ilang property, gaya ng timestamp kung kailan ipinadala ang mga ito. Tinatawag na *mga annotation*. ang mga ito. Para makita ang lahat ng annotation ng mensahe, gamitin ang sumusunod na command:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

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

    Nasa [UNIX time](https://wikipedia.org/wiki/Unix_time)ang mga value ng oras sa mga annotation; kinakatawan ng mga ito ang bilang ng segundo mula hatinggabi noong ika-1 ng<sup>ika</sup> Enero 1970.

    Exit the event monitor when you are done.

### Gawain - kontrolin ang iyong IoT device

Maaari mo ring gamitin ang Azure CLI para tumawag ng mga direct method sa iyong IoT device.

1. Patakbuhin ang sumusunod na command sa command prompt o terminal mo para tawagin ang `relay_on` method sa IoT device:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Ulitin ang naunang hakbang, pero itakda ang `--method-name` sa `relay_off`. Makikita mong mamamatay ang relay at lalabas ang katumbas na output mula sa IoT device.

---

## 🚀 Hamon

Pinapayagan ng libreng tier ng IoT Hub ang 8,000 mensahe sa isang araw. Nagpapadala ng mga mensahe ng telemetry kada 10 segundo ang isinulat mong code. Ilang mensahe sa isang araw ang katumbas ng pagpapadala ng isang mensahe kada 10 segundo?

Pag-isipan kung gaano kadalas dapat ipadala ang mga sukat ng kahalumigmigan ng lupa. Paano mo mababago ang code mo para manatili sa libreng tier at makapagsuri nang kasingdalas ng kailangan pero hindi sobra-sobra? Paano kung gusto mong magdagdag ng pangalawang device?

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Pagbabalik-aral at sariling pag-aaral

Open source ang IoT Hub SDK para sa Arduino at Python. Sa mga code repository sa GitHub, may ilang sample na nagpapakita kung paano gamitin ang iba't ibang feature ng IoT Hub.

* Kung gumagamit ka ng Wio Terminal, tingnan ang [mga Arduino sample sa GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Kung gumagamit ka ng Raspberry Pi o virtual na device, tingnan ang [mga Python sample sa GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Takdang-aralin

[Matuto tungkol sa mga serbisyo sa cloud](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->