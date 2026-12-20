# Guia de resolução de problemas do Raspberry Pi

Este guia apresenta soluções para problemas comuns que surgem ao executar projetos de IoT em dispositivos Raspberry Pi.  
Foi concebido para principiantes que seguem o currículo IoT-For-Beginners, mas também é útil para o desenvolvimento geral no Pi.

---

## 1. Erros de instalação e dependências

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Isto acontece quando os módulos Python necessários não estão instalados.

**Solução:**
```bash
pip3 install <module_name>
```

### ❗ Acesso negado ao executar scripts
Acontece frequentemente ao aceder a GPIO, I2C ou ao hardware do sistema sem privilégios elevados.

**Solução rápida:**
```bash
sudo python3 script.py
```

**Solução recomendada (evita ter de usar `sudo` sempre):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI não funciona

### ❗ `RuntimeError: No access to GPIO`

Adicionar o utilizador ao grupo GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Dispositivos I2C / SPI não detetados

1. Ativar as interfaces:
   ```bash
   sudo raspi-config
   ```
   → **Opções de interface**
   
   → **Ativar I2C** / **Ativar SPI**
2. Verificar se o dispositivo I2C aparece:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Câmara / Problemas de vídeo
❗ Câmara não detetada ou não arranca

1. Ativar a interface da câmara:
   ```bash
   sudo raspi-config
   ```
   → **Opções de interface** → **Câmara** → **Ativar**
2. Reiniciar o sistema:
   ```bash
   sudo reboot
   ```
3. Verificar se a câmara está visível:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problemas de conectividade

| Problema                          | Solução                                           |
| -------------------------------- | --------------------------------------------- |
| Ligação SSH recusada           | `sudo raspi-config → Interface Options → SSH` |
| Dispositivo não aparece na rede    | Verificar o IP com: `hostname -I`                 |
| Wi-Fi lento / ligação instável | Preferir a banda de 2,4 GHz, atualizar o sistema operativo                |
| Impossível aceder ao Pi em modo headless     | Adicionar `ssh` ficheiro à partição de arranque              |

---

## 5. Problemas de desempenho

### ❗ Raspberry Pi lento / com atrasos

Fechar aplicações não utilizadas

Reduzir os serviços em segundo plano

Usar o Lite OS se não for necessária uma interface gráfica

Garantir uma fonte de alimentação adequada (5 V/3 A ou superior)

* **Verificar a utilização da CPU / e da memória:** 
  ```bash
  top
  htop
  ```
* **Problemas de armazenamento:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->