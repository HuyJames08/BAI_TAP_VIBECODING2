import React, { useState, useEffect } from 'react';
import { RotateCcw, Book, AlertCircle, CheckCircle } from 'lucide-react';

export default function ReturnRequest() {
  const [borrowList, setBorrowList] = useState([]);

  // 1. Lấy danh sách tất cả sách đã bấm mượn từ localStorage
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem('borrowList') || '[]');
      setBorrowList(list);
    } catch (error) {
      console.error("Lỗi khi đọc danh sách trả sách:", error);
      setBorrowList([]); // Nếu lỗi thì cho danh sách rỗng để không trắng trang
    }
  }, []);

  // 2. Hàm xử lý khi bấm nút "Trả sách"
  const handleReturn = (index) => {
    const newList = [...borrowList];
    const bookTitle = newList[index].title;
    
    // Xóa cuốn sách đó khỏi danh sách
    newList.splice(index, 1);
    setBorrowList(newList);
    
    // Cập nhật lại kho lưu trữ localStorage
    localStorage.setItem('borrowList', JSON.stringify(newList));
    alert(`Đã gửi yêu cầu trả cuốn sách: ${bookTitle}`);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
          <RotateCcw size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-800">Yêu cầu trả sách</h2>
          <p className="text-sm text-gray-500">Danh sách các sách bạn đang mượn hoặc chờ duyệt</p>
        </div>
      </div>

      {borrowList.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {borrowList.map((item, index) => (
            <div key={index} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gray-50 text-gray-400 rounded-xl">
                  <Book size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{item.title}</h3>
                  <div className="flex gap-4 mt-1">
                    <span className="text-xs text-gray-400 font-medium">Mã: {item.book_id}</span>
                    <span className="text-xs text-gray-400 font-medium">Ngày mượn: {item.borrow_date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <span className="px-3 py-1 bg-orange-50 text-orange-600 text-xs font-bold rounded-full border border-orange-100 flex items-center gap-1">
                  <AlertCircle size={12} /> {item.status || 'Chờ duyệt'}
                </span>
                <button 
                  onClick={() => handleReturn(index)}
                  className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-95"
                >
                  Yêu cầu trả
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Giao diện khi chưa có sách nào trong danh sách trả */
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
          <CheckCircle className="mx-auto text-green-200 mb-4" size={64} />
          <h3 className="text-lg font-bold text-gray-700">Tất cả đã hoàn tất!</h3>
          <p className="text-gray-400">Bạn hiện không có yêu cầu mượn hay trả sách nào tồn đọng.</p>
        </div>
      )}
    </div>
  );
}