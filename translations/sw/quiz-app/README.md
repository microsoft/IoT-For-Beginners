# Maswali ya kujipima

Haya ni maswali ya kujipima kabla na baada ya mihadhara ya [IoT kwa Wanaoanza](https://aka.ms/iot-beginners). Programu hii hutumia Vue 3, Vue Router 4 na Vue I18n 11, huku Vite ikitumika kwa miundo ya usanidi na uzalishaji.

Maswali ya kujipima hujumuishwa kutoka `src/assets/translations`. Dumisha umbizo lake la JSON lililopo unapohariri maswali; maandishi ya swali huonyeshwa kama maandishi ya kawaida, si HTML au vielezi vya ujumbe wa tafsiri.

## Usanidi wa mradi

Sakinisha Node.js 22.12 au toleo jipya zaidi katika mfululizo wa Node 22, au Node 24 au toleo jipya zaidi. Kutoka kwenye `quiz-app` folda, sakinisha matoleo halisi yaliyorekodiwa kwenye faili ya lock:

```sh
npm ci
```

Anzisha seva ya usanidi, kisha fungua URL ya localhost iliyoonyeshwa kwenye terminal yako:

```sh
npm run serve
```

Seva ya usanidi hufungamanishwa na `127.0.0.1`. Iweke kwenye kompyuta yako pekee: si seva ya uzalishaji na haipaswi kuonyeshwa kwenye Intaneti.

## Jenga na ukague

Jenga faili tuli za uzalishaji katika `dist`, kisha kagua msimbo chanzo kwa kutumia ESLint:

```sh
npm run build
npm run lint
```

Ili kujaribu muundo wa uzalishaji kwenye kompyuta yako, tekeleza `npm run preview`. Amri za usanidi na za hakikisho zinaweza kutumika kwenye kompyuta yako pekee.

Majaribio ya urejeshaji wa kivinjari hufunika lugha zote nne zinazotumika, majibu na ukamilishaji wa maswali ya kujipima, urambazaji, na ingizo za lugha zisizotumika. Baada ya kujenga programu ya maswali ya kujipima hapo juu, tekeleza amri hizi kutoka kwenye mzizi wa hazina ili kusakinisha vitegemezi na kivinjari vya majaribio, kisha uendeshe majaribio:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Kusambaza kwenye Azure

Sambaza yaliyomo kwenye `quiz-app/dist`, si mti wa msimbo chanzo au seva ya usanidi. Katika [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), unganisha fork yako na utumie mipangilio hii ya build:

| Mpangilio | Thamani |
| --- | --- |
| Mahali pa programu | `quiz-app` |
| Mahali pa API | Acha wazi |
| Mahali pa matokeo | `dist` |
| Node.js | Toleo linaloungwa mkono na `package.json` |

Acha Azure itengeneze mtiririko wa kazi wa usambazaji na ihifadhi tokeni yake ya usambazaji kama siri ya GitHub Actions. Usiweke kamwe tokeni hiyo kwenye msimbo chanzo.

Faili iliyojumuishwa ya `public/staticwebapp.config.json` inaelekeza upya njia za upande wa mteja kama vile `/quiz/1` kwenda `index.html`, ili kuonyesha upya URL ya swali la kujipima kufanya kazi. Wapangishaji wengine tuli wanahitaji kutumia njia hiyo hiyo ya kurudi kwenye historia. Ili kusambaza kwenye saraka ndogo, weka chaguo la Vite la `base` katika `vite.config.mjs`; router hutumia msingi huo kiotomatiki.

Shukrani: Imetokana na [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->