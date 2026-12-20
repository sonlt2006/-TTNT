# Web Mô phỏng Thuật toán Tối ưu — TSO & CLONALG

Ứng dụng web chạy hai thuật toán tối ưu hóa **Tuna Swarm Optimization (TSO)** và **Clonal Selection Algorithm (CLONALG)** với giao diện tab chọn thuật toán, hiển thị kết quả hội tụ ngay bên dưới và tab xem lại lịch sử kết quả đã chạy.

## Cấu trúc thư mục

```text
TTNT/
├── backend/
│   ├── app.py            # API Flask + phục vụ giao diện đã build
│   ├── tso.py            # Thuật toán ToiUuBayCaNgu (TSO) + 5 hàm mục tiêu
│   ├── clonalg.py        # Thuật toán ChonLocDongVoTinh (CLONALG)
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── format.js
│   │   └── components/
│   │       ├── ParamForm.jsx
│   │       ├── ResultPanel.jsx
│   │       ├── ConvergenceChart.jsx
│   │       └── HistoryTab.jsx
│   └── dist/             # Giao diện đã biên dịch sẵn
├── .venv/                # Môi trường Python riêng trong thư mục
├── run.bat               # Khởi chạy nhanh trên Windows
├── Dockerfile
└── docker-compose.yml
```

## Cách chạy

### Cách 1: Chạy trực tiếp trên Windows (dùng `.venv` riêng trong thư mục)

Nhấn đúp [run.bat](run.bat) hoặc chạy trong terminal:

```powershell
.\run.bat
```

Mở trình duyệt tại `http://127.0.0.1:5000`.

### Cách 2: Chạy bằng Docker (độc lập hoàn toàn với máy)

```bash
docker compose up --build
```

Sau đó mở `http://127.0.0.1:5000`.

### Cách 3: Chạy chế độ phát triển (dev mode)

Terminal 1 (Backend):

```powershell
.\.venv\Scripts\python.exe backend\app.py
```

Terminal 2 (Frontend):

```powershell
cd frontend
npm run dev
```

Mở `http://localhost:5173`.

## Đẩy mã nguồn lên Git

Kho lưu trữ: [sonlt1920/TTNT](https://github.com/sonlt1920/TTNT)

```powershell
# (Chỉ chạy 1 lần nếu chưa trỏ đúng remote)
git remote set-url origin https://github.com/sonlt1920/TTNT.git
# Nếu chưa có remote origin thì dùng:
# git remote add origin https://github.com/sonlt1920/TTNT.git

# Kiểm tra các tệp đã thay đổi
git status

# Thêm tất cả thay đổi
git add .

# Tạo commit với mô tả
git commit -m "Cập nhật nội dung"

# Đẩy lên nhánh main trên GitHub
git push -u origin main
```

Hoặc đẩy trực tiếp theo link Git:

```powershell
git push https://github.com/sonlt1920/TTNT.git main
```

Nếu muốn build lại giao diện trước khi đẩy (để cập nhật `frontend/dist`):

```powershell
cd frontend
npm run build
cd ..
git add .
git commit -m "Build và cập nhật giao diện"
git push origin main
```



git add .
git commit -m "Cập nhật nội dung"
git push https://github.com/sonlt2006/-TTNT.git main