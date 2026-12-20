# మీ అప్లికేషన్ లాజిక్‌ను క్లౌడ్‌కు తరలించండి

![ఈ పాఠం యొక్క స్కెచ్నోట్ సమీక్ష](../../../../../translated_images/te/lesson-9.dfe99c8e891f48e1.webp)

> స్కెచ్నోట్ రూపొందించినవారు [Nitya Narasimhan](https://github.com/nitya). పెద్ద పరిమాణంలో చూడటానికి చిత్రంపై క్లిక్ చేయండి.


ఈ పాఠం [IoT for Beginners Project 2 - Digital Agriculture సిరీస్‌లో](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) లో భాగంగా బోధించబడింది [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![సర్వర్‌లెస్ కోడ్‌తో మీ IoT పరికరాన్ని నియంత్రించండి](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## పాఠానికి ముందు క్విజ్

[పాఠానికి ముందు క్విజ్](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## పరిచయం

గత పాఠంలో, మీ మొక్కల నేల తేమ పర్యవేక్షణను మరియు రిలే నియంత్రణను క్లౌడ్-ఆధారిత IoT సేవకు ఎలా అనుసంధానించాలో మీరు నేర్చుకున్నారు. తదుపరి దశ రిలే సమయాన్ని నియంత్రించే సర్వర్ కోడ్‌ను క్లౌడ్‌కు తరలించడం. ఈ పాఠంలో సర్వర్‌లెస్ ఫంక్షన్‌లను ఉపయోగించి దీన్ని ఎలా చేయాలో మీరు నేర్చుకుంటారు.

ఈ పాఠంలో మనం వీటిని పరిశీలిస్తాము:

* [సర్వర్‌లెస్ అంటే ఏమిటి?](#what-is-serverless)
* [సర్వర్‌లెస్ అప్లికేషన్‌ను సృష్టించండి](#create-a-serverless-application)
* [IoT Hub ఈవెంట్ ట్రిగ్గర్‌ను సృష్టించండి](#create-an-iot-hub-event-trigger)
* [సర్వర్‌లెస్ కోడ్ నుండి ప్రత్యక్ష మెథడ్ అభ్యర్థనలను పంపండి](#send-direct-method-requests-from-serverless-code)
* [మీ సర్వర్‌లెస్ కోడ్‌ను క్లౌడ్‌కు అమలు చేయండి](#deploy-your-serverless-code-to-the-cloud)

## సర్వర్‌లెస్ అంటే ఏమిటి?

సర్వర్‌లెస్ లేదా సర్వర్‌లెస్ కంప్యూటింగ్‌లో, వివిధ రకాల ఈవెంట్‌లకు ప్రతిస్పందనగా క్లౌడ్‌లో అమలయ్యే చిన్న కోడ్ భాగాలను సృష్టిస్తారు. ఈవెంట్ జరిగినప్పుడు మీ కోడ్ అమలవుతుంది, అలాగే ఆ ఈవెంట్‌కు సంబంధించిన డేటా దానికి అందించబడుతుంది. వెబ్ అభ్యర్థనలు, క్యూ‌లో ఉంచిన సందేశాలు, డేటాబేస్‌లోని డేటాలో మార్పులు లేదా IoT పరికరాలు IoT సేవకు పంపిన సందేశాలు వంటి అనేక అంశాల నుంచి ఈ ఈవెంట్‌లు రావచ్చు.

![IoT సేవ నుంచి సర్వర్‌లెస్ సేవకు పంపబడే ఈవెంట్‌లు; అన్నీ ఒకేసారి అనేక ఫంక్షన్‌ల ద్వారా ప్రాసెస్ చేయబడుతున్నాయి](../../../../../translated_images/te/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 మీరు ఇంతకు ముందు డేటాబేస్ ట్రిగ్గర్‌లను ఉపయోగించి ఉంటే, వరుసను చొప్పించడం వంటి ఈవెంట్ ద్వారా కోడ్ ట్రిగ్గర్ చేయబడటమే ఇదని భావించవచ్చు.

![ఒకేసారి అనేక ఈవెంట్‌లు పంపబడినప్పుడు, వాటన్నింటినీ ఒకేసారి అమలు చేయడానికి సర్వర్‌లెస్ సేవ విస్తరిస్తుంది](../../../../../translated_images/te/serverless-scaling.f8c769adf0413fd1.webp)

ఈవెంట్ జరిగినప్పుడే మీ కోడ్ అమలవుతుంది; ఇతర సమయాల్లో మీ కోడ్ నిరంతరం నడుస్తూ ఉండదు. ఈవెంట్ జరుగుతుంది, మీ కోడ్ లోడ్ అయి అమలవుతుంది. దీనివల్ల సర్వర్‌లెస్ సులభంగా విస్తరించగలదు - ఒకేసారి అనేక ఈవెంట్‌లు జరిగితే, క్లౌడ్ ప్రొవైడర్ అందుబాటులో ఉన్న సర్వర్‌లలో మీ ఫంక్షన్‌ను మీకు అవసరమైనన్ని సార్లు ఒకేసారి అమలు చేయగలదు. అయితే, ఈవెంట్‌ల మధ్య సమాచారాన్ని పంచుకోవాల్సి వస్తే, దాన్ని మెమరీలో నిల్వ చేయకుండా డేటాబేస్ వంటి చోట సేవ్ చేయాలి.

మీ కోడ్ ఈవెంట్ వివరాలను పారామీటర్‌గా స్వీకరించే ఫంక్షన్‌గా రాయబడుతుంది. ఈ సర్వర్‌లెస్ ఫంక్షన్‌లను రాయడానికి మీరు అనేక రకాల ప్రోగ్రామింగ్ భాషలను ఉపయోగించవచ్చు.

> 🎓 సర్వర్‌లెస్‌ను Functions as a service అని కూడా అంటారు (FaaS) ఎందుకంటే ప్రతి ఈవెంట్ ట్రిగ్గర్ కోడ్‌లో ఒక ఫంక్షన్‌గా అమలు చేయబడుతుంది.

పేరు అలా ఉన్నప్పటికీ, సర్వర్‌లెస్ నిజానికి సర్వర్‌లను ఉపయోగిస్తుంది. మీ కోడ్‌ను అమలు చేయడానికి అవసరమైన సర్వర్‌ల గురించి డెవలపర్‌గా మీరు పట్టించుకోనవసరం లేదనే కారణంతోనే ఆ పేరు వచ్చింది; ఈవెంట్‌కు ప్రతిస్పందనగా మీ కోడ్ అమలవుతుందా అన్నదే మీకు ముఖ్యం. మీ కోడ్‌ను అమలు చేయడానికి అవసరమైన *రన్‌టైమ్* సర్వర్‌లను కేటాయించడం, నెట్‌వర్కింగ్, నిల్వ, CPU, మెమరీ, అలాగే మీ కోడ్‌ను అమలు చేయడానికి అవసరమైన మిగతా అన్నింటినీ నిర్వహిస్తుంది. ఈ మోడల్‌లో సేవ కోసం ప్రతి సర్వర్‌కు చెల్లించాల్సిన అవసరం లేదు, ఎందుకంటే ప్రత్యేక సర్వర్ అంటూ ఏదీ ఉండదు. బదులుగా, మీ కోడ్ ఎంతసేపు నడుస్తుంది, ఎంత మెమరీ ఉపయోగిస్తుంది అనే దాని ఆధారంగా మీరు చెల్లిస్తారు.

> 💰 క్లౌడ్‌లో కోడ్‌ను అమలు చేయడానికి సర్వర్‌లెస్ అత్యంత చవకైన మార్గాల్లో ఒకటి. ఉదాహరణకు, ఇది రాస్తున్న సమయంలో ఒక క్లౌడ్ ప్రొవైడర్ మీ సర్వర్‌లెస్ ఫంక్షన్‌లన్నీ కలిపి నెలకు 1,000,000 సార్లు అమలయ్యే వరకు ఎలాంటి రుసుము వసూలు చేయడం లేదు; ఆ తర్వాత ప్రతి 1,000,000 అమలులకు US$0.20 వసూలు చేస్తున్నారు. మీ కోడ్ అమలుకాని సమయంలో మీరు ఏమీ చెల్లించరు.

IoT డెవలపర్‌గా, సర్వర్‌లెస్ మోడల్ మీకు ఎంతో అనుకూలమైనది. మీ క్లౌడ్‌లో హోస్ట్ చేసిన IoT సేవకు అనుసంధానమైన ఏ IoT పరికరం నుంచైనా పంపిన సందేశాలకు ప్రతిస్పందనగా పిలవబడే ఫంక్షన్‌ను మీరు రాయవచ్చు. పంపిన అన్ని సందేశాలను మీ కోడ్ నిర్వహిస్తుంది, కానీ అవసరమైనప్పుడే అమలవుతుంది.

✅ MQTT ద్వారా సందేశాలను వినే సర్వర్ కోడ్‌గా మీరు రాసిన కోడ్‌ను తిరిగి చూడండి. సర్వర్‌లెస్‌ను ఉపయోగించి ఇది క్లౌడ్‌లో ఎలా అమలవుతుందని మీరు అనుకుంటున్నారు? సర్వర్‌లెస్ కంప్యూటింగ్‌కు మద్దతు ఇవ్వడానికి కోడ్‌ను ఎలా మార్చాల్సి ఉంటుందని భావిస్తున్నారు?

> 💁 కోడ్‌ను అమలు చేయడమే కాకుండా ఇతర క్లౌడ్ సేవలకూ సర్వర్‌లెస్ మోడల్ విస్తరిస్తోంది. ఉదాహరణకు, క్లౌడ్‌లో సర్వర్‌లెస్ ధరల మోడల్‌తో సర్వర్‌లెస్ డేటాబేస్‌లు అందుబాటులో ఉన్నాయి. డేటాబేస్‌పై చేసే అభ్యర్థనకు - ఉదాహరణకు ప్రశ్న లేదా చొప్పింపుకు - మీరు చెల్లిస్తారు; సాధారణంగా ఆ అభ్యర్థనను నిర్వహించడానికి చేసిన పని పరిమాణం ఆధారంగా ధర నిర్ణయిస్తారు. ఉదాహరణకు, ప్రాథమిక కీ ఆధారంగా ఒక వరుసను మాత్రమే ఎంచుకోవడానికి అయ్యే ఖర్చు, అనేక పట్టికలను కలిపి వేలాది వరుసలను అందించే సంక్లిష్ట ఆపరేషన్ ఖర్చు కంటే తక్కువగా ఉంటుంది.

## సర్వర్‌లెస్ అప్లికేషన్‌ను సృష్టించండి

Microsoft అందించే సర్వర్‌లెస్ కంప్యూటింగ్ సేవను Azure Functions అంటారు.

![Azure Functions లోగో](../../../../../translated_images/te/azure-functions-logo.1cfc8e3204c9c44a.webp)

క్రింది చిన్న వీడియోలో Azure Functions గురించి సంక్షిప్తంగా వివరించారు

[![Azure Functions పరిచయ వీడియో](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 వీడియోను చూడటానికి పై చిత్రంపై క్లిక్ చేయండి

✅ కొంత సమయం తీసుకుని పరిశోధన చేయండి; ఈ కింది [Microsoft Azure Functions డాక్యుమెంటేషన్](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions రాయడానికి, మీకు నచ్చిన భాషలో Azure Functions యాప్‌తో ప్రారంభించండి. మొదటినుంచే Azure Functions Python, JavaScript, TypeScript, C#, F#, Java మరియు Powershellకు మద్దతు ఇస్తుంది. ఈ పాఠంలో Pythonలో Azure Functions యాప్‌ను ఎలా రాయాలో మీరు నేర్చుకుంటారు.

> 💁 Azure Functions అనుకూల హ్యాండ్లర్‌లకూ మద్దతు ఇస్తుంది. అందువల్ల COBOL వంటి పాత భాషలతో సహా HTTP అభ్యర్థనలకు మద్దతు ఇచ్చే ఏ భాషలోనైనా మీరు ఫంక్షన్‌లను రాయవచ్చు.

Functions యాప్‌లు ఒకటి లేదా అంతకంటే ఎక్కువ *ట్రిగ్గర్‌లను* కలిగి ఉంటాయి - ఇవి ఈవెంట్‌లకు ప్రతిస్పందించే ఫంక్షన్‌లు. ఒక Functions యాప్‌లో ఒకే సాధారణ కాన్ఫిగరేషన్‌ను పంచుకునే అనేక ట్రిగ్గర్‌లను మీరు కలిగి ఉండవచ్చు. ఉదాహరణకు, మీ Functions యాప్ కాన్ఫిగరేషన్ ఫైల్‌లో IoT Hub కనెక్షన్ వివరాలను ఉంచవచ్చు; యాప్‌లోని అన్ని ఫంక్షన్‌లు ఈ వివరాలను ఉపయోగించి అనుసంధానమై ఈవెంట్‌లను వినవచ్చు.

### పని - Azure Functions టూలింగ్‌ను ఇన్‌స్టాల్ చేయండి

> ఇది రాసే సమయానికి, Python ప్రాజెక్ట్‌ల కోసం Apple Siliconలో Azure Functions కోడ్ టూల్స్ పూర్తిగా పనిచేయడం లేదు. బదులుగా మీరు Intel ఆధారిత Mac, Windows PC లేదా Linux PCను ఉపయోగించాలి.

Azure Functions‌లోని ఒక గొప్ప సదుపాయం ఏమిటంటే, వాటిని స్థానికంగా అమలు చేయవచ్చు. క్లౌడ్‌లో ఉపయోగించే అదే రన్‌టైమ్‌ను మీ కంప్యూటర్‌లో అమలు చేయవచ్చు. దీనివల్ల IoT సందేశాలకు ప్రతిస్పందించే కోడ్‌ను రాసి, స్థానికంగా అమలు చేయవచ్చు. ఈవెంట్‌లు నిర్వహించబడుతున్నప్పుడు మీ కోడ్‌ను డీబగ్ కూడా చేయవచ్చు. మీ కోడ్‌తో సంతృప్తి చెందిన తర్వాత, దాన్ని క్లౌడ్‌కు అమలు చేయవచ్చు.

Azure Functions టూలింగ్ CLI రూపంలో అందుబాటులో ఉంది; దీన్ని Azure Functions Core Tools అంటారు.

1. ఈ సూచనలను అనుసరించి Azure Functions Core Toolsను ఇన్‌స్టాల్ చేయండి: [Azure Functions Core Tools డాక్యుమెంటేషన్](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code కోసం Azure Functions ఎక్స్‌టెన్షన్‌ను ఇన్‌స్టాల్ చేయండి. ఈ ఎక్స్‌టెన్షన్ Azure ఫంక్షన్‌లను సృష్టించడానికి, డీబగ్ చేయడానికి, అమలు చేయడానికి మద్దతు ఇస్తుంది. సూచనల కోసం చూడండి: [Azure Functions ఎక్స్‌టెన్షన్ డాక్యుమెంటేషన్](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Codeలో ఈ ఎక్స్‌టెన్షన్‌ను ఎలా ఇన్‌స్టాల్ చేయాలో సూచనల కోసం.

మీ Azure Functions యాప్‌ను క్లౌడ్‌కు అమలు చేసినప్పుడు, అప్లికేషన్ ఫైల్‌లు, లాగ్ ఫైల్‌లు వంటి వాటిని నిల్వ చేయడానికి కొద్దిపాటి క్లౌడ్ స్టోరేజ్ అవసరమవుతుంది. మీ Functions యాప్‌ను స్థానికంగా అమలు చేసినప్పటికీ, క్లౌడ్ స్టోరేజ్‌కు అనుసంధానించాలి. అయితే నిజమైన క్లౌడ్ స్టోరేజ్‌ను ఉపయోగించకుండా, [Azurite](https://github.com/Azure/Azurite)అనే స్టోరేజ్ ఎమ్యులేటర్‌ను ఉపయోగించవచ్చు. ఇది స్థానికంగా అమలవుతుంది, కానీ క్లౌడ్ స్టోరేజ్‌లా పనిచేస్తుంది.

> 🎓 Azureలో, Azure Functions ఉపయోగించే స్టోరేజ్‌ను Azure Storage Account అంటారు. ఈ ఖాతాల్లో ఫైల్‌లు, బ్లాబ్‌లు, పట్టికల్లోని డేటా లేదా క్యూ‌లలోని డేటాను నిల్వ చేయవచ్చు. Functions యాప్, వెబ్ యాప్ వంటి అనేక యాప్‌ల మధ్య ఒక స్టోరేజ్ ఖాతాను పంచుకోవచ్చు.

1. Azurite అనేది Node.js యాప్, కాబట్టి మీరు Node.jsను ఇన్‌స్టాల్ చేయాలి. డౌన్‌లోడ్ మరియు ఇన్‌స్టాలేషన్ సూచనలను ఈ వెబ్‌సైట్‌లో చూడవచ్చు: [Node.js వెబ్‌సైట్](https://nodejs.org/). మీరు Mac ఉపయోగిస్తుంటే, దీన్ని ఇక్కడి నుంచీ కూడా ఇన్‌స్టాల్ చేయవచ్చు: [Homebrew](https://formulae.brew.sh/formula/node).

1. కింది కమాండ్‌ను ఉపయోగించి Azuriteను ఇన్‌స్టాల్ చేయండి (`npm` Node.jsను ఇన్‌స్టాల్ చేసినప్పుడు ఇన్‌స్టాల్ అయ్యే టూల్):

    ```sh
    npm install -g azurite
    ```

1. అని పిలువబడే ఫోల్డర్‌ను సృష్టించండి `azurite` Azurite డేటాను నిల్వ చేయడానికి:

    ```sh
    mkdir azurite
    ```

1. ఈ కొత్త ఫోల్డర్‌ను అందిస్తూ Azuriteను అమలు చేయండి:

    ```sh
    azurite --location azurite
    ```

    Azurite స్టోరేజ్ ఎమ్యులేటర్ ప్రారంభమై, స్థానిక Functions రన్‌టైమ్ అనుసంధానించడానికి సిద్ధంగా ఉంటుంది.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### పని - Azure Functions ప్రాజెక్ట్‌ను సృష్టించండి

కొత్త Functions యాప్‌ను సృష్టించడానికి Azure Functions CLIను ఉపయోగించవచ్చు.

1. మీ Functions యాప్ కోసం ఫోల్డర్‌ను సృష్టించి, అందులోకి వెళ్లండి. దానికి ఈ పేరు పెట్టండి `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. ఈ ఫోల్డర్‌లో Python వర్చువల్ ఎన్విరాన్‌మెంట్‌ను సృష్టించండి:

    ```sh
    python3 -m venv .venv
    ```

1. వర్చువల్ ఎన్విరాన్‌మెంట్‌ను యాక్టివేట్ చేయండి:

    * Windowsలో:
        * మీరు Command Prompt లేదా Windows Terminalలోని Command Promptను ఉపయోగిస్తుంటే, ఇలా అమలు చేయండి:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * మీరు PowerShellను ఉపయోగిస్తుంటే, ఇలా అమలు చేయండి:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS లేదా Linuxలో, ఇలా అమలు చేయండి:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 వర్చువల్ ఎన్విరాన్‌మెంట్‌ను సృష్టించడానికి ఉపయోగించిన అదే స్థానంలో ఈ కమాండ్‌లు అమలు చేయాలి. మీరు ఎప్పుడూ `.venv` ఫోల్డర్‌లోకి వెళ్లాల్సిన అవసరం లేదు; యాక్టివేట్ కమాండ్‌ను, ప్యాకేజీలను ఇన్‌స్టాల్ చేయడానికి లేదా కోడ్‌ను అమలు చేయడానికి అవసరమైన కమాండ్‌లను, వర్చువల్ ఎన్విరాన్‌మెంట్‌ను సృష్టించినప్పుడు మీరు ఉన్న ఫోల్డర్ నుంచే ఎల్లప్పుడూ అమలు చేయాలి.

1. ఈ ఫోల్డర్‌లో Functions యాప్‌ను సృష్టించడానికి కింది కమాండ్‌ను అమలు చేయండి:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    ఇది ప్రస్తుత ఫోల్డర్‌లో మూడు ఫైల్‌లను సృష్టిస్తుంది:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ఆ `local.settings.json` ఫైల్‌లో Functions యాప్ ఉపయోగించే స్టోరేజ్ ఖాతా కోసం ఒక సెట్టింగ్ ఉంటుంది. ఈ సెట్టింగ్‌కు డిఫాల్ట్‌గా ఖాళీ విలువ ఉంటుంది, కాబట్టి దాన్ని సెట్ చేయాలి. Azurite స్థానిక స్టోరేజ్ ఎమ్యులేటర్‌కు అనుసంధానించడానికి, ఈ విలువను కిందివిధంగా సెట్ చేయండి:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements ఫైల్‌ను ఉపయోగించి అవసరమైన Pip ప్యాకేజీలను ఇన్‌స్టాల్ చేయండి:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 అవసరమైన Pip ప్యాకేజీలు ఈ ఫైల్‌లో ఉండాలి. అప్పుడు Functions యాప్‌ను క్లౌడ్‌కు అమలు చేసినప్పుడు, సరైన ప్యాకేజీలను ఇన్‌స్టాల్ చేసినట్లు రన్‌టైమ్ నిర్ధారించగలదు.

1. ప్రతిదీ సరిగ్గా పనిచేస్తోందో లేదో పరీక్షించడానికి, Functions రన్‌టైమ్‌ను ప్రారంభించవచ్చు. దీన్ని చేయడానికి కింది కమాండ్‌ను అమలు చేయండి:

    ```sh
    func start
    ```

    రన్‌టైమ్ ప్రారంభమై, ఎలాంటి జాబ్ ఫంక్షన్‌లు కనుగొనబడలేదని తెలియజేయడం మీరు చూస్తారు (ట్రిగ్గర్‌లు).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ఫైర్‌వాల్ నోటిఫికేషన్ వస్తే, యాక్సెస్‌ను అనుమతించండి; ఎందుకంటే `func` అప్లికేషన్‌కు మీ నెట్‌వర్క్‌ను చదవడానికి, అందులో రాయడానికి అనుమతి అవసరం.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Functions యాప్ సరిగ్గా ప్రారంభమై, అమలవుతున్న ఫంక్షన్‌లను చూపిస్తే, వీటిని పట్టించుకోనవసరం లేదు. ఈ [Microsoft Docs Q&Aలోని ప్రశ్న](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) లో చెప్పినట్లుగా, దీన్ని పట్టించుకోనవసరం లేదు.

1. నొక్కడం ద్వారా Functions యాప్‌ను ఆపండి `ctrl+c`.

1. VS Codeను తెరిచి, ఆపై ఈ ఫోల్డర్‌ను తెరవడం ద్వారా లేదా కింది ఆదేశాన్ని అమలు చేయడం ద్వారా ప్రస్తుత ఫోల్డర్‌ను VS Codeలో తెరవండి:

    ```sh
    code .
    ```

    VS Code మీ Functions ప్రాజెక్ట్‌ను గుర్తించి, ఈ సందేశంతో నోటిఫికేషన్‌ను చూపిస్తుంది:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![నోటిఫికేషన్](../../../../../translated_images/te/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code టెర్మినల్‌లో Python వర్చువల్ ఎన్విరాన్‌మెంట్ నడుస్తోందని నిర్ధారించుకోండి. అవసరమైతే దాన్ని ఆపి మళ్లీ ప్రారంభించండి.

## IoT Hub ఈవెంట్ ట్రిగ్గర్‌ను సృష్టించండి

Functions యాప్ అనేది మీ సర్వర్‌లెస్ కోడ్‌కు మూల నిర్మాణం. IoT Hub ఈవెంట్‌లకు ప్రతిస్పందించడానికి, మీరు ఈ యాప్‌కు IoT Hub ట్రిగ్గర్‌ను జోడించవచ్చు. ఈ ట్రిగ్గర్ IoT Hub‌కు పంపబడే సందేశాల స్ట్రీమ్‌కు కనెక్ట్ అయి వాటికి ప్రతిస్పందించాలి. ఈ సందేశాల స్ట్రీమ్‌ను పొందడానికి, మీ ట్రిగ్గర్ IoT Hub యొక్క *ఈవెంట్ హబ్‌కు అనుకూలమైన ఎండ్‌పాయింట్‌కు*.

IoT Hub, Azure Event Hubs అనే మరో Azure సేవపై ఆధారపడి ఉంటుంది. Event Hubs అనేది సందేశాలను పంపడానికి, స్వీకరించడానికి మిమ్మల్ని అనుమతించే సేవ. IoT Hub దీనికి IoT పరికరాల కోసం ఫీచర్‌లను జోడిస్తుంది. IoT Hub నుంచి సందేశాలను చదవడానికి కనెక్ట్ అయ్యే విధానం, మీరు Event Hubs‌ను ఉపయోగించినప్పుడు ఉండే విధానమే.

✅ కొంత పరిశోధన చేయండి: Event Hubs పరిచయాన్ని చదవండి [Azure Event Hubs డాక్యుమెంటేషన్‌లో](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). ప్రాథమిక ఫీచర్‌లు IoT Hub‌తో ఎలా పోల్చబడతాయి?

IoT పరికరం IoT Hub‌కు కనెక్ట్ కావడానికి, అనుమతించబడిన పరికరాలు మాత్రమే కనెక్ట్ అయ్యేలా నిర్ధారించే రహస్య కీని ఉపయోగించాలి. సందేశాలను చదవడానికి కనెక్ట్ అయినప్పుడు కూడా ఇదే వర్తిస్తుంది. మీ కోడ్‌కు రహస్య కీతో పాటు IoT Hub వివరాలు ఉన్న కనెక్షన్ స్ట్రింగ్ అవసరం.

> 💁 మీకు లభించే డిఫాల్ట్ కనెక్షన్ స్ట్రింగ్‌కు **iothubowner** అనుమతులు ఉంటాయి. దీన్ని ఉపయోగించే ఏ కోడ్‌కైనా ఇది IoT Hub‌పై పూర్తి అనుమతులను ఇస్తుంది. ఆదర్శంగా, అవసరమైన అత్యల్ప స్థాయి అనుమతులతో మీరు కనెక్ట్ కావాలి. దీని గురించి తదుపరి పాఠంలో వివరిస్తాం.

మీ ట్రిగ్గర్ కనెక్ట్ అయిన తర్వాత, ఏ పరికరం పంపిందనే దానితో సంబంధం లేకుండా, IoT Hub‌కు పంపిన ప్రతి సందేశానికి ఫంక్షన్‌లోని కోడ్ అమలవుతుంది. సందేశం ఒక పరామితిగా ట్రిగ్గర్‌కు అందించబడుతుంది.

### పని - ఈవెంట్ హబ్‌కు అనుకూలమైన ఎండ్‌పాయింట్ కనెక్షన్ స్ట్రింగ్‌ను పొందండి

1. IoT Hub ఈవెంట్ హబ్‌కు అనుకూలమైన ఎండ్‌పాయింట్ కోసం కనెక్షన్ స్ట్రింగ్‌ను పొందడానికి, VS Code టెర్మినల్‌లో ఈ కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    దీనిని మార్చండి `<hub_name>` మీ IoT Hub కోసం మీరు ఉపయోగించిన పేరుతో.

1. VS Codeలో, తెరవండి `local.settings.json` ఫైల్‌ను. లోపల ఈ అదనపు విలువను జోడించండి `Values` విభాగంలో:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    దీనిని మార్చండి `<connection string>` మునుపటి దశలోని విలువతో. ఇది చెల్లుబాటు అయ్యే JSON కావాలంటే, పై వరుస చివర కామాను జోడించాలి.

### పని - ఈవెంట్ ట్రిగ్గర్‌ను సృష్టించండి

ఇప్పుడు మీరు ఈవెంట్ ట్రిగ్గర్‌ను సృష్టించడానికి సిద్ధంగా ఉన్నారు.

1. VS Code టెర్మినల్‌లో, ఈ కింది ఆదేశాన్ని `soil-moisture-trigger` ఫోల్డర్‌ లోపల నుంచి అమలు చేయండి:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    ఇది అనే కొత్త Function‌ను సృష్టిస్తుంది `iot-hub-trigger`. ట్రిగ్గర్ IoT Hub‌లోని ఈవెంట్ హబ్‌కు అనుకూలమైన ఎండ్‌పాయింట్‌కు కనెక్ట్ అవుతుంది కాబట్టి, మీరు ఈవెంట్ హబ్ ట్రిగ్గర్‌ను ఉపయోగించవచ్చు. ప్రత్యేకమైన IoT Hub ట్రిగ్గర్ ఏదీ లేదు.

ఇది లోపల ఒక ఫోల్డర్‌ను సృష్టిస్తుంది `soil-moisture-trigger` ఫోల్డర్‌లో `iot-hub-trigger` ఈ ఫంక్షన్‌ను కలిగి ఉంటుంది. ఈ ఫోల్డర్‌లో ఈ కింది ఫైళ్లు ఉంటాయి:

* `__init__.py` - ట్రిగ్గర్‌ను కలిగి ఉన్న Python కోడ్ ఫైల్ ఇది. ఈ ఫోల్డర్‌ను Python మాడ్యూల్‌గా మార్చడానికి ప్రామాణిక Python ఫైల్ పేరు విధానాన్ని ఉపయోగిస్తుంది.

    ఈ ఫైల్‌లో ఈ కింది కోడ్ ఉంటుంది:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ట్రిగ్గర్‌లోని ప్రధాన భాగం `main` ఫంక్షన్. IoT Hub నుంచి వచ్చే ఈవెంట్‌లతో పిలవబడేది ఈ ఫంక్షనే. ఈ ఫంక్షన్‌కు అనే పరామితి ఉంది `event` ఇందులో ఒక `EventHubEvent`. IoT Hub‌కు సందేశం పంపిన ప్రతిసారీ, ఆ సందేశాన్ని `event`గా పంపుతూ ఈ ఫంక్షన్ పిలవబడుతుంది. దానితో పాటు, గత పాఠంలో మీరు చూసిన యానోటేషన్‌ల మాదిరిగానే ఉండే ప్రాపర్టీలు కూడా ఉంటాయి.

    The core of this function logs the event.

* `function.json` - ఇది ట్రిగ్గర్ కోసం కాన్ఫిగరేషన్‌ను కలిగి ఉంటుంది. ప్రధాన కాన్ఫిగరేషన్ అనే విభాగంలో ఉంటుంది `bindings`. Azure Functions మరియు ఇతర Azure సేవల మధ్య కనెక్షన్‌ను బైండింగ్ అంటారు. ఈ ఫంక్షన్‌కు ఈవెంట్ హబ్‌కు ఇన్‌పుట్ బైండింగ్ ఉంది - ఇది ఈవెంట్ హబ్‌కు కనెక్ట్ అయి డేటాను స్వీకరిస్తుంది.

    > 💁 అవుట్‌పుట్ బైండింగ్‌లను కూడా ఉపయోగించవచ్చు; అప్పుడు ఫంక్షన్ అవుట్‌పుట్ మరో సేవకు పంపబడుతుంది. ఉదాహరణకు, డేటాబేస్‌కు అవుట్‌పుట్ బైండింగ్‌ను జోడించి, ఫంక్షన్ నుంచి IoT Hub ఈవెంట్‌ను అందించవచ్చు. అప్పుడు అది స్వయంచాలకంగా డేటాబేస్‌లో చొప్పించబడుతుంది.

    ✅ కొంత పరిశోధన చేయండి: బైండింగ్‌ల గురించి చదవండి [Azure Functions ట్రిగ్గర్‌లు మరియు బైండింగ్‌ల భావనల డాక్యుమెంటేషన్‌లో](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    ఈ `bindings` విభాగంలో బైండింగ్ కోసం కాన్ఫిగరేషన్ ఉంటుంది. ఆసక్తికరమైన విలువలు ఇవి:

  * `"type": "eventHubTrigger"` - ఈవెంట్ హబ్ నుంచి ఈవెంట్‌లను వినాలని ఇది ఫంక్షన్‌కు తెలియజేస్తుంది
  * `"name": "events"` - ఈవెంట్ హబ్ ఈవెంట్‌ల కోసం ఉపయోగించాల్సిన పరామితి పేరు ఇది. Python కోడ్‌లోని `main` ఫంక్షన్‌లోని పరామితి పేరుతో ఇది సరిపోతుంది.
  * `"direction": "in"` - ఇది ఇన్‌పుట్ బైండింగ్; ఈవెంట్ హబ్ నుంచి డేటా ఫంక్షన్‌లోకి వస్తుంది
  * `"connection": ""` - కనెక్షన్ స్ట్రింగ్‌ను ఏ సెట్టింగ్ నుంచి చదవాలో ఇది నిర్వచిస్తుంది. స్థానికంగా నడిపినప్పుడు, ఈ సెట్టింగ్‌ను ఇది `local.settings.json` ఫైల్ నుంచి చదువుతుంది.

    > 💁 కనెక్షన్ స్ట్రింగ్‌ను `function.json` ఫైల్‌లో నిల్వ చేయకూడదు; దాన్ని సెట్టింగ్‌ల నుంచి చదవాలి. ఇలా చేయడం వల్ల మీరు పొరపాటున మీ కనెక్షన్ స్ట్రింగ్‌ను బయటపెట్టకుండా ఉంటుంది.

1. దీని కారణంగా [Azure Functions టెంప్లేట్‌లోని బగ్ వల్ల](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` లోని విలువ తప్పుగా ఉంది `cardinality` ఫీల్డ్‌ను దీని నుంచి నవీకరించండి `many` దీనికి `one`:

    ```json
    "cardinality": "one",
    ```

1. విలువను నవీకరించండి `"connection"` లోని `function.json` ఫైల్‌ను, మీరు జోడించిన కొత్త విలువను సూచించేలా `local.settings.json` ఫైల్‌కు:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 గుర్తుంచుకోండి - ఇది అసలు కనెక్షన్ స్ట్రింగ్‌ను కలిగి ఉండకూడదు; సెట్టింగ్‌ను సూచించాలి.

1. కనెక్షన్ స్ట్రింగ్‌లో `eventHubName` విలువ ఉంటుంది. కాబట్టి, `function.json` ఫైల్‌లో దీనికి సంబంధించిన విలువను తీసివేయాలి. ఈ విలువను ఖాళీ స్ట్రింగ్‌గా మార్చండి:

    ```json
    "eventHubName": "",
    ```

### పని - ఈవెంట్ ట్రిగ్గర్‌ను అమలు చేయండి

1. మీరు IoT Hub ఈవెంట్ మానిటర్‌ను నడపడం లేదని నిర్ధారించుకోండి. ఇది Functions యాప్‌తో పాటు ఒకేసారి నడుస్తుంటే, Functions యాప్ కనెక్ట్ అయి ఈవెంట్‌లను స్వీకరించలేకపోతుంది.

    > 💁 వేర్వేరు *కన్స్యూమర్ గ్రూప్‌లను ఉపయోగించి అనేక యాప్‌లు IoT Hub ఎండ్‌పాయింట్‌లకు కనెక్ట్ కావచ్చు*. వీటి గురించి తదుపరి పాఠంలో వివరిస్తాం.

1. Functions యాప్‌ను అమలు చేయడానికి, VS Code టెర్మినల్‌లో ఈ కింది ఆదేశాన్ని అమలు చేయండి

    ```sh
    func start
    ```

    Functions యాప్ ప్రారంభమై, `iot-hub-trigger` ఫంక్షన్‌ను కనుగొంటుంది. ఆ తర్వాత, గత ఒక రోజులో IoT Hub‌కు ఇప్పటికే పంపిన ఈవెంట్‌లను ప్రాసెస్ చేస్తుంది.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    ఫంక్షన్‌కు చేసే ప్రతి కాల్‌ను అవుట్‌పుట్‌లో ఒక `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` బ్లాక్ చుట్టుముడుతుంది. కాబట్టి ప్రతి ఫంక్షన్ కాల్‌లో ఎన్ని సందేశాలు ప్రాసెస్ అయ్యాయో మీరు చూడవచ్చు.

1. మీ IoT పరికరం నడుస్తోందని నిర్ధారించుకోండి. Functions యాప్‌లో కొత్త నేల తేమ సందేశాలు కనిపిస్తాయి.

1. Functions యాప్‌ను ఆపి మళ్లీ ప్రారంభించండి. అది మునుపటి సందేశాలను మళ్లీ ప్రాసెస్ చేయదని, కొత్త సందేశాలను మాత్రమే ప్రాసెస్ చేస్తుందని మీరు చూస్తారు.

> 💁 VS Codeలో మీ Functions‌ను డీబగ్ చేసే సదుపాయం కూడా ఉంది. ప్రతి కోడ్ వరుస ప్రారంభం వద్ద ఉన్న అంచుపై క్లిక్ చేయడం ద్వారా, లేదా కోడ్ వరుసపై కర్సర్ ఉంచి ఎంచుకోవడం ద్వారా బ్రేక్‌పాయింట్‌లను సెట్ చేయవచ్చు *Run -> Toggle breakpoint*, ను నొక్కడం ద్వారా కూడా చేయవచ్చు. మీరు దీన్ని ఎంచుకోవడం ద్వారా డీబగ్గర్‌ను ప్రారంభించవచ్చు `F9`. మీరు దీన్ని ఎంచుకోవడం ద్వారా డీబగ్గర్‌ను ప్రారంభించవచ్చు *Run -> Start debugging*, ను నొక్కడం ద్వారా, లేదా `F5`ను ఎంచుకోవడం ద్వారా, లేదా *Run and debug* పేన్‌ను ఎంచుకుని, **Start debugging** బటన్‌ను ఎంచుకోవడం ద్వారా. ఇలా చేస్తే, ప్రాసెస్ అవుతున్న ఈవెంట్‌ల వివరాలను చూడవచ్చు.

#### సమస్య పరిష్కారం

* మీకు ఈ కింది లోపం వస్తే:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite నడుస్తోందో లేదో, అలాగే మీరు `AzureWebJobsStorage` లోని `local.settings.json` ను సెట్ చేశారో లేదో తనిఖీ చేయండి `UseDevelopmentStorage=true`.

* మీకు ఈ కింది లోపం వస్తే:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    మీరు `cardinality` లోని `function.json` ను సెట్ చేశారో లేదో తనిఖీ చేయండి `one`.

* మీకు ఈ కింది లోపం వస్తే:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    మీరు `eventHubName` లోని `function.json` ను ఖాళీ స్ట్రింగ్‌గా సెట్ చేశారో లేదో తనిఖీ చేయండి.

## సర్వర్‌లెస్ కోడ్ నుంచి ప్రత్యక్ష మెథడ్ అభ్యర్థనలను పంపండి

ఇప్పటివరకు, మీ Functions యాప్ ఈవెంట్ హబ్‌కు అనుకూలమైన ఎండ్‌పాయింట్‌ను ఉపయోగించి IoT Hub నుంచి వచ్చే సందేశాలను వింటోంది. ఇప్పుడు మీరు IoT పరికరానికి ఆదేశాలను పంపాలి. ఇందుకోసం, *రిజిస్ట్రీ మేనేజర్*. అనే సాధనాన్ని ఉపయోగించి IoT Hub‌కు వేరే కనెక్షన్ ద్వారా కనెక్ట్ అవుతారు. రిజిస్ట్రీ మేనేజర్‌తో, IoT Hub‌లో నమోదు చేసిన పరికరాలను చూడవచ్చు; క్లౌడ్ నుంచి పరికరానికి సందేశాలు పంపడం, ప్రత్యక్ష మెథడ్ అభ్యర్థనలు పంపడం లేదా పరికర ట్విన్‌ను నవీకరించడం ద్వారా ఆ పరికరాలతో సంప్రదించవచ్చు. IoT Hub నుంచి IoT పరికరాలను నమోదు చేయడానికి, నవీకరించడానికి లేదా తొలగించడానికి కూడా దీన్ని ఉపయోగించవచ్చు.

రిజిస్ట్రీ మేనేజర్‌కు కనెక్ట్ కావడానికి, మీకు కనెక్షన్ స్ట్రింగ్ అవసరం.

### పని - రిజిస్ట్రీ మేనేజర్ కనెక్షన్ స్ట్రింగ్‌ను పొందండి

1. కనెక్షన్ స్ట్రింగ్‌ను పొందడానికి, ఈ కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    దీనిని మార్చండి `<hub_name>` మీ IoT Hub కోసం మీరు ఉపయోగించిన పేరుతో.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Codeలో, తెరవండి `local.settings.json` ఫైల్‌ను. లోపల ఈ అదనపు విలువను జోడించండి `Values` విభాగంలో:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    దీనిని మార్చండి `<connection string>` మునుపటి దశలోని విలువతో. ఇది చెల్లుబాటు అయ్యే JSON కావాలంటే, పై వరుస చివర కామాను జోడించాలి.

### పని - పరికరానికి ప్రత్యక్ష మెథడ్ అభ్యర్థనను పంపండి

1. రిజిస్ట్రీ మేనేజర్ కోసం SDK ఒక Pip ప్యాకేజీ ద్వారా అందుబాటులో ఉంది. ఈ ప్యాకేజీపై ఆధారపడేలా చేయడానికి, ఈ కింది వరుసను `requirements.txt` ఫైల్‌కు జోడించండి:

    ```sh
    azure-iot-hub
    ```

1. VS Code టెర్మినల్‌లో వర్చువల్ ఎన్విరాన్‌మెంట్ యాక్టివేట్ అయిందని నిర్ధారించుకుని, Pip ప్యాకేజీలను ఇన్‌స్టాల్ చేయడానికి ఈ కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    pip install -r requirements.txt
    ```

1. ఈ కింది ఇంపోర్ట్‌లను `__init__.py` ఫైల్‌కు జోడించండి:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    ఇది కొన్ని సిస్టమ్ లైబ్రరీలను, అలాగే రిజిస్ట్రీ మేనేజర్‌తో పరస్పర చర్య చేయడానికి మరియు ప్రత్యక్ష మెథడ్ అభ్యర్థనలను పంపడానికి అవసరమైన లైబ్రరీలను ఇంపోర్ట్ చేస్తుంది.

1. లోపల ఉన్న కోడ్‌ను తొలగించండి `main` మెథడ్‌ను, కానీ మెథడ్‌ను అలాగే ఉంచండి.

1. లోని `main` మెథడ్‌కు ఈ కింది కోడ్‌ను జోడించండి:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    ఈ కోడ్, IoT పరికరం పంపిన JSON సందేశాన్ని కలిగి ఉన్న ఈవెంట్ బాడీని వెలికితీస్తుంది.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. దీని కింద ఈ కింది కోడ్‌ను జోడించండి:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    ఈ కోడ్ సందేశం నుంచి నేల తేమ విలువను పొందుతుంది. ఆ తర్వాత, నేల తేమను తనిఖీ చేసి, విలువను బట్టి, ప్రత్యక్ష మెథడ్ అభ్యర్థన కోసం సహాయక క్లాస్‌ను సృష్టిస్తుంది: `relay_on` లేదా `relay_off` ప్రత్యక్ష మెథడ్. మెథడ్ అభ్యర్థనకు పేలోడ్ అవసరం లేదు కాబట్టి, ఖాళీ JSON డాక్యుమెంట్ పంపబడుతుంది.

1. దీని కింద ఈ కింది కోడ్‌ను జోడించండి:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    ఈ కోడ్ `REGISTRY_MANAGER_CONNECTION_STRING` ను `local.settings.json` ఫైల్ నుంచి లోడ్ చేస్తుంది. ఈ ఫైల్‌లోని విలువలు ఎన్విరాన్‌మెంట్ వేరియబుల్స్‌గా అందుబాటులో ఉంటాయి; వీటిని `os.environ` ఫంక్షన్‌ను ఉపయోగించి చదవవచ్చు. ఈ ఫంక్షన్ అన్ని ఎన్విరాన్‌మెంట్ వేరియబుల్స్‌ను కలిగిన డిక్షనరీని అందిస్తుంది.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. దీని క్రింద ఈ కోడ్‌ను జోడించండి:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    టెలిమెట్రీని పంపిన పరికరానికి నేరుగా మెథడ్ అభ్యర్థనను పంపమని ఈ కోడ్ రిజిస్ట్రీ మేనేజర్‌కు చెబుతుంది.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions యాప్‌ను అమలు చేసి, మీ IoT పరికరం డేటాను పంపుతోందో లేదో నిర్ధారించుకోండి. ప్రాసెస్ అవుతున్న సందేశాలు, పంపబడుతున్న నేరుగా మెథడ్ అభ్యర్థనలను మీరు చూస్తారు. విలువలు మారడం, రిలే ఆన్ మరియు ఆఫ్ అవడం చూడటానికి నేల తేమ సెన్సార్‌ను మట్టిలోకి, బయటికి కదపండి

> 💁 ఈ కోడ్‌ను మీరు ఈ ఫోల్డర్‌లో కనుగొనవచ్చు: [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ఫోల్డర్.

## మీ సర్వర్‌లెస్ కోడ్‌ను క్లౌడ్‌కు అమలు చేయండి

మీ కోడ్ ఇప్పుడు స్థానికంగా పనిచేస్తోంది, కాబట్టి తదుపరి దశ Functions App‌ను క్లౌడ్‌కు అమలు చేయడం.

### పని - క్లౌడ్ వనరులను సృష్టించండి

మీ Functions యాప్‌ను Azureలోని Functions App వనరుకు అమలు చేయాలి. ఇది మీ IoT Hub కోసం సృష్టించిన Resource Group‌లో ఉంటుంది. స్థానికంగా నడుస్తున్న ఎమ్యులేటెడ్ స్టోరేజ్‌కు బదులుగా ఉపయోగించడానికి Azureలో Storage Account‌ను కూడా సృష్టించాలి.

1. Storage Account‌ను సృష్టించడానికి ఈ ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    దీనికి బదులుగా `<storage_name>` మీ Storage Account‌కు ఒక పేరును ఇవ్వండి. Storage Account‌ను యాక్సెస్ చేయడానికి ఉపయోగించే URLలో భాగంగా ఉండటం వల్ల ఈ పేరు ప్రపంచవ్యాప్తంగా ప్రత్యేకంగా ఉండాలి. ఈ పేరులో చిన్న అక్షరాలు, సంఖ్యలు మాత్రమే ఉపయోగించవచ్చు; ఇతర అక్షరాలు అనుమతించబడవు. పేరు 24 అక్షరాలకు పరిమితం. ఉదాహరణకు `sms` వంటి పేరును ఉపయోగించి, చివరలో కొన్ని యాదృచ్ఛిక పదాలు లేదా మీ పేరు వంటి ప్రత్యేక గుర్తింపును జోడించండి.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App‌ను సృష్టించడానికి ఈ ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    దీనికి బదులుగా `<location>` మునుపటి పాఠంలో Resource Group‌ను సృష్టించేటప్పుడు ఉపయోగించిన స్థానాన్ని నమోదు చేయండి.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### పని - మీ అప్లికేషన్ సెట్టింగ్‌లను అప్‌లోడ్ చేయండి

మీరు Functions App‌ను అభివృద్ధి చేసినప్పుడు, కొన్ని సెట్టింగ్‌లను ఈ ఫైల్‌లో నిల్వ చేశారు `local.settings.json` మీ IoT Hub కోసం కనెక్షన్ స్ట్రింగ్‌లను ఉంచే ఫైల్. మీ కోడ్ వాటిని ఉపయోగించగలిగేలా, వీటిని Azureలోని మీ Function App యొక్క Application Settings‌లో నమోదు చేయాలి.

> 🎓 ఈ `local.settings.json` ఫైల్ స్థానిక అభివృద్ధి సెట్టింగ్‌ల కోసమే. వీటిని GitHub వంటి సోర్స్ కోడ్ నియంత్రణలో చేర్చకూడదు. క్లౌడ్‌కు అమలు చేసినప్పుడు Application Settings ఉపయోగించబడతాయి. Application Settings అనేవి క్లౌడ్‌లో హోస్ట్ చేయబడే కీ/విలువ జతలు. కోడ్‌లో లేదా మీ కోడ్‌ను IoT Hub‌కు కనెక్ట్ చేసేటప్పుడు రన్‌టైమ్ ద్వారా, వీటిని ఎన్విరాన్‌మెంట్ వేరియబుల్స్ నుంచి చదువుతారు.

1. ఇందులోని `IOT_HUB_CONNECTION_STRING` సెట్టింగ్‌ను Functions App Application Settings‌లో సెట్ చేయడానికి ఈ ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    దీనికి బదులుగా `<functions_app_name>` మీ Functions App‌కు ఉపయోగించిన పేరును నమోదు చేయండి.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. పై దశను మళ్లీ చేయండి, అయితే దీని విలువను సెట్ చేయండి `REGISTRY_MANAGER_CONNECTION_STRING` మీ `local.settings.json` ఫైల్‌లోని సంబంధిత విలువకు.

ఈ ఆదేశాలను అమలు చేసినప్పుడు, అవి Function App‌లోని అన్ని Application Settings‌ల జాబితాను కూడా చూపిస్తాయి. మీ విలువలు సరిగ్గా సెట్ అయ్యాయో లేదో తనిఖీ చేయడానికి దీన్ని ఉపయోగించవచ్చు.

> 💁 ఇప్పటికే దీని కోసం ఒక విలువ సెట్ అయి ఉండటం మీరు చూస్తారు `AzureWebJobsStorage`. మీ `local.settings.json` ఫైల్‌లో, ఇది స్థానిక స్టోరేజ్ ఎమ్యులేటర్‌ను ఉపయోగించేలా సెట్ చేయబడింది. మీరు Functions App‌ను సృష్టించినప్పుడు, Storage Account‌ను పరామితిగా అందించారు; ఈ సెట్టింగ్‌కు అది స్వయంచాలకంగా సెట్ అవుతుంది.

### పని - మీ Functions App‌ను క్లౌడ్‌కు అమలు చేయండి

ఇప్పుడు Functions App సిద్ధంగా ఉంది, కాబట్టి మీ కోడ్‌ను అమలు చేయవచ్చు.

1. మీ Functions App‌ను ప్రచురించడానికి VS Code టెర్మినల్ నుంచి ఈ ఆదేశాన్ని అమలు చేయండి:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    దీనికి బదులుగా `<functions_app_name>` మీ Functions App‌కు ఉపయోగించిన పేరును నమోదు చేయండి.

కోడ్ ప్యాకేజ్ చేయబడి Functions App‌కు పంపబడుతుంది. అక్కడ అది అమలు చేయబడి ప్రారంభమవుతుంది. కన్సోల్‌లో చాలా సమాచారం కనిపిస్తుంది; చివర్లో అమలు నిర్ధారణ, అమలు చేసిన ఫంక్షన్‌ల జాబితా ఉంటాయి. ఈ సందర్భంలో, ఆ జాబితాలో ట్రిగ్గర్ మాత్రమే ఉంటుంది.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

మీ IoT పరికరం నడుస్తోందని నిర్ధారించుకోండి. నేల తేమను సర్దుబాటు చేయడం ద్వారా లేదా సెన్సార్‌ను మట్టిలోకి, బయటికి కదపడం ద్వారా తేమ స్థాయిలను మార్చండి. నేల తేమ మారుతున్నప్పుడు రిలే ఆన్ మరియు ఆఫ్ అవడాన్ని మీరు చూస్తారు.

---

## 🚀 సవాలు

మునుపటి పాఠంలో, రిలే ఆన్‌లో ఉన్నప్పుడు, అది ఆఫ్ అయిన తర్వాత కొద్దిసేపు MQTT సందేశాల నుంచి అన్‌సబ్‌స్క్రైబ్ చేయడం ద్వారా రిలే సమయాన్ని నిర్వహించారు. ఇక్కడ ఈ పద్ధతిని ఉపయోగించలేరు — మీ IoT Hub ట్రిగ్గర్ నుంచి అన్‌సబ్‌స్క్రైబ్ చేయడం సాధ్యం కాదు.

మీ Functions App‌లో దీన్ని నిర్వహించడానికి మీరు ఉపయోగించగల వివిధ మార్గాల గురించి ఆలోచించండి.

## పాఠం తర్వాత క్విజ్

[పాఠం తర్వాత క్విజ్](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## పునశ్చరణ & స్వీయ అధ్యయనం

* సర్వర్‌లెస్ కంప్యూటింగ్ గురించి ఈ పేజీలో చదవండి: [వికీపీడియాలోని సర్వర్‌లెస్ కంప్యూటింగ్ పేజీ](https://wikipedia.org/wiki/Serverless_computing)
* కొన్ని మరిన్ని ఉదాహరణలతో సహా Azureలో సర్వర్‌లెస్‌ను ఉపయోగించడం గురించి ఈ కథనంలో చదవండి: [మీ IoT అవసరాల కోసం సర్వర్‌లెస్‌ను ఉపయోగించండి - Azure బ్లాగ్ పోస్ట్](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions గురించి ఈ ఛానెల్‌లో మరింత తెలుసుకోండి: [Azure Functions YouTube ఛానెల్](https://www.youtube.com/c/AzureFunctions)

## అసైన్‌మెంట్

[మాన్యువల్ రిలే నియంత్రణను జోడించండి](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->