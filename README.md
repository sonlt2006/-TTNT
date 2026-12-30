# Web Mô phỏng Thuật toán Tối ưu hóa — TSO & CLONALG

Ứng dụng web mô phỏng, trực quan hóa và so sánh hai thuật toán tối ưu hóa metaheuristic lấy cảm hứng từ tự nhiên: **Tuna Swarm Optimization (TSO)** và **Clonal Selection Algorithm (CLONALG)**.

---

## 1. Giới thiệu Nhóm 4

- **Đơn vị thực hiện**: Nhóm 4 — Lớp **75DCTT26**
- **Học phần**: Trí tuệ Nhân tạo (TTNT)
- **Đề tài**: Xây dựng ứng dụng web mô phỏng và thực nghiệm hai thuật toán tối ưu hóa **Tuna Swarm Optimization (TSO)** và **Clonal Selection Algorithm (CLONALG)**.
- **Kho lưu trữ mã nguồn**: [https://github.com/sonlt2006/-TTNT](https://github.com/sonlt2006/-TTNT)

---

## 2. Mục tiêu của sản phẩm

1. **Minh họa trực quan lý thuyết tối ưu hóa bầy đàn & miễn dịch nhân tạo**: Giúp người học hiểu rõ cơ chế tìm kiếm nghiệm toàn cục của **TSO** và **CLONALG** thay vì chỉ xem mã nguồn khô khan.
2. **Thực nghiệm linh hoạt nhiều kịch bản**: Cho phép thay đổi tự do hàm mục tiêu, số chiều $D$, miền tìm kiếm $[lb, ub]$, kích thước quần thể $N$, số vòng lặp $T$ và các siêu tham số đặc trưng của từng thuật toán.
3. **Đánh giá và so sánh hiệu năng**:
   - So sánh trực tiếp đường hội tụ trung bình của **TSO** với hai thuật toán kinh điển **PSO (Particle Swarm Optimization)** và **GA (Genetic Algorithm)**.
   - Quan sát tiến trình hội tụ của **CLONALG** kèm các chỉ số: giá trị tối ưu $f(X^*)$, nghiệm $X^*$, thời gian thực thi và tổng số lần đánh giá hàm mục tiêu.
4. **Theo dõi chi tiết sự biến thiên của biến qua từng vòng lặp**: Cung cấp bảng biến thiên các biến $x[1], x[2], \dots, x[D]$ và $f(X^*)$, hỗ trợ lọc vòng thay đổi và xuất CSV phục vụ viết báo cáo.
5. **Dễ dàng cài đặt và sử dụng trên mọi máy**: Hỗ trợ chạy một chạm trên Windows (`run.bat`), chạy độc lập bằng Docker hoặc triển khai trực tiếp lên web (Render).

---

## 3. Lý thuyết 2 thuật toán

### 3.1. Tuna Swarm Optimization (TSO — Thuật toán Tối ưu hóa Bầy Cá Ngừ)

**Nguồn gốc & Ý tưởng sinh học**
TSO (Xie và cộng sự, 2021) mô phỏng hai chiến lược săn mồi hợp tác thông minh của bầy cá ngừ trong đại dương: **săn mồi xoắn ốc (Spiral Foraging)** và **săn mồi parabol (Parabolic Foraging)**. Mỗi con cá ngừ đại diện cho một nghiệm ứng viên $X_i \in \mathbb{R}^D$, còn con mồi đại diện cho nghiệm tối ưu hiện tại $X_{best}$.

**Các bước thực hiện trong thuật toán (khớp `backend/tso.py`)**

1. **Khởi tạo quần thể**: Sinh ngẫu nhiên $N$ cá thể phân bố đều trong không gian tìm kiếm:
   $$X_i = \text{rand}(0, 1) \cdot (ub - lb) + lb, \quad i = 1, \dots, N$$
2. **Sắp xếp quần thể & tính hệ số trọng số** tại vòng lặp $t \in \{1, \dots, T\}$ với tỷ lệ tiến độ $r_t = \frac{t}{T}$:
   $$\alpha_1 = a + (1 - a) \cdot r_t, \qquad \alpha_2 = (1 - a) - (1 - a) \cdot r_t$$
   Trong đó $a \in [0, 1]$ kiểm soát mức độ bám theo mục tiêu tối ưu so với cá thể đi trước $X_{prev}$ (với cá thể đầu tiên thì $X_{prev} = X_1$, các cá thể sau theo $X_{i-1}$).
3. **Chiến lược 1 — Săn mồi xoắn ốc (Spiral Foraging)**:
   Cá ngừ bơi theo quỹ đạo xoắn ốc siết chặt con mồi:
   $$l = \exp\!\left(3 \cos\!\left(\left(T + \frac{1}{t} - 1\right)\pi\right)\right), \qquad \beta = e^{b \cdot l} \cos(2\pi b), \quad b \sim \mathcal{U}(0, 1)$$
   - Ở giai đoạn đầu ($r_t$ nhỏ), thuật toán ưu tiên **khám phá** quanh một vị trí ngẫu nhiên $X_{rand}$ (khi $\text{rand} \ge r_t$).
   - Ở giai đoạn sau ($r_t$ lớn), thuật toán tập trung **khai thác** quanh nghiệm tốt nhất $X_{best}$ (khi $\text{rand} < r_t$).
   $$X_{\text{spiral}} = \alpha_1 \cdot \left(X_{\text{target}} + \beta \cdot |X_{\text{target}} - X|\right) + \alpha_2 \cdot X_{\text{prev}}$$
4. **Chiến lược 2 — Săn mồi parabol (Parabolic Foraging)**:
   Bầy cá ngừ tạo đội hình parabol bao vây mục tiêu với hệ số giảm dần theo thời gian $p = (1 - r_t)^{r_t}$ và dấu hướng ngẫu nhiên $TF \in \{-1, +1\}$:
   $$X_{\text{parabolic}} = \begin{cases} X_{best} + \text{rand} \cdot (X_{best} - X) + TF \cdot p^2 \cdot (X_{best} - X), & \text{nếu } \text{rand} < 0.5 \\ TF \cdot p^2 \cdot X, & \text{ngược lại} \end{cases}$$
5. **Kết hợp săn mồi & tái khởi tạo ngẫu nhiên**:
   - Chọn ngẫu nhiên giữa săn mồi xoắn ốc và săn mồi parabol với xác suất $0.5 / 0.5$.
   - Với xác suất nhỏ $z \in [0, 1]$, tái khởi tạo ngẫu nhiên cá thể trong $[lb, ub]^D$ để tránh rơi vào cực trị cục bộ.
   - Cắt biên về $[lb, ub]$, đánh giá $f(X)$ và cập nhật $X_{best}, f(X_{best})$.

> **Chế độ so sánh tích hợp**: Khi chạy TSO, hệ thống đồng thời chạy **TSO**, **PSO** ($w = 0.7, c_1 = c_2 = 1.5$) và **GA** (tỉ lệ lai $0.8$, đột biến $0.1$) lặp lại `so_lan` lần độc lập để tính **đường hội tụ trung bình**, giúp so sánh công bằng tốc độ hội tụ giữa ba thuật toán.

---

### 3.2. Clonal Selection Algorithm (CLONALG — Thuật toán Chọn lọc Dòng vô tính)

**Nguồn gốc & Ý tưởng sinh học**
CLONALG (de Castro & Von Zuben, 2002) là thuật toán tiêu biểu của **Hệ miễn dịch Nhân tạo (Artificial Immune Systems — AIS)**. Thuật toán mô phỏng cơ chế chọn lọc dòng vô tính của tế bào lympho B: các **kháng thể** (nghiệm ứng viên) có chất lượng tốt sẽ được **chọn lọc**, **nhân bản nhiều hơn** và **siêu đột biến ít hơn** để tinh chỉnh quanh vùng tối ưu; trong khi các kháng thể kém hơn đột biến mạnh hơn hoặc bị thay thế mới để duy trì đa dạng quần thể.

**Các bước thực hiện trong thuật toán (khớp `backend/clonalg.py`)**

1. **Khởi tạo quần thể**: Tạo ngẫu nhiên $N$ kháng thể trong miền $[lb, ub]^D$ và tính trực tiếp giá trị hàm mục tiêu $f(X_i)$ (bài toán cực tiểu hóa).
2. **Chọn lọc kháng thể (Selection)**: Sắp xếp quần thể tăng dần theo $f(X)$ và chọn $n$ kháng thể tốt nhất ($1 \le n \le N$).
3. **Nhân bản theo thứ hạng (Cloning)**: Kháng thể có thứ hạng $i \in \{1, \dots, n\}$ (hạng $1$ tốt nhất) được tạo số bản sao tỉ lệ nghịch với thứ hạng:
   $$N_c(i) = \min\!\left(200,\; \max\!\left(1,\; \text{round}\!\left(\frac{\beta \cdot N}{i}\right)\right)\right)$$
4. **Siêu đột biến thích nghi (Hypermutation)**:
   Chuẩn hóa chất lượng $c_k \in [0, 1]$ của từng bản sao ($c_k = 1$ cho bản sao tốt nhất, $c_k = 0$ cho bản sao kém nhất trong nhóm):
   $$c_k = \frac{f_{\max} - f_k}{f_{\max} - f_{\min}}, \qquad \alpha_k = e^{-\rho \cdot c_k}$$
   Bản sao càng tốt ($c_k$ gần $1$) thì tỉ lệ đột biến $\alpha_k$ càng nhỏ (tinh chỉnh mịn); bản sao kém hơn ($c_k$ nhỏ) thì $\alpha_k$ lớn hơn (nhảy bước rộng để tìm vùng mới):
   $$X_k' = \text{clip}\!\left(X_k + \mathcal{N}(0, 1) \cdot \alpha_k \cdot (ub - lb) \cdot 0.15,\; lb,\; ub\right)$$
5. **Cập nhật tham lam (Greedy Replacement)**: Với mỗi kháng thể thứ $i$ được chọn, lấy bản sao đột biến tốt nhất trong nhóm của nó; nếu $f$ tốt hơn kháng thể gốc thì thay thế.
6. **Thay thế đa dạng (Receptor Editing)**: Sắp xếp lại quần thể và thay $d$ cá thể kém nhất bằng $d$ kháng thể sinh ngẫu nhiên mới trong $[lb, ub]^D$ để tránh hội tụ sớm.
7. **Cập nhật nghiệm tối ưu toàn cục** $X^*, f(X^*)$ và lặp lại cho tới đủ $T$ vòng lặp.

---

### 3.3. 5 Hàm mục tiêu kiểm chuẩn (Benchmark Functions)

Tất cả 5 hàm đều là bài toán **cực tiểu hóa** với giá trị cực tiểu toàn cục $f(X^*) = 0$:

| Hàm mục tiêu | Công thức toán học | Miền chuẩn | Nghiệm tối ưu $X^*$ | Đặc điểm |
| :--- | :--- | :---: | :---: | :--- |
| **Sphere** | $f(x) = \sum_{i=1}^{D} x_i^2$ | $[-100, 100]$ | $(0, \dots, 0)$ | Đơn đỉnh, lồi, trơn — kiểm tra tốc độ hội tụ |
| **Rastrigin** | $f(x) = 10D + \sum_{i=1}^{D}\left[x_i^2 - 10\cos(2\pi x_i)\right]$ | $[-5.12, 5.12]$ | $(0, \dots, 0)$ | Đa đỉnh rất nhiều cực trị cục bộ |
| **Ackley** | $f(x) = -20\exp\!\left(-0.2\sqrt{\frac{1}{D}\sum x_i^2}\right) - \exp\!\left(\frac{1}{D}\sum\cos(2\pi x_i)\right) + 20 + e$ | $[-32.768, 32.768]$ | $(0, \dots, 0)$ | Phẳng ở rìa, hố sâu hẹp ở tâm |
| **Rosenbrock** | $f(x) = \sum_{i=1}^{D-1}\left[100(x_{i+1}-x_i^2)^2 + (1-x_i)^2\right]$ | $[-30, 30]$ | $(1, \dots, 1)$ | Thung lũng cong hẹp (yêu cầu $D \ge 2$) |
| **Griewank** | $f(x) = 1 + \frac{1}{4000}\sum_{i=1}^{D} x_i^2 - \prod_{i=1}^{D}\cos\!\left(\frac{x_i}{\sqrt{i}}\right)$ | $[-600, 600]$ | $(0, \dots, 0)$ | Đa đỉnh, các biến tương tác qua tích $\cos$ |

---

## 4. Chi tiết các tham số đầu vào

### 4.1. Tham số chung (cho cả TSO và CLONALG)

| Tham số | Ký hiệu | Miền hợp lệ | Ý nghĩa |
| :--- | :---: | :---: | :--- |
| Hàm mục tiêu | `f(x)` | 5 hàm kiểm chuẩn | Bài toán tối ưu cần tìm cực tiểu |
| Số chiều | `D` | Nguyên thuộc $[1, 1000]$ (Rosenbrock: $D \ge 2$) | Số lượng biến quyết định $x_1, \dots, x_D$ |
| Cận dưới | `lb` | Số thực ($lb < ub$) | Giới hạn dưới của mỗi biến |
| Cận trên | `ub` | Số thực ($ub > lb$) | Giới hạn trên của mỗi biến |
| Kích thước quần thể | `N` | Nguyên thuộc $[2, 2000]$ | Số lượng cá ngừ (TSO) hoặc kháng thể (CLONALG) |
| Số vòng lặp | `T` | Nguyên thuộc $[1, 20000]$ | Số thế hệ tiến hóa tối đa |
| Hạt giống ngẫu nhiên | `seed` | Nguyên $\ge 0$ (tuỳ chọn) | Cố định bộ sinh số ngẫu nhiên để tái lập kết quả |

### 4.2. Tham số riêng của TSO

| Tham số | Ký hiệu | Miền hợp lệ | Ý nghĩa |
| :--- | :---: | :---: | :--- |
| Hệ số trọng số | `a` | Thực thuộc $[0, 1]$ | Kiểm soát mức độ bám mục tiêu tối ưu so với cá thể đi trước (thường dùng `0.7`) |
| Xác suất tái khởi tạo | `z` | Thực thuộc $[0, 1]$ | Xác suất tái sinh cá thể ngẫu nhiên để thoát cực trị cục bộ (thường dùng `0.05`) |
| Số lần chạy trung bình | `so_lan` | Nguyên thuộc $[1, 50]$ | Số lần chạy lặp để lấy trung bình đường hội tụ so sánh TSO – PSO – GA |

### 4.3. Tham số riêng của CLONALG

| Tham số | Ký hiệu | Miền hợp lệ | Ý nghĩa |
| :--- | :---: | :---: | :--- |
| Số kháng thể chọn lọc | `n` | Nguyên thuộc $[1, N]$ | Số lượng cá thể tốt nhất được chọn để nhân bản ở mỗi vòng lặp |
| Hệ số nhân bản | `β` (`beta`) | Thực thuộc $[0.01, 10]$ | Quyết định quy mô tạo bản sao $N_c(i) \approx \beta N / i$ |
| Hệ số đột biến | `ρ` (`rho`) | Thực thuộc $[0.1, 20]$ | Kiểm soát tốc độ suy giảm tỉ lệ đột biến $\alpha = e^{-\rho \cdot c}$ (ρ càng lớn, cá thể tốt càng ít đột biến) |
| Số cá thể thay thế | `d` | Nguyên thuộc $[0, N - 1]$ | Số cá thể kém nhất bị thay bằng cá thể ngẫu nhiên mới mỗi thế hệ |

---

## 5. Lựa chọn và đọc hiểu biểu đồ

Trên khung biểu đồ hội tụ, người dùng có thể chuyển đổi qua lại giữa 2 chế độ trục tung:

| Chế độ thang đo | Khi nào nên chọn | Lưu ý |
| :--- | :--- | :--- |
| **Tuyến tính (Linear)** | Quan sát trực quan mức độ giảm mạnh của $f(X^*)$ ở các vòng lặp đầu, hoặc so sánh tổng thể độ chênh lệch giữa **TSO, PSO, GA**. | Mặc định khi mở biểu đồ so sánh TSO – PSO – GA. |
| **Thang lôgarit (Logarithmic)** | Quan sát độ chính xác rất nhỏ (ví dụ $10^{-5}, 10^{-12}, 10^{-30}$) ở các vòng lặp sau khi đường tuyến tính đã gần sát trục $0$. | Mặc định cho CLONALG. Nếu thuật toán đạt tối ưu tuyệt đối $f(X^*) = 0$, hệ thống tự động cảnh báo hoặc chuyển về Tuyến tính vì $\log(0)$ không xác định. |

- **Biểu đồ TSO**: Hiển thị đồng thời 3 đường **TSO** (xanh dương), **PSO** (cam), **GA** (xanh lá) theo số vòng lặp $t \in [1, T]$, giúp đánh giá ngay thuật toán nào hội tụ nhanh và sâu hơn.
- **Biểu đồ CLONALG**: Hiển thị đường hội tụ $f(X^*)$ theo vòng lặp kèm tooltip tra cứu chính xác giá trị tại từng mốc $t$.

---

## 6. Các chức năng có trong sản phẩm

1. **Tab Tuna Swarm (TSO)**:
   - Biểu mẫu nhập tham số kèm kiểm tra ràng buộc hợp lệ ngay trên giao diện và ở backend.
   - Nút **Chạy Tuna Swarm**, **Huỷ** (dừng yêu cầu đang chạy bằng `AbortController`) và **Xoá trắng**.
   - Hiển thị **Biểu đồ hội tụ so sánh TSO – PSO – GA**, thanh tóm tắt tham số và **Bảng sự thay đổi các biến sau các vòng lặp** (theo lần chạy tốt nhất).
2. **Tab CLONALG**:
   - Biểu mẫu nhập tham số riêng cho CLONALG (tự động ràng buộc `n ≤ N` và `d ≤ N - 1`).
   - 4 thẻ tổng quan: **Giá trị tối ưu $f(X^*)$**, **Thuật toán & Hàm**, **Thời gian thực thi**, **Số lần đánh giá $f(x)$**.
   - **Biểu đồ hội tụ**, danh sách **Nghiệm tối ưu $X^*$** (có nút **Sao chép** vector nghiệm) và **Bảng sự thay đổi các biến sau các vòng lặp**.
3. **Bảng sự thay đổi các biến sau các vòng lặp (cho cả 2 thuật toán)**:
   - Cột cố định bên trái `Vòng lặp (t)`, cột `f(X*)` và các cột biến `x[1] … x[D]` hỗ trợ cuộn ngang/dọc mượt mà (tối đa 50 mốc vòng lặp tiêu biểu và 50 biến đầu tiên để đảm bảo hiệu năng).
   - **Tô màu xanh nhạt** các ô biến có giá trị thay đổi so với mốc trước.
   - Bộ lọc nhanh **Tất cả mốc** / **Chỉ vòng thay đổi**.
   - Nút **Sao chép CSV** để dán trực tiếp vào Excel hoặc báo cáo Word.
4. **Tab Lịch sử kết quả**:
   - Tự động lưu tối đa 50 lần chạy vào `localStorage` của trình duyệt.
   - Lọc nhanh theo **Tất cả / TSO / CLONALG**, bấm vào từng dòng để xem lại đầy đủ biểu đồ và bảng biến thiên, hỗ trợ **Xoá từng mục** hoặc **Xoá tất cả**.
5. **An toàn tính toán ở Backend**:
   - Giới hạn khối lượng tính toán (`GIOI_HAN_KHOI_LUONG = 5e8`), bắt lỗi nhập sai kiểu, lỗi tràn số (`Inf`/`NaN`) khi khoảng cận quá rộng và trả thông báo lỗi tiếng Việt rõ ràng.

---

## 7. Cấu trúc thư mục

```text
TTNT/
├── backend/
│   ├── app.py                   # Máy chủ Flask: API /api/thuat-toan, /api/ham-muc-tieu, /api/toi-uu + phục vụ frontend/dist
│   ├── tso.py                   # Thuật toán ToiUuBayCaNgu (TSO), PSO, GA so sánh và 5 hàm mục tiêu
│   ├── clonalg.py               # Thuật toán ChonLocDongVoTinh (CLONALG)
│   └── requirements.txt         # Danh sách thư viện Python (flask, numpy)
├── frontend/
│   ├── index.html               # Trang HTML gốc
│   ├── package.json             # Cấu hình dự án React + Vite + Tailwind + Recharts
│   ├── vite.config.js           # Cấu hình Vite và proxy /api -> http://127.0.0.1:5000
│   └── src/
│       ├── main.jsx             # Điểm khởi chạy React
│       ├── App.jsx              # Bố cục chính, điều hướng 3 tab và quản lý lịch sử
│       ├── format.js            # Định dạng số (dạng chuẩn/khoa học) và thời gian
│       ├── index.css            # Kiểu giao diện Tailwind CSS
│       └── components/
│           ├── ParamForm.jsx            # Biểu mẫu nhập tham số cho TSO & CLONALG
│           ├── ResultPanel.jsx          # Khu vực hiển thị kết quả tối ưu
│           ├── ConvergenceChart.jsx     # Biểu đồ đường hội tụ (Tuyến tính / Lôgarit)
│           ├── VariableHistoryTable.jsx # Bảng theo dõi sự thay đổi các biến sau vòng lặp
│           └── HistoryTab.jsx           # Tab xem, lọc và xóa lịch sử các lần chạy
├── run.bat                      # Script tự động cài đặt & chạy ứng dụng trên Windows
├── Dockerfile                   # Build container đa tầng (Node build frontend + Python chạy backend)
├── docker-compose.yml           # Chạy nhanh ứng dụng bằng Docker Compose
├── render.yaml                  # Cấu hình deploy tự động lên Render
└── README.md                    # Tài liệu hướng dẫn và giới thiệu sản phẩm
```

---

## 8. Các bộ tham số ví dụ

Bạn có thể nhập thử các bộ tham số mẫu dưới đây để kiểm chứng nhanh thuật toán và quan sát rõ biểu đồ hội tụ cũng như bảng biến thiên biến:

### Ví dụ cho TSO (kèm so sánh PSO và GA)

| Kịch bản | Hàm mục tiêu | `D` | `lb` | `ub` | `N` | `T` | `a` | `z` | `so_lan` | `seed` | Kỳ vọng quan sát |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| Hội tụ nhanh (cơ bản) | **Sphere** | `10` | `-100` | `100` | `30` | `200` | `0.7` | `0.05` | `5` | `42` | TSO hội tụ rất sâu về gần `0`, vượt rõ PSO và GA |
| Đa đỉnh phức tạp | **Rastrigin** | `10` | `-5.12` | `5.12` | `40` | `300` | `0.7` | `0.05` | `5` | `42` | TSO thoát cực trị cục bộ tốt, giảm mạnh về gần `0` |
| Hố sâu hẹp | **Ackley** | `10` | `-32.768` | `32.768` | `30` | `250` | `0.7` | `0.05` | `3` | `7` | Hội tụ nhanh trong 50–100 vòng đầu (xem rõ trên thang lôgarit) |
| Thung lũng cong | **Rosenbrock** | `5` | `-30` | `30` | `40` | `500` | `0.7` | `0.05` | `3` | `10` | Các biến $x[i]$ dần tiến về gần $1$ |
| Không gian lớn | **Griewank** | `10` | `-600` | `600` | `30` | `200` | `0.7` | `0.05` | `5` | `1` | Giá trị hàm mục tiêu giảm nhanh về gần `0` |

### Ví dụ cho CLONALG

| Kịch bản | Hàm mục tiêu | `D` | `lb` | `ub` | `N` | `T` | `n` | `β` | `ρ` | `d` | `seed` | Kỳ vọng quan sát |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| Cơ bản (dễ theo dõi bảng biến) | **Sphere** | `5` | `-100` | `100` | `30` | `150` | `10` | `0.5` | `2` | `5` | `42` | Các biến $x[1] \dots x[5]$ hội tụ dần về `0` qua các vòng |
| Đa đỉnh | **Rastrigin** | `5` | `-5.12` | `5.12` | `40` | `300` | `15` | `0.6` | `2.5` | `8` | `42` | Giảm từng bậc khi tìm thấy cực trị tốt hơn |
| Hố sâu hẹp | **Ackley** | `5` | `-32.768` | `32.768` | `30` | `250` | `10` | `0.5` | `2` | `5` | `7` | Hội tụ ổn định, dễ quan sát trên thang lôgarit |
| Thung lũng cong | **Rosenbrock** | `4` | `-30` | `30` | `40` | `300` | `15` | `0.5` | `2` | `6` | `10` | Nghiệm $X^*$ tiến gần về $(1, 1, 1, 1)$ |

---

## 9. Cách cài đặt và chạy sản phẩm về máy

### Bước 1: Tải mã nguồn về máy

Mở PowerShell / Terminal tại thư mục bạn muốn lưu và chạy:

```powershell
git clone https://github.com/sonlt2006/-TTNT.git
cd -TTNT
```

*(Hoặc tải trực tiếp từ GitHub bằng nút **Code → Download ZIP** rồi giải nén.)*

---

### Bước 2: Cài đặt và khởi chạy (chọn 1 trong 3 cách)

#### Cách 1: Chạy tự động trên Windows với `run.bat` (Đơn giản nhất)

- **Yêu cầu**: Máy đã cài **Python 3.10+** (có tích *Add Python to PATH*) và **Node.js 18+** (dùng cho lần đầu biên dịch giao diện).
- **Thực hiện**: Nhấn đúp chuột vào tệp [`run.bat`](run.bat) hoặc chạy trong PowerShell:

```powershell
.\run.bat
```

Script sẽ tự động tạo môi trường ảo `.venv`, cài `flask` & `numpy`, biên dịch `frontend/dist` (nếu chưa có), khởi chạy máy chủ Flask và mở trình duyệt tại **`http://127.0.0.1:5000`**.

---

#### Cách 2: Chạy bằng Docker (Không cần cài Python hay Node.js)

- **Yêu cầu**: Máy đã cài và mở **Docker Desktop**.
- **Thực hiện**:

```bash
docker compose up --build
```

Sau khi build hoàn tất, mở trình duyệt tại **`http://127.0.0.1:5000`**.
Nhấn `Ctrl + C` (hoặc chạy `docker compose down`) để dừng ứng dụng.

---

#### Cách 3: Cài đặt và chạy thủ công (Windows / macOS / Linux)

**1. Thiết lập Backend (Python):**

```powershell
# Tạo môi trường ảo
python -m venv .venv

# Kích hoạt môi trường ảo (Windows PowerShell)
.\.venv\Scripts\Activate.ps1
# Trên macOS / Linux dùng: source .venv/bin/activate

# Cài thư viện backend
pip install -r backend/requirements.txt
```

**2. Cài đặt và biên dịch Frontend (Node.js):**

```powershell
cd frontend
npm install
npm run build
cd ..
```

**3. Chạy ứng dụng:**

```powershell
python backend/app.py
```

Mở trình duyệt tại **`http://127.0.0.1:5000`**.

> **Chế độ phát triển (Dev mode — tự động tải lại khi sửa mã frontend):**
> - **Terminal 1 (Backend)**: `.\.venv\Scripts\python.exe backend\app.py` (cổng `5000`)
> - **Terminal 2 (Frontend)**: `cd frontend` rồi `npm run dev` → mở **`http://localhost:5173`**

---

## 10. Tài liệu API chính

| Phương thức & Đường dẫn | Mô tả |
| :--- | :--- |
| `GET /api/thuat-toan` | Trả về danh sách 2 thuật toán (`tso`, `clonalg`). |
| `GET /api/ham-muc-tieu` | Trả về danh sách 5 hàm mục tiêu kiểm chuẩn. |
| `POST /api/toi-uu` | Nhận JSON tham số đầu vào, thực thi thuật toán và trả về `f_tot_nhat`, `X_tot_nhat`, `hoi_tu`, `bien_thien`, `so_vong_lap`, `so_danh_gia`, `thoi_gian_ms`. |

---

## 11. Ghi chú đẩy mã nguồn lên Git

Kho lưu trữ: [https://github.com/sonlt2006/-TTNT](https://github.com/sonlt2006/-TTNT)

```powershell
git add .
git commit -m "Cập nhật nội dung"
git push origin main
```
