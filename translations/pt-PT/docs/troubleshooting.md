# Guia de resolução de problemas do Raspberry Pi

Este guia apresenta soluções para problemas comuns encontrados ao executar projetos de IoT em dispositivos Raspberry Pi.  
Foi concebido para principiantes que seguem o currículo IoT-For-Beginners, mas também é útil para o desenvolvimento geral no Pi.

---

## 1. Erros de instalação e dependências

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Isto acontece quando os módulos Python necessários não estão instalados.

**Solução:**
```bash
pip3 install <module_name>
```

### ❗ Permissão negada ao executar scripts
Muitas vezes, isto deve-se ao acesso a GPIO, I2C ou ao hardware do sistema sem privilégios elevados.

**Solução rápida:**
```bash
sudo python3 script.py
```

**Solução recomendada (evita usar `sudo` sempre):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI não funciona

### ❗ `RuntimeError: No access to GPIO`

Adicione o utilizador ao grupo GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Dispositivos SPI não detetados

1. Ative as interfaces:
   ```bash
   sudo raspi-config
   ```
   → **Opções de interface**
   
   → **Ativar I2C** / **Ativar SPI**
2. Verifique se o dispositivo I2C aparece:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Problemas com a câmara / e o vídeo
❗ Câmara não detetada ou não arranca

1. Ative a interface da câmara:
   ```bash
   sudo raspi-config
   ```
   → **Opções de interface** → **Câmara** → **Ativar**
2. Reinicie o sistema:
   ```bash
   sudo reboot
   ```
3. Verifique se a câmara está visível:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / Problemas de conectividade SSH / e de ligação

| Problema                          | Solução                                           |
| -------------------------------- | --------------------------------------------- |
| Ligação SSH recusada           | `sudo raspi-config → Interface Options → SSH` |
| Dispositivo não aparece na rede    | Verifique o IP com: `hostname -I`                 |
| Wi-Fi lento / ligação instável | Prefira a banda de 2,4 GHz e atualize o sistema operativo                |
| Não é possível aceder ao Pi sem monitor, teclado e rato     | Adicione o ficheiro `ssh` à partição de arranque              |

---

## 5. Problemas de desempenho

### ❗ Raspberry Pi lento / com atrasos

Feche as aplicações que não está a utilizar

Reduza os serviços em segundo plano

Utilize o Raspberry Pi OS Lite se não precisar de um ambiente de trabalho

Certifique-se de que a fonte de alimentação é suficiente (5 V/3 A ou superior)

* **Verifique a utilização do CPU / e da memória:** 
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