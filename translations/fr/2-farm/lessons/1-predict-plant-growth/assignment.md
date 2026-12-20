# Visualiser les données GDD à l’aide d’un notebook Jupyter

## Instructions

Dans cette leçon, vous avez recueilli des données GDD à l’aide d’un capteur IoT. Pour obtenir des données GDD fiables, vous devez recueillir des données pendant plusieurs jours. Pour faciliter la visualisation des données de température et le calcul des GDD, vous pouvez utiliser des outils comme [les notebooks Jupyter](https://jupyter.org) pour analyser les données.

Commencez par recueillir des données pendant quelques jours. Vous devrez vous assurer que le code de votre serveur fonctionne en permanence pendant que votre appareil IoT est en marche, soit en modifiant les paramètres de gestion de l’alimentation, soit en exécutant un programme comme [ce script Python qui maintient le système actif](https://github.com/jaqsparow/keep-system-active).

Une fois que vous disposez de données de température, vous pouvez utiliser le notebook Jupyter de ce dépôt pour les visualiser et calculer les GDD. Les notebooks Jupyter combinent du code et des instructions dans des blocs appelés *cellules*, qui contiennent souvent du code Python. Vous pouvez lire les instructions, puis exécuter chaque bloc de code l’un après l’autre. Vous pouvez également modifier le code. Dans ce notebook, par exemple, vous pouvez modifier la température de base utilisée pour calculer les GDD de votre plante.

1. Créez un dossier appelé `gdd-calculation`

1. Téléchargez le fichier [gdd.ipynb](./code-notebook/gdd.ipynb) et copiez-le dans le dossier `gdd-calculation` .

1. Copiez le fichier `temperature.csv` créé par le serveur MQTT

1. Créez un nouvel environnement virtuel Python dans le dossier `gdd-calculation` .

1. Installez des paquets pip pour les notebooks Jupyter, ainsi que les bibliothèques nécessaires pour gérer et représenter les données :

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Exécutez le notebook dans Jupyter :

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter démarrera et ouvrira le notebook dans votre navigateur. Suivez les instructions du notebook pour visualiser les températures mesurées et calculer les degrés-jours de croissance.

    ![The jupyter notebook](../../../../../translated_images/fr/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Barème

| Critères | Excellent | Satisfaisant | À améliorer |
| -------- | --------- | -------- | ----------------- |
| Collecte des données | Collecter au moins 2 journées complètes de données | Collecter au moins 1 journée complète de données | Collecter quelques données |
| Calcul des GDD | Exécuter le notebook et calculer les GDD avec succès | Exécuter le notebook avec succès | Impossible d’exécuter le notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->