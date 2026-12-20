# Tạo máy ảo chạy IoT Edge

Trong Azure, bạn có thể tạo một máy ảo — một máy tính trên đám mây mà bạn có thể cấu hình theo bất kỳ cách nào mình muốn và chạy phần mềm của riêng mình trên đó.

> 💁 Bạn có thể đọc thêm về máy ảo trên [trang Máy ảo trên Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Bài tập - Thiết lập máy ảo IoT Edge

1. Chạy lệnh sau để tạo một máy ảo đã được cài đặt sẵn Azure IoT Edge:

    ```sh
    az deployment group create \
                --resource-group fruit-quality-detector \
                --template-uri https://raw.githubusercontent.com/Azure/iotedge-vm-deploy/1.2.0/edgeDeploy.json \
                --parameters dnsLabelPrefix=<vm_name> \
                --parameters adminUsername=<username> \
                --parameters deviceConnectionString="<connection_string>" \
                --parameters authenticationType=password \
                --parameters adminPasswordOrKey="<password>"
    ```

    Thay `<vm_name>` bằng tên cho máy ảo này. Tên này phải là duy nhất trên toàn cầu, vì vậy hãy dùng một tên như `fruit-quality-detector-vm-` và thêm tên của bạn hoặc một giá trị khác vào cuối.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Bạn cần địa chỉ IP hoặc tên DNS của máy ảo để gọi bộ phân loại hình ảnh từ máy đó. Chạy lệnh sau để lấy thông tin này:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Sao chép một trong hai giá trị sau: `PublicIps` trường `Fqdns` hoặc trường

1. Máy ảo có tính phí. Tại thời điểm viết tài liệu này, một máy ảo DS1 có giá khoảng $0,06 mỗi giờ. Để giảm chi phí, bạn nên tắt máy ảo khi không sử dụng và xóa máy khi hoàn thành dự án này.

    Bạn có thể cấu hình máy ảo tự động tắt vào một thời điểm nhất định mỗi ngày. Như vậy, nếu quên tắt máy, bạn sẽ không bị tính phí quá thời gian cho đến lúc tự động tắt. Dùng lệnh sau để thiết lập:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Thay `<vm_name>` bằng tên máy ảo của bạn.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Bộ phân loại hình ảnh sẽ chạy trên thiết bị biên này và lắng nghe trên cổng 80 (là cổng HTTP tiêu chuẩn). Theo mặc định, các cổng đến của máy ảo đều bị chặn, vì vậy bạn cần bật cổng 80. Các cổng được bật trong nhóm bảo mật mạng, do đó trước tiên bạn cần biết tên nhóm bảo mật mạng của máy ảo. Bạn có thể tìm tên này bằng lệnh sau:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Sao chép giá trị của trường `Name` .

1. Chạy lệnh sau để thêm quy tắc mở cổng 80 trong nhóm bảo mật mạng:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Thay `<nsg name>` bằng tên nhóm bảo mật mạng từ bước trước.

### Bài tập - Quản lý máy ảo để giảm chi phí

1. Khi không sử dụng máy ảo, bạn nên tắt máy. Để tắt máy ảo, hãy dùng lệnh sau:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Thay `<vm_name>` bằng tên máy ảo của bạn.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Để khởi động lại máy ảo, hãy dùng lệnh sau:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Thay `<vm_name>` bằng tên máy ảo của bạn.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->