# Покрените детектор воћа на ивичном уређају

![Илустровани преглед ове лекције](../../../../../translated_images/sr/lesson-17.bc333c3c35ba8e42.webp)

> Илустрацију је нацртала [Nitya Narasimhan](https://github.com/nitya). Кликните на слику за већу верзију.

Овај видео даје преглед покретања класификатора слика на IoT уређајима, што је тема ове лекције.

[![Custom Vision AI на Azure IoT Edge-у](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Квиз пре предавања

[Квиз пре предавања](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Увод

У претходној лекцији сте помоћу класификатора слика класификовали зрело и незрело воће, тако што сте слали слику коју је снимила камера на вашем IoT уређају преко интернета у услугу у облаку. Ови позиви трају, коштају и, у зависности од врсте сликовних података које користите, могу имати последице по приватност.

У овој лекцији ћете научити како да покрећете моделе машинског учења (ML) на ивичним уређајима — IoT уређајима који раде на вашој мрежи уместо у облаку. Научићете које су предности и мане ивичног рачунарства у односу на рачунарство у облаку, како да примените AI модел на ивичном уређају и како да му приступите са свог IoT уређаја.

У овој лекцији обрадићемо:

* [Ивично рачунарство](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Регистровање IoT Edge уређаја](#register-an-iot-edge-device)
* [Подешавање IoT Edge уређаја](#set-up-an-iot-edge-device)
* [Извоз модела](#export-your-model)
* [Припрема контејнера за примену](#prepare-your-container-for-deployment)
* [Примена контејнера](#deploy-your-container)
* [Коришћење IoT Edge уређаја](#use-your-iot-edge-device)

## Ивично рачунарство

Ивично рачунарство подразумева да рачунари обрађују IoT податке што је могуће ближе месту на ком се подаци генеришу. Уместо да се та обрада одвија у облаку, она се премешта на ивицу облака — вашу интерну мрежу.

![Дијаграм архитектуре који приказује интернет услуге у облаку и IoT уређаје на локалној мрежи](../../../../../translated_images/sr/cloud-without-edge.b4da641f6022c95e.webp)

У досадашњим лекцијама уређаји су прикупљали податке и слали их у облак ради анализе, покретања безсерверских функција или AI модела у облаку.

![Дијаграм архитектуре који приказује IoT уређаје на локалној мрежи повезане са ивичним уређајима, који су затим повезани са облаком](../../../../../translated_images/sr/cloud-with-edge.1e26462c62c126fe.webp)

Ивично рачунарство подразумева премештање неких услуга из облака на рачунаре који раде на истој мрежи као и IoT уређаји, а који комуницирају са облаком само ако је то потребно. На пример, можете да покрећете AI моделе на ивичним уређајима ради анализе зрелости воћа, а да у облак шаљете само аналитичке податке, као што је број зрелих у односу на незреле комаде воћа.

✅ Размислите о IoT апликацијама које сте до сада направили. Који њихови делови би могли да се преместе на ивични уређај?

### Предности

Предности ивичног рачунарства су:

1. **Брзина** — ивично рачунарство је идеално за податке осетљиве на време, јер се радње обављају на истој мрежи као и уређај, уместо да се захтеви шаљу преко интернета. То омогућава веће брзине јер интерне мреже могу да раде знатно брже од интернет веза, а подаци прелазе много краћу удаљеност.

    > 💁 Иако се за интернет везе користе оптички каблови, који омогућавају пренос података брзином светлости, подацима може бити потребно време да стигну до добављача услуга у облаку широм света. На пример, ако шаљете податке из Европе до услуга у облаку у САД, потребно је најмање 28 ms да подаци пређу Атлантик оптичким каблом. У то није урачунато време потребно да подаци стигну до трансатлантског кабла, да се претворе из електричних у светлосне сигнале и поново назад на другој страни, а затим да од оптичког кабла стигну до добављача услуга у облаку.

    Ивично рачунарство такође захтева мање мрежног саобраћаја, чиме се смањује ризик да вам се пренос података успори због загушења ограниченог пропусног опсега интернет везе.

1. **Приступ на удаљеним локацијама** — ивично рачунарство функционише и када имате ограничену или никакву повезаност, или када је повезаност прескупа за стално коришћење. На пример, при раду у хуманитарним подручјима погођеним катастрофама, где је инфраструктура ограничена, или у земљама у развоју.

1. **Нижи трошкови** — прикупљање, складиштење и анализирање података и покретање радњи на ивичном уређају смањује коришћење услуга у облаку, што може да смањи укупне трошкове ваше IoT апликације. Недавно је порастао број уређаја намењених ивичном рачунарству, као што су AI акцелераторске плоче попут [Jetson Nano компаније NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), које могу да покрећу AI оптерећења помоћу хардвера заснованог на GPU-у на уређајима који коштају мање од 100 америчких долара.$100.

1. **Приватност и безбедност** — код ивичног рачунарства подаци остају на вашој мрежи и не отпремају се у облак. То је често пожељно за осетљиве податке и податке који омогућавају личну идентификацију, посебно зато што податке није потребно чувати након анализе, чиме се знатно смањује ризик од цурења података. Примери укључују медицинске податке и снимке безбедносних камера.

1. **Рад са небезбедним уређајима** — ако имате уређаје са познатим безбедносним пропустима које не желите да повежете директно са својом мрежом или интернетом, можете да их повежете на засебну мрежу са IoT Edge гејтвејем. Тај ивични уређај затим може да се повеже и са вашом широм мрежом или интернетом и да управља протоком података у оба смера.

1. **Подршка за некомпатибилне уређаје** — ако имате уређаје који не могу да се повежу са IoT Hub-ом, на пример уређаје који могу да се повезују само преко HTTP везе или уређаје који се повезују искључиво преко Bluetooth-а, можете да користите IoT Edge уређај као гејтвеј који прослеђује поруке у IoT Hub.

✅ Истражите: Које би још предности могло да има ивично рачунарство?

### Недостаци

Ивично рачунарство има и недостатке, због којих би облак могао да буде бољи избор:

1. **Обим и флексибилност** — рачунарство у облаку може у реалном времену да се прилагоди потребама мреже и података додавањем или смањивањем броја сервера и других ресурса. За додавање ивичних рачунара потребно је ручно додати још уређаја.

1. **Поузданост и отпорност** — рачунарство у облаку обезбеђује више сервера, често на више локација, ради редундантности и опоравка од катастрофе. Постизање истог нивоа редундантности на ивичним уређајима захтева велика улагања и много посла око конфигурисања.

1. **Одржавање** — добављачи услуга у облаку обављају одржавање система и ажурирања.

✅ Истражите: Које би још недостатке могло да има ивично рачунарство?

Недостаци су заправо супротни предностима коришћења облака — те уређаје морате сами да направите и одржавате, уместо да се ослоните на стручност и обим пословања добављача услуга у облаку.

Неки ризици су ублажени самом природом ивичног рачунарства. На пример, ако ивични уређај у фабрици прикупља податке са машина, не морате да размишљате о неким сценаријима опоравка од катастрофе. Ако фабрика остане без струје, не треба вам резервни ивични уређај, јер ни машине које генеришу податке које тај уређај обрађује неће имати струју.

За IoT системе често ће вам бити потребна комбинација рачунарства у облаку и ивичног рачунарства, при чему се свака услуга користи у складу са потребама система, његових корисника и оних који га одржавају.

## Azure IoT Edge

![Лого услуге Azure IoT Edge](../../../../../translated_images/sr/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge је услуга која вам може помоћи да преместите радна оптерећења из облака на ивичне уређаје. Подесите уређај као ивични уређај, а затим из облака на њега примените код. Тако можете да комбинујете могућности облака и ивичних уређаја.

> 🎓 *Радна оптерећења* је израз за било коју услугу која обавља неку врсту посла, као што су AI модели, апликације или безсерверске функције.

На пример, можете да обучите класификатор слика у облаку, а затим да га из облака примените на ивични уређај. Ваш IoT уређај затим шаље слике ивичном уређају ради класификације, уместо да их шаље преко интернета. Ако треба да примените нову верзију модела, можете да га обучите у облаку и помоћу IoT Edge-а ажурирате модел на ивичном уређају новом верзијом.

> 🎓 Софтвер који се примењује на IoT Edge назива се *модули*. IoT Edge подразумевано покреће модуле који комуницирају са IoT Hub-ом, као што су `edgeAgent` и `edgeHub` модули. Када примените класификатор слика, он се примењује као додатни модул.

IoT Edge је уграђен у IoT Hub, па ивичним уређајима можете да управљате помоћу исте услуге коју користите за управљање IoT уређајима, уз исти ниво безбедности.

IoT Edge покреће код из *контејнера* — самосталних апликација које се покрећу изоловано од осталих апликација на рачунару. Када покренете контејнер, он се понаша као засебан рачунар унутар вашег рачунара, са сопственим софтвером, услугама и апликацијама. Контејнери најчешће не могу да приступе ничему на вашем рачунару, осим ако не одлучите да са контејнером делите, на пример, фасциклу. Контејнер затим излаже услуге преко отвореног порта, на који можете да се повежете или да га изложите својој мрежи.

![Веб захтев преусмерен на контејнер](../../../../../translated_images/sr/container-web-browser.4ee81dd4f0d8838c.webp)

На пример, можете имати контејнер са веб-сајтом који ради на порту 80, подразумеваном HTTP порту, а затим га изложити са свог рачунара, такође на порту 80.

✅ Истражите: Прочитајте о контејнерима и услугама као што су Docker или Moby.

Помоћу Custom Vision-а можете да преузмете класификаторе слика и примените их као контејнере, било директним покретањем на уређају или применом преко IoT Edge-а. Када се покрећу у контејнеру, може им се приступити помоћу истог REST API-ја као и верзији у облаку, али тако да крајња тачка упућује на ивични уређај на ком се контејнер покреће.

## Регистровање IoT Edge уређаја

Да бисте користили IoT Edge уређај, потребно је да га региструјете у IoT Hub-у.

### Задатак — регистровање IoT Edge уређаја

1. Направите IoT Hub у групи ресурса `fruit-quality-detector` Дајте му јединствено име засновано на `fruit-quality-detector`.

1. Региструјте IoT Edge уређај под називом `fruit-quality-detector-edge` у свом IoT Hub-у. Команда за то је слична команди за регистрацију уређаја који није ивични, с тим што прослеђујете заставицу `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Замените `<hub_name>` називом свог IoT Hub-а.

1. Преузмите стринг везе за уређај помоћу следеће команде:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Замените `<hub_name>` називом свог IoT Hub-а.

    Take a copy of the connection string that is shown in the output.

## Подешавање IoT Edge уређаја

Када направите регистрацију ивичног уређаја у свом IoT Hub-у, можете да подесите ивични уређај.

### Задатак — инсталирање и покретање IoT Edge Runtime-а

**IoT Edge Runtime покреће само Linux контејнере.** Може да се покреће на Linux-у или на Windows-у помоћу Linux виртуелних машина.

* Ако као IoT уређај користите Raspberry Pi, он покреће подржану верзију Linux-а и може да угости IoT Edge Runtime. Пратите водич [Инсталирање Azure IoT Edge-а за Linux у Microsoft документацији](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) да бисте инсталирали IoT Edge и подесили стринг везе.

    > 💁 Имајте на уму да је Raspberry Pi OS варијанта Debian Linux-а.

* Ако не користите Raspberry Pi, али имате Linux рачунар, на њему можете да покренете IoT Edge Runtime. Пратите водич [Инсталирање Azure IoT Edge-а за Linux у Microsoft документацији](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) да бисте инсталирали IoT Edge и подесили стринг везе.

* Ако користите Windows, можете да инсталирате IoT Edge Runtime у Linux виртуелну машину пратећи одељак [Инсталирање и покретање IoT Edge Runtime-а у водичу за брзи почетак „Примена првог IoT Edge модула на Windows уређај“ у Microsoft документацији](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Можете да станете када стигнете до одељка *Примена модула* .

* Ако користите macOS, можете да направите виртуелну машину (VM) у облаку коју ћете користити као IoT Edge уређај. То су рачунари које можете да направите у облаку и којима можете да приступите преко интернета. Можете да направите Linux VM на којој је инсталиран IoT Edge. Пратите водич [за прављење виртуелне машине на којој ради IoT Edge](vm-iotedge.md) за упутства о томе како то да урадите.

## Извоз модела

Да бисте покренули класификатор на ивичном уређају, потребно је да га извезете из Custom Vision-а. Custom Vision може да генерише две врсте модела — стандардне и компактне. Компактни модели користе различите технике за смањивање величине модела, тако да буде довољно мали за преузимање и примену на IoT уређајима.

Када сте направили класификатор слика, користили сте домен *Food* , односно верзију модела оптимизовану за обучавање на сликама хране. У Custom Vision-у можете да промените домен пројекта и да на основу својих података за обучавање обучите нови модел са новим доменом. Сви домени које подржава Custom Vision доступни су у стандардној и компактној верзији.

### Задатак — обучите модел помоћу домена Food (compact) domain

1. Отворите портал Custom Vision на адреси [CustomVision.ai](https://customvision.ai) и пријавите се ако већ нисте пријављени. Затим отворите свој `fruit-quality-detector` пројекат.

1. Изаберите дугме **Settings** (Подешавања) (икону ⚙)

1. На листи *Domains* изаберите *Food (compact)*

1. У оквиру *Могућности извоза*, уверите се *Основне платформе (Tensorflow, CoreML, ONNX, ...)* је изабрано.

1. На дну странице Подешавања изаберите **Сачувај измене**.

1. Поново обучите модел помоћу дугмета **Обучи** изаберите *Брзо обучавање*.

### Задатак — извезите модел

Када се модел обучи, треба га извести као контејнер.

1. Изаберите картицу **Перформансе** и пронађите најновију итерацију обучену помоћу компактног домена.

1. Изаберите **Извоз** на врху.

1. Изаберите **DockerFile**, а затим изаберите верзију која одговара вашем рубном уређају:

    * Ако користите IoT Edge на Linux рачунару, Windows рачунару или виртуелној машини, изаберите верзију за *Linux* .
    * Ако користите IoT Edge на Raspberry Pi уређају, изаберите верзију за *ARM (Raspberry Pi 3)* .

    > 🎓 Docker је један од најпопуларнијих алата за управљање контејнерима, а DockerFile је скуп упутстава за подешавање контејнера.

1. Изаберите **Извоз** да би Custom Vision направио одговарајуће датотеке, а затим изаберите **Преузми** да бисте их преузели у ZIP датотеци.

1. Сачувајте датотеке на рачунару, а затим распакујте фасциклу.

## Припремите контејнер за примену

![Контејнери се праве, затим отпремају у регистар контејнера, па се из регистра контејнера примењују на рубни уређај помоћу IoT Edge-а](../../../../../translated_images/sr/container-edge-flow.c246050dd60ceefd.webp)

Када преузмете модел, потребно је да га уградите у контејнер, а затим отпремите у регистар контејнера — мрежну локацију на којој можете да складиштите контејнере. IoT Edge затим може да преузме контејнер из регистра и пошаље га на ваш уређај.

![Логотип Azure Container Registry-а](../../../../../translated_images/sr/azure-container-registry-logo.09494206991d4b29.webp)

Регистар контејнера који ћете користити у овој лекцији је Azure Container Registry. Ова услуга није бесплатна, па да бисте уштедели новац обавезно [очистите свој пројекат](../../../clean-up.md) када завршите.

> 💁 Трошкове коришћења услуге Azure Container Registry можете да видите на [страници са ценама услуге Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Задатак — инсталирајте Docker

Да бисте направили и применили класификатор, можда ћете морати да инсталирате [Docker](https://www.docker.com/).

Ово ћете морати да урадите само ако планирате да направите контејнер на другом уређају, а не на оном на који сте инсталирали IoT Edge — Docker се инсталира приликом инсталирања IoT Edge-а.

1. Ако Docker контејнер правите на другом уређају, а не на IoT Edge уређају, пратите упутства за инсталацију Docker-а на страници [за инсталацију Docker-а](https://www.docker.com/products/docker-desktop) да бисте инсталирали Docker Desktop или Docker Engine. Након инсталације проверите да ли је покренут.

### Задатак — направите ресурс регистра контејнера

1. Покрените следећу команду у терминалу или командној линији да бисте направили ресурс Azure Container Registry-а:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Замените `<Container registry name>` јединственим именом за регистар контејнера, користећи само слова и бројеве. Нека име буде засновано на `fruitqualitydetector`. Ово име постаје део URL адресе за приступ регистру контејнера, па мора бити јединствено у целом свету.

1. Пријавите се у Azure Container Registry помоћу следеће команде:

    ```sh
    az acr login --name <Container registry name>
    ```

    Замените `<Container registry name>` именом које сте користили за регистар контејнера.

1. Подесите регистар контејнера на административни режим да бисте могли да направите лозинку помоћу следеће команде:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Замените `<Container registry name>` именом које сте користили за регистар контејнера.

1. Направите лозинке за регистар контејнера помоћу следеће команде:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Замените `<Container registry name>` именом које сте користили за регистар контејнера.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Задатак — направите контејнер

Оно што сте преузели из услуге Custom Vision био је DockerFile са упутствима за прављење контејнера, као и кодом апликације који ће се покретати у контејнеру ради хостовања прилагођеног модела за визуелно препознавање и REST API-ја за његово позивање. Помоћу Docker-а можете да направите контејнер са ознаком из DockerFile-а, а затим да га отпремите у регистар контејнера.

> 🎓 Контејнерима се додељује ознака која одређује њихово име и верзију. Када треба да ажурирате контејнер, можете да га направите са истом ознаком, али новијом верзијом.

1. Отворите терминал или командну линију и идите до распакованог модела који сте преузели из услуге Custom Vision.

1. Покрените следећу команду да бисте направили и означили слику:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Замените `<platform>` платформом на којој ће се овај контејнер покретати. Ако користите IoT Edge на Raspberry Pi уређају, поставите ово на `linux/armhf`, а у супротном поставите на `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Задатак — отпремите контејнер у регистар контејнера

1. Употребите следећу команду да бисте отпремили контејнер у регистар контејнера:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Замените `<Container registry name>` именом које сте користили за регистар контејнера.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Да бисте проверили отпремање, можете да прикажете контејнере у регистру помоћу следеће команде:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Замените `<Container registry name>` именом које сте користили за регистар контејнера.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    У излазу ће бити приказан ваш класификатор.

## Примените контејнер

Сада можете да примените контејнер на IoT Edge уређај. Да бисте га применили, потребно је да дефинишете манифест примене — JSON документ у коме су наведени модули који ће бити примењени на рубни уређај.

### Задатак — направите манифест примене

1. Направите нову датотеку под називом `deployment.json` негде на рачунару.

1. Додајте следеће у ову датотеку:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Ову датотеку можете да пронађете у фасцикли [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. У фасцикли која садржи манифест примене покрените следећу команду:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Замените `<hub_name>` именом вашег IoT Hub-а.

    The image classifier module will be deployed to your edge device.

### Задатак — проверите да ли је класификатор покренут

1. Повежите се са IoT Edge уређајем:

    * Ако користите Raspberry Pi за покретање IoT Edge-а, повежите се преко SSH-а из терминала или путем удаљене SSH сесије у VS Code-у
    * Ако користите IoT Edge у Linux контејнеру на Windows-у, пратите кораке у водичу [за проверу успешне конфигурације](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) да бисте се повезали са IoT Edge уређајем.
    * Ако користите IoT Edge на виртуелној машини, можете да се повежете са машином преко SSH-а користећи `adminUsername` и `password` које сте навели приликом креирања виртуелне машине, као и њену IP адресу или DNS име:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Или:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Унесите лозинку када се то од вас затражи

1. Када се повежете, покрените следећу команду да бисте добили списак IoT Edge модула:

    ```sh
    iotedge list
    ```

    > 💁 Можда ћете морати да покренете ову команду помоћу `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Проверите евиденције модула за класификацију слика помоћу следеће команде:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Можда ћете морати да покренете ову команду помоћу `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Задатак — тестирајте класификатор слика

1. Можете да тестирате класификатор слика помоћу CURL-а, користећи IP адресу или име хоста рачунара на коме је покренут IoT Edge агент. Пронађите IP адресу:

    * Ако сте на истом рачунару на коме је покренут IoT Edge, као име хоста можете да користите `localhost` .
    * Ако користите виртуелну машину, можете да користите њену IP адресу или DNS име
    * У супротном, можете да сазнате IP адресу рачунара на коме је покренут IoT Edge:
      * У оперативном систему Windows 10 пратите упутства у водичу [за проналажење IP адресе](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * У оперативном систему macOS пратите упутства у водичу [како да пронађете IP адресу на Mac рачунару](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * У оперативном систему Linux погледајте одељак о проналажењу приватне IP адресе у водичу [како да пронађете IP адресу у Linux-у](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Контејнер можете да тестирате помоћу локалне датотеке тако што ћете покренути следећу curl команду:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Замените `<IP address or name>` IP адресом или именом хоста рачунара на коме је покренут IoT Edge. Замените `<file_Name>` именом датотеке за тестирање.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Овде не треба да наведете кључ за предвиђање јер се не користи Azure ресурс. Уместо тога, безбедност би се подесила у оквиру интерне мреже према њеним потребама, уместо да се ослања на јавну крајњу тачку и API кључ.

## Користите IoT Edge уређај

Сада када је класификатор слика примењен на IoT Edge уређај, можете да га користите са свог IoT уређаја.

### Задатак — користите IoT Edge уређај

Пратите одговарајући водич да бисте класификовали слике помоћу класификатора IoT Edge-а:

* [Arduino — Wio Terminal](wio-terminal.md)
* [Једноплочни рачунар — Raspberry Pi/Виртуелни IoT уређај](single-board-computer.md)

### Поновно обучавање модела

Један од недостатака покретања класификатора слика на IoT Edge-у јесте то што нису повезани са вашим пројектом у услузи Custom Vision. Ако погледате картицу **Предвиђања** у услузи Custom Vision, нећете видети слике које је класификовао класификатор заснован на рубном уређају.

Ово је очекивано понашање — слике се не шаљу у облак ради класификације, па тамо неће бити доступне. Једна од предности коришћења IoT Edge-а је приватност, јер слике не напуштају вашу мрежу; друга је могућност рада ван мреже, без потребе за отпремањем слика када уређај нема интернет везу. Недостатак је унапређивање модела — мораћете да примените други начин чувања слика како би оне могле ручно поново да се класификују ради побољшања и поновног обучавања класификатора слика.

✅ Размислите о начинима отпремања слика ради поновног обучавања класификатора.

---

## 🚀 Изазов

Покретање AI модела на рубним уређајима може бити брже него у облаку — пут кроз мрежу је краћи. Може бити и спорије, јер хардвер на коме се модел покреће можда није толико моћан као инфраструктура у облаку.

Измерите време и упоредите да ли је позив рубном уређају бржи или спорији од позива облаку. Размислите о разлозима који објашњавају разлику или њено одсуство. Истражите начине за брже покретање AI модела на рубним уређајима помоћу специјализованог хардвера.

## Квиз после предавања

[Квиз после предавања](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Понављање и самостално учење

* Прочитајте више о контејнерима на страници Википедије о [виртуелизацији на нивоу оперативног система](https://wikipedia.org/wiki/OS-level_virtualization)
* Прочитајте више о рубном рачунарству, посебно о томе како 5G може да помогне у његовом ширењу, у чланку [Шта је рубно рачунарство и зашто је важно? на сајту NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Сазнајте више о покретању AI услуга у IoT Edge-у гледајући епизоду [Сазнајте како да користите Azure IoT Edge са унапред направљеном AI услугом на рубном уређају за детекцију језика, у серијалу Learn Live на Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Задатак

[Покрените друге услуге на рубном уређају](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->