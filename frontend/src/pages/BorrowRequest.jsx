import React, { useState, useEffect } from 'react';
import { Calendar, Book, ArrowLeft, Send, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BorrowRequest() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [borrowDate, setBorrowDate] = useState(new Date().toISOString().split('T')[0]);
  const [returnDate, setReturnDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    try {
      const savedBook = localStorage.getItem('selectedBook');
      if (savedBook) {
        setSelectedBook(JSON.parse(savedBook));
        // Set default return date to 7 days from today
        const today = new Date();
        const returnDt = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
        setReturnDate(returnDt.toISOString().split('T')[0]);
      }
      // Set student info from user
      setStudentId(user.id || '');
      setStudentName(user.fullname || '');
    } catch (error) {
      console.error("Lỗi khi đọc dữ liệu sách:", error);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!studentId || !studentName) {
      setError('Vui lòng nhập đầy đủ thông tin sinh viên');
      return;
    }

    if (!returnDate) {
      setError('Vui lòng chọn ngày trả sách');
      return;
    }

    if (new Date(returnDate) <= new Date(borrowDate)) {
      setError('Ngày trả phải sau ngày mượn');
      return;
    }

    setLoading(true);

    try {
      const ticketId = `T${Date.now()}`;
      const response = await fetch('http://127.0.0.1:8000/borrows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticket_id: ticketId,
          reader_id: studentId,
          fullname: studentName,  // Tên sinh viên để auto-create nếu chưa có
          classroom: 'N/A',  // Lớp (có thể để trống)
          book_id: selectedBook.book_id,
          borrow_date: borrowDate,
          return_date: returnDate,
          status: 'Đang chờ duyệt'
        })
      });

      if (response.ok) {
        alert('✅ Đã gửi yêu cầu mượn sách! Kiểm tra "Yêu cầu của tôi" để xem trạng thái');
        localStorage.removeItem('selectedBook');
        navigate('/my-requests');
      } else {
        const err = await response.json();
        setError('Lỗi: ' + (err.detail || 'Không thể gửi yêu cầu'));
      }
    } catch (err) {
      setError('Lỗi hệ thống: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!selectedBook) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center bg-gray-50 rounded-2xl border-2 border-dashed">
        <Book className="text-gray-300 mb-4" size={64} />
        <h2 className="text-xl font-bold text-gray-600">Chưa có sách nào được chọn</h2>
        <p className="text-gray-400 mb-6">Vui lòng quay lại trang Tìm kiếm sách và nhấn "Đăng ký mượn".</p>
        <button 
          onClick={() => navigate('/search-books')}
          className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition-all"
        >
          Quay lại kho sách
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 p-4">
      <button 
        onClick={() => navigate('/search-books')}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium transition-colors"
      >
        <ArrowLeft size={18} /> Quay lại tìm sách
      </button>

      <div className="bg-white border border-gray-100 rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-center text-white">
          <Calendar className="mx-auto mb-4 opacity-90" size={56} />
          <h2 className="text-2xl font-bold">Đăng ký mượn sách</h2>
          <p className="opacity-80 mt-1">Nhập ngày mượn và ngày trả dự kiến</p>
        </div>

        <div className="p-8 space-y-6">
          {/* Thông tin sinh viên - CÓ THỂ CHỈNH SỬA */}
          <div className="border-2 border-green-200 rounded-2xl p-5 bg-green-50">
            <p className="text-[10px] font-black text-green-600 uppercase tracking-[0.2em] mb-4">📝 Thông tin sinh viên (có thể chỉnh sửa)</p>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Mã sinh viên:</label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full p-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
                  placeholder="Nhập mã sinh viên"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Tên sinh viên:</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full p-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
                  placeholder="Nhập tên sinh viên"
                />
              </div>
            </div>
          </div>

          {/* Thông tin sách */}
          <div className="flex gap-5 p-5 bg-blue-50 rounded-2xl border border-blue-100 items-center">
            <div className="p-4 bg-white text-blue-600 rounded-xl shadow-sm">
              <Book size={32} />
            </div>
            <div>
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Thông tin sách</p>
              <h3 className="text-xl font-bold text-gray-800">{selectedBook.title}</h3>
              <p className="text-sm text-gray-500 font-medium">Mã: {selectedBook.book_id}</p>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 font-medium">❌ {error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Ngày mượn */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                📅 Ngày mượn
              </label>
              <input
                type="date"
                value={borrowDate}
                onChange={(e) => {
                  const newBorrowDate = e.target.value;
                  setBorrowDate(newBorrowDate);
                  // Auto-update return date to +7 days
                  const newDate = new Date(newBorrowDate);
                  const returnDt = new Date(newDate.getTime() + 7 * 24 * 60 * 60 * 1000);
                  setReturnDate(returnDt.toISOString().split('T')[0]);
                }}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <p className="text-xs text-gray-500 mt-1">Chọn ngày mượn sách của bạn (ngày trả sẽ tự +7 ngày)</p>
            </div>

            {/* Ngày trả */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                🔄 Ngày trả dự kiến
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={borrowDate}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <p className="text-xs text-gray-500 mt-1">Chọn ngày bạn dự định trả sách</p>
            </div>

            {/* Tóm tắt thông tin */}
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
              <p className="text-sm font-bold text-gray-700 mb-3">📋 TÓM TẮT YÊU CẦU</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Mã sinh viên:</span>
                  <span className="font-bold text-gray-800">{studentId || '---'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tên sinh viên:</span>
                  <span className="font-bold text-gray-800">{studentName || '---'}</span>
                </div>
                <div className="flex justify-between border-t border-gray-300 pt-2">
                  <span className="text-gray-600">Tên sách:</span>
                  <span className="font-bold text-gray-800">{selectedBook.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Ngày mượn:</span>
                  <span className="font-bold text-gray-800">{new Date(borrowDate).toLocaleDateString('vi-VN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Ngày trả:</span>
                  <span className="font-bold text-gray-800">{new Date(returnDate).toLocaleDateString('vi-VN')}</span>
                </div>
                <div className="flex justify-between border-t border-gray-300 pt-2">
                  <span className="text-gray-600">Thời hạn mượn:</span>
                  <span className="font-bold text-blue-600">{returnDate && borrowDate ? Math.ceil((new Date(returnDate) - new Date(borrowDate)) / (1000 * 60 * 60 * 24)) : 0} ngày</span>
                </div>
              </div>
            </div>

            {/* Nút gửi */}
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Đang gửi...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Gửi yêu cầu
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-700">
          💡 <strong>Lưu ý:</strong> Yêu cầu sẽ được gửi cho thủ thư phê duyệt. Sau khi được phê duyệt, bạn sẽ có thể mượn sách này.
        </p>
      </div>
    </div>
  );
}