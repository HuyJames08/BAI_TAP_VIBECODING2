from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy import func
from datetime import datetime
# Import trực tiếp từ các file cùng thư mục
import models
import schemas

# Cấu hình SQLite
SQLALCHEMY_DATABASE_URL = "sqlite:///./database.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Khởi tạo database (Tạo các bảng dựa trên models.py)
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="IUH Library System API")

# --- THÊM ĐOẠN NÀY ĐỂ SỬA LỖI CORS ---
origins = [
    "http://localhost:5173",  # Cổng của Frontend React
    "http://localhost:5174",  # Nếu Vite lấy port khác
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]
# Cấu hình CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Thư viện quản lý kết nối DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def root():
    return {"message": "API Hệ thống Thư viện đang hoạt động!"}

# --- API ĐỘC GIẢ (READERS) ---
@app.get("/readers", response_model=list[schemas.ReaderResponse])
def get_all_readers(db: Session = Depends(get_db)):
    return db.query(models.Reader).all()

@app.post("/readers", response_model=schemas.ReaderResponse)
def add_reader(reader: schemas.ReaderCreate, db: Session = Depends(get_db)):
    # Kiểm tra xem mã độc giả đã tồn tại chưa
    db_exists = db.query(models.Reader).filter(models.Reader.reader_id == reader.reader_id).first()
    if db_exists:
        raise HTTPException(status_code=400, detail="Mã độc giả đã tồn tại")
    
    new_reader = models.Reader(**reader.model_dump())
    db.add(new_reader)
    db.commit()
    db.refresh(new_reader)
    return new_reader

@app.delete("/readers/{r_id}")
def remove_reader(r_id: str, db: Session = Depends(get_db)):
    db_reader = db.query(models.Reader).filter(models.Reader.reader_id == r_id).first()
    if not db_reader:
        raise HTTPException(status_code=404, detail="Không tìm thấy")
    db.delete(db_reader)
    db.commit()
    return {"status": "success", "message": f"Đã xóa độc giả {r_id}"}

@app.put("/readers/{r_id}", response_model=schemas.ReaderResponse)
def update_reader(r_id: str, reader_update: schemas.ReaderUpdate, db: Session = Depends(get_db)):
    db_reader = db.query(models.Reader).filter(models.Reader.reader_id == r_id).first()
    if not db_reader:
        raise HTTPException(status_code=404, detail="Không tìm thấy độc giả")
    
    update_data = reader_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_reader, field, value)
    
    db.commit()
    db.refresh(db_reader)
    return db_reader


# --- API CHO CHUYÊN NGÀNH (CATEGORIES) ---
@app.get("/categories", response_model=list[schemas.CategoryResponse])
def read_categories(db: Session = Depends(get_db)):
    return db.query(models.Category).all()

@app.post("/categories", response_model=schemas.CategoryResponse)
def create_category(category: schemas.CategoryCreate, db: Session = Depends(get_db)):
    db_cat = models.Category(**category.model_dump())
    db.add(db_cat)
    db.commit()
    db.refresh(db_cat)
    return db_cat

@app.delete("/categories/{c_id}")
def delete_category(c_id: str, db: Session = Depends(get_db)):
    cat = db.query(models.Category).filter(models.Category.category_id == c_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Không tìm thấy chuyên ngành")
    db.delete(cat)
    db.commit()
    return {"message": "Đã xóa thành công"}

@app.put("/categories/{c_id}", response_model=schemas.CategoryResponse)
def update_category(c_id: str, category_update: schemas.CategoryUpdate, db: Session = Depends(get_db)):
    cat = db.query(models.Category).filter(models.Category.category_id == c_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Không tìm thấy chuyên ngành")
    
    update_data = category_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(cat, field, value)
    
    db.commit()
    db.refresh(cat)
    return cat


# --- API CHO SÁCH (BOOKS) ---
@app.get("/book-titles", response_model=list[schemas.BookResponse])
def read_book_titles(db: Session = Depends(get_db)):
    # Dùng join để lấy luôn tên chuyên ngành nếu cần
    return db.query(models.Book).all()

@app.post("/books", response_model=schemas.BookResponse)
def create_book(book: schemas.BookCreate, db: Session = Depends(get_db)):
    db_book = models.Book(**book.model_dump())
    db.add(db_book)
    db.commit()
    db.refresh(db_book)
    return db_book

@app.delete("/books/{b_id}")
def delete_book(b_id: str, db: Session = Depends(get_db)):
    book = db.query(models.Book).filter(models.Book.book_id == b_id).first()
    if not book:
        raise HTTPException(status_code=404, detail="Không tìm thấy sách")
    db.delete(book)
    db.commit()
    return {"message": "Đã xóa sách thành công"}

@app.put("/books/{b_id}", response_model=schemas.BookResponse)
def update_book(b_id: str, book_update: schemas.BookUpdate, db: Session = Depends(get_db)):
    book = db.query(models.Book).filter(models.Book.book_id == b_id).first()
    if not book:
        raise HTTPException(status_code=404, detail="Không tìm thấy sách")
    
    update_data = book_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(book, field, value)
    
    db.commit()
    db.refresh(book)
    return book

@app.get("/entries", response_model=list[schemas.EntryResponse])
def read_entries(db: Session = Depends(get_db)):
    return db.query(models.BookEntry).all()

@app.post("/entries", response_model=schemas.EntryResponse)
def create_entry(entry: schemas.EntryCreate, db: Session = Depends(get_db)):
    db_entry = models.BookEntry(**entry.model_dump())
    db.add(db_entry)
    db.commit()
    db.refresh(db_entry)
    return db_entry

#Lập phiếu muwonj 
@app.get("/borrows", response_model=list[schemas.BorrowResponse])
def read_borrows(db: Session = Depends(get_db)):
    return db.query(models.BorrowTicket).all()

@app.post("/borrows", response_model=schemas.BorrowResponse)
def create_borrow(borrow: schemas.BorrowCreate, db: Session = Depends(get_db)):
    # 1. Kiểm tra reader_id có tồn tại không
    existing_reader = db.query(models.Reader).filter(
        models.Reader.reader_id == borrow.reader_id
    ).first()
    
    # 2. Nếu không tồn tại → tạo reader mới
    if not existing_reader:
        new_reader = models.Reader(
            reader_id=borrow.reader_id,
            fullname=borrow.fullname or f"Sinh viên {borrow.reader_id}",
            classroom=borrow.classroom or "N/A",
            dob="1900-01-01",  # Default
            gender="Khác",  # Default
            password="123456"  # Default password
        )
        db.add(new_reader)
        db.commit()
    
    # 3. Tạo borrow ticket (loại bỏ fullname, classroom)
    borrow_data = borrow.model_dump(exclude={'fullname', 'classroom'})
    db_borrow = models.BorrowTicket(**borrow_data)
    db.add(db_borrow)
    db.commit()
    db.refresh(db_borrow)
    return db_borrow

@app.put("/borrows/{ticket_id}", response_model=schemas.BorrowResponse)
def update_borrow(ticket_id: str, borrow_update: schemas.BorrowUpdate, db: Session = Depends(get_db)):
    db_borrow = db.query(models.BorrowTicket).filter(models.BorrowTicket.ticket_id == ticket_id).first()
    if not db_borrow:
        raise HTTPException(status_code=404, detail="Không tìm thấy phiếu mượn")
    
    update_data = borrow_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_borrow, field, value)
    
    db.commit()
    db.refresh(db_borrow)
    return db_borrow

# --- API CARD REQUESTS (Yêu cầu cấp thẻ) ---
@app.get("/card-requests", response_model=list[schemas.CardRequestResponse])
def read_card_requests(db: Session = Depends(get_db)):
    return db.query(models.CardRequest).all()

@app.post("/card-requests", response_model=schemas.CardRequestResponse)
def create_card_request(request: schemas.CardRequestCreate, db: Session = Depends(get_db)):
    db_request = models.CardRequest(
        reader_id=request.reader_id,
        fullname=request.fullname,
        classroom=request.classroom,
        dob=request.dob,
        gender=request.gender,
        request_date=datetime.now().strftime("%Y-%m-%d")
    )
    db.add(db_request)
    db.commit()
    db.refresh(db_request)
    return db_request

@app.put("/card-requests/{request_id}", response_model=schemas.CardRequestResponse)
def approve_card_request(request_id: int, card_update: schemas.CardRequestUpdate, db: Session = Depends(get_db)):
    db_request = db.query(models.CardRequest).filter(models.CardRequest.id == request_id).first()
    if not db_request:
        raise HTTPException(status_code=404, detail="Không tìm thấy yêu cầu")
    
    # Nếu approve, thêm vào readers
    if card_update.status == "Đã duyệt":
        # Check xem reader_id đã tồn tại chưa
        reader_exists = db.query(models.Reader).filter(models.Reader.reader_id == db_request.reader_id).first()
        if not reader_exists:
            new_reader = models.Reader(
                reader_id=db_request.reader_id,
                fullname=db_request.fullname,
                classroom=db_request.classroom,
                dob=db_request.dob,
                gender=db_request.gender,
                password="123456"
            )
            db.add(new_reader)
    
    db_request.status = card_update.status
    db.commit()
    db.refresh(db_request)
    return db_request

#Báo cáo thong kê
@app.get("/statistics")
def get_statistics(db: Session = Depends(get_db)):
    total_readers = db.query(models.Reader).count()
    total_categories = db.query(models.Category).count()
    total_books = db.query(models.Book).count()
    
    # Tính tổng số lượng sách trong kho (tổng cột quantity của phiếu nhập)
    all_entries = db.query(models.BookEntry).all()
    total_stock = sum(item.quantity for item in all_entries)
    
    # Tính tổng vốn nhập hàng (quantity * price)
    total_investment = sum(item.quantity * item.price for item in all_entries)
    
    return {
        "total_readers": total_readers,
        "total_categories": total_categories,
        "total_books": total_books,
        "total_stock": total_stock,
        "total_investment": total_investment
    }
#Quản lý nhân viên
# --- API NHÂN VIÊN (STAFFS) - FIX LỖI 404 ---
@app.get("/staffs", response_model=list[schemas.StaffResponse])
def read_staffs(db: Session = Depends(get_db)):
    return db.query(models.Staff).all()

@app.post("/staffs", response_model=schemas.StaffResponse)
def create_staff(staff: schemas.StaffCreate, db: Session = Depends(get_db)):
    db_staff = models.Staff(**staff.model_dump())
    db.add(db_staff)
    db.commit()
    db.refresh(db_staff)
    return db_staff

@app.put("/staffs/{staff_id}", response_model=schemas.StaffResponse)
def update_staff(staff_id: str, staff_update: schemas.StaffUpdate, db: Session = Depends(get_db)):
    db_staff = db.query(models.Staff).filter(models.Staff.staff_id == staff_id).first()
    if not db_staff:
        raise HTTPException(status_code=404, detail="Không tìm thấy nhân viên")
    
    update_data = staff_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_staff, field, value)
    
    db.commit()
    db.refresh(db_staff)
    return db_staff


# --- LOGIN ENDPOINT - HỖ TRỢ 3 LOẠI USER ---
@app.post("/login", response_model=schemas.LoginResponse)
def login(credentials: schemas.LoginRequest, db: Session = Depends(get_db)):
    username = credentials.username
    password = credentials.password
    
    # 1. Kiểm tra Staff (Admin hoặc Thủ thư)
    staff = db.query(models.Staff).filter(
        models.Staff.username == username
    ).first()
    
    if staff and staff.password == password:
        return {
            "message": "Đăng nhập thành công",
            "user": {
                "fullname": staff.fullname,
                "role": staff.role,
                "username": staff.username,
                "id": staff.staff_id
            }
        }
    
    # 2. Kiểm tra Reader (Sinh viên) - dùng username hoặc reader_id
    reader = db.query(models.Reader).filter(
        (models.Reader.username == username) | (models.Reader.reader_id == username)
    ).first()
    
    if reader and reader.password == password:
        return {
            "message": "Đăng nhập thành công",
            "user": {
                "fullname": reader.fullname,
                "role": "student",
                "username": reader.username or reader.reader_id,  # Ưu tiên username
                "id": reader.reader_id
            }
        }
    
    # Nếu không tìm thấy hoặc mật khẩu sai
    raise HTTPException(status_code=401, detail="Sai tài khoản hoặc mật khẩu")

# --- API BÁO CÁO THỐNG KÊ (REPORTS) ---
# --- API BÁO CÁO (REPORTS) - ĐÃ FIX TÊN BẢNG ---
@app.get("/reports/real-stats")
def get_real_stats(db: Session = Depends(get_db)):
    today_str = datetime.now().strftime("%Y-%m-%d")
    today_date = datetime.now().date()

    # 1. Top sách mượn (Dùng BorrowTicket thay vì BorrowReturn)
    top_books_query = db.query(
        models.Book.book_id,
        models.Book.title,
        func.count(models.BorrowTicket.id).label('total')
    ).join(models.BorrowTicket, models.Book.book_id == models.BorrowTicket.book_id) \
     .group_by(models.Book.book_id) \
     .order_by(func.count(models.BorrowTicket.id).desc()).limit(5).all()

    # 2. Độc giả quá hạn
    overdue_query = db.query(
        models.Reader.fullname,
        models.Book.title,
        models.BorrowTicket.return_date
    ).join(models.BorrowTicket, models.Reader.reader_id == models.BorrowTicket.reader_id) \
     .join(models.Book, models.BorrowTicket.book_id == models.Book.book_id) \
     .filter(models.BorrowTicket.return_date < today_str).all()

    return {
        "topBooks": [{"id": b[0], "title": b[1], "count": b[2]} for b in top_books_query],
        "overdueReaders": [
            {
                "name": r[0], 
                "book": r[1], 
                "days": (today_date - datetime.strptime(r[2], "%Y-%m-%d").date()).days
            } for r in overdue_query
        ]
    }
# API Tìm kiếm sách cho Sinh viên
@app.get("/books/search")
def search_books(q: str, db: Session = Depends(get_db)):
    return db.query(models.Book).filter(models.Book.title.contains(q)).all()

# Lấy danh sách cho Admin
@app.get("/admin/borrows")
def get_all_borrows(db: Session = Depends(get_db)):
    return db.query(models.BorrowTicket).all()

# Endpoint mới: Trả đầy đủ thông tin borrow (kèm tên sinh viên + tên sách)
@app.get("/admin/borrows-details")
def get_borrows_with_details(db: Session = Depends(get_db)):
    borrows = db.query(models.BorrowTicket).all()
    result = []
    
    for borrow in borrows:
        # Lấy thông tin sinh viên
        reader = db.query(models.Reader).filter(models.Reader.reader_id == borrow.reader_id).first()
        # Lấy thông tin sách
        book = db.query(models.Book).filter(models.Book.book_id == borrow.book_id).first()
        
        result.append({
            "ticket_id": borrow.ticket_id,
            "reader_id": borrow.reader_id,
            "fullname": reader.fullname if reader else "Không xác định",
            "book_id": borrow.book_id,
            "book_title": book.title if book else "Không xác định",
            "borrow_date": borrow.borrow_date,
            "return_date": borrow.return_date,
            "status": borrow.status
        })
    
    return result

# Cập nhật trạng thái (Duyệt/Từ chối)

if __name__ == "__main__":
    import uvicorn
    # Chạy uvicorn trực tiếp
    uvicorn.run(app, host="127.0.0.1", port=8000)

