# Web Mô phỏng Thuật toán Tối ưu — TSO & CLONALG

**Sản phẩm của Nhóm 4 — Lớp 75DCTT26**

Ứng dụng web tương tác hỗ trợ mô phỏng, thực nghiệm và đánh giá hai thuật toán tối ưu hóa metaheuristic:
- **Tuna Swarm Optimization (TSO)** — Thuật toán Tối ưu hóa Bầy Cá Ngừ (kèm đường hội tụ so sánh trung bình với **PSO** và **GA**).
- **Clonal Selection Algorithm (CLONALG)** — Thuật toán Chọn lọc Dòng vô tính.

---

## 1. Giới thiệu sản phẩm

### Tính năng chính
- **Giao diện trực quan theo tab**: Chuyển đổi nhanh giữa tab **Tuna Swarm (TSO)**, **CLONALG** và **Lịch sử kết quả**.
- **5 hàm mục tiêu kiểm chuẩn (benchmark)**: `Sphere`, `Rastrigin`, `Ackley`, `Rosenbrock`, `Griewank`.
- **Biểu đồ hội tụ tương tác**:
  - Chuyển đổi linh hoạt giữa thang **Tuyến tính** và **Thang lôgarit**.
  - Với **TSO**, tự động chạy trung bình nhiều lần và vẽ so sánh trực tiếp đường hội tụ của **TSO**, **PSO** và **GA**.
  - Với **CLONALG**, hiển thị các chỉ số tổng quan ($f(X^*)$, thời gian thực thi, số lần đánh giá hàm), biểu đồ hội tụ và danh sách tọa độ nghiệm tối ưu $X^*$.
- **Bảng theo dõi sự thay đổi các biến sau các vòng lặp**:
  - Hiển thị giá trị $f(X^*)$ và từng biến $x[1], x[2], \dots, x[D]$ qua các mốc vòng lặp cho cả hai thuật toán.
  - Tự động tô nổi bật các ô biến có thay đổi so với mốc trước, hỗ trợ lọc **Chỉ vòng thay đổi** và nút **Sao chép CSV** để đưa vào báo cáo hoặc Excel.
- **Lưu lịch sử thực nghiệm**: Tự động lưu tối đa 50 lần chạy gần nhất trên trình duyệt (`localStorage`), cho phép lọc theo thuật toán, xem lại chi tiết hoặc xóa bản ghi.

### Công nghệ sử dụng
- **Backend**: Python 3.10+, Flask, NumPy.
- **Frontend**: React 19, Vite, Tailwind CSS, Recharts.
- **Triển khai**: `run.bat` (Windows), Docker / Docker Compose, Render (`render.yaml`).

---

## 2. Cấu trúc thư mục

```text
TTNT/
├── backend/
│   ├── app.py                   # API Flask + phục vụ giao diện đã biên dịch
│   ├── tso.py                   # Thuật toán TSO (kèm PSO, GA so sánh) + 5 hàm mục tiêu
│   ├── clonalg.py               # Thuật toán CLONALG
│   └── requirements.txt         # Thư viện Python (Flask, NumPy)
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Ứng dụng chính và điều hướng tab
│   │   ├── format.js            # Định dạng số khoa học và thời gian
│   │   └── components/
│   │       ├── ParamForm.jsx            # Biểu mẫu nhập tham số đầu vào
│   │       ├── ResultPanel.jsx          # Khung hiển thị kết quả tối ưu
│   │       ├── ConvergenceChart.jsx     # Biểu đồ hội tụ (Recharts)
│   │       ├── VariableHistoryTable.jsx # Bảng sự thay đổi biến sau các vòng lặp
│   │       └── HistoryTab.jsx           # Tab quản lý lịch sử các lần chạy
│   └── package.json
├── run.bat                      # Script cài đặt và khởi chạy nhanh trên Windows
├── Dockerfile                   # Build image chạy độc lập (multi-stage)
├── docker-compose.yml           # Khởi chạy nhanh bằng Docker Compose
└── render.yaml                  # Cấu hình triển khai trên Render
```

---

## 3. Hướng dẫn tải và chạy sản phẩm về máy

### Bước 1: Tải mã nguồn về máy

Mở terminal (PowerShell / Command Prompt) tại thư mục muốn lưu dự án và chạy:

```powershell
git clone https://github.com/sonlt2006/-TTNT.git
cd -TTNT
```

*(Hoặc vào trang GitHub chọn **Code → Download ZIP**, giải nén rồi mở thư mục vừa giải nén.)*

---

### Bước 2: Chọn 1 trong 3 cách chạy sau

#### Cách 1: Chạy nhanh trên Windows bằng `run.bat` (Khuyên dùng)

**Yêu cầu trên máy:**
- Đã cài **Python 3.10+** (khi cài nhớ tích *Add Python to PATH*).
- Đã cài **Node.js 18+** (chỉ cần cho lần đầu để tự động biên dịch giao diện `frontend/dist`).

**Thực hiện:**
Nhấn đúp vào tệp [`run.bat`](run.bat) hoặc chạy trong PowerShell:

```powershell
.\run.bat
```

Script sẽ tự động:
1. Tạo môi trường ảo `.venv` riêng trong thư mục dự án.
2. Cài đặt `flask` và `numpy` từ `backend/requirements.txt`.
3. Cài thư viện và biên dịch giao diện `frontend/dist` (nếu chưa có).
4. Khởi động máy chủ và tự mở trình duyệt tại **`http://127.0.0.1:5000`**.

---

#### Cách 2: Chạy bằng Docker (Không cần cài Python hay Node.js)

**Yêu cầu trên máy:** Đã cài và mở **Docker Desktop**.

**Thực hiện:**

```bash
docker compose up --build
```

Chờ build xong, mở trình duyệt tại **`http://127.0.0.1:5000`**.
Để dừng ứng dụng, nhấn `Ctrl + C` hoặc chạy `docker compose down`.

---

#### Cách 3: Cài đặt và chạy thủ công (Windows / macOS / Linux)

**1. Cài đặt Backend (Python):**

```powershell
# Tạo và kích hoạt môi trường ảo
python -m venv .venv
.\.venv\Scripts\Activate.ps1      # Trên macOS/Linux: source .venv/bin/activate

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

**3. Khởi động máy chủ:**

```powershell
python backend/app.py
```

Mở trình duyệt tại **`http://127.0.0.1:5000`**.

> **Chạy chế độ phát triển (Dev mode — tự reload khi sửa giao diện):**
> - Terminal 1 (Backend): `.\.venv\Scripts\python.exe backend\app.py`
> - Terminal 2 (Frontend): `cd frontend` rồi `npm run dev` → mở **`http://localhost:5173`** (Vite tự proxy `/api` sang cổng `5000`).

---

## 4. Bộ tham số gợi ý để chạy thử

| Thuật toán | Hàm mục tiêu | D | Cận `[lb, ub]` | N | T | Tham số riêng |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **TSO** | Sphere | 10 | `[-100, 100]` | 30 | 200 | `a = 0.7`, `z = 0.05`, `số lần = 5` |
| **TSO** | Rastrigin | 10 | `[-5.12, 5.12]` | 30 | 200 | `a = 0.7`, `z = 0.05`, `số lần = 5` |
| **CLONALG** | Sphere | 10 | `[-100, 100]` | 30 | 200 | `n = 10`, `β = 0.5`, `ρ = 2`, `d = 5` |
| **CLONALG** | Rosenbrock | 5 | `[-30, 30]` | 40 | 300 | `n = 15`, `β = 0.5`, `ρ = 2`, `d = 5` |

> **Lưu ý:** Hàm **Rosenbrock** yêu cầu số chiều `D ≥ 2`. Có thể nhập **Hạt giống ngẫu nhiên (seed)** (ví dụ `42`) nếu muốn tái lập chính xác cùng một kết quả.

---

## 5. API chính

- `GET /api/thuat-toan`: Lấy danh sách thuật toán hỗ trợ (`tso`, `clonalg`).
- `GET /api/ham-muc-tieu`: Lấy danh sách 5 hàm mục tiêu kiểm chuẩn.
- `POST /api/toi-uu`: Chạy tối ưu hóa với JSON đầu vào, trả về `f_tot_nhat`, `X_tot_nhat`, `hoi_tu`, `bien_thien`, `so_vong_lap`, `so_danh_gia` và `thoi_gian_ms`.

---

## 6. Ghi chú đẩy mã nguồn lên Git

Kho lưu trữ: [sonlt2006/-TTNT](https://github.com/sonlt2006/-TTNT)

```powershell
git add .
git commit -m "Cập nhật nội dung"
git push origin main
```
