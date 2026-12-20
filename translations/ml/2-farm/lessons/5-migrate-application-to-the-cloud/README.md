# നിങ്ങളുടെ ആപ്ലിക്കേഷന്റെ ലോജിക് ക്ലൗഡിലേക്ക് മൈഗ്രേറ്റ് ചെയ്യുക

![ഈ പാഠത്തിന്റെ സ്കെച്ച്നോട്ട് അവലോകനം](../../../../../translated_images/ml/lesson-9.dfe99c8e891f48e1.webp)

> സ്കെച്ച്നോട്ട് തയ്യാറാക്കിയത് [Nitya Narasimhan](https://github.com/nitya). വലിയ പതിപ്പ് കാണാൻ ചിത്രത്തിൽ ക്ലിക്ക് ചെയ്യുക.


ഈ പാഠം ഇതിന്റെ ഭാഗമായി പഠിപ്പിച്ചു [തുടക്കക്കാർക്കായുള്ള IoT പ്രോജക്റ്റ് 2 - ഡിജിറ്റൽ കൃഷി പരമ്പര](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ൽ [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![സെർവർലെസ് കോഡ് ഉപയോഗിച്ച് നിങ്ങളുടെ IoT ഉപകരണം നിയന്ത്രിക്കുക](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## പാഠത്തിന് മുമ്പുള്ള ക്വിസ്

[പാഠത്തിന് മുമ്പുള്ള ക്വിസ്](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## ആമുഖം

കഴിഞ്ഞ പാഠത്തിൽ, നിങ്ങളുടെ ചെടികളുടെ മണ്ണിലെ ഈർപ്പം നിരീക്ഷിക്കുന്ന സംവിധാനവും റിലേ നിയന്ത്രണവും ക്ലൗഡ് അധിഷ്ഠിത IoT സേവനവുമായി എങ്ങനെ ബന്ധിപ്പിക്കാമെന്ന് നിങ്ങൾ പഠിച്ചു. റിലേയുടെ സമയക്രമം നിയന്ത്രിക്കുന്ന സെർവർ കോഡ് ക്ലൗഡിലേക്ക് മാറ്റുകയാണ് അടുത്ത ഘട്ടം. സെർവർലെസ് ഫംഗ്ഷനുകൾ ഉപയോഗിച്ച് ഇത് എങ്ങനെ ചെയ്യാമെന്ന് ഈ പാഠത്തിൽ നിങ്ങൾ പഠിക്കും.

ഈ പാഠത്തിൽ ഉൾപ്പെടുന്നവ:

* [എന്താണ് സെർവർലെസ്?](#what-is-serverless)
* [ഒരു സെർവർലെസ് ആപ്ലിക്കേഷൻ സൃഷ്ടിക്കുക](#create-a-serverless-application)
* [ഒരു IoT Hub ഇവന്റ് ട്രിഗർ സൃഷ്ടിക്കുക](#create-an-iot-hub-event-trigger)
* [സെർവർലെസ് കോഡിൽ നിന്ന് നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥനകൾ അയയ്ക്കുക](#send-direct-method-requests-from-serverless-code)
* [നിങ്ങളുടെ സെർവർലെസ് കോഡ് ക്ലൗഡിലേക്ക് വിന്യസിക്കുക](#deploy-your-serverless-code-to-the-cloud)

## എന്താണ് സെർവർലെസ്?

സെർവർലെസ് അഥവാ സെർവർലെസ് കമ്പ്യൂട്ടിംഗ് എന്നത് വിവിധ തരത്തിലുള്ള ഇവന്റുകൾക്ക് പ്രതികരണമായി ക്ലൗഡിൽ പ്രവർത്തിക്കുന്ന ചെറിയ കോഡ് ബ്ലോക്കുകൾ സൃഷ്ടിക്കുന്നതാണ്. ഇവന്റ് സംഭവിക്കുമ്പോൾ നിങ്ങളുടെ കോഡ് പ്രവർത്തിപ്പിക്കുകയും ആ ഇവന്റിനെക്കുറിച്ചുള്ള വിവരങ്ങൾ അതിന് നൽകുകയും ചെയ്യും. വെബ് അഭ്യർത്ഥനകൾ, ക്യൂവിൽ ചേർക്കുന്ന സന്ദേശങ്ങൾ, ഡാറ്റാബേസിലെ ഡാറ്റയിലെ മാറ്റങ്ങൾ, അല്ലെങ്കിൽ IoT ഉപകരണങ്ങൾ IoT സേവനത്തിലേക്ക് അയയ്ക്കുന്ന സന്ദേശങ്ങൾ എന്നിവ ഉൾപ്പെടെ പലതരം കാര്യങ്ങളിൽ നിന്നുമുള്ളവയായിരിക്കാം ഈ ഇവന്റുകൾ.

![ഒരു IoT സേവനത്തിൽ നിന്ന് സെർവർലെസ് സേവനത്തിലേക്ക് അയയ്ക്കുന്ന ഇവന്റുകൾ; ഒന്നിലധികം ഫംഗ്ഷനുകൾ ഒരേ സമയം പ്രവർത്തിച്ച് അവയെല്ലാം ഒരേസമയം പ്രോസസ്സ് ചെയ്യുന്നു](../../../../../translated_images/ml/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 നിങ്ങൾ മുമ്പ് ഡാറ്റാബേസ് ട്രിഗറുകൾ ഉപയോഗിച്ചിട്ടുണ്ടെങ്കിൽ, ഒരു വരി ചേർക്കുന്നതുപോലുള്ള ഇവന്റ് മൂലം കോഡ് ട്രിഗർ ചെയ്യപ്പെടുന്ന സമാന കാര്യമായി ഇതിനെ കണക്കാക്കാം.

![ഒരേ സമയം നിരവധി ഇവന്റുകൾ അയയ്ക്കുമ്പോൾ, അവയെല്ലാം ഒരേ സമയം പ്രവർത്തിപ്പിക്കാൻ സെർവർലെസ് സേവനം വിപുലീകരിക്കുന്നു](../../../../../translated_images/ml/serverless-scaling.f8c769adf0413fd1.webp)

ഇവന്റ് സംഭവിക്കുമ്പോൾ മാത്രമാണ് നിങ്ങളുടെ കോഡ് പ്രവർത്തിക്കുന്നത്; മറ്റ് സമയങ്ങളിൽ നിങ്ങളുടെ കോഡ് പ്രവർത്തനക്ഷമമായി തുടരേണ്ടതില്ല. ഇവന്റ് സംഭവിക്കുമ്പോൾ, നിങ്ങളുടെ കോഡ് ലോഡ് ചെയ്ത് പ്രവർത്തിപ്പിക്കുന്നു. ഇതാണ് സെർവർലെസിനെ വളരെയധികം സ്കെയിൽ ചെയ്യാവുന്നതാക്കുന്നത് - ഒരേ സമയം നിരവധി ഇവന്റുകൾ സംഭവിച്ചാൽ, ക്ലൗഡ് ദാതാവിന് ലഭ്യമായ സെർവറുകളിൽ ആവശ്യമായത്ര തവണ നിങ്ങളുടെ ഫംഗ്ഷൻ ഒരേസമയം പ്രവർത്തിപ്പിക്കാനാകും. എന്നാൽ ഇവന്റുകൾക്കിടയിൽ വിവരങ്ങൾ പങ്കിടേണ്ടതുണ്ടെങ്കിൽ, അവ മെമ്മറിയിൽ സൂക്ഷിക്കുന്നതിനുപകരം ഡാറ്റാബേസ് പോലുള്ള ഇടത്ത് സംരക്ഷിക്കണം.

ഇവന്റിനെക്കുറിച്ചുള്ള വിവരങ്ങൾ പാരാമീറ്ററായി സ്വീകരിക്കുന്ന ഒരു ഫംഗ്ഷനായാണ് നിങ്ങളുടെ കോഡ് എഴുതുന്നത്. ഈ സെർവർലെസ് ഫംഗ്ഷനുകൾ എഴുതാൻ വൈവിധ്യമാർന്ന പ്രോഗ്രാമിംഗ് ഭാഷകൾ ഉപയോഗിക്കാം.

> 🎓 സെർവർലെസിനെ Functions as a service എന്നും വിളിക്കുന്നു (FaaS) കാരണം ഓരോ ഇവന്റ് ട്രിഗറും കോഡിലെ ഒരു ഫംഗ്ഷനായാണ് നടപ്പിലാക്കുന്നത്.

പേരിൽ സെർവർലെസ് എന്നുണ്ടെങ്കിലും, സെർവർലെസ് യഥാർത്ഥത്തിൽ സെർവറുകൾ തന്നെയാണ് ഉപയോഗിക്കുന്നത്. നിങ്ങളുടെ കോഡ് പ്രവർത്തിപ്പിക്കാൻ ആവശ്യമായ സെർവറുകളെക്കുറിച്ച് ഡെവലപ്പർ എന്ന നിലയിൽ നിങ്ങൾക്ക് പരിഗണിക്കേണ്ടതില്ല എന്നതാണ് ഈ പേരിനു കാരണം; ഒരു ഇവന്റിന് പ്രതികരണമായി നിങ്ങളുടെ കോഡ് പ്രവർത്തിക്കുന്നു എന്നത് മാത്രമാണ് നിങ്ങൾക്ക് പ്രധാനം. ക്ലൗഡ് ദാതാവിന് സെർവർലെസ് *റൺടൈം* നിങ്ങളുടെ കോഡ് പ്രവർത്തിപ്പിക്കാൻ ആവശ്യമായ സെർവറുകൾ, നെറ്റ്‌വർക്കിംഗ്, സ്റ്റോറേജ്, CPU, മെമ്മറി, മറ്റെല്ലാം അനുവദിക്കുകയും നിയന്ത്രിക്കുകയും ചെയ്യുന്നു. ഈ മാതൃകയിൽ ഓരോ സെർവറിനും പണം നൽകാനാകില്ല, കാരണം പ്രത്യേകമായി സെർവറുകളൊന്നുമില്ല. പകരം, നിങ്ങളുടെ കോഡ് പ്രവർത്തിക്കുന്ന സമയത്തിനും ഉപയോഗിക്കുന്ന മെമ്മറിയുടെ അളവിനുമാണ് പണം നൽകുന്നത്.

> 💰 ക്ലൗഡിൽ കോഡ് പ്രവർത്തിപ്പിക്കുന്നതിനുള്ള ഏറ്റവും ചെലവുകുറഞ്ഞ മാർഗങ്ങളിൽ ഒന്നാണ് സെർവർലെസ്. ഉദാഹരണത്തിന്, എഴുതുന്ന സമയത്ത്, ഒരു ക്ലൗഡ് ദാതാവ് നിങ്ങളുടെ എല്ലാ സെർവർലെസ് ഫംഗ്ഷനുകളും ഒരു മാസത്തിൽ ആകെ 1,000,000 തവണ വരെ പ്രവർത്തിപ്പിക്കാൻ അനുവദിക്കുന്നു; അതിന് ശേഷം അവർ US$ഓരോ 1,000,000 പ്രവർത്തനങ്ങൾക്കും 0.20 ഈടാക്കുന്നു. നിങ്ങളുടെ കോഡ് പ്രവർത്തിക്കാത്തപ്പോൾ പണം നൽകേണ്ടതില്ല.

ഒരു IoT ഡെവലപ്പർ എന്ന നിലയിൽ, സെർവർലെസ് മാതൃക അനുയോജ്യമാണ്. നിങ്ങളുടെ ക്ലൗഡ്-ഹോസ്റ്റുചെയ്ത IoT സേവനവുമായി ബന്ധിപ്പിച്ചിരിക്കുന്ന ഏത് IoT ഉപകരണത്തിൽനിന്നും അയയ്ക്കുന്ന സന്ദേശങ്ങൾക്ക് പ്രതികരണമായി വിളിക്കപ്പെടുന്ന ഒരു ഫംഗ്ഷൻ നിങ്ങൾക്ക് എഴുതാം. അയയ്ക്കുന്ന എല്ലാ സന്ദേശങ്ങളും നിങ്ങളുടെ കോഡ് കൈകാര്യം ചെയ്യും, എന്നാൽ ആവശ്യമായപ്പോൾ മാത്രമേ അത് പ്രവർത്തിക്കൂ.

✅ MQTT വഴി സന്ദേശങ്ങൾ ശ്രദ്ധിക്കുന്ന സെർവർ കോഡായി നിങ്ങൾ എഴുതിയ കോഡ് വീണ്ടും നോക്കുക. സെർവർലെസ് ഉപയോഗിച്ച് ഇത് ക്ലൗഡിൽ എങ്ങനെ പ്രവർത്തിക്കുമെന്ന് കരുതുന്നു? സെർവർലെസ് കമ്പ്യൂട്ടിംഗിനെ പിന്തുണയ്ക്കാൻ കോഡ് എങ്ങനെ മാറ്റേണ്ടിവരുമെന്ന് നിങ്ങൾ കരുതുന്നു?

> 💁 കോഡ് പ്രവർത്തിപ്പിക്കുന്നതിനു പുറമേ, മറ്റ് ക്ലൗഡ് സേവനങ്ങളിലേക്കും സെർവർലെസ് മാതൃക വ്യാപിക്കുന്നു. ഉദാഹരണത്തിന്, സെർവർലെസ് വിലനിർണ്ണയ മാതൃകയിൽ ക്ലൗഡിൽ സെർവർലെസ് ഡാറ്റാബേസുകൾ ലഭ്യമാണ്. ഡാറ്റാബേസിനെതിരെ നടത്തുന്ന അഭ്യർത്ഥനകൾക്കാണ്, ഉദാഹരണത്തിന് ക്വറിയോ ഇൻസേർട്ടോ, നിങ്ങൾ പണം നൽകുന്നത്. സാധാരണയായി അഭ്യർത്ഥന നിറവേറ്റാൻ ചെയ്ത ജോലിയുടെ അളവിനെ അടിസ്ഥാനമാക്കിയാണ് വില നിശ്ചയിക്കുന്നത്. ഉദാഹരണത്തിന്, പ്രൈമറി കീ ഉപയോഗിച്ച് ഒരു വരി മാത്രം തിരഞ്ഞെടുക്കുന്നതിനുള്ള ചെലവ്, നിരവധി പട്ടികകൾ ചേർത്ത് ആയിരക്കണക്കിന് വരികൾ തിരികെ നൽകുന്ന സങ്കീർണ്ണമായ പ്രവർത്തനത്തേക്കാൾ കുറവായിരിക്കും.

## ഒരു സെർവർലെസ് ആപ്ലിക്കേഷൻ സൃഷ്ടിക്കുക

Microsoft-ന്റെ സെർവർലെസ് കമ്പ്യൂട്ടിംഗ് സേവനത്തിന്റെ പേരാണ് Azure Functions.

![Azure Functions ലോഗോ](../../../../../translated_images/ml/azure-functions-logo.1cfc8e3204c9c44a.webp)

താഴെയുള്ള ഹ്രസ്വ വീഡിയോയിൽ Azure Functions-ന്റെ അവലോകനം കാണാം

[![Azure Functions-ന്റെ അവലോകന വീഡിയോ](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 വീഡിയോ കാണാൻ മുകളിലെ ചിത്രത്തിൽ ക്ലിക്ക് ചെയ്യുക

✅ കുറച്ച് സമയം മാറ്റിവെച്ച്, ഇതിലുള്ള Azure Functions-ന്റെ അവലോകനം അന്വേഷിച്ച് വായിക്കുക [Microsoft Azure Functions ഡോക്യുമെന്റേഷൻ](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions എഴുതാൻ, നിങ്ങൾക്ക് ഇഷ്ടമുള്ള ഭാഷയിൽ ഒരു Azure Functions ആപ്പിൽ തുടങ്ങുക. തുടക്കത്തിൽത്തന്നെ Azure Functions Python, JavaScript, TypeScript, C#, F#, Java, Powershell എന്നിവ പിന്തുണയ്ക്കുന്നു. ഈ പാഠത്തിൽ Python-ൽ Azure Functions ആപ്പ് എഴുതുന്നത് നിങ്ങൾ പഠിക്കും.

> 💁 HTTP അഭ്യർത്ഥനകൾ പിന്തുണയ്ക്കുന്ന ഏത് ഭാഷയിലും, COBOL പോലുള്ള പഴയ ഭാഷകളിലും, ഫംഗ്ഷനുകൾ എഴുതാൻ Azure Functions കസ്റ്റം ഹാൻഡ്‌ലറുകളെയും പിന്തുണയ്ക്കുന്നു.

Functions ആപ്പുകളിൽ ഒന്നോ അതിലധികമോ *ട്രിഗറുകൾ* ഉണ്ടാകും - ഇവന്റുകൾക്ക് പ്രതികരിക്കുന്ന ഫംഗ്ഷനുകൾ. ഒരു Functions ആപ്പിനുള്ളിൽ പൊതുവായ കോൺഫിഗറേഷൻ പങ്കിടുന്ന ഒന്നിലധികം ട്രിഗറുകൾ ഉണ്ടായിരിക്കാം. ഉദാഹരണത്തിന്, നിങ്ങളുടെ Functions ആപ്പിന്റെ കോൺഫിഗറേഷൻ ഫയലിൽ IoT Hub-ന്റെ കണക്ഷൻ വിവരങ്ങൾ സൂക്ഷിക്കാം; ആപ്പിലെ എല്ലാ ഫംഗ്ഷനുകൾക്കും ഇവ ഉപയോഗിച്ച് ഇവന്റുകൾ കേൾക്കാനും ബന്ധിപ്പിക്കാനും കഴിയും.

### ചുമതല - Azure Functions ടൂളുകൾ ഇൻസ്റ്റാൾ ചെയ്യുക

> എഴുതുന്ന സമയത്ത്, Python പ്രോജക്റ്റുകൾക്കായി Apple Silicon-ൽ Azure Functions കോഡ് ടൂളുകൾ പൂർണ്ണമായി പ്രവർത്തിക്കുന്നില്ല. പകരം Intel അധിഷ്ഠിത Mac, Windows PC, അല്ലെങ്കിൽ Linux PC ഉപയോഗിക്കേണ്ടിവരും.

Azure Functions-ന്റെ മികച്ച സവിശേഷതകളിലൊന്ന് അവ പ്രാദേശികമായി പ്രവർത്തിപ്പിക്കാമെന്നതാണ്. ക്ലൗഡിൽ ഉപയോഗിക്കുന്ന അതേ റൺടൈം നിങ്ങളുടെ കമ്പ്യൂട്ടറിലും പ്രവർത്തിപ്പിക്കാം. അതുവഴി IoT സന്ദേശങ്ങൾക്ക് പ്രതികരിക്കുന്ന കോഡ് എഴുതി അത് പ്രാദേശികമായി പ്രവർത്തിപ്പിക്കാം. ഇവന്റുകൾ കൈകാര്യം ചെയ്യുമ്പോൾ നിങ്ങളുടെ കോഡ് ഡീബഗ് ചെയ്യാനും കഴിയും. കോഡിൽ നിങ്ങൾക്ക് തൃപ്തിയായാൽ, അത് ക്ലൗഡിലേക്ക് വിന്യസിക്കാം.

Azure Functions ടൂളുകൾ CLI ആയി ലഭ്യമാണ്; ഇതിനെ Azure Functions Core Tools എന്നു വിളിക്കുന്നു.

1. ഇതിലെ നിർദ്ദേശങ്ങൾ പാലിച്ച് Azure Functions core tools ഇൻസ്റ്റാൾ ചെയ്യുക [Azure Functions Core Tools ഡോക്യുമെന്റേഷൻ](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code-നുള്ള Azure Functions എക്സ്റ്റൻഷൻ ഇൻസ്റ്റാൾ ചെയ്യുക. Azure ഫംഗ്ഷനുകൾ സൃഷ്ടിക്കാനും ഡീബഗ് ചെയ്യാനും വിന്യസിക്കാനും ഈ എക്സ്റ്റൻഷൻ പിന്തുണ നൽകുന്നു. ഇതിലെ നിർദ്ദേശങ്ങൾ കാണുക [Azure Functions എക്സ്റ്റൻഷൻ ഡോക്യുമെന്റേഷൻ](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Code-ൽ ഈ എക്സ്റ്റൻഷൻ ഇൻസ്റ്റാൾ ചെയ്യുന്നതിനുള്ള നിർദ്ദേശങ്ങൾക്ക്.

നിങ്ങളുടെ Azure Functions ആപ്പ് ക്ലൗഡിലേക്ക് വിന്യസിക്കുമ്പോൾ, ആപ്ലിക്കേഷൻ ഫയലുകളും ലോഗ് ഫയലുകളും പോലുള്ളവ സൂക്ഷിക്കാൻ ചെറിയ അളവിൽ ക്ലൗഡ് സ്റ്റോറേജ് ഉപയോഗിക്കേണ്ടതുണ്ട്. നിങ്ങളുടെ Functions ആപ്പ് പ്രാദേശികമായി പ്രവർത്തിപ്പിക്കുമ്പോഴും ക്ലൗഡ് സ്റ്റോറേജുമായി ബന്ധിപ്പിക്കേണ്ടതുണ്ട്; എന്നാൽ യഥാർത്ഥ ക്ലൗഡ് സ്റ്റോറേജ് ഉപയോഗിക്കുന്നതിനുപകരം, [Azurite](https://github.com/Azure/Azurite)എന്ന സ്റ്റോറേജ് എമുലേറ്റർ ഉപയോഗിക്കാം. ഇത് പ്രാദേശികമായി പ്രവർത്തിക്കുന്നുവെങ്കിലും ക്ലൗഡ് സ്റ്റോറേജ് പോലെ പ്രവർത്തിക്കുന്നു.

> 🎓 Azure Functions ഉപയോഗിക്കുന്ന സ്റ്റോറേജ്, Azure-യിലെ Azure Storage Account ആണ്. ഈ അക്കൗണ്ടുകൾക്ക് ഫയലുകൾ, ബ്ലോബുകൾ, പട്ടികകളിലെ ഡാറ്റ, ക്യൂകളിലെ ഡാറ്റ എന്നിവ സൂക്ഷിക്കാനാകും. Functions ആപ്പും വെബ് ആപ്പും പോലുള്ള നിരവധി ആപ്പുകൾക്കിടയിൽ ഒരു സ്റ്റോറേജ് അക്കൗണ്ട് പങ്കിടാം.

1. Azurite ഒരു Node.js ആപ്പാണ്, അതിനാൽ Node.js ഇൻസ്റ്റാൾ ചെയ്യേണ്ടതുണ്ട്. ഡൗൺലോഡ് ചെയ്യുന്നതിനും ഇൻസ്റ്റാൾ ചെയ്യുന്നതിനുമുള്ള നിർദ്ദേശങ്ങൾ ഇവിടെ കാണാം [Node.js വെബ്സൈറ്റ്](https://nodejs.org/). Mac ഉപയോഗിക്കുന്നുണ്ടെങ്കിൽ, ഇതിൽനിന്നും ഇൻസ്റ്റാൾ ചെയ്യാം [Homebrew](https://formulae.brew.sh/formula/node).

1. താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിച്ച് Azurite ഇൻസ്റ്റാൾ ചെയ്യുക (`npm` Node.js ഇൻസ്റ്റാൾ ചെയ്യുമ്പോൾ ഇൻസ്റ്റാൾ ചെയ്യപ്പെടുന്ന ഒരു ടൂളാണ്):

    ```sh
    npm install -g azurite
    ```

1. എന്ന പേരിൽ ഒരു ഫോൾഡർ സൃഷ്ടിക്കുക `azurite` Azurite-ന് ഡാറ്റ സൂക്ഷിക്കാൻ ഉപയോഗിക്കാനായി:

    ```sh
    mkdir azurite
    ```

1. ഈ പുതിയ ഫോൾഡർ നൽകി Azurite പ്രവർത്തിപ്പിക്കുക:

    ```sh
    azurite --location azurite
    ```

    Azurite സ്റ്റോറേജ് എമുലേറ്റർ ആരംഭിക്കുകയും പ്രാദേശിക Functions റൺടൈമുമായി ബന്ധിപ്പിക്കാൻ തയ്യാറാവുകയും ചെയ്യും.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### ചുമതല - ഒരു Azure Functions പ്രോജക്റ്റ് സൃഷ്ടിക്കുക

ഒരു പുതിയ Functions ആപ്പ് സൃഷ്ടിക്കാൻ Azure Functions CLI ഉപയോഗിക്കാം.

1. നിങ്ങളുടെ Functions ആപ്പിനായി ഒരു ഫോൾഡർ സൃഷ്ടിച്ച് അതിലേക്ക് നാവിഗേറ്റ് ചെയ്യുക. അതിന് `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. എന്ന് പേരിടുക. ഈ ഫോൾഡറിനുള്ളിൽ ഒരു Python വെർച്വൽ എൻവയോൺമെന്റ് സൃഷ്ടിക്കുക:

    ```sh
    python3 -m venv .venv
    ```

1. വെർച്വൽ എൻവയോൺമെന്റ് സജീവമാക്കുക:

    * Windows-ൽ:
        * Command Prompt-ലോ Windows Terminal-ലെ Command Prompt-ലോ ആണെങ്കിൽ, പ്രവർത്തിപ്പിക്കുക:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell ഉപയോഗിക്കുന്നുണ്ടെങ്കിൽ, പ്രവർത്തിപ്പിക്കുക:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS അല്ലെങ്കിൽ Linux-ൽ, പ്രവർത്തിപ്പിക്കുക:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 വെർച്വൽ എൻവയോൺമെന്റ് സൃഷ്ടിക്കുന്ന കമാൻഡ് പ്രവർത്തിപ്പിച്ച അതേ സ്ഥാനത്തുനിന്നാണ് ഈ കമാൻഡുകൾ പ്രവർത്തിപ്പിക്കേണ്ടത്. നിങ്ങൾക്ക് ഒരിക്കലും `.venv` ഫോൾഡറിലേക്ക് നാവിഗേറ്റ് ചെയ്യേണ്ടിവരില്ല; വെർച്വൽ എൻവയോൺമെന്റ് സൃഷ്ടിച്ച ഫോൾഡറിൽ നിന്നുതന്നെ ആക്ടിവേറ്റ് കമാൻഡും പാക്കേജുകൾ ഇൻസ്റ്റാൾ ചെയ്യാനോ കോഡ് പ്രവർത്തിപ്പിക്കാനോ ഉള്ള കമാൻഡുകളും എപ്പോഴും പ്രവർത്തിപ്പിക്കണം.

1. ഈ ഫോൾഡറിൽ ഒരു Functions ആപ്പ് സൃഷ്ടിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    ഇത് നിലവിലെ ഫോൾഡറിനുള്ളിൽ മൂന്ന് ഫയലുകൾ സൃഷ്ടിക്കും:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ഈ `local.settings.json` ഫയലിൽ Functions ആപ്പ് ഉപയോഗിക്കുന്ന സ്റ്റോറേജ് അക്കൗണ്ടിനുള്ള ഒരു ക്രമീകരണമുണ്ട്. ഇതിന്റെ ഡീഫോൾട്ട് മൂല്യം ശൂന്യമായതിനാൽ, ഇത് സജ്ജമാക്കണം. Azurite പ്രാദേശിക സ്റ്റോറേജ് എമുലേറ്ററുമായി ബന്ധിപ്പിക്കാൻ, ഈ മൂല്യം താഴെക്കൊടുത്തിരിക്കുന്നതാക്കുക:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. ആവശ്യമായ Pip പാക്കേജുകൾ requirements ഫയൽ ഉപയോഗിച്ച് ഇൻസ്റ്റാൾ ചെയ്യുക:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 ആവശ്യമായ Pip പാക്കേജുകൾ ഈ ഫയലിൽ ഉണ്ടായിരിക്കണം. അങ്ങനെ Functions ആപ്പ് ക്ലൗഡിലേക്ക് വിന്യസിക്കുമ്പോൾ, ശരിയായ പാക്കേജുകൾ ഇൻസ്റ്റാൾ ചെയ്യുന്നുവെന്ന് റൺടൈമിന് ഉറപ്പാക്കാനാകും.

1. എല്ലാം ശരിയായി പ്രവർത്തിക്കുന്നുണ്ടോ എന്ന് പരിശോധിക്കാൻ, Functions റൺടൈം ആരംഭിക്കാം. അതിനായി താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    func start
    ```

    റൺടൈം ആരംഭിക്കുന്നതും ജോബ് ഫംഗ്ഷനുകളൊന്നും കണ്ടെത്തിയില്ലെന്ന് അറിയിക്കുന്നതും നിങ്ങൾക്ക് കാണാം (ട്രിഗറുകൾ).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ഫയർവാൾ അറിയിപ്പ് വന്നാൽ, ഇതിന് ആക്‌സസ് അനുവദിക്കുക; `func` ആപ്ലിക്കേഷന് നിങ്ങളുടെ നെറ്റ്‌വർക്കിൽ നിന്ന് വായിക്കാനും അതിലേക്ക് എഴുതാനും കഴിയണം.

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
    > Functions ആപ്പ് ശരിയായി ആരംഭിക്കുകയും പ്രവർത്തിക്കുന്ന ഫംഗ്ഷനുകൾ കാണിക്കുകയും ചെയ്യുന്നുവെങ്കിൽ, ഇവ അവഗണിക്കാം. ഇതിൽ പറഞ്ഞതുപോലെ [Microsoft Docs Q&A-യിലെ ഈ ചോദ്യം](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) ഇത് അവഗണിക്കാം.

1. അമർത്തി Functions ആപ്പ് നിർത്തുക `ctrl+c`.

1. VS Code തുറന്ന് ഈ ഫോൾഡർ തുറക്കുകയോ, അല്ലെങ്കിൽ താഴെക്കൊടുത്തിരിക്കുന്നത് പ്രവർത്തിപ്പിക്കുകയോ ചെയ്ത് നിലവിലെ ഫോൾഡർ VS Code-ൽ തുറക്കുക:

    ```sh
    code .
    ```

    VS Code നിങ്ങളുടെ Functions പ്രോജക്റ്റ് കണ്ടെത്തി, ഇങ്ങനെ പറയുന്ന അറിയിപ്പ് കാണിക്കും:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![അറിയിപ്പ്](../../../../../translated_images/ml/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code ടെർമിനലിൽ Python വിർച്വൽ എൻവയോൺമെന്റ് പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. ആവശ്യമെങ്കിൽ അത് അവസാനിപ്പിച്ച് വീണ്ടും ആരംഭിക്കുക.

## ഒരു IoT Hub ഇവന്റ് ട്രിഗർ സൃഷ്ടിക്കുക

Functions ആപ്പ് നിങ്ങളുടെ സർവർലെസ് കോഡിന്റെ അടിസ്ഥാന ഘടനയാണ്. IoT Hub ഇവന്റുകളോട് പ്രതികരിക്കാൻ, ഈ ആപ്പിലേക്ക് ഒരു IoT Hub ട്രിഗർ ചേർക്കാം. IoT Hub-ലേക്ക് അയയ്ക്കുന്ന സന്ദേശങ്ങളുടെ സ്ട്രീമിലേക്ക് കണക്റ്റ് ചെയ്ത് അവയോട് പ്രതികരിക്കേണ്ടതാണ് ഈ ട്രിഗർ. ഈ സന്ദേശ സ്ട്രീം ലഭിക്കാൻ, നിങ്ങളുടെ ട്രിഗർ IoT Hub-ന്റെ *ഇവന്റ് ഹബ്-അനുയോജ്യമായ എൻഡ്‌പോയിന്റിലേക്ക്*.

IoT Hub, Azure Event Hubs എന്ന മറ്റൊരു Azure സേവനത്തെ അടിസ്ഥാനമാക്കിയുള്ളതാണ്. സന്ദേശങ്ങൾ അയയ്ക്കാനും സ്വീകരിക്കാനും സഹായിക്കുന്ന സേവനമാണ് Event Hubs; IoT ഉപകരണങ്ങൾക്കായുള്ള സവിശേഷതകൾ ചേർത്തുകൊണ്ട് IoT Hub ഇതിനെ വിപുലീകരിക്കുന്നു. IoT Hub-ൽ നിന്ന് സന്ദേശങ്ങൾ വായിക്കാൻ കണക്റ്റ് ചെയ്യുന്ന രീതി Event Hubs ഉപയോഗിക്കുമ്പോഴും ഇതേപോലെയാണ്.

✅ കുറച്ച് ഗവേഷണം നടത്തുക: ഇതിലെ Event Hubs-ന്റെ അവലോകനം വായിക്കുക [Azure Event Hubs ഡോക്യുമെന്റേഷൻ](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). IoT Hub-ുമായി താരതമ്യപ്പെടുത്തുമ്പോൾ അടിസ്ഥാന സവിശേഷതകളിൽ എന്തെല്ലാം വ്യത്യാസങ്ങളുണ്ട്?

ഒരു IoT ഉപകരണത്തിന് IoT Hub-ലേക്ക് കണക്റ്റ് ചെയ്യാൻ, അനുവദിച്ചിട്ടുള്ള ഉപകരണങ്ങൾക്ക് മാത്രമേ കണക്റ്റ് ചെയ്യാനാകൂ എന്ന് ഉറപ്പാക്കുന്ന രഹസ്യ കീ ഉപയോഗിക്കണം. സന്ദേശങ്ങൾ വായിക്കാൻ കണക്റ്റ് ചെയ്യുമ്പോഴും ഇതുതന്നെയാണ് ബാധകം. നിങ്ങളുടെ കോഡിന്, രഹസ്യ കീയും IoT Hub-ന്റെ വിശദാംശങ്ങളും അടങ്ങിയ ഒരു കണക്ഷൻ സ്ട്രിംഗ് ആവശ്യമാണ്.

> 💁 നിങ്ങൾക്ക് ലഭിക്കുന്ന ഡിഫോൾട്ട് കണക്ഷൻ സ്ട്രിംഗിന് **iothubowner** അനുമതികളുണ്ട്. അതിനാൽ അത് ഉപയോഗിക്കുന്ന ഏത് കോഡിനും IoT Hub-ിൽ പൂർണ്ണ അനുമതികൾ ലഭിക്കും. ആവശ്യമായ ഏറ്റവും കുറഞ്ഞ അനുമതികളോടെ കണക്റ്റ് ചെയ്യുന്നതാണ് ഉചിതം. അടുത്ത പാഠത്തിൽ ഇതിനെക്കുറിച്ച് വിശദീകരിക്കും.

നിങ്ങളുടെ ട്രിഗർ കണക്റ്റ് ചെയ്തുകഴിഞ്ഞാൽ, ഏത് ഉപകരണമാണ് അയച്ചതെന്നത് പരിഗണിക്കാതെ IoT Hub-ലേക്ക് അയയ്ക്കുന്ന ഓരോ സന്ദേശത്തിനും ഫംഗ്ഷനിലെ കോഡ് പ്രവർത്തിക്കും. സന്ദേശം ഒരു പാരാമീറ്ററായി ട്രിഗറിന് കൈമാറും.

### ടാസ്‌ക് - Event Hub-അനുയോജ്യമായ എൻഡ്‌പോയിന്റിന്റെ കണക്ഷൻ സ്ട്രിംഗ് നേടുക

1. IoT Hub-ന്റെ Event Hub-അനുയോജ്യമായ എൻഡ്‌പോയിന്റിനുള്ള കണക്ഷൻ സ്ട്രിംഗ് ലഭിക്കാൻ VS Code ടെർമിനലിൽ നിന്ന് ഈ കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<hub_name>` നിങ്ങളുടെ IoT Hub-ിനായി ഉപയോഗിച്ച പേരുപയോഗിച്ച്.

1. VS Code-ൽ `local.settings.json` ഫയൽ തുറക്കുക. അതിലെ `Values` വിഭാഗത്തിനുള്ളിൽ താഴെ പറയുന്ന അധിക മൂല്യം ചേർക്കുക:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    മാറ്റിസ്ഥാപിക്കുക `<connection string>` മുൻ ഘട്ടത്തിൽ ലഭിച്ച മൂല്യം ഉപയോഗിച്ച്. സാധുവായ JSON ആക്കാൻ മുകളിലെ വരിയുടെ അവസാനം കോമ ചേർക്കേണ്ടതുണ്ട്.

### ടാസ്‌ക് - ഒരു ഇവന്റ് ട്രിഗർ സൃഷ്ടിക്കുക

ഇപ്പോൾ ഇവന്റ് ട്രിഗർ സൃഷ്ടിക്കാൻ നിങ്ങൾ തയ്യാറാണ്.

1. VS Code ടെർമിനലിൽ നിന്ന് `soil-moisture-trigger` ഫോൾഡറിനുള്ളിൽ ഈ കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    ഇത് `iot-hub-trigger`എന്ന പുതിയൊരു Function സൃഷ്ടിക്കുന്നു. ട്രിഗർ IoT Hub-ിലെ Event Hub-അനുയോജ്യമായ എൻഡ്‌പോയിന്റിലേക്ക് കണക്റ്റ് ചെയ്യുന്നതിനാൽ, നിങ്ങൾക്ക് ഇവന്റ് ഹബ് ട്രിഗർ ഉപയോഗിക്കാം. പ്രത്യേകമായ IoT Hub ട്രിഗർ ഇല്ല.

ഇത് `soil-moisture-trigger` ഫോൾഡറിനുള്ളിൽ `iot-hub-trigger` എന്ന പേരിൽ, ഈ ഫംഗ്ഷൻ അടങ്ങിയ ഒരു ഫോൾഡർ സൃഷ്ടിക്കും. ആ ഫോൾഡറിനുള്ളിൽ താഴെ പറയുന്ന ഫയലുകളുണ്ടാകും:

* `__init__.py` - ട്രിഗർ അടങ്ങിയ Python കോഡ് ഫയലാണിത്. ഈ ഫോൾഡറിനെ Python മൊഡ്യൂളാക്കി മാറ്റാൻ സാധാരണ Python ഫയൽ നാമകരണരീതി ഉപയോഗിക്കുന്നു.

    ഈ ഫയലിൽ താഴെ പറയുന്ന കോഡ് ഉണ്ടായിരിക്കും:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ട്രിഗറിന്റെ പ്രധാന ഭാഗം `main` ഫംഗ്ഷനാണ്. IoT Hub-ിൽ നിന്നുള്ള ഇവന്റുകൾ ഈ ഫംഗ്ഷനിലേക്കാണ് കൈമാറുന്നത്. ഈ ഫംഗ്ഷനിൽ `event` എന്നൊരു പാരാമീറ്ററുണ്ട്; അതിൽ `EventHubEvent`ഉണ്ടാകും. IoT Hub-ിലേക്ക് ഓരോ സന്ദേശവും അയയ്ക്കുമ്പോഴും, ആ സന്ദേശം `event`ആയും കഴിഞ്ഞ പാഠത്തിൽ കണ്ട വ്യാഖ്യാനങ്ങൾക്ക് സമാനമായ പ്രോപ്പർട്ടികളായും കൈമാറി ഈ ഫംഗ്ഷൻ വിളിക്കപ്പെടും.

    The core of this function logs the event.

* `function.json` - ട്രിഗറിനുള്ള കോൺഫിഗറേഷൻ ഇതിൽ അടങ്ങിയിരിക്കുന്നു. പ്രധാന കോൺഫിഗറേഷൻ `bindings`എന്ന വിഭാഗത്തിലാണ്. Azure Functions-നും മറ്റ് Azure സേവനങ്ങൾക്കുമിടയിലെ കണക്ഷനെയാണ് ബൈൻഡിംഗ് എന്നു പറയുന്നത്. ഈ ഫംഗ്ഷന് ഇവന്റ് ഹബിലേക്കുള്ള ഇൻപുട്ട് ബൈൻഡിംഗുണ്ട് - ഇത് ഇവന്റ് ഹബിലേക്ക് കണക്റ്റ് ചെയ്ത് ഡാറ്റ സ്വീകരിക്കുന്നു.

    > 💁 ഔട്ട്പുട്ട് ബൈൻഡിംഗുകളും ഉപയോഗിക്കാം; അപ്പോൾ ഫംഗ്ഷന്റെ ഔട്ട്പുട്ട് മറ്റൊരു സേവനത്തിലേക്ക് അയയ്ക്കപ്പെടും. ഉദാഹരണത്തിന്, ഒരു ഡാറ്റാബേസിലേക്ക് ഔട്ട്പുട്ട് ബൈൻഡിംഗ് ചേർത്ത് ഫംഗ്ഷനിൽ നിന്ന് IoT Hub ഇവന്റ് തിരികെ നൽകാം; അത് സ്വയമേവ ഡാറ്റാബേസിൽ ചേർക്കപ്പെടും.

    ✅ കുറച്ച് ഗവേഷണം നടത്തുക: ഇതിലെ ബൈൻഡിംഗുകളെക്കുറിച്ച് വായിക്കുക [Azure Functions ട്രിഗറുകളും ബൈൻഡിംഗുകളും സംബന്ധിച്ച ആശയങ്ങളുടെ ഡോക്യുമെന്റേഷൻ](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    ഈ `bindings` വിഭാഗത്തിൽ ബൈൻഡിംഗിന്റെ കോൺഫിഗറേഷൻ ഉൾപ്പെടുന്നു. ശ്രദ്ധിക്കേണ്ട മൂല്യങ്ങൾ ഇവയാണ്:

  * `"type": "eventHubTrigger"` - Event Hub-ിൽ നിന്നുള്ള ഇവന്റുകൾ കേൾക്കണമെന്ന് ഇത് ഫംഗ്ഷനോട് പറയുന്നു
  * `"name": "events"` - Event Hub ഇവന്റുകൾക്കായി ഉപയോഗിക്കേണ്ട പാരാമീറ്റർ നാമമാണിത്. Python കോഡിലെ `main` ഫംഗ്ഷനിലുള്ള പാരാമീറ്റർ നാമവുമായി ഇത് പൊരുത്തപ്പെടുന്നു.
  * `"direction": "in"` - ഇതൊരു ഇൻപുട്ട് ബൈൻഡിംഗാണ്; ഇവന്റ് ഹബിൽ നിന്നുള്ള ഡാറ്റ ഫംഗ്ഷനിലേക്ക് വരുന്നു
  * `"connection": ""` - കണക്ഷൻ സ്ട്രിംഗ് വായിക്കേണ്ട ക്രമീകരണത്തിന്റെ പേര് ഇത് നിർവചിക്കുന്നു. പ്രാദേശികമായി പ്രവർത്തിപ്പിക്കുമ്പോൾ, ഈ ക്രമീകരണം `local.settings.json` ഫയലിൽ നിന്നാണ് വായിക്കുക.

    > 💁 കണക്ഷൻ സ്ട്രിംഗ് `function.json` ഫയലിൽ സൂക്ഷിക്കാനാവില്ല; അത് ക്രമീകരണങ്ങളിൽ നിന്ന് വായിക്കണം. കണക്ഷൻ സ്ട്രിംഗ് അബദ്ധത്തിൽ പുറത്താകുന്നത് തടയാനാണിത്.

1. കാരണം [Azure Functions ടെംപ്ലേറ്റിലെ ഒരു ബഗ്](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` എന്നതിൽ `cardinality` ഫീൽഡിന് തെറ്റായ മൂല്യമാണുള്ളത്. ഈ ഫീൽഡിലെ മൂല്യം `many` എന്നതിൽ നിന്ന് `one`:

    ```json
    "cardinality": "one",
    ```

1. എന്നതിലേക്ക് പുതുക്കുക `"connection"` എന്നതിന്റെ മൂല്യം പുതുക്കി `function.json` ഫയലിലെ `local.settings.json` ഫയലിലേക്ക് ചേർത്ത പുതിയ മൂല്യത്തിലേക്ക് ചൂണ്ടിക്കാണിക്കുക:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 ഓർക്കുക - ഇത് ക്രമീകരണത്തിലേക്കാണ് ചൂണ്ടിക്കാണിക്കേണ്ടത്; യഥാർത്ഥ കണക്ഷൻ സ്ട്രിംഗ് ഇതിൽ ഉൾപ്പെടുത്തരുത്.

1. കണക്ഷൻ സ്ട്രിംഗിൽ `eventHubName` മൂല്യമുണ്ട്. അതിനാൽ `function.json` ഫയലിലെ ഇതിന്റെ മൂല്യം മായ്ച്ചുകളയണം. ഈ മൂല്യം ശൂന്യമായ സ്ട്രിംഗായി പുതുക്കുക:

    ```json
    "eventHubName": "",
    ```

### ടാസ്‌ക് - ഇവന്റ് ട്രിഗർ പ്രവർത്തിപ്പിക്കുക

1. IoT Hub ഇവന്റ് മോണിറ്റർ പ്രവർത്തിക്കുന്നില്ലെന്ന് ഉറപ്പാക്കുക. ഇത് Functions ആപ്പിനൊപ്പം ഒരേസമയം പ്രവർത്തിക്കുന്നുണ്ടെങ്കിൽ, Functions ആപ്പിന് കണക്റ്റ് ചെയ്യാനും ഇവന്റുകൾ സ്വീകരിക്കാനും കഴിയില്ല.

    > 💁 വ്യത്യസ്ത *കൺസ്യൂമർ ഗ്രൂപ്പുകൾ*. ഉപയോഗിച്ച് ഒന്നിലധികം ആപ്പുകൾക്ക് IoT Hub എൻഡ്‌പോയിന്റുകളിലേക്ക് കണക്റ്റ് ചെയ്യാം. ഇതിനെക്കുറിച്ച് പിന്നീടുള്ള പാഠത്തിൽ വിശദീകരിക്കും.

1. Functions ആപ്പ് പ്രവർത്തിപ്പിക്കാൻ, VS Code ടെർമിനലിൽ നിന്ന് താഴെ പറയുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക

    ```sh
    func start
    ```

    Functions ആപ്പ് ആരംഭിക്കുകയും `iot-hub-trigger` ഫംഗ്ഷൻ കണ്ടെത്തുകയും ചെയ്യും. തുടർന്ന്, കഴിഞ്ഞ ഒരു ദിവസത്തിനിടെ IoT Hub-ിലേക്ക് അയച്ചിട്ടുള്ള ഇവന്റുകൾ ഇത് പ്രോസസ്സ് ചെയ്യും.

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

    ഫംഗ്ഷനിലേക്കുള്ള ഓരോ വിളിയും ഔട്ട്പുട്ടിൽ ഒരു `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ബ്ലോക്കിനുള്ളിലായിരിക്കും. അതിനാൽ ഓരോ ഫംഗ്ഷൻ വിളിയിലും എത്ര സന്ദേശങ്ങൾ പ്രോസസ്സ് ചെയ്തെന്ന് കാണാനാകും.

1. നിങ്ങളുടെ IoT ഉപകരണം പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. Functions ആപ്പിൽ മണ്ണിലെ ഈർപ്പത്തിന്റെ പുതിയ സന്ദേശങ്ങൾ പ്രത്യക്ഷപ്പെടുന്നത് കാണാം.

1. Functions ആപ്പ് നിർത്തി വീണ്ടും ആരംഭിക്കുക. മുമ്പത്തെ സന്ദേശങ്ങൾ വീണ്ടും പ്രോസസ്സ് ചെയ്യില്ലെന്നും പുതിയ സന്ദേശങ്ങൾ മാത്രമേ പ്രോസസ്സ് ചെയ്യൂ എന്നും കാണാം.

> 💁 VS Code Functions-ന്റെ ഡീബഗ്ഗിംഗിനെയും പിന്തുണയ്ക്കുന്നു. ഓരോ കോഡ് വരിയുടെയും തുടക്കത്തിലുള്ള അരികിൽ ക്ലിക്ക് ചെയ്തോ, അല്ലെങ്കിൽ കോഡ് വരിയിൽ കർസർ വെച്ച് ഇത് തിരഞ്ഞെടുത്തോ ബ്രേക്ക്‌പോയിന്റുകൾ സജ്ജമാക്കാം: *Run -> Toggle breakpoint*, അല്ലെങ്കിൽ `F9`അമർത്തുക. ഇത് തിരഞ്ഞെടുത്ത് ഡീബഗ്ഗർ ആരംഭിക്കാം: *Run -> Start debugging*, അമർത്തിയോ, അല്ലെങ്കിൽ `F5`തിരഞ്ഞെടുത്തോ *Run and debug* പാളി തിരഞ്ഞെടുത്ത് **Start debugging** ബട്ടൺ തിരഞ്ഞെടുത്തോ ഡീബഗ്ഗർ ആരംഭിക്കാം. ഇങ്ങനെ ചെയ്യുന്നതിലൂടെ പ്രോസസ്സ് ചെയ്യുന്ന ഇവന്റുകളുടെ വിശദാംശങ്ങൾ കാണാം.

#### പ്രശ്നപരിഹാരം

* താഴെ പറയുന്ന പിശക് ലഭിച്ചാൽ:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite പ്രവർത്തിക്കുന്നുണ്ടെന്നും `AzureWebJobsStorage` ഫയലിൽ `local.settings.json` എന്നത് സജ്ജീകരിച്ചിട്ടുണ്ടെന്നും പരിശോധിക്കുക `UseDevelopmentStorage=true`.

* താഴെ പറയുന്ന പിശക് ലഭിച്ചാൽ:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    ഫയലിലെ `cardinality` എന്നത് `function.json` ആയി സജ്ജീകരിച്ചിട്ടുണ്ടെന്ന് പരിശോധിക്കുക `one`.

* താഴെ പറയുന്ന പിശക് ലഭിച്ചാൽ:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    ഫയലിലെ `eventHubName` എന്നത് `function.json` ശൂന്യമായ സ്ട്രിംഗായി സജ്ജീകരിച്ചിട്ടുണ്ടെന്ന് പരിശോധിക്കുക.

## സർവർലെസ് കോഡിൽ നിന്ന് നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥനകൾ അയയ്ക്കുക

ഇതുവരെ, Event Hub-അനുയോജ്യമായ എൻഡ്‌പോയിന്റ് ഉപയോഗിച്ച് നിങ്ങളുടെ Functions ആപ്പ് IoT Hub-ിൽ നിന്നുള്ള സന്ദേശങ്ങൾ കേൾക്കുകയാണ്. ഇനി IoT ഉപകരണത്തിലേക്ക് കമാൻഡുകൾ അയയ്ക്കണം. IoT Hub-ിലേക്ക് *Registry Manager*. വഴി മറ്റൊരു കണക്ഷൻ ഉപയോഗിച്ചാണ് ഇത് ചെയ്യുന്നത്. IoT Hub-ിൽ രജിസ്റ്റർ ചെയ്തിട്ടുള്ള ഉപകരണങ്ങൾ കാണാനും, ക്ലൗഡിൽ നിന്ന് ഉപകരണത്തിലേക്കുള്ള സന്ദേശങ്ങൾ അയച്ചും നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥനകൾ നടത്തിയും ഉപകരണ ട്വിൻ പുതുക്കിയും അവയുമായി ആശയവിനിമയം നടത്താനും Registry Manager സഹായിക്കുന്നു. IoT Hub-ിൽ നിന്ന് IoT ഉപകരണങ്ങൾ രജിസ്റ്റർ ചെയ്യാനും പുതുക്കാനും ഇല്ലാതാക്കാനും ഇത് ഉപയോഗിക്കാം.

Registry Manager-ലേക്ക് കണക്റ്റ് ചെയ്യാൻ, നിങ്ങൾക്ക് ഒരു കണക്ഷൻ സ്ട്രിംഗ് ആവശ്യമാണ്.

### ടാസ്‌ക് - Registry Manager-ന്റെ കണക്ഷൻ സ്ട്രിംഗ് നേടുക

1. കണക്ഷൻ സ്ട്രിംഗ് ലഭിക്കാൻ, താഴെ പറയുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<hub_name>` നിങ്ങളുടെ IoT Hub-ിനായി ഉപയോഗിച്ച പേരുപയോഗിച്ച്.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code-ൽ `local.settings.json` ഫയൽ തുറക്കുക. അതിലെ `Values` വിഭാഗത്തിനുള്ളിൽ താഴെ പറയുന്ന അധിക മൂല്യം ചേർക്കുക:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    മാറ്റിസ്ഥാപിക്കുക `<connection string>` മുൻ ഘട്ടത്തിൽ ലഭിച്ച മൂല്യം ഉപയോഗിച്ച്. സാധുവായ JSON ആക്കാൻ മുകളിലെ വരിയുടെ അവസാനം കോമ ചേർക്കേണ്ടതുണ്ട്.

### ടാസ്‌ക് - ഒരു ഉപകരണത്തിലേക്ക് നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥന അയയ്ക്കുക

1. Registry Manager-നുള്ള SDK ഒരു Pip പാക്കേജ് വഴി ലഭ്യമാണ്. ഈ പാക്കേജിനെ ആശ്രയത്വമായി ചേർക്കാൻ `requirements.txt` ഫയലിൽ താഴെ പറയുന്ന വരി ചേർക്കുക:

    ```sh
    azure-iot-hub
    ```

1. VS Code ടെർമിനലിൽ വിർച്വൽ എൻവയോൺമെന്റ് സജീവമാണെന്ന് ഉറപ്പാക്കി, Pip പാക്കേജുകൾ ഇൻസ്റ്റാൾ ചെയ്യാൻ താഴെ പറയുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    pip install -r requirements.txt
    ```

1. താഴെ പറയുന്ന ഇംപോർട്ടുകൾ `__init__.py` ഫയലിലേക്ക് ചേർക്കുക:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    ഇത് ചില സിസ്റ്റം ലൈബ്രറികളും Registry Manager-ുമായി ഇടപഴകാനും നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥനകൾ അയയ്ക്കാനുമുള്ള ലൈബ്രറികളും ഇംപോർട്ട് ചെയ്യുന്നു.

1. ഇതിനുള്ളിലെ കോഡ് നീക്കം ചെയ്യുക `main` മെത്തഡ്; എന്നാൽ മെത്തഡ് തന്നെ നിലനിർത്തുക.

1. എന്ന `main` മെത്തഡിൽ, താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    IoT ഉപകരണം അയച്ച JSON സന്ദേശം അടങ്ങിയ ഇവന്റിന്റെ ബോഡി ഈ കോഡ് വേർതിരിച്ചെടുക്കുന്നു.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. ഇതിന് താഴെ, താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    സന്ദേശത്തിൽ നിന്ന് മണ്ണിലെ ഈർപ്പം ഈ കോഡ് ലഭ്യമാക്കുന്നു. തുടർന്ന് ഇത് മണ്ണിലെ ഈർപ്പം പരിശോധിച്ച്, അതിന്റെ മൂല്യത്തെ ആശ്രയിച്ച് `relay_on` അല്ലെങ്കിൽ `relay_off` നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥനയ്ക്കായി ഒരു സഹായക ക്ലാസ് സൃഷ്ടിക്കുന്നു. മെത്തഡ് അഭ്യർത്ഥനയ്ക്ക് പേലോഡ് ആവശ്യമില്ലാത്തതിനാൽ, ശൂന്യമായ JSON ഡോക്യുമെന്റാണ് അയയ്ക്കുന്നത്.

1. ഇതിന് താഴെ, താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    ഈ കോഡ് `REGISTRY_MANAGER_CONNECTION_STRING` ലോഡ് ചെയ്യുന്നത് `local.settings.json` ഫയലിൽ നിന്നാണ്. ഈ ഫയലിലെ മൂല്യങ്ങൾ പരിസ്ഥിതി വേരിയബിളുകളായി ലഭ്യമാക്കുന്നു; അവയെ `os.environ` ഫംഗ്ഷൻ ഉപയോഗിച്ച് വായിക്കാം. എല്ലാ പരിസ്ഥിതി വേരിയബിളുകളുടെയും ഡിക്ഷണറി നൽകുന്ന ഫംഗ്ഷനാണിത്.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. ഇതിന് താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    ടെലിമെട്രി അയച്ച ഉപകരണത്തിലേക്ക് ഡയറക്ട് മെത്തഡ് അഭ്യർത്ഥന അയയ്ക്കാൻ രജിസ്ട്രി മാനേജരോട് ഈ കോഡ് നിർദേശിക്കുന്നു.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions ആപ്പ് പ്രവർത്തിപ്പിച്ച്, നിങ്ങളുടെ IoT ഉപകരണം ഡാറ്റ അയയ്ക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. സന്ദേശങ്ങൾ പ്രോസസ്സ് ചെയ്യപ്പെടുന്നതും ഡയറക്ട് മെത്തഡ് അഭ്യർത്ഥനകൾ അയയ്ക്കുന്നതും നിങ്ങൾക്ക് കാണാം. മൂല്യങ്ങൾ മാറുന്നതും റിലേ ഓണാകുന്നതും ഓഫാകുന്നതും കാണാൻ മണ്ണിലെ ഈർപ്പ സെൻസർ മണ്ണിലേക്ക് കയറ്റുകയും പുറത്തെടുക്കുകയും ചെയ്യുക.

> 💁 ഈ കോഡ് കണ്ടെത്താൻ കഴിയുന്നത് [കോഡ്/ഫംഗ്ഷൻസ്](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ഫോൾഡറിലാണ്.

## നിങ്ങളുടെ സെർവർലെസ് കോഡ് ക്ലൗഡിലേക്ക് വിന്യസിക്കുക

നിങ്ങളുടെ കോഡ് ഇപ്പോൾ ലോക്കലായി പ്രവർത്തിക്കുന്നു. അതിനാൽ അടുത്ത ഘട്ടം Functions App ക്ലൗഡിലേക്ക് വിന്യസിക്കുകയാണ്.

### ചുമതല - ക്ലൗഡ് വിഭവങ്ങൾ സൃഷ്ടിക്കുക

നിങ്ങളുടെ Functions ആപ്പ് Azure-ലെ ഒരു Functions App വിഭവത്തിലേക്ക് വിന്യസിക്കണം; അത് നിങ്ങളുടെ IoT Hub-നായി സൃഷ്ടിച്ച Resource Group-നുള്ളിലായിരിക്കണം. ലോക്കലായി പ്രവർത്തിക്കുന്ന അനുകരിച്ച അക്കൗണ്ടിന് പകരമായി Azure-ൽ ഒരു Storage Account കൂടി സൃഷ്ടിക്കേണ്ടതുണ്ട്.

1. ഒരു സ്റ്റോറേജ് അക്കൗണ്ട് സൃഷ്ടിക്കാൻ താഴെ പറയുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    മാറ്റിസ്ഥാപിക്കുക `<storage_name>` നിങ്ങളുടെ സ്റ്റോറേജ് അക്കൗണ്ടിന്റെ പേരുകൊണ്ട്. സ്റ്റോറേജ് അക്കൗണ്ട് ആക്സസ് ചെയ്യാൻ ഉപയോഗിക്കുന്ന URL-ന്റെ ഭാഗമായതിനാൽ ഈ പേര് ആഗോളതലത്തിൽ തനതായിരിക്കണം. ഈ പേരിൽ ചെറിയ അക്ഷരങ്ങളും അക്കങ്ങളും മാത്രമേ ഉപയോഗിക്കാനാകൂ; മറ്റ് ചിഹ്നങ്ങളൊന്നും പാടില്ല, കൂടാതെ പേരിന് പരമാവധി 24 അക്ഷരങ്ങൾ മാത്രമേ ഉണ്ടാകൂ. ഉദാഹരണത്തിന് `sms` എന്നതുപോലെ എന്തെങ്കിലും ഉപയോഗിച്ച്, അവസാനം ക്രമരഹിതമായ ചില വാക്കുകളോ നിങ്ങളുടെ പേരോ പോലുള്ള തനതായ ഒരു തിരിച്ചറിയൽ ചേർക്കുക.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. ഒരു Function App സൃഷ്ടിക്കാൻ താഴെ പറയുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<location>` മുമ്പത്തെ പാഠത്തിൽ Resource Group സൃഷ്ടിച്ചപ്പോൾ ഉപയോഗിച്ച ലൊക്കേഷൻ കൊണ്ട്.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### ചുമതല - നിങ്ങളുടെ ആപ്ലിക്കേഷൻ ക്രമീകരണങ്ങൾ അപ്‌ലോഡ് ചെയ്യുക

നിങ്ങളുടെ Functions App വികസിപ്പിച്ചപ്പോൾ, ചില ക്രമീകരണങ്ങൾ `local.settings.json` ഫയലിൽ നിങ്ങളുടെ IoT Hub-നുള്ള കണക്ഷൻ സ്ട്രിങ്ങുകൾക്കായി സൂക്ഷിച്ചിരുന്നു. നിങ്ങളുടെ കോഡിന് ഉപയോഗിക്കാനാകുന്നതിനായി ഇവ Azure-ലെ നിങ്ങളുടെ Functions App-ന്റെ Application Settings-ലേക്ക് എഴുതണം.

> 🎓 `local.settings.json` ഫയൽ ലോക്കൽ വികസന ക്രമീകരണങ്ങൾക്കായി മാത്രമുള്ളതാണ്. ഇവ GitHub പോലുള്ള സോഴ്സ് കോഡ് കൺട്രോളിലേക്ക് ചെക്ക് ഇൻ ചെയ്യരുത്. ക്ലൗഡിലേക്ക് വിന്യസിക്കുമ്പോൾ Application Settings ആണ് ഉപയോഗിക്കുന്നത്. Application Settings എന്നത് ക്ലൗഡിൽ ഹോസ്റ്റ് ചെയ്യുന്ന കീ/മൂല്യ ജോഡികളാണ്. നിങ്ങളുടെ കോഡിലോ, കോഡ് IoT Hub-ലേക്ക് കണക്റ്റ് ചെയ്യുമ്പോൾ റൺടൈമിലോ, ഇവ പരിസ്ഥിതി വേരിയബിളുകളിൽ നിന്ന് വായിക്കുന്നു.

1. താഴെ പറയുന്ന കമാൻഡ് പ്രവർത്തിപ്പിച്ച് `IOT_HUB_CONNECTION_STRING` ക്രമീകരണം Functions App-ന്റെ Application Settings-ൽ സജ്ജീകരിക്കുക:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    മാറ്റിസ്ഥാപിക്കുക `<functions_app_name>` നിങ്ങളുടെ Functions App-നായി ഉപയോഗിച്ച പേരുകൊണ്ട്.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. മുകളിലെ ഘട്ടം വീണ്ടും ചെയ്യുക, എന്നാൽ ഇതിന്റെ മൂല്യം സജ്ജീകരിക്കുക `REGISTRY_MANAGER_CONNECTION_STRING` നിങ്ങളുടെ `local.settings.json` ഫയലിലെ അനുബന്ധ മൂല്യത്തിന്.

ഈ കമാൻഡുകൾ പ്രവർത്തിപ്പിക്കുമ്പോൾ, ഫംഗ്ഷൻ ആപ്പിനുള്ള എല്ലാ Application Settings-കളുടെയും പട്ടികയും അവ ഔട്ട്പുട്ട് ചെയ്യും. നിങ്ങളുടെ മൂല്യങ്ങൾ ശരിയായി സജ്ജീകരിച്ചിട്ടുണ്ടോയെന്ന് പരിശോധിക്കാൻ ഇത് ഉപയോഗിക്കാം.

> 💁 ഇതിനായി ഇതിനകം ഒരു മൂല്യം സജ്ജീകരിച്ചിട്ടുള്ളതായി കാണാം: `AzureWebJobsStorage`. നിങ്ങളുടെ `local.settings.json` ഫയലിൽ, ലോക്കൽ സ്റ്റോറേജ് എമുലേറ്റർ ഉപയോഗിക്കാനുള്ള മൂല്യമായിരുന്നു ഇത്. Functions App സൃഷ്ടിച്ചപ്പോൾ, ഒരു പാരാമീറ്ററായി നിങ്ങൾ സ്റ്റോറേജ് അക്കൗണ്ട് നൽകി; ഈ ക്രമീകരണത്തിൽ അത് സ്വയമേവ സജ്ജീകരിക്കപ്പെടുന്നു.

### ചുമതല - നിങ്ങളുടെ Functions App ക്ലൗഡിലേക്ക് വിന്യസിക്കുക

ഇപ്പോൾ Functions App തയ്യാറായതിനാൽ, നിങ്ങളുടെ കോഡ് വിന്യസിക്കാം.

1. നിങ്ങളുടെ Functions App പ്രസിദ്ധീകരിക്കാൻ VS Code ടെർമിനലിൽ നിന്ന് താഴെ പറയുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<functions_app_name>` നിങ്ങളുടെ Functions App-നായി ഉപയോഗിച്ച പേരുകൊണ്ട്.

കോഡ് ഒരു പാക്കേജാക്കി Functions App-ലേക്ക് അയയ്ക്കും; അവിടെ അത് വിന്യസിച്ച് ആരംഭിക്കും. കൺസോളിൽ ധാരാളം ഔട്ട്പുട്ട് കാണാം; വിന്യാസം സ്ഥിരീകരിക്കുന്നതും വിന്യസിച്ച ഫംഗ്ഷനുകളുടെ പട്ടികയും അതിന്റെ അവസാനം വരും. ഈ സാഹചര്യത്തിൽ, ആ പട്ടികയിൽ ട്രിഗർ മാത്രമേ ഉണ്ടാകൂ.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

നിങ്ങളുടെ IoT ഉപകരണം പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. മണ്ണിലെ ഈർപ്പം ക്രമീകരിച്ചോ സെൻസർ മണ്ണിലേക്ക് കയറ്റുകയും പുറത്തെടുക്കുകയും ചെയ്തോ ഈർപ്പനില മാറ്റുക. മണ്ണിലെ ഈർപ്പം മാറുന്നതിനനുസരിച്ച് റിലേ ഓണാകുന്നതും ഓഫാകുന്നതും കാണാം.

---

## 🚀 വെല്ലുവിളി

മുമ്പത്തെ പാഠത്തിൽ, റിലേ ഓണായിരിക്കുമ്പോഴും അത് ഓഫാക്കിയതിന് ശേഷമുള്ള ചെറിയ സമയത്തേക്കും MQTT സന്ദേശങ്ങളിൽ നിന്ന് അൺസബ്സ്ക്രൈബ് ചെയ്ത് റിലേയുടെ സമയക്രമം നിങ്ങൾ കൈകാര്യം ചെയ്തു. ഇവിടെ ഈ രീതി ഉപയോഗിക്കാനാവില്ല - നിങ്ങളുടെ IoT Hub ട്രിഗറിൽ നിന്ന് അൺസബ്സ്ക്രൈബ് ചെയ്യാൻ കഴിയില്ല.

നിങ്ങളുടെ Functions App-ൽ ഇത് കൈകാര്യം ചെയ്യാൻ കഴിയുന്ന വ്യത്യസ്ത മാർഗങ്ങളെക്കുറിച്ച് ചിന്തിക്കുക.

## പാഠാനന്തര ക്വിസ്

[പാഠാനന്തര ക്വിസ്](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## ആവർത്തനവും സ്വയംപഠനവും

* സെർവർലെസ് കമ്പ്യൂട്ടിംഗിനെക്കുറിച്ച് വായിക്കുക: [വിക്കിപീഡിയയിലെ Serverless Computing പേജ്](https://wikipedia.org/wiki/Serverless_computing)
* കൂടുതൽ ഉദാഹരണങ്ങൾ ഉൾപ്പെടെ Azure-ൽ സെർവർലെസ് ഉപയോഗിക്കുന്നതിനെക്കുറിച്ച് വായിക്കുക: [നിങ്ങളുടെ IoT ആവശ്യങ്ങൾക്കായി സെർവർലെസ് ഉപയോഗിക്കാം - Azure ബ്ലോഗ് പോസ്റ്റ്](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions-നെക്കുറിച്ച് കൂടുതൽ അറിയുക: [Azure Functions YouTube ചാനൽ](https://www.youtube.com/c/AzureFunctions)

## അസൈൻമെന്റ്

[റിലേയുടെ മാനുവൽ നിയന്ത്രണം ചേർക്കുക](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->