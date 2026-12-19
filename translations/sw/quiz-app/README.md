# Maswali ya chemsha bongo

Haya ndiyo maswali ya chemsha bongo ya kabla na baada ya mihadhara kwa [IoT kwa Wanaoanza](https://aka.ms/iot-beginners). Programu hutumia Vue 3, Vue Router 4 na Vue I18n 11, huku Vite ikitumika kwa uendelezaji na miundo ya uzalishaji.

Maswali ya chemsha bongo yamejumuishwa kutoka `src/assets/translations`. Dumisha umbizo lake la JSON lililopo unapohariri maswali; maandishi ya maswali huonyeshwa kama maandishi ya kawaida, si HTML au misemo ya ujumbe wa tafsiri.

## Usanidi wa mradi

Sakinisha Node.js 22.12 au toleo jipya zaidi kwenye mfululizo wa Node 22, au Node 24 au toleo jipya zaidi. Kutoka kwenye `quiz-app` folda, sakinisha matoleo halisi yaliyorekodiwa kwenye faili ya lock:

```sh
npm ci
```

Anzisha seva ya uendelezaji, kisha fungua URL ya localhost inayoonyeshwa kwenye terminal yako:

```sh
npm run serve
```

Seva ya uendelezaji hufungamana na `127.0.0.1`. Iweke kwenye kompyuta yako pekee: si seva ya uzalishaji na haipaswi kufichuliwa kwenye Intaneti.

## Jenga na ukague

Jenga faili tuli za uzalishaji katika `dist`, kisha kagua msimbo chanzo kwa kutumia ESLint:

```sh
npm run build
npm run lint
```

Ili kujaribu muundo wa uzalishaji kwenye kompyuta yako, endesha `npm run preview`. Amri za uendelezaji na za kuhakiki hutumika kwenye kompyuta yako pekee.

Majaribio ya urejeshaji wa hitilafu za kivinjari hukagua lugha zote nne zinazotumika, majibu na ukamilishaji wa chemsha bongo, urambazaji na ingizo za lugha zisizotumika. Baada ya kujenga programu ya chemsha bongo hapo juu, endesha amri hizi kutoka kwenye mzizi wa hazina ili kusakinisha vitegemezi vya majaribio na kivinjari, kisha endesha majaribio:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Kuweka kwenye Azure

Weka yaliyomo kwenye `quiz-app/dist`, si mti wa msimbo chanzo au seva ya uendelezaji. Katika [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), unganisha fork yako na utumie mipangilio hii ya ujenzi:

| Mpangilio | Thamani |
| --- | --- |
| Mahali pa programu | `quiz-app` |
| Mahali pa API | Acha wazi |
| Mahali pa matokeo | `dist` |
| Node.js | Toleo linalotumika na `package.json` |

Ruhusu Azure itengeneze mtiririko wa kazi wa uwekaji na ihifadhi tokeni yake ya uwekaji kama siri ya GitHub Actions. Usiweke kamwe tokeni hiyo kwenye msimbo chanzo.

Faili iliyojumuishwa `public/staticwebapp.config.json` huelekeza upya njia za upande wa mteja kama vile `/quiz/1` hadi `index.html`, ili kuonyesha upya URL ya chemsha bongo kufanya kazi. Huduma nyingine za upangishaji tuli zinahitaji njia hiyo hiyo ya kurudi kwenye ukurasa wa historia. Ili kupeleka kwenye folda ndogo, weka `base` chaguo katika `vite.config.mjs`; kipanga njia hutumia msingi huo kiotomatiki.

Shukrani: Imetokana na [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->