# Máy tính bo mạch đơn ảo

Thay vì mua thiết bị IoT cùng với cảm biến và bộ truyền động, bạn có thể dùng máy tính để mô phỏng phần cứng IoT. Dự án [CounterFit](https://github.com/CounterFit-IoT/CounterFit) cho phép bạn chạy cục bộ một ứng dụng mô phỏng phần cứng IoT như cảm biến và bộ truyền động, đồng thời truy cập các cảm biến và bộ truyền động đó từ mã Python cục bộ được viết theo cách tương tự như mã bạn sẽ viết trên Raspberry Pi khi sử dụng phần cứng thực.

## Thiết lập

Để sử dụng CounterFit, bạn cần cài đặt một số phần mềm miễn phí trên máy tính.

### Nhiệm vụ

Cài đặt phần mềm cần thiết.

1. Cài đặt Python. Xem [trang tải xuống Python](https://www.python.org/downloads/) để biết hướng dẫn cài đặt phiên bản Python mới nhất.

1. Cài đặt Visual Studio Code (VS Code). Đây là trình soạn thảo bạn sẽ dùng để viết mã thiết bị ảo bằng Python. Xem [tài liệu VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) để biết hướng dẫn cài đặt VS Code.

    > 💁 Nếu đã có công cụ yêu thích, bạn có thể tự do sử dụng bất kỳ IDE hoặc trình soạn thảo Python nào cho các bài học này; tuy nhiên, hướng dẫn trong bài sẽ dựa trên VS Code.

1. Cài đặt tiện ích mở rộng Pylance cho VS Code. Đây là tiện ích mở rộng dành cho VS Code, cung cấp hỗ trợ ngôn ngữ Python. Xem [tài liệu tiện ích mở rộng Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) để biết hướng dẫn cài đặt tiện ích mở rộng này trong VS Code.

Hướng dẫn cài đặt và cấu hình ứng dụng CounterFit sẽ được cung cấp vào thời điểm thích hợp trong hướng dẫn bài tập, vì ứng dụng này được cài đặt riêng cho từng dự án.

## Xin chào thế giới

Theo thông lệ, khi bắt đầu với một ngôn ngữ lập trình hoặc công nghệ mới, người ta thường tạo một ứng dụng 'Hello World' - một ứng dụng nhỏ xuất ra nội dung như văn bản `"Hello World"` để cho thấy tất cả công cụ đã được cấu hình chính xác.

Ứng dụng Hello World cho phần cứng IoT ảo sẽ đảm bảo bạn đã cài đặt Python và Visual Studio Code đúng cách. Ứng dụng này cũng sẽ kết nối với CounterFit để sử dụng các cảm biến và bộ truyền động IoT ảo. Ứng dụng sẽ không dùng phần cứng nào, mà chỉ kết nối để xác nhận mọi thứ hoạt động.

Ứng dụng này sẽ nằm trong một thư mục có tên `nightlight`, và thư mục này sẽ được dùng lại với mã khác trong các phần tiếp theo của bài tập để xây dựng ứng dụng đèn ngủ.

### Cấu hình môi trường ảo Python

Một trong những tính năng mạnh mẽ của Python là khả năng cài đặt [gói Pip](https://pypi.org) - đây là các gói mã do người khác viết và phát hành trên Internet. Bạn có thể cài đặt gói Pip vào máy tính bằng một lệnh, sau đó sử dụng gói đó trong mã của mình. Bạn sẽ dùng Pip để cài đặt một gói cho phép giao tiếp với CounterFit.

Theo mặc định, khi bạn cài đặt một gói, gói đó sẽ có sẵn ở mọi nơi trên máy tính. Điều này có thể gây ra vấn đề về phiên bản gói - chẳng hạn như một ứng dụng phụ thuộc vào phiên bản gói bị lỗi khi bạn cài đặt phiên bản mới cho một ứng dụng khác. Để khắc phục vấn đề này, bạn có thể dùng [môi trường ảo Python](https://docs.python.org/3/library/venv.html), về cơ bản là một bản sao Python trong một thư mục riêng; khi cài đặt gói Pip, chúng sẽ chỉ được cài vào thư mục đó.

> 💁 Nếu đang dùng Raspberry Pi, bạn không thiết lập môi trường ảo trên thiết bị đó để quản lý các gói Pip; thay vào đó, bạn dùng các gói toàn cục, vì các gói Grove được tập lệnh cài đặt cài đặt trên toàn hệ thống.

#### Nhiệm vụ - cấu hình môi trường ảo Python

Cấu hình môi trường ảo Python và cài đặt các gói Pip cho CounterFit.

1. Trong terminal hoặc dòng lệnh, chạy lệnh sau tại vị trí bạn chọn để tạo và chuyển đến một thư mục mới:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Bây giờ chạy lệnh sau để tạo môi trường ảo trong thư mục `.venv` thư mục

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Bạn cần gọi rõ ràng `python3` để tạo môi trường ảo, phòng trường hợp bạn đã cài Python 2 bên cạnh Python 3 (phiên bản mới nhất). Nếu đã cài Python2 thì khi gọi `python` sẽ dùng Python 2 thay vì Python 3

1. Kích hoạt môi trường ảo:

    * Trên Windows:
        * Nếu dùng Command Prompt hoặc Command Prompt trong Windows Terminal, hãy chạy:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Nếu dùng PowerShell, hãy chạy:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Nếu gặp lỗi cho biết hệ thống đã tắt việc chạy tập lệnh, bạn cần bật tính năng này bằng cách đặt chính sách thực thi phù hợp. Bạn có thể làm việc này bằng cách khởi chạy PowerShell với quyền quản trị viên, sau đó chạy lệnh sau:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Nhập `Y` khi được yêu cầu xác nhận. Sau đó khởi chạy lại PowerShell và thử lại.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Bạn cần chạy các lệnh này tại cùng vị trí đã chạy lệnh tạo môi trường ảo. Bạn không bao giờ cần chuyển vào thư mục `.venv` ; luôn chạy lệnh kích hoạt cũng như mọi lệnh cài đặt gói hoặc chạy mã từ thư mục mà bạn đã tạo môi trường ảo.

1. Sau khi môi trường ảo được kích hoạt, lệnh `python` mặc định sẽ chạy phiên bản Python đã dùng để tạo môi trường ảo. Chạy lệnh sau để xem phiên bản:

    ```sh
    python --version
    ```

    Kết quả sẽ có nội dung như sau:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Phiên bản Python của bạn có thể khác - miễn là phiên bản 3.6 trở lên thì bạn có thể tiếp tục. Nếu không, hãy xóa thư mục này, cài đặt phiên bản Python mới hơn rồi thử lại.

1. Chạy các lệnh sau để cài đặt các gói Pip cho CounterFit. Các gói này bao gồm ứng dụng CounterFit chính cùng với các lớp mô phỏng phần cứng Grove. Những lớp mô phỏng này cho phép bạn viết mã như thể đang lập trình với các cảm biến và bộ truyền động vật lý thuộc hệ sinh thái Grove, nhưng kết nối với các thiết bị IoT ảo.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Các gói pip này sẽ chỉ được cài đặt trong môi trường ảo và sẽ không có sẵn bên ngoài môi trường này.

### Viết mã

Khi môi trường ảo Python đã sẵn sàng, bạn có thể viết mã cho ứng dụng 'Hello World'

#### Nhiệm vụ - viết mã

Tạo ứng dụng Python để in `"Hello World"` ra bảng điều khiển.

1. Trong terminal hoặc dòng lệnh, chạy lệnh sau bên trong môi trường ảo để tạo một tệp Python có tên `app.py`:

    * Trên Windows, chạy:

        ```cmd
        type nul > app.py
        ```

    * Trên macOS hoặc Linux, chạy:

        ```cmd
        touch app.py
        ```

1. Mở thư mục hiện tại trong VS Code:

    ```sh
    code .
    ```

    > 💁 Nếu terminal trả về `command not found` trên macOS thì có nghĩa là VS Code chưa được thêm vào PATH. Bạn có thể thêm VS Code vào PATH bằng cách làm theo hướng dẫn trong phần [Khởi chạy từ dòng lệnh trong tài liệu VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) rồi chạy lệnh sau đó. Trên Windows và Linux, VS Code được thêm vào PATH theo mặc định.

1. Khi VS Code khởi chạy, môi trường ảo Python sẽ được kích hoạt. Môi trường ảo đã chọn sẽ xuất hiện trên thanh trạng thái phía dưới:

    ![VS Code hiển thị môi trường ảo đã chọn](../../../../../translated_images/vi/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Nếu Terminal của VS Code đang chạy khi VS Code khởi động, môi trường ảo sẽ chưa được kích hoạt trong đó. Cách đơn giản nhất là đóng terminal bằng nút **Đóng phiên bản terminal đang hoạt động** :

    ![Nút Đóng phiên bản terminal đang hoạt động của VS Code](../../../../../translated_images/vi/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Bạn có thể biết terminal đã kích hoạt môi trường ảo hay chưa bằng cách xem tên môi trường ảo có đứng trước lời nhắc terminal hay không. Ví dụ:

    ```sh
    (.venv) ➜  nightlight
    ```

    Nếu `.venv` không đứng trước lời nhắc, thì môi trường ảo chưa được kích hoạt trong terminal.

1. Mở một Terminal mới trong VS Code bằng cách chọn *Terminal -> Terminal mới, hoặc nhấn `` CTRL+` ``. Terminal mới sẽ tải môi trường ảo và lệnh kích hoạt môi trường này sẽ xuất hiện trong terminal. Lời nhắc cũng sẽ có tên môi trường ảo (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Mở tệp `app.py` từ trình khám phá của VS Code và thêm mã sau:

    ```python
    print('Hello World!')
    ```

    Hàm `print` in ra bảng điều khiển bất cứ nội dung nào được truyền vào nó.

1. Trong terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python:

    ```sh
    python app.py
    ```

    Kết quả sẽ có nội dung như sau:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Chương trình 'Hello World' của bạn đã chạy thành công!

### Kết nối 'phần cứng'

Ở bước 'Hello World' thứ hai, bạn sẽ chạy ứng dụng CounterFit và kết nối mã của mình với ứng dụng. Đây là phiên bản ảo tương đương với việc cắm phần cứng IoT vào bộ công cụ phát triển.

#### Nhiệm vụ - kết nối 'phần cứng'

1. Trong terminal của VS Code, khởi chạy ứng dụng CounterFit bằng lệnh sau:

    ```sh
    counterfit
    ```

    Ứng dụng sẽ bắt đầu chạy và mở trong trình duyệt web của bạn:

    ![The Counter Fit app running in a browser](../../../../../translated_images/vi/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Thêm mã sau vào đầu `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Mã này nhập `CounterFitConnection` lớp từ mô-đun `counterfit_connection` , nằm trong gói `counterfit-connection` pip mà bạn đã cài đặt trước đó. Sau đó, mã khởi tạo kết nối đến ứng dụng CounterFit đang chạy trên `127.0.0.1`, đây là địa chỉ IP mà bạn luôn có thể dùng để truy cập máy tính cục bộ của mình (thường được gọi là *localhost*), trên cổng 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Bạn cần mở một terminal VS Code mới bằng cách chọn nút **Tạo terminal tích hợp mới** . Việc này là cần thiết vì ứng dụng CounterFit đang chạy trong terminal hiện tại.

    ![Nút Tạo terminal tích hợp mới của VS Code](../../../../../translated_images/vi/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Trong terminal mới này, chạy tệp `app.py` như trước. Trạng thái của CounterFit sẽ chuyển thành **Đã kết nối** và đèn LED sẽ sáng lên.

    ![Counter Fit hiển thị trạng thái đã kết nối](../../../../../translated_images/vi/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Kết nối của bạn với phần cứng đã thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->