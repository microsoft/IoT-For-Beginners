# Raspberry Pi 故障排除指南

本指南提供了在 Raspberry Pi 设备上运行 IoT 项目时常见问题的解决方法。  
本指南面向学习 IoT-For-Beginners 课程的初学者设计，也适用于一般的 Pi 开发。

---

## 1. 安装与依赖项错误

### ❗ `ModuleNotFoundError: No module named 'xyz'`
当所需的 Python 模块未安装时，就会出现此问题。

**修复方法:**
```bash
pip3 install <module_name>
```

### ❗ 运行脚本时提示权限被拒绝
这通常是因为在没有提升权限的情况下访问 GPIO、I2C 或系统硬件。

**快速修复方法:**
```bash
sudo python3 script.py
```

**推荐的修复方法 (避免每次都使用 `sudo` 每次):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI 无法正常工作

### ❗ `RuntimeError: No access to GPIO`

将用户添加到 GPIO 组：
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / 未检测到 SPI 设备

1. 启用接口：
   ```bash
   sudo raspi-config
   ```
   → <strong>接口选项</strong>
   
   → **启用 I2C** / **启用 SPI**
2. 检查是否显示 I2C 设备：
   ```bash
   i2cdetect -y 1
   ```

---

## 3. 摄像头 / 视频问题
❗ 未检测到摄像头或无法启动

1. 启用摄像头接口：
   ```bash
   sudo raspi-config
   ```
   → <strong>接口选项</strong> → <strong>摄像头</strong> → <strong>启用</strong>
2. 重启系统：
   ```bash
   sudo reboot
   ```
3. 检查摄像头是否可见：
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / 连接问题

| 问题                          | 修复方法                                           |
| -------------------------------- | --------------------------------------------- |
| SSH 连接被拒绝           | `sudo raspi-config → Interface Options → SSH` |
| 设备未显示在网络中    | 使用以下命令检查 IP： `hostname -I`                 |
| Wi-Fi 速度慢 / 连接不稳定 | 优先使用 2.4 GHz 频段，更新操作系统                |
| 无法以无头模式访问 Pi     | 添加 `ssh` 文件到启动分区              |

---

## 5. 性能问题

### ❗ Raspberry Pi 运行缓慢 / 卡顿

关闭未使用的应用程序

减少后台服务

如果不需要桌面环境，请使用 Lite OS

确保电源供应充足 (5V/3A 或更高)

* **检查 CPU / 内存负载:** 
  ```bash
  top
  htop
  ```
* **存储问题:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->