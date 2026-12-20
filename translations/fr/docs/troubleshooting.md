# Guide de dépannage Raspberry Pi

Ce guide propose des solutions aux problèmes courants rencontrés lors de l’exécution de projets IoT sur des appareils Raspberry Pi.  
Il est conçu pour les débutants qui suivent le programme IoT-For-Beginners, mais il est également utile pour le développement général sur Pi.

---

## 1. Erreurs d’installation et de dépendances

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Cela se produit lorsque les modules Python requis ne sont pas installés.

**Correctif:**
```bash
pip3 install <module_name>
```

### ❗ Accès refusé lors de l’exécution de scripts
Souvent causé par l’accès aux GPIO, à l’I2C ou au matériel système sans privilèges élevés.

**Solution rapide:**
```bash
sudo python3 script.py
```

**Solution recommandée (évite d’utiliser `sudo` à chaque fois):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI ne fonctionne pas

### ❗ `RuntimeError: No access to GPIO`

Ajouter l’utilisateur au groupe GPIO :
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / appareils SPI non détectés

1. Activer les interfaces :
   ```bash
   sudo raspi-config
   ```
   → **Options d’interface**
   
   → **Activer I2C** / **Activer SPI**
2. Vérifier si l’appareil I2C apparaît :
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Problèmes de caméra / et de vidéo
❗ Caméra non détectée ou qui ne démarre pas

1. Activer l’interface de la caméra :
   ```bash
   sudo raspi-config
   ```
   → **Options d’interface** → **Caméra** → **Activer**
2. Redémarrer le système :
   ```bash
   sudo reboot
   ```
3. Vérifier si la caméra est visible :
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problèmes de connectivité

| Problème                          | Correctif                                           |
| -------------------------------- | --------------------------------------------- |
| Connexion SSH refusée           | `sudo raspi-config → Interface Options → SSH` |
| Appareil introuvable sur le réseau    | Vérifier l’adresse IP avec : `hostname -I`                 |
| Wi-Fi lent / connexion instable | Privilégier la bande 2,4 GHz, mettre à jour le système d’exploitation                |
| Impossible d’accéder au Pi sans écran     | Ajouter le `ssh` fichier à la partition de démarrage              |

---

## 5. Problèmes de performances

### ❗ Raspberry Pi lent / qui rame

Fermer les applications inutilisées

Réduire les services en arrière-plan

Utiliser Lite OS si aucun environnement de bureau n’est nécessaire

S’assurer que l’alimentation est suffisante (5 V/3 A ou plus)

* **Vérifier l’utilisation du processeur / et de la mémoire:** 
  ```bash
  top
  htop
  ```
* **Problèmes de stockage:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->