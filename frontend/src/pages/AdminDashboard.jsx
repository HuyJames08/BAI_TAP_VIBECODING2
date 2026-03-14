import React, { useState } from 'react';
import { Check, X, User, Book, Clock, AlertCircle } from 'lucide-react';
import { useApi, useMutate } from '../hooks/useApi';
import axios from 'axios';

const API_URL = "http://localhost:8000";

export default function AdminBorrowManager() {
  const [loading, setLoading] = useState({});  // Track loading per request
  
  // Fetch borrows với real-time sync (mỗi 5s) - CÓ ĐẦY ĐỦ THÔNG TIN
  const { data: requests, refetch: refetchRequests } = useApi('/admin/borrows-details');
  const { mutate } = useMutate();

  const handleUpdateStatus = async (ticketId, newStatus) => {
    setLoading({...loading, [ticketId]: true});
    
    try {
      // Update status using PUT endpoint
      await mutate('PUT', `/borrows/${ticketId}`, { status: newStatus });
      
      // Refresh data immediately
      refetchRequests();
      
      alert(newStatus === 'Đã duyệt' ? "✅ Phê duyệt thành công!" : "Đã từ chối yêu cầu.");
    } catch (err) {
      alert("❌ Lỗi: " + err.message);
    } finally {
      setLoading({...loading, [ticketId]: false});
    }
  };

  if (!requests) {
    return <div className="p-10 text-center text-gray-500 font-bold italic">Đang tải dữ liệu từ thư viện...</div>;
  }

  // Filter pending requests
  const pendingRequests = requests.filter(r => 
    r.status === 'Đang chờ duyệt' || r.status === 'pending' || r.status === 'Đang mượn'
  );

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-gray-800 tracking-tight">Quản lý Phê duyệt Mượn Sách</h2>
          <p className="text-gray-500 font-medium">Xử lý các yêu cầu mượn sách từ sinh viên</p>
        </div>
        <div className="bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 font-bold text-blue-600">
          Tổng: {requests.length} yêu cầu
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-xl">
          <p className="text-gray-500">Không có phiếu mượn nào</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {requests.map((req) => {
            const isPending = req.status !== 'Đã duyệt' && req.status !== 'Đã trả';
            
            return (
              <div 
                key={req.ticket_id} 
                className={`bg-white p-6 rounded-3xl shadow-sm border transition-all ${
                  isPending ? 'border-yellow-200' : 'border-green-200'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex gap-6 flex-1 flex-wrap">
                    {/* Sinh viên */}
                    <div className="flex items-center gap-2">
                      <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase">Sinh viên</p>
                        <p className="font-bold text-gray-800">{req.fullname}</p>
                        <p className="text-xs text-gray-500">Mã: {req.reader_id}</p>
                      </div>
                    </div>

                    {/* Sách */}
                    <div className="flex items-center gap-2">
                      <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
                        <Book size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase">Sách</p>
                        <p className="font-bold text-gray-800">{req.book_title}</p>
                        <p className="text-xs text-gray-500">Mã: {req.book_id}</p>
                      </div>
                    </div>

                    {/* Ngày mượn */}
                    <div className="flex items-center gap-2">
                      <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase">Ngày mượn</p>
                        <p className="font-bold text-gray-800">{req.borrow_date}</p>
                      </div>
                    </div>

                    {/* Ngày trả */}
                    <div className="flex items-center gap-2">
                      <div className="p-3 bg-red-100 text-red-600 rounded-lg">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase">Ngày trả dự kiến</p>
                        <p className="font-bold text-gray-800">{req.return_date}</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className={`text-xs font-bold px-3 py-1 rounded-lg ${
                      isPending ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {req.status}
                    </p>
                  </div>
                </div>

                {isPending && (
                  <div className="flex gap-3 mt-4 pt-4 border-t">
                    <button
                      onClick={() => handleUpdateStatus(req.ticket_id, 'Đã duyệt')}
                      disabled={loading[req.ticket_id]}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-bold disabled:opacity-50 transition-all"
                    >
                      <Check size={16} />
                      Duyệt
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(req.ticket_id, 'Bị từ chối')}
                      disabled={loading[req.ticket_id]}
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold disabled:opacity-50 transition-all"
                    >
                      <X size={16} />
                      Từ chối
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-700">
          <AlertCircle className="inline mr-2" size={16} />
          Dữ liệu sẽ tự động cập nhật mỗi 5 giây
        </p>
      </div>
    </div>
  );
}