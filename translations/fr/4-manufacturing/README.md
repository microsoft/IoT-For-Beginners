# Fabrication et transformation : utiliser l’IoT pour améliorer la transformation des aliments

Une fois que les aliments arrivent dans un centre de distribution ou une usine de transformation, ils ne sont pas toujours simplement expédiés aux supermarchés. Souvent, ils passent par plusieurs étapes de transformation, comme le tri selon leur qualité. Autrefois, cette tâche était effectuée manuellement : elle commençait dans les champs, où les cueilleurs ne récoltaient que les fruits mûrs, puis, à l’usine, les fruits défilaient sur un tapis roulant et les employés retiraient à la main ceux qui étaient meurtris ou pourris. Ayant moi-même cueilli et trié des fraises pendant un emploi d’été durant mes études, je peux témoigner que ce n’est pas un travail agréable.

Les installations plus modernes s’appuient sur l’IoT pour le tri. Certains des premiers appareils, comme les trieuses de [Weco](https://wecotek.com) utilisent des capteurs optiques pour détecter la qualité des produits, en rejetant par exemple les tomates vertes. Ces appareils peuvent être installés sur les récolteuses directement dans les exploitations agricoles ou dans les usines de transformation.

À mesure que l’intelligence artificielle (IA) et l’apprentissage automatique (AA)progressent, ces machines peuvent devenir plus sophistiquées et utiliser des modèles d’apprentissage automatique entraînés à distinguer les fruits des corps étrangers, comme les pierres, la terre ou les insectes. Ces modèles peuvent également être entraînés à détecter la qualité des fruits, et pas seulement les fruits meurtris, mais aussi les signes précoces de maladie ou d’autres problèmes de culture.

> 🎓 Le terme *modèle d’apprentissage automatique* désigne le résultat de l’entraînement d’un logiciel d’apprentissage automatique sur un ensemble de données. Par exemple, vous pouvez entraîner un modèle d’apprentissage automatique à distinguer les tomates mûres des tomates pas mûres, puis utiliser le modèle sur de nouvelles images pour vérifier si les tomates sont mûres ou non.

Dans ces 4 leçons, vous apprendrez à entraîner des modèles d’IA basés sur des images pour détecter la qualité des fruits, à les utiliser depuis un appareil IoT et à les exécuter en périphérie, c’est-à-dire sur un appareil IoT plutôt que dans le cloud.

> 💁 Ces leçons utiliseront certaines ressources cloud. Si vous ne terminez pas toutes les leçons de ce projet, veillez à [nettoyer votre projet](../clean-up.md).

## Thèmes

1. [Entraîner un détecteur de qualité des fruits](./lessons/1-train-fruit-detector/README.md)
1. [Vérifier la qualité des fruits depuis un appareil IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Exécuter votre détecteur de fruits en périphérie](./lessons/3-run-fruit-detector-edge/README.md)
1. [Déclencher la détection de la qualité des fruits à partir d’un capteur](./lessons/4-trigger-fruit-detector/README.md)

## Crédits

Toutes les leçons ont été rédigées avec ♥️ par [Jen Fox](https://github.com/jenfoxbot) et [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->