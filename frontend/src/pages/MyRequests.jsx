import React, { useState, useEffect } from 'react';
import { ClipboardList, Loader2, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchMyRequests();
    const interval = setInterval(fetchMyRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMyRequests = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/borrows');
      if (response.ok) {
        const allRequests = await response.json();
        // Lọc chỉ yêu cầu của sinh viên hiện tại
        const myReqs = allRequests.filter(r => r.reader_id === user.id);
        setRequests(myReqs);
      }
    } catch (err) {
      console.error('Lỗi tải yêu cầu:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Đang chờ duyệt':
      case 'pending':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-xs font-bold">
            <Clock size={14} />
            Đang chờ duyệt
          </div>
        );
      case 'Đã duyệt':
      case 'approved':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-bold">
            <CheckCircle size={14} />
            Đã phê duyệt ✅
          </div>
        );
      case 'Bị từ chối':
      case 'rejected':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-bold">
            <XCircle size={14} />
            Bị từ chối ❌
          </div>
        );
      case 'Đang mượn':
        return (
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold">
            <CheckCircle size={14} />
            Đang mượn
          </div>
        );
      default:
        return <span className="text-gray-500 text-xs font-bold">{status}</span>;
    }
  };

  if (loading) {
    return <div className="flex justify-center p-10"><Loader2 className="animate-spin" size={32} /></div>;
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
          <ClipboardList size={32} className="text-blue-600" />
          Yêu cầu mượn của tôi
        </h2>
        <p className="text-gray-500">Xem trạng thái phê duyệt các yêu cầu mượn sách của bạn</p>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <ClipboardList size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-medium">Bạn chưa gửi yêu cầu mượn sách nào</p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div 
              key={req.ticket_id}
              className={`bg-white p-6 rounded-2xl shadow-sm border-l-4 transition-all ${
                req.status === 'Đã duyệt' || req.status === 'Đang mượn'
                  ? 'border-l-green-500 bg-green-50/30'
                  : req.status === 'Đang chờ duyệt' || req.status === 'pending'
                  ? 'border-l-yellow-500 bg-yellow-50/30'
                  : 'border-l-red-500 bg-red-50/30'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <p className="font-mono text-sm text-gray-500">Mã yêu cầu: {req.ticket_id}</p>
                  <h3 className="text-lg font-bold text-gray-800 mt-2">Sách: {req.book_id}</h3>
                </div>
                {getStatusBadge(req.status)}
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4 text-sm bg-white/50 p-4 rounded-lg">
                <div>
                  <p className="text-gray-500 text-xs uppercase font-semibold mb-1">Ngày mượn</p>
                  <p className="font-mono text-gray-800">{req.borrow_date}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase font-semibold mb-1">Ngày hẹn trả</p>
                  <p className="font-mono text-gray-800">{req.return_date}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase font-semibold mb-1">Thời hạn</p>
                  <p className="font-mono text-gray-800">
                    {Math.ceil((new Date(req.return_date) - new Date(req.borrow_date)) / (1000 * 60 * 60 * 24))} ngày
                  </p>
                </div>
              </div>

              {(req.status === 'Đã duyệt' || req.status === 'Đang mượn') && (
                <div className="mt-4 p-3 bg-green-100 border border-green-200 rounded-lg">
                  <p className="text-green-700 text-sm font-medium">
                    ✅ Yêu cầu của bạn đã được phê duyệt! Bạn có thể mượn sách này.
                  </p>
                </div>
              )}

              {req.status === 'Bị từ chối' && (
                <div className="mt-4 p-3 bg-red-100 border border-red-200 rounded-lg">
                  <p className="text-red-700 text-sm font-medium">
                    ❌ Yêu cầu của bạn đã bị từ chối. Vui lòng liên hệ thủ thư để biết thêm chi tiết.
                  </p>
                </div>
              )}

              {(req.status === 'Đang chờ duyệt' || req.status === 'pending') && (
                <div className="mt-4 p-3 bg-yellow-100 border border-yellow-200 rounded-lg">
                  <p className="text-yellow-700 text-sm font-medium">
                    ⏳ Yêu cầu của bạn đang chờ phê duyệt từ thủ thư. Vui lòng chờ.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-700">
          💡 <strong>Mẹo:</strong> Danh sách sẽ tự động cập nhật mỗi 5 giây. Bạn có thể theo dõi trạng thái yêu cầu mượn sách của mình tại đây.
        </p>
      </div>
    </div>
  );
}
