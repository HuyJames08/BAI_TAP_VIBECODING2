# 📚 Hệ Thống Quản Lý Thư Viện Số - IUH (Vibe Coding 2)

Dự án Quản lý thư viện số được xây dựng nhằm tối ưu hóa quy trình quản lý sách, chuyên ngành và mượn trả tại thư viện. Đây là sản phẩm thực hiện trong khuôn khổ bài tập **Vibe Coding 2**.

## 👥 Thành viên nhóm thực hiện
* **Lê Đức Hòa** - 23632141
* **Nguyễn Minh Huy** - 23635041
* **Nguyễn Minh Hoàng** - 23635051

---

## 🚀 Tính năng nổi bật

### 1. Quản lý hệ thống
* **Dashboard**: Thống kê nhanh số lượng độc giả, đầu sách và phiếu mượn thực tế.
* **Phân quyền**: Giao diện dành riêng cho Admin và Thủ thư (Nguyễn Minh Huy - Admin).

### 2. Quản lý dữ liệu
* **Quản lý chuyên ngành**: Thêm, danh sách và xóa các chuyên ngành đào tạo như CNTT, QTKD, Tự động hóa.
* **Quản lý đầu sách**: Lưu trữ thông tin chi tiết về mã sách, tên sách, nhà xuất bản, tác giả và phân loại theo chuyên ngành.

### 3. Nghiệp vụ mượn trả
* **Phê duyệt mượn sách**: Hệ thống quản lý yêu cầu mượn sách với các trạng thái "Chấp nhận" hoặc "Từ chối" trực quan.
* **Quản lý độc giả**: Theo dõi thông tin sinh viên và lịch sử mượn sách.

---

## 🛠 Công nghệ sử dụng
* **Frontend**: React.js, Tailwind CSS, Lucide Icons (thiết kế UI/UX hiện đại).
* **Backend**: Python, FastAPI (xử lý logic và API tốc độ cao).
* **Cơ sở dữ liệu**: SQLite (lưu trữ dữ liệu đồng bộ).
* **Công cụ**: VS Code, Git, GitHub, Cursor AI.

---

## 💻 Hướng dẫn chạy dự án

### 1. Yêu cầu cài đặt
* Node.js (LTS)
* Python 3.9 trở lên

### 2. Khởi chạy Backend (FastAPI)
```bash
# Di chuyển vào thư mục backend
cd backend

# Tạo và kích hoạt môi trường ảo (Khuyên dùng)
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Cài đặt các thư viện cần thiết
pip install fastapi uvicorn sqlalchemy

# Chạy server backend
uvicorn main:app --reload
```


### 3. Khởi chạy Frontend (React)
Mở một cửa sổ Terminal mới:
```bash
# Di chuyển vào thư mục frontend
cd frontend

# Cài đặt các thư viện (Dependencies)
npm install

# Chạy ứng dụng ở chế độ phát triển
npm run dev

Truy cập ứng dụng tại: http://localhost:5173
