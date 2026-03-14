from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import declarative_base, relationship

Base = declarative_base()

class Reader(Base):
    __tablename__ = "readers"
    id = Column(Integer, primary_key=True, index=True)
    reader_id = Column(String, unique=True, index=True) 
    username = Column(String, unique=True, index=True, nullable=True)  # Username để đăng nhập
    fullname = Column(String)
    classroom = Column(String)
    dob = Column(String)
    gender = Column(String)
    password = Column(String, default="123456")  # Mật khẩu mặc định

class Category(Base):
    __tablename__ = "categories"
    id = Column(Integer, primary_key=True, index=True)
    category_id = Column(String, unique=True, index=True)
    name = Column(String)
    description = Column(String)
    
    # Quan hệ: Một chuyên ngành có nhiều đầu sách
    books = relationship("Book", back_populates="category")

class Book(Base):
    __tablename__ = "books"
    id = Column(Integer, primary_key=True, index=True)
    book_id = Column(String, unique=True, index=True) 
    title = Column(String)
    publisher = Column(String)
    pages = Column(Integer)
    author = Column(String)
    category_id = Column(String, ForeignKey("categories.category_id"))

    # Quan hệ: Một cuốn sách thuộc về một chuyên ngành
    category = relationship("Category", back_populates="books")

class BookEntry(Base):
    __tablename__ = "book_entries"
    id = Column(Integer, primary_key=True, index=True)
    entry_id = Column(String, unique=True, index=True) # Mã phiếu nhập
    book_id = Column(String, ForeignKey("books.book_id")) # Nhập cho đầu sách nào
    entry_date = Column(String) # Ngày nhập
    quantity = Column(Integer)  # Số lượng nhập
    price = Column(Integer)     # Đơn giá

class BorrowTicket(Base):
    __tablename__ = "borrow_tickets"
    id = Column(Integer, primary_key=True, index=True)
    ticket_id = Column(String, unique=True, index=True) # Mã phiếu mượn
    reader_id = Column(String, ForeignKey("readers.reader_id")) # Ai mượn
    book_id = Column(String, ForeignKey("books.book_id"))     # Mượn sách gì
    borrow_date = Column(String) # Ngày mượn
    return_date = Column(String) # Ngày hẹn trả
    status = Column(String, default="Đang mượn") # Trạng thái: Đang mượn / Đã trả

class Staff(Base):
    __tablename__ = "staffs"
    id = Column(Integer, primary_key=True, index=True)
    staff_id = Column(String, unique=True, index=True) # Mã NV (NV01...)
    fullname = Column(String)
    username = Column(String, unique=True)
    password = Column(String, default="123456")  # Mật khẩu mặc định
    role = Column(String) # Admin hoặc Thủ thư (librarian)

# models.py
class User(Base):
    __tablename__ = "users"
    username = Column(String, primary_key=True)
    password = Column(String)
    fullname = Column(String)
    role = Column(String)  # Giá trị sẽ là: "admin", "librarian", hoặc "student"

class CardRequest(Base):
    __tablename__ = "card_requests"
    id = Column(Integer, primary_key=True, index=True)
    reader_id = Column(String, unique=True, index=True)  # Mã sinh viên
    fullname = Column(String)
    classroom = Column(String)
    dob = Column(String)
    gender = Column(String)
    status = Column(String, default="Đang chờ duyệt")  # Đang chờ duyệt / Đã duyệt / Bị từ chối
    request_date = Column(String)