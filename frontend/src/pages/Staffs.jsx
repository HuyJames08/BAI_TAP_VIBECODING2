import { useEffect, useState } from 'react'
import { UserCog, Plus, Trash2, X, ShieldCheck } from 'lucide-react'

export default function Staffs() {
  const [staffs, setStaffs] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    staff_id: '', fullname: '', username: '', role: 'Thủ thư'
  })

  const fetchStaffs = async () => {
    const res = await fetch('http://127.0.0.1:8000/staffs')
    setStaffs(await res.json())
  }

  useEffect(() => { fetchStaffs() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://127.0.0.1:8000/staffs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    if (res.ok) {
      setIsModalOpen(false)
      setFormData({ staff_id: '', fullname: '', username: '', role: 'Thủ thư' })
      fetchStaffs()
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <UserCog className="text-blue-600" /> Quản lý Nhân viên
        </h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={18}/> Thêm nhân viên
        </button>
      </div>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Mã NV</th>
              <th className="px-6 py-4">Họ Tên</th>
              <th className="px-6 py-4">Tài khoản (Username)</th>
              <th className="px-6 py-4">Quyền (Role)</th>
              <th className="px-6 py-4 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {staffs.map((s) => (
              <tr key={s.staff_id} className="border-b hover:bg-slate-50">
                <td className="px-6 py-4 font-medium">{s.staff_id}</td>
                <td className="px-6 py-4 font-bold">{s.fullname}</td>
                <td className="px-6 py-4 text-slate-600">@{s.username}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${s.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                    {s.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button onClick={async () => { if(confirm("Xóa?")) { await fetch(`http://127.0.0.1:8000/staffs/${s.staff_id}`, {method:'DELETE'}); fetchStaffs(); }}} className="text-red-500 hover:bg-red-50 p-2 rounded">
                    <Trash2 size={16}/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
              <h3 className="text-xl font-bold flex items-center gap-2"><ShieldCheck className="text-green-600"/> Thêm Nhân Viên Mới</h3>
              <button onClick={() => setIsModalOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input placeholder="Mã nhân viên (NV01...)" className="w-full border p-2 rounded-lg" onChange={e => setFormData({...formData, staff_id: e.target.value})} required />
              <input placeholder="Họ và tên" className="w-full border p-2 rounded-lg" onChange={e => setFormData({...formData, fullname: e.target.value})} required />
              <input placeholder="Tài khoản đăng nhập" className="w-full border p-2 rounded-lg" onChange={e => setFormData({...formData, username: e.target.value})} required />
              
              <div>
                <label className="text-sm font-semibold text-slate-700">Quyền hạn</label>
                <select className="w-full border p-2 rounded-lg mt-1" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                  <option value="Thủ thư">Thủ thư</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">Lưu Nhân Viên</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}