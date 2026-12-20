# రాస్ప్బెర్రీ పై

ఈ [రాస్ప్బెర్రీ పై](https://raspberrypi.org) ఒకే బోర్డుపై ఉండే కంప్యూటర్. అనేక రకాల పరికరాలు, ఎకోసిస్టమ్‌లను ఉపయోగించి మీరు సెన్సర్లు, యాక్చుయేటర్లను జోడించవచ్చు. ఈ పాఠాల కోసం [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)అనే హార్డ్‌వేర్ ఎకోసిస్టమ్‌ను ఉపయోగిస్తాం. మీరు మీ Piకి కోడ్ రాసి, Python ఉపయోగించి Grove సెన్సర్లను యాక్సెస్ చేస్తారు.

![రాస్ప్బెర్రీ పై 4](../../../../../translated_images/te/raspberry-pi-4.fd4590d308c3d456.webp)

## సెటప్

మీ IoT హార్డ్‌వేర్‌గా రాస్ప్బెర్రీ పైని ఉపయోగిస్తుంటే, మీకు రెండు ఎంపికలు ఉన్నాయి - ఈ పాఠాలన్నింటినీ అనుసరించి Piపైనే నేరుగా కోడ్ రాయవచ్చు, లేదా 'హెడ్‌లెస్' Piకి రిమోట్‌గా కనెక్ట్ అయి మీ కంప్యూటర్ నుంచి కోడ్ రాయవచ్చు.

ప్రారంభించే ముందు, మీరు Grove Base Hatను కూడా మీ Piకి కనెక్ట్ చేయాలి.

### పని - సెటప్

మీ Piపై Grove base hatను అమర్చి, Piని కాన్ఫిగర్ చేయండి

1. Grove base hatను మీ Piకి కనెక్ట్ చేయండి. Hatలోని సాకెట్ Piలోని అన్ని GPIO పిన్‌లపై సరిపోతుంది. పిన్‌లపై పూర్తిగా కిందికి జార్చి బేస్‌పై గట్టిగా కూర్చునేలా చేయండి. ఇది Piపై కప్పినట్లుగా అమరుతుంది.

    ![Grove hatను అమర్చడం](../../../../../images/pi-grove-hat-fitting.gif)

1. మీరు మీ Piని ఎలా ప్రోగ్రామ్ చేయాలనుకుంటున్నారో నిర్ణయించి, దిగువన ఉన్న సంబంధిత విభాగానికి వెళ్లండి:

    * [మీ Piపైనే నేరుగా పని చేయండి](#work-directly-on-your-pi)
    * [Piకి కోడ్ రాయడానికి రిమోట్ యాక్సెస్](#remote-access-to-code-the-pi)

### మీ Piపైనే నేరుగా పని చేయండి

మీ Piపైనే నేరుగా పని చేయాలనుకుంటే, Raspberry Pi OS యొక్క డెస్క్‌టాప్ వెర్షన్‌ను ఉపయోగించి మీకు అవసరమైన అన్ని సాధనాలను ఇన్‌స్టాల్ చేసుకోవచ్చు.

#### పని - మీ Piపైనే నేరుగా పని చేయండి

అభివృద్ధి కోసం మీ Piని సెటప్ చేయండి.

1. మీ Piని సెటప్ చేయడానికి [Raspberry Pi సెటప్ గైడ్](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) లోని సూచనలను అనుసరించండి. దాన్ని కీబోర్డ్‌కు కనెక్ట్ చేసి/మౌస్‌కు/మానిటర్‌కు కనెక్ట్ చేయండి, మీ WiFi లేదా ఈథర్నెట్ నెట్‌వర్క్‌కు అనుసంధానించి, సాఫ్ట్‌వేర్‌ను అప్‌డేట్ చేయండి.

Grove సెన్సర్లు, యాక్చుయేటర్లను ఉపయోగించి Piని ప్రోగ్రామ్ చేయడానికి, పరికర కోడ్ రాయడానికి ఒక ఎడిటర్‌ను, Grove హార్డ్‌వేర్‌తో పరస్పర చర్య చేసే వివిధ లైబ్రరీలు, సాధనాలను ఇన్‌స్టాల్ చేయాలి.

1. మీ Pi రీబూట్ అయిన తర్వాత, పై మెనూ బార్‌లోని **Terminal** చిహ్నాన్ని క్లిక్ చేసి Terminalను ప్రారంభించండి, లేదా *Menu -> Accessories -> Terminal*

1. OS, ఇన్‌స్టాల్ చేసిన సాఫ్ట్‌వేర్ తాజా వెర్షన్‌లో ఉన్నాయని నిర్ధారించడానికి కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove హార్డ్‌వేర్‌కు అవసరమైన అన్ని లైబ్రరీలను ఇన్‌స్టాల్ చేయడానికి కింది ఆదేశాలను అమలు చేయండి:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ఇది Python ప్యాకేజీలను ఇన్‌స్టాల్ చేయడానికి Gitతో పాటు Pipను ఇన్‌స్టాల్ చేయడంతో ప్రారంభమవుతుంది.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. మెనూను ఉపయోగించి లేదా Terminalలో కింది ఆదేశాన్ని అమలు చేసి Piని రీబూట్ చేయండి:

    ```sh
    sudo reboot
    ```

1. Pi రీబూట్ అయిన తర్వాత, Terminalను మళ్లీ ప్రారంభించి, ఇన్‌స్టాల్ చేయడానికి కింది ఆదేశాన్ని అమలు చేయండి [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - Pythonలో మీ పరికర కోడ్ రాయడానికి మీరు ఉపయోగించే ఎడిటర్ ఇదే.

    ```sh
    sudo apt install code
    ```

    ఇది ఇన్‌స్టాల్ అయిన తర్వాత, పై మెనూలో VS Code అందుబాటులో ఉంటుంది.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylanceను ఇన్‌స్టాల్ చేయండి. ఇది Python భాషకు మద్దతు ఇచ్చే VS Code ఎక్స్‌టెన్షన్. ఈ ఎక్స్‌టెన్షన్‌ను VS Codeలో ఇన్‌స్టాల్ చేసే సూచనల కోసం [Pylance ఎక్స్‌టెన్షన్ డాక్యుమెంటేషన్](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ను చూడండి.

### Piకి కోడ్ రాయడానికి రిమోట్ యాక్సెస్

Piపైనే నేరుగా కోడ్ రాయడానికి బదులుగా, దాన్ని కీబోర్డ్‌కు కనెక్ట్ చేయకుండా 'హెడ్‌లెస్'గా అమలు చేసి, మీ కంప్యూటర్ నుంచి Visual Studio Code ఉపయోగించి కాన్ఫిగర్ చేసి కోడ్ రాయవచ్చు/మౌస్‌కు/మానిటర్‌కు.

#### Pi OSను సెటప్ చేయండి

రిమోట్‌గా కోడ్ రాయడానికి, Pi OSను SD Cardలో ఇన్‌స్టాల్ చేయాలి.

##### పని - Pi OSను సెటప్ చేయండి

హెడ్‌లెస్ Pi OSను సెటప్ చేయండి.

1. దీని నుంచి **Raspberry Pi Imager** ను డౌన్‌లోడ్ చేసుకోండి [Raspberry Pi OS సాఫ్ట్‌వేర్ పేజీ](https://www.raspberrypi.org/software/) నుంచి, దాన్ని ఇన్‌స్టాల్ చేయండి

1. అవసరమైతే అడాప్టర్‌ను ఉపయోగించి, మీ కంప్యూటర్‌లోకి SD కార్డ్‌ను చొప్పించండి

1. Raspberry Pi Imagerను ప్రారంభించండి

1. Raspberry Pi Imagerలో **CHOOSE OS** బటన్‌ను ఎంచుకుని, ఆపై *Raspberry Pi OS (Other)*, ను ఎంచుకోండి. తర్వాత *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Liteను ఎంచుకున్న Raspberry Pi Imager](../../../../../translated_images/te/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite అనేది డెస్క్‌టాప్ UI లేదా UI ఆధారిత సాధనాలు లేని Raspberry Pi OS వెర్షన్. హెడ్‌లెస్ Piకి అవి అవసరం లేదు. దీనివల్ల ఇన్‌స్టాలేషన్ పరిమాణం తగ్గి, బూట్ అయ్యే సమయం వేగవంతమవుతుంది.

1. ఎంచుకోండి **CHOOSE STORAGE** బటన్‌ను, ఆపై మీ SD కార్డ్‌ను ఎంచుకోండి

1. ప్రారంభించండి **Advanced Options** నొక్కడం ద్వారా `Ctrl+Shift+X`. ఈ ఎంపికలు SD కార్డ్‌కు ఇమేజ్ రాయడానికి ముందు Raspberry Pi OSను కొంతవరకు ముందుగానే కాన్ఫిగర్ చేయడానికి ఉపయోగపడతాయి.

    1. ఎంచుకోండి **Enable SSH** చెక్‌బాక్స్‌ను, అలాగే `pi` వినియోగదారుకు పాస్‌వర్డ్‌ను సెట్ చేయండి. తర్వాత Piలోకి లాగిన్ కావడానికి మీరు ఈ పాస్‌వర్డ్‌ను ఉపయోగిస్తారు.

    1. WiFi ద్వారా Piకి కనెక్ట్ కావాలనుకుంటే, **Configure WiFi** చెక్‌బాక్స్‌ను ఎంచుకుని, మీ WiFi SSID, పాస్‌వర్డ్‌ను నమోదు చేయడంతో పాటు మీ WiFi దేశాన్ని ఎంచుకోండి. ఈథర్నెట్ కేబుల్ ఉపయోగిస్తే ఇది చేయాల్సిన అవసరం లేదు. మీరు కనెక్ట్ చేసే నెట్‌వర్క్ మీ కంప్యూటర్ కనెక్ట్ అయిన నెట్‌వర్క్‌దే అని నిర్ధారించుకోండి.

    1. ఎంచుకోండి **Set locale settings** చెక్‌బాక్స్‌ను ఎంచుకుని, మీ దేశం, టైమ్‌జోన్‌ను సెట్ చేయండి

    1. ఎంచుకోండి **SAVE** బటన్

1. ఎంచుకోండి **WRITE** OSను SD కార్డ్‌లో రాయడానికి బటన్‌ను క్లిక్ చేయండి. మీరు macOS ఉపయోగిస్తుంటే, డిస్క్ ఇమేజ్‌లను రాసే అంతర్గత సాధనానికి ప్రత్యేక అనుమతి అవసరం కనుక మీ పాస్‌వర్డ్‌ను నమోదు చేయమని అడుగుతారు.

OS SD కార్డ్‌లో రాయబడుతుంది. పూర్తయిన తర్వాత OS కార్డ్‌ను బయటకు తీసి, మీకు తెలియజేస్తుంది. మీ కంప్యూటర్ నుంచి SD కార్డ్‌ను తీసి Piలో చొప్పించండి, Piకి విద్యుత్ సరఫరా చేసి, అది సరిగ్గా బూట్ కావడానికి సుమారు 2 నిమిషాలు వేచి ఉండండి.

#### Piకి కనెక్ట్ అవ్వండి

తర్వాతి దశ Piని రిమోట్‌గా యాక్సెస్ చేయడం. దీనికి మీరు ఉపయోగించవచ్చు `ssh`, ఇది macOS, Linux, Windows యొక్క ఇటీవలి వెర్షన్‌లలో అందుబాటులో ఉంటుంది.

##### పని - Piకి కనెక్ట్ అవ్వండి

Piని రిమోట్‌గా యాక్సెస్ చేయండి.

1. Terminal లేదా Command Promptను ప్రారంభించి, Piకి కనెక్ట్ కావడానికి కింది ఆదేశాన్ని నమోదు చేయండి:

    ```sh
    ssh pi@raspberrypi.local
    ```

    SSH లేని పాత Windows వెర్షన్‌ను మీరు ఉపయోగిస్తుంటే `ssh` ఇన్‌స్టాల్ చేసి, OpenSSHను ఉపయోగించవచ్చు. ఇన్‌స్టాలేషన్ సూచనలను [OpenSSH ఇన్‌స్టాలేషన్ డాక్యుమెంటేషన్](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. లో చూడవచ్చు. ఇది మీ Piకి కనెక్ట్ అయి పాస్‌వర్డ్‌ను అడగాలి.

    మీ నెట్‌వర్క్‌లోని కంప్యూటర్లను గుర్తించడానికి ఉపయోగించే `<hostname>.local` సౌకర్యం Linux, Windowsలో ఇటీవలే జోడించబడింది. మీరు Linux లేదా Windows ఉపయోగిస్తుంటే, హోస్ట్ పేరు కనుగొనలేదని ఏవైనా లోపాలు వస్తే, ZeroConf నెట్‌వర్కింగ్‌ను ప్రారంభించడానికి అదనపు సాఫ్ట్‌వేర్‌ను ఇన్‌స్టాల్ చేయాలి (దీనినే Apple, Bonjour అని కూడా పిలుస్తుంది):

    1. Linux ఉపయోగిస్తుంటే, కింది ఆదేశాన్ని ఉపయోగించి Avahiను ఇన్‌స్టాల్ చేయండి:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Windows ఉపయోగిస్తుంటే, ZeroConfను ప్రారంభించడానికి సులభమైన మార్గం దీన్ని ఇన్‌స్టాల్ చేయడం [Windows కోసం Bonjour Print Services](http://support.apple.com/kb/DL999). మీరు [Windows కోసం iTunes](https://www.apple.com/itunes/download/) ను కూడా ఇన్‌స్టాల్ చేసి, యుటిలిటీ యొక్క మరింత కొత్త వెర్షన్‌ను పొందవచ్చు (ఇది విడిగా అందుబాటులో ఉండదు).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager Advanced Optionsలో మీరు సెట్ చేసిన పాస్‌వర్డ్‌ను నమోదు చేయండి

#### Piలో సాఫ్ట్‌వేర్‌ను కాన్ఫిగర్ చేయండి

Piకి కనెక్ట్ అయిన తర్వాత, OS తాజా వెర్షన్‌లో ఉందని నిర్ధారించి, Grove హార్డ్‌వేర్‌తో పరస్పర చర్య చేసే వివిధ లైబ్రరీలు, సాధనాలను ఇన్‌స్టాల్ చేయాలి.

##### పని - Piలో సాఫ్ట్‌వేర్‌ను కాన్ఫిగర్ చేయండి

ఇన్‌స్టాల్ చేసిన Pi సాఫ్ట్‌వేర్‌ను కాన్ఫిగర్ చేసి, Grove లైబ్రరీలను ఇన్‌స్టాల్ చేయండి.

1. మీ `ssh` సెషన్ నుంచి, Piని అప్‌డేట్ చేసి రీబూట్ చేయడానికి కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi అప్‌డేట్ అయి రీబూట్ అవుతుంది. Pi రీబూట్ అయినప్పుడు `ssh` సెషన్ ముగుస్తుంది. సుమారు 30 సెకన్లు వేచి ఉండి, మళ్లీ కనెక్ట్ అవ్వండి.

1. మళ్లీ కనెక్ట్ అయిన `ssh` సెషన్ నుంచి, Grove హార్డ్‌వేర్‌కు అవసరమైన అన్ని లైబ్రరీలను ఇన్‌స్టాల్ చేయడానికి కింది ఆదేశాలను అమలు చేయండి:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ఇది Python ప్యాకేజీలను ఇన్‌స్టాల్ చేయడానికి Gitతో పాటు Pipను ఇన్‌స్టాల్ చేయడంతో ప్రారంభమవుతుంది.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. కింది ఆదేశాన్ని అమలు చేసి Piని రీబూట్ చేయండి:

    ```sh
    sudo reboot
    ```

    మీ `ssh` సెషన్ Pi రీబూట్ అయినప్పుడు ముగుస్తుంది. మళ్లీ కనెక్ట్ కావాల్సిన అవసరం లేదు.

#### రిమోట్ యాక్సెస్ కోసం VS Codeను కాన్ఫిగర్ చేయండి

Piని కాన్ఫిగర్ చేసిన తర్వాత, మీ కంప్యూటర్ నుంచి Visual Studio Codeను ఉపయోగించి దానికి కనెక్ట్ కావచ్చు (VS Code) - Pythonలో మీ పరికర కోడ్ రాయడానికి ఉపయోగించే ఉచిత డెవలపర్ టెక్స్ట్ ఎడిటర్ ఇది.

##### పని - రిమోట్ యాక్సెస్ కోసం VS Codeను కాన్ఫిగర్ చేయండి

అవసరమైన సాఫ్ట్‌వేర్‌ను ఇన్‌స్టాల్ చేసి, మీ Piకి రిమోట్‌గా కనెక్ట్ అవ్వండి.

1. దీనిలోని సూచనలను అనుసరించి మీ కంప్యూటర్‌లో VS Codeను ఇన్‌స్టాల్ చేయండి [VS Code డాక్యుమెంటేషన్](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. లోని సూచనలను అనుసరించండి [SSH ఉపయోగించి VS Code Remote Development డాక్యుమెంటేషన్](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) అవసరమైన భాగాలను ఇన్‌స్టాల్ చేయడానికి

1. అదే సూచనలను అనుసరించి, VS Codeను Piకి కనెక్ట్ చేయండి

1. కనెక్ట్ అయిన తర్వాత, సూచనలను అనుసరించండి [ఎక్స్‌టెన్షన్‌లను నిర్వహించడం](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) సూచనల ద్వారా [Pylance ఎక్స్‌టెన్షన్‌ను](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Piలో రిమోట్‌గా ఇన్‌స్టాల్ చేయండి

## హలో వరల్డ్

కొత్త ప్రోగ్రామింగ్ భాష లేదా సాంకేతికతతో ప్రారంభించేటప్పుడు, `"Hello World"` వంటి వచనాన్ని చూపించే చిన్న అప్లికేషన్ అయిన 'Hello World' అప్లికేషన్‌ను సృష్టించడం ఆనవాయితీ. దీని ద్వారా అన్ని సాధనాలు సరిగ్గా కాన్ఫిగర్ అయ్యాయని నిర్ధారించుకోవచ్చు.

Pi కోసం Hello World యాప్, Python మరియు Visual Studio Code సరిగ్గా ఇన్‌స్టాల్ అయ్యాయని నిర్ధారిస్తుంది.

ఈ యాప్ `nightlight`అనే ఫోల్డర్‌లో ఉంటుంది. ఈ అసైన్‌మెంట్‌లోని తర్వాతి భాగాల్లో నైట్‌లైట్ అప్లికేషన్‌ను రూపొందించడానికి వేరే కోడ్‌తో దీన్ని మళ్లీ ఉపయోగిస్తారు.

### పని - హలో వరల్డ్

Hello World యాప్‌ను సృష్టించండి.

1. Piపైనే నేరుగా లేదా మీ కంప్యూటర్‌లో VS Codeను ప్రారంభించి, Remote SSH ఎక్స్‌టెన్షన్ ఉపయోగించి Piకి కనెక్ట్ అవ్వండి

1. VS Code టెర్మినల్‌ను ఎంచుకోవడం ద్వారా ప్రారంభించండి *టెర్మినల్ -> కొత్త టెర్మినల్, లేదా నొక్కడం ద్వారా `` CTRL+` ``. ఇది తెరుచుకునేది `pi` వినియోగదారుల హోమ్ డైరెక్టరీలో.

1. మీ కోడ్ కోసం ఒక డైరెక్టరీని సృష్టించి, ఆ డైరెక్టరీలో `app.py` అనే పేరుతో Python ఫైల్‌ను సృష్టించడానికి కింది ఆదేశాలను అమలు చేయండి:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. ఎంచుకోవడం ద్వారా ఈ ఫోల్డర్‌ను VS Codeలో తెరవండి *ఫైల్ -> తెరువు...* ఎంచుకుని *nightlight* ఫోల్డర్‌ను, ఆపై ఎంచుకోండి **సరే**

    ![nightlight ఫోల్డర్‌ను చూపిస్తున్న VS Code తెరువు డైలాగ్](../../../../../translated_images/te/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. ఫైల్‌ను `app.py` VS Code ఎక్స్‌ప్లోరర్‌లో తెరిచి, కింది కోడ్‌ను జోడించండి:

    ```python
    print('Hello World!')
    ```

    ఫంక్షన్ `print` దానికి పంపిన దేనినైనా కన్సోల్‌లో ముద్రిస్తుంది.

1. మీ Python యాప్‌ను అమలు చేయడానికి VS Code టెర్మినల్‌లో కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    python app.py
    ```

    > 💁 మీరు Python 3తో పాటు Python 2ను కూడా ఇన్‌స్టాల్ చేసి ఉంటే, ఈ కోడ్‌ను అమలు చేయడానికి స్పష్టంగా `python3` ను పిలవాల్సి రావచ్చు (తాజా వెర్షన్). మీ వద్ద Python2 ఇన్‌స్టాల్ చేసి ఉంటే, `python` ను పిలవడం వల్ల Python 3కు బదులుగా Python 2 ఉపయోగించబడుతుంది. డిఫాల్ట్‌గా, తాజా Raspberry Pi OS వెర్షన్‌లలో Python 3 మాత్రమే ఇన్‌స్టాల్ చేసి ఉంటుంది.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 ఈ కోడ్‌ను మీరు ఇక్కడ కనుగొనవచ్చు: [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) ఫోల్డర్.

😀 మీ 'Hello World' ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->