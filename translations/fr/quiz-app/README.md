# Questionnaires

Voici les questionnaires avant et après les cours pour [IoT for Beginners](https://aka.ms/iot-beginners). L’application utilise Vue 3, Vue Router 4 et Vue I18n 11, avec Vite pour le développement et les compilations de production.

Les questions du quiz sont regroupées à partir de `src/assets/translations`. Conservez leur format JSON existant lorsque vous modifiez les questions ; le texte des questions est affiché en texte brut, et non en HTML ou en expressions de messages de traduction.

## Configuration du projet

Installez Node.js 22.12 ou une version ultérieure de la branche Node 22, ou Node 24 ou une version ultérieure. Depuis le dossier `quiz-app` , installez les versions exactes indiquées dans le fichier de verrouillage :

```sh
npm ci
```

Démarrez le serveur de développement, puis ouvrez l’URL localhost affichée dans votre terminal :

```sh
npm run serve
```

Le serveur de développement écoute sur `127.0.0.1`. Gardez-le en local : ce n’est pas un serveur de production et il ne doit pas être exposé à Internet.

## Compilation et vérifications

Générez les fichiers statiques de production dans `dist`, puis vérifiez le code source avec ESLint :

```sh
npm run build
npm run lint
```

Pour essayer localement la compilation de production, exécutez `npm run preview`. Les commandes de développement et d’aperçu sont toutes deux réservées à un usage local.

Les tests de régression dans le navigateur couvrent les quatre langues prises en charge, les réponses au quiz et sa finalisation, la navigation ainsi que les entrées de langue non prises en charge. Après avoir compilé l’application de quiz ci-dessus, exécutez ces commandes depuis la racine du dépôt pour installer les dépendances de test et le navigateur, puis lancer les tests :

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Déploiement sur Azure

Déployez le contenu de `quiz-app/dist`, et non l’arborescence des sources ni le serveur de développement. Dans [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), connectez votre fork et utilisez ces paramètres de compilation :

| Paramètre | Valeur |
| --- | --- |
| Emplacement de l’application | `quiz-app` |
| Emplacement de l’API | Laisser vide |
| Emplacement de sortie | `dist` |
| Node.js | Une version prise en charge par `package.json` |

Laissez Azure générer le workflow de déploiement et stocker son jeton de déploiement comme secret GitHub Actions. Ne placez jamais le jeton dans le code source.

Le fichier `public/staticwebapp.config.json` fourni réécrit les routes côté client telles que `/quiz/1` vers `index.html`, afin que l’actualisation d’une URL de quiz fonctionne. Les autres hébergeurs statiques nécessitent le même repli vers l’historique. Pour déployer dans un sous-répertoire, définissez l’option `base` de Vite dans `vite.config.mjs`; le routeur utilise automatiquement cette base.

Remerciements : inspiré de [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->