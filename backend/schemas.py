from pydantic import BaseModel
from typing import Optional

class ReaderBase(BaseModel):
    reader_id: str
    fullname: str
    classroom: str
    dob: str
    gender: str

class ReaderCreate(ReaderBase):
    username: Optional[str] = None  # Username để đăng nhập
    password: Optional[str] = "123456"

class ReaderUpdate(BaseModel):
    fullname: Optional[str] = None
    classroom: Optional[str] = None
    dob: Optional[str] = None
    gender: Optional[str] = None
    username: Optional[str] = None
    password: Optional[str] = None

class ReaderResponse(ReaderBase):
    id: int
    username: Optional[str] = None
    class Config:
        from_attributes = True

class CategoryBase(BaseModel):
    category_id: str
    name: str
    description: Optional[str] = None

class CategoryCreate(CategoryBase):
    pass

class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None

class CategoryResponse(CategoryBase):
    id: int
    class Config:
        from_attributes = True

class BookBase(BaseModel):
    book_id: str
    title: str
    publisher: str
    pages: int
    author: str
    category_id: str

class BookCreate(BookBase):
    pass

class BookUpdate(BaseModel):
    title: Optional[str] = None
    publisher: Optional[str] = None
    pages: Optional[int] = None
    author: Optional[str] = None
    category_id: Optional[str] = None

class BookResponse(BookBase):
    id: int
    class Config:
        from_attributes = True

class EntryBase(BaseModel):
    entry_id: str
    book_id: str
    entry_date: str
    quantity: int
    price: int

# 2. Định nghĩa lớp CON sau (kế thừa từ EntryBase)
class EntryCreate(EntryBase):
    pass

class EntryResponse(EntryBase):
    id: int
    class Config:
        from_attributes = True


class BorrowBase(BaseModel):
    ticket_id: str
    reader_id: str
    book_id: str
    borrow_date: str
    return_date: str
    status: Optional[str] = "Đang mượn"

class BorrowCreate(BaseModel):
    ticket_id: str
    reader_id: str
    fullname: Optional[str] = None  # Tên sinh viên (để auto-create nếu chưa có)
    classroom: Optional[str] = None  # Lớp sinh viên (để auto-create)
    book_id: str
    borrow_date: str
    return_date: str
    status: Optional[str] = "Đang mượn"

class BorrowUpdate(BaseModel):
    status: Optional[str] = None
    return_date: Optional[str] = None

class BorrowResponse(BorrowBase):
    id: int
    class Config:
        from_attributes = True


class BorrowDetailResponse(BaseModel):
    ticket_id: str
    reader_id: str
    fullname: str  # Tên sinh viên
    book_id: str
    book_title: str  # Tên sách
    borrow_date: str
    return_date: str
    status: str
    
    class Config:
        from_attributes = True


class StaffBase(BaseModel):
    staff_id: str
    fullname: str
    username: str
    role: str

class StaffCreate(StaffBase):
    password: str  # Bắt buộc khi tạo

class StaffUpdate(BaseModel):
    fullname: Optional[str] = None
    password: Optional[str] = None
    role: Optional[str] = None

class StaffResponse(StaffBase):
    id: int
    class Config:
        from_attributes = True


class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    message: str
    user: dict

class CardRequestBase(BaseModel):
    reader_id: str
    fullname: str
    classroom: str
    dob: str
    gender: str

class CardRequestCreate(CardRequestBase):
    pass

class CardRequestUpdate(BaseModel):
    status: Optional[str] = None

class CardRequestResponse(CardRequestBase):
    id: int
    status: str
    request_date: str
    class Config:
        from_attributes = True