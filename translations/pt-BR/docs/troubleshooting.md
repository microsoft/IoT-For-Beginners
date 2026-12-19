# Guia de solução de problemas do Raspberry Pi

Este guia oferece soluções para problemas comuns encontrados ao executar projetos de IoT em dispositivos Raspberry Pi.  
Ele foi desenvolvido para iniciantes que estão seguindo o currículo IoT-For-Beginners, mas também é útil para o desenvolvimento geral no Pi.

---

## 1. Erros de instalação e dependências

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Isso acontece quando os módulos Python necessários não estão instalados.

**Solução:**
```bash
pip3 install <module_name>
```

### ❗ Permissão negada ao executar scripts
Geralmente causado pelo acesso a GPIO, I2C ou hardware do sistema sem privilégios elevados.

**Solução rápida:**
```bash
sudo python3 script.py
```

**Solução recomendada (evita usar `sudo` toda vez):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI não funciona

### ❗ `RuntimeError: No access to GPIO`

Adicione o usuário ao grupo GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / dispositivos SPI não detectados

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

## 3. Problemas com a / câmera e vídeo
❗ Câmera não detectada ou não inicia

1. Ative a interface da câmera:
   ```bash
   sudo raspi-config
   ```
   → **Opções de interface** → **Câmera** → **Ativar**
2. Reinicie o sistema:
   ```bash
   sudo reboot
   ```
3. Verifique se a câmera está visível:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problemas de conectividade

| Problema                          | Solução                                           |
| -------------------------------- | --------------------------------------------- |
| Conexão SSH recusada           | `sudo raspi-config → Interface Options → SSH` |
| Dispositivo não aparece na rede    | Verifique o IP usando: `hostname -I`                 |
| Wi-Fi lento / conexão instável | Prefira a banda de 2,4 GHz e atualize o sistema operacional                |
| Não é possível acessar o Pi sem monitor, teclado e mouse     | Adicione o `ssh` arquivo à partição de inicialização              |

---

## 5. Problemas de desempenho

### ❗ Raspberry Pi lento / com lentidão

Feche os aplicativos que não estão sendo usados

Reduza os serviços em segundo plano

Use o Lite OS se não precisar de ambiente gráfico

Garanta uma fonte de alimentação suficiente (5 V/3 A ou mais)

* **Verifique o uso da CPU / da memória:** 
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
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->