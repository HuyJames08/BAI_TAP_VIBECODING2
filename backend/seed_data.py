"""
Script để insert test data vào database
"""

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
import models

SQLALCHEMY_DATABASE_URL = "sqlite:///./database.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Tạo tables
models.Base.metadata.create_all(bind=engine)
db = SessionLocal()

try:
    # 1. Thêm test Staff (Admin)
    admin = models.Staff(
        staff_id="AD001",
        fullname="Nguyễn Minh Huy (Admin)",
        username="admin",
        password="123456",
        role="admin"
    )
    db.add(admin)
    db.flush()  # Flush để insert ngay

    # 2. Thêm test Staff (Librarian/Thủ thư)
    librarian = models.Staff(
        staff_id="SV002",
        fullname="Trần Thị B (Thủ thư)",
        username="thuthu",
        password="123456",
        role="librarian"
    )
    db.add(librarian)
    db.flush()

    # 3. Thêm test Reader (Sinh viên) - WITH USERNAME
    student = models.Reader(
        reader_id="SV001",
        username="sv",  # Username để đăng nhập
        fullname="Nguyễn Nhân Viên (Sinh viên)",
        classroom="CT101",
        dob="2003-05-15",
        gender="Nam",
        password="123456"
    )
    db.add(student)
    db.flush()
    print("✅ Student inserted (username: sv)")

    # 4. Thêm Categories
    categories = [
        models.Category(category_id="C001", name="Lập trình", description="Sách về lập trình"),
        models.Category(category_id="C002", name="Toán học", description="Sách về toán học"),
        models.Category(category_id="C003", name="Tiếng Anh", description="Sách tiếng Anh"),
    ]
    db.add_all(categories)
    db.flush()
    print("✅ Categories inserted")

    # 5. Thêm Books
    books = [
        models.Book(book_id="B001", title="Python for Beginners", publisher="O'Reilly", pages=300, author="Mark Lutz", category_id="C001"),
        models.Book(book_id="B002", title="JavaScript: The Good Parts", publisher="O'Reilly", pages=176, author="Douglas Crockford", category_id="C001"),
        models.Book(book_id="B003", title="Calculus", publisher="MIT", pages=500, author="James Stewart", category_id="C002"),
        models.Book(book_id="B004", title="English Grammar in Use", publisher="Cambridge", pages=300, author="Raymond Murphy", category_id="C003"),
    ]
    db.add_all(books)
    db.flush()
    print("✅ Books inserted")

    # 6. Thêm BookEntries (Phiếu nhập)
    entries = [
        models.BookEntry(entry_id="E001", book_id="B001", entry_date="2024-01-10", quantity=10, price=250000),
        models.BookEntry(entry_id="E002", book_id="B002", entry_date="2024-01-10", quantity=8, price=180000),
        models.BookEntry(entry_id="E003", book_id="B003", entry_date="2024-01-15", quantity=5, price=350000),
    ]
    db.add_all(entries)
    db.flush()
    print("✅ BookEntries inserted")

    # 7. Thêm Borrow Tickets (Phiếu mượn)
    borrows = [
        models.BorrowTicket(
            ticket_id="T001",
            reader_id="SV001",
            book_id="B001",
            borrow_date="2024-02-01",
            return_date="2024-02-15",
            status="Đang mượn"
        ),
        models.BorrowTicket(
            ticket_id="T002",
            reader_id="SV001",
            book_id="B003",
            borrow_date="2024-02-05",
            return_date="2024-02-20",
            status="Đang mượn"
        ),
    ]
    db.add_all(borrows)
    db.flush()
    print("✅ BorrowTickets inserted")

    db.commit()
    print("\n✅ Test data inserted successfully!")
    
except Exception as e:
    db.rollback()
    print(f"❌ Error: {e}")
    import traceback
    traceback.print_exc()
    
finally:
    print("\nTest Accounts:")
    print("👨‍💼 Admin: admin / 123456")
    print("📚 Librarian: thuthu / 123456")
    print("👨‍🎓 Student: SV001 / 123456")
    db.close()
