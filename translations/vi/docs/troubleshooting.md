# Hướng dẫn khắc phục sự cố Raspberry Pi

Hướng dẫn này cung cấp giải pháp cho các sự cố thường gặp khi chạy dự án IoT trên thiết bị Raspberry Pi.  
Hướng dẫn dành cho người mới bắt đầu theo học chương trình IoT-For-Beginners, đồng thời cũng hữu ích cho việc phát triển ứng dụng nói chung trên Pi.

---

## 1. Lỗi cài đặt và phụ thuộc

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Lỗi này xảy ra khi các mô-đun Python cần thiết chưa được cài đặt.

**Cách khắc phục:**
```bash
pip3 install <module_name>
```

### ❗ Bị từ chối quyền khi chạy tập lệnh
Thường xảy ra khi truy cập GPIO, I2C hoặc phần cứng hệ thống mà không có quyền nâng cao.

**Cách khắc phục nhanh:**
```bash
sudo python3 script.py
```

**Cách khắc phục được khuyến nghị (tránh phải dùng `sudo` mỗi lần):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI không hoạt động

### ❗ `RuntimeError: No access to GPIO`

Thêm người dùng vào nhóm GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Không phát hiện thiết bị SPI

1. Bật các giao diện:
   ```bash
   sudo raspi-config
   ```
   → **Tùy chọn giao diện**
   
   → **Bật I2C** / **Bật SPI**
2. Kiểm tra xem thiết bị I2C có xuất hiện không:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Camera / Sự cố video
❗ Không phát hiện được camera hoặc camera không khởi động

1. Bật giao diện camera:
   ```bash
   sudo raspi-config
   ```
   → **Tùy chọn giao diện** → **Camera** → **Bật**
2. Khởi động lại hệ thống:
   ```bash
   sudo reboot
   ```
3. Kiểm tra xem camera có hiển thị không:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Sự cố kết nối

| Sự cố                          | Cách khắc phục                                           |
| -------------------------------- | --------------------------------------------- |
| Kết nối SSH bị từ chối           | `sudo raspi-config → Interface Options → SSH` |
| Thiết bị không hiển thị trên mạng    | Kiểm tra IP bằng: `hostname -I`                 |
| Wi-Fi chậm / kết nối không ổn định | Ưu tiên băng tần 2.4 GHz, cập nhật hệ điều hành                |
| Không thể truy cập Pi ở chế độ không màn hình     | Thêm `ssh` tệp vào phân vùng khởi động              |

---

## 5. Sự cố hiệu năng

### ❗ Raspberry Pi chạy chậm / bị giật, lag

Đóng các ứng dụng không sử dụng

Giảm số dịch vụ chạy nền

Dùng Lite OS nếu không cần giao diện máy tính

Đảm bảo nguồn điện đủ công suất (5V/3A trở lên)

* **Kiểm tra mức sử dụng CPU / mức sử dụng bộ nhớ:** 
  ```bash
  top
  htop
  ```
* **sự cố lưu trữ:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->