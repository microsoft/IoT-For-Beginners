# 퀴즈

다음은 [IoT for Beginners](https://aka.ms/iot-beginners)의 강의 전·후 퀴즈입니다. 앱은 Vue 3, Vue Router 4, Vue I18n 11을 사용하며, 개발 및 프로덕션 빌드에는 Vite를 사용합니다.

퀴즈 질문은 `src/assets/translations`에서 번들로 제공됩니다. 질문을 수정할 때는 기존 JSON 형식을 유지하세요. 질문 텍스트는 HTML이나 번역 메시지 표현식이 아닌 일반 텍스트로 표시됩니다.

## 프로젝트 설정

Node.js 22 계열의 22.12 이상 또는 Node.js 24 이상을 설치하세요. `quiz-app` 폴더에서 잠금 파일에 기록된 정확한 버전을 설치하세요:

```sh
npm ci
```

개발 서버를 시작한 다음 터미널에 표시된 localhost URL을 여세요:

```sh
npm run serve
```

개발 서버는 다음 주소에 바인딩됩니다: `127.0.0.1`에 바인딩됩니다. 로컬에서만 사용하세요. 프로덕션 서버가 아니므로 인터넷에 노출해서는 안 됩니다.

## 빌드 및 확인

에 정적 프로덕션 파일을 빌드한 다음 ESLint로 소스 코드를 검사하세요: `dist`에서 정적 프로덕션 파일을 빌드한 다음 ESLint로 소스 코드를 검사하세요:

```sh
npm run build
npm run lint
```

프로덕션 빌드를 로컬에서 사용해 보려면 `npm run preview`을 실행하세요. 개발 및 미리보기 명령은 모두 로컬 전용입니다.

브라우저 회귀 테스트는 지원되는 네 가지 로캘, 퀴즈 답변 및 완료, 탐색, 지원되지 않는 로캘 입력을 모두 검사합니다. 위에서 퀴즈 앱을 빌드한 후 저장소 루트에서 다음 명령을 실행하여 테스트 종속성과 브라우저를 설치한 다음 테스트를 실행하세요:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Azure에 배포하기

배포할 항목은 `quiz-app/dist`이며, 소스 트리나 개발 서버가 아닙니다. [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)에서 포크를 연결하고 다음 빌드 설정을 사용하세요:

| 설정 | 값 |
| --- | --- |
| 앱 위치 | `quiz-app` |
| API 위치 | 비워 두기 |
| 출력 위치 | `dist` |
| Node.js | 지원되는 버전 `package.json` |

Azure가 배포 워크플로를 생성하도록 하고 배포 토큰을 GitHub Actions 비밀로 저장하세요. 토큰을 소스 코드에 절대 넣지 마세요.

포함된 `public/staticwebapp.config.json` 은(는) 다음과 같은 클라이언트 측 경로를 `/quiz/1` 로 `index.html`으로 다시 작성하므로 퀴즈 URL을 새로고침해도 작동합니다. 다른 정적 호스트에서도 동일한 히스토리 폴백이 필요합니다. 하위 디렉터리에 배포하려면 Vite의 `base` 옵션을 `vite.config.mjs`에서 설정하세요. 라우터는 해당 기본 경로를 자동으로 사용합니다.

크레딧: [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->