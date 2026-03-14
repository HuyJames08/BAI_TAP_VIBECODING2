import React, { useState } from 'react';
import { UserPlus, Loader2 } from 'lucide-react';

export default function RegisterCard() {
  const [formData, setFormData] = useState({ 
    reader_id: '', 
    fullname: '', 
    classroom: '',
    dob: '',
    gender: 'Nam'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/card-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert(`✅ Đã gửi yêu cầu đăng ký thẻ cho: ${formData.fullname}. Vui lòng chờ Thủ thư phê duyệt!`);
        setFormData({ reader_id: '', fullname: '', classroom: '', dob: '', gender: 'Nam' });
      } else {
        const err = await response.json();
        alert('❌ Lỗi: ' + (err.detail || 'Không thể gửi yêu cầu'));
      }
    } catch (err) {
      alert('❌ Lỗi hệ thống: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-sm border">
      <div className="text-center mb-8">
        <div className="inline-flex p-4 bg-indigo-50 text-indigo-600 rounded-full mb-4"><UserPlus size={32} /></div>
        <h2 className="text-2xl font-bold">Đăng ký thẻ thư viện</h2>
        <p className="text-gray-500">Nhập thông tin chính xác theo thẻ sinh viên</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
          <input 
            type="text" 
            required 
            value={formData.fullname}
            className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
            onChange={e => setFormData({...formData, fullname: e.target.value})} 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mã số sinh viên (MSSV)</label>
          <input 
            type="text" 
            required 
            value={formData.reader_id}
            className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={e => setFormData({...formData, reader_id: e.target.value})} 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lớp học</label>
          <input 
            type="text" 
            required 
            value={formData.classroom}
            className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={e => setFormData({...formData, classroom: e.target.value})} 
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ngày sinh</label>
            <input 
              type="date" 
              required 
              value={formData.dob}
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={e => setFormData({...formData, dob: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Giới tính</label>
            <select 
              value={formData.gender}
              className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={e => setFormData({...formData, gender: e.target.value})}
            >
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
          </div>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Đang gửi...
            </>
          ) : (
            'Gửi yêu cầu cấp thẻ'
          )}
        </button>
      </form>
    </div>
  );
}