import React, { useState, useEffect } from 'react';
import { Check, X, User, Calendar, AlertCircle, Loader2 } from 'lucide-react';

export default function CardApproval() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});

  useEffect(() => {
    fetchCardRequests();
    const interval = setInterval(fetchCardRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchCardRequests = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/card-requests');
      if (response.ok) {
        const data = await response.json();
        setRequests(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Lỗi tải yêu cầu:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId) => {
    setActionLoading({ ...actionLoading, [requestId]: true });
    try {
      const response = await fetch(`http://127.0.0.1:8000/card-requests/${requestId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Đã duyệt' })
      });

      if (response.ok) {
        alert('✅ Phê duyệt thẻ thành công! Sinh viên đã được thêm vào hệ thống.');
        fetchCardRequests();
      }
    } catch (err) {
      alert('❌ Lỗi: ' + err.message);
    } finally {
      setActionLoading({ ...actionLoading, [requestId]: false });
    }
  };

  const handleReject = async (requestId) => {
    setActionLoading({ ...actionLoading, [requestId]: true });
    try {
      const response = await fetch(`http://127.0.0.1:8000/card-requests/${requestId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Bị từ chối' })
      });

      if (response.ok) {
        alert('✅ Từ chối yêu cầu thành công!');
        fetchCardRequests();
      }
    } catch (err) {
      alert('❌ Lỗi: ' + err.message);
    } finally {
      setActionLoading({ ...actionLoading, [requestId]: false });
    }
  };

  const pendingRequests = requests.filter(r => r.status === 'Đang chờ duyệt');
  const approvedRequests = requests.filter(r => r.status === 'Đã duyệt');
  const rejectedRequests = requests.filter(r => r.status === 'Bị từ chối');

  if (loading) {
    return <div className="flex justify-center p-10"><Loader2 className="animate-spin" size={32} /></div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Quản lý Yêu cầu Cấp Thẻ</h2>
        <p className="text-gray-500">Duyệt và cấp thẻ thư viện cho sinh viên</p>
      </div>

      {/* Pending Requests */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <div className="bg-yellow-50 border-b px-6 py-4 flex items-center gap-2">
          <AlertCircle size={20} className="text-yellow-600" />
          <h3 className="text-lg font-bold text-yellow-800">
            Đang chờ duyệt ({pendingRequests.length})
          </h3>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p className="font-medium">Không có yêu cầu nào đang chờ duyệt</p>
          </div>
        ) : (
          <div className="divide-y">
            {pendingRequests.map((req) => (
              <div key={req.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <User size={16} className="text-blue-600" />
                      <p className="font-bold text-lg text-gray-800">{req.fullname}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                      <div>
                        <p className="text-gray-500 text-xs uppercase font-semibold">MSSV</p>
                        <p className="font-mono text-gray-800">{req.reader_id}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs uppercase font-semibold">Lớp</p>
                        <p className="text-gray-800">{req.classroom}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs uppercase font-semibold">Ngày sinh</p>
                        <p className="text-gray-800">{req.dob}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs uppercase font-semibold">Giới tính</p>
                        <p className="text-gray-800">{req.gender}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleApprove(req.id)}
                    disabled={actionLoading[req.id]}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold disabled:opacity-50 transition-all"
                  >
                    <Check size={18} />
                    Phê duyệt
                  </button>
                  <button
                    onClick={() => handleReject(req.id)}
                    disabled={actionLoading[req.id]}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-bold disabled:opacity-50 transition-all"
                  >
                    <X size={18} />
                    Từ chối
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Approved Requests */}
      {approvedRequests.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="bg-green-50 border-b px-6 py-4 flex items-center gap-2">
            <Check size={20} className="text-green-600" />
            <h3 className="text-lg font-bold text-green-800">
              Đã phê duyệt ({approvedRequests.length})
            </h3>
          </div>
          <div className="divide-y">
            {approvedRequests.map((req) => (
              <div key={req.id} className="p-6 bg-green-50">
                <p className="font-bold text-green-700">{req.fullname} ({req.reader_id})</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rejected Requests */}
      {rejectedRequests.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="bg-red-50 border-b px-6 py-4 flex items-center gap-2">
            <X size={20} className="text-red-600" />
            <h3 className="text-lg font-bold text-red-800">
              Bị từ chối ({rejectedRequests.length})
            </h3>
          </div>
          <div className="divide-y">
            {rejectedRequests.map((req) => (
              <div key={req.id} className="p-6 bg-red-50">
                <p className="font-bold text-red-700">{req.fullname} ({req.reader_id})</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
