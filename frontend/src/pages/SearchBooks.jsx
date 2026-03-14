import React, { useState } from 'react';
import { Search, Book, CheckCircle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApi, useMutate } from '../hooks/useApi';

const API_URL = "http://localhost:8000";

export default function SearchBooks() {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(null); // Lưu id sách đang xử lý
  const navigate = useNavigate();
  
  // Fetch books with real-time sync (auto-refresh mỗi 5s)
  const { data: books, refetch: refetchBooks } = useApi('/book-titles');
  const { mutate } = useMutate();

  // --- HÀM XỬ LÝ KHI BẤM ĐĂNG KÝ MƯỢN ---
  const handleRegisterBorrow = async (book) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const bookId = book.book_id;
    const readerId = user.id || user.username;

    if (!readerId) {
      alert("Lỗi: Không tìm thấy thông tin sinh viên. Vui lòng đăng nhập lại");
      return;
    }

    setLoading(bookId);

    // Chuẩn bị dữ liệu gửi lên Backend
    const borrowData = {
      ticket_id: `T${Date.now()}`, // Tạo mã phiếu mượn tạm thời
      reader_id: readerId,
      book_id: bookId,
      borrow_date: new Date().toISOString().split('T')[0],
      return_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: "Đang chờ duyệt"
    };

    try {
      // LƯU SÁCH VÀO LOCALSTORAGE
      localStorage.setItem('selectedBook', JSON.stringify(book));
      
      // GỬI LÊN DATABASE
      await mutate('POST', '/borrows', borrowData);
      
      // Refresh data để hiển thị mới
      refetchBooks();

      // CHUYỂN TRANG
      navigate('/borrow-request');
    } catch (error) {
      alert("Không thể gửi yêu cầu: " + error.message);
    } finally {
      setLoading(null);
    }
  };

  const filteredBooks = books && books.filter(b => {
    const name = b.title || '';
    const id = b.book_id || '';
    const author = b.author || '';
    const search = searchTerm.toLowerCase();
    return name.toLowerCase().includes(search) || id.toLowerCase().includes(search) || author.toLowerCase().includes(search);
  });

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Tra cứu kho sách</h2>
        <div className="relative w-80">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            type="text" placeholder="Tìm tên sách, mã sách, tác giả..." 
            className="w-full pl-10 pr-4 py-2 border-2 border-blue-100 rounded-xl focus:border-blue-500 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks && filteredBooks.length > 0 ? (
          filteredBooks.map((book, index) => {
            const bId = book.book_id;
            return (
              <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border-2 border-transparent hover:border-blue-400 transition-all">
                <div className="flex gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <Book size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg">{book.title}</h3>
                    <p className="text-sm text-gray-500">Tác giả: {book.author}</p>
                    <p className="text-sm text-gray-500 font-medium">Mã: {bId}</p>
                    <div className="mt-3 flex justify-between items-center">
                      <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-lg flex items-center gap-1">
                        <CheckCircle size={12}/> Sẵn có
                      </span>
                      <button 
                        onClick={() => handleRegisterBorrow(book)}
                        disabled={loading === bId}
                        className={`text-xs text-white px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-2 ${
                          loading === bId ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
                        }`}
                      >
                        {loading === bId ? <Loader2 className="animate-spin" size={14} /> : null}
                        {loading === bId ? 'Đang gửi...' : 'Đăng ký mượn'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center py-10 text-gray-500">
            <p>Không tìm thấy sách phù hợp</p>
          </div>
        )}
      </div>
    </div>
  );
}