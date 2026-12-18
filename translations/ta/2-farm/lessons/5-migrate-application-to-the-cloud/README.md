# உங்கள் பயன்பாட்டின் தர்க்கத்தை மேகத்துக்கு மாற்றுதல்

![இந்தப் பாடத்தின் சித்திரக் குறிப்புச் சுருக்கம்](../../../../../translated_images/ta/lesson-9.dfe99c8e891f48e1.webp)

> சித்திரக் குறிப்பு வரைந்தவர் [Nitya Narasimhan](https://github.com/nitya). பெரிதாகப் பார்க்கப் படத்தைக் கிளிக் செய்யவும்.


இந்தப் பாடம் கற்பிக்கப்பட்டது [IoT for Beginners Project 2 - Digital Agriculture தொடரின் ஒரு பகுதியாக](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) இலிருந்து [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![சர்வர்லெஸ் குறியீட்டைக் கொண்டு உங்கள் IoT சாதனத்தைக் கட்டுப்படுத்துதல்](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## பாடத்திற்கு முந்தைய வினாடிவினா

[பாடத்திற்கு முந்தைய வினாடிவினா](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## அறிமுகம்

கடந்த பாடத்தில், உங்கள் தாவர மண்ணின் ஈரப்பதத்தைக் கண்காணிப்பதையும் ரிலே கட்டுப்பாட்டையும் மேக அடிப்படையிலான IoT சேவையுடன் எவ்வாறு இணைப்பது என்பதை நீங்கள் கற்றுக்கொண்டீர்கள். அடுத்த படியாக, ரிலேவின் நேரத்தைக் கட்டுப்படுத்தும் சர்வர் குறியீட்டை மேகத்துக்கு மாற்ற வேண்டும். சர்வர்லெஸ் செயல்பாடுகளைப் பயன்படுத்தி இதை எவ்வாறு செய்வது என்பதை இந்தப் பாடத்தில் கற்றுக்கொள்வீர்கள்.

இந்தப் பாடத்தில் நாம் காண்பவை:

* [சர்வர்லெஸ் என்றால் என்ன?](#what-is-serverless)
* [சர்வர்லெஸ் பயன்பாட்டை உருவாக்குதல்](#create-a-serverless-application)
* [IoT Hub நிகழ்வு தூண்டியை உருவாக்குதல்](#create-an-iot-hub-event-trigger)
* [சர்வர்லெஸ் குறியீட்டிலிருந்து நேரடி முறை கோரிக்கைகளை அனுப்புதல்](#send-direct-method-requests-from-serverless-code)
* [உங்கள் சர்வர்லெஸ் குறியீட்டை மேகத்தில் பயன்படுத்துதல்](#deploy-your-serverless-code-to-the-cloud)

## சர்வர்லெஸ் என்றால் என்ன?

சர்வர்லெஸ் அல்லது சர்வர்லெஸ் கணினி என்பது, பல்வேறு வகையான நிகழ்வுகளுக்குப் பதிலளிக்கும் வகையில் மேகத்தில் இயங்கும் சிறிய குறியீட்டுத் தொகுதிகளை உருவாக்குவதாகும். நிகழ்வு நிகழும்போது, உங்கள் குறியீடு இயங்கி, அந்த நிகழ்வைப் பற்றிய தரவு அதற்கு வழங்கப்படும். வலைக் கோரிக்கைகள், வரிசையில் சேர்க்கப்படும் செய்திகள், தரவுத்தளத்தில் ஏற்படும் தரவு மாற்றங்கள் அல்லது IoT சாதனங்கள் IoT சேவைக்கு அனுப்பும் செய்திகள் உள்ளிட்ட பல்வேறு விஷயங்களிலிருந்து இந்த நிகழ்வுகள் வரலாம்.

![IoT சேவையிலிருந்து சர்வர்லெஸ் சேவைக்கு அனுப்பப்படும் நிகழ்வுகள், ஒரே நேரத்தில் பல செயல்பாடுகளால் செயலாக்கப்படுகின்றன](../../../../../translated_images/ta/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 நீங்கள் இதற்கு முன் தரவுத்தளத் தூண்டிகளைப் பயன்படுத்தியிருந்தால், ஒரு வரிசையைச் செருகுவது போன்ற நிகழ்வால் குறியீடு தூண்டப்படுவதை இதேபோன்றதாகக் கருதலாம்.

![ஒரே நேரத்தில் பல நிகழ்வுகள் அனுப்பப்படும்போது, அவற்றையெல்லாம் ஒரே நேரத்தில் இயக்க சர்வர்லெஸ் சேவை விரிவடைகிறது](../../../../../translated_images/ta/serverless-scaling.f8c769adf0413fd1.webp)

நிகழ்வு நிகழும்போது மட்டுமே உங்கள் குறியீடு இயங்கும்; மற்ற நேரங்களில் அது தொடர்ந்து இயங்கிக்கொண்டிருக்காது. நிகழ்வு நிகழ்ந்ததும், உங்கள் குறியீடு ஏற்றப்பட்டு இயங்கும். இதனால் சர்வர்லெஸ் மிகவும் விரிவாக்கக்கூடியதாகிறது — ஒரே நேரத்தில் பல நிகழ்வுகள் நிகழ்ந்தால், மேகச் சேவை வழங்குநர் தங்களிடம் கிடைக்கும் சேவையகங்களில், உங்களுக்குத் தேவையான அளவு முறை உங்கள் செயல்பாட்டை ஒரே நேரத்தில் இயக்கலாம். இதன் குறைபாடு என்னவென்றால், நிகழ்வுகளுக்கிடையே தகவலைப் பகிர வேண்டுமெனில், அதை நினைவகத்தில் சேமிப்பதற்குப் பதிலாக தரவுத்தளம் போன்ற ஓரிடத்தில் சேமிக்க வேண்டும்.

நிகழ்வைப் பற்றிய விவரங்களை அளவுருவாகப் பெறும் செயல்பாடாக உங்கள் குறியீடு எழுதப்படுகிறது. இந்தச் சர்வர்லெஸ் செயல்பாடுகளை எழுதப் பல்வேறு நிரலாக்க மொழிகளைப் பயன்படுத்தலாம்.

> 🎓 சர்வர்லெஸ் என்பது Functions as a service என்றும் அழைக்கப்படுகிறது (FaaS) ஏனெனில் ஒவ்வொரு நிகழ்வு தூண்டியும் குறியீட்டில் ஒரு செயல்பாடாகச் செயல்படுத்தப்படுகிறது.

பெயர் அப்படியிருந்தாலும், சர்வர்லெஸ் உண்மையில் சேவையகங்களைப் பயன்படுத்துகிறது. இந்தப் பெயருக்குக் காரணம், உங்கள் குறியீட்டை இயக்கத் தேவைப்படும் சேவையகங்களைப் பற்றி உருவாக்குநரான நீங்கள் கவலைப்பட வேண்டியதில்லை; ஒரு நிகழ்வுக்குப் பதிலளிக்கும் வகையில் உங்கள் குறியீடு இயங்குகிறதா என்பதே முக்கியம். மேகச் சேவை வழங்குநரிடம் ஒரு சர்வர்லெஸ் *இயக்கச்சூழல்* உங்கள் குறியீட்டை இயக்கத் தேவையான சேவையக ஒதுக்கீடு, பிணையம், சேமிப்பகம், CPU, நினைவகம் மற்றும் பிற அனைத்தையும் நிர்வகிக்கிறது. இந்த மாதிரியில் சேவைக்கு ஒவ்வொரு சேவையகத்திற்கும் கட்டணம் செலுத்த முடியாது; ஏனெனில் குறிப்பிட்ட சேவையகம் என்று எதுவும் இல்லை. அதற்குப் பதிலாக, உங்கள் குறியீடு இயங்கும் நேரத்துக்கும் பயன்படுத்தப்படும் நினைவகத்தின் அளவுக்கும் கட்டணம் செலுத்துவீர்கள்.

> 💰 மேகத்தில் குறியீட்டை இயக்குவதற்கான மிகக் குறைந்த செலவுள்ள வழிகளில் சர்வர்லெஸும் ஒன்று. எடுத்துக்காட்டாக, இதை எழுதும் நேரத்தில், ஒரு மேகச் சேவை வழங்குநர் உங்கள் சர்வர்லெஸ் செயல்பாடுகள் அனைத்தையும் சேர்த்து மாதத்திற்கு 1,000,000 முறை இயங்குவதற்குக் கட்டணம் வசூலிப்பதில்லை; அதற்கு மேல், ஒவ்வொரு 1,000,000 செயலாக்கங்களுக்கும் US$0.20 கட்டணம் வசூலிக்கிறார். உங்கள் குறியீடு இயங்காதபோது, நீங்கள் கட்டணம் செலுத்தமாட்டீர்கள்.

IoT உருவாக்குநராகிய உங்களுக்கு, சர்வர்லெஸ் மாதிரி மிகவும் பொருத்தமானது. மேகத்தில் வழங்கப்படும் உங்கள் IoT சேவையுடன் இணைக்கப்பட்டுள்ள எந்த IoT சாதனத்திலிருந்தும் அனுப்பப்படும் செய்திகளுக்குப் பதிலளிக்கும் வகையில் அழைக்கப்படும் ஒரு செயல்பாட்டை நீங்கள் எழுதலாம். அனுப்பப்படும் எல்லாச் செய்திகளையும் உங்கள் குறியீடு கையாளும்; ஆனால் தேவைப்படும்போது மட்டுமே இயங்கும்.

✅ MQTT வழியாகச் செய்திகளைக் கேட்கும் சர்வர் குறியீடாக நீங்கள் எழுதிய குறியீட்டை மீண்டும் பாருங்கள். சர்வர்லெஸைப் பயன்படுத்தி இது மேகத்தில் எவ்வாறு இயங்கும்? சர்வர்லெஸ் கணினியை ஆதரிக்கக் குறியீட்டை எவ்வாறு மாற்றலாம் என்று நினைக்கிறீர்கள்?

> 💁 குறியீட்டை இயக்குவதோடு மட்டுமல்லாமல், சர்வர்லெஸ் மாதிரி பிற மேகச் சேவைகளுக்கும் விரிவடைந்து வருகிறது. எடுத்துக்காட்டாக, சர்வர்லெஸ் விலை மாதிரியில் மேகத்தில் சர்வர்லெஸ் தரவுத்தளங்கள் கிடைக்கின்றன. தரவுத்தளத்தில் செய்யப்படும் வினவல் அல்லது செருகல் போன்ற ஒவ்வொரு கோரிக்கைக்கும் கட்டணம் செலுத்துவீர்கள். பொதுவாக, கோரிக்கையை நிறைவேற்றச் செய்யப்படும் வேலையின் அளவை அடிப்படையாகக் கொண்டு விலை நிர்ணயிக்கப்படுகிறது. எடுத்துக்காட்டாக, முதன்மை விசையைப் பயன்படுத்தி ஒரு வரிசையை மட்டும் தேர்ந்தெடுப்பதற்கான செலவு, பல அட்டவணைகளை இணைத்து ஆயிரக்கணக்கான வரிசைகளை வழங்கும் சிக்கலான செயல்பாட்டைவிடக் குறைவாக இருக்கும்.

## சர்வர்லெஸ் பயன்பாட்டை உருவாக்குதல்

Microsoft வழங்கும் சர்வர்லெஸ் கணினிச் சேவை Azure Functions எனப்படுகிறது.

![Azure Functions சின்னம்](../../../../../translated_images/ta/azure-functions-logo.1cfc8e3204c9c44a.webp)

கீழேயுள்ள சிறிய காணொளியில் Azure Functions பற்றிய சுருக்கம் உள்ளது

[![Azure Functions பற்றிய சுருக்கக் காணொளி](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 காணொளியைப் பார்க்க மேலே உள்ள படத்தைக் கிளிக் செய்யவும்

சிறிது நேரம் ஒதுக்கி, Azure Functions பற்றிய சுருக்கத்தைப் படித்து ஆய்வு செய்யவும் [Microsoft Azure Functions ஆவணத்தில்](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions எழுத, முதலில் நீங்கள் விரும்பும் மொழியில் Azure Functions செயலியைத் தொடங்க வேண்டும். இயல்பாகவே Azure Functions Python, JavaScript, TypeScript, C#, F#, Java மற்றும் Powershell ஆகியவற்றை ஆதரிக்கிறது. Python-இல் Azure Functions செயலியை எழுதுவது எப்படி என்பதை இந்தப் பாடத்தில் கற்றுக்கொள்வீர்கள்.

> 💁 HTTP கோரிக்கைகளை ஆதரிக்கும் எந்த மொழியிலும், COBOL போன்ற பழைய மொழிகளிலும் உங்கள் செயல்பாடுகளை எழுத Azure Functions தனிப்பயன் கையாளிகளையும் ஆதரிக்கிறது.

Functions செயலிகளில் ஒன்று அல்லது அதற்கு மேற்பட்ட *தூண்டிகள்* — நிகழ்வுகளுக்குப் பதிலளிக்கும் செயல்பாடுகள் — இருக்கும். ஒரு Functions செயலிக்குள் பல தூண்டிகளை வைத்திருக்கலாம்; அவை அனைத்தும் பொதுவான உள்ளமைவைப் பகிர்ந்துகொள்ளும். எடுத்துக்காட்டாக, உங்கள் Functions செயலிக்கான உள்ளமைவு கோப்பில் IoT Hub-இன் இணைப்பு விவரங்களை வைத்திருக்கலாம்; செயலியில் உள்ள அனைத்துச் செயல்பாடுகளும் இதைப் பயன்படுத்தி இணைந்து நிகழ்வுகளைக் கேட்கலாம்.

### பணி - Azure Functions கருவிகளை நிறுவுதல்

> இதை எழுதும் நேரத்தில், Python திட்டங்களுடன் Apple Silicon-இல் Azure Functions குறியீட்டுக் கருவிகள் முழுமையாகச் செயல்படவில்லை. அதற்குப் பதிலாக Intel அடிப்படையிலான Mac, Windows PC அல்லது Linux PC-ஐப் பயன்படுத்த வேண்டும்.

Azure Functions-இன் சிறந்த அம்சங்களில் ஒன்று, அவற்றை உள்ளூரிலேயே இயக்கலாம் என்பதாகும். மேகத்தில் பயன்படுத்தப்படும் அதே இயக்கச்சூழலை உங்கள் கணினியிலும் இயக்கலாம்; இதனால் IoT செய்திகளுக்குப் பதிலளிக்கும் குறியீட்டை எழுதி, உள்ளூரிலேயே இயக்க முடியும். நிகழ்வுகள் கையாளப்படும்போது உங்கள் குறியீட்டை பிழைத்திருத்தமும் செய்யலாம். குறியீடு சரியாக இருப்பதாக நீங்கள் திருப்தியடைந்ததும், அதை மேகத்தில் பயன்படுத்தலாம்.

Azure Functions கருவிகள் CLI ஆகக் கிடைக்கின்றன; அவை Azure Functions Core Tools எனப்படுகின்றன.

1. வழிமுறைகளைப் பின்பற்றி Azure Functions core tools-ஐ நிறுவவும் [Azure Functions Core Tools ஆவணத்தில்](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code-க்கான Azure Functions நீட்சியை நிறுவவும். Azure செயல்பாடுகளை உருவாக்குதல், பிழைத்திருத்தம் செய்தல் மற்றும் பயன்படுத்துதல் ஆகியவற்றுக்கு இந்த நீட்சி ஆதரவளிக்கிறது. பார்க்கவும் [Azure Functions நீட்சி ஆவணத்தை](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Code-இல் இந்த நீட்சியை நிறுவுவதற்கான வழிமுறைகளுக்கு.

உங்கள் Azure Functions செயலியை மேகத்தில் பயன்படுத்தும்போது, பயன்பாட்டுக் கோப்புகள் மற்றும் பதிவு கோப்புகள் போன்றவற்றைச் சேமிக்கச் சிறிதளவு மேகச் சேமிப்பகத்தைப் பயன்படுத்த வேண்டும். உங்கள் Functions செயலியை உள்ளூரில் இயக்கும்போதும், மேகச் சேமிப்பகத்துடன் இணைக்க வேண்டும். ஆனால் உண்மையான மேகச் சேமிப்பகத்தைப் பயன்படுத்துவதற்குப் பதிலாக, [Azurite](https://github.com/Azure/Azurite)எனப்படும் சேமிப்பக முன்மாதிரியைப் பயன்படுத்தலாம். இது உள்ளூரில் இயங்கினாலும், மேகச் சேமிப்பகம்போலச் செயல்படும்.

> 🎓 Azure-இல், Azure Functions பயன்படுத்தும் சேமிப்பகம் Azure Storage Account ஆகும். இந்தக் கணக்குகளில் கோப்புகள், blobs, அட்டவணைகளில் உள்ள தரவு அல்லது வரிசைகளில் உள்ள தரவைச் சேமிக்கலாம். Functions செயலி, வலைச் செயலி போன்ற பல செயலிகளுக்கு ஒரே சேமிப்பகக் கணக்கைப் பகிர்ந்து பயன்படுத்தலாம்.

1. Azurite என்பது Node.js செயலி; எனவே Node.js-ஐ நிறுவ வேண்டும். பதிவிறக்கம் மற்றும் நிறுவல் வழிமுறைகளைப் பெற [Node.js இணையதளத்தைப் பார்க்கவும்](https://nodejs.org/). Mac பயன்படுத்தினால், இதை இதிலிருந்தும் நிறுவலாம் [Homebrew](https://formulae.brew.sh/formula/node).

1. பின்வரும் கட்டளையைப் பயன்படுத்தி Azurite-ஐ நிறுவவும் (`npm` Node.js-ஐ நிறுவும்போது நிறுவப்படும் ஒரு கருவி):

    ```sh
    npm install -g azurite
    ```

1. எனப்படும் ஒரு கோப்புறையை உருவாக்கவும் `azurite` தரவைச் சேமிக்க Azurite அதைப் பயன்படுத்தும்:

    ```sh
    mkdir azurite
    ```

1. இந்தப் புதிய கோப்புறையை வழங்கி Azurite-ஐ இயக்கவும்:

    ```sh
    azurite --location azurite
    ```

    Azurite சேமிப்பக முன்மாதிரி தொடங்கி, உள்ளூர் Functions இயக்கச்சூழல் அதனுடன் இணைவதற்குத் தயாராகும்.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### பணி - Azure Functions திட்டத்தை உருவாக்குதல்

புதிய Functions செயலியை உருவாக்க Azure Functions CLI-ஐப் பயன்படுத்தலாம்.

1. உங்கள் Functions செயலிக்காக ஒரு கோப்புறையை உருவாக்கி அதற்குள் செல்லவும். அதற்கு இந்தப் பெயரிடவும் `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. இந்தக் கோப்புறைக்குள் Python மெய்நிகர் சூழலை உருவாக்கவும்:

    ```sh
    python3 -m venv .venv
    ```

1. மெய்நிகர் சூழலைச் செயல்படுத்தவும்:

    * Windows-இல்:
        * Command Prompt-ஐ அல்லது Windows Terminal வழியாக Command Prompt-ஐப் பயன்படுத்தினால், இதை இயக்கவும்:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell-ஐப் பயன்படுத்தினால், இதை இயக்கவும்:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS அல்லது Linux-இல் இதை இயக்கவும்:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 மெய்நிகர் சூழலை உருவாக்கும் கட்டளையை இயக்கிய அதே இடத்திலிருந்து இந்தக் கட்டளைகளை இயக்க வேண்டும். நீங்கள் ஒருபோதும் `.venv` கோப்புறைக்குள் செல்ல வேண்டியதில்லை; மெய்நிகர் சூழலைச் செயல்படுத்தும் கட்டளையையும், தொகுப்புகளை நிறுவ அல்லது குறியீட்டை இயக்கும் கட்டளைகளையும், மெய்நிகர் சூழலை உருவாக்கியபோது இருந்த கோப்புறையிலிருந்தே எப்போதும் இயக்க வேண்டும்.

1. இந்தக் கோப்புறையில் Functions செயலியை உருவாக்க, பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    இது தற்போதைய கோப்புறைக்குள் மூன்று கோப்புகளை உருவாக்கும்:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. இந்த `local.settings.json` கோப்பில், Functions செயலி பயன்படுத்தும் சேமிப்பகக் கணக்கிற்கான அமைப்பு உள்ளது. இயல்பாக இந்த அமைப்பு காலியாக இருக்கும்; எனவே இதற்கு மதிப்பு அமைக்க வேண்டும். Azurite உள்ளூர் சேமிப்பக முன்மாதிரியுடன் இணைக்க, இந்த மதிப்பை பின்வருமாறு அமைக்கவும்:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. தேவையான Pip தொகுப்புகளை requirements கோப்பைப் பயன்படுத்தி நிறுவவும்:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 தேவையான Pip தொகுப்புகள் இந்தக் கோப்பில் இருக்க வேண்டும். அப்போதுதான் Functions செயலி மேகத்தில் பயன்படுத்தப்படும்போது, சரியான தொகுப்புகள் நிறுவப்படுவதை இயக்கச்சூழல் உறுதிசெய்ய முடியும்.

1. எல்லாம் சரியாகச் செயல்படுகிறதா எனச் சோதிக்க, Functions இயக்கச்சூழலைத் தொடங்கலாம். இதைச் செய்யப் பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    func start
    ```

    இயக்கச்சூழல் தொடங்குவதையும், எந்த வேலைச் செயல்பாடுகளையும் அது கண்டறியவில்லை எனத் தெரிவிப்பதையும் காண்பீர்கள் (தூண்டிகள்).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ஃபயர்வால் அறிவிப்பு வந்தால், அணுகலை வழங்கவும்; ஏனெனில் `func` பயன்பாட்டால் உங்கள் பிணையத்திலிருந்து படிக்கவும் அதில் எழுதவும் முடியும் வகையில் இருக்க வேண்டும்.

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
    > Functions செயலி சரியாகத் தொடங்கி, இயங்கும் செயல்பாடுகளைப் பட்டியலிட்டால், இவற்றைப் புறக்கணிக்கலாம். இதில் குறிப்பிட்டுள்ளபடி, [Microsoft Docs Q&A-இல் உள்ள இந்தக் கேள்வியைப் போல](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) இதையும் புறக்கணிக்கலாம்.

1. அழுத்துவதன் மூலம் Functions செயலியை நிறுத்தவும் `ctrl+c`.

1. தற்போதைய கோப்புறையை VS Code-இல் திறக்கவும்; அதற்காக VS Code-ஐத் திறந்து இந்தக் கோப்புறையைத் திறக்கலாம் அல்லது பின்வருவதை இயக்கலாம்:

    ```sh
    code .
    ```

    VS Code உங்கள் Functions திட்டத்தைக் கண்டறிந்து, பின்வருமாறு அறிவிப்பைக் காட்டும்:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![அறிவிப்பு](../../../../../translated_images/ta/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code முனையத்தில் Python மெய்நிகர் சூழல் இயங்கிக்கொண்டிருப்பதை உறுதிப்படுத்தவும். தேவைப்பட்டால் அதை நிறுத்திவிட்டு மீண்டும் தொடங்கவும்.

## IoT Hub நிகழ்வு தூண்டியை உருவாக்குதல்

Functions பயன்பாடு என்பது உங்கள் சர்வர்லெஸ் குறியீட்டின் அடிப்படை அமைப்பாகும். IoT Hub நிகழ்வுகளுக்குப் பதிலளிக்க, இந்தப் பயன்பாட்டில் IoT Hub தூண்டியைச் சேர்க்கலாம். இந்தத் தூண்டி, IoT Hub-க்கு அனுப்பப்படும் செய்திகளின் தொடருடன் இணைந்து அவற்றுக்குப் பதிலளிக்க வேண்டும். இந்தச் செய்தித் தொடரைப் பெற, உங்கள் தூண்டி IoT Hub-களின் *Event Hub-இணக்கமான endpoint-களுடன்*.

IoT Hub என்பது Azure Event Hubs எனப்படும் மற்றொரு Azure சேவையை அடிப்படையாகக் கொண்டது. Event Hubs என்பது செய்திகளை அனுப்பவும் பெறவும் உதவும் சேவையாகும்; IoT Hub, IoT சாதனங்களுக்கான அம்சங்களைச் சேர்த்து இதை விரிவுபடுத்துகிறது. IoT Hub-இலிருந்து செய்திகளைப் படிக்க இணைக்கும் முறை, Event Hubs-ஐப் பயன்படுத்தும்போதும் ஒன்றுதான்.

✅ ஆராயுங்கள்: Event Hubs பற்றிய மேலோட்டத்தைப் படிக்கவும்: [Azure Event Hubs ஆவணங்கள்](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). அடிப்படை அம்சங்கள் IoT Hub-இன் அம்சங்களுடன் எவ்வாறு ஒப்பிடுகின்றன?

IoT சாதனம் IoT Hub-உடன் இணைய, அனுமதிக்கப்பட்ட சாதனங்கள் மட்டுமே இணைய முடியும் என்பதை உறுதிப்படுத்தும் ரகசிய விசையைப் பயன்படுத்த வேண்டும். செய்திகளைப் படிக்க இணைக்கும்போதும் இதுவே பொருந்தும்; உங்கள் குறியீட்டுக்கு ரகசிய விசையையும் IoT Hub பற்றிய விவரங்களையும் கொண்ட இணைப்புச் சரம் தேவைப்படும்.

> 💁 இயல்புநிலை இணைப்புச் சரத்தில் **iothubowner** அனுமதிகள் உள்ளன. இதைப் பயன்படுத்தும் எந்தக் குறியீட்டுக்கும் IoT Hub-இல் முழு அனுமதிகள் கிடைக்கும். சிறந்தது, தேவையான மிகக் குறைந்த அளவிலான அனுமதிகளுடன் இணைவதாகும். இது அடுத்த பாடத்தில் விளக்கப்படும்.

உங்கள் தூண்டி இணைந்ததும், IoT Hub-க்கு அனுப்பப்படும் ஒவ்வொரு செய்திக்கும், அதை எந்தச் சாதனம் அனுப்பியிருந்தாலும், செயல்பாட்டுக்குள் உள்ள குறியீடு அழைக்கப்படும். செய்தி ஒரு அளவுருவாகத் தூண்டிக்கு வழங்கப்படும்.

### பணி - Event Hub-இணக்கமான endpoint-இன் இணைப்புச் சரத்தைப் பெறுதல்

1. IoT Hub-இன் Event Hub-இணக்கமான endpoint-க்கான இணைப்புச் சரத்தைப் பெற, VS Code முனையத்தில் பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    இதற்குப் பதிலாக `<hub_name>` உங்கள் IoT Hub-க்குப் பயன்படுத்திய பெயரை இடவும்.

1. VS Code-இல், `local.settings.json` கோப்பைத் திறக்கவும். பின்வரும் கூடுதல் மதிப்பை `Values` பிரிவுக்குள் சேர்க்கவும்:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    இதற்குப் பதிலாக `<connection string>` முந்தைய படியிலிருந்து பெற்ற மதிப்பை இடவும். இது சரியான JSON ஆக இருக்க, மேலுள்ள வரிக்குப் பிறகு காற்புள்ளியைச் சேர்க்க வேண்டும்.

### பணி - நிகழ்வு தூண்டியை உருவாக்குதல்

இப்போது நிகழ்வு தூண்டியை உருவாக்க நீங்கள் தயாராக உள்ளீர்கள்.

1. VS Code முனையத்தில், `soil-moisture-trigger` கோப்புறைக்குள் இருந்து பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    இது `iot-hub-trigger`எனப்படும் புதிய Function-ஐ உருவாக்கும். தூண்டி IoT Hub-இல் உள்ள Event Hub-இணக்கமான endpoint-உடன் இணைவதால், நீங்கள் Event Hub தூண்டியைப் பயன்படுத்தலாம். IoT Hub-க்கெனத் தனியான தூண்டி எதுவும் இல்லை.

இது `soil-moisture-trigger` கோப்புறைக்குள் `iot-hub-trigger` எனப்படும் கோப்புறையை உருவாக்கும்; அதில் இந்தச் செயல்பாடு இருக்கும். இந்தக் கோப்புறையில் பின்வரும் கோப்புகள் இருக்கும்:

* `__init__.py` - தூண்டியைக் கொண்ட Python குறியீட்டுக் கோப்பு இது. இந்தக் கோப்புறையை Python தொகுதியாக மாற்ற, வழக்கமான Python கோப்புப் பெயரிடும் மரபைப் பயன்படுத்துகிறது.

    இந்தக் கோப்பில் பின்வரும் குறியீடு இருக்கும்:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    தூண்டியின் மையப்பகுதி `main` செயல்பாடு ஆகும். IoT Hub-இலிருந்து வரும் நிகழ்வுகளுடன் அழைக்கப்படுவது இந்தச் செயல்பாடுதான். இந்தச் செயல்பாட்டில் `event` எனப்படும் அளவுரு உள்ளது; அதில் ஒரு `EventHubEvent`உள்ளது. IoT Hub-க்கு ஒவ்வொரு முறையும் செய்தி அனுப்பப்படும்போது, அந்தச் செய்தியை `event`ஆகவும், முந்தைய பாடத்தில் நீங்கள் பார்த்த குறிப்புகளுக்கு இணையான பண்புகளையும் கொண்டதாகவும் வழங்கி இந்தச் செயல்பாடு அழைக்கப்படும்.

    The core of this function logs the event.

* `function.json` - இதில் தூண்டிக்கான உள்ளமைவு உள்ளது. முக்கிய உள்ளமைவு `bindings`எனப்படும் பிரிவில் உள்ளது. Azure Functions-க்கும் பிற Azure சேவைகளுக்கும் இடையிலான இணைப்பே binding எனப்படும். இந்தச் செயல்பாட்டில் Event Hub-க்கான உள்ளீட்டு binding உள்ளது - இது Event Hub-உடன் இணைந்து தரவைப் பெறுகிறது.

    > 💁 வெளியீட்டு binding-களையும் அமைக்கலாம்; அப்போது ஒரு செயல்பாட்டின் வெளியீடு மற்றொரு சேவைக்கு அனுப்பப்படும். எடுத்துக்காட்டாக, தரவுத்தளத்துக்கு வெளியீட்டு binding-ஐச் சேர்த்து, செயல்பாட்டிலிருந்து IoT Hub நிகழ்வைத் திருப்பி அனுப்பலாம்; அது தானாகவே தரவுத்தளத்தில் சேர்க்கப்படும்.

    ✅ ஆராயுங்கள்: binding-கள் பற்றி படிக்கவும்: [Azure Functions தூண்டிகள் மற்றும் binding-கள் பற்றிய கருத்துகள் ஆவணம்](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    இந்த `bindings` பிரிவில் binding-க்கான உள்ளமைவு உள்ளது. கவனிக்க வேண்டிய மதிப்புகள்:

  * `"type": "eventHubTrigger"` - Event Hub-இலிருந்து வரும் நிகழ்வுகளைக் கவனிக்க வேண்டும் என்று இது செயல்பாட்டுக்குத் தெரிவிக்கிறது
  * `"name": "events"` - Event Hub நிகழ்வுகளுக்குப் பயன்படுத்த வேண்டிய அளவுருப் பெயர் இது. Python குறியீட்டில் உள்ள `main` செயல்பாட்டின் அளவுருப் பெயருடன் இது பொருந்துகிறது.
  * `"direction": "in"` - இது ஓர் உள்ளீட்டு binding; Event Hub-இலிருந்து தரவு செயல்பாட்டுக்குள் வருகிறது
  * `"connection": ""` - இணைப்புச் சரத்தைப் படிப்பதற்கான அமைப்பின் பெயரை இது வரையறுக்கிறது. உள்ளூரில் இயக்கும்போது, இந்த அமைப்பின் மதிப்பை `local.settings.json` கோப்பிலிருந்து படிக்கும்.

    > 💁 இணைப்புச் சரத்தை `function.json` கோப்பில் சேமிக்க முடியாது; அதை அமைப்புகளிலிருந்து படிக்க வேண்டும். இதன் மூலம் இணைப்புச் சரத்தைத் தவறுதலாக வெளிப்படுத்துவதைத் தடுக்கலாம்.

1. இதன் காரணமாக [Azure Functions வார்ப்புருவில் உள்ள ஒரு பிழை](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` இல் உள்ள `cardinality` புலத்துக்கு தவறான மதிப்பு உள்ளது. இந்தப் புலத்தின் மதிப்பை `many` என்பதிலிருந்து `one`:

    ```json
    "cardinality": "one",
    ```

1. மதிப்பைப் புதுப்பிக்கவும் `"connection"` இல் உள்ள `function.json` கோப்பில் உள்ள மதிப்பை, நீங்கள் `local.settings.json` கோப்பில் சேர்த்த புதிய மதிப்பைச் சுட்டுமாறு அமைக்கவும்:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 நினைவில் கொள்ளுங்கள் - இது அமைப்பைச் சுட்ட வேண்டும்; உண்மையான இணைப்புச் சரத்தைக் கொண்டிருக்கக் கூடாது.

1. இணைப்புச் சரத்தில் `eventHubName` மதிப்பு உள்ளது. எனவே, `function.json` கோப்பில் இதற்கான மதிப்பை நீக்க வேண்டும். இந்த மதிப்பை வெற்று சரமாக மாற்றவும்:

    ```json
    "eventHubName": "",
    ```

### பணி - நிகழ்வு தூண்டியை இயக்குதல்

1. IoT Hub நிகழ்வு கண்காணிப்பை இயக்கவில்லை என்பதை உறுதிப்படுத்தவும். இது Functions பயன்பாட்டுடன் ஒரே நேரத்தில் இயங்கினால், Functions பயன்பாட்டால் இணைந்து நிகழ்வுகளைப் பெற முடியாது.

    > 💁 பல பயன்பாடுகள், வெவ்வேறு *நுகர்வோர் குழுக்களைப்*. பயன்படுத்தி IoT Hub endpoint-களுடன் இணையலாம். இவை பின்னர் வரும் பாடத்தில் விளக்கப்படும்.

1. Functions பயன்பாட்டை இயக்க, VS Code முனையத்தில் பின்வரும் கட்டளையை இயக்கவும்

    ```sh
    func start
    ```

    Functions பயன்பாடு தொடங்கும்; மேலும் `iot-hub-trigger` செயல்பாட்டைக் கண்டறியும். கடந்த நாளில் IoT Hub-க்கு ஏற்கெனவே அனுப்பப்பட்டுள்ள நிகழ்வுகளையும் அது செயலாக்கும்.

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

    செயல்பாட்டுக்கான ஒவ்வொரு அழைப்பும் வெளியீட்டில் ஒரு `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` தொகுதியால் சூழப்பட்டிருக்கும்; இதன்மூலம் ஒவ்வொரு செயல்பாட்டு அழைப்பிலும் எத்தனை செய்திகள் செயலாக்கப்பட்டன என்பதைப் பார்க்கலாம்.

1. உங்கள் IoT சாதனம் இயங்கிக்கொண்டிருப்பதை உறுதிப்படுத்தவும். Functions பயன்பாட்டில் புதிய மண் ஈரப்பதச் செய்திகள் தோன்றுவதைப் பார்ப்பீர்கள்.

1. Functions பயன்பாட்டை நிறுத்திவிட்டு மீண்டும் தொடங்கவும். அது ஏற்கெனவே செயலாக்கிய செய்திகளை மீண்டும் செயலாக்காது; புதிய செய்திகளை மட்டுமே செயலாக்கும்.

> 💁 VS Code-லும் உங்கள் Functions-ஐப் பிழைத்திருத்தலாம். ஒவ்வொரு குறியீட்டு வரியின் தொடக்கத்திலுள்ள ஓரத்தில் கிளிக் செய்வதன் மூலம் அல்லது ஒரு வரியில் கர்சரை வைத்து *இயக்கு -> நிறுத்துப்புள்ளியை மாற்று*, என்பதைத் தேர்ந்தெடுப்பதன் மூலம் நிறுத்துப்புள்ளிகளை அமைக்கலாம்; அல்லது `F9`என்பதை அழுத்தலாம். தேர்ந்தெடுப்பதன் மூலம் பிழைத்திருத்தியைத் தொடங்கலாம்: *இயக்கு -> பிழைத்திருத்தத்தைத் தொடங்கு*, என்பதை அழுத்தி, `F5`அல்லது *இயக்கு மற்றும் பிழைத்திருத்தம்* பலகையைத் தேர்ந்தெடுத்து, **பிழைத்திருத்தத்தைத் தொடங்கு** பொத்தானைத் தேர்ந்தெடுக்கவும். இதன்மூலம் செயலாக்கப்படும் நிகழ்வுகளின் விவரங்களைக் காணலாம்.

#### சிக்கல்களைத் தீர்த்தல்

* பின்வரும் பிழை ஏற்பட்டால்:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite இயங்கிக்கொண்டிருப்பதையும், `AzureWebJobsStorage` அமைப்பை `local.settings.json` கோப்பில் `UseDevelopmentStorage=true`.

* என அமைத்திருப்பதையும் சரிபார்க்கவும். பின்வரும் பிழை ஏற்பட்டால்:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    அமைப்பை `cardinality` கோப்பில் `function.json` என அமைத்திருப்பதைச் சரிபார்க்கவும். பின்வரும் பிழை ஏற்பட்டால்: `one`.

* அமைப்பை

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    கோப்பில் `eventHubName` என அமைத்திருப்பதைச் சரிபார்க்கவும். `function.json` கோப்பில் வெற்று சரமாக அமைத்திருப்பதைச் சரிபார்க்கவும்.

## சர்வர்லெஸ் குறியீட்டிலிருந்து நேரடி முறை கோரிக்கைகளை அனுப்புதல்

இதுவரை, Event Hub-இணக்கமான endpoint-ஐப் பயன்படுத்தி உங்கள் Functions பயன்பாடு IoT Hub-இலிருந்து வரும் செய்திகளைக் கவனித்து வருகிறது. இப்போது IoT சாதனத்துக்கு கட்டளைகளை அனுப்ப வேண்டும். IoT Hub-உடன் வேறொரு இணைப்பைப் பயன்படுத்தி இதைச் செய்யலாம்; அது *Registry Manager*. Registry Manager என்பது IoT Hub-இல் பதிவுசெய்யப்பட்டுள்ள சாதனங்களைக் காணவும், கிளவுடிலிருந்து சாதனத்துக்கு அனுப்பும் செய்திகள், நேரடி முறை கோரிக்கைகள் அல்லது சாதன இரட்டையைப் புதுப்பித்தல் வழியாக அந்தச் சாதனங்களுடன் தொடர்புகொள்ளவும் உதவும் கருவியாகும். IoT Hub-இலிருந்து IoT சாதனங்களைப் பதிவுசெய்யவும், புதுப்பிக்கவும் அல்லது நீக்கவும் இதைப் பயன்படுத்தலாம்.

Registry Manager-உடன் இணைக்க, உங்களுக்கு இணைப்புச் சரம் தேவை.

### பணி - Registry Manager இணைப்புச் சரத்தைப் பெறுதல்

1. இணைப்புச் சரத்தைப் பெற, பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    இதற்குப் பதிலாக `<hub_name>` உங்கள் IoT Hub-க்குப் பயன்படுத்திய பெயரை இடவும்.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code-இல், `local.settings.json` கோப்பைத் திறக்கவும். பின்வரும் கூடுதல் மதிப்பை `Values` பிரிவுக்குள் சேர்க்கவும்:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    இதற்குப் பதிலாக `<connection string>` முந்தைய படியிலிருந்து பெற்ற மதிப்பை இடவும். இது சரியான JSON ஆக இருக்க, மேலுள்ள வரிக்குப் பிறகு காற்புள்ளியைச் சேர்க்க வேண்டும்.

### பணி - சாதனத்துக்கு நேரடி முறை கோரிக்கையை அனுப்புதல்

1. Registry Manager-க்கான SDK, Pip தொகுப்பின் வழியாகக் கிடைக்கிறது. இந்தத் தொகுப்பைச் சார்பாகச் சேர்க்க, `requirements.txt` கோப்பில் பின்வரும் வரியைச் சேர்க்கவும்:

    ```sh
    azure-iot-hub
    ```

1. VS Code முனையத்தில் மெய்நிகர் சூழல் செயல்படுத்தப்பட்டுள்ளதை உறுதிசெய்து, Pip தொகுப்புகளை நிறுவ பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    pip install -r requirements.txt
    ```

1. பின்வரும் இறக்குமதிகளை `__init__.py` கோப்பில் சேர்க்கவும்:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    இது சில கணினி நூலகங்களையும், Registry Manager-உடன் தொடர்புகொண்டு நேரடி முறை கோரிக்கைகளை அனுப்புவதற்கான நூலகங்களையும் இறக்குமதி செய்கிறது.

1. உள்ளிருந்து உள்ள குறியீட்டை நீக்கவும் `main` முறை; ஆனால் அந்த முறையை அப்படியே வைத்திருக்கவும்.

1. இல் உள்ள `main` முறையில் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    இந்தக் குறியீடு, IoT சாதனம் அனுப்பிய JSON செய்தியைக் கொண்ட நிகழ்வின் உள்ளடக்கத்தைப் பிரித்தெடுக்கிறது.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. இதற்குக் கீழே, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    இந்தக் குறியீடு செய்தியிலிருந்து மண் ஈரப்பதத்தின் மதிப்பைப் பெறுகிறது. பின்னர் அது மண் ஈரப்பதத்தைச் சரிபார்த்து, அதன் மதிப்பைப் பொறுத்து, நேரடி முறை கோரிக்கைக்கான உதவி வகுப்பை உருவாக்குகிறது: `relay_on` அல்லது `relay_off` நேரடி முறை. முறை கோரிக்கைக்கு உள்ளடக்கம் தேவையில்லை; எனவே வெற்று JSON ஆவணம் அனுப்பப்படுகிறது.

1. இதற்குக் கீழே பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    இந்தக் குறியீடு `REGISTRY_MANAGER_CONNECTION_STRING` ஐ `local.settings.json` கோப்பிலிருந்து ஏற்றுகிறது. இந்தக் கோப்பிலுள்ள மதிப்புகள் சூழல் மாறிகளாகக் கிடைக்கும்; அவற்றை `os.environ` செயல்பாட்டைப் பயன்படுத்திப் படிக்கலாம். இது அனைத்து சூழல் மாறிகளையும் கொண்ட அகராதியைத் திருப்பி வழங்கும் செயல்பாடாகும்.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. இதற்குக் கீழே பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    தொலைநிலையளவீட்டுத் தரவை அனுப்பிய சாதனத்துக்கு நேரடி முறை கோரிக்கையை அனுப்புமாறு இந்தக் குறியீடு பதிவக மேலாளருக்குச் சொல்கிறது.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions செயலியை இயக்கி, உங்கள் IoT சாதனம் தரவை அனுப்புகிறதா என்பதை உறுதிப்படுத்தவும். செயலாக்கப்படும் செய்திகளையும் அனுப்பப்படும் நேரடி முறை கோரிக்கைகளையும் காண்பீர்கள். மதிப்புகள் மாறுவதையும் ரிலே இயக்கப்பட்டு அணைக்கப்படுவதையும் காண, மண்ணின் ஈரப்பத உணரியை மண்ணுக்கு உள்ளேயும் வெளியேயும் நகர்த்தவும்

> 💁 இந்தக் குறியீட்டை நீங்கள் காணலாம்: [குறியீடு/செயல்பாடுகள்](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) கோப்புறையில்.

## உங்கள் சர்வர்லெஸ் குறியீட்டை மேகத்துக்கு வரிசைப்படுத்துங்கள்

உங்கள் குறியீடு இப்போது உள்ளூரில் சரியாகச் செயல்படுகிறது. எனவே, அடுத்ததாக Functions App-ஐ மேகத்துக்கு வரிசைப்படுத்த வேண்டும்.

### பணி - மேக வளங்களை உருவாக்குதல்

உங்கள் Functions செயலியை, IoT Hub-க்காக நீங்கள் உருவாக்கிய Resource Group-இல் உள்ள Azure Functions App வளத்தில் வரிசைப்படுத்த வேண்டும். மேலும், உள்ளூரில் இயங்கும் போலிச் சேமிப்பகத்துக்குப் பதிலாகப் பயன்படுத்த Azure-இல் Storage Account ஒன்றையும் உருவாக்க வேண்டும்.

1. சேமிப்பகக் கணக்கை உருவாக்கப் பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    மாற்றவும் `<storage_name>` உங்கள் சேமிப்பகக் கணக்கிற்கான பெயருடன். சேமிப்பகக் கணக்கை அணுகப் பயன்படுத்தப்படும் URL-இன் ஒரு பகுதியாக இது இருப்பதால், இந்தப் பெயர் உலகளவில் தனித்துவமாக இருக்க வேண்டும். இந்தப் பெயரில் சிறிய எழுத்துகளையும் எண்களையும் மட்டுமே பயன்படுத்தலாம்; வேறு எந்த எழுத்துகளையும் பயன்படுத்த முடியாது. மேலும், பெயர் 24 எழுத்துகளுக்கு மிகாமல் இருக்க வேண்டும். இதுபோன்ற ஒன்றைப் பயன்படுத்தவும்: `sms` பின்னர் இறுதியில் சில சீரற்ற சொற்கள் அல்லது உங்கள் பெயர் போன்ற தனித்துவமான அடையாளத்தைச் சேர்க்கவும்.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App-ஐ உருவாக்கப் பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    மாற்றவும் `<location>` முந்தைய பாடத்தில் Resource Group-ஐ உருவாக்கும்போது நீங்கள் பயன்படுத்திய இருப்பிடத்துடன்.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### பணி - உங்கள் பயன்பாட்டு அமைப்புகளைப் பதிவேற்றுதல்

உங்கள் Functions App-ஐ உருவாக்கியபோது, சில அமைப்புகளை `local.settings.json` கோப்பில், உங்கள் IoT Hub-க்கான இணைப்பு சரங்களுக்காகச் சேமித்தீர்கள். உங்கள் குறியீடு அவற்றைப் பயன்படுத்துவதற்கு, இவற்றை Azure-இல் உள்ள உங்கள் Function App-இன் Application Settings-இல் எழுத வேண்டும்.

> 🎓 `local.settings.json` கோப்பு உள்ளூர் மேம்பாட்டு அமைப்புகளுக்கு மட்டுமே உரியது. இவற்றை GitHub போன்ற மூலக் குறியீட்டுக் கட்டுப்பாட்டில் சேர்க்கக்கூடாது. மேகத்துக்கு வரிசைப்படுத்தும்போது, Application Settings பயன்படுத்தப்படுகின்றன. Application Settings என்பது மேகத்தில் சேமிக்கப்படும் விசை/மதிப்பு ஜோடிகள் ஆகும். இவை உங்கள் குறியீட்டிலோ அல்லது உங்கள் குறியீட்டை IoT Hub-உடன் இணைக்கும்போது இயக்கநேரத்திலோ சூழல் மாறிகளிலிருந்து படிக்கப்படுகின்றன.

1. பின்வரும் கட்டளையை இயக்கி, `IOT_HUB_CONNECTION_STRING` அமைப்பை Functions App-இன் Application Settings-இல் அமைக்கவும்:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    மாற்றவும் `<functions_app_name>` உங்கள் Functions App-க்காகப் பயன்படுத்திய பெயருடன்.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. மேலே உள்ள படியை மீண்டும் செய்து, `REGISTRY_MANAGER_CONNECTION_STRING` இன் மதிப்பை உங்கள் `local.settings.json` கோப்பில் உள்ள அதற்குரிய மதிப்பாக அமைக்கவும்.

இந்தக் கட்டளைகளை இயக்கும்போது, செயலி பயன்பாட்டுக்கான அனைத்து Application Settings-களின் பட்டியலையும் அவை வெளியிடும். உங்கள் மதிப்புகள் சரியாக அமைக்கப்பட்டுள்ளனவா என்பதைச் சரிபார்க்க இதைப் பயன்படுத்தலாம்.

> ஏற்கெனவே ஒரு மதிப்பு அமைக்கப்பட்டிருப்பதை நீங்கள் காண்பீர்கள்: `AzureWebJobsStorage`. உங்கள் `local.settings.json` கோப்பில், உள்ளூர் சேமிப்பக முன்மாதிரியைப் பயன்படுத்துவதற்கான மதிப்பாக இது அமைக்கப்பட்டிருந்தது. Functions App-ஐ உருவாக்கியபோது, சேமிப்பகக் கணக்கை ஒரு அளவுருவாக வழங்கினீர்கள்; இந்த அமைப்பில் அது தானாகவே அமைக்கப்படும்.

### பணி - உங்கள் Functions App-ஐ மேகத்துக்கு வரிசைப்படுத்துதல்

இப்போது Functions App தயாராகிவிட்டதால், உங்கள் குறியீட்டை வரிசைப்படுத்தலாம்.

1. உங்கள் Functions App-ஐ வெளியிட, VS Code முனையத்திலிருந்து பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    மாற்றவும் `<functions_app_name>` உங்கள் Functions App-க்காகப் பயன்படுத்திய பெயருடன்.

குறியீடு தொகுக்கப்பட்டு Functions App-க்கு அனுப்பப்படும். அங்கு அது வரிசைப்படுத்தப்பட்டு தொடங்கப்படும். முனையத்தில் நிறைய வெளியீடு தோன்றும்; இறுதியில் வரிசைப்படுத்தல் உறுதிப்படுத்தலும் வரிசைப்படுத்தப்பட்ட செயல்பாடுகளின் பட்டியலும் காட்டப்படும். இந்தச் சூழலில், அந்தப் பட்டியலில் தூண்டி மட்டுமே இருக்கும்.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

உங்கள் IoT சாதனம் இயங்குகிறதா என்பதை உறுதிப்படுத்தவும். மண்ணின் ஈரப்பதத்தைச் சரிசெய்தோ, உணரியை மண்ணுக்கு உள்ளேயும் வெளியேயும் நகர்த்தியோ ஈரப்பத அளவுகளை மாற்றவும். மண்ணின் ஈரப்பதம் மாறும்போது ரிலே இயக்கப்பட்டு அணைக்கப்படுவதைக் காண்பீர்கள்.

---

## 🚀 சவால்

முந்தைய பாடத்தில், ரிலே இயக்கத்தில் இருந்தபோதும் அது அணைக்கப்பட்ட பிறகு சிறிது நேரத்துக்கும் MQTT செய்திகளிலிருந்து விலகுவதன் மூலம் ரிலேக்கான நேரக் கட்டுப்பாட்டை நிர்வகித்தீர்கள். இங்கே இந்த முறையைப் பயன்படுத்த முடியாது - உங்கள் IoT Hub தூண்டியிலிருந்து விலக முடியாது.

உங்கள் Functions App-இல் இதைக் கையாள்வதற்கான பல்வேறு வழிகளைப் பற்றி யோசித்துப் பாருங்கள்.

## பாடத்திற்குப் பிந்தைய வினாடிவினா

[பாடத்திற்குப் பிந்தைய வினாடிவினா](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## மீளாய்வு மற்றும் சுயபயிற்சி

* சர்வர்லெஸ் கணினியியல் பற்றி இங்கே படியுங்கள்: [விக்கிப்பீடியாவின் சர்வர்லெஸ் கணினியியல் பக்கம்](https://wikipedia.org/wiki/Serverless_computing)
* Azure-இல் சர்வர்லெஸ் பயன்பாட்டைப் பற்றி, மேலும் சில எடுத்துக்காட்டுகளுடன், இங்கே படியுங்கள்: [IoT தேவைகளுக்குச் சர்வர்லெஸ் முறையைப் பயன்படுத்துங்கள் - Azure வலைப்பதிவுக் கட்டுரை](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions பற்றி மேலும் அறிய இங்கே பார்க்கவும்: [Azure Functions YouTube சேனல்](https://www.youtube.com/c/AzureFunctions)

## ஒப்படைப்பு

[கைமுறையாக ரிலே கட்டுப்பாட்டைச் சேர்க்கவும்](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->