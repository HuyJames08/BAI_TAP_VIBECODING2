import { useState } from 'react'
import { UserPlus, Trash2, X, AlertCircle } from 'lucide-react'
import { useApi, useMutate } from '../hooks/useApi'
import axios from 'axios'

const API_URL = "http://localhost:8000"

export default function Readers() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  
  // Fetch readers with real-time sync
  const { data: readers, refetch: refetchReaders } = useApi('/readers')
  const { mutate } = useMutate()
  
  // State lưu dữ liệu form mới
  const [formData, setFormData] = useState({
    reader_id: '',
    fullname: '',
    classroom: '',
    dob: '',
    gender: 'Nam',
    password: '123456'
  })

  // Hàm xử lý gửi dữ liệu lên Backend
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await mutate('POST', '/readers', formData)
      
      alert("Thêm độc giả thành công!")
      setIsModalOpen(false)
      setFormData({ reader_id: '', fullname: '', classroom: '', dob: '', gender: 'Nam', password: '123456' })
      refetchReaders()
    } catch (error) {
      setError("Lỗi: " + error.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Xóa độc giả này?")) {
      try {
        await axios.delete(`${API_URL}/readers/${id}`)
        refetchReaders()
      } catch (error) {
        alert("Lỗi khi xóa: " + error.message)
      }
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Quản lý Độc giả</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <UserPlus size={18} /> Thêm Độc giả
        </button>
      </div>

      {/* Bảng hiển thị */}
      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Mã SV</th>
              <th className="px-6 py-4">Họ Tên</th>
              <th className="px-6 py-4">Lớp</th>
              <th className="px-6 py-4">Ngày sinh</th>
              <th className="px-6 py-4 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {readers && readers.length > 0 ? (
              readers.map((r) => (
                <tr key={r.reader_id} className="border-b hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-blue-600">{r.reader_id}</td>
                  <td className="px-6 py-4">{r.fullname}</td>
                  <td className="px-6 py-4">{r.classroom}</td>
                  <td className="px-6 py-4">{r.dob}</td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => handleDelete(r.reader_id)} 
                      className="text-red-500 p-2 hover:bg-red-50 rounded inline-flex"
                    >
                      <Trash2 size={16}/>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                  Không có dữ liệu độc giả
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL THÊM ĐỘC GIẢ */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold">Thêm Độc Giả Mới</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20}/></button>
            </div>
            
            {error && (
              <div className="mx-6 mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Mã Sinh Viên</label>
                <input 
                  required
                  className="w-full border rounded-lg p-2"
                  value={formData.reader_id}
                  onChange={(e) => setFormData({...formData, reader_id: e.target.value})}
                  disabled={submitting}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Họ và Tên</label>
                <input 
                  required
                  className="w-full border rounded-lg p-2"
                  value={formData.fullname}
                  onChange={(e) => setFormData({...formData, fullname: e.target.value})}
                  disabled={submitting}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Lớp</label>
                  <input 
                    required
                    className="w-full border rounded-lg p-2"
                    value={formData.classroom}
                    onChange={(e) => setFormData({...formData, classroom: e.target.value})}
                    disabled={submitting}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Giới tính</label>
                  <select 
                    className="w-full border rounded-lg p-2"
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    disabled={submitting}
                  >
                    <option value="Nam">Nam</option>
                    <option value="Nữ">Nữ</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Ngày sinh</label>
                <input 
                  type="date"
                  required
                  className="w-full border rounded-lg p-2"
                  value={formData.dob}
                  onChange={(e) => setFormData({...formData, dob: e.target.value})}
                  disabled={submitting}
                />
              </div>
              <button 
                type="submit" 
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitting ? 'Đang lưu...' : 'Lưu Thông Tin'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}